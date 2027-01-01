#ifndef TACTICS_H                    // 防止头文件重复包含
#define TACTICS_H                    // 定义 TACTICS_H 标记

#include "gomoku.h"                 // 需要棋盘和判赢函数

/* 找出所有“下一步马上连五”的点，返回数量 */
int list_winning_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家
                       int rows[], int cols[]);            // 输出：点的行号、列号

/* 找出所有“下了会形成活四”的点，返回数量 */
int list_open_four_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家
                         int rows[], int cols[]);            // 输出：点的行号、列号

#endif                              // 头文件结束
