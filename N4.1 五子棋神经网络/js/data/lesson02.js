/* 第 2 课 · 棋盘就是一个大数组 — 功能主线版 */
(function () {
  window.LESSON_02 = {
  "id": "L02",
  "no": "第 2 课",
  "title": "棋盘就是一个大数组",
  "desc": "board[15][15] / 0 1 2",
  "animal": "frog",
  "teach": {
    "pages": [
      {
        "t": "棋盘是一个 15×15 的大数组",
        "p": [
          "五子棋棋盘有 15 行、15 列，一共 225 个交叉点。",
          "电脑不会看图，所以要把每个交叉点变成了一个数字。",
          "这 225 个数字，就放在一个二维数组里。"
        ],
        "demo": "<svg viewBox=\"0 0 320 120\">\n            <rect x=\"20\" y=\"16\" width=\"280\" height=\"88\" rx=\"10\" fill=\"#f1d79d\" stroke=\"#d8ad62\" stroke-width=\"2\"/>\n            <g stroke=\"#9b7434\" stroke-width=\"1\" opacity=\".7\">\n              <path d=\"M44 30 H276 M44 50 H276 M44 70 H276 M44 90 H276\"/>\n              <path d=\"M64 26 V96 M104 26 V96 M144 26 V96 M184 26 V96 M224 26 V96 M264 26 V96\"/>\n            </g>\n            <circle cx=\"144\" cy=\"50\" r=\"8\" fill=\"#202733\"/><circle cx=\"184\" cy=\"50\" r=\"8\" fill=\"#fff\" stroke=\"#9aa7a0\"/>\n            <text x=\"160\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#78907c\">15 × 15 = 225 个交叉点</text>\n          </svg>",
        "note": "棋盘不是图片，是 225 个数。",
        "tip": "横着 15 条线，竖着 15 条线。",
        "board": "empty"
      },
      {
        "t": "用 board[行][列] 找点",
        "p": [
          "写一句 <code>int board[15][15];</code>，电脑就准备好 15 行、每行 15 个数。",
          "想找行号 7、列号 8 的点，就写 <code>board[7][8]</code>。",
          "本课程的行号、列号都从 0 开始，所以范围是 0~14。"
        ],
        "demo": "<svg viewBox=\"0 0 320 132\">\n            <g font-size=\"10\" font-weight=\"800\" fill=\"#78907c\">\n              <text x=\"64\" y=\"22\">列 5</text><text x=\"112\" y=\"22\">列 6</text><text x=\"160\" y=\"22\">列 7</text><text x=\"208\" y=\"22\">列 8</text>\n              <text x=\"20\" y=\"53\">行 6</text><text x=\"20\" y=\"91\">行 7</text>\n            </g>\n            <g stroke=\"#cfe3c6\" stroke-width=\"2\" fill=\"#fffdf6\">\n              <rect x=\"50\" y=\"30\" width=\"46\" height=\"34\" rx=\"6\"/><rect x=\"98\" y=\"30\" width=\"46\" height=\"34\" rx=\"6\"/><rect x=\"146\" y=\"30\" width=\"46\" height=\"34\" rx=\"6\"/><rect x=\"194\" y=\"30\" width=\"46\" height=\"34\" rx=\"6\"/>\n              <rect x=\"50\" y=\"68\" width=\"46\" height=\"34\" rx=\"6\"/><rect x=\"98\" y=\"68\" width=\"46\" height=\"34\" rx=\"6\"/><rect x=\"146\" y=\"68\" width=\"46\" height=\"34\" rx=\"6\"/><rect x=\"194\" y=\"68\" width=\"46\" height=\"34\" rx=\"6\"/>\n            </g>\n            <rect x=\"146\" y=\"68\" width=\"46\" height=\"34\" rx=\"6\" fill=\"#fff3c4\" stroke=\"#e0a800\" stroke-width=\"2\"/>\n            <text x=\"169\" y=\"89\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#b37f00\">board[7][7]</text>\n            <text x=\"169\" y=\"122\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#78907c\">行号 7，列号 7</text>\n          </svg>",
        "note": "行在前，列在后。",
        "tip": "写棋盘坐标时，先想一想：是从 0 开始数的。",
        "board": "main"
      },
      {
        "t": "0 空、1 黑、2 白",
        "p": [
          "约定：0 表示空位，1 表示黑棋，2 表示白棋。",
          "落子就是把那一格从 0 改成 1 或 2。",
          "打印时，看到 1 画 X，看到 2 画 O，看到 0 画点。"
        ],
        "demo": "<svg viewBox=\"0 0 320 96\">\n            <rect x=\"22\" y=\"22\" width=\"70\" height=\"46\" rx=\"10\" fill=\"#fffdf6\" stroke=\"#cfe3c6\" stroke-width=\"2\"/>\n            <rect x=\"125\" y=\"22\" width=\"70\" height=\"46\" rx=\"10\" fill=\"#202733\"/>\n            <rect x=\"228\" y=\"22\" width=\"70\" height=\"46\" rx=\"10\" fill=\"#fff\" stroke=\"#9aa7a0\" stroke-width=\"2\"/>\n            <text x=\"57\" y=\"51\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#5d7361\">0</text>\n            <text x=\"160\" y=\"51\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#fff\">1</text>\n            <text x=\"263\" y=\"51\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#202733\">2</text>\n            <text x=\"57\" y=\"88\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#78907c\">空位</text>\n            <text x=\"160\" y=\"88\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#78907c\">黑棋 X</text>\n            <text x=\"263\" y=\"88\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#78907c\">白棋 O</text>\n          </svg>",
        "note": "三个数字，表示棋盘上的三种状态。",
        "tip": "落子不是画画，是改一个数组元素。",
        "board": "two"
      },
      {
        "t": "下标越过 0~14 就会出错",
        "p": [
          "15 个点的编号是 0~14，没有 15。",
          "写 <code>board[15][15]</code> 就是越界访问，可能乱码、崩溃，甚至把别处的数据改坏。",
          "所以用户输入坐标后，先检查：<code>r &gt;= 0 &amp;&amp; r &lt; 15 &amp;&amp; c &gt;= 0 &amp;&amp; c &lt; 15</code>。"
        ],
        "tip": "越界不一定马上报错，但一定危险。",
        "note": "15 个点，编号 0~14。",
        "board": "empty"
      },
      {
        "t": "先把棋盘清成 0",
        "p": [
          "程序开始时，先把 225 个点全部写成 0。",
          "外层循环走行，内层循环走列。",
          "这样棋盘就是干净的，不会带着上一局的数据。"
        ],
        "demo": "<svg viewBox=\"0 0 320 108\">\n            <rect x=\"24\" y=\"18\" width=\"272\" height=\"68\" rx=\"12\" fill=\"#f7fbf4\" stroke=\"#cfe3c6\" stroke-width=\"2\"/>\n            <text x=\"40\" y=\"40\" font-size=\"12.5\" font-family=\"Consolas,monospace\" fill=\"#2f5d24\">for (r = 0; r &lt; 15; r++)</text>\n            <text x=\"58\" y=\"62\" font-size=\"12.5\" font-family=\"Consolas,monospace\" fill=\"#2f5d24\">for (c = 0; c &lt; 15; c++)</text>\n            <text x=\"76\" y=\"84\" font-size=\"12.5\" font-family=\"Consolas,monospace\" fill=\"#3f6b4a\">board[r][c] = 0;</text>\n          </svg>",
        "note": "两层循环，正好清 225 个点。",
        "tip": "每盘开始前，先清空。",
        "board": "empty"
      },
      {
        "t": "一个数组顶很多变量",
        "p": [
          "如果写 225 个变量，落子、判赢、打印都要写 225 次。",
          "用一个数组，行号和列号就是下标，循环就能统一处理。",
          "后面的判赢、特征、网络，全都靠这张棋盘数组。"
        ],
        "tip": "先把棋盘存对，再谈下棋。",
        "note": "数组 = 能用循环统一管理的很多个数。",
        "board": "main"
      }
    ]
  },
  "walk": {
    "lead": "这段程序做三件事：清空棋盘、放两颗棋、打印出来。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n\nusing namespace std;                // 直接写 cout\n\n#define SIZE 15                     // 棋盘边长：15 行 15 列\n#define EMPTY 0                     // 0 表示空位\n#define BLACK 1                     // 1 表示黑棋\n#define WHITE 2                     // 2 表示白棋\n\nint board[SIZE][SIZE];              // 棋盘数组：每格存 0、1、2\n\nvoid clear_board(void)              // 清空棋盘\n{\n    int r, c;                       // r 存行号，c 存列号\n    for (r = 0; r < SIZE; r++)      // 外层循环：从第 0 行走到第 14 行\n        for (c = 0; c < SIZE; c++)  // 内层循环：从第 0 列走到第 14 列\n            board[r][c] = 0;        // 把这一格写成 0，表示空位\n}\n\nvoid print_board(void)              // 把棋盘打印到屏幕上\n{\n    int r, c;                       // r 存行号，c 存列号\n    for (r = 0; r < SIZE; r++) {    // 一行一行打印\n        for (c = 0; c < SIZE; c++) { // 一列一列打印\n            if (board[r][c] == 1) cout << \" X\";       // 1：打印黑棋 X\n            else if (board[r][c] == 2) cout << \" O\";  // 2：打印白棋 O\n            else cout << \" .\";                        // 0：打印空位 .\n        }\n        cout << endl;               // 这一行打印完了，换行\n    }\n}\n\nint main(void)                      // 主函数：放两颗棋，再打印出来\n{\n    clear_board();                  // 第 1 步：把棋盘清空\n\n    board[7][7] = 1;                // 第 2 步：第 7 行第 7 列放黑棋\n    board[7][8] = 2;                //         第 7 行第 8 列放白棋\n\n    print_board();                  // 第 3 步：把棋盘打印出来\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序做三件事：清空棋盘、放两颗棋、打印棋盘。"
      },
      {
        "t": "清空棋盘",
        "code": "void clear_board(void)              // 清空棋盘\n{\n    int r, c;                       // r 存行号，c 存列号\n    for (r = 0; r < SIZE; r++)      // 外层循环：从第 0 行走到第 14 行\n        for (c = 0; c < SIZE; c++)  // 内层循环：从第 0 列走到第 14 列\n            board[r][c] = 0;        // 把这一格写成 0，表示空位\n}",
        "note": "<code>clear_board</code> 用两层循环，把每一个点都写成 0。",
        "tip": "不写这个函数，棋盘里会有随机数。"
      },
      {
        "t": "落两颗子",
        "code": "    board[7][7] = 1;                // 第 2 步：第 7 行第 7 列放黑棋\n    board[7][8] = 2;                //         第 7 行第 8 列放白棋",
        "note": "<code>main</code> 只改两个数组元素，就放下了两颗棋。"
      },
      {
        "t": "打印棋盘",
        "code": "            if (board[r][c] == 1) cout << \" X\";       // 1：打印黑棋 X\n            else if (board[r][c] == 2) cout << \" O\";  // 2：打印白棋 O\n            else cout << \" .\";                        // 0：打印空位 .",
        "note": "<code>print_board</code> 把 0、1、2 翻译成点、X、O。",
        "tip": "如果打印出来的棋盘歪了，检查每个格子是不是固定打印两个字符。"
      }
    ]
  },
  "tf": [
    {
      "q": "15 × 15 的五子棋盘一共有 225 个交叉点。",
      "a": true,
      "why": "15 × 15 = 225，每个交叉点存一个数。"
    },
    {
      "q": "<code>int board[15][15];</code> 中，合法的行号包括 15。",
      "a": false,
      "why": "下标从 0 开始，合法行号是 0 到 14，15 已经越界。"
    },
    {
      "q": "我们约定 0 表示空位，1 表示黑棋，2 表示白棋。",
      "a": true,
      "why": "这三个数刚好够表示棋盘上的三种状态。"
    },
    {
      "q": "棋盘数组一写好，里面的数天然全都是 0。",
      "a": false,
      "why": "局部数组不会自动清零，使用前要自己用循环清空。"
    },
    {
      "q": "<code>board[7][8]</code> 表示第 7 行第 8 列。",
      "a": true,
      "why": "第一个下标是行，第二个下标是列。"
    },
    {
      "q": "用一维数组也能模拟棋盘，所以二维数组完全没必要。",
      "a": false,
      "why": "一维数组也能做，但写成二维数组更直观，行号和列号一一对应。"
    }
  ],
  "mc": [
    {
      "q": "你在程序里写 <code>board[7][7] = 1;</code>，最可能发生了什么？",
      "opts": [
        "第 1 行第 1 列变成了黑棋",
        "第 7 行第 7 列变成了黑棋",
        "棋盘被清空了"
      ],
      "a": 1,
      "why": "行号和列号都是 7，表示中间那个交叉点；写 1 表示黑棋。"
    },
    {
      "q": "小朋友输入坐标 <code>(15, 3)</code>，你应该怎么处理？",
      "opts": [
        "直接写进 <code>board[15][3]</code>",
        "自动把它变成 <code>board[0][3]</code>",
        "提示越界，让他重新输入"
      ],
      "a": 2,
      "why": "合法行号是 0 到 14，15 越界，必须拒绝。"
    },
    {
      "q": "想打印棋盘上所有格子，最合适的是？",
      "opts": [
        "用两层循环，外层行、内层列",
        "写 225 行 cout",
        "只打印有棋子的格子"
      ],
      "a": 0,
      "why": "两层循环正好走遍 15 × 15 个格子，也方便统一格式化。"
    },
    {
      "q": "清空棋盘时，为什么必须先做这一步？",
      "opts": [
        "因为 C/C++禁止空数组",
        "因为数组里可能残留旧数据",
        "因为棋盘默认全是黑棋"
      ],
      "a": 1,
      "why": "数组不会自动清零，且棋盘可能要反复使用，必须先清空。"
    },
    {
      "q": "把棋盘上的 1 全部打印成 X、2 打印成 O，应该用什么？",
      "opts": [
        "把数组改成字符数组",
        "把 1 和 2 相加",
        "用 if / else if 判断格子的值"
      ],
      "a": 2,
      "why": "数字表示状态，打印时再翻译成 X / O 就好。"
    },
    {
      "q": "棋盘数组应该定义成什么类型？",
      "opts": [
        "<code>int board[15][15];</code>",
        "<code>int board[15];</code>",
        "<code>char board;</code>"
      ],
      "a": 0,
      "why": "15 行 15 列，每格存整数，正好是二维 int 数组。"
    }
  ],
  "fill": [
    {
      "ask": "定义一个 15 × 15 的棋盘数组",
      "code": "int board[10][____];",
      "answers": [
        "15"
      ],
      "hint": "每行 15 列"
    },
    {
      "ask": "把中间那格放成黑棋",
      "code": "board[7][7] = ____;",
      "answers": [
        "1"
      ],
      "hint": "黑棋用哪个数表示"
    },
    {
      "ask": "清空棋盘时，循环到第 14 行之后停止",
      "code": "for (r = 0; r < ____; r++)",
      "answers": [
        "15"
      ],
      "hint": "从 0 数到 14，一共多少次"
    },
    {
      "ask": "第 3 行第 5 列的空位",
      "code": "if (board[3][____] == 0) cout << \"empty\";",
      "answers": [
        "5"
      ],
      "hint": "列号是 5"
    },
    {
      "ask": "判断坐标有没有超出棋盘",
      "code": "if (r < 0 || r >= 15 || c < 0 || c >= ____) return 0;",
      "answers": [
        "15"
      ],
      "hint": "列号最大到 14"
    },
    {
      "ask": "把这一格改成白棋",
      "code": "board[r][c] = ____;",
      "answers": [
        "2"
      ],
      "hint": "白棋用 2"
    }
  ],
  "program": {
    "title": "在 15×15 的数组里放两颗棋，再打印出来",
    "note": "点「运行演示」：先在 <code>board[7][7]</code> 写 1，再在 <code>board[7][8]</code> 写 2。看棋盘上的 X 和 O 怎样出现。",
    "scene": "board_basic",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n\nusing namespace std;                // 直接写 cout\n\n#define SIZE 15                     // 棋盘边长：15 行 15 列\n#define EMPTY 0                     // 0 表示空位\n#define BLACK 1                     // 1 表示黑棋\n#define WHITE 2                     // 2 表示白棋\n\nint board[SIZE][SIZE];              // 棋盘数组：每格存 0、1、2\n\nvoid clear_board(void)              // 清空棋盘\n{\n    int r, c;                       // r 存行号，c 存列号\n    for (r = 0; r < SIZE; r++)      // 外层循环：从第 0 行走到第 14 行\n        for (c = 0; c < SIZE; c++)  // 内层循环：从第 0 列走到第 14 列\n            board[r][c] = 0;        // 把这一格写成 0，表示空位\n}\n\nvoid print_board(void)              // 把棋盘打印到屏幕上\n{\n    int r, c;                       // r 存行号，c 存列号\n    for (r = 0; r < SIZE; r++) {    // 一行一行打印\n        for (c = 0; c < SIZE; c++) { // 一列一列打印\n            if (board[r][c] == 1) cout << \" X\";       // 1：打印黑棋 X\n            else if (board[r][c] == 2) cout << \" O\";  // 2：打印白棋 O\n            else cout << \" .\";                        // 0：打印空位 .\n        }\n        cout << endl;               // 这一行打印完了，换行\n    }\n}\n\nint main(void)                      // 主函数：放两颗棋，再打印出来\n{\n    clear_board();                  // 第 1 步：把棋盘清空\n\n    board[7][7] = 1;                // 第 2 步：第 7 行第 7 列放黑棋\n    board[7][8] = 2;                //         第 7 行第 8 列放白棋\n\n    print_board();                  // 第 3 步：把棋盘打印出来\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
