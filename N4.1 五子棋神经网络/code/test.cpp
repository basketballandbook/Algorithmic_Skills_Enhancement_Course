#include <iostream>                 // 使用 cout，需要这个头文件
#include <fstream>                  // 使用 ifstream，需要这个头文件
#include <iomanip>                  // 使用 fixed、setprecision
#include "nn.h"                     // 使用 Net 和网络函数

using namespace std;                // 直接写 cout、ifstream、setprecision

#define MAX_TEST 3000               // 最多读入 3000 条测试样本

struct Sample {                     // 一条测试样本
    double x[FEATURE_N];            // 16 个特征
    int label;                      // 正确答案
};

static Sample test_set[MAX_TEST];    // 测试集数组

static int load_test(const char *path) // 读入测试集，返回条数（0 表示失败）
{
    ifstream in(path);               // 打开文件，准备读取
    int i, j, n;                    // i 是样本下标，j 是特征下标，n 是条数
    if (!in) return 0;               // 文件打不开
    if (!(in >> n)) return 0;        // 读第一行条数
    if (n > MAX_TEST) n = MAX_TEST; // 不超过数组上限
    for (i = 0; i < n; i++) {       // 读每一条样本
        for (j = 0; j < FEATURE_N; j++) // 读 16 个特征
            if (!(in >> test_set[i].x[j])) return 0; // 读一个特征
        if (!(in >> test_set[i].label)) return 0; // 读标签
    }
    in.close();                      // 关闭文件
    return n;                       // 返回读了多少条
}

static void report(const char *name, Net *net, int n) // 打印某个网络的测试结果
{
    int i, ok = 0;                  // ok 是猜对的条数
    double hidden[NN_HID];          // 存隐藏输出
    cout << "\n" << name << endl;   // 打印标题
    for (i = 0; i < n; i++) {       // 遍历每一条测试样本
        double out = net_forward(net, test_set[i].x, hidden); // 前向计算，得到输出
        if ((out >= 0.5 ? 1 : 0) == test_set[i].label) ok++; // 猜对了就 ok 加 1
        if (i < 5) {                // 只打印前 5 条细节
            cout << "  sample " << i + 1 // 打印样本编号
                 << ": label=" << test_set[i].label // 打印正确答案
                 << "  output=" << fixed << setprecision(3) << out // 打印输出
                 << "  " << (out >= 0.5 ? "good move" : "not best") << endl; // 模型的判断
        }
    }
    cout << "  accuracy = " << setprecision(1) << 100.0 * ok / n << "%" << endl; // 打印准确率
}

int main(void)                      // 主函数：比较训练前后的准确率
{
    Net random_net, trained_net;    // 随机网络和训练好的网络
    int n = load_test("data/test_data.txt"); // 读测试集

    if (n == 0) {                   // 读不到测试集
        cout << "cannot read data/test_data.txt, run train first" << endl; // 提示先训练
        return 1;                   // 程序出错退出
    }
    if (!net_load(&trained_net, "data/weights.txt")) { // 读训练好的权重
        cout << "cannot read data/weights.txt, run train first" << endl; // 读不到就提示
        return 1;                   // 程序出错退出
    }

    net_init(&random_net, 12345);   // 用同样的种子生成随机网络
    report("A. before training (random weights)", &random_net, n); // 打印训练前结果
    report("B. after training", &trained_net, n); // 打印训练后结果
    return 0;                       // 程序正常结束
}
