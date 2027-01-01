#include <iostream>                 // 使用 cout、cin，需要这个头文件
#include <iomanip>                  // 使用 fixed、setprecision
#include "gomoku.h"                 // 使用棋盘、落子、判赢函数
#include "features.h"               // 使用 make_features
#include "nn.h"                     // 使用 Net 和 net_forward
#include "tactics.h"                // 使用威胁点检查函数

using namespace std;                // 直接写 cout、cin、setprecision

/* 全盘版网络选点：所有空位都打分 */
static int network_move_all(Net *net, int board[SIZE][SIZE], int player, // 网络、棋盘、玩家
                            int *out_r, int *out_c, double *out_score)     // 输出：坐标和分数
{
    int r, c, count = 0;            // 遍历坐标、空位数量
    int br = 7, bc = 7;             // 最好的坐标
    double best = -1.0;             // 目前最高分
    double x[FEATURE_N], hidden[NN_HID]; // 16 个特征、12 个隐藏输出

    for (r = 0; r < SIZE; r++) {    // 每一行
        for (c = 0; c < SIZE; c++) { // 每一列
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

    *out_r = br;                    // 写回坐标
    *out_c = bc;                    // 写回坐标
    *out_score = count ? best : 0.0; // 写回分数
    return count;                   // 返回比较了多少个空位
}

/* 战术版选点：先赢、再堵、再防活四，最后才问网络 */
static int smart_move(Net *net, int board[SIZE][SIZE], int player, // 网络、棋盘、玩家
                      int *out_r, int *out_c, double *out_score, int *out_reason) // 结果
{
    int rows[225], cols[225];       // 找出来的点
    int n;                          // 找到的数量
    int other = 3 - player;         // 对手

    n = list_winning_moves(board, player, rows, cols); // 我能马上赢吗
    if (n > 0) {                    // 有，直接赢
        *out_r = rows[0];           // 行号
        *out_c = cols[0];           // 列号
        *out_score = 1.0;           // 赢棋分数
        *out_reason = 0;            // 原因：马上赢
        return 1;                   // 选好了
    }

    n = list_winning_moves(board, other, rows, cols); // 对手能马上赢吗
    if (n > 0) {                    // 有，必须堵
        *out_r = rows[0];           // 堵第一个赢点
        *out_c = cols[0];           // 列号
        *out_score = 1.0;           // 打法分数
        *out_reason = n > 1 ? 5 : 1; // 两个赢点就堵不完，标成 5
        return 1;                   // 选好了
    }

    n = list_open_four_moves(board, player, rows, cols); // 我能形成活四吗
    if (n > 0) {                    // 有，形成活四
        *out_r = rows[0];           // 行号
        *out_c = cols[0];           // 列号
        *out_score = 1.0;           // 打法分数
        *out_reason = 2;            // 原因：自己形成活四
        return 1;                   // 选好了
    }

    n = list_open_four_moves(board, other, rows, cols); // 对手能形成活四吗
    if (n > 0) {                    // 有，提前堵住这个点
        *out_r = rows[0];           // 行号
        *out_c = cols[0];           // 列号
        *out_score = 1.0;           // 打法分数
        *out_reason = 3;            // 原因：防止对手形成活四
        return 1;                   // 选好了
    }

    network_move_all(net, board, player, out_r, out_c, out_score); // 没有紧急威胁，问网络
    *out_reason = 4;                // 原因：网络选点
    return 1;                       // 选好了
}

int main(void)                      // 主函数：和战术版下一盘
{
    int board[SIZE][SIZE];          // 15×15 的棋盘
    int r, c, ar, ac, reason;       // 输入坐标、选点坐标、战术原因
    double score;                   // 打分
    Net net;                        // 训练好的网络

    if (!net_load(&net, "data/weights.txt")) { // 读取权重
        cout << "cannot load data/weights.txt, run train first" << endl; // 提示
        return 1;                   // 出错退出
    }

    clear_board(board);             // 清空棋盘
    cout << "You are X, tactical network is O." << endl; // 说明身份
    cout << "Enter: row col   (-1 -1 quits)" << endl;    // 输入提示

    while (1) {                     // 一直下
        print_board(board);         // 打印棋盘

        cout << "Your move: ";     // 提示输入
        if (!(cin >> r >> c)) break; // 输入失败结束
        if (r == -1 && c == -1) break; // 退出
        if (!drop_stone(board, r, c, BLACK)) { // 落子失败
            cout << "Invalid move, try again." << endl; // 提示
            continue;               // 重新输入
        }

        if (check_win(board, r, c, BLACK)) { // 你赢了
            print_board(board);     // 打印最后棋盘
            cout << "You win!" << endl; // 打印结果
            break;                  // 结束
        }
        if (board_full(board)) {    // 平局
            print_board(board);     // 打印最后棋盘
            cout << "It is a draw." << endl; // 打印结果
            break;                  // 结束
        }

        smart_move(&net, board, WHITE, &ar, &ac, &score, &reason); // 战术版选点
        drop_stone(board, ar, ac, WHITE); // 落子
        if (reason == 0) cout << "Smart O: win now at "; // 马上赢
        else if (reason == 1) cout << "Smart O: block immediate win at "; // 堵五
        else if (reason == 2) cout << "Smart O: make open four at "; // 做活四
        else if (reason == 3) cout << "Smart O: prevent open four at "; // 防活四
        else if (reason == 5) cout << "Smart O: block one of two wins at "; // 两个赢点
        else cout << "Smart O: network move at "; // 网络选点
        cout << "(" << ar << "," << ac << ")" << endl; // 打印坐标
        if (reason == 4) cout << "  network score = " << fixed << setprecision(3) << score << endl; // 打印网络分数

        if (check_win(board, ar, ac, WHITE)) { // 网络赢了
            print_board(board);     // 打印最后棋盘
            cout << "Tactical network wins!" << endl; // 打印结果
            break;                  // 结束
        }
        if (board_full(board)) {    // 平局
            print_board(board);     // 打印最后棋盘
            cout << "It is a draw." << endl; // 打印结果
            break;                  // 结束
        }
    }

    cout << "Game over." << endl;  // 结束
    return 0;                       // 正常结束
}
