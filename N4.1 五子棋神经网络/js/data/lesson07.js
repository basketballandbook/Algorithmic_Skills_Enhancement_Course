/* 第 7 课 · 规则算法的优先级：先赢、堵四、做活四、堵三 — 功能主线版 */
(function () {
  window.LESSON_07 = {
  "id": "L07",
  "no": "第 7 课",
  "title": "规则算法的优先级：先赢、堵四、做活四、堵三",
  "desc": "硬优先级 / 先赢 / 堵四 / 做活四 / 堵三",
  "animal": "pinkbear",
  "teach": {
    "pages": [
      {
        "t": "分数高，就一定更该下吗",
        "p": [
          "旧打分把所有棋型加成一个分数：自己的棋型分×3，对手的威胁分×2，再加中心奖励。",
          "大多数时候它排得对，但遇到“自己的双四”和“堵对手的活三”同时存在，分数会排错。",
          "所以规则老师 v2 不再只比总分，而是先按四层硬规则排队，同一层里再比原分数。"
        ],
        "demo": "<svg viewBox=\"0 0 320 112\">\n  <rect x=\"8\" y=\"8\" width=\"148\" height=\"96\" rx=\"12\" fill=\"#fffdf6\" stroke=\"#e5eedf\" stroke-width=\"2\"/>\n  <rect x=\"164\" y=\"8\" width=\"148\" height=\"96\" rx=\"12\" fill=\"#fffdf6\" stroke=\"#e5eedf\" stroke-width=\"2\"/>\n  <text x=\"82\" y=\"26\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#3f6b4a\">X 落 P → 两个冲四</text>\n  <g fill=\"#202733\"><circle cx=\"38\" cy=\"66\" r=\"8\"/><circle cx=\"53\" cy=\"66\" r=\"8\"/><circle cx=\"68\" cy=\"66\" r=\"8\"/><circle cx=\"85\" cy=\"34\" r=\"8\"/><circle cx=\"85\" cy=\"44\" r=\"8\"/><circle cx=\"85\" cy=\"54\" r=\"8\"/></g>\n  <g fill=\"#fff\" stroke=\"#e53935\" stroke-width=\"2\" stroke-dasharray=\"4 3\"><circle cx=\"85\" cy=\"66\" r=\"9\"/></g>\n  <text x=\"85\" y=\"70\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#e53935\">P</text>\n  <g fill=\"#fff\" stroke=\"#1e88e5\" stroke-width=\"2\"><circle cx=\"23\" cy=\"66\" r=\"7\"/><circle cx=\"85\" cy=\"22\" r=\"7\"/></g>\n  <text x=\"23\" y=\"68\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"900\" fill=\"#1e88e5\">O</text>\n  <text x=\"85\" y=\"24\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"900\" fill=\"#1e88e5\">O</text>\n  <text x=\"238\" y=\"26\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#3f6b4a\">O 活三 → 两个延伸点</text>\n  <g fill=\"#fff\" stroke=\"#9aa7a0\" stroke-width=\"2\"><circle cx=\"238\" cy=\"52\" r=\"8\"/><circle cx=\"238\" cy=\"88\" r=\"8\"/></g>\n  <g fill=\"#fff\" stroke=\"#e53935\" stroke-width=\"2\" stroke-dasharray=\"4 3\"><circle cx=\"180\" cy=\"70\" r=\"8\"/><circle cx=\"296\" cy=\"70\" r=\"8\"/></g>\n  <g fill=\"#f5f5f5\" stroke=\"#9aa7a0\" stroke-width=\"2\"><circle cx=\"208\" cy=\"70\" r=\"8\"/><circle cx=\"224\" cy=\"70\" r=\"8\"/><circle cx=\"240\" cy=\"70\" r=\"8\"/><circle cx=\"256\" cy=\"70\" r=\"8\"/></g>\n  <text x=\"238\" y=\"104\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"800\" fill=\"#78907c\">先堵一个延伸点，就不让它变成活四</text>\n</svg>",
        "note": "先分层，再比分数。",
        "tip": "优先级写死，比分数的巧合更可靠。",
        "board": ""
      },
      {
        "t": "第一层：自己能连五，先赢",
        "p": [
          "先找自己下一手能直接连成五颗的点。",
          "有就下，不再看别的。这是最高优先级。",
          "检查的是“下一手能连五”的点，不是“现在已经有五颗”。"
        ],
        "note": "第 1 层：先赢。",
        "tip": "能赢不赢，去堵别人，可能就输了。",
        "board": "live4"
      },
      {
        "t": "第二层：对手能连五，先堵四",
        "p": [
          "自己没有赢点，就看对手下一手能不能连五。",
          "对手有一个赢点，就堵这个点；对手有两个赢点，就是活四，只能堵一个。",
          "这一步解决“冲四不堵”，但解决不了已经形成的活四。"
        ],
        "note": "第 2 层：堵四。",
        "tip": "对手有两个赢点时，v2 也只能堵一个。",
        "board": "live4"
      },
      {
        "t": "第三层：自己能做活四，先做",
        "p": [
          "前两层都没有，就看自己有没有一步能形成活四或双四：下一手至少两个赢点。",
          "有就下，因为对手下一手也挡不住两个赢点。",
          "这一层要排在“堵对手活三”前面；自己的双四比对手的活三更急。"
        ],
        "note": "第 3 层：做活四 / 双四。",
        "tip": "活四 / 双四 = 下一手至少两个赢点。",
        "board": "live3"
      },
      {
        "t": "第四层：对手能做活四，提前堵三",
        "p": [
          "自己不能马上赢、也不能做活四，就看对手有没有一步能形成活四 / 双四。",
          "这个点通常就是对手活三的延伸点；占住它，对手最多形成冲四。",
          "如果对手已经形成活四，两个赢点，一手堵不完；所以防守要提前到“堵三”。"
        ],
        "note": "第 4 层：堵三 / 防活四。",
        "tip": "已经活四就救不了；关键在它还是活三的时候。",
        "board": "live3"
      },
      {
        "t": "补充：把几个容易混的词放在一起",
        "p": [
          "赢点：下一手就能连成五子的点。第1层找自己的赢点，第2层找对手的赢点。",
          "冲四：连4颗、只有一头能变成5；它只有一个赢点。活四：连4颗、两头都能变成5；它有两个赢点，对手一手堵不完。",
          "双四：一手同时做出两个四（两条线各有威胁），下一手至少有两个赢点。第8课的 list_open_four_moves 把“下一手至少两个赢点”的点都算进来，所以活四和双四都在这一层。",
          "活三：连3颗、两头空；下一手可以把它变成活四。眠三只有一头空，下一手最多变冲四。",
          "第2层的“堵四”是堵对手下一手能连五的点（对手已经有四）；第4层的“堵三 / 防活四”是占住对手能形成活四或双四的点，不让它下一手拿到两个赢点。等活四已经形成，两个赢点一手堵不完。",
          "想一想：为什么第3层做活四比第4层堵活三更急？因为做活四后，下一手有两个赢点；对手只能挡一个，挡不住。"
        ],
        "note": "层与层之间看“急不急”，同一层里才拿原来的软打分比“顺不顺”。",
        "tip": "先把赢点、活四、双四、活三分清楚，再看四层规则，就不会混。"
      },
      {
        "t": "都没有：回原打分；同一层再比原分数",
        "p": [
          "四层都没有，就回到原来的软打分，在候选点里选最高。",
          "同一层里如果有多个好点，也用原软打分挑一个最顺手的，比如 (7,8) 比 (7,4) 高 2 分。",
          "网络训练时：同一层的好棋都算“好”，低一层的点算“差”；它不学“同样好的点里选哪个”，只学这一层的棋型。"
        ],
        "note": "先分层，层内再用原打分。",
        "tip": "网络学的是“哪一层”，不是“两个一样好的点谁更高”。",
        "board": "main2"
      }
    ]
  },
  "walk": {
    "lead": "这个程序摆出“X 自己双四、O 另有活三”的局面，让 v1 和 v2 各选一次。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"gomoku.h\"                 // 使用棋盘、落子、判赢、打分和规则老师\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：同一个局面，让 v1 和 v2 各选一次\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int r1, c1, r2, c2;             // v1 和 v2 选中的坐标\n\n    clear_board(board);             // 先把棋盘清空\n\n    /* X 横着三颗，竖着三颗；O 堵住各一头，再摆一条活三 */\n    drop_stone(board, 7, 5, BLACK); // X 横三：第 7 行第 5 列\n    drop_stone(board, 7, 6, BLACK); // X 横三：第 7 行第 6 列\n    drop_stone(board, 7, 7, BLACK); // X 横三：第 7 行第 7 列\n    drop_stone(board, 4, 8, BLACK); // X 竖三：第 4 行第 8 列\n    drop_stone(board, 5, 8, BLACK); // X 竖三：第 5 行第 8 列\n    drop_stone(board, 6, 8, BLACK); // X 竖三：第 6 行第 8 列\n    drop_stone(board, 7, 4, WHITE); // O 堵住横三的左头\n    drop_stone(board, 3, 8, WHITE); // O 堵住竖三的上头\n    drop_stone(board, 10, 10, WHITE); // O 活三：第 10 行第 10 列\n    drop_stone(board, 10, 11, WHITE); // O 活三：第 10 行第 11 列\n    drop_stone(board, 10, 12, WHITE); // O 活三：第 10 行第 12 列\n\n    heuristic_move_v1(board, BLACK, &r1, &c1); // 旧打分 v1 选点\n    heuristic_move(board, BLACK, &r2, &c2);    // 新规则 v2 选点\n\n    cout << \"v1 picks (\" << r1 << \",\" << c1 << \"), score = \"\n         << score_point(board, r1, c1, BLACK) << endl; // 打印 v1 的选择和分数\n    cout << \"v2 picks (\" << r2 << \",\" << c2 << \"), score = \"\n         << score_point(board, r2, c2, BLACK) << endl; // 打印 v2 的选择和分数\n    cout << \"v1 blocks O's open three; v2 makes its own double four.\" << endl;\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序只做一件事：同一个局面，v1 和 v2 各选一次。"
      },
      {
        "t": "摆出双四 vs 活三的局面",
        "code": "    drop_stone(board, 7, 5, BLACK); // X 横三：第 7 行第 5 列\n    drop_stone(board, 7, 6, BLACK); // X 横三：第 7 行第 6 列\n    drop_stone(board, 7, 7, BLACK); // X 横三：第 7 行第 7 列\n    drop_stone(board, 4, 8, BLACK); // X 竖三：第 4 行第 8 列\n    drop_stone(board, 5, 8, BLACK); // X 竖三：第 5 行第 8 列\n    drop_stone(board, 6, 8, BLACK); // X 竖三：第 6 行第 8 列\n    drop_stone(board, 7, 4, WHITE); // O 堵住横三的左头\n    drop_stone(board, 3, 8, WHITE); // O 堵住竖三的上头",
        "note": "X 落 (7,8) 会同时形成横、竖两个冲四；O 另有一条活三。"
      },
      {
        "t": "让 v1 和 v2 各选一次",
        "code": "    heuristic_move_v1(board, BLACK, &r1, &c1); // 旧打分 v1 选点\n    heuristic_move(board, BLACK, &r2, &c2);    // 新规则 v2 选点",
        "note": "v1 只看分数；v2 先按“自己双四”这一层找。"
      },
      {
        "t": "看输出",
        "code": "    cout << \"v1 picks (\" << r1 << \",\" << c1 << \"), score = \"\n         << score_point(board, r1, c1, BLACK) << endl; // 打印 v1 的选择和分数\n    cout << \"v2 picks (\" << r2 << \",\" << c2 << \"), score = \"\n         << score_point(board, r2, c2, BLACK) << endl; // 打印 v2 的选择和分数",
        "note": "v1 选 (10,9) 去堵 O 的活三；v2 选 (7,8) 做自己的双四。"
      }
    ]
  },
  "tf": [
    {
      "q": "分数高就一定更该下，不需要再写优先级。",
      "a": false,
      "why": "旧打分遇到“自己双四 vs 堵对手活三”时会把分数排错，所以要写硬优先级。"
    },
    {
      "q": "规则老师 v2 会先看自己有没有马上能连五的点。",
      "a": true,
      "why": "第 1 层就是“先赢”。"
    },
    {
      "q": "对手有马上能连五的点时，即使自己也能做活四，也要先堵对手。",
      "a": true,
      "why": "第 2 层“堵四”排在第 3 层“做活四”前面。"
    },
    {
      "q": "同一层有好几个点时，v2 仍会用原来的软打分挑一个最顺手的。",
      "a": true,
      "why": "层与层比顺序，层里面比原来的分数。"
    },
    {
      "q": "对手已经形成活四、有两个赢点时，v2 能一手堵住两个。",
      "a": false,
      "why": "一手只能下一个点，两个赢点堵不完。"
    },
    {
      "q": "四层都没有紧急情况时，v2 会回到原来的软打分选点。",
      "a": true,
      "why": "最后才用 heuristic_move_v1 兜底。"
    }
  ],
  "mc": [
    {
      "q": "规则老师 v2 的判断顺序是什么？",
      "opts": [
        "先随机下",
        "只按分数",
        "先赢 → 堵四 → 做活四 → 堵三 → 原打分"
      ],
      "a": 2,
      "why": "这是 v2 的四层顺序。"
    },
    {
      "q": "对手有一个马上能连五的点，应该？",
      "opts": [
        "堵住它",
        "去下自己的棋",
        "重新训练"
      ],
      "a": 0,
      "why": "不堵的话对手下一手就赢。"
    },
    {
      "q": "对手能形成活四的点，为什么要提前堵？",
      "opts": [
        "因为活四只有一个赢点",
        "因为活四有两个赢点，形成后就堵不完",
        "因为活四不能赢"
      ],
      "a": 1,
      "why": "提前占住延伸点，不让他形成活四。"
    },
    {
      "q": "什么时候才回到原来的软打分？",
      "opts": [
        "只在第一步",
        "每一步都回",
        "前四层都没有紧急情况时"
      ],
      "a": 2,
      "why": "v2 最后才用 heuristic_move_v1 兜底。"
    },
    {
      "q": "规则老师 v2 仍然解决不了下面哪项？",
      "opts": [
        "已经形成的活四",
        "对手冲四",
        "自己的赢点"
      ],
      "a": 0,
      "why": "活四两个赢点，一手堵不完；只能在活三时提前防。"
    },
    {
      "q": "同一层有多个好点时，v2 怎么选？",
      "opts": [
        "扫描到的第一个",
        "原软打分最高的",
        "随机"
      ],
      "a": 1,
      "why": "rank_by_score 会按原软打分排序。"
    }
  ],
  "fill": [
    {
      "ask": "找自己的赢点",
      "code": "n = ____(board, player, rows, cols);",
      "answers": [
        "list_winning_moves"
      ],
      "hint": "找赢点的函数"
    },
    {
      "ask": "找对手的赢点",
      "code": "n = list_winning_moves(board, ____, rows, cols);",
      "answers": [
        "3 - player",
        "3-player"
      ],
      "hint": "对手是 3 - player"
    },
    {
      "ask": "找能形成活四的点",
      "code": "n = ____(board, player, rows, cols);",
      "answers": [
        "list_open_four_moves"
      ],
      "hint": "找活四点的函数"
    },
    {
      "ask": "同一层按原软打分排序",
      "code": "rank_by_score(board, player, rows, cols, ____);",
      "answers": [
        "n"
      ],
      "hint": "这一层有多少个点"
    },
    {
      "ask": "四层都没有，回原软打分",
      "code": "return ____(board, player, out_r, out_c);",
      "answers": [
        "heuristic_move_v1"
      ],
      "hint": "旧版选点函数"
    },
    {
      "ask": "假设自己落子后判断是否连五",
      "code": "if (check_win(board, r, c, ____)) {",
      "answers": [
        "player"
      ],
      "hint": "当前玩家变量"
    }
  ],
  "program": {
    "title": "同一个局面：旧打分和新规则各选哪一点",
    "note": "右边画出 X 的双四和 O 的活三；v1 会去堵 O 的活三，v2 会先做自己的双四。",
    "scene": "priority_demo",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"gomoku.h\"                 // 使用棋盘、落子、判赢、打分和规则老师\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：同一个局面，让 v1 和 v2 各选一次\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int r1, c1, r2, c2;             // v1 和 v2 选中的坐标\n\n    clear_board(board);             // 先把棋盘清空\n\n    /* X 横着三颗，竖着三颗；O 堵住各一头，再摆一条活三 */\n    drop_stone(board, 7, 5, BLACK); // X 横三：第 7 行第 5 列\n    drop_stone(board, 7, 6, BLACK); // X 横三：第 7 行第 6 列\n    drop_stone(board, 7, 7, BLACK); // X 横三：第 7 行第 7 列\n    drop_stone(board, 4, 8, BLACK); // X 竖三：第 4 行第 8 列\n    drop_stone(board, 5, 8, BLACK); // X 竖三：第 5 行第 8 列\n    drop_stone(board, 6, 8, BLACK); // X 竖三：第 6 行第 8 列\n    drop_stone(board, 7, 4, WHITE); // O 堵住横三的左头\n    drop_stone(board, 3, 8, WHITE); // O 堵住竖三的上头\n    drop_stone(board, 10, 10, WHITE); // O 活三：第 10 行第 10 列\n    drop_stone(board, 10, 11, WHITE); // O 活三：第 10 行第 11 列\n    drop_stone(board, 10, 12, WHITE); // O 活三：第 10 行第 12 列\n\n    heuristic_move_v1(board, BLACK, &r1, &c1); // 旧打分 v1 选点\n    heuristic_move(board, BLACK, &r2, &c2);    // 新规则 v2 选点\n\n    cout << \"v1 picks (\" << r1 << \",\" << c1 << \"), score = \"\n         << score_point(board, r1, c1, BLACK) << endl; // 打印 v1 的选择和分数\n    cout << \"v2 picks (\" << r2 << \",\" << c2 << \"), score = \"\n         << score_point(board, r2, c2, BLACK) << endl; // 打印 v2 的选择和分数\n    cout << \"v1 blocks O's open three; v2 makes its own double four.\" << endl;\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
