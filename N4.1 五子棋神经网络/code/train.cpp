#include <iostream>                 // 使用 cout，需要这个头文件
#include <fstream>                  // 使用 ifstream、ofstream，需要这个头文件
#include <iomanip>                  // 使用 fixed、setprecision、setw
#include <cstdlib>                  // 使用 rand、srand，需要这个头文件
#include "nn.h"                     // 使用 Net 和网络函数

using namespace std;                // 直接写 cout、ifstream、ofstream

#define MAX_SAMPLES 6000            // 最多读入 6000 条样本
#define EPOCHS 80                   // 训练 80 轮
#define LEARN_RATE 0.5              // 学习率 0.5

struct Sample {                     // 一条训练样本
    double x[FEATURE_N];            // 16 个特征
    int label;                      // 标签 0 或 1
};

static Sample all[MAX_SAMPLES];      // 所有样本
static Sample train_set[MAX_SAMPLES]; // 训练集
static Sample test_set[MAX_SAMPLES];  // 测试集
static int n_all = 0, n_train = 0, n_test = 0; // 三个集合的数量

static int load_data(const char *path) // 从文件读入数据，成功返回 1
{
    ifstream in(path);              // 打开文件，准备读取
    int i, j, n;                    // i 是样本下标，j 是特征下标，n 是样本数
    if (!in) return 0;              // 文件打不开，返回 0
    if (!(in >> n)) return 0;       // 读第一行的样本数
    if (n > MAX_SAMPLES) n = MAX_SAMPLES; // 超过上限就只读上限那么多
    for (i = 0; i < n; i++) {       // 读每一条样本
        for (j = 0; j < FEATURE_N; j++) // 读 16 个特征
            if (!(in >> all[i].x[j])) return 0; // 读一个特征
        if (!(in >> all[i].label)) return 0; // 读标签
    }
    in.close();                     // 关闭文件
    n_all = n;                      // 保存样本总数
    return 1;                       // 读取成功
}

static double accuracy(Net *net, Sample set[], int n) // 在 set 上算准确率
{
    int i, ok = 0;                  // ok 是猜对的条数
    double hidden[NN_HID];          // 存隐藏输出
    for (i = 0; i < n; i++) {       // 遍历每一条样本
        double out = net_forward(net, set[i].x, hidden); // 前向计算，得到输出
        int pred = (out >= 0.5) ? 1 : 0; // 输出 >= 0.5 就猜 1，否则猜 0
        if (pred == set[i].label) ok++; // 猜对了，ok 加 1
    }
    return (double)ok / n;          // 返回准确率
}

int main(void)                      // 主函数：读数据、切分、训练、保存
{
    Net net;                        // 网络对象
    int i, e, k;                    // i 是样本下标，e 是轮数，k 是特征下标
    double hidden[NN_HID], loss_sum, acc0, acc1; // 隐藏输出、损失总和、前后准确率

    if (!load_data("data/gomoku_data.txt")) { // 读取数据
        cout << "cannot read data/gomoku_data.txt, run gen_data first" << endl; // 读不到就提示
        return 1;                   // 程序出错退出
    }
    cout << "loaded " << n_all << " rows" << endl; // 打印读入了多少条

    /* 固定随机种子，先打乱，再切出 80% 训练、20% 测试 */
    srand(777);                     // 固定洗牌种子
    for (i = n_all - 1; i > 0; i--) { // 从后往前打乱
        int j = rand() % (i + 1);   // 随机找一个位置
        Sample t = all[i]; all[i] = all[j]; all[j] = t; // 交换整条样本
    }
    n_train = n_all * 8 / 10;       // 80% 当训练集
    n_test = n_all - n_train;       // 剩下 20% 当测试集
    for (i = 0; i < n_train; i++) train_set[i] = all[i]; // 复制训练集
    for (i = 0; i < n_test; i++) test_set[i] = all[n_train + i]; // 复制测试集
    cout << "train=" << n_train << " test=" << n_test << endl; // 打印切分结果

    net_init(&net, 12345);          // 随机初始化网络
    acc0 = accuracy(&net, test_set, n_test); // 训练前的测试准确率
    cout << fixed << setprecision(2) << "before training accuracy = " // 打印训练前准确率
         << acc0 * 100.0 << "%" << endl;

    for (e = 1; e <= EPOCHS; e++) { // 训练 80 轮
        /* 每轮都重新打乱训练集 */
        for (i = n_train - 1; i > 0; i--) { // 从后往前打乱
            int j = rand() % (i + 1); // 随机找一个位置
            Sample t = train_set[i]; train_set[i] = train_set[j]; train_set[j] = t; // 交换
        }
        loss_sum = 0.0;             // 这一轮的总损失清零
        for (i = 0; i < n_train; i++) // 逐条训练
            loss_sum += net_train_one(&net, train_set[i].x, train_set[i].label, // 训练并累加损失
                                      LEARN_RATE, hidden);
        if (e == 1 || e % 10 == 0) { // 第 1 轮和每 10 轮打印一次
            cout << "epoch " << setw(3) << e // 打印轮数
                 << "  loss " << fixed << setprecision(4) << loss_sum / n_train // 打印平均损失
                 << "  train_acc " << setprecision(2) // 切换成 2 位小数
                 << accuracy(&net, train_set, n_train) * 100.0 << "%" // 训练准确率
                 << "  test_acc " // 测试准确率
                 << accuracy(&net, test_set, n_test) * 100.0 << "%" << endl;
        }
    }

    acc1 = accuracy(&net, test_set, n_test); // 训练后的测试准确率
    cout << "after training accuracy = " << acc1 * 100.0 << "%" << endl; // 打印训练后准确率
    cout << "improvement = +" << (acc1 - acc0) * 100.0 << "%" << endl; // 打印提升幅度

    if (!net_save(&net, "data/weights.txt")) { // 保存权重
        cout << "cannot save data/weights.txt" << endl; // 保存失败提示
        return 1;                   // 程序出错退出
    }

    ofstream out("data/test_data.txt"); // 打开测试集文件准备写入
    if (out) {                      // 打开成功
        out << n_test << "\n";     // 第一行写测试集数量
        out << fixed << setprecision(4); // 特征统一保留 4 位小数
        for (i = 0; i < n_test; i++) { // 写每条测试样本
            for (k = 0; k < FEATURE_N; k++) // 写 16 个特征
                out << test_set[i].x[k] << " "; // 每个特征后面空一格
            out << test_set[i].label << "\n"; // 写标签并换行
        }
        out.close();                // 关闭文件
    }
    cout << "weights saved to data/weights.txt" << endl; // 打印保存成功
    return 0;                       // 程序正常结束
}
