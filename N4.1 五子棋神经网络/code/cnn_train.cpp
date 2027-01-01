// 全盘卷积网络训练：纯 C++ 数组实现，不使用 Python / LibTorch
// 网络：2 -> 32 -> 64 -> 64 -> 64 -> 1，输出 225 个落点
// 数据：rapfi_policy_data.bin（100,000 个 Rapfi 标签局面）
// 训练：4 倍对称增强，25 epoch，batch 256，Adam lr=0.002
#include <iostream>
#include <fstream>
#include <iomanip>
#include <cmath>
#include <cstdlib>
#include <ctime>
#include <vector>
#include <algorithm>
#include <omp.h>
using namespace std;

const int SIZE = 15;
const int CELLS = 225;
const int C1 = 32, C2 = 64, C3 = 64, C4 = 64;
const int N_PARAM = 93025;

// 所有参数在数组 W 中的偏移
const int O_W1 = 0;        // 32*2*3*3 = 576
const int O_B1 = 576;      // 32
const int O_W2 = 608;      // 64*32*3*3 = 18432
const int O_B2 = 19040;    // 64
const int O_W3 = 19104;    // 64*64*3*3 = 36864
const int O_B3 = 55968;    // 64
const int O_W4 = 56032;    // 64*64*3*3 = 36864
const int O_B4 = 92896;    // 64
const int O_WH = 92960;    // 64
const int O_BH = 93024;    // 1

static unsigned long rngState = 2026;
static double rnd01()
{
    rngState = rngState * 1103515245UL + 12345UL;
    return (double)((rngState >> 16) & 32767) / 32767.0;
}
static float randn()
{
    // 用两个均匀数做近似正态；够初始化用
    double u1 = rnd01() + 1e-9;
    double u2 = rnd01();
    return (float)(sqrt(-2.0 * log(u1)) * cos(6.28318530718 * u2));
}

// 初始化：卷积层用 He 初始化，偏置 0
static void init_weights(vector<float> &W)
{
    W.assign(N_PARAM, 0.0f);
    int cinArr[4] = {2, C1, C2, C3};
    int coutArr[4] = {C1, C2, C3, C4};
    int offArr[4] = {O_W1, O_W2, O_W3, O_W4};
    for (int layer = 0; layer < 4; layer++) {
        int cin = cinArr[layer], cout = coutArr[layer];
        int off = offArr[layer];
        float scale = sqrt(2.0f / (cin * 9.0f));
        for (int i = 0; i < cout * cin * 9; i++)
            W[off + i] = randn() * scale;
        int boff = (layer == 0 ? O_B1 : (layer == 1 ? O_B2 : (layer == 2 ? O_B3 : O_B4)));
        for (int i = 0; i < cout; i++) W[boff + i] = 0.0f;
    }
    for (int i = 0; i < 64; i++) W[O_WH + i] = randn() * sqrt(2.0f / 64.0f);
    W[O_BH] = 0.0f;
}

// 输入 a0 是当前玩家视角的 2×15×15（0/1），输出 a1
static void conv_forward(const float *in, int cin, int cout, const float *W,
                         int wOff, int bOff, float *out)
{
    for (int oc = 0; oc < cout; oc++) {
        const float *wc = W + wOff + oc * cin * 9;
        float bias = W[bOff + oc];
        for (int r = 0; r < SIZE; r++) {
            for (int c = 0; c < SIZE; c++) {
                float sum = bias;
                for (int ic = 0; ic < cin; ic++) {
                    const float *inC = in + ic * CELLS;
                    const float *wk = wc + ic * 9;
                    for (int dy = 0; dy < 3; dy++) {
                        int rr = r + dy - 1;
                        if (rr < 0 || rr >= SIZE) continue;
                        for (int dx = 0; dx < 3; dx++) {
                            int cc = c + dx - 1;
                            if (cc < 0 || cc >= SIZE) continue;
                            sum += wk[dy * 3 + dx] * inC[rr * SIZE + cc];
                        }
                    }
                }
                out[oc * CELLS + r * SIZE + c] = sum > 0.0f ? sum : 0.0f;
            }
        }
    }
}

