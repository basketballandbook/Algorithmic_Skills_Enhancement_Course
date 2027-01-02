#include "gomoku.h"                 // 使用棋盘、打分和威胁判断的基础函数

/* 把所有候选点（空位、周围 2 格内有棋子）收集到 rows/cols，返回数量 */
static int collect_candidates(int board[SIZE][SIZE], int rows[], int cols[])
{
    int r, c, n = 0;                // n 是候选点数量
    for (r = 0; r < SIZE; r++) {    // 遍历每一行
        for (c = 0; c < SIZE; c++) { // 遍历每一列
            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过
            if (!near_stone(board, r, c)) continue; // 不是候选点就跳过
            rows[n] = r;            // 记下行号
            cols[n] = c;            // 记下列号
            n++;                    // 数量加 1
        }
    }
    return n;                       // 返回候选点数量
}

/* 找出所有“下一步马上连五”的候选点：把 player 假设放上去，看是不是直接赢 */
int list_winning_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家
                       int rows[], int cols[])            // 输出坐标
{
    int cr[225], cc[225];           // 候选点坐标
    int cn, i, r, c, old, n = 0;    // cn 是候选点数量，n 是赢点数量
    cn = collect_candidates(board, cr, cc); // 只查棋子附近的候选点
    for (i = 0; i < cn; i++) {      // 逐个候选点试
        r = cr[i];                  // 行号
        c = cc[i];                  // 列号
        old = board[r][c];          // 保存原来的值（一定是 EMPTY）
        board[r][c] = player;       // 假设 player 下在这里
        if (check_win(board, r, c, player)) { // 这一步直接连五
            rows[n] = r;            // 记下行号
            cols[n] = c;            // 记下列号
            n++;                    // 赢点数量加 1
        }
        board[r][c] = old;          // 把假设的棋拿走
    }
    return n;                       // 返回赢点数量
}

/* 找出所有“下了会形成活四/双四”的候选点：下一步至少有两个赢点 */
int list_open_four_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家
                         int rows[], int cols[])             // 输出坐标
{
    int cr[225], cc[225];           // 候选点坐标
    int tr[225], tc[225];           // 临时存下一步的赢点
    int cn, i, r, c, old, wins_now, next_wins, n = 0; // 各种计数
    cn = collect_candidates(board, cr, cc); // 只查棋子附近的候选点
    for (i = 0; i < cn; i++) {      // 逐个候选点试
        r = cr[i];                  // 行号
        c = cc[i];                  // 列号
        old = board[r][c];          // 保存原来的值
        board[r][c] = player;       // 假设 player 下在这里
        wins_now = check_win(board, r, c, player); // 这一步直接赢了吗
        next_wins = 0;              // 下一步有几个赢点
        if (!wins_now)              // 不是直接连五，才检查活四
            next_wins = list_winning_moves(board, player, tr, tc); // 数下一步赢点
        board[r][c] = old;          // 把假设的棋拿走
        if (!wins_now && next_wins >= 2) { // 没有直接赢，但下一步至少两个赢点
            rows[n] = r;            // 记下行号
            cols[n] = c;            // 记下列号
            n++;                    // 数量加 1
        }
    }
    return n;                       // 返回能形成活四的点数量
}

/* 把一组候选点按原软打分从高到低排好；分数相同保持原来顺序 */
static void rank_by_score(int board[SIZE][SIZE], int player, // 棋盘、玩家
                          int rows[], int cols[], int n)     // 这组点的坐标和数量
{
    int scores[225];                // 每个点的原软打分
    int i, j, r, c, s;              // 循环变量和临时值
    for (i = 0; i < n; i++)         // 先把每个点的分数算出来
        scores[i] = score_point(board, rows[i], cols[i], player);
    for (i = 1; i < n; i++) {       // 插入排序，按分数从高到低
        r = rows[i];                // 保存当前点
        c = cols[i];                // 保存当前点
        s = scores[i];              // 保存当前分数
        j = i - 1;                  // 从前面已排好的最后一个开始比
        while (j >= 0 && scores[j] < s) { // 前面的分数更小，就往后挪
            rows[j + 1] = rows[j];  // 挪行号
            cols[j + 1] = cols[j];  // 挪列号
            scores[j + 1] = scores[j]; // 挪分数
            j--;                    // 继续往前比
        }
        rows[j + 1] = r;            // 把当前点放进空位
        cols[j + 1] = c;            // 把当前点放进空位
        scores[j + 1] = s;          // 把当前分数放进空位
    }
}

