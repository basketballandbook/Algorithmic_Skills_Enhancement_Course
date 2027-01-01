#include <iostream>                 // 使用 cout、cin，需要这个头文件
#include "gomoku.h"                 // 使用棋盘和规则算法的函数

using namespace std;                // 直接写 cout、cin

/* 最简单的控制台五子棋：你拿 X，规则算法拿 O。
   运行后输入：行号 列号（0~14），例如 7 7。输入 -1 -1 退出。 */
int main(void)                      // 主函数：人机对局
{
    int board[SIZE][SIZE];          // 15×15 的棋盘数组
    int r, c, ar, ac, moves = 0;    // 玩家坐标 r/c，规则算法坐标 ar/ac，手数 moves

    clear_board(board);             // 先把棋盘清空
    cout << "You are X, computer is O." << endl; // 告诉玩家谁执黑谁执白
    cout << "Enter: row col  (example: 7 7).  -1 -1 quits." << endl; // 输入提示

    while (1) {                     // 一直下，直到有人赢或玩家退出
        print_board(board);         // 先打印当前棋盘

        cout << "Your move: ";     // 提示玩家输入
        if (!(cin >> r >> c)) break; // 输入失败就结束
        if (r == -1 && c == -1) break; // 输入 -1 -1 就退出
        if (!drop_stone(board, r, c, BLACK)) { // 落子失败
            cout << "Invalid move, try again." << endl; // 提示重新输入
            continue;               // 回到循环开头
        }
        moves++;                    // 手数加 1
        if (check_win(board, r, c, BLACK)) { // 玩家连成五子
            print_board(board);     // 打印最后棋盘
            cout << "You win!" << endl; // 打印胜利
            break;                  // 结束游戏
        }
        if (board_full(board)) {    // 棋盘下满
            print_board(board);     // 打印最后棋盘
            cout << "It is a draw." << endl; // 打印平局
            break;                  // 结束游戏
        }

        heuristic_move(board, WHITE, &ar, &ac); // 规则算法替白棋选点
        drop_stone(board, ar, ac, WHITE);       // 规则算法落子
        moves++;                    // 手数加 1
        cout << "Computer plays: (" << ar << "," << ac << ")" << endl; // 告诉玩家电脑下在哪
        if (check_win(board, ar, ac, WHITE)) { // 规则算法连成五子
            print_board(board);     // 打印最后棋盘
            cout << "Computer wins!" << endl; // 打印电脑获胜
            break;                  // 结束游戏
        }
        if (board_full(board)) {    // 棋盘下满
            print_board(board);     // 打印最后棋盘
            cout << "It is a draw." << endl; // 打印平局
            break;                  // 结束游戏
        }
    }
    return 0;                       // 程序正常结束
}