// 头部：每个位置 64 个特征 -> 1 个分数
static void head_forward(const float *a4, const float *W, float *z)
{
    for (int p = 0; p < CELLS; p++) {
        float sum = W[O_BH];
        for (int i = 0; i < 64; i++) sum += W[O_WH + i] * a4[i * CELLS + p];
        z[p] = sum;
    }
}

// 卷积层反向：输入 in、前向输出 outAct、上游梯度 dout
// 输出 dinput，并把权重/偏置梯度累加到 gw/gb
static void conv_backward(const float *in, const float *outAct, const float *dout,
                          int cin, int cout, const float *W, int wOff, int bOff,
                          float *dinput, float *gw, float *gb)
{
    int inSize = cin * CELLS;
    for (int i = 0; i < inSize; i++) dinput[i] = 0.0f;
    for (int oc = 0; oc < cout; oc++) {
        const float *wc = W + wOff + oc * cin * 9;
        float *gwc = gw + wOff + oc * cin * 9;
        for (int r = 0; r < SIZE; r++) {
            for (int c = 0; c < SIZE; c++) {
                int p = r * SIZE + c;
                float dz = outAct[oc * CELLS + p] > 0.0f ? dout[oc * CELLS + p] : 0.0f;
                if (dz == 0.0f) continue;
                gb[oc] += dz;
                for (int ic = 0; ic < cin; ic++) {
                    const float *inC = in + ic * CELLS;
                    const float *wk = wc + ic * 9;
                    float *gwk = gwc + ic * 9;
                    float *dinC = dinput + ic * CELLS;
                    for (int dy = 0; dy < 3; dy++) {
                        int rr = r + dy - 1;
                        if (rr < 0 || rr >= SIZE) continue;
                        for (int dx = 0; dx < 3; dx++) {
                            int cc = c + dx - 1;
                            if (cc < 0 || cc >= SIZE) continue;
                            int k = dy * 3 + dx;
                            float v = inC[rr * SIZE + cc];
                            gwk[k] += dz * v;
                            dinC[rr * SIZE + cc] += dz * wk[k];
                        }
                    }
                }
            }
        }
    }
}

// 一个样本的前向+反向；直接累加到线程局部梯度 g
static void train_sample(const float a0[2 * CELLS], int label, const vector<float> &W,
                         vector<float> &g, double &lossSum)
{
    float a1[C1 * CELLS], a2[C2 * CELLS], a3[C3 * CELLS], a4[C4 * CELLS];
    float z[CELLS], dlog[CELLS];
    float d4[C4 * CELLS], d3[C3 * CELLS], d2[C2 * CELLS], d1[C1 * CELLS], d0[2 * CELLS];

    conv_forward(a0, 2, C1, W.data(), O_W1, O_B1, a1);
    conv_forward(a1, C1, C2, W.data(), O_W2, O_B2, a2);
    conv_forward(a2, C2, C3, W.data(), O_W3, O_B3, a3);
    conv_forward(a3, C3, C4, W.data(), O_W4, O_B4, a4);
    head_forward(a4, W.data(), z);

    // 只对空格做 softmax；已落子位置梯度为 0
    float mx = -1e30f;
    for (int p = 0; p < CELLS; p++) {
        if (a0[p] == 0.0f && a0[CELLS + p] == 0.0f && z[p] > mx) mx = z[p];
    }
    double sum = 0.0;
    for (int p = 0; p < CELLS; p++) {
        if (a0[p] == 0.0f && a0[CELLS + p] == 0.0f) {
            dlog[p] = expf(z[p] - mx);
            sum += dlog[p];
        } else dlog[p] = 0.0f;
    }
    double pLabel = (sum > 0.0) ? (dlog[label] / sum) : 1e-12;
    if (pLabel < 1e-12) pLabel = 1e-12;
    lossSum += -log(pLabel);
    for (int p = 0; p < CELLS; p++) {
        if (a0[p] == 0.0f && a0[CELLS + p] == 0.0f) {
            float pv = (float)(dlog[p] / sum);
            dlog[p] = pv - (p == label ? 1.0f : 0.0f);
        } else dlog[p] = 0.0f;
    }

    // 头部反向
    float *ghw = g.data() + O_WH;
    float *ghb = g.data() + O_BH;
    for (int p = 0; p < CELLS; p++) {
        float dz = dlog[p];
        ghb[0] += dz;
        for (int i = 0; i < 64; i++) {
            ghw[i] += dz * a4[i * CELLS + p];
            d4[i * CELLS + p] = dz * W[O_WH + i];
        }
    }

    conv_backward(a3, a4, d4, C3, C4, W.data(), O_W4, O_B4, d3, g.data(), g.data() + O_B4);
    conv_backward(a2, a3, d3, C2, C3, W.data(), O_W3, O_B3, d2, g.data(), g.data() + O_B3);
    conv_backward(a1, a2, d2, C1, C2, W.data(), O_W2, O_B2, d1, g.data(), g.data() + O_B2);
    conv_backward(a0, a1, d1, 2, C1, W.data(), O_W1, O_B1, d0, g.data(), g.data() + O_B1);
}