/* 抓出第 tier 层的候选点：1=自己马上赢，2=对手马上赢，3=自己做活四，4=对手做活四 */
static int collect_tier(int board[SIZE][SIZE], int player, int tier, // 棋盘、玩家、层号
                        int rows[], int cols[])                    // 输出坐标
{
    if (tier == 1) return list_winning_moves(board, player, rows, cols); // 自己马上赢
    if (tier == 2) return list_winning_moves(board, 3 - player, rows, cols); // 对手马上赢
    if (tier == 3) return list_open_four_moves(board, player, rows, cols); // 自己做活四
    if (tier == 4) return list_open_four_moves(board, 3 - player, rows, cols); // 对手做活四
    return collect_candidates(board, rows, cols); // 第 5 层：所有候选点
}

/* 规则老师 v1：只看软打分，在候选点里挑分数最高的一个 */
int heuristic_move_v1(int board[SIZE][SIZE], int player, int *out_r, int *out_c)
{
    int rows[225], cols[225];       // 候选点坐标
    int n;                          // 候选点数量
    n = collect_candidates(board, rows, cols); // 收集候选点
    if (n == 0) {                   // 棋盘还是空的
        *out_r = 7;                 // 下天元
        *out_c = 7;                 // 下天元
        return 1;                   // 选好了
    }
    rank_by_score(board, player, rows, cols, n); // 按原软打分排序
    *out_r = rows[0];               // 最高分的行号
    *out_c = cols[0];               // 最高分的列号
    return 1;                       // 选好了
}

/* 规则老师 v2：先按硬优先级找层，同一层里再用原软打分选最高 */
int heuristic_move(int board[SIZE][SIZE], int player, int *out_r, int *out_c)
{
    int rows[225], cols[225];       // 这一层的候选点坐标
    int tier, n;                    // 层号和这一层的数量
    for (tier = 1; tier <= 4; tier++) { // 按顺序找第 1~4 层
        n = collect_tier(board, player, tier, rows, cols); // 收集这一层的点
        if (n > 0) {                // 这一层有棋可下，就停在这一层
            rank_by_score(board, player, rows, cols, n); // 同一层里按原软打分排序
            *out_r = rows[0];       // 这一层最高分的行号
            *out_c = cols[0];       // 这一层最高分的列号
            return 1;               // 选好了
        }
    }
    return heuristic_move_v1(board, player, out_r, out_c); // 四层都没有，回原软打分
}

/* 给每个格子标上它实际属于哪一层；不在前 4 层的都算第 5 层 */
static void compute_tier_map(int board[SIZE][SIZE], int player, int tier_map[SIZE][SIZE])
{
    int rows[225], cols[225], n, i, r, c; // 临时坐标和数量
    for (r = 0; r < SIZE; r++)      // 先把所有格子都设成第 5 层
        for (c = 0; c < SIZE; c++) tier_map[r][c] = 5;
    n = list_winning_moves(board, player, rows, cols); // 自己马上赢
    for (i = 0; i < n; i++) tier_map[rows[i]][cols[i]] = 1;
    n = list_winning_moves(board, 3 - player, rows, cols); // 对手马上赢
    for (i = 0; i < n; i++) {
        r = rows[i]; c = cols[i];
        if (tier_map[r][c] == 5) tier_map[r][c] = 2; // 已经标过 1 层的不要改
    }
    n = list_open_four_moves(board, player, rows, cols); // 自己做活四
    for (i = 0; i < n; i++) {
        r = rows[i]; c = cols[i];
        if (tier_map[r][c] == 5) tier_map[r][c] = 3; // 已经标过更高层的不要改
    }
    n = list_open_four_moves(board, 3 - player, rows, cols); // 对手做活四
    for (i = 0; i < n; i++) {
        r = rows[i]; c = cols[i];
        if (tier_map[r][c] == 5) tier_map[r][c] = 4;
    }
}

/* 取出某一层里原软打分最高的前 max_n 个点，返回实际个数 */
int heuristic_tier_top_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家
                             int tier, int out_r[], int out_c[], int max_n) // 层号、输出、最多几个
{
    int tier_map[SIZE][SIZE];       // 每个格子属于哪一层
    int rows[225], cols[225], n = 0; // 这一层的点、数量
    int r, c, i;                    // 循环变量
    if (max_n > 225) max_n = 225;   // 最多不超过棋盘空位数量
    compute_tier_map(board, player, tier_map); // 先给每个格子分层
    for (r = 0; r < SIZE; r++)      // 找出正好属于这一层的候选点
        for (c = 0; c < SIZE; c++)
            if (board[r][c] == EMPTY && near_stone(board, r, c) &&
                tier_map[r][c] == tier) {
                rows[n] = r; cols[n] = c; n++;
            }
    if (n == 0) return 0;           // 这一层没有点
    rank_by_score(board, player, rows, cols, n); // 同一层里按原软打分排序
    if (n > max_n) n = max_n;       // 只取前 max_n 个
    for (i = 0; i < n; i++) {       // 复制结果
        out_r[i] = rows[i];         // 行号
        out_c[i] = cols[i];         // 列号
    }
    return n;                       // 返回实际个数
}

