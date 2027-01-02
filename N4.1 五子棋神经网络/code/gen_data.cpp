#include <iostream>                 // 使用 cout，需要这个头文件
#include <fstream>                  // 使用 ofstream，需要这个头文件
#include <iomanip>                  // 使用 fixed、setprecision，需要这个头文件
#include <cstdlib>                  // 使用 rand、srand，需要这个头文件
#include "gomoku.h"                 // 使用棋盘和规则老师的函数
#include "features.h"               // 使用 make_features 和 FEATURE_N

using namespace std;                // 直接写 cout、ofstream、setprecision

#define MAX_ROWS 8000               // 最多保存 8000 条样本
#define TARGET_POS 1000             // 自对弈阶段先攒 1000 个正样本

static const int DR[4] = {0, 1, 1, 1}; // 四个方向的行变化：横、竖、撇、捺
static const int DC[4] = {1, 0, 1, -1}; // 四个方向的列变化：横、竖、撇、捺

struct Sample {                     // 一条训练样本
    double x[FEATURE_N];            // 16 个特征
    int label;                      // 标签 0 或 1
};

static Sample data[MAX_ROWS];       // 存所有样本
static int row_count = 0;           // 已经保存了多少条
static int pos_count = 0;           // 其中标签 1 有多少条
static int tier_count[6] = {0, 0, 0, 0, 0, 0}; // 正样本落在第 1~5 层的有多少条

/* 候选点：空位、并且周围 2 格里有棋子 */
static int list_candidates(int board[SIZE][SIZE], int rows[], int cols[])
{
    int r, c, n = 0;                // n 是候选点数量
    for (r = 0; r < SIZE; r++) {    // 遍历每一行
        for (c = 0; c < SIZE; c++) { // 遍历每一列
            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过
            if (!near_stone(board, r, c)) continue; // 周围没棋跳过
            rows[n] = r;            // 记录候选点的行号
            cols[n] = c;            // 记录候选点的列号
            n++;                    // 候选点数量加 1
        }
    }
    return n;                       // 返回候选点数量
}

/* 增加一条样本，成功返回 1 */
static int add_row(int board[SIZE][SIZE], int r, int c, int player, int label)
{
    if (row_count >= MAX_ROWS) return 0; // 存满了就不再存
    make_features(board, r, c, player, data[row_count].x); // 算 16 个特征存进去
    data[row_count].label = label;  // 保存标签
    row_count++;                    // 样本总数加 1
    if (label == 1) pos_count++;    // 正样本数量加 1
    return 1;                       // 保存成功
}

/* 按“层”把局面变成样本：
   第 1~4 层：这一层的好棋都贴 1，下一层最难的点贴 0；
   第 5 层：还是用原软打分挑 1 个贴 1，再随便挑 1 个贴 0。 */