// 仅前向：返回 top1 是否命中、top5 是否命中
static void eval_sample(const float a0[2 * CELLS], int label, const vector<float> &W,
                        int &top1, int &top5)
{
    float a1[C1 * CELLS], a2[C2 * CELLS], a3[C3 * CELLS], a4[C4 * CELLS], z[CELLS];
    conv_forward(a0, 2, C1, W.data(), O_W1, O_B1, a1);
    conv_forward(a1, C1, C2, W.data(), O_W2, O_B2, a2);
    conv_forward(a2, C2, C3, W.data(), O_W3, O_B3, a3);
    conv_forward(a3, C3, C4, W.data(), O_W4, O_B4, a4);
    head_forward(a4, W.data(), z);
    float mx = -1e30f;
    for (int p = 0; p < CELLS; p++) if (a0[p] == 0.0f && a0[CELLS + p] == 0.0f && z[p] > mx) mx = z[p];
    int order[5] = {-1, -1, -1, -1, -1};
    for (int p = 0; p < CELLS; p++) {
        if (a0[p] != 0.0f || a0[CELLS + p] != 0.0f) continue;
        for (int k = 0; k < 5; k++) {
            if (order[k] < 0 || z[p] > z[order[k]]) {
                for (int j = 4; j > k; j--) order[j] = order[j - 1];
                order[k] = p;
                break;
            }
        }
    }
    top1 += (order[0] == label);
    for (int k = 0; k < 5; k++) if (order[k] == label) { top5 += 1; break; }
}

// 读取 C++ 二进制数据
static void load_data(const char *path, vector<unsigned char> &X,
                      vector<unsigned char> &Y, vector<int> &G)
{
    ifstream fin(path, ios::binary);
    if (!fin) { cout << "cannot open " << path << endl; exit(1); }
    int n = 0;
    fin.read((char *)&n, sizeof(int));
    if (!fin) { cout << "bad data" << endl; exit(1); }
    X.resize((size_t)n * 2 * CELLS);
    Y.resize(n);
    G.resize(n);
    for (int i = 0; i < n; i++) {
        fin.read((char *)&X[(size_t)i * 2 * CELLS], 2 * CELLS);
        fin.read((char *)&Y[i], 1);
        fin.read((char *)&G[i], sizeof(int));
    }
    fin.close();
    cout << "loaded " << n << " samples" << endl;
}

static void transform_input(const unsigned char *src, int k, float *out)
{
    for (int ch = 0; ch < 2; ch++) {
        for (int r = 0; r < SIZE; r++) {
            for (int c = 0; c < SIZE; c++) {
                int rr = r, cc = c;
                if (k & 1) cc = SIZE - 1 - cc;
                if (k & 2) rr = SIZE - 1 - rr;
                out[ch * CELLS + r * SIZE + c] = src[ch * CELLS + rr * SIZE + cc] ? 1.0f : 0.0f;
            }
        }
    }
}
static int transform_label(int y, int k)
{
    int r = y / SIZE, c = y % SIZE;
    if (k & 1) c = SIZE - 1 - c;
    if (k & 2) r = SIZE - 1 - r;
    return r * SIZE + c;
}

