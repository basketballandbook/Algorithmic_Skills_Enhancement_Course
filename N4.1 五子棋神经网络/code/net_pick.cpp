#include <iostream>                 // 使用 cout，需要这个头文件
#include <iomanip>                  // 使用 fixed、setprecision
#include "gomoku.h"                 // 使用棋盘、候选点、落子函数
#include "features.h"               // 使用 make_features
#include "nn.h"                     // 使用 Net 和 net_forward

using namespace std;                // 直接写 cout、setprecision

int main(void)                      // 主函数：看神经网络怎样给候选点打分
{
    int board[SIZE][SIZE];          // 15×15 的棋盘
    int r, c, br = 7, bc = 7, count = 0; // 遍历坐标、最好点、候选点数量
    Net net;                        // 训练好的网络
    double x[FEATURE_N], hidden[NN_HID]; // 16 个特征、12 个隐藏输出
    double out, best = -1.0;        // 当前分数、最高分数

    clear_board(board);             // 先把棋盘清空
    drop_stone(board, 7, 5, BLACK); // X 放在 (7,5)
    drop_stone(board, 7, 6, BLACK); // X 放在 (7,6)
    drop_stone(board, 7, 7, BLACK); // X 放在 (7,7)
    drop_stone(board, 6, 6, WHITE); // O 放在 (6,6)
    drop_stone(board, 8, 6, WHITE); // O 放在 (8,6)

    if (!net_load(&net, "data/weights.txt")) { // 读取训练好的权重
        cout << "cannot load data/weights.txt, run train first" << endl; // 读不到就提示
        return 1;                   // 程序出错退出
    }

    for (r = 0; r < SIZE; r++) {    // 遍历每一行
        for (c = 0; c < SIZE; c++) { // 遍历每一列
            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过
            if (!near_stone(board, r, c)) continue; // 不是候选点就跳过
            count++;                // 候选点数量加 1
            make_features(board, r, c, BLACK, x); // 算这个候选点的 16 个特征
            out = net_forward(&net, x, hidden); // 网络给这一步打分
            if (out > best) {       // 如果分数比目前最高还高
                best = out;         // 记下最高分
                br = r;             // 记下最好的行号
                bc = c;             // 记下最好的列号
            }
        }
    }

    if (count == 0) {               // 棋盘为空时没有候选点
        br = 7;                     // 按约定下天元
        bc = 7;                     // 天元的列号
        best = 0.5;                 // 没有评分时给一个中间分
    }

    cout << fixed << setprecision(3); // 输出保留 3 位小数
    cout << "candidate points = " << count << endl; // 打印候选点数量
    cout << "network picks (" << br << "," << bc << ")" // 打印网络选的坐标
         << ", score = " << best << endl; // 打印这一手的评分
    return 0;                       // 程序正常结束
}