static int add_position(int board[SIZE][SIZE], int player, int want_tier)
{
    int top_r[225], top_c[225], tier, n_top; // 最高层、这一层的点
    int pos_r[2], pos_c[2], n_pos, i; // 这一层的正样本
    int nr, nc, nt, rows[225], cols[225], n, p, k; // 负样本和候选点
    int added = 0;                  // 有没有真的加进正样本
    n_top = heuristic_top_tier_moves(board, player, top_r, top_c, &tier); // 先看最高层
    if (n_top < 1) return 0;        // 没有候选点
    if (want_tier != 0 && tier != want_tier) return 0; // 不是指定的层，丢掉
    if (tier <= 4) {                // 有硬规则：这一层的好棋都算 1
        n_pos = heuristic_tier_top_moves(board, player, tier, pos_r, pos_c, 2); // 取这一层前 2 个
        for (i = 0; i < n_pos; i++) // 这一层的点都贴 1
            added |= add_row(board, pos_r[i], pos_c[i], player, 1); // 同一层可能不止一个好棋
        if (added) tier_count[tier]++; // 只按局面数计一次
        if (heuristic_best_below_tier(board, player, tier, &nr, &nc, &nt)) // 下一层最难的点
            add_row(board, nr, nc, player, 0); // 贴 0
        else {                      // 没有下一层，就随便补一个负样本
            n = list_candidates(board, rows, cols); // 列出所有候选点
            for (i = 0; i < n; i++) { // 逐个找
                int is_pos = 0;     // 这个点在不在正样本里
                for (k = 0; k < n_pos; k++) // 和正样本逐个比
                    if (rows[i] == pos_r[k] && cols[i] == pos_c[k]) is_pos = 1; // 是正样本
                if (is_pos) continue; // 跳过正样本
                add_row(board, rows[i], cols[i], player, 0); // 负样本
                break;              // 只补一个
            }
        }
    } else {                        // 第 5 层：没有硬规则，还用原软打分
        if (!heuristic_move_v1(board, player, &nr, &nc)) return 0; // 原软打分选一个
        if (add_row(board, nr, nc, player, 1)) { // 贴 1
            tier_count[5]++;        // 第 5 层局面数加 1
            added = 1;              // 记住加过了
        }
        n = list_candidates(board, rows, cols); // 列出候选点
        for (p = 0; p < 30 && n > 1; p++) { // 最多试 30 次
            i = rand() % n;         // 随机挑一个
            if (rows[i] == nr && cols[i] == nc) continue; // 跳过正样本
            add_row(board, rows[i], cols[i], player, 0); // 负样本
            break;                  // 只补一个
        }
    }
    return added;                   // 返回有没有加进正样本
}

/* 带一点随机噪声的走法，让每一盘棋不完全一样 */
static void noisy_move(int board[SIZE][SIZE], int player, int noise, // 棋盘、玩家、噪声大小
                       int *out_r, int *out_c)                       // 选中的行号和列号
{
    int rows[225], cols[225], n, i; // 候选点数组和循环变量
    int best = -1, pick = -1;       // best 是最高分，pick 是最高分的位置

    n = list_candidates(board, rows, cols); // 列出所有候选点
    if (n == 0) {                   // 没有候选点
        *out_r = 7;                 // 就下天元
        *out_c = 7;                 // 列号也是 7
        return;
    }
    for (i = 0; i < n; i++) {       // 遍历每个候选点
        int s = score_point(board, rows[i], cols[i], player); // 给候选点打分
        if (noise > 0) s += rand() % (noise + 1); // 加一点随机噪声
        if (s > best) {             // 分数比目前最高还高
            best = s;               // 更新最高分
            pick = i;               // 记住位置
        }
    }
    *out_r = rows[pick];            // 把选中的行号写回
    *out_c = cols[pick];            // 把选中的列号写回
}

/* 这个坐标在不在棋盘内 */
static int in_board(int r, int c)
{
    return r >= 0 && r < SIZE && c >= 0 && c < SIZE;
}

/* 在空棋盘上随机找一条能放 len 颗棋的线，起点写进 r、c */
static int line_start(int d, int len, int *r, int *c)
{
    int tries, rr, cc, er, ec;      // 尝试次数、起点、终点
    for (tries = 0; tries < 100; tries++) { // 最多试 100 次
        rr = rand() % SIZE;         // 随机行号
        cc = rand() % SIZE;         // 随机列号
        er = rr + DR[d] * (len - 1); // 终点行号
        ec = cc + DC[d] * (len - 1); // 终点列号
        if (in_board(er, ec)) {     // 整条线都在棋盘内
            *r = rr;                // 写回起点
            *c = cc;                // 写回起点
            return 1;               // 找到了
        }
    }
    return 0;                       // 没找到
}

