#include <iostream>                 // 使用 cout，需要这个头文件
#include <iomanip>                  // 使用 setprecision
#include <cstdlib>                  // 使用 rand、srand
#include "gomoku.h"                 // 使用棋盘、特征和规则老师
#include "features.h"               // 使用 make_features
#include "nn.h"                     // 使用 Net 和 net_forward

using namespace std;                // 直接写 cout

static const int DR[4] = {0, 1, 1, 1}; // 四个方向的行变化
static const int DC[4] = {1, 0, 1, -1}; // 四个方向的列变化

/* 这个坐标在不在棋盘内 */
static int in_board(int r, int c)
{
    return r >= 0 && r < SIZE && c >= 0 && c < SIZE;
}

/* 随机找一条能放 len 颗棋的线 */
static int line_start(int d, int len, int *r, int *c)
{
    int tries, rr, cc, er, ec;
    for (tries = 0; tries < 100; tries++) {
        rr = rand() % SIZE;
        cc = rand() % SIZE;
        er = rr + DR[d] * (len - 1);
        ec = cc + DC[d] * (len - 1);
        if (in_board(er, ec)) {
            *r = rr;
            *c = cc;
            return 1;
        }
    }
    return 0;
}

/* 把一串棋放到棋盘上 */
static int place_line(int board[SIZE][SIZE], int r, int c, int d, int len, int player)
{
    int i, nr, nc;
    for (i = 0; i < len; i++) {
        nr = r + DR[d] * i;
        nc = c + DC[d] * i;
        if (!in_board(nr, nc) || board[nr][nc] != EMPTY) return 0;
    }
    for (i = 0; i < len; i++) {
        nr = r + DR[d] * i;
        nc = c + DC[d] * i;
        board[nr][nc] = player;
    }
    return 1;
}

/* 算出一串棋某一端的坐标 */
static int line_end(int r, int c, int d, int side, int *er, int *ec)
{
    int rr = r + DR[d] * side;
    int cc = c + DC[d] * side;
    if (!in_board(rr, cc)) return 0;
    *er = rr;
    *ec = cc;
    return 1;
}

/* 摆一个“自己马上能赢”的局面 */
static int make_tier1(int board[SIZE][SIZE], int open_both)
{
    int r, c, d, er, ec, br, bc;
    clear_board(board);
    d = rand() % 4;
    if (!line_start(d, 4, &r, &c)) return 0;
    if (!place_line(board, r, c, d, 4, BLACK)) return 0;
    if (open_both) {
        if (!line_end(r, c, d, -1, &er, &ec)) return 0;
        if (!line_end(r, c, d, 4, &er, &ec)) return 0;
    } else {
        if (rand() % 2) {
            if (!line_end(r, c, d, -1, &br, &bc)) return 0;
            if (!line_end(r, c, d, 4, &er, &ec)) return 0;
        } else {
            if (!line_end(r, c, d, 4, &br, &bc)) return 0;
            if (!line_end(r, c, d, -1, &er, &ec)) return 0;
        }
        board[br][bc] = WHITE;
    }
    return 1;
}

/* 摆一个“必须堵对手马上赢”的局面 */
static int make_tier2(int board[SIZE][SIZE], int open_both)
{
    int r, c, d, er, ec, br, bc;
    clear_board(board);
    d = rand() % 4;
    if (!line_start(d, 4, &r, &c)) return 0;
    if (!place_line(board, r, c, d, 4, WHITE)) return 0;
    if (open_both) {
        if (!line_end(r, c, d, -1, &er, &ec)) return 0;
        if (!line_end(r, c, d, 4, &er, &ec)) return 0;
    } else {
        if (rand() % 2) {
            if (!line_end(r, c, d, -1, &br, &bc)) return 0;
            if (!line_end(r, c, d, 4, &er, &ec)) return 0;
        } else {
            if (!line_end(r, c, d, 4, &br, &bc)) return 0;
            if (!line_end(r, c, d, -1, &er, &ec)) return 0;
        }
        board[br][bc] = BLACK;
    }
    return 1;
}

/* 摆一个“自己下一步能形成活四”的局面 */
static int make_tier3(int board[SIZE][SIZE])
{
    int r, c, d, er, ec;
    clear_board(board);
    d = rand() % 4;
    if (!line_start(d, 3, &r, &c)) return 0;
    if (!place_line(board, r, c, d, 3, BLACK)) return 0;
    if (!line_end(r, c, d, -1, &er, &ec)) return 0;
    if (!line_end(r, c, d, 3, &er, &ec)) return 0;
    return 1;
}

/* 摆一个“对手下一步能形成活四”的局面 */
static int make_tier4(int board[SIZE][SIZE])
{
    int r, c, d, er, ec;
    clear_board(board);
    d = rand() % 4;
    if (!line_start(d, 3, &r, &c)) return 0;
    if (!place_line(board, r, c, d, 3, WHITE)) return 0;
    if (!line_end(r, c, d, -1, &er, &ec)) return 0;
    if (!line_end(r, c, d, 3, &er, &ec)) return 0;
    return 1;
}

