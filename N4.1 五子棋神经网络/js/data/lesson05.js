/* 第 5 课 · 会堵会连的规则算法 — 功能主线版 */
(function () {
  window.LESSON_05 = {
  "id": "L05",
  "no": "第 5 课",
  "title": "会堵会连的规则算法",
  "desc": "候选点 / 棋型分 / 选最大",
  "animal": "fox",
  "teach": {
    "pages": [
      {
        "t": "先缩小范围：只看棋子附近",
        "p": [
          "棋盘 225 个点，不是每个都值得看。",
          "只挑“周围 2 格内有棋子”的空位，叫候选点。",
          "如果棋盘还是空的，没有候选点，就直接下中心。"
        ],
        "demo": "<svg viewBox=\"0 0 320 124\">\n            <rect x=\"46\" y=\"12\" width=\"228\" height=\"96\" rx=\"10\" fill=\"#f1d79d\" stroke=\"#d8ad62\" stroke-width=\"2\"/>\n            <g stroke=\"#9b7434\" stroke-width=\"1\" opacity=\".55\"><path d=\"M70 12 V108 M94 12 V108 M118 12 V108 M142 12 V108 M166 12 V108 M190 12 V108 M214 12 V108 M238 12 V108\"/><path d=\"M46 36 H274 M46 60 H274 M46 84 H274\"/></g>\n            <circle cx=\"142\" cy=\"60\" r=\"8\" fill=\"#202733\"/>\n            <rect x=\"120\" y=\"38\" width=\"44\" height=\"44\" rx=\"8\" fill=\"none\" stroke=\"#e8615a\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\"/>\n            <text x=\"160\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#b3372f\">周围 2 格内有棋，才是候选点</text>\n          </svg>",
        "note": "候选点 = 棋子附近值得看的空位。",
        "tip": "离棋子太远的点，先不浪费时间去算。",
        "board": "main"
      },
      {
        "t": "自己下这里能得多少分",
        "p": [
          "先假设自己在这里落一颗。",
          "沿四个方向数：连了几颗、两头是不是空。",
          "连得越多、活口越多，分数越高；算完马上把棋子拿掉。"
        ],
        "demo": "<svg viewBox=\"0 0 320 120\">\n            <g font-size=\"12\" font-weight=\"900\" fill=\"#3f6b4a\">\n              <text x=\"30\" y=\"38\">连 4，两头空</text><text x=\"220\" y=\"38\" fill=\"#c03a34\">15000 分</text>\n              <text x=\"30\" y=\"78\">连 4，一头空</text><text x=\"220\" y=\"78\" fill=\"#c03a34\">3000 分</text>\n            </g>\n            <g fill=\"#202733\"><circle cx=\"40\" cy=\"58\" r=\"4\"/><circle cx=\"55\" cy=\"58\" r=\"4\"/><circle cx=\"70\" cy=\"58\" r=\"4\"/><circle cx=\"85\" cy=\"58\" r=\"4\"/></g>\n          </svg>",
        "note": "先假设落子，再数棋形。",
        "tip": "算完要恢复棋盘，不能真的改掉。",
        "board": "main"
      },
      {
        "t": "对手下这里危不危险",
        "p": [
          "同一个空位，还要假设“对手下在这里”会怎样。",
          "如果对手下这里能连成五子，这里就是必须马上堵的威胁点。",
          "最后总分 = 自己分 × 3 + 对手分 × 2 + 中心奖励。"
        ],
        "demo": "<svg viewBox=\"0 0 320 104\">\n            <rect x=\"20\" y=\"20\" width=\"80\" height=\"58\" rx=\"12\" fill=\"#eaf8e3\" stroke=\"#a8d894\" stroke-width=\"2\"/>\n            <text x=\"60\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#3f6b4a\">自己得分</text>\n            <text x=\"60\" y=\"66\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#2f7d1f\">× 3</text>\n            <text x=\"122\" y=\"57\" font-size=\"22\" font-weight=\"900\" fill=\"#78907c\">+</text>\n            <rect x=\"150\" y=\"20\" width=\"80\" height=\"58\" rx=\"12\" fill=\"#ffedeb\" stroke=\"#f5b3ae\" stroke-width=\"2\"/>\n            <text x=\"190\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#a3332c\">对手威胁</text>\n            <text x=\"190\" y=\"66\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#c03a34\">× 2</text>\n            <text x=\"258\" y=\"57\" font-size=\"22\" font-weight=\"900\" fill=\"#78907c\">+</text>\n            <text x=\"282\" y=\"57\" font-size=\"13\" font-weight=\"900\" fill=\"#b37f00\">中心</text>\n          </svg>",
        "note": "既要会连自己的，也要会堵对手的。",
        "tip": "自己分和对手分，是两种不同的担心。",
        "board": "main"
      },
      {
        "t": "先看自己能不能赢",
        "p": [
          "如果自己这一步就能连成五子，当然直接赢。",
          "所以分数里让自己的赢棋更高，再看对手的赢棋。",
          "能赢先赢，不能赢再去堵。"
        ],
        "tip": "先看自己，再看对手。",
        "note": "能赢先赢，再看堵。",
        "board": "main"
      },
      {
        "t": "中心奖励：相近时往中间靠",
        "p": [
          "计算 <code>14 - (|r-7| + |c-7|)</code>，越靠近中心，奖励越大。",
          "它只值十几分，是一个小偏好。",
          "两个点差不多好时，它会帮老师选更靠中间的那个。"
        ],
        "demo": "<svg viewBox=\"0 0 320 98\">\n            <rect x=\"72\" y=\"10\" width=\"176\" height=\"78\" rx=\"12\" fill=\"#f1d79d\" stroke=\"#d8ad62\" stroke-width=\"2\"/>\n            <circle cx=\"160\" cy=\"49\" r=\"9\" fill=\"#5fb84a\"/><circle cx=\"160\" cy=\"49\" r=\"15\" fill=\"none\" stroke=\"#5fb84a\" stroke-width=\"1.5\" opacity=\".5\"/>\n            <text x=\"160\" y=\"86\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#7e5b24\">中心分最高</text>\n          </svg>",
        "note": "中心奖励只是小偏好。",
        "tip": "它不能抢棋型分的戏。",
        "board": "main"
      },
      {
        "t": "补充：3、2、14 这三个数是怎么来的",
        "p": [
          "<code>score_point</code> 把几个分数加在一起：<code>我方分×3 + 对手分×2 + 中心奖励</code>。这是课程里手写的规则，不是数学上唯一正确的公式。",
          "为什么自己×3、对手×2：如果自己下一步能赢、对手下一步也能赢，应该先走自己的赢棋，所以自己的分要更值钱；对手的威胁也要看，所以给×2。这个3和2是老师定的，不是算出来的。",
          "中心奖励是 <code>14 - (|r-7| + |c-7|)</code>：棋盘中点(7,7)是14分，角落是0分，所以最多14分。棋型分是5、200、1500、3000、15000、100000，14分只够在差不多好的点里帮老师偏向中央。",
          "如果把这些倍数改掉，老师的棋风就会变。第7课会发现，软打分在复杂冲突里会排错，所以才又加了四层硬优先级。",
          "记住：这是“规则老师”的人为偏好；神经网络里的权重才是通过数据学出来的。"
        ],
        "note": "3、2 是优先级偏好；14 是小小的中心偏好，只用来破平手。",
        "tip": "不要把 3、2、14 当成必须背的真理；要能说出它们各自管什么。"
      },
      {
        "t": "老师不是棋神，但很稳定",
        "p": [
          "它只看眼前一步，不会想三五步以后。",
          "但它懂连五、活四、活三、堵对手，比乱下强很多。",
          "它的分数和权重都是人写死的，没有学习过程，正好当固定老师。"
        ],
        "tip": "稳定的老师，适合给网络出题。",
        "note": "规则老师不学习，但每次选法都很稳定。",
        "board": "main"
      }
    ]
  },
  "walk": {
    "lead": "这段程序摆出一个“黑棋三连”的局面，然后让规则老师选点。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include \"gomoku.h\"                 // 使用棋盘、规则算法的函数声明\n\nusing namespace std;                // 直接写 cout\n\nint main(void)                      // 主函数：摆局面，让规则算法选点\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘数组\n    int r, c;                       // 用来接住规则算法选中的行号和列号\n\n    clear_board(board);             // 先把棋盘清空\n\n    /* 摆一个局面：X 已经横着连了三颗 */\n    drop_stone(board, 7, 5, BLACK); // 第 7 行第 5 列放黑棋\n    drop_stone(board, 7, 6, BLACK); // 第 7 行第 6 列放黑棋\n    drop_stone(board, 7, 7, BLACK); // 第 7 行第 7 列放黑棋\n    drop_stone(board, 6, 6, WHITE); // 第 6 行第 6 列放白棋\n    drop_stone(board, 8, 6, WHITE); // 第 8 行第 6 列放白棋\n\n    /* 轮到黑棋：让规则算法找一个分数最高的空位 */\n    if (heuristic_move(board, BLACK, &r, &c)) { // 把 r、c 的地址交给函数，结果会写回来\n        cout << \"algorithm picks: (\" << r << \", \" << c << \")\" << endl; // 打印规则算法选中的坐标\n        cout << \"score = \" << score_point(board, r, c, BLACK) << endl; // 打印这一手的分数\n    }\n\n    print_board(board);             // 把当前局面打印出来，方便对照\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序摆出三连，再让规则老师选点。"
      },
      {
        "t": "摆在横方向三连",
        "code": "    drop_stone(board, 7, 5, BLACK); // 第 7 行第 5 列放黑棋\n    drop_stone(board, 7, 6, BLACK); // 第 7 行第 6 列放黑棋\n    drop_stone(board, 7, 7, BLACK); // 第 7 行第 7 列放黑棋",
        "note": "黑棋在横方向连三颗，白棋在竖方向两颗。"
      },
      {
        "t": "选点并打印分数",
        "code": "    if (heuristic_move(board, BLACK, &r, &c)) { // 把 r、c 的地址交给函数，结果会写回来\n        cout << \"algorithm picks: (\" << r << \", \" << c << \")\" << endl; // 打印规则算法选中的坐标\n        cout << \"score = \" << score_point(board, r, c, BLACK) << endl; // 打印这一手的分数\n    }",
        "note": "<code>score_point</code> 先假设自己下，再假设对手下，最后算总分。"
      },
      {
        "t": "给棋盘留个记录",
        "code": "    print_board(board);             // 把当前局面打印出来，方便对照",
        "note": "规则老师只是选了点，并没有真的落子；真正落子还要调用 <code>drop_stone</code>。",
        "tip": "选点和落子是两个步骤，别混在一起。"
      }
    ]
  },
  "tf": [
    {
      "q": "候选点指的是棋盘的每一个空位。",
      "a": false,
      "why": "候选点只包括周围 2 格以内有棋子的空位。"
    },
    {
      "q": "计算某个空位的分数时，可以先假设自己下一颗，算完再把它拿掉。",
      "a": true,
      "why": "这样能判断“我下这里会形成什么棋型”，又不会破坏原棋盘。"
    },
    {
      "q": "总分里，自己的棋型分权重更高，是为了让自己能赢时优先赢。",
      "a": true,
      "why": "自己的 ×3，对手的 ×2，先保证自己能赢，再去堵对手。"
    },
    {
      "q": "如果对手在这里下能连成五子，这一格的威胁分通常会很高。",
      "a": true,
      "why": "对手能连五，说明必须堵，分数自然高。"
    },
    {
      "q": "中心奖励值很大，会压过所有棋型分。",
      "a": false,
      "why": "中心奖励只有十几分，只用于同分时偏好中间。"
    },
    {
      "q": "规则算法只看眼前一步，所以它永远不可能输。",
      "a": false,
      "why": "只看一步，遇到更深谋远虑的对手会输。"
    }
  ],
  "mc": [
    {
      "q": "棋盘上只有一颗黑棋，白棋要落子。下列哪个位置最可能进入候选点？",
      "opts": [
        "黑棋旁边 1 格",
        "离黑棋 10 格远的地方",
        "棋盘的另一个角落"
      ],
      "a": 0,
      "why": "周围 2 格内有棋子的空位才会进候选点。"
    },
    {
      "q": "黑棋横着连了 4 颗，两头都是空的。黑棋现在下在任意一头，会怎样？",
      "opts": [
        "变成 4 颗，更危险",
        "变成 5 颗，直接赢",
        "什么都不会发生"
      ],
      "a": 1,
      "why": "连 4 颗下在空着的一头，就变成连 5 颗，直接赢。"
    },
    {
      "q": "白棋有一步能连成五子，黑棋也有一步能连成五子。按本课打分，黑棋会选哪？",
      "opts": [
        "去堵白棋",
        "随便选",
        "自己连五，因为自己的分更优先"
      ],
      "a": 2,
      "why": "自己赢的分更高，先一步赢，不用堵。"
    },
    {
      "q": "为什么 <code>score_point</code> 里要先“假设落子”，再恢复原格子？",
      "opts": [
        "为了不改变真实棋盘",
        "为了让分数更大",
        "因为不恢复会编译错误"
      ],
      "a": 0,
      "why": "这是试算，不能让棋盘留下假设的棋子。"
    },
    {
      "q": "如果棋盘还是空的，规则算法应该怎么办？",
      "opts": [
        "不下",
        "下在 (7,7)",
        "随便在角上下一颗"
      ],
      "a": 1,
      "why": "没有候选点时，约定下天元 (7,7)。"
    },
    {
      "q": "规则算法的分数最高的一步，在这门课里会拿来做什么？",
      "opts": [
        "用来清空棋盘",
        "直接当作测试题答案",
        "当作神经网络的正确答案标签 1"
      ],
      "a": 2,
      "why": "规则算法是老师，它选的最好一步会被贴成标签 1。"
    }
  ],
  "fill": [
    {
      "ask": "候选点要求周围 2 格内有棋子",
      "code": "if (!candidate(board, r, c)) ____;",
      "answers": [
        "continue"
      ],
      "hint": "跳过这个空位，继续下一个"
    },
    {
      "ask": "自己的分数权重更高",
      "code": "return mine * ____ + theirs * 2 + center;",
      "answers": [
        "3"
      ],
      "hint": "课文里自己的分乘几"
    },
    {
      "ask": "棋盘为空时下天元",
      "code": "if (count == 0) { *out_r = 7; *out_c = ____; }",
      "answers": [
        "7"
      ],
      "hint": "天元是 (7,7)"
    },
    {
      "ask": "选当前最高分",
      "code": "if (s > ____) { best = s; *out_r = r; *out_c = c; }",
      "answers": [
        "best"
      ],
      "hint": "和目前最好分比较"
    },
    {
      "ask": "中心奖励的计算",
      "code": "center = 14 - (abs(r - 7) + abs(c - ____));",
      "answers": [
        "7"
      ],
      "hint": "中心列号是 7"
    },
    {
      "ask": "从函数带回选中的列号",
      "code": "heuristic_move(board, BLACK, &r, &____);",
      "answers": [
        "c"
      ],
      "hint": "列坐标变量名是 c"
    }
  ],
  "program": {
    "title": "棋盘三连，落子后变四连：规则算法选了哪一点",
    "note": "右侧是简化棋盘。点「运行演示」自动下几步，也可以点棋盘亲自和规则算法下一盘。",
    "scene": "heuristic_ai",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include \"gomoku.h\"                 // 使用棋盘、规则算法的函数声明\n\nusing namespace std;                // 直接写 cout\n\nint main(void)                      // 主函数：摆局面，让规则算法选点\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘数组\n    int r, c;                       // 用来接住规则算法选中的行号和列号\n\n    clear_board(board);             // 先把棋盘清空\n\n    /* 摆一个局面：X 已经横着连了三颗 */\n    drop_stone(board, 7, 5, BLACK); // 第 7 行第 5 列放黑棋\n    drop_stone(board, 7, 6, BLACK); // 第 7 行第 6 列放黑棋\n    drop_stone(board, 7, 7, BLACK); // 第 7 行第 7 列放黑棋\n    drop_stone(board, 6, 6, WHITE); // 第 6 行第 6 列放白棋\n    drop_stone(board, 8, 6, WHITE); // 第 8 行第 6 列放白棋\n\n    /* 轮到黑棋：让规则算法找一个分数最高的空位 */\n    if (heuristic_move(board, BLACK, &r, &c)) { // 把 r、c 的地址交给函数，结果会写回来\n        cout << \"algorithm picks: (\" << r << \", \" << c << \")\" << endl; // 打印规则算法选中的坐标\n        cout << \"score = \" << score_point(board, r, c, BLACK) << endl; // 打印这一手的分数\n    }\n\n    print_board(board);             // 把当前局面打印出来，方便对照\n    return 0;                       // 程序正常结束\n}"
  },
  "play": {
    "default": "rule_v1",
    "options": [
      "rule_v1"
    ],
    "label": "规则老师 v1（软打分）",
    "hint": "试试做一个活三，看它会不会堵；再做一个冲四，看它会不会挡。"
  }
};
})();
