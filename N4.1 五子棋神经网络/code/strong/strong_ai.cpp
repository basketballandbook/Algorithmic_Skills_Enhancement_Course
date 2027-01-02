// 纯 C++ 强 AI：Rapfi 学生策略网络 + 价值网络 + MCTS。
// 不依赖 PyTorch / LibTorch；权重从 export_weights.py 导出的二进制文件读取。
//
// 权重文件（放在本目录，或通过 Emscripten --embed-file 嵌入）：
//   rapfi_policy_weights.bin   93,025 个 float32
//   value_net_weights.bin      97,185 个 float32
//
// 模型：
//   策略：Conv(2->32,3x3,pad1)+ReLU -> Conv(32->64)+ReLU -> Conv(64->64)+ReLU
//         -> Conv(64->64)+ReLU -> Conv(64->1,1x1) -> 225 个 logits
//   价值：同样 4 层卷积 -> 全局平均池化 64 -> Linear 64->64+ReLU -> Linear 64->1+tanh
// 搜索：MCTS，C_PUCT=1.5，TOPK=16，默认 64 次模拟，不使用规则老师。

#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cstring>

#ifdef __EMSCRIPTEN__
#include <emscripten/emscripten.h>
#define KEEP EMSCRIPTEN_KEEPALIVE
#else
#define KEEP
#endif

static const int SIZE = 15;
static const int N = SIZE * SIZE;
static const int TOPK = 16;
static const int MAX_NODES = 2048;
static const float C_PUCT = 1.5f;

struct PolicyWeights {
    float c1w[32 * 2 * 3 * 3], c1b[32];
    float c2w[64 * 32 * 3 * 3], c2b[64];
    float c3w[64 * 64 * 3 * 3], c3b[64];
    float c4w[64 * 64 * 3 * 3], c4b[64];
    float headw[64], headb[1];
};
struct ValueWeights {
    float c1w[32 * 2 * 3 * 3], c1b[32];
    float c2w[64 * 32 * 3 * 3], c2b[64];
    float c3w[64 * 64 * 3 * 3], c3b[64];
    float c4w[64 * 64 * 3 * 3], c4b[64];
    float vf1w[64 * 64], vf1b[64];
    float vf2w[64], vf2b[1];
};

static PolicyWeights PW;
static ValueWeights VW;
static bool initialized = false;

/* 网络前向用的临时数组；单线程顺序调用，复用即可。 */
static float g_in[2 * N];
static float g_a[64 * N];
static float g_b[64 * N];
static float g_logits[N];
static float g_pool[64];
static float g_vh[64];
static float g_last_visits[N];

static bool load_floats(const char *path, void *dst, size_t count)
{
    FILE *f = fopen(path, "rb");
    if (!f) return false;
    size_t got = fread(dst, sizeof(float), count, f);
    fclose(f);
    return got == count;
}

static bool init_weights(void)
{
    if (initialized) return true;
    bool ok = true;
    ok = ok && load_floats("rapfi_policy_weights.bin", &PW, sizeof(PW) / sizeof(float));
    ok = ok && load_floats("value_net_weights.bin", &VW, sizeof(VW) / sizeof(float));
    initialized = ok;
    return ok;
}

static void encode_board(const uint8_t *board, int player)
{
    for (int p = 0; p < N; p++) {
        uint8_t v = board[p];
        g_in[p] = (v == player) ? 1.0f : 0.0f;
        g_in[N + p] = (v != 0 && v != player) ? 1.0f : 0.0f;
    }
}

/* 3x3 卷积 + ReLU；输入/输出都是 [C][15*15]，权重 [out][in][3][3]。 */
static void conv3x3_relu(const float *in, int inC, const float *w, const float *bias,
                         float *out, int outC)
{
    for (int o = 0; o < outC; o++) {
        const float *ow = w + (size_t)o * inC * 9;
        for (int y = 0; y < SIZE; y++) {
            for (int x = 0; x < SIZE; x++) {
                float sum = bias[o];
                for (int i = 0; i < inC; i++) {
                    const float *iw = ow + (size_t)i * 9;
                    const float *src = in + (size_t)i * N;
                    for (int ky = 0; ky < 3; ky++) {
                        int yy = y + ky - 1;
                        if (yy < 0 || yy >= SIZE) continue;
                        for (int kx = 0; kx < 3; kx++) {
                            int xx = x + kx - 1;
                            if (xx < 0 || xx >= SIZE) continue;
                            sum += src[yy * SIZE + xx] * iw[ky * 3 + kx];
                        }
                    }
                }
                out[(size_t)o * N + y * SIZE + x] = sum > 0.0f ? sum : 0.0f;
            }
        }
    }
}

