#include <iostream>                 // 使用 cout，需要这个头文件
#include <iomanip>                  // 使用 setw，让棋盘对齐
#include <cstdlib>                  // 使用 abs，需要这个头文件
#include "gomoku.h"                 // 使用棋盘常量和函数声明

using namespace std;                // 直接写 cout、setw，不用每次都写 std::

static const int DR[4] = {0, 1, 1, 1}; // 四个方向的行变化：横、竖、撇、捺
static const int DC[4] = {1, 0, 1, -1}; // 四个方向的列变化：横、竖、撇、捺

void clear_board(int board[SIZE][SIZE]) // 把棋盘清空
{
    int r, c;                       // r 是行号，c 是列号
    for (r = 0; r < SIZE; r++)      // 一行一行走
        for (c = 0; c < SIZE; c++)  // 一列一列走
            board[r][c] = EMPTY;    // 每一格写成 0（空位）
}

void print_board(int board[SIZE][SIZE]) // 把棋盘打印到屏幕上
{
    int r, c;                       // r 是行号，c 是列号
    cout << "\n     ";              // 先空出左上角，再打印列号
    for (c = 0; c < SIZE; c++) cout << setw(3) << c; // 打印 0~14 的列号
    cout << "\n";                   // 列号打印完，换行
    for (r = 0; r < SIZE; r++) {    // 一行一行打印
        cout << setw(3) << r << "  "; // 先打印行号
        for (c = 0; c < SIZE; c++) { // 一行里面一列一列打印
            if (board[r][c] == BLACK) cout << "  X";      // 1：打印黑棋 X
            else if (board[r][c] == WHITE) cout << "  O"; // 2：打印白棋 O
            else cout << "  .";                           // 0：打印空位 .
        }
        cout << "\n";               // 这一行打印完，换行
    }
    cout << "\n";                   // 最后再空一行
}

int drop_stone(int board[SIZE][SIZE], int r, int c, int player) // 在 (r,c) 落子
{
    if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) return 0; // 行或列越界
    if (board[r][c] != EMPTY) return 0;                    // 这一格已经有棋
    board[r][c] = player;                                  // 写入当前玩家的棋
    return 1;                                              // 落子成功
}

int check_win(int board[SIZE][SIZE], int r, int c, int player) // 检查刚落的棋有没有连五
{
    int d, step, nr, nc, count;     // d 是方向，step 是步数，count 是连子数

    for (d = 0; d < 4; d++) {       // 四个方向都检查一遍
        count = 1;                  /* 加上刚落的这一颗 */

        /* 往正方向数 */
        for (step = 1; step < SIZE; step++) {
            nr = r + DR[d] * step;  // 下一个行号
            nc = c + DC[d] * step;  // 下一个列号
            if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) break; // 越界就停
            if (board[nr][nc] != player) break; // 不是自己的棋就停
            count++;                // 同色棋，连子数加 1
        }

        /* 往反方向数 */
        for (step = 1; step < SIZE; step++) {
            nr = r - DR[d] * step;  // 反方向的下一个行号
            nc = c - DC[d] * step;  // 反方向的下一个列号
            if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) break; // 越界就停
            if (board[nr][nc] != player) break; // 不是自己的棋就停
            count++;                // 同色棋，连子数加 1
        }

        if (count >= 5) return 1;   // 这个方向连到 5 颗或更多，赢了
    }
    return 0;                       // 四个方向都没有连五
}

int board_full(int board[SIZE][SIZE]) // 判断棋盘是不是下满了
{
    int r, c;                       // r 是行号，c 是列号
    for (r = 0; r < SIZE; r++)      // 遍历每一行
        for (c = 0; c < SIZE; c++)  // 遍历每一列
            if (board[r][c] == EMPTY) return 0; // 还有一个空位，没满
    return 1;                       // 一个空位都没有，满了
}