/* 冲突：自己有马上赢，对手也有马上赢 */
static int make_conflict_1_2(int board[SIZE][SIZE])
{
    clear_board(board);
    place_line(board, 4, 3, 0, 4, BLACK);
    board[4][2] = WHITE;
    place_line(board, 3, 10, 1, 4, WHITE);
    return 1;
}

/* 冲突：对手有马上赢，自己也能做活四 */
static int make_conflict_2_3(int board[SIZE][SIZE])
{
    clear_board(board);
    place_line(board, 8, 3, 0, 4, WHITE);
    board[8][2] = BLACK;
    place_line(board, 3, 10, 1, 3, BLACK);
    return 1;
}

/* 冲突：自己能做活四，对手也能做活四 */
static int make_conflict_3_4(int board[SIZE][SIZE])
{
    clear_board(board);
    place_line(board, 5, 3, 0, 3, BLACK);
    place_line(board, 3, 10, 1, 3, WHITE);
    return 1;
}

/* 让网络给所有候选点打分，选最高分的那个 */
static void network_pick(Net *net, int board[SIZE][SIZE], int player,
                         int *out_r, int *out_c)
{
    int r, c, br = 7, bc = 7;
    double x[FEATURE_N], hidden[NN_HID];
    double best = -1.0, out;
    for (r = 0; r < SIZE; r++) {
        for (c = 0; c < SIZE; c++) {
            if (board[r][c] != EMPTY || !near_stone(board, r, c)) continue;
            make_features(board, r, c, player, x);
            out = net_forward(net, x, hidden);
            if (out > best) {
                best = out;
                br = r;
                bc = c;
            }
        }
    }
    *out_r = br;
    *out_c = bc;
}

/* 跑一类战术题：生成 samples 个有效局面，看网络选的点在不在最高层 */
static void test_category(const char *name, int kind, int samples, Net *net)
{
    int ok = 0, valid = 0, attempts = 0;
    int board[SIZE][SIZE], top_r[225], top_c[225];
    int tier, top_n, i, br, bc;
    int expected = kind;
    if (kind == 5) expected = 1; // 冲突 1-2：最高层是 1
    if (kind == 6) expected = 2; // 冲突 2-3：最高层是 2
    if (kind == 7) expected = 3; // 冲突 3-4：最高层是 3

    while (valid < samples && attempts < samples * 200) {
        int made = 0;
        attempts++;
        if (kind == 1) made = make_tier1(board, rand() % 2);
        else if (kind == 2) made = make_tier2(board, rand() % 2);
        else if (kind == 3) made = make_tier3(board);
        else if (kind == 4) made = make_tier4(board);
        else if (kind == 5) made = make_conflict_1_2(board);
        else if (kind == 6) made = make_conflict_2_3(board);
        else if (kind == 7) made = make_conflict_3_4(board);
        if (!made) continue;

        top_n = heuristic_top_tier_moves(board, BLACK, top_r, top_c, &tier);
        if (top_n < 1 || tier != expected) continue; // 这个局面不是这一类的，跳过

        valid++;
        network_pick(net, board, BLACK, &br, &bc);
        for (i = 0; i < top_n; i++) {
            if (top_r[i] == br && top_c[i] == bc) {
                ok++;
                break;
            }
        }
    }
    cout << left << setw(26) << name
         << "  " << setw(5) << valid << " 题"
         << "  对 " << setw(5) << ok
         << "  正确率 " << fixed << setprecision(1)
         << (valid ? 100.0 * ok / valid : 0.0) << "%" << endl;
}

int main(int argc, char *argv[])
{
    Net net;
    if (argc > 1 && argv[1][0] == 'r') { // 参数以 r 开头：用随机网络
        net_init(&net, 12345);      // 和训练前同一个随机种子
        cout << "weights: random seed 12345" << endl;
    } else {                        // 否则读权重文件
        const char *path = (argc > 1) ? argv[1] : "data/weights.txt";
        if (!net_load(&net, path)) {
            cout << "cannot load " << path << endl;
            return 1;
        }
        cout << "weights: " << path << endl;
    }
    srand(20250401); // 测试局面用另一套固定随机种子
    test_category("1 自己马上赢", 1, 200, &net);
    test_category("2 堵对手马上赢", 2, 200, &net);
    test_category("3 自己做活四", 3, 200, &net);
    test_category("4 堵对手做活四", 4, 200, &net);
    test_category("5 冲突：先赢再堵", 5, 200, &net);
    test_category("6 冲突：先堵再做", 6, 200, &net);
    test_category("7 冲突：先做再堵", 7, 200, &net);
    return 0;
}
