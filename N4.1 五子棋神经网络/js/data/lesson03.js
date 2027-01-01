/* 第 3 课 · 落子与判赢 — 功能主线版 */
(function () {
  window.LESSON_03 = {
  "id": "L03",
  "no": "第 3 课",
  "title": "落子与判赢",
  "desc": "drop_stone / check_win / 四个方向",
  "animal": "cat",
  "teach": {
    "pages": [
      {
        "t": "落子前先检查两件事",
        "p": [
          "玩家说“下在行号 r、列号 c”，程序不能马上写数组。",
          "先检查：这个位置在 0~14 里面吗？这个位置是空的吗？",
          "两个都通过，才落子；否则返回 0，表示这一步不合法。"
        ],
        "demo": "<svg viewBox=\"0 0 320 104\">\n            <rect x=\"22\" y=\"18\" width=\"120\" height=\"68\" rx=\"12\" fill=\"#eaf8e3\" stroke=\"#a8d894\" stroke-width=\"2\"/>\n            <text x=\"82\" y=\"45\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#3f8a2f\">坐标在界内</text>\n            <text x=\"82\" y=\"68\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#3f8a2f\">格子是空的</text>\n            <text x=\"178\" y=\"57\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"900\" fill=\"#b37f00\">→</text>\n            <rect x=\"205\" y=\"28\" width=\"88\" height=\"48\" rx=\"12\" fill=\"#fff3c4\" stroke=\"#e0a800\" stroke-width=\"2\"/>\n            <text x=\"249\" y=\"57\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#b37f00\">可以落子</text>\n          </svg>",
        "note": "两次检查都过了，才改数组。",
        "tip": "不合法的棋，一步也不能让它落下去。",
        "board": "two"
      },
      {
        "t": "判赢只看刚下的那一颗",
        "p": [
          "如果之前没人赢，那么赢棋一定和刚下的这颗有关。",
          "从它出发看四个方向：横、竖、两条斜线。",
          "每个方向往两边数，数到不是自己的棋就停；到 5 颗或更多就赢。"
        ],
        "demo": "<svg viewBox=\"0 0 320 128\">\n            <g stroke=\"#cfe3c6\" stroke-width=\"1.5\">\n              <path d=\"M25 25 H295 M25 55 H295 M25 85 H295 M25 115 H295\"/>\n              <path d=\"M45 15 V120 M85 15 V120 M125 15 V120 M165 15 V120 M205 15 V120 M245 15 V120 M285 15 V120\"/>\n            </g>\n            <circle cx=\"85\" cy=\"55\" r=\"11\" fill=\"#202733\"/><circle cx=\"125\" cy=\"55\" r=\"11\" fill=\"#202733\"/><circle cx=\"165\" cy=\"55\" r=\"11\" fill=\"#202733\"/><circle cx=\"205\" cy=\"55\" r=\"11\" fill=\"#202733\"/><circle cx=\"245\" cy=\"55\" r=\"11\" fill=\"#202733\"/>\n            <path d=\"M40 55 H290\" stroke=\"#e8615a\" stroke-width=\"3\" stroke-dasharray=\"8 6\" opacity=\".8\"/>\n            <text x=\"160\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#b3372f\">横向数到 5 颗，赢了</text>\n          </svg>",
        "note": "先往两边数，中间那颗只算一次。",
        "tip": "判赢不用每次把 225 个点全看一遍。",
        "board": "five"
      },
      {
        "t": "四个方向用数组记住",
        "p": [
          "方向也可以放进数组：<code>DR[4]</code> 记行怎么变，<code>DC[4]</code> 记列怎么变。",
          "第 d 个方向的下一点，就是 <code>r + DR[d]、c + DC[d]</code>。",
          "这样不用把数棋的代码抄四遍，一个循环就能检查四个方向。"
        ],
        "demo": "<svg viewBox=\"0 0 320 110\">\n            <g stroke=\"#cfe3c6\" stroke-width=\"2\"><path d=\"M60 55 H250 M155 18 V96 M100 20 L210 92 M210 20 L100 92\"/></g>\n            <circle cx=\"155\" cy=\"55\" r=\"7\" fill=\"#e8615a\"/>\n            <text x=\"266\" y=\"59\" font-size=\"11\" font-weight=\"800\" fill=\"#5d7361\">横 (0,1)</text>\n            <text x=\"170\" y=\"15\" font-size=\"11\" font-weight=\"800\" fill=\"#5d7361\">竖 (1,0)</text>\n            <text x=\"216\" y=\"105\" font-size=\"11\" font-weight=\"800\" fill=\"#5d7361\">撇 (1,1)</text>\n            <text x=\"64\" y=\"105\" font-size=\"11\" font-weight=\"800\" fill=\"#5d7361\">捺 (1,-1)</text>\n          </svg>",
        "note": "四个方向，四组“行变化、列变化”。",
        "tip": "方向写进数组，代码会短很多。",
        "board": "five"
      },
      {
        "t": "中间那颗不要数两次",
        "p": [
          "先往一个方向数，初始 <code>count = 1</code>，表示把刚下的这颗先算进去。",
          "再往反方向数，接着 <code>count</code> 加。",
          "如果两个方向各写一个 <code>count = 1</code> 再加，就会把中间重复算，可能把 4 颗误判成 5 颗。"
        ],
        "tip": "先数一边，再从 count 接着数另一边。",
        "note": "出发点只算一颗。",
        "board": "five"
      },
      {
        "t": "棋盘满了就是平局",
        "p": [
          "如果没人连成五子，棋盘又下满了，就是平局。",
          "<code>board_full()</code> 走遍 225 个点，只要找到一个 0 就返回“没满”。",
          "一局棋有三种结局：黑赢、白赢、平局。"
        ],
        "tip": "顺序别弄反，否则最后一步赢棋会被判成平局。",
        "note": "先判赢，再判满。"
      },
      {
        "t": "判赢是后面所有打分的基础",
        "p": [
          "规则算法要知道“这一步会不会直接赢”，也要知道“连了几颗”。",
          "16 个特征里的连子数，用的也是同样的数法。",
          "所以这个简单的 <code>check_win</code>，后面会反复出现。"
        ],
        "tip": "先把数棋数对，再谈打分。",
        "note": "会判赢，才知道什么叫“威胁”。",
        "board": "five"
      }
    ]
  },
  "walk": {
    "lead": "这段程序先摆出五颗黑棋，再调用 check_win 看它返不返回 1。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n\nusing namespace std;                // 直接写 cout\n\n#define SIZE 15                     // 棋盘边长：15 行 15 列\n#define EMPTY 0                     // 0 表示空位\n#define BLACK 1                     // 1 表示黑棋\n#define WHITE 2                     // 2 表示白棋\n\nint board[SIZE][SIZE];              // 棋盘数组：每格存 0、1、2\nint DR[4] = {0, 1, 1, 1};           // 四个方向的行变化：横、竖、撇、捺\nint DC[4] = {1, 0, 1, -1};          // 四个方向的列变化：横、竖、撇、捺\n\nint drop_stone(int r, int c, int player)   // 试着在 (r,c) 落子\n{\n    if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) return 0; // 行或列越界\n    if (board[r][c] != EMPTY) return 0;                    // 这一格已经有棋\n    board[r][c] = player;                                  // 写入玩家的棋\n    return 1;                                              // 落子成功\n}\n\nint check_win(int r, int c, int player)    // 检查刚落下的 (r,c) 有没有连五\n{\n    int d, step, nr, nc, count;             // d 是方向，step 是步数，count 是连子数\n    for (d = 0; d < 4; d++) {               // 四个方向都检查一遍\n        count = 1;                          // 先把刚落的这一颗算上\n        for (step = 1; step < SIZE; step++) { // 往正方向一格一格数\n            nr = r + DR[d] * step;            // 下一个行号\n            nc = c + DC[d] * step;            // 下一个列号\n            if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) break; // 越界就停\n            if (board[nr][nc] != player) break; // 不是自己的棋就停\n            count++;                          // 同色棋，连子数加 1\n        }\n        for (step = 1; step < SIZE; step++) { // 往反方向再数一遍\n            nr = r - DR[d] * step;            // 反方向的下一个行号\n            nc = c - DC[d] * step;            // 反方向的下一个列号\n            if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) break; // 越界就停\n            if (board[nr][nc] != player) break; // 不是自己的棋就停\n            count++;                          // 同色棋，连子数加 1\n        }\n        if (count >= 5) return 1;             // 这个方向连到 5 颗或更多，赢了\n    }\n    return 0;                                 // 四个方向都没有连五\n}\n\nint main(void)                              // 主函数：从竖着摆五颗黑棋开始演示\n{\n    int i, r, c;                            // i 是计数，r/c 是行列\n    for (r = 0; r < SIZE; r++)              // 遍历每一行\n        for (c = 0; c < SIZE; c++)          // 遍历这一行的每一列\n            board[r][c] = EMPTY;            // 把棋盘清空\n\n    for (i = 0; i < 5; i++)                 // 连续落 5 颗黑棋\n        drop_stone(7, 5 + i, BLACK);        // 第 7 行第 5、6、7、8、9 列\n\n    if (check_win(7, 9, BLACK))             // 检查最后一颗 (7,9) 有没有连五\n        cout << \"BLACK wins!\" << endl;      // 赢了，打印结果\n    else\n        cout << \"not yet\" << endl;          // 没赢，打印结果\n    return 0;                               // 程序正常结束\n}",
        "note": "<code>drop_stone</code> 管“能不能下”，<code>check_win</code> 管“下完赢没赢”。"
      },
      {
        "t": "落子前的两道检查",
        "code": "    if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) return 0; // 行或列越界\n    if (board[r][c] != EMPTY) return 0;                    // 这一格已经有棋",
        "note": "先挡越界、再挡已经有棋，两个都通过才落子。",
        "tip": "如果先写 <code>board[r][c] = player</code> 再检查，就已经把棋盘弄坏了。"
      },
      {
        "t": "四个方向一起检查",
        "code": "    for (d = 0; d < 4; d++) {               // 四个方向都检查一遍\n        count = 1;                          // 先把刚落的这一颗算上",
        "note": "四个方向各数一遍，出发点只算一颗。"
      },
      {
        "t": "数到 5 就赢",
        "code": "        if (count >= 5) return 1;             // 这个方向连到 5 颗或更多，赢了",
        "note": "只要某个方向数到 5 颗或更多，就返回 1。",
        "tip": "注意是 >= 5，不是 == 5。"
      }
    ]
  },
  "tf": [
    {
      "q": "判赢只需要从刚落的棋子出发，不用检查整个棋盘。",
      "a": true,
      "why": "新的五连一定包含刚落的这一颗。"
    },
    {
      "q": "落子前需要检查坐标是否越界、格子是否已经有棋。",
      "a": true,
      "why": "这两件事不检查，数组会被写坏，或者把别人的棋覆盖掉。"
    },
    {
      "q": "<code>check_win</code> 里，中间那颗棋子会被左右两个方向各数一次，所以总数是 6 才对。",
      "a": false,
      "why": "出发点只算一颗，两边数时都从它开始接，不加两次。"
    },
    {
      "q": "如果某个方向连着 6 颗同色棋，也算赢。",
      "a": true,
      "why": "五子棋通常连成 5 颗或更多都算赢，代码里用 >= 5。"
    },
    {
      "q": "棋盘下满时一定有人赢。",
      "a": false,
      "why": "也可能谁都没连成五子，那就是平局。"
    },
    {
      "q": "四个方向只需要检查横和竖，斜的不用管。",
      "a": false,
      "why": "撇和捺也可能连成五子，必须检查四个方向。"
    }
  ],
  "mc": [
    {
      "q": "玩家想在已经有白棋的地方落黑棋，<code>drop_stone</code> 应该怎么做？",
      "opts": [
        "把白棋改成黑棋",
        "把黑棋放到旁边一格",
        "返回 0，不接受这一步"
      ],
      "a": 2,
      "why": "格子不是 EMPTY，必须拒绝，返回 0。"
    },
    {
      "q": "落下棋子后，<code>check_win</code> 发现横着只有 4 颗，其他方向也没有 5 颗，应该返回什么？",
      "opts": [
        "0",
        "1",
        "随便返回"
      ],
      "a": 0,
      "why": "还没有连成 5 颗，返回 0 表示没赢。"
    },
    {
      "q": "棋子落在棋盘边缘，往右数时下一步会越界，代码应该怎么办？",
      "opts": [
        "继续数，数组会自动补 0",
        "先判断坐标，越界就 break",
        "把行号改成 0"
      ],
      "a": 1,
      "why": "每次移动后都要检查坐标，越界就停止这个方向。"
    },
    {
      "q": "下完一颗棋，判断这一手会不会赢，最好从哪里开始数？",
      "opts": [
        "只看最后一行",
        "从棋盘左上角出发",
        "从刚落的棋出发"
      ],
      "a": 2,
      "why": "新五连一定包含刚落下的棋，从它出发最快也最准。"
    },
    {
      "q": "下面哪种情况应该判平局？",
      "opts": [
        "棋盘满了，且没人连成 5 颗",
        "白棋已经连成 5 颗",
        "黑棋刚连成 5 颗"
      ],
      "a": 0,
      "why": "棋盘满且没人赢才是平局；有人连成五子要判赢。"
    },
    {
      "q": "为什么方向要用两个数组 <code>DR</code>、<code>DC</code> 表示？",
      "opts": [
        "为了省内存",
        "为了用一个循环处理四个方向",
        "因为 C/C++ 不支持四个 if"
      ],
      "a": 1,
      "why": "把方向存进数组，四个方向就能共用同一段循环代码。"
    }
  ],
  "fill": [
    {
      "ask": "确认坐标没有越界",
      "code": "if (r < 0 || r >= 15 || c < 0 || c >= ____) return 0;",
      "answers": [
        "15"
      ],
      "hint": "棋盘边长是 15"
    },
    {
      "ask": "格子必须是空的才能落子",
      "code": "if (board[r][c] != ____) return 0;",
      "answers": [
        "EMPTY",
        "0"
      ],
      "hint": "空位用 EMPTY 或 0 表示"
    },
    {
      "ask": "中间那颗棋先算上一颗",
      "code": "count = ____;",
      "answers": [
        "1"
      ],
      "hint": "刚落的棋已经是一颗"
    },
    {
      "ask": "一个方向连到 5 颗就算赢",
      "code": "if (count ____ 5) return 1;",
      "answers": [
        ">="
      ],
      "hint": "5 颗或更多都算赢"
    },
    {
      "ask": "横方向的行变化、列变化",
      "code": "DR[0] = 0; DC[0] = ____;",
      "answers": [
        "1"
      ],
      "hint": "横着往右走一列"
    },
    {
      "ask": "把黑棋写进这一格",
      "code": "board[r][c] = ____;",
      "answers": [
        "player"
      ],
      "hint": "写当前落子的玩家"
    }
  ],
  "program": {
    "title": "横着摆 5 颗黑棋，看看 check_win 返不返回 1",
    "note": "右侧棋盘可以自己点着玩：X 和 O 轮流落子，谁先连成五子就赢。点「运行演示」会直接摆出横着五连。",
    "scene": "drop_win",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n\nusing namespace std;                // 直接写 cout\n\n#define SIZE 15                     // 棋盘边长：15 行 15 列\n#define EMPTY 0                     // 0 表示空位\n#define BLACK 1                     // 1 表示黑棋\n#define WHITE 2                     // 2 表示白棋\n\nint board[SIZE][SIZE];              // 棋盘数组：每格存 0、1、2\nint DR[4] = {0, 1, 1, 1};           // 四个方向的行变化：横、竖、撇、捺\nint DC[4] = {1, 0, 1, -1};          // 四个方向的列变化：横、竖、撇、捺\n\nint drop_stone(int r, int c, int player)   // 试着在 (r,c) 落子\n{\n    if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) return 0; // 行或列越界\n    if (board[r][c] != EMPTY) return 0;                    // 这一格已经有棋\n    board[r][c] = player;                                  // 写入玩家的棋\n    return 1;                                              // 落子成功\n}\n\nint check_win(int r, int c, int player)    // 检查刚落下的 (r,c) 有没有连五\n{\n    int d, step, nr, nc, count;             // d 是方向，step 是步数，count 是连子数\n    for (d = 0; d < 4; d++) {               // 四个方向都检查一遍\n        count = 1;                          // 先把刚落的这一颗算上\n        for (step = 1; step < SIZE; step++) { // 往正方向一格一格数\n            nr = r + DR[d] * step;            // 下一个行号\n            nc = c + DC[d] * step;            // 下一个列号\n            if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) break; // 越界就停\n            if (board[nr][nc] != player) break; // 不是自己的棋就停\n            count++;                          // 同色棋，连子数加 1\n        }\n        for (step = 1; step < SIZE; step++) { // 往反方向再数一遍\n            nr = r - DR[d] * step;            // 反方向的下一个行号\n            nc = c - DC[d] * step;            // 反方向的下一个列号\n            if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) break; // 越界就停\n            if (board[nr][nc] != player) break; // 不是自己的棋就停\n            count++;                          // 同色棋，连子数加 1\n        }\n        if (count >= 5) return 1;             // 这个方向连到 5 颗或更多，赢了\n    }\n    return 0;                                 // 四个方向都没有连五\n}\n\nint main(void)                              // 主函数：从竖着摆五颗黑棋开始演示\n{\n    int i, r, c;                            // i 是计数，r/c 是行列\n    for (r = 0; r < SIZE; r++)              // 遍历每一行\n        for (c = 0; c < SIZE; c++)          // 遍历这一行的每一列\n            board[r][c] = EMPTY;            // 把棋盘清空\n\n    for (i = 0; i < 5; i++)                 // 连续落 5 颗黑棋\n        drop_stone(7, 5 + i, BLACK);        // 第 7 行第 5、6、7、8、9 列\n\n    if (check_win(7, 9, BLACK))             // 检查最后一颗 (7,9) 有没有连五\n        cout << \"BLACK wins!\" << endl;      // 赢了，打印结果\n    else\n        cout << \"not yet\" << endl;          // 没赢，打印结果\n    return 0;                               // 程序正常结束\n}"
  }
};
})();
