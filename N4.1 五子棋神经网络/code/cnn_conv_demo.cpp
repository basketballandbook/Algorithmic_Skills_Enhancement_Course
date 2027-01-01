// 3×3 卷积演示：5×5 输入 + 补一圈 0 -> 17? 这里用 5×5 演示，输出仍是 5×5
#include <iostream>
using namespace std;

const int N = 5;                    // 演示用棋盘 5×5

int main()
{
    float input[N][N] = {           // 输入棋盘
        {0,0,0,0,0},
        {0,1,0,0,0},
        {0,1,1,0,0},
        {0,0,0,1,0},
        {0,0,0,0,0}
    };
    float kernel[3][3] = {          // 一个 3×3 卷积核
        {1,0,0},
        {0,1,0},
        {0,0,1}
    };

    cout << "输入 5×5：" << endl;     // 打印输入
    for (int r = 0; r < N; r++) {
        for (int c = 0; c < N; c++) cout << (int)input[r][c] << " ";
        cout << endl;
    }

    cout << "补一圈 0 后，3×3 窗口滑动：" << endl;
    for (int r = 0; r < N; r++) {
        for (int c = 0; c < N; c++) {
            float sum = 0.0f;
            for (int dy = 0; dy < 3; dy++) {
                for (int dx = 0; dx < 3; dx++) {
                    int rr = r + dy - 1;      // 窗口中心在 (r,c)
                    int cc = c + dx - 1;
                    if (rr < 0 || rr >= N || cc < 0 || cc >= N) continue; // 补的 0
                    sum += input[rr][cc] * kernel[dy][dx];
                }
            }
            cout << (sum > 0 ? sum : 0) << " "; // 这里演示 ReLU
        }
        cout << endl;
    }
    return 0;
}
