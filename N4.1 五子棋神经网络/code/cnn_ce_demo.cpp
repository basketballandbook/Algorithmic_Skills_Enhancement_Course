// 交叉熵演示：老师给一个目标落点，网络给 5 个候选概率
#include <iostream>
#include <cmath>
using namespace std;

int main()
{
    float z[5] = {0.0f, 0.0f, 2.0f, 0.0f, 0.0f}; // 网络原始分数
    float target[5] = {0, 0, 1, 0, 0};          // 老师目标：第 3 个点
    float maxz = z[0];
    for (int i = 1; i < 5; i++) if (z[i] > maxz) maxz = z[i];
    float sum = 0.0f;
    for (int i = 0; i < 5; i++) sum += expf(z[i] - maxz);
    float p[5];
    for (int i = 0; i < 5; i++) p[i] = expf(z[i] - maxz) / sum;

    float loss = -logf(p[2]);                    // 老师点的概率越低，损失越大
    cout << "网络概率: ";
    for (int i = 0; i < 5; i++) cout << p[i] << " ";
    cout << endl;
    cout << "老师目标概率: ";
    for (int i = 0; i < 5; i++) cout << target[i] << " ";
    cout << endl;
    cout << "交叉熵损失: " << loss << endl;
    cout << "训练会让第 3 个点的概率上升，其他点下降。" << endl;
    return 0;
}
