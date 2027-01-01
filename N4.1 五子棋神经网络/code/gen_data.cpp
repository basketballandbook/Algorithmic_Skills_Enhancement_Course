#include <iostream>                 // 使用 cout，需要这个头文件
#include <fstream>                  // 使用 ofstream，需要这个头文件
#include <iomanip>                  // 使用 fixed、setprecision，需要这个头文件
#include <cstdlib>                  // 使用 rand、srand，需要这个头文件
#include "gomoku.h"                 // 使用棋盘和规则算法的函数
#include "features.h"               // 使用 make_features 和 FEATURE_N

using namespace std;                // 直接写 cout、ofstream、setprecision

#define MAX_ROWS 3000               // 最多保存 3000 条样本
#define TARGET_POS 600              // 目标正样本数：600 条

struct Sample {                     // 一条训练样本
    double x[FEATURE_N];            // 16 个特征
    int label;                      // 标签 0 或 1
};

static Sample data[MAX_ROWS];       // 存所有样本
static int row_count = 0;           // 已经保存了多少条
static int pos_count = 0;           // 其中标签 1 有多少条

/* 候选点：空位、并且周围 2 格里有棋子 */
static int list_candidates(int board[SIZE][SIZE], int rows[], int cols[]) // 把所有候选点列出来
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

static void add_row(int board[SIZE][SIZE], int r, int c, int player, int label) // 增加一条样本
{
    if (row_count >= MAX_ROWS) return; // 存满了就不再存
    make_features(board, r, c, player, data[row_count].x); // 算 16 个特征存进去
    data[row_count].label = label;  // 保存标签
    row_count++;                    // 样本总数加 1
    if (label == 1) pos_count++;    // 正样本数量加 1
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

int main(void)                      // 主函数：自动对局，生成训练数据
{
    int board[SIZE][SIZE];          // 棋盘数组
    int game, player, moves;        // game 是第几盘，player 是当前玩家，moves 是手数
    int target = TARGET_POS;        // 目标正样本数

    srand(20250301);                // 固定随机种子
    clear_board(board);             // 先把棋盘清空

    for (game = 1; game <= 10000 && row_count < target * 2; game++) { // 最多下 10000 盘
        clear_board(board);         // 每盘开始先清空
        player = BLACK;             // 黑棋先下
        moves = 0;                  // 手数清零

        while (moves < SIZE * SIZE) { // 棋盘没下满就继续
            int best_r, best_c, rows[225], cols[225], n, i; // 最好点、候选点和循环变量

            if (moves >= 4) {       // 前 4 手不收集样本，等棋型出来
                int k, added[225];  // k 是已经抽到几个负样本，added 用来防重复
                /* 正样本：规则算法认为最好的那一步 */
                heuristic_move(board, player, &best_r, &best_c); // 规则算法选最好的一步
                add_row(board, best_r, best_c, player, 1); // 把这一步存成正样本

                /* 负样本：从其它候选点里随机抽 1 个，保持正负样本一样多 */
                n = list_candidates(board, rows, cols); // 列出所有候选点
                for (i = 0; i < n; i++) added[i] = 0; // 初始化“已抽过”标记
                k = 0;              // 还没有抽到负样本
                for (i = 0; i < 30 && k < 1 && n > 1; i++) { // 最多试 30 次
                    int p = rand() % n; // 随机挑一个候选点
                    if (added[p]) continue; // 已经抽过就跳过
                    if (rows[p] == best_r && cols[p] == best_c) continue; // 不能和正样本重复
                    added[p] = 1;   // 标记为已抽过
                    add_row(board, rows[p], cols[p], player, 0); // 存成负样本
                    k++;            // 负样本数量加 1
                }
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
    return 0;                       // 程序正常结束
}
