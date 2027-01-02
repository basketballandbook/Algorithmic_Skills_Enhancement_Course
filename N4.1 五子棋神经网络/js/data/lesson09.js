/* 第 9 课 · 电脑自己下一整盘 — 功能主线版 */
(function () {
  window.LESSON_09 = {
  "id": "L09",
  "no": "第 9 课",
  "title": "电脑自己下一整盘",
  "desc": "自动对局 / 棋谱 / 随机种子",
  "animal": "owl",
  "teach": {
    "pages": [
      {
        "t": "两个老师轮流下",
        "p": [
          "一个拿黑棋，一个拿白棋，都调用同一个规则老师。",
          "每走一步，打印“第几手、什么颜色、下在哪”，这就是棋谱。",
          "一局结束，清空棋盘，可以再下一局。"
        ],
        "note": "同样的规则老师下一整盘，就是自己和自己下。",
        "tip": "自己下出来的棋局，就是后面出题的原材料。",
        "board": "main"
      },
      {
        "t": "一局什么时候结束",
        "p": [
          "每落一颗棋，检查有没有人连五。",
          "有人连五，马上记录赢家，结束这一局。",
          "如果下到 225 手还没人赢，棋盘满了，就是平局。"
        ],
        "note": "判赢要放在落子之后、换人之前。",
        "tip": "顺序错了，会把赢家记成下一个人。",
        "board": "five"
      },
      {
        "t": "棋谱记什么",
        "p": [
          "至少记：手数、谁下的、行、列。",
          "本课先把走法记下来；后面出题时，再加当时的棋盘、候选点、16 个特征和标签。",
          "棋谱不只是给人看，它是后面数据的原材料。"
        ],
        "demo": "<svg viewBox=\"0 0 320 104\">\n            <rect x=\"22\" y=\"14\" width=\"276\" height=\"76\" rx=\"12\" fill=\"#f7fbf4\" stroke=\"#cfe3c6\" stroke-width=\"2\"/>\n            <text x=\"40\" y=\"40\" font-size=\"12\" font-family=\"Consolas,monospace\" fill=\"#2f5d24\">1. X (7,7)</text>\n            <text x=\"112\" y=\"40\" font-size=\"12\" font-family=\"Consolas,monospace\" fill=\"#2f5d24\">2. O (7,8)</text>\n            <text x=\"184\" y=\"40\" font-size=\"12\" font-family=\"Consolas,monospace\" fill=\"#2f5d24\">3. X (8,8)</text>\n            <text x=\"40\" y=\"70\" font-size=\"11\" font-weight=\"800\" fill=\"#78907c\">手数. 颜色 (行,列)</text>\n          </svg>",
        "note": "一行一手，简单清楚。",
        "tip": "先记走法，再记题面。",
        "board": "main"
      },
      {
        "t": "加一点随机，棋局才有变化",
        "p": [
          "如果每次都选最高分，棋局会非常固定，数据也很单调。",
          "给分数加一点随机噪声，让老师在差不多的点里偶尔换一个。",
          "用 <code>srand(种子)</code> 固定随机种子，结果又能复现。"
        ],
        "demo": "<svg viewBox=\"0 0 320 98\">\n            <rect x=\"20\" y=\"20\" width=\"280\" height=\"58\" rx=\"12\" fill=\"#fff8dc\" stroke=\"#f0c93c\" stroke-width=\"2\"/>\n            <text x=\"160\" y=\"45\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Consolas,monospace\" fill=\"#8a6a00\">score = score_point(...) + rand() % 26;</text>\n            <text x=\"160\" y=\"66\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#a8861b\">同样的局面，也会走出不同的棋</text>\n          </svg>",
        "note": "噪声让棋局有变化，种子让结果能重复。",
        "tip": "随机不是乱来，是在差不多的棋里换着选。",
        "board": "main"
      },
      {
        "t": "把棋谱存到文件里",
        "p": [
          "用 <code>ofstream</code> 打开文件，一行一行写进去。",
          "写完调用 <code>close()</code>，把数据真正保存好。",
          "文本文件双击就能看，检查数据对不对也方便。"
        ],
        "note": "文件就是一行一行的文本。",
        "tip": "写完记得关文件。",
        "board": "main"
      },
      {
        "t": "为什么让电脑自己下",
        "p": [
          "真人下很多盘要花时间，还会累、会走神。",
          "电脑可以一口气下很多盘，速度稳定，还不会漏记。",
          "规则老师也有局限，所以它的棋谱只是“模仿教材”，不是绝对正确。"
        ],
        "tip": "数据是造出来的，造数据的老师要稳定。",
        "note": "自动下棋，是为了大量出题。",
        "board": "main"
      }
    ]
  },
  "walk": {
    "lead": "这段程序从黑棋下中心开始，两个规则老师轮流下，直到有人赢或棋盘满。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 setw，让棋谱对齐\n#include <cstdlib>                  // 使用 srand，需要这个头文件\n#include \"gomoku.h\"                 // 使用棋盘和规则算法的函数\n\nusing namespace std;                // 直接写 cout、setw\n\nint main(void)                      // 主函数：让两个规则算法自己下一盘\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘数组\n    int player = BLACK, moves = 0;  // player 是当前走棋的人，moves 是已下手数\n    int r, c;                       // 用来接住规则算法选中的坐标\n\n    clear_board(board);             // 先把棋盘清空\n    srand(20250301);                // 固定随机种子，方便重复实验\n\n    /* 黑棋先下天元 */\n    drop_stone(board, 7, 7, BLACK); // 第 7 行第 7 列放黑棋\n    moves++;                        // 手数变成 1\n\n    while (moves < SIZE * SIZE) {   // 棋盘没下满就继续\n        player = 3 - player;        // 换人：1 变 2，2 变 1\n        heuristic_move(board, player, &r, &c); // 规则算法选一个点\n        if (!drop_stone(board, r, c, player)) break; // 落子失败就结束\n        moves++;                    // 手数加 1\n        cout << setw(2) << moves << \". \" // 打印第几手\n             << (player == BLACK ? 'X' : 'O') // 打印颜色\n             << \" (\" << r << \",\" << c << \")\" << endl; // 打印坐标\n        if (check_win(board, r, c, player)) { // 判断刚下的这一手有没有赢\n            cout << (player == BLACK ? 'X' : 'O') // 打印赢家\n                 << \" wins in \" << moves << \" moves\" << endl; // 打印总手数\n            break;                  // 有人赢了，跳出循环\n        }\n    }\n    print_board(board);             // 最后把棋盘打印出来\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序让两个规则老师轮流下一整盘。"
      },
      {
        "t": "黑棋先占天元",
        "code": "    drop_stone(board, 7, 7, BLACK); // 第 7 行第 7 列放黑棋\n    moves++;                        // 手数变成 1",
        "note": "黑棋先占中心，然后轮到白棋。"
      },
      {
        "t": "主循环：换人、选点、落子",
        "code": "        player = 3 - player;        // 换人：1 变 2，2 变 1\n        heuristic_move(board, player, &r, &c); // 规则算法选一个点\n        if (!drop_stone(board, r, c, player)) break; // 落子失败就结束\n        moves++;                    // 手数加 1",
        "note": "每一步：换人 → 选点 → 落子 → 打印。",
        "tip": "换人写在落子之前，输出里的 player 才是当前走棋的人。"
      },
      {
        "t": "判赢并记录赢家",
        "code": "        if (check_win(board, r, c, player)) { // 判断刚下的这一手有没有赢\n            cout << (player == BLACK ? 'X' : 'O') // 打印赢家\n                 << \" wins in \" << moves << \" moves\" << endl; // 打印总手数\n            break;                  // 有人赢了，跳出循环\n        }",
        "note": "有人连五就跳出；没人连五，棋盘满了也算结束。",
        "tip": "别把判赢放到换人之后，否则会记错颜色。"
      }
    ]
  },
  "tf": [
    {
      "q": "两个规则算法可以交替使用同一个 <code>heuristic_move</code> 函数。",
      "a": true,
      "why": "函数只是根据当前玩家选点，黑棋、白棋都能调用。"
    },
    {
      "q": "自动对局时，应该在换人之后再检查上一手有没有赢。",
      "a": false,
      "why": "应该在落子之后、换人之前检查，否则会把赢家弄错。"
    },
    {
      "q": "给评分加一点随机噪声，可以让生成的棋局更多样。",
      "a": true,
      "why": "在分数接近的候选点里换着选，棋局就不会千篇一律。"
    },
    {
      "q": "<code>srand(20250301)</code> 的作用是让随机数每次运行都一样。",
      "a": true,
      "why": "固定种子后，随机数序列可复现，方便检查结果。"
    },
    {
      "q": "文件写完后调用 <code>out.close()</code> 可以把数据真正写出去。",
      "a": true,
      "why": "close 会刷新缓冲区并关闭文件。"
    },
    {
      "q": "规则算法下出来的棋谱，质量一定比所有人类棋谱都高。",
      "a": false,
      "why": "规则算法只看一步，有局限；它的棋谱适合当入门训练数据，不是绝对正确。"
    }
  ],
  "mc": [
    {
      "q": "黑棋刚下完第 15 手，程序接下来第一件事最合理的是？",
      "opts": [
        "马上让白棋走",
        "先检查黑棋这一手有没有赢，再换白棋",
        "清空棋盘"
      ],
      "a": 1,
      "why": "先判赢，再换人，否则可能漏掉胜负。"
    },
    {
      "q": "想让自动对局每次生成的棋谱不完全一样，可以怎么做？",
      "opts": [
        "把棋盘改成 20×20",
        "删掉判赢函数",
        "给评分加一点随机噪声，并更换随机种子"
      ],
      "a": 2,
      "why": "随机噪声 + 变化的种子能让棋局有差异。"
    },
    {
      "q": "一局棋走满了 225 手，一直没有出现五连，应该判什么？",
      "opts": [
        "平局",
        "白棋赢",
        "黑棋赢"
      ],
      "a": 0,
      "why": "棋盘满了且没人连成五子，就是平局。"
    },
    {
      "q": "为什么循环里要用 <code>3 - player</code> 来换人？",
      "opts": [
        "它会随机换人",
        "1 和 2 会互相切换，代码更短",
        "它会把棋盘清空"
      ],
      "a": 1,
      "why": "1 表示黑棋、2 表示白棋，3-1=2、3-2=1，正好轮流。"
    },
    {
      "q": "下面哪一项不是自动对局必须记录的内容？",
      "opts": [
        "手数",
        "落子坐标",
        "玩家今天的心情"
      ],
      "a": 2,
      "why": "棋谱记录和棋局有关的数据，心情不影响棋局。"
    },
    {
      "q": "规则算法自动生成的棋谱，最大的用途是什么？",
      "opts": [
        "给神经网络当训练数据",
        "直接拿去参加世界比赛",
        "代替五子棋规则"
      ],
      "a": 0,
      "why": "它的主要价值是产生大量带标签的数据，供后面训练网络。"
    }
  ],
  "fill": [
    {
      "ask": "黑棋先下天元",
      "code": "drop_stone(board, 7, ____, BLACK);",
      "answers": [
        "7"
      ],
      "hint": "天元列号是 7"
    },
    {
      "ask": "轮流换人",
      "code": "player = ____ - player;",
      "answers": [
        "3"
      ],
      "hint": "1 和 2 互相切换"
    },
    {
      "ask": "固定随机种子",
      "code": "srand(____);",
      "answers": [
        "20250301"
      ],
      "hint": "课文里用的种子"
    },
    {
      "ask": "落子后检查是否获胜",
      "code": "if (check_win(board, r, c, ____)) { break; }",
      "answers": [
        "player"
      ],
      "hint": "检查刚走棋的玩家"
    },
    {
      "ask": "一局最多下多少手",
      "code": "while (moves < SIZE * ____) {",
      "answers": [
        "SIZE",
        "15"
      ],
      "hint": "棋盘有 SIZE × SIZE 个格子"
    },
    {
      "ask": "文件写完要关掉",
      "code": "out.____();",
      "answers": [
        "close"
      ],
      "hint": "文件流的关闭函数"
    }
  ],
  "program": {
    "title": "两个规则算法自己下一整盘",
    "note": "点「运行演示」，看两个规则算法交替落子。棋盘下面会滚动显示棋谱。",
    "scene": "selfplay",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 setw，让棋谱对齐\n#include <cstdlib>                  // 使用 srand，需要这个头文件\n#include \"gomoku.h\"                 // 使用棋盘和规则算法的函数\n\nusing namespace std;                // 直接写 cout、setw\n\nint main(void)                      // 主函数：让两个规则算法自己下一盘\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘数组\n    int player = BLACK, moves = 0;  // player 是当前走棋的人，moves 是已下手数\n    int r, c;                       // 用来接住规则算法选中的坐标\n\n    clear_board(board);             // 先把棋盘清空\n    srand(20250301);                // 固定随机种子，方便重复实验\n\n    /* 黑棋先下天元 */\n    drop_stone(board, 7, 7, BLACK); // 第 7 行第 7 列放黑棋\n    moves++;                        // 手数变成 1\n\n    while (moves < SIZE * SIZE) {   // 棋盘没下满就继续\n        player = 3 - player;        // 换人：1 变 2，2 变 1\n        heuristic_move(board, player, &r, &c); // 规则算法选一个点\n        if (!drop_stone(board, r, c, player)) break; // 落子失败就结束\n        moves++;                    // 手数加 1\n        cout << setw(2) << moves << \". \" // 打印第几手\n             << (player == BLACK ? 'X' : 'O') // 打印颜色\n             << \" (\" << r << \",\" << c << \")\" << endl; // 打印坐标\n        if (check_win(board, r, c, player)) { // 判断刚下的这一手有没有赢\n            cout << (player == BLACK ? 'X' : 'O') // 打印赢家\n                 << \" wins in \" << moves << \" moves\" << endl; // 打印总手数\n            break;                  // 有人赢了，跳出循环\n        }\n    }\n    print_board(board);             // 最后把棋盘打印出来\n    return 0;                       // 程序正常结束\n}"
  },
  "play": {
    "default": "rule_v2",
    "options": [
      "rule_v1",
      "rule_v2"
    ],
    "label": "规则老师 v2（硬优先级）",
    "hint": "两个老师刚下完一整盘；你自己也来试试 v1 和 v2 的差别。"
  }
};
})();
