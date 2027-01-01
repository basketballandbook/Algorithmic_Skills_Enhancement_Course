/* 第 6 课 · 规则算法慢镜头：三连、活三、冲四 — 功能主线版 */
(function () {
  window.LESSON_06 = {
  "id": "L06",
  "no": "第 6 课",
  "title": "规则算法慢镜头：三连、活三、冲四",
  "desc": "连子 / 活口 / 15000 / 1500",
  "animal": "redpanda",
  "teach": {
    "pages": [
      {
        "t": "先假设落子，再数棋形",
        "p": [
          "棋盘上现在有三颗 X，但老师不是数“现在三颗”。",
          "它先假设在候选点落一颗，再数落子后的形状。",
          "所以候选点 (7,8) 落下后，横方向会变成四颗。"
        ],
        "demo": "<svg viewBox=\"0 0 320 104\">\n            <g fill=\"#202733\"><circle cx=\"50\" cy=\"50\" r=\"11\"/><circle cx=\"85\" cy=\"50\" r=\"11\"/><circle cx=\"120\" cy=\"50\" r=\"11\"/></g>\n            <circle cx=\"155\" cy=\"50\" r=\"11\" fill=\"#fff\" stroke=\"#202733\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/>\n            <text x=\"155\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#202733\">?</text>\n            <g fill=\"#4a9fdf\"><circle cx=\"50\" cy=\"86\" r=\"3\"/><circle cx=\"190\" cy=\"86\" r=\"3\"/></g>\n            <text x=\"160\" y=\"96\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#78907c\">落子后变成 4 颗，两头空 = 活四</text>\n          </svg>",
        "note": "先落子，再数；数完再拿走。",
        "tip": "棋盘上三颗，不等于分数里的连子数也是三。",
        "board": "main"
      },
      {
        "t": "连子：同色棋连着几颗",
        "p": [
          "从候选点往两边看，数连续的同色棋。",
          "候选点自己也先算一颗。",
          "中间只要断了就停；连子最多记到 5 颗。"
        ],
        "note": "连子数 = 自己 + 两边连续的同色棋。",
        "tip": "别忘了候选点自己这一颗。",
        "board": "main"
      },
      {
        "t": "活口：这一头还能不能延长",
        "p": [
          "连子数完，再看两端紧挨着的下一格。",
          "下一格是空位，就是一个活口；出界或被对方挡住，就不是。",
          "一条线最多两个活口：左边一个，右边一个。"
        ],
        "demo": "<svg viewBox=\"0 0 320 108\">\n            <g fill=\"#202733\"><circle cx=\"100\" cy=\"50\" r=\"11\"/><circle cx=\"135\" cy=\"50\" r=\"11\"/><circle cx=\"170\" cy=\"50\" r=\"11\"/></g>\n            <g fill=\"none\" stroke=\"#5fb84a\" stroke-width=\"2\"><circle cx=\"65\" cy=\"50\" r=\"20\" stroke-dasharray=\"4 4\"/><circle cx=\"205\" cy=\"50\" r=\"20\" stroke-dasharray=\"4 4\"/></g>\n            <text x=\"65\" y=\"86\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#2f7d1f\">活口</text>\n            <text x=\"205\" y=\"86\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#2f7d1f\">活口</text>\n            <text x=\"135\" y=\"95\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#78907c\">两个活口 = 活三</text>\n          </svg>",
        "note": "活口 = 这一头紧挨着还是空的。",
        "tip": "活口数只有 0、1、2 三种。",
        "board": "four"
      },
      {
        "t": "三连的分数",
        "p": [
          "活三：连 3 颗，两头都空，1500 分。",
          "眠三：连 3 颗，只有一头空，200 分。",
          "死三：两头都堵住，1 分。"
        ],
        "note": "活三 1500，眠三 200，死三 1。",
        "tip": "同样是三连，活口不同，分数差很多。",
        "board": "live3"
      },
      {
        "t": "四连的分数",
        "p": [
          "活四：连 4 颗，两头都空，15000 分。",
          "冲四：连 4 颗，只有一头空，3000 分。",
          "连成五颗或更多：100000 分，直接赢。"
        ],
        "note": "活四 15000，冲四 3000，五连 100000。",
        "tip": "活四比冲四可怕得多。",
        "board": "live4"
      },
      {
        "t": "为什么 (7,8) 比 (7,4) 高 2 分",
        "p": [
          "X 在横方向落子后都是活四，棋型分一样。",
          "(7,8) 离中心近，中心奖励 13；(7,4) 的中心奖励 11。",
          "总分只差 2 分，靠的是中心奖励。"
        ],
        "note": "不是棋型更好，而是它更靠中心。",
        "tip": "中心奖励只在分数相近时起作用。",
        "board": "main2"
      }
    ]
  },
  "walk": {
    "lead": "这段程序摆出三颗 X，给四个候选点打分，再让规则老师选一个。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include \"gomoku.h\"                 // 使用棋盘和规则算法\n\nusing namespace std;                // 直接写 cout\n\nint main(void)                      // 主函数：给几个候选点打分\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int points[4][2] = {{7, 4}, {7, 8}, {7, 3}, {7, 9}}; // 要看的四个候选点\n    int br, bc, i;                  // br/bc 接住规则算法选出的点\n\n    clear_board(board);             // 先把棋盘清空\n    drop_stone(board, 7, 5, BLACK); // X 放在第 7 行第 5 列\n    drop_stone(board, 7, 6, BLACK); // X 放在第 7 行第 6 列\n    drop_stone(board, 7, 7, BLACK); // X 放在第 7 行第 7 列\n    drop_stone(board, 6, 6, WHITE); // O 放在第 6 行第 6 列\n    drop_stone(board, 8, 6, WHITE); // O 放在第 8 行第 6 列\n\n    cout << \"X has three stones at (7,5),(7,6),(7,7)\" << endl; // 提醒现在棋盘是三连\n    for (i = 0; i < 4; i++) {       // 逐个看四个候选点\n        int r = points[i][0];       // 候选点的行号\n        int c = points[i][1];       // 候选点的列号\n        cout << \"candidate (\" << r << \",\" << c << \")  score = \" // 打印候选点和总分\n             << score_point(board, r, c, BLACK) << endl;\n    }\n\n    heuristic_move(board, BLACK, &br, &bc); // 规则算法选一个分数最高的点\n    cout << \"rule algorithm picks (\" << br << \",\" << bc << \")\" << endl; // 打印选中的坐标\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序摆出三颗 X，再给四个候选点打分。"
      },
      {
        "t": "摆三颗 X 和两颗 O",
        "code": "    clear_board(board);             // 先把棋盘清空\n    drop_stone(board, 7, 5, BLACK); // X 放在第 7 行第 5 列\n    drop_stone(board, 7, 6, BLACK); // X 放在第 7 行第 6 列\n    drop_stone(board, 7, 7, BLACK); // X 放在第 7 行第 7 列\n    drop_stone(board, 6, 6, WHITE); // O 放在第 6 行第 6 列\n    drop_stone(board, 8, 6, WHITE); // O 放在第 8 行第 6 列",
        "note": "注意：候选点落下后，三颗会变四颗，老师数的是落子后的形状。"
      },
      {
        "t": "给四个候选点打分",
        "code": "    for (i = 0; i < 4; i++) {       // 逐个看四个候选点\n        int r = points[i][0];       // 候选点的行号\n        int c = points[i][1];       // 候选点的列号\n        cout << \"candidate (\" << r << \",\" << c << \")  score = \" // 打印候选点和总分\n             << score_point(board, r, c, BLACK) << endl;\n    }",
        "note": "<code>score_point</code> 先假设自己下，再假设对手下，最后算总分。"
      },
      {
        "t": "规则算法选最高分",
        "code": "    heuristic_move(board, BLACK, &br, &bc); // 规则算法选一个分数最高的点\n    cout << \"rule algorithm picks (\" << br << \",\" << bc << \")\" << endl; // 打印选中的坐标",
        "note": "四个点里，老师选分数最高的那个。"
      }
    ]
  },
  "tf": [
    {
      "q": "棋盘上现在有三颗 X，候选点 (7,8) 的分数就是按三连算的。",
      "a": false,
      "why": "会先假设 X 落在这里，变成四颗，再按四连算。"
    },
    {
      "q": "活三的意思是：连 3 颗，并且两头都有活口。",
      "a": true,
      "why": "两个活口，下一手可以变活四。"
    },
    {
      "q": "连 4 颗、两头都空的棋型叫活四，分数是 15000。",
      "a": true,
      "why": "活四很难防。"
    },
    {
      "q": "冲四也是 15000 分，和活四一样。",
      "a": false,
      "why": "冲四只有一头空，是 3000 分。"
    },
    {
      "q": "连成 5 颗或更多的棋型，代码里给 100000 分。",
      "a": true,
      "why": "这是最高分，直接赢。"
    },
    {
      "q": "(7,8) 和 (7,4) 的棋型分完全一样，所以总分也一定一样。",
      "a": false,
      "why": "中心奖励不同，(7,8) 高 2 分。"
    }
  ],
  "mc": [
    {
      "q": "X 在 (7,5)(7,6)(7,7)，候选点是 (7,8)。落子后横方向是什么棋型？",
      "opts": [
        "活四",
        "活三",
        "冲四"
      ],
      "a": 0,
      "why": "连成 4 颗，两头空，是活四。"
    },
    {
      "q": "连 3 颗、只有一头空的棋型叫什么？",
      "opts": [
        "活三",
        "眠三",
        "活四"
      ],
      "a": 1,
      "why": "只有一头空，是眠三（冲三），200 分。"
    },
    {
      "q": "连 4 颗、只有一头空的棋型，分数是多少？",
      "opts": [
        "15000",
        "1500",
        "3000"
      ],
      "a": 2,
      "why": "冲四 3000 分。"
    },
    {
      "q": "为什么 (7,8) 的总分比 (7,4) 高 2 分？",
      "opts": [
        "因为 (7,8) 更靠中心",
        "因为 (7,8) 的连子更多",
        "因为 (7,8) 的对手威胁更小"
      ],
      "a": 0,
      "why": "两者棋型分一样，只有中心奖励不同。"
    },
    {
      "q": "活三的分数比眠三高的根本原因是？",
      "opts": [
        "活三的棋子更多",
        "活三有两个活口，更容易变成活四",
        "活三离中心更近"
      ],
      "a": 1,
      "why": "两个活口意味着对手更难防。"
    },
    {
      "q": "规则算法最后是怎么选点的？",
      "opts": [
        "随便选一个候选点",
        "先选离中心最远的",
        "算每个候选点的总分，选最高的"
      ],
      "a": 2,
      "why": "规则算法比较分数，取最大值。"
    }
  ],
  "fill": [
    {
      "ask": "连 4 颗，两头都空（活四）",
      "code": "if (total == 4 && open == 2) return ____;",
      "answers": [
        "15000"
      ],
      "hint": "四连两头空"
    },
    {
      "ask": "连 3 颗，两个活口（活三）",
      "code": "if (total == 3 && open == 2) return ____;",
      "answers": [
        "1500"
      ],
      "hint": "三连两头空"
    },
    {
      "ask": "连 4 颗，只有一头空（冲四）",
      "code": "if (total == 4 && open == 1) return ____;",
      "answers": [
        "3000"
      ],
      "hint": "四连一头空"
    },
    {
      "ask": "连 3 颗，只有一头空（眠三）",
      "code": "if (total == 3 && open == 1) return ____;",
      "answers": [
        "200"
      ],
      "hint": "三连一头空"
    },
    {
      "ask": "连成 5 颗或更多",
      "code": "if (total >= 5) return ____;",
      "answers": [
        "100000"
      ],
      "hint": "最高分"
    },
    {
      "ask": "连 2 颗，两头都空（活二）",
      "code": "if (total == 2 && open == 2) return ____;",
      "answers": [
        "120"
      ],
      "hint": "两颗棋，两个活口"
    }
  ],
  "program": {
    "title": "给四个候选点打分，看规则算法为什么选 (7,8)",
    "note": "右侧点棋盘任意空位，会按“假设落子以后”重新数四个方向。",
    "scene": "score_walk",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include \"gomoku.h\"                 // 使用棋盘和规则算法\n\nusing namespace std;                // 直接写 cout\n\nint main(void)                      // 主函数：给几个候选点打分\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int points[4][2] = {{7, 4}, {7, 8}, {7, 3}, {7, 9}}; // 要看的四个候选点\n    int br, bc, i;                  // br/bc 接住规则算法选出的点\n\n    clear_board(board);             // 先把棋盘清空\n    drop_stone(board, 7, 5, BLACK); // X 放在第 7 行第 5 列\n    drop_stone(board, 7, 6, BLACK); // X 放在第 7 行第 6 列\n    drop_stone(board, 7, 7, BLACK); // X 放在第 7 行第 7 列\n    drop_stone(board, 6, 6, WHITE); // O 放在第 6 行第 6 列\n    drop_stone(board, 8, 6, WHITE); // O 放在第 8 行第 6 列\n\n    cout << \"X has three stones at (7,5),(7,6),(7,7)\" << endl; // 提醒现在棋盘是三连\n    for (i = 0; i < 4; i++) {       // 逐个看四个候选点\n        int r = points[i][0];       // 候选点的行号\n        int c = points[i][1];       // 候选点的列号\n        cout << \"candidate (\" << r << \",\" << c << \")  score = \" // 打印候选点和总分\n             << score_point(board, r, c, BLACK) << endl;\n    }\n\n    heuristic_move(board, BLACK, &br, &bc); // 规则算法选一个分数最高的点\n    cout << \"rule algorithm picks (\" << br << \",\" << bc << \")\" << endl; // 打印选中的坐标\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