/* 在空位 (r,c) 假设放一颗 player 的棋，计算这一个方向的棋型分 */
static int line_score(int board[SIZE][SIZE], int r, int c, int player, int d)
{
    int nr, nc, step, count = 1, count2 = 1, open = 0, total, er, ec; // 连子数、活口数等

    /* 往正方向数，数到不能数为止 */
    for (step = 1; step < SIZE; step++) {
        nr = r + DR[d] * step;      // 正方向的下一个行号
        nc = c + DC[d] * step;      // 正方向的下一个列号
        if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) break; // 越界就停
        if (board[nr][nc] != player) break; // 不是自己的棋就停
        count++;                    // 连子数加 1
    }
    er = r + DR[d] * count;         /* 正方向第一颗不是自己的棋 */
    ec = c + DC[d] * count;         // 它所在的列
    if (er >= 0 && er < SIZE && ec >= 0 && ec < SIZE && board[er][ec] == EMPTY) // 这一头是空位
        open++;                     // 活口数加 1

    /* 往反方向数 */
    for (step = 1; step < SIZE; step++) {
        nr = r - DR[d] * step;      // 反方向的下一个行号
        nc = c - DC[d] * step;      // 反方向的下一个列号
        if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) break; // 越界就停
        if (board[nr][nc] != player) break; // 不是自己的棋就停
        count2++;                   // 反方向的连子数加 1
    }
    er = r - DR[d] * count2;        // 反方向第一颗不是自己的棋
    ec = c - DC[d] * count2;        // 它所在的列
    if (er >= 0 && er < SIZE && ec >= 0 && ec < SIZE && board[er][ec] == EMPTY) // 另一头也是空位
        open++;                     // 活口数加 1

    total = count + count2 - 1;     /* (r,c) 被数了两次，减 1 */
    if (total >= 5) return 100000;  // 连成五子，最高分
    if (total == 4 && open == 2) return 15000; // 活四
    if (total == 4 && open == 1) return 3000;  // 冲四
    if (total == 3 && open == 2) return 1500;  // 活三
    if (total == 3 && open == 1) return 200;   // 眠三
    if (total == 2 && open == 2) return 120;   // 活二
    if (total == 2 && open == 1) return 20;    // 眠二
    if (total == 1 && open == 2) return 5;     // 单颗活棋
    return 1;                       // 其它情况给 1 分
}

/* 把棋盘上已有的棋暂时挪开，假设 player 在 (r,c) 落子后总分 */
static int shape_score(int board[SIZE][SIZE], int r, int c, int player)
{
    int d, total = 0, old = board[r][c]; // total 是四个方向的总分，old 保存原值
    board[r][c] = player;           // 假设这里放上 player 的棋
    for (d = 0; d < 4; d++) total += line_score(board, r, c, player, d); // 四个方向分别打分并相加
    board[r][c] = old;              // 把假设的棋拿走，恢复原棋盘
    return total;                   // 返回这个点的棋型总分
}

int score_point(int board[SIZE][SIZE], int r, int c, int player) // 给一个空位打总分
{
    int mine, theirs, center;       // mine 是我方分，theirs 是对方分，center 是中心奖励
    if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) return -1; // 坐标越界
    if (board[r][c] != EMPTY) return -1;                    // 不是空位

    mine = shape_score(board, r, c, player);     // 假设我方下这里能得多少分
    theirs = shape_score(board, r, c, 3 - player); // 假设对方下这里能得多少分
    center = 14 - (abs(r - 7) + abs(c - 7));     // 离中心越近，奖励越高
    return mine * 3 + theirs * 2 + center;       // 我方分 ×3，对方分 ×2，再加中心奖励
}

/* 只考虑已有棋子附近 2 格以内的空位 */
int near_stone(int board[SIZE][SIZE], int r, int c)
{
    int dr, dc, nr, nc;             // dr/dc 是偏移量，nr/nc 是附近格子的行列
    for (dr = -2; dr <= 2; dr++) {  // 行方向偏移 -2 到 2
        for (dc = -2; dc <= 2; dc++) { // 列方向偏移 -2 到 2
            nr = r + dr;            // 附近格子的行号
            nc = c + dc;            // 附近格子的列号
            if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) continue; // 越界就跳过
            if (board[nr][nc] != EMPTY) return 1; // 附近有棋，这个点就是候选点
        }
    }
    return 0;                       // 附近没有棋，不是候选点
}

int heuristic_move(int board[SIZE][SIZE], int player, int *out_r, int *out_c) // 规则算法选点
{
    int r, c, best = -1, count = 0; // best 是当前最高分，count 是候选点数量

    for (r = 0; r < SIZE; r++) {    // 遍历每一行
        for (c = 0; c < SIZE; c++) { // 遍历每一列
            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过
            if (!near_stone(board, r, c)) continue; // 不是候选点就跳过
            count++;                // 候选点数量加 1
            {
                int s = score_point(board, r, c, player); // 算这个候选点的分数
                if (s > best) {     // 分数比目前最高还高
                    best = s;       // 更新最高分
                    *out_r = r;     // 把行号写回主程序
                    *out_c = c;     // 把列号写回主程序
                }
            }
        }
    }

    if (count == 0) {               /* 棋盘还是空的，就下天元 */
        *out_r = 7;                 // 天元的行号
        *out_c = 7;                 // 天元的列号
        return 1;                   // 选好了
    }
    return 1;                       // 选好了
}
