#ifndef GOMOKU_H                    // 防止这个头文件被重复包含
#define GOMOKU_H                    // 定义 GOMOKU_H 标记

/* 15 x 15 五子棋盘：0 空位，1 黑棋，2 白棋 */
#define SIZE 15                     // 棋盘边长：15 行 15 列
#define EMPTY 0                     // 0 表示空位
#define BLACK 1                     // 1 表示黑棋
#define WHITE 2                     // 2 表示白棋

/* 把棋盘清空 */
void clear_board(int board[SIZE][SIZE]); // 声明清空棋盘的函数

/* 打印棋盘，X 表示黑棋，O 表示白棋，. 表示空位 */
void print_board(int board[SIZE][SIZE]); // 声明打印棋盘的函数

/* 在 (r,c) 落子，成功返回 1，越界或已有棋子返回 0 */
int drop_stone(int board[SIZE][SIZE], int r, int c, int player); // 声明落子函数

/* 从 (r,c) 出发检查四个方向，连成 5 子（或更多）返回 1 */
int check_win(int board[SIZE][SIZE], int r, int c, int player); // 声明判赢函数

/* 棋盘是否已经下满 */
int board_full(int board[SIZE][SIZE]); // 声明判断棋盘满没满的函数

/* 给 (r,c) 这个空位打分：自己的棋型分 + 对手的威胁分 */
int score_point(int board[SIZE][SIZE], int r, int c, int player); // 声明打分函数

/* 周围 2 格内有没有棋子：有就说明这个空位是候选点 */
int near_stone(int board[SIZE][SIZE], int r, int c); // 声明候选点判断函数

/* 规则算法：在候选点里挑分数最高的一个，找不到返回 0 */
int heuristic_move(int board[SIZE][SIZE], int player, int *out_r, int *out_c); // 声明选点函数

#endif                              // 头文件结束
