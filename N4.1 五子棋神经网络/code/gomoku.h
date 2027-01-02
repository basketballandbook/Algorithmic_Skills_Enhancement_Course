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

/* 规则老师 v1：只看软打分，在候选点里挑分数最高的一个 */
int heuristic_move_v1(int board[SIZE][SIZE], int player, int *out_r, int *out_c); // 声明旧版选点函数

/* 规则老师 v2：先按硬优先级分层，同一层里再用软打分选最高 */
int heuristic_move(int board[SIZE][SIZE], int player, int *out_r, int *out_c); // 声明升级版选点函数

/* 规则老师 v2 的前几名：给造数据时当难负样本，返回找到几个 */
int heuristic_top_moves(int board[SIZE][SIZE], int player, // 棋盘、当前玩家
                        int out_r[], int out_c[], int out_tier[], int max_n); // 输出坐标、层号、最多几个

/* 当前最高层是第几层，这一层都有哪些点 */
int heuristic_top_tier_moves(int board[SIZE][SIZE], int player, // 棋盘、当前玩家
                             int rows[], int cols[], int *out_tier); // 输出坐标、层号

/* 指定层里原软打分最高的前 max_n 个点 */
int heuristic_tier_top_moves(int board[SIZE][SIZE], int player, // 棋盘、当前玩家
                             int tier, int out_r[], int out_c[], int max_n); // 层号、输出、最多几个

/* 比 tier 更低的层里，原软打分最高的一个点 */
int heuristic_best_below_tier(int board[SIZE][SIZE], int player, int tier, // 棋盘、玩家、当前层
                              int *out_r, int *out_c, int *out_tier);       // 输出坐标、层号

/* 找出所有“下一步马上连五”的候选点 */
int list_winning_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家
                       int rows[], int cols[]);           // 输出坐标

/* 找出所有“下了会形成活四/双四”的候选点：下一步至少两个赢点 */
int list_open_four_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家
                         int rows[], int cols[]);           // 输出坐标

#endif                              // 头文件结束