/* 把一串棋放到棋盘上，位置被占了或越界就返回 0 */
static int place_line(int board[SIZE][SIZE], int r, int c, int d, int len, int player)
{
    int i, nr, nc;                  // 循环变量和坐标
    for (i = 0; i < len; i++) {     // 先检查一遍
        nr = r + DR[d] * i;         // 行号
        nc = c + DC[d] * i;         // 列号
        if (!in_board(nr, nc) || board[nr][nc] != EMPTY) return 0; // 不能放
    }
    for (i = 0; i < len; i++) {     // 再真正放上去
        nr = r + DR[d] * i;         // 行号
        nc = c + DC[d] * i;         // 列号
        board[nr][nc] = player;     // 放棋
    }
    return 1;                       // 放好了
}

/* 算出一串棋某一端的坐标：side 是 -1（起点前面）或 len（终点后面） */
static int line_end(int r, int c, int d, int side, int *er, int *ec)
{
    int rr = r + DR[d] * side;      // 端点行号
    int cc = c + DC[d] * side;      // 端点列号
    if (!in_board(rr, cc)) return 0; // 出界
    *er = rr;                       // 写回行号
    *ec = cc;                       // 写回列号
    return 1;                       // 在棋盘内
}

/* 摆一个“自己马上能赢”的局面：4 颗 X，至少一头是空的 */
static int try_tier1(int open_both)
{
    int board[SIZE][SIZE], r, c, d, er, ec, br, bc; // 棋盘、坐标和方向
    clear_board(board);             // 空棋盘
    d = rand() % 4;                 // 随机方向
    if (!line_start(d, 4, &r, &c)) return 0; // 随机找一条 4 格线
    if (!place_line(board, r, c, d, 4, BLACK)) return 0; // 放 4 颗 X
    if (open_both) {                // 两头都空
        if (!line_end(r, c, d, -1, &er, &ec)) return 0; // 左端要在棋盘内
        if (!line_end(r, c, d, 4, &er, &ec)) return 0; // 右端要在棋盘内
    } else {                        // 一头堵住，留一头空
        if (rand() % 2) {           // 堵左端
            if (!line_end(r, c, d, -1, &br, &bc)) return 0; // 左端要在棋盘内
            if (!line_end(r, c, d, 4, &er, &ec)) return 0; // 右端要在棋盘内
        } else {                    // 堵右端
            if (!line_end(r, c, d, 4, &br, &bc)) return 0; // 右端要在棋盘内
            if (!line_end(r, c, d, -1, &er, &ec)) return 0; // 左端要在棋盘内
        }
        board[br][bc] = WHITE;      // 用一颗 O 堵住一头
    }
    return add_position(board, BLACK, 1); // 老师第 1 层就存
}

/* 摆一个“必须堵对手马上赢”的局面：4 颗 O，留至少一个赢点给 X 去堵 */
static int try_tier2(int open_both)
{
    int board[SIZE][SIZE], r, c, d, er, ec, br, bc; // 棋盘、坐标和方向
    clear_board(board);             // 空棋盘
    d = rand() % 4;                 // 随机方向
    if (!line_start(d, 4, &r, &c)) return 0; // 随机找一条 4 格线
    if (!place_line(board, r, c, d, 4, WHITE)) return 0; // 放 4 颗 O
    if (open_both) {                // 两头都空
        if (!line_end(r, c, d, -1, &er, &ec)) return 0; // 左端要在棋盘内
        if (!line_end(r, c, d, 4, &er, &ec)) return 0; // 右端要在棋盘内
    } else {                        // 一头堵住，留一头空
        if (rand() % 2) {           // 堵左端
            if (!line_end(r, c, d, -1, &br, &bc)) return 0; // 左端要在棋盘内
            if (!line_end(r, c, d, 4, &er, &ec)) return 0; // 右端要在棋盘内
        } else {                    // 堵右端
            if (!line_end(r, c, d, 4, &br, &bc)) return 0; // 右端要在棋盘内
            if (!line_end(r, c, d, -1, &er, &ec)) return 0; // 左端要在棋盘内
        }
        board[br][bc] = BLACK;      // 用一颗 X 堵住一头
    }
    return add_position(board, BLACK, 2); // 老师第 2 层就存
}