/* 策略网络：输出 225 个 logits（已下棋的点保持原始值，softmax 时再屏蔽）。 */
static void policy_logits(const uint8_t *board, int player)
{
    encode_board(board, player);
    conv3x3_relu(g_in, 2, PW.c1w, PW.c1b, g_a, 32);
    conv3x3_relu(g_a, 32, PW.c2w, PW.c2b, g_b, 64);
    conv3x3_relu(g_b, 64, PW.c3w, PW.c3b, g_a, 64);
    conv3x3_relu(g_a, 64, PW.c4w, PW.c4b, g_b, 64);
    for (int p = 0; p < N; p++) {
        float s = PW.headb[0];
        for (int i = 0; i < 64; i++) s += g_b[(size_t)i * N + p] * PW.headw[i];
        g_logits[p] = s;
    }
}

/* 价值网络：返回当前玩家视角的 tanh 价值，范围约 -1..1。 */
static float value_of(const uint8_t *board, int player)
{
    encode_board(board, player);
    conv3x3_relu(g_in, 2, VW.c1w, VW.c1b, g_a, 32);
    conv3x3_relu(g_a, 32, VW.c2w, VW.c2b, g_b, 64);
    conv3x3_relu(g_b, 64, VW.c3w, VW.c3b, g_a, 64);
    conv3x3_relu(g_a, 64, VW.c4w, VW.c4b, g_b, 64);
    for (int i = 0; i < 64; i++) {
        float s = 0.0f;
        for (int p = 0; p < N; p++) s += g_b[(size_t)i * N + p];
        g_pool[i] = s / (float)N;
    }
    for (int o = 0; o < 64; o++) {
        float s = VW.vf1b[o];
        for (int i = 0; i < 64; i++) s += VW.vf1w[o * 64 + i] * g_pool[i];
        g_vh[o] = s > 0.0f ? s : 0.0f;
    }
    float out = VW.vf2b[0];
    for (int i = 0; i < 64; i++) out += VW.vf2w[i] * g_vh[i];
    return tanhf(out);
}

static bool check_win(const uint8_t *b, int r, int c, int p)
{
    static const int dr[4] = {0, 1, 1, 1};
    static const int dc[4] = {1, 0, 1, -1};
    for (int d = 0; d < 4; d++) {
        int cnt = 1;
        int rr = r + dr[d], cc = c + dc[d];
        while (rr >= 0 && rr < SIZE && cc >= 0 && cc < SIZE && b[rr * SIZE + cc] == p) {
            cnt++; rr += dr[d]; cc += dc[d];
        }
        rr = r - dr[d]; cc = c - dc[d];
        while (rr >= 0 && rr < SIZE && cc >= 0 && cc < SIZE && b[rr * SIZE + cc] == p) {
            cnt++; rr -= dr[d]; cc -= dc[d];
        }
        if (cnt >= 5) return true;
    }
    return false;
}

static bool board_full(const uint8_t *b)
{
    for (int i = 0; i < N; i++) if (b[i] == 0) return false;
    return true;
}

/* 对当前玩家做 masked softmax，输出 225 个概率。 */
static void policy_softmax(const uint8_t *board, int player, float *probs)
{
    policy_logits(board, player);
    float mx = -1e30f;
    for (int p = 0; p < N; p++) if (board[p] == 0 && g_logits[p] > mx) mx = g_logits[p];
    for (int p = 0; p < N; p++) probs[p] = 0.0f;
    if (mx <= -1e29f) return;
    float sum = 0.0f;
    for (int p = 0; p < N; p++) {
        if (board[p] == 0) {
            float e = expf(g_logits[p] - mx);
            probs[p] = e;
            sum += e;
        }
    }
    if (sum > 0.0f) for (int p = 0; p < N; p++) probs[p] /= sum;
}

/* ---------------- MCTS ---------------- */
struct Node {
    uint8_t board[N];
    int player;
    float prior;
    int visits;
    float value_sum;
    int child[TOPK];
    unsigned char nchild;
    unsigned char expanded;
    unsigned char terminal;
    float terminal_value;
    short move;
};

static Node nodes[MAX_NODES];
static int node_count = 0;

