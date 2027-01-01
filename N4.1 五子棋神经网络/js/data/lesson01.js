/* 第 1 课 · C 基础：数组、循环、函数 — 功能主线版 */
(function () {
  window.LESSON_01 = {
  "id": "L01",
  "no": "第 1 课",
  "title": "C 基础：数组、循环、函数",
  "desc": "数组 / for / 函数 / 嵌套循环",
  "animal": "bee",
  "teach": {
    "pages": [
      {
        "t": "棋盘先要用数组装",
        "p": [
          "棋盘上有很多点，程序用一个数组把它们装起来。",
          "<code>int a[5];</code> 就是 5 个整数盒子，编号是 0~4。",
          "后面的棋盘 <code>board[15][15]</code> 也是数组，只是多了“行”和“列”。"
        ],
        "demo": "<svg viewBox=\"0 0 320 100\">\n            <g fill=\"#fffdf6\" stroke=\"#cfe3c6\" stroke-width=\"2\">\n              <rect x=\"34\" y=\"28\" width=\"46\" height=\"40\" rx=\"8\"/><rect x=\"88\" y=\"28\" width=\"46\" height=\"40\" rx=\"8\"/><rect x=\"142\" y=\"28\" width=\"46\" height=\"40\" rx=\"8\"/><rect x=\"196\" y=\"28\" width=\"46\" height=\"40\" rx=\"8\"/><rect x=\"250\" y=\"28\" width=\"46\" height=\"40\" rx=\"8\"/>\n            </g>\n            <g font-size=\"10\" font-weight=\"900\" fill=\"#78907c\" text-anchor=\"middle\">\n              <text x=\"57\" y=\"18\">a[0]</text><text x=\"111\" y=\"18\">a[1]</text><text x=\"165\" y=\"18\">a[2]</text><text x=\"219\" y=\"18\">a[3]</text><text x=\"273\" y=\"18\">a[4]</text>\n            </g>\n            <text x=\"57\" y=\"54\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#3f6b4a\">3</text>\n            <text x=\"111\" y=\"54\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#3f6b4a\">8</text>\n            <text x=\"165\" y=\"54\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#3f6b4a\">2</text>\n            <text x=\"219\" y=\"54\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#3f6b4a\">9</text>\n            <text x=\"273\" y=\"54\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#3f6b4a\">5</text>\n            <text x=\"160\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#78907c\">5 个盒子，编号 0 到 4</text>\n          </svg>",
        "note": "数组：很多个盒子，用编号找。",
        "tip": "看到 <code>int a[5]</code>，先记住它有 5 个元素。",
        "board": "empty"
      },
      {
        "t": "二维数组就是有行有列",
        "p": [
          "<code>int a[4][4];</code> 是 4 行 4 列的表格。",
          "<code>a[r][c]</code> 先找行，再找列。",
          "棋盘 <code>board[15][15]</code> 就是这么存的。"
        ],
        "demo": "<svg viewBox=\"0 0 320 150\">\n            <g stroke=\"#e2eedb\" stroke-width=\"2\" fill=\"#fffdf6\"><rect x=\"64\" y=\"12\" width=\"46\" height=\"24\" rx=\"5\"/><rect x=\"114\" y=\"12\" width=\"46\" height=\"24\" rx=\"5\"/><rect x=\"164\" y=\"12\" width=\"46\" height=\"24\" rx=\"5\"/><rect x=\"214\" y=\"12\" width=\"46\" height=\"24\" rx=\"5\"/><rect x=\"64\" y=\"42\" width=\"46\" height=\"24\" rx=\"5\"/><rect x=\"114\" y=\"42\" width=\"46\" height=\"24\" rx=\"5\"/><rect x=\"164\" y=\"42\" width=\"46\" height=\"24\" rx=\"5\"/><rect x=\"214\" y=\"42\" width=\"46\" height=\"24\" rx=\"5\"/><rect x=\"64\" y=\"72\" width=\"46\" height=\"24\" rx=\"5\"/><rect x=\"114\" y=\"72\" width=\"46\" height=\"24\" rx=\"5\"/><rect x=\"164\" y=\"72\" width=\"46\" height=\"24\" rx=\"5\"/><rect x=\"214\" y=\"72\" width=\"46\" height=\"24\" rx=\"5\"/><rect x=\"64\" y=\"102\" width=\"46\" height=\"24\" rx=\"5\"/><rect x=\"114\" y=\"102\" width=\"46\" height=\"24\" rx=\"5\"/><rect x=\"164\" y=\"102\" width=\"46\" height=\"24\" rx=\"5\"/><rect x=\"214\" y=\"102\" width=\"46\" height=\"24\" rx=\"5\"/></g>\n            <rect x=\"114\" y=\"42\" width=\"46\" height=\"24\" rx=\"5\" fill=\"#fff3c4\" stroke=\"#e0a800\" stroke-width=\"2\"/>\n            <text x=\"137\" y=\"58\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#b37f00\">a[1][1]</text>\n            <g font-size=\"10\" font-weight=\"800\" fill=\"#78907c\" text-anchor=\"end\">\n              <text x=\"58\" y=\"28\">行 0</text><text x=\"58\" y=\"58\">行 1</text><text x=\"58\" y=\"88\">行 2</text><text x=\"58\" y=\"118\">行 3</text>\n            </g>\n            <text x=\"160\" y=\"143\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#78907c\">4 行 × 4 列，行号列号都从 0 开始</text>\n          </svg>",
        "note": "行在前，列在后。",
        "tip": "棋盘不是图片，是 15×15 个数字。",
        "board": "empty"
      },
      {
        "t": "循环：让程序重复做",
        "p": [
          "<code>for</code> 让程序重复做一件事。",
          "<code>i</code> 从 0 开始，每次加 1，直到条件不满足。",
          "两层循环：外层走行，内层走列。"
        ],
        "demo": "<svg viewBox=\"0 0 320 100\">\n            <rect x=\"18\" y=\"18\" width=\"284\" height=\"64\" rx=\"12\" fill=\"#f4faf0\" stroke=\"#cfe3c6\" stroke-width=\"2\"/>\n            <text x=\"38\" y=\"45\" font-size=\"12\" font-family=\"Consolas,monospace\" font-weight=\"800\" fill=\"#2f5d24\">for (i = 0; i &lt; 5; i++)</text>\n            <text x=\"38\" y=\"67\" font-size=\"11\" font-weight=\"800\" fill=\"#78907c\">起点 i=0　　终点 i&lt;5　　每次 i++</text>\n          </svg>",
        "note": "起点、终点、每次怎么变；i 从 0 走到 4，循环体执行 5 次。",
        "tip": "数循环次数，先看起点和终点。"
      },
      {
        "t": "两层循环走遍棋盘",
        "p": [
          "每换一行，内层循环都要从第 0 列重新开始。",
          "4 行 × 每行 4 列 = 循环体执行 16 次。",
          "棋盘清空、打印、统计，都靠这两层循环。"
        ],
        "demo": "<svg viewBox=\"0 0 320 104\">\n            <rect x=\"22\" y=\"14\" width=\"276\" height=\"76\" rx=\"12\" fill=\"#fffdf6\" stroke=\"#e2eedb\" stroke-width=\"2\"/>\n            <text x=\"40\" y=\"40\" font-size=\"12\" font-family=\"Consolas,monospace\" font-weight=\"800\" fill=\"#3f6b4a\">for (r = 0; r &lt; 4; r++)</text>\n            <text x=\"66\" y=\"62\" font-size=\"12\" font-family=\"Consolas,monospace\" font-weight=\"800\" fill=\"#3f6b4a\">for (c = 0; c &lt; 4; c++)</text>\n            <text x=\"92\" y=\"82\" font-size=\"11\" font-family=\"Consolas,monospace\" font-weight=\"800\" fill=\"#b37f00\">a[r][c] = ...</text>\n          </svg>",
        "note": "外层走行，内层走列。",
        "tip": "循环的顺序写反了，棋盘就会填乱。",
        "board": "main"
      },
      {
        "t": "函数：把一段操作打包",
        "p": [
          "函数就是给一段代码取个名字，需要时喊一声。",
          "<code>fill()</code> 填棋盘，<code>print()</code> 打印，<code>row_sum()</code> 求一行之和。",
          "<code>return</code> 把算好的结果送回去。"
        ],
        "note": "函数名加括号，就是执行这段代码。",
        "tip": "主函数只负责按顺序调用。"
      },
      {
        "t": "读代码先找 main",
        "p": [
          "先找 <code>main</code>，程序从它开始执行。",
          "再看它调用了哪些函数，知道每一步在干什么。",
          "最后才去看函数里的循环和判断。"
        ],
        "tip": "注释会告诉你这一行在搬什么数据。",
        "note": "先抓住主线，不要一开始就钻细节。"
      }
    ]
  },
  "walk": {
    "lead": "这段程序先填满 4×4 表格，再打印，最后求一行之和。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 setw，让数字对齐\n\nusing namespace std;                // 直接写 cout、setw\n\n#define N 4                         // 表格边长：4 行 4 列\n\nint a[N][N];                        // 4×4 的二维数组，用来当表格\n\nvoid fill(void)                     // 两层循环：把表格填满\n{\n    int r, c;                       // r 是行号，c 是列号\n    for (r = 0; r < N; r++)         // 外层循环：一行一行走\n        for (c = 0; c < N; c++)     // 内层循环：一列一列走\n            a[r][c] = r * N + c;    // 按“行号×4 + 列号”填数字\n}\n\nint row_sum(int row)                // 求第 row 行的和\n{\n    int c, total = 0;               // c 是列号，total 是这一行的和\n    for (c = 0; c < N; c++)         // 遍历这一行的 4 列\n        total += a[row][c];         // 把每个格子加进 total\n    return total;                   // 把算好的和返回给调用者\n}\n\nvoid print(void)                    // 把表格打印出来\n{\n    int r, c;                       // r 是行号，c 是列号\n    for (r = 0; r < N; r++) {       // 一行一行打印\n        for (c = 0; c < N; c++)     // 一列一列打印\n            cout << setw(3) << a[r][c]; // 每个数字占 3 格，好看齐\n        cout << \"\\n\";              // 一行打完换行\n    }\n}\n\nint main(void)                      // 主函数：程序从这里开始\n{\n    fill();                         // 第 1 步：用循环把表格填满\n    print();                        // 第 2 步：打印表格\n    cout << \"row_sum(2) = \" << row_sum(2) << endl; // 第 3 步：调用函数求第 2 行之和\n    return 0;                       // 程序正常结束\n}",
        "note": "整段程序分三块：<code>fill</code> 填表，<code>print</code> 打印，<code>row_sum</code> 求一行。"
      },
      {
        "t": "填表格的函数",
        "code": "void fill(void)                     // 两层循环：把表格填满\n{\n    int r, c;                       // r 是行号，c 是列号\n    for (r = 0; r < N; r++)         // 外层循环：一行一行走\n        for (c = 0; c < N; c++)     // 内层循环：一列一列走\n            a[r][c] = r * N + c;    // 按“行号×4 + 列号”填数字\n}",
        "note": "<code>fill</code> 用两层循环，把每一格填成“行号 × 4 + 列号”。"
      },
      {
        "t": "求一行之和的函数",
        "code": "int row_sum(int row)                // 求第 row 行的和\n{\n    int c, total = 0;               // c 是列号，total 是这一行的和\n    for (c = 0; c < N; c++)         // 遍历这一行的 4 列\n        total += a[row][c];         // 把每个格子加进 total\n    return total;                   // 把算好的和返回给调用者\n}",
        "note": "<code>row_sum</code> 从第 0 列加到第 3 列，把结果 <code>return</code> 回去。"
      },
      {
        "t": "main 只负责三步",
        "code": "    fill();                         // 第 1 步：用循环把表格填满\n    print();                        // 第 2 步：打印表格\n    cout << \"row_sum(2) = \" << row_sum(2) << endl; // 第 3 步：调用函数求第 2 行之和",
        "note": "<code>main</code> 按顺序调用三步，程序就做完了。"
      }
    ]
  },
  "tf": [
    {
      "q": "<code>int a[5];</code> 的合法下标是 0、1、2、3、4。",
      "a": true,
      "why": "数组下标从 0 开始，5 个元素就是 0~4。"
    },
    {
      "q": "<code>int a[4][4];</code> 可以使用下标 <code>a[4][0]</code>。",
      "a": false,
      "why": "4 行 4 列的行号是 0~3，4 已经越界。"
    },
    {
      "q": "<code>for (i = 0; i &lt; 5; i++)</code> 会让循环体执行 5 次。",
      "a": true,
      "why": "i 依次取 0、1、2、3、4，共 5 次。"
    },
    {
      "q": "两层嵌套循环分别走 4 行和 4 列，循环体一共执行 16 次。",
      "a": true,
      "why": "4 × 4 = 16。"
    },
    {
      "q": "函数只能写在 <code>main</code> 里面。",
      "a": false,
      "why": "函数可以写在 main 外面，课程里都是这样写的。"
    },
    {
      "q": "<code>row_sum(2)</code> 返回的值，还能继续被 <code>cout</code> 打印。",
      "a": true,
      "why": "函数返回值可以当作表达式继续使用。"
    }
  ],
  "mc": [
    {
      "q": "定义 <code>int a[5];</code> 后，下面哪个下标是合法的？",
      "opts": [
        "a[5]",
        "a[4]",
        "a[6]"
      ],
      "a": 1,
      "why": "5 个元素的下标是 0~4。"
    },
    {
      "q": "<code>int a[4][4];</code> 中，第 1 行第 2 列怎么写？",
      "opts": [
        "a[1,2]",
        "a[2][1]",
        "a[1][2]"
      ],
      "a": 2,
      "why": "先写行，再写列。"
    },
    {
      "q": "外层循环 3 次，内层循环 4 次，循环体一共执行多少次？",
      "opts": [
        "12 次",
        "7 次",
        "3 次"
      ],
      "a": 0,
      "why": "3 × 4 = 12。"
    },
    {
      "q": "想让函数把“选中的行号”带回来，最合适的写法是？",
      "opts": [
        "把行号变量放在 main 里，函数看不到",
        "把行号写成函数参数并 return，或者传地址",
        "把行号写成注释"
      ],
      "a": 1,
      "why": "返回值或地址参数都能把结果带回来。"
    },
    {
      "q": "<code>for (i = 0; i &lt; 5; i++)</code> 中，<code>i++</code> 的作用是？",
      "opts": [
        "把 i 清成 0",
        "让循环停下来",
        "每次循环后让 i 加 1"
      ],
      "a": 2,
      "why": "i++ 是每次把 i 加 1。"
    },
    {
      "q": "函数里的 <code>return total;</code> 是在做什么？",
      "opts": [
        "把 total 的值送还给调用者",
        "停止 main",
        "打印 total"
      ],
      "a": 0,
      "why": "return 用来返回结果。"
    }
  ],
  "fill": [
    {
      "ask": "定义一个 4×4 的表格",
      "code": "int a[____][4];",
      "answers": [
        "4"
      ],
      "hint": "4 行 4 列"
    },
    {
      "ask": "外层循环走 4 行",
      "code": "for (r = 0; r < ____; r++)",
      "answers": [
        "N"
      ],
      "hint": "表格边长常量"
    },
    {
      "ask": "把这一格填成行号乘 4 加列号",
      "code": "a[r][c] = r * N + ____;",
      "answers": [
        "c"
      ],
      "hint": "当前列号"
    },
    {
      "ask": "函数返回一个整数",
      "code": "____ row_sum(int row)",
      "answers": [
        "int"
      ],
      "hint": "返回值类型"
    },
    {
      "ask": "把和返回给调用者",
      "code": "return ____;",
      "answers": [
        "total"
      ],
      "hint": "保存和的变量"
    },
    {
      "ask": "打印第 1 行第 2 列",
      "code": "cout << a[1][____];",
      "answers": [
        "2"
      ],
      "hint": "列号是 2"
    }
  ],
  "program": {
    "title": "4×4 表格：用两层循环填满，再用函数求一行之和",
    "note": "点「运行演示」，看 r、c 两个循环变量怎样一格一格走完整张表。",
    "scene": "c_loop",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 setw，让数字对齐\n\nusing namespace std;                // 直接写 cout、setw\n\n#define N 4                         // 表格边长：4 行 4 列\n\nint a[N][N];                        // 4×4 的二维数组，用来当表格\n\nvoid fill(void)                     // 两层循环：把表格填满\n{\n    int r, c;                       // r 是行号，c 是列号\n    for (r = 0; r < N; r++)         // 外层循环：一行一行走\n        for (c = 0; c < N; c++)     // 内层循环：一列一列走\n            a[r][c] = r * N + c;    // 按“行号×4 + 列号”填数字\n}\n\nint row_sum(int row)                // 求第 row 行的和\n{\n    int c, total = 0;               // c 是列号，total 是这一行的和\n    for (c = 0; c < N; c++)         // 遍历这一行的 4 列\n        total += a[row][c];         // 把每个格子加进 total\n    return total;                   // 把算好的和返回给调用者\n}\n\nvoid print(void)                    // 把表格打印出来\n{\n    int r, c;                       // r 是行号，c 是列号\n    for (r = 0; r < N; r++) {       // 一行一行打印\n        for (c = 0; c < N; c++)     // 一列一列打印\n            cout << setw(3) << a[r][c]; // 每个数字占 3 格，好看齐\n        cout << \"\\n\";              // 一行打完换行\n    }\n}\n\nint main(void)                      // 主函数：程序从这里开始\n{\n    fill();                         // 第 1 步：用循环把表格填满\n    print();                        // 第 2 步：打印表格\n    cout << \"row_sum(2) = \" << row_sum(2) << endl; // 第 3 步：调用函数求第 2 行之和\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
