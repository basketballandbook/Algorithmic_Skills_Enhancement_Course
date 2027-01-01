#include <iostream>                 // 使用 cout，需要这个头文件
#include <iomanip>                  // 使用 fixed、setprecision
#include "gomoku.h"                 // 使用棋盘、落子、判赢函数
#include "tactics.h"                // 使用威胁点检查函数
#include "features.h"               // 使用 make_features
#include "nn.h"                     // 使用 Net 和 net_forward

using namespace std;                // 直接写 cout、setprecision

int main(void)                      // 主函数：分析“活四为什么堵不住”
{
    int board[SIZE][SIZE];          // 15×15 的棋盘
    int xr[225], xc[225], orow[225], ocol[225]; // X、O 的赢点
    int nx, no;                     // X、O 各有多少个马上赢的点
    int r, c, br = 7, bc = 7;       // 遍历坐标、网络选点
    double best = -1.0, out;        // 网络最高分、当前分数
    double x[FEATURE_N], hidden[NN_HID]; // 16 个特征、12 个隐藏输出
    Net net;                        // 训练好的网络

    clear_board(board);             // 清空棋盘
    drop_stone(board, 7, 5, BLACK); // X 在 (7,5)
    drop_stone(board, 7, 6, BLACK); // X 在 (7,6)
    drop_stone(board, 7, 7, BLACK); // X 在 (7,7)
    drop_stone(board, 7, 8, BLACK); // X 在 (7,8)，横着四颗
    drop_stone(board, 6, 6, WHITE); // O 在 (6,6)
    drop_stone(board, 8, 6, WHITE); // O 在 (8,6)

    nx = list_winning_moves(board, BLACK, xr, xc); // 找 X 马上能赢的点
    no = list_winning_moves(board, WHITE, orow, ocol); // 找 O 马上能赢的点
    cout << "X immediate winning points: " << nx << endl; // 打印 X 的赢点数量
    for (int i = 0; i < nx; i++)    // 逐个打印 X 的赢点
        cout << "  (" << xr[i] << "," << xc[i] << ")" << endl; // 打印坐标
    cout << "O immediate winning points: " << no << endl; // 打印 O 的赢点数量

    if (!net_load(&net, "data/weights.txt")) { // 读取训练好的网络
        cout << "cannot load data/weights.txt, run train first" << endl; // 读不到就提示
        return 1;                   // 出错退出
    }

    for (r = 0; r < SIZE; r++) {    // 遍历每一行
        for (c = 0; c < SIZE; c++) { // 遍历每一列
            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过
            make_features(board, r, c, WHITE, x); // 算全盘版的 16 个特征
            out = net_forward(&net, x, hidden); // 网络给这个空位打分
            if (out > best) {       // 分数比目前最高还高
                best = out;         // 记下最高分
                br = r;             // 记下最好的行号
                bc = c;             // 记下最好的列号
            }
        }
    }

    cout << fixed << setprecision(3); // 输出保留 3 位小数
    cout << "Network (O) picks (" << br << "," << bc // 打印网络选点
         << "), score = " << best << endl; // 打印分数
    if (nx >= 2) {                  // X 有两个赢点
        cout << "X has two winning points: O can only block one." << endl; // 说明堵不完
        cout << "After O blocks one, X wins at the other." << endl; // 说明结果
    }
    return 0;                       // 程序正常结束
}