static int new_node(const uint8_t *board, int player, float prior, int move,
                    bool terminal, float terminal_value)
{
    if (node_count >= MAX_NODES) return -1;
    int id = node_count++;
    Node &nd = nodes[id];
    memcpy(nd.board, board, N);
    nd.player = player;
    nd.prior = prior;
    nd.visits = 0;
    nd.value_sum = 0.0f;
    nd.nchild = 0;
    nd.expanded = 0;
    nd.terminal = terminal ? 1 : 0;
    nd.terminal_value = terminal_value;
    nd.move = (short)move;
    return id;
}

static int select_child(int id)
{
    Node &nd = nodes[id];
    float sqrt_n = sqrtf((float)nd.visits + 1.0f);
    int best = -1;
    float best_score = -1e30f;
    for (int i = 0; i < nd.nchild; i++) {
        Node &c = nodes[nd.child[i]];
        float q;
        if (c.terminal) q = -c.terminal_value;
        else q = c.visits ? -c.value_sum / (float)c.visits : 0.0f;
        float u = C_PUCT * c.prior * sqrt_n / (1.0f + (float)c.visits);
        float s = q + u;
        if (s > best_score) { best_score = s; best = nd.child[i]; }
    }
    return best;
}

static float expand(int id)
{
    Node &nd = nodes[id];
    float probs[N];
    float value = value_of(nd.board, nd.player);
    policy_softmax(nd.board, nd.player, probs);
    nd.expanded = 1;
    nd.nchild = 0;

    struct Cand { float p; int idx; };
    Cand cand[N];
    int m = 0;
    for (int p = 0; p < N; p++) if (nd.board[p] == 0) { cand[m].p = probs[p]; cand[m].idx = p; m++; }
    std::sort(cand, cand + m, [](const Cand &a, const Cand &b) { return a.p > b.p; });
    int take = m < TOPK ? m : TOPK;
    for (int t = 0; t < take; t++) {
        int idx = cand[t].idx;
        int r = idx / SIZE, c = idx % SIZE;
        uint8_t nb[N];
        memcpy(nb, nd.board, N);
        nb[idx] = (uint8_t)nd.player;
        bool terminal = false;
        float tv = 0.0f;
        if (check_win(nb, r, c, nd.player)) { terminal = true; tv = -1.0f; }
        else if (board_full(nb)) { terminal = true; tv = 0.0f; }
        int cid = new_node(nb, 3 - nd.player, cand[t].p, idx, terminal, tv);
        if (cid < 0) break;
        nd.child[nd.nchild++] = cid;
    }
    return value;
}

static void simulate(int root)
{
    int path[256];
    int plen = 0;
    int node = root;
    float v = 0.0f;
    for (;;) {
        Node &nd = nodes[node];
        if (plen < 256) path[plen++] = node;
        if (nd.terminal) { v = nd.terminal_value; break; }
        if (!nd.expanded) { v = expand(node); break; }
        int next = select_child(node);
        if (next < 0) { v = 0.0f; break; }
        node = next;
    }
    for (int i = plen - 1; i >= 0; i--) {
        Node &nd = nodes[path[i]];
        nd.visits++;
        nd.value_sum += v;
        v = -v;
    }
}

static int choose_move_from_board(const uint8_t *board, int player, int simulations)
{
    if (player != 1 && player != 2) return -1;
    node_count = 0;
    for (int i = 0; i < N; i++) g_last_visits[i] = 0.0f;
    int root = new_node(board, player, 1.0f, -1, false, 0.0f);
    if (root < 0) return -1;
    expand(root);
    for (int i = 0; i < simulations; i++) simulate(root);
    Node &rt = nodes[root];
    for (int i = 0; i < rt.nchild; i++) {
        Node &c = nodes[rt.child[i]];
        if (c.move >= 0 && c.move < N) g_last_visits[c.move] = (float)c.visits;
    }
    int best = -1;
    int best_visits = -1;
    for (int p = 0; p < N; p++) {
        if (board[p] != 0) continue;
        int v = (int)g_last_visits[p];
        if (v > best_visits) { best_visits = v; best = p; }
    }
    if (best < 0 || best_visits <= 0) {
        for (int p = 0; p < N; p++) if (board[p] == 0) return p;
    }
    return best;
}

static void board_from_ints(const int *in, uint8_t *out)
{
    for (int i = 0; i < N; i++) out[i] = (uint8_t)in[i];
}