/* 取当前最高层以及这一层的所有点；第 5 层就是所有候选点 */
int heuristic_top_tier_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家
                             int rows[], int cols[], int *out_tier) // 输出坐标、层号
{
    int tier_map[SIZE][SIZE];       // 每个格子属于哪一层
    int r, c, tier, count = 0;      // 循环变量、最高层号、数量
    compute_tier_map(board, player, tier_map); // 先给每个格子分层
    tier = 5;                       // 先假设是第 5 层
    for (r = 0; r < SIZE; r++)      // 在候选点里找最小层号
        for (c = 0; c < SIZE; c++)
            if (board[r][c] == EMPTY && near_stone(board, r, c) &&
                tier_map[r][c] < tier) tier = tier_map[r][c];
    for (r = 0; r < SIZE; r++)      // 把这一层的所有点收集起来
        for (c = 0; c < SIZE; c++)
            if (board[r][c] == EMPTY && near_stone(board, r, c) &&
                tier_map[r][c] == tier) {
                rows[count] = r; cols[count] = c; count++;
            }
    *out_tier = tier;               // 写回层号
    return count;                   // 返回这一层的点数
}

/* 在比 tier 更低的层里，找原软打分最高的一个点；找不到返回 0 */
int heuristic_best_below_tier(int board[SIZE][SIZE], int player, int tier, // 棋盘、玩家、当前层
                              int *out_r, int *out_c, int *out_tier)       // 输出坐标、层号
{
    int tier_map[SIZE][SIZE];       // 每个格子属于哪一层
    int rows[225], cols[225], n = 0; // 这一层的点、数量
    int r, c, best_tier;            // 循环变量、找最下层号
    compute_tier_map(board, player, tier_map); // 先给每个格子分层
    best_tier = 6;                  // 比第 5 层还大的数，表示还没找到
    for (r = 0; r < SIZE; r++)      // 在候选点里找比 tier 更低的最小层号
        for (c = 0; c < SIZE; c++)
            if (board[r][c] == EMPTY && near_stone(board, r, c) &&
                tier_map[r][c] > tier && tier_map[r][c] < best_tier)
                best_tier = tier_map[r][c];
    if (best_tier == 6) return 0;   // 没有更低层了
    for (r = 0; r < SIZE; r++)      // 把这一层所有点收集起来
        for (c = 0; c < SIZE; c++)
            if (board[r][c] == EMPTY && near_stone(board, r, c) &&
                tier_map[r][c] == best_tier) {
                rows[n] = r; cols[n] = c; n++;
            }
    rank_by_score(board, player, rows, cols, n); // 按原软打分排序
    *out_r = rows[0];               // 最高分的行号
    *out_c = cols[0];               // 最高分的列号
    *out_tier = best_tier;          // 写回层号
    return 1;                       // 找到了
}

/* 规则老师 v2 的前几名：第 1 名是正样本，后面的名次可以用来当难负样本 */
int heuristic_top_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家
                        int out_r[], int out_c[], int out_tier[], int max_n) // 输出坐标、层号、最多几个
{
    int tier_map[SIZE][SIZE];       // 每个格子属于哪一层
    int rows[225], cols[225];       // 这一层的候选点坐标
    int r, c, tier, n, i, count = 0; // 各种循环变量和数量
    if (max_n > 225) max_n = 225;   // 最多不超过棋盘空位数量
    compute_tier_map(board, player, tier_map); // 先给每个格子分层
    for (tier = 1; tier <= 5 && count < max_n; tier++) { // 从第 1 层到第 5 层
        n = 0;
        for (r = 0; r < SIZE; r++)  // 找出属于这一层的候选点
            for (c = 0; c < SIZE; c++)
                if (board[r][c] == EMPTY && near_stone(board, r, c) &&
                    tier_map[r][c] == tier) {
                    rows[n] = r; cols[n] = c; n++;
                }
        if (n == 0) continue;       // 这一层没有点，看下一层
        rank_by_score(board, player, rows, cols, n); // 同一层里按原软打分排序
        for (i = 0; i < n && count < max_n; i++) { // 把这一层的前几名记下来
            out_r[count] = rows[i]; // 行号
            out_c[count] = cols[i]; // 列号
            out_tier[count] = tier; // 层号
            count++;                // 已记录数量加 1
        }
    }
    return count;                   // 返回一共找到几个
}