int main(int argc, char **argv)
{
    int epochs = (argc > 1) ? atoi(argv[1]) : 25;
    int maxBatches = (argc > 2) ? atoi(argv[2]) : 0;
    omp_set_num_threads(8);

    vector<unsigned char> X, Y;
    vector<int> G;
    load_data("data/rapfi_policy_data.bin", X, Y, G);
    int N = (int)Y.size();
    vector<int> trainIdx, valIdx;
    for (int i = 0; i < N; i++) {
        unsigned int h = (unsigned int)G[i] * 2654435761u;
        if (h % 10 == 0) valIdx.push_back(i);
        else trainIdx.push_back(i);
    }
    cout << "train " << trainIdx.size() << " val " << valIdx.size() << endl;

    vector<float> W;
    init_weights(W);
    vector<float> M(N_PARAM, 0.0f), V(N_PARAM, 0.0f);
    int threads = 8;
    vector< vector<float> > tg(threads, vector<float>(N_PARAM, 0.0f));
    double beta1 = 0.9, beta2 = 0.999, eps = 1e-8, lr = 0.002;
    int step = 0;
    const int batchSize = 256;
    const int nBatch = ((int)trainIdx.size() + batchSize - 1) / batchSize;
    clock_t t0 = clock();

    for (int ep = 1; ep <= epochs; ep++) {
        double epochLoss = 0.0;
        int seen = 0;
        for (int k = 0; k < 4; k++) {
            // 打乱训练顺序
            for (int i = (int)trainIdx.size() - 1; i > 0; i--) {
                int j = (int)(rnd01() * (i + 1));
                swap(trainIdx[i], trainIdx[j]);
            }
            for (int b = 0; b < nBatch; b++) {
                if (maxBatches > 0 && b >= maxBatches) break;
                int start = b * batchSize;
                int bs = min(batchSize, (int)trainIdx.size() - start);
                for (int t = 0; t < threads; t++) fill(tg[t].begin(), tg[t].end(), 0.0f);
                double batchLoss = 0.0;
                #pragma omp parallel for schedule(static)
                for (int s = 0; s < bs; s++) {
                    int idx = trainIdx[start + s];
                    float a0[2 * CELLS];
                    transform_input(&X[(size_t)idx * 2 * CELLS], k, a0);
                    int yy = transform_label(Y[idx], k);
                    int tid = omp_get_thread_num();
                    double loss = 0.0;
                    train_sample(a0, yy, W, tg[tid], loss);
                    #pragma omp atomic
                    batchLoss += loss;
                }
                // 平均梯度 + Adam
                step++;
                double bc1 = 1.0 - pow(beta1, step), bc2 = 1.0 - pow(beta2, step);
                for (int i = 0; i < N_PARAM; i++) {
                    float gr = 0.0f;
                    for (int t = 0; t < threads; t++) gr += tg[t][i];
                    gr /= (float)bs;
                    M[i] = (float)(beta1 * M[i] + (1.0 - beta1) * gr);
                    V[i] = (float)(beta2 * V[i] + (1.0 - beta2) * gr * gr);
                    float mh = (float)(M[i] / bc1), vh = (float)(V[i] / bc2);
                    W[i] -= (float)(lr * mh / (sqrt(vh) + eps));
                }
                epochLoss += batchLoss;
                seen += bs;
                if (b == 0 || b == nBatch - 1)
                    cout << "ep " << ep << " k " << k << " batch " << (b + 1)
                         << "/" << nBatch << " loss " << batchLoss / bs << endl;
            }
            if (maxBatches > 0) break;
        }
        // 验证
        int vtop1 = 0, vtop5 = 0;
        #pragma omp parallel for schedule(static) reduction(+:vtop1,vtop5)
        for (int i = 0; i < (int)valIdx.size(); i++) {
            int idx = valIdx[i];
            float a0[2 * CELLS];
            transform_input(&X[(size_t)idx * 2 * CELLS], 0, a0);
            int t1 = 0, t5 = 0;
            eval_sample(a0, Y[idx], W, t1, t5);
            vtop1 += t1; vtop5 += t5;
        }
        double sec = (double)(clock() - t0) / CLOCKS_PER_SEC;
        cout << "EPOCH " << ep << " train_loss " << (seen ? epochLoss / seen : 0.0)
             << " val_top1 " << (100.0 * vtop1 / valIdx.size()) << "% val_top5 "
             << (100.0 * vtop5 / valIdx.size()) << "% time " << sec << " s" << endl;
        cout << flush;
    }

    ofstream fout("data/rapfi_policy_cpp.bin", ios::binary);
    fout.write((const char *)W.data(), sizeof(float) * N_PARAM);
    fout.close();
    cout << "saved data/rapfi_policy_cpp.bin" << endl;
    return 0;
}
