#include "features.h"               // 包含本文件的函数声明

static const int FDR[4] = {0, 1, 1, 1}; // 四个方向的行变化：横、竖、撇、捺
static const int FDC[4] = {1, 0, 1, -1}; // 四个方向的列变化：横、竖、撇、捺

/* 假设 player 在 (r,c) 落子，沿第 d 个方向数连子数和两端空位 */
static void count_shape(int board[SIZE][SIZE], int r, int c, int player, int d,
                        int *stones, int *open) // stones 返回连子数，open 返回活口数
{
    int nr, nc, step, down = 1, up = 1, total, open_cnt = 0; // 连子数、活口数

    for (step = 1; step < SIZE; step++) { // 往正方向数
        nr = r + FDR[d] * step;     // 正方向的下一个行号
        nc = c + FDC[d] * step;     // 正方向的下一个列号
        if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) break; // 越界就停
        if (board[nr][nc] != player) break; // 不是自己的棋就停
        down++;                     // 连子数加 1
    }
    nr = r + FDR[d] * down;         // 正方向第一颗不是自己的棋
    nc = c + FDC[d] * down;         // 它所在的列
    if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && board[nr][nc] == EMPTY) // 这一头是空位
        open_cnt++;                 // 活口数加 1

    for (step = 1; step < SIZE; step++) { // 往反方向数
        nr = r - FDR[d] * step;     // 反方向的下一个行号
        nc = c - FDC[d] * step;     // 反方向的下一个列号
        if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) break; // 越界就停
        if (board[nr][nc] != player) break; // 不是自己的棋就停
        up++;                       // 反方向的连子数加 1
    }
    nr = r - FDR[d] * up;           // 反方向第一颗不是自己的棋
    nc = c - FDC[d] * up;           // 它所在的列
    if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && board[nr][nc] == EMPTY) // 另一头也是空位
        open_cnt++;                 // 活口数加 1

    total = down + up - 1;          // (r,c) 被数了两次，减 1
    if (total > 5) total = 5;       // 连子数最多记到 5
    *stones = total;                // 把连子数写回调用者
    *open = open_cnt;               // 把活口数写回调用者
}

void make_features(int board[SIZE][SIZE], int r, int c, int player, // 棋盘、候选点、当前玩家
                   double x[FEATURE_N])                            // 输出：16 个特征
{
    int d, old = board[r][c], mine, myopen, other, otheropen; // 保存原值、我方和对方数据
    int other_player = 3 - player; // 对手是谁：1 变 2，2 变 1

    for (d = 0; d < 4; d++) {       // 四个方向都要算
        /* 假设我方下在这里 */
        board[r][c] = player;       // 临时放上我方的棋
        count_shape(board, r, c, player, d, &mine, &myopen); // 数我方的连子和活口

        /* 假设对方下在这里：把刚假设的那颗棋挪走，换成对方 */
        board[r][c] = other_player; // 临时换成对方的棋
        count_shape(board, r, c, other_player, d, &other, &otheropen); // 数对方的连子和活口

        x[d * 4 + 0] = mine / 5.0;      // 我方连子数：除以 5，压到 0~1
        x[d * 4 + 1] = myopen / 2.0;    // 我方活口数：除以 2，压到 0~1
        x[d * 4 + 2] = other / 5.0;     // 对方连子数：除以 5，压到 0~1
        x[d * 4 + 3] = otheropen / 2.0; // 对方活口数：除以 2，压到 0~1
    }
    board[r][c] = old;              // 把临时棋子拿掉，恢复原棋盘
}
