#include "tactics.h"                // 使用函数声明和棋盘常量

int list_winning_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家
                       int rows[], int cols[])            // 输出：点的坐标
{
    int r, c, n = 0;                // 循环变量和找到的数量
    for (r = 0; r < SIZE; r++) {    // 遍历每一行
        for (c = 0; c < SIZE; c++) { // 遍历每一列
            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过
            board[r][c] = player;   // 假设玩家下在这里
            if (check_win(board, r, c, player)) { // 如果这步直接连五
                rows[n] = r;        // 记下行号
                cols[n] = c;        // 记下列号
                n++;                // 数量加 1
            }
            board[r][c] = EMPTY;    // 把假设的棋拿走
        }
    }
    return n;                       // 返回能马上赢的点有多少个
}

int list_open_four_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家
                         int rows[], int cols[])            // 输出：点的坐标
{
    int r, c, n = 0;                // 循环变量和找到的数量
    int tr[225], tc[225];           // 临时存下一步的赢点
    for (r = 0; r < SIZE; r++) {    // 遍历每一行
        for (c = 0; c < SIZE; c++) { // 遍历每一列
            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过
            board[r][c] = player;   // 假设玩家下在这里
            int winsNow = check_win(board, r, c, player); // 这一步直接赢了吗
            int nextWins = 0;       // 下一步有几个赢点
            if (!winsNow)            // 不是直接连五，才检查活四
                nextWins = list_winning_moves(board, player, tr, tc); // 数下一步赢点
            board[r][c] = EMPTY;    // 把假设的棋拿走
            if (!winsNow && nextWins >= 2) { // 没有直接赢，但下一步有两个赢点
                rows[n] = r;        // 记下行号
                cols[n] = c;        // 记下列号
                n++;                // 数量加 1
            }
        }
    }
    return n;                       // 返回能形成活四的点有多少个
}