/* 摆一个“自己下一步能形成活四”的局面：3 颗 X，两头都空 */
static int try_tier3(void)
{
    int board[SIZE][SIZE], r, c, d, er, ec; // 棋盘、坐标和方向
    clear_board(board);             // 空棋盘
    d = rand() % 4;                 // 随机方向
    if (!line_start(d, 3, &r, &c)) return 0; // 随机找一条 3 格线
    if (!place_line(board, r, c, d, 3, BLACK)) return 0; // 放 3 颗 X
    if (!line_end(r, c, d, -1, &er, &ec)) return 0; // 左端要在棋盘内
    if (!line_end(r, c, d, 3, &er, &ec)) return 0; // 右端要在棋盘内
    return add_position(board, BLACK, 3); // 老师第 3 层就存
}

/* 摆一个“对手下一步能形成活四”的局面：3 颗 O，两头都空 */
static int try_tier4(void)
{
    int board[SIZE][SIZE], r, c, d, er, ec; // 棋盘、坐标和方向
    clear_board(board);             // 空棋盘
    d = rand() % 4;                 // 随机方向
    if (!line_start(d, 3, &r, &c)) return 0; // 随机找一条 3 格线
    if (!place_line(board, r, c, d, 3, WHITE)) return 0; // 放 3 颗 O
    if (!line_end(r, c, d, -1, &er, &ec)) return 0; // 左端要在棋盘内
    if (!line_end(r, c, d, 3, &er, &ec)) return 0; // 右端要在棋盘内
    return add_position(board, BLACK, 4); // 老师第 4 层就存
}

/* 优先级冲突：自己有马上赢，对手也有马上赢 → 正样本必须选自己的赢点 */
static int try_conflict_1_2(void)
{
    int board[SIZE][SIZE];          // 棋盘
    clear_board(board);             // 空棋盘
    place_line(board, 4, 3, 0, 4, BLACK); // X 在第 4 行连 4 颗
    board[4][2] = WHITE;            // 左边堵一颗 O，右边 (4,7) 留白
    place_line(board, 3, 10, 1, 4, WHITE); // O 在第 10 列连 4 颗，两头空
    return add_position(board, BLACK, 1); // 老师第 1 层就存
}

/* 优先级冲突：对手有马上赢，自己也能做活四 → 正样本必须去堵对手 */
static int try_conflict_2_3(void)
{
    int board[SIZE][SIZE];          // 棋盘
    clear_board(board);             // 空棋盘
    place_line(board, 8, 3, 0, 4, WHITE); // O 在第 8 行连 4 颗
    board[8][2] = BLACK;            // 左边堵一颗 X，右边 (8,7) 留白
    place_line(board, 3, 10, 1, 3, BLACK); // X 在第 10 列连 3 颗，两头空
    return add_position(board, BLACK, 2); // 老师第 2 层就存
}

/* 优先级冲突：自己能做活四，对手也能做活四 → 正样本先做自己的 */
static int try_conflict_3_4(void)
{
    int board[SIZE][SIZE];          // 棋盘
    clear_board(board);             // 空棋盘
    place_line(board, 5, 3, 0, 3, BLACK); // X 在第 5 行连 3 颗，两头空
    place_line(board, 3, 10, 1, 3, WHITE); // O 在第 10 列连 3 颗，两头空
    return add_position(board, BLACK, 3); // 老师第 3 层就存
}

