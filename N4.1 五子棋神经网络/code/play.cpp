#include <iostream>                 // 使用 cout，需要这个头文件
#include <cstdlib>                  // 使用 rand、srand，需要这个头文件
#include "gomoku.h"                 // 使用棋盘和规则算法的函数
#include "nn.h"                     // 使用训练好的神经网络

using namespace std;                // 直接写 cout

/* 神经网络选点：每个候选点算 16 个特征，输出最大的就是它选的棋 */
static int network_move(Net *net, int board[SIZE][SIZE], int player, // 网络、棋盘、当前玩家
                        int *out_r, int *out_c)                       // 选中的行列
{
    int r, c, n = 0, best_r = 7, best_c = 7; // 候选点数量和当前最好点
    double best_out = -1.0, hidden[NN_HID], x[FEATURE_N]; // 最高输出、隐藏输出、特征

    for (r = 0; r < SIZE; r++) {    // 遍历每一行
        for (c = 0; c < SIZE; c++) { // 遍历每一列
            if (board[r][c] != EMPTY || !near_stone(board, r, c)) continue; // 不是候选点就跳过
            make_features(board, r, c, player, x); // 算这个候选点的 16 个特征
            {
                double out = net_forward(net, x, hidden); // 网络给这一步打分
                if (out > best_out) { // 分数比目前最高还高
                    best_out = out; // 更新最高分
                    best_r = r;     // 更新最好行号
                    best_c = c;     // 更新最好列号
                }
            }
            n++;                    // 候选点数量加 1
        }
    }
    if (n == 0) { best_r = 7; best_c = 7; } // 没有候选点就下天元
    *out_r = best_r;                // 把行号写回
    *out_c = best_c;                // 把列号写回
    return 1;                       // 选好了
}

/* 随便挑一个候选点，作为“完全不会下棋”的对手 */
static void random_move(int board[SIZE][SIZE], int *out_r, int *out_c) // 随机选点
{
    int rows[225], cols[225], n = 0, r, c; // 候选点数组和数量
    for (r = 0; r < SIZE; r++) {    // 遍历每一行
        for (c = 0; c < SIZE; c++) { // 遍历每一列
            if (board[r][c] == EMPTY && near_stone(board, r, c)) { // 找到候选点
                rows[n] = r;        // 记录行号
                cols[n] = c;        // 记录列号
                n++;                // 候选点数量加 1
            }
        }
    }
    if (n == 0) { *out_r = 7; *out_c = 7; return; } // 没有候选点就下天元
    {
        int p = rand() % n;         // 随机挑一个候选点
        *out_r = rows[p];           // 把行号写回
        *out_c = cols[p];           // 把列号写回
    }
}

/* 神经网络和随机下法下 20 盘，网络每盘换一次黑白 */
static void compare_random(Net *net) // 网络对随机
{
    int board[SIZE][SIZE];          // 棋盘
    int game, net_wins = 0, random_wins = 0, draws = 0; // 盘数、双方胜场、平局

    srand(20250301);                // 固定随机种子
    for (game = 0; game < 20; game++) { // 下 20 盘
        int player = BLACK, moves = 0, winner = 0; // 当前玩家、手数、赢家
        int net_color = (game % 2 == 0) ? BLACK : WHITE; // 网络每盘换一次黑白
        clear_board(board);         // 每盘开始清空棋盘
        while (moves < SIZE * SIZE) { // 棋盘没下满就继续
            int r, c;               // 这一手要下的行列
            if (player == net_color) network_move(net, board, player, &r, &c); // 网络走
            else random_move(board, &r, &c); // 随机对手走
            if (!drop_stone(board, r, c, player)) break; // 落子失败就结束
            moves++;                // 手数加 1
            if (check_win(board, r, c, player)) { winner = player; break; } // 有人赢就结束
            if (board_full(board)) break; // 棋盘满了就结束
            player = 3 - player;    // 换人
        }
        if (winner == net_color) net_wins++; // 网络赢
        else if (winner != 0) random_wins++; // 随机对手赢
        else draws++;               // 平局
    }
    cout << "20 games vs random: network wins " << net_wins // 打印统计
         << ", random wins " << random_wins
         << ", draw " << draws << endl;
}

/* 让规则算法和神经网络下若干盘，只统计胜负 */
static void compare(Net *net)       // 规则算法对网络
{
    int board[SIZE][SIZE];          // 棋盘
    int game, black_wins = 0, white_wins = 0, draws = 0; // 盘数、黑胜、白胜、平局

    for (game = 0; game < 20; game++) { // 下 20 盘
        int player = BLACK, moves = 0, winner = 0; // 当前玩家、手数、赢家
        clear_board(board);         // 每盘开始清空棋盘
        while (moves < SIZE * SIZE) { // 棋盘没下满就继续
            int r, c;               // 这一手要下的行列
            if (player == BLACK) heuristic_move(board, player, &r, &c); // 黑棋是规则算法
            else network_move(net, board, player, &r, &c); // 白棋是网络
            if (!drop_stone(board, r, c, player)) break; // 落子失败就结束
            moves++;                // 手数加 1
            if (check_win(board, r, c, player)) { winner = player; break; } // 有人赢就结束
            if (board_full(board)) break; // 棋盘满了就结束
            player = 3 - player;    // 换人
        }
        if (winner == BLACK) black_wins++; // 规则算法赢
        else if (winner == WHITE) white_wins++; // 网络赢
        else draws++;               // 平局
    }
    cout << "20 games: rule algorithm (black) wins " << black_wins // 打印统计
         << ", neural network (white) wins " << white_wins
         << ", draw " << draws << endl;
}

int main(void)                      // 主函数：读权重，做两组对局
{
    Net net;                        // 网络对象
    if (!net_load(&net, "data/weights.txt")) { // 读训练好的权重
        cout << "cannot read data/weights.txt, run train first" << endl; // 读不到就提示
        return 1;                   // 程序出错退出
    }
    compare_random(&net);           // 先和随机对手下 20 盘
    compare(&net);                  // 再和规则算法下 20 盘
    return 0;                       // 程序正常结束
}