/* ---------------- 对 JS / 外部暴露的 C 接口 ---------------- */
extern "C" {

KEEP int ai_init(void)
{
    return init_weights() ? 1 : 0;
}

KEEP int ai_move(const int *board_int, int player, int simulations)
{
    if (!init_weights()) return -1;
    uint8_t board[N];
    board_from_ints(board_int, board);
    if (simulations < 1) simulations = 1;
    if (simulations > 512) simulations = 512;
    return choose_move_from_board(board, player, simulations);
}

KEEP void ai_last_visits(float *out)
{
    for (int i = 0; i < N; i++) out[i] = g_last_visits[i];
}

KEEP void ai_policy_probs(const int *board_int, int player, float *out)
{
    if (!init_weights()) { for (int i = 0; i < N; i++) out[i] = 0.0f; return; }
    uint8_t board[N];
    board_from_ints(board_int, board);
    policy_softmax(board, player, out);
}

KEEP float ai_value(const int *board_int, int player)
{
    if (!init_weights()) return 0.0f;
    uint8_t board[N];
    board_from_ints(board_int, board);
    return value_of(board, player);
}

} /* extern "C" */

#ifndef __EMSCRIPTEN__
static void print_board(const uint8_t *b)
{
    printf("    ");
    for (int c = 0; c < SIZE; c++) printf("%2d", c);
    printf("\n");
    for (int r = 0; r < SIZE; r++) {
        printf("%2d  ", r);
        for (int c = 0; c < SIZE; c++) {
            char ch = b[r * SIZE + c] == 0 ? '.' : (b[r * SIZE + c] == 1 ? 'X' : 'O');
            printf(" %c", ch);
        }
        printf("\n");
    }
}

static void probe(void)
{
    uint8_t b[N];
    memset(b, 0, sizeof(b));
    b[7 * SIZE + 5] = 1; b[7 * SIZE + 6] = 1; b[7 * SIZE + 7] = 1;
    b[6 * SIZE + 6] = 2; b[8 * SIZE + 6] = 2;
    float probs[N];
    policy_softmax(b, 2, probs);
    int top[5];
    for (int k = 0; k < 5; k++) {
        top[k] = -1;
        for (int p = 0; p < N; p++) {
            if (b[p] != 0) continue;
            bool used = false;
            for (int j = 0; j < k; j++) if (top[j] == p) used = true;
            if (used) continue;
            if (top[k] < 0 || probs[p] > probs[top[k]]) top[k] = p;
        }
    }
    printf("probe_policy_top");
    for (int k = 0; k < 5; k++) printf(" %d:%.6f", top[k], probs[top[k]]);
    printf("\nprobe_value %.6f\n", value_of(b, 2));
}

int main(int argc, char **argv)
{
    if (!init_weights()) {
        printf("cannot load rapfi_policy_weights.bin / value_net_weights.bin\n");
        return 1;
    }
    if (argc > 1 && strcmp(argv[1], "--test") == 0) {
        probe();
        return 0;
    }
    if (argc > 1 && strcmp(argv[1], "--move") == 0) {
        uint8_t b[N];
        memset(b, 0, sizeof(b));
        int player = 2;
        for (int i = 2; i < argc && i < 2 + N; i++) b[i - 2] = (uint8_t)atoi(argv[i]);
        int mv = choose_move_from_board(b, player, 64);
        printf("%d\n", mv);
        return 0;
    }
    uint8_t b[N];
    memset(b, 0, sizeof(b));
    int player = 1;
    for (;;) {
        print_board(b);
        if (player == 1) {
            int r, c;
            printf("你拿 X，输入 行 列（-1 -1 退出）: ");
            if (scanf("%d %d", &r, &c) != 2 || r < 0) break;
            if (r >= SIZE || c < 0 || c >= SIZE || b[r * SIZE + c] != 0) {
                printf("不能下这里。\n");
                continue;
            }
            b[r * SIZE + c] = 1;
            if (check_win(b, r, c, 1)) { print_board(b); printf("你赢了！\n"); break; }
            if (board_full(b)) { print_board(b); printf("平局。\n"); break; }
            player = 2;
        } else {
            int mv = choose_move_from_board(b, 2, 64);
            if (mv < 0) { printf("AI 没有落点。\n"); break; }
            b[mv] = 2;
            printf("AI(O) 下在 (%d,%d)\n", mv / SIZE, mv % SIZE);
            if (check_win(b, mv / SIZE, mv % SIZE, 2)) { print_board(b); printf("AI 赢了！\n"); break; }
            if (board_full(b)) { print_board(b); printf("平局。\n"); break; }
            player = 1;
        }
    }
    return 0;
}
#endif