/* 专门补紧急局面，保证四层都有足够的样本 */
static void add_targeted_positions(void)
{
    int attempts;                   // 尝试次数
    for (attempts = 0; attempts < 20000 && tier_count[1] < 300; attempts++)
        try_tier1(rand() % 2);      // 补“自己马上赢”
    for (attempts = 0; attempts < 20000 && tier_count[3] < 300; attempts++)
        try_tier3();                // 补“自己做活四”
    for (attempts = 0; attempts < 20000 && tier_count[2] < 350; attempts++)
        try_tier2(rand() % 2);      // 补“对手马上赢”
    for (attempts = 0; attempts < 20000 && tier_count[4] < 350; attempts++)
        try_tier4();                // 补“对手做活四”
    for (attempts = 0; attempts < 200; attempts++) try_conflict_1_2(); // 冲突 1：先赢
    for (attempts = 0; attempts < 200; attempts++) try_conflict_2_3(); // 冲突 2：先堵
    for (attempts = 0; attempts < 200; attempts++) try_conflict_3_4(); // 冲突 3：先做活四
}

int main(void)                      // 主函数：自动对局，生成训练数据
{
    int board[SIZE][SIZE];          // 棋盘数组
    int game, player, moves;        // game 是第几盘，player 是当前玩家，moves 是手数

    srand(20250301);                // 固定随机种子
    clear_board(board);             // 先把棋盘清空

    /* 第一阶段：两个打分的规则算法对弈，攒普通棋局 */
    for (game = 1; game <= 10000 && pos_count < TARGET_POS; game++) { // 最多下 10000 盘
        clear_board(board);         // 每盘开始先清空
        player = BLACK;             // 黑棋先下
        moves = 0;                  // 手数清零

        while (moves < SIZE * SIZE) { // 棋盘没下满就继续
            int best_r, best_c;     // 这一手要下的坐标

            if (moves >= 4) {       // 前 4 手不收集样本，等棋型出来
                add_position(board, player, 0); // 按老师的最高层贴标签
            }

            if (moves == 0) {       // 第一手
                best_r = 7;         // 下天元的行号
                best_c = 7;         // 下天元的列号
            } else {
                noisy_move(board, player, 25, &best_r, &best_c); // 带噪声选一个点
            }

            if (drop_stone(board, best_r, best_c, player) == 0) break; // 落子失败就结束
            moves++;                // 手数加 1
            if (check_win(board, best_r, best_c, player)) break; // 有人赢了就结束
            if (board_full(board)) break; // 棋盘满了就结束
            player = 3 - player;    // 换人：1 变 2，2 变 1
        }
        if (game % 10 == 0)         // 每 10 盘打印一次进度
            cout << "games=" << game << " rows=" << row_count << endl; // 打印盘数和样本数
    }

    /* 第二阶段：专门摆紧急局面，补足第 1~4 层 */
    add_targeted_positions();       // 补“先赢、堵四、做活四、堵三”的样本

    ofstream out("data/gomoku_data.txt"); // 打开数据文件，准备写入
    if (!out) {                     // 文件打不开
        cout << "cannot open data/gomoku_data.txt" << endl; // 打印错误信息
        return 1;                   // 程序出错退出
    }
    out << row_count << "\n";      // 第一行写样本总数
    out << fixed << setprecision(4); // 特征统一保留 4 位小数
    for (game = 0; game < row_count; game++) { // 写每一条样本
        int i;                      // 特征下标
        for (i = 0; i < FEATURE_N; i++) // 写 16 个特征
            out << data[game].x[i] << " "; // 每个特征后面空一格
        out << data[game].label << "\n"; // 写标签并换行
    }
    out.close();                    // 关闭文件

    cout << "done: " << row_count << " rows, positives=" << pos_count // 打印完成统计
         << ", negatives=" << row_count - pos_count << endl; // 总数、正样本数、负样本数
    cout << "tier positives: 1=" << tier_count[1] // 第 1 层：自己马上赢
         << " 2=" << tier_count[2]               // 第 2 层：对手马上赢
         << " 3=" << tier_count[3]               // 第 3 层：自己做活四
         << " 4=" << tier_count[4]               // 第 4 层：对手做活四
         << " 5=" << tier_count[5] << endl;      // 第 5 层：普通打分
    return 0;                       // 程序正常结束
}
