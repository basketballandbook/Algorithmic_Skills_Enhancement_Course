#include <iostream>                 // 使用 cout、cin，需要这个头文件
#include <iomanip>                  // 使用 fixed、setprecision
#include "gomoku.h"                 // 使用棋盘、落子、判赢函数
#include "features.h"               // 使用 make_features
#include "nn.h"                     // 使用 Net 和 net_forward

using namespace std;                // 直接写 cout、cin、setprecision

/* 全盘版：给所有空位打分，不再只看棋子附近 2 格 */
static int network_move_all(Net *net, int board[SIZE][SIZE], int player, // 网络、棋盘、当前玩家
                            int *out_r, int *out_c, double *out_score)     // 输出：坐标和分数
{
    int r, c, count = 0;            // 遍历坐标、空位数量
    int br = 7, bc = 7;             // 最好的坐标，默认天元
    double best = -1.0;             // 目前最高分
    double x[FEATURE_N], hidden[NN_HID]; // 16 个特征、12 个隐藏输出

    for (r = 0; r < SIZE; r++) {    // 遍历每一行
        for (c = 0; c < SIZE; c++) { // 遍历每一列
            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过
            count++;                // 空位数量加 1
            make_features(board, r, c, player, x); // 算这个空位的 16 个特征
            double out = net_forward(net, x, hidden); // 网络给这一步打分
            if (out > best) {       // 比目前最高还高
                best = out;         // 更新最高分
                br = r;             // 更新最好行号
                bc = c;             // 更新最好列号
            }
        }
    }

    if (count == 0) {               // 棋盘下满，没有空位
        br = 7;                     // 返回一个合法坐标
        bc = 7;                     // 列号
        best = 0.0;                 // 分数
    }

    *out_r = br;                    // 把行号写回主程序
    *out_c = bc;                    // 把列号写回主程序
    *out_score = best;              // 把分数写回主程序
    return count;                   // 返回比较了多少个空位
}

int main(void)                      // 主函数：人机对弈
{
    int board[SIZE][SIZE];          // 15×15 的棋盘
    int r, c, ar, ac, checked;      // 你输入的坐标、网络选出的坐标、空位数量
    double score;                   // 网络给这一步的分数
    Net net;                        // 训练好的网络

    if (!net_load(&net, "data/weights.txt")) { // 读取训练好的权重
        cout << "cannot load data/weights.txt, run train first" << endl; // 提醒先训练
        return 1;                   // 程序出错退出
    }

    clear_board(board);             // 清空棋盘
    cout << "You are X, trained network is O." << endl; // 说明谁执黑谁执白
    cout << "Full-board version: every empty point is scored." << endl; // 说明这是全盘版
    cout << "Enter: row col   (-1 -1 quits)" << endl;   // 输入提示

    while (1) {                     // 一直下，直到有人赢或你退出
        print_board(board);         // 先打印当前棋盘

        cout << "Your move: ";     // 提示你输入
        if (!(cin >> r >> c)) break; // 输入失败就结束
        if (r == -1 && c == -1) break; // 输入 -1 -1 就退出
        if (!drop_stone(board, r, c, BLACK)) { // 落子失败
            cout << "Invalid move, try again." << endl; // 提示重新输入
            continue;               // 回到循环开头
        }

        if (check_win(board, r, c, BLACK)) { // 你连成五子
            print_board(board);     // 打印最后棋盘
            cout << "You win!" << endl; // 打印结果
            break;                  // 结束游戏
        }
        if (board_full(board)) {    // 棋盘下满
            print_board(board);     // 打印最后棋盘
            cout << "It is a draw." << endl; // 打印平局
            break;                  // 结束游戏
        }

        checked = network_move_all(&net, board, WHITE, &ar, &ac, &score); // 网络选点
        drop_stone(board, ar, ac, WHITE); // 网络落子
        cout << "Network plays: (" << ar << "," << ac << ")" // 打印网络落点
             << ", score = " << fixed << setprecision(3) << score // 打印评分
             << ", empty points checked = " << checked << endl; // 打印检查了多少空位

        if (check_win(board, ar, ac, WHITE)) { // 网络连成五子
            print_board(board);     // 打印最后棋盘
            cout << "Network wins!" << endl; // 打印结果
            break;                  // 结束游戏
        }
        if (board_full(board)) {    // 棋盘下满
            print_board(board);     // 打印最后棋盘
            cout << "It is a draw." << endl; // 打印平局
            break;                  // 结束游戏
        }
    }

    cout << "Game over." << endl;  // 退出时也说一声
    return 0;                       // 程序正常结束
}
