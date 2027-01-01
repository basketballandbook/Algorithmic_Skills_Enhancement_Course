#ifndef FEATURES_H                  // 防止这个头文件被重复包含
#define FEATURES_H                  // 定义 FEATURES_H 标记

#include "gomoku.h"                 // 需要棋盘大小、棋盘数组和 EMPTY

/* 一个候选点的 16 个特征：4 个方向 x (我方连子数, 我方活口数, 对方连子数, 对方活口数) */
#define FEATURE_N 16                // 特征总数：4 个方向 × 4 个数

/* 把 (r,c) 这个候选点变成 16 个 0~1 的数字 */
void make_features(int board[SIZE][SIZE], int r, int c, int player, // 棋盘、候选点、当前玩家
                   double x[FEATURE_N]);                            // 输出：16 个特征

#endif                              // 头文件结束
