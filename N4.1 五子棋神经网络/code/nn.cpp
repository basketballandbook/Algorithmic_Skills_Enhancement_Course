#include <fstream>                  // 使用 ifstream、ofstream，需要这个头文件
#include <iomanip>                  // 使用 fixed、setprecision，需要这个头文件
#include <cmath>                    // 使用 exp、log，需要这个头文件
#include "nn.h"                     // 包含网络结构体和函数声明

using namespace std;                // 直接写 cout、ofstream、setprecision

static unsigned long rng_state = 12345; // 自己用的随机数状态，初始值是 12345

/* 自己写一个简单的随机数，避免和五子棋程序的 rand() 混在一起 */
static double rnd(void)             // 返回一个 0~1 之间的小数
{
    rng_state = rng_state * 1103515245UL + 12345UL; // 线性同余随机数公式
    return (double)((rng_state >> 16) & 32767) / 32767.0; // 变成 0~1 之间
}

static double sigmoid(double z)     // sigmoid 激活函数
{
    if (z < -40.0) return 0.0;      // 太小，直接返回 0，避免 exp 溢出
    if (z > 40.0) return 1.0;       // 太大，直接返回 1，避免 exp 溢出
    return 1.0 / (1.0 + exp(-z));   // 正常情况：1 / (1 + e 的 -z 次方)
}

void net_init(Net *net, unsigned long seed) // 随机初始化整个网络
{
    int i, j;                       // i 是隐藏神经元，j 是输入
    rng_state = seed;               // 设置随机种子
    for (i = 0; i < NN_HID; i++) {  // 遍历 12 个隐藏神经元
        for (j = 0; j < NN_IN; j++) // 遍历 16 个输入
            net->w1[i][j] = rnd() - 0.5; // 随机权重，范围 -0.5 ~ 0.5
        net->b1[i] = rnd() - 0.5;   // 这个隐藏神经元的偏置
        net->w2[i] = rnd() - 0.5;   // 它连到输出的权重
    }
    net->b2 = rnd() - 0.5;          // 输出层的偏置
}

double net_forward(Net *net, const double x[NN_IN], double hidden[NN_HID]) // 前向计算
{
    int i, j;                       // i 是隐藏神经元，j 是输入
    double z, out_z, out;           // z 是隐藏层加权和，out_z 是输出层加权和

    /* 第一层：16 个输入 -> 12 个隐藏神经元 */
    for (i = 0; i < NN_HID; i++) {  // 遍历 12 个隐藏神经元
        z = net->b1[i];             // 先放这个神经元的偏置
        for (j = 0; j < NN_IN; j++) // 遍历 16 个输入
            z += net->w1[i][j] * x[j]; // 每个输入乘权重，累加到 z
        hidden[i] = sigmoid(z);     // 经过 sigmoid，得到第 i 个隐藏输出
    }

    /* 第二层：12 个隐藏神经元 -> 1 个输出 */
    out_z = net->b2;                // 先放输出神经元的偏置
    for (i = 0; i < NN_HID; i++)    // 遍历 12 个隐藏输出
        out_z += net->w2[i] * hidden[i]; // 每个隐藏输出乘权重，累加到 out_z
    out = sigmoid(out_z);           // 经过 sigmoid，得到最终输出
    return out;                     // 返回最终输出
}

double net_train_one(Net *net, const double x[NN_IN], int label, // 网络、输入、标签
                     double lr, double hidden[NN_HID])           // 学习率、隐藏输出
{
    int i, j;                       // i 是隐藏神经元，j 是输入
    double out, d2, loss, d1[NN_HID]; // out 是输出，d2/d1 是误差，loss 是损失

    out = net_forward(net, x, hidden); // 先做一次前向计算

    /* 交叉熵损失：标签是 0 时看 log(1-out)，标签是 1 时看 log(out) */
    if (out < 1e-12) out = 1e-12;   // 防止 log(0)
    if (out > 1.0 - 1e-12) out = 1.0 - 1e-12; // 防止 log(0)
    loss = -(label * log(out) + (1 - label) * log(1.0 - out)); // 交叉熵公式

    /* 输出层的“责任” */
    d2 = out - label;               // 输出层误差：输出减标签

    /* 隐藏层每个神经元的“责任”：先算，再改 w2 */
    for (i = 0; i < NN_HID; i++)    // 遍历 12 个隐藏神经元
        d1[i] = d2 * net->w2[i] * hidden[i] * (1.0 - hidden[i]); // 按连接分责任

    /* 改第二层的权重和偏置 */
    for (i = 0; i < NN_HID; i++)    // 遍历 12 个输出层权重
        net->w2[i] -= lr * d2 * hidden[i]; // w2 = w2 - 学习率 × 误差 × 隐藏输出
    net->b2 -= lr * d2;             // 输出偏置：b2 = b2 - 学习率 × 误差

    /* 改第一层的权重和偏置 */
    for (i = 0; i < NN_HID; i++) {  // 遍历 12 个隐藏神经元
        for (j = 0; j < NN_IN; j++) // 遍历 16 个输入
            net->w1[i][j] -= lr * d1[i] * x[j]; // w1 = w1 - 学习率 × 责任 × 输入
        net->b1[i] -= lr * d1[i];   // 隐藏偏置：b1 = b1 - 学习率 × 责任
    }

    return loss;                    // 返回这一条样本的损失
}

int net_save(Net *net, const char *path) // 把权重保存到文件
{
    int i, j;                       // i、j 是循环变量
    ofstream out(path);              // 打开文件，准备写入
    if (!out) return 0;              // 打开失败返回 0
    out << NN_IN << " " << NN_HID << "\n"; // 第一行写输入数和隐藏数
    out << fixed << setprecision(8); // 后面的小数都保留 8 位
    for (i = 0; i < NN_HID; i++) {   // 逐行保存 w1
        for (j = 0; j < NN_IN; j++) out << net->w1[i][j] << " "; // 写 16 个权重
        out << "\n";                // 一行写完换行
    }
    for (i = 0; i < NN_HID; i++) out << net->b1[i] << "\n"; // 保存 b1
    for (i = 0; i < NN_HID; i++) out << net->w2[i] << "\n"; // 保存 w2
    out << net->b2 << "\n";        // 保存 b2
    out.close();                    // 关闭文件
    return 1;                       // 保存成功
}

int net_load(Net *net, const char *path) // 从文件读取权重
{
    int i, j, a, b;                 // a、b 用来读文件开头的两个数
    ifstream in(path);               // 打开文件，准备读取
    if (!in) return 0;               // 打开失败返回 0
    if (!(in >> a >> b)) return 0;   // 读 16 和 12
    if (a != NN_IN || b != NN_HID) return 0; // 维度不对，返回 0
    for (i = 0; i < NN_HID; i++)     // 读 12 行 w1
        for (j = 0; j < NN_IN; j++)  // 每行 16 个数
            if (!(in >> net->w1[i][j])) return 0; // 读一个权重
    for (i = 0; i < NN_HID; i++)     // 读 12 个 b1
        if (!(in >> net->b1[i])) return 0;
    for (i = 0; i < NN_HID; i++)     // 读 12 个 w2
        if (!(in >> net->w2[i])) return 0;
    if (!(in >> net->b2)) return 0;  // 读 b2
    in.close();                      // 关闭文件
    return 1;                        // 读取成功
}
