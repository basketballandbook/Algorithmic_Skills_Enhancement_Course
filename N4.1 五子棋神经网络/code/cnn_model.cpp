// 全盘卷积网络的结构与参数量：2 -> 32 -> 64 -> 64 -> 64 -> 1
#include <iostream>
using namespace std;

struct Conv {
    int cin, cout;                  // 输入通道、输出通道
    int weight_count() const {      // 3×3 卷积核 + 偏置
        return cout * (cin * 3 * 3 + 1);
    }
};

int main()
{
    Conv layers[4] = {              // 四层卷积分工
        {2, 32},                    // 第一层：2 -> 32
        {32, 64},                   // 第二层：32 -> 64
        {64, 64},                   // 第三层：64 -> 64
        {64, 64}                    // 第四层：64 -> 64
    };
    int total = 0;
    for (int i = 0; i < 4; i++) {
        int n = layers[i].weight_count();
        cout << "第 " << (i + 1) << " 层: "
             << layers[i].cin << " -> " << layers[i].cout
             << "，参数 " << n << endl;
        total += n;
    }
    int head = 64 * 1 * 1 + 1;      // 1×1 输出头：64 个权重 + 1 个偏置
    total += head;
    cout << "输出头: 64 -> 1，参数 " << head << endl;
    cout << "总参数: " << total << endl; // 应输出 93025
    return 0;
}
