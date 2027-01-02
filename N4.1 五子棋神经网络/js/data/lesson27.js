/* 第 27 课 · 神经网络棋手：给每个候选点打分 — 功能主线版 */
(function () {
  window.LESSON_27 = {
  "id": "L27",
  "no": "第 27 课",
  "title": "神经网络棋手：给每个候选点打分",
  "desc": "候选点 / 16 特征 / 最高分 / 选点",
  "animal": "alpaca",
  "teach": {
    "pages": [
      {
        "t": "学生小组上场当裁判",
        "p": [
          "训练好的小组只做一件事：看一张16格照片，给0~1分。",
          "分数高=像老师会选的棋。",
          "不是胜率，只是“像不像”。"
        ],
        "note": "网络 = 给一张照片打分的裁判。",
        "tip": "网络不直接决定下哪，它只负责给分。",
        "board": "main"
      },
      {
        "t": "棋手四步",
        "p": [
          "找候选点→拍照→小组打分→选最高。",
          "网络只看照片，比较分数是棋手主程序做的。",
          "像裁判打分，教练最后选人。"
        ],
        "note": "候选点 → 16个数 → 小组打分 → 选最高。",
        "tip": "不是每个点训练一个网络，是一个小组反复看照片。",
        "board": "main"
      },
      {
        "t": "不是225个点都拍",
        "p": [
          "旧版只拍棋子附近2格的空位。",
          "空棋盘就下中心。",
          "训练时只见过这些照片。"
        ],
        "note": "旧版候选点：棋子附近2格以内的空位。",
        "tip": "远处空位连照片都不拍。",
        "board": "main"
      },
      {
        "t": "同一小组反复看照片",
        "p": [
          "217个权重不变，变的只是照片。",
          "40个候选点=看40张照片。",
          "不是训练40个小组。"
        ],
        "note": "一个小组，给每个候选点打分。",
        "tip": "小组不变，题面在变。",
        "board": "main"
      },
      {
        "t": "同分怎么办",
        "p": [
          "(7,4)和(7,8)照片一样，分数一样。",
          "程序按遍历顺序选先遇到的。",
          "不是偏心，是照片分不出。"
        ],
        "note": "照片一样，分数就一样。",
        "tip": "网络看不到坐标，只能看到16个数。",
        "board": "main2"
      },
      {
        "t": "这一课的完整程序",
        "p": [
          "读书包→找候选→拍照→打分→选最高。",
          "像一场小型选拔。",
          "下一步，把选拔放进完整对局。"
        ],
        "note": "读权重 → 算特征 → 打分 → 选最高。",
        "tip": "选点只是上半场，还要能下完整盘。",
        "board": "main"
      }
    ]
  },
  "walk": {
    "lead": "这段程序只做“选点”：找候选点、算特征、打分、留最高。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"gomoku.h\"                 // 使用棋盘、候选点、落子函数\n#include \"features.h\"               // 使用 make_features\n#include \"nn.h\"                     // 使用 Net 和 net_forward\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：看神经网络怎样给候选点打分\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int r, c, br = 7, bc = 7, count = 0; // 遍历坐标、最好点、候选点数量\n    Net net;                        // 训练好的网络\n    double x[FEATURE_N], hidden[NN_HID]; // 16 个特征、12 个隐藏输出\n    double out, best = -1.0;        // 当前分数、最高分数\n\n    clear_board(board);             // 先把棋盘清空\n    drop_stone(board, 7, 5, BLACK); // X 放在 (7,5)\n    drop_stone(board, 7, 6, BLACK); // X 放在 (7,6)\n    drop_stone(board, 7, 7, BLACK); // X 放在 (7,7)\n    drop_stone(board, 6, 6, WHITE); // O 放在 (6,6)\n    drop_stone(board, 8, 6, WHITE); // O 放在 (8,6)\n\n    if (!net_load(&net, \"data/weights.txt\")) { // 读取训练好的权重\n        cout << \"cannot load data/weights.txt, run train first\" << endl; // 读不到就提示\n        return 1;                   // 程序出错退出\n    }\n\n    for (r = 0; r < SIZE; r++) {    // 遍历每一行\n        for (c = 0; c < SIZE; c++) { // 遍历每一列\n            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过\n            if (!near_stone(board, r, c)) continue; // 不是候选点就跳过\n            count++;                // 候选点数量加 1\n            make_features(board, r, c, BLACK, x); // 算这个候选点的 16 个特征\n            out = net_forward(&net, x, hidden); // 网络给这一步打分\n            if (out > best) {       // 如果分数比目前最高还高\n                best = out;         // 记下最高分\n                br = r;             // 记下最好的行号\n                bc = c;             // 记下最好的列号\n            }\n        }\n    }\n\n    if (count == 0) {               // 棋盘为空时没有候选点\n        br = 7;                     // 按约定下天元\n        bc = 7;                     // 天元的列号\n        best = 0.5;                 // 没有评分时给一个中间分\n    }\n\n    cout << fixed << setprecision(3); // 输出保留 3 位小数\n    cout << \"candidate points = \" << count << endl; // 打印候选点数量\n    cout << \"network picks (\" << br << \",\" << bc << \")\" // 打印网络选的坐标\n         << \", score = \" << best << endl; // 打印这一手的评分\n    return 0;                       // 程序正常结束\n}\n",
        "note": "这段程序只做选点：找候选、算特征、打分、留最高。"
      },
      {
        "t": "找候选点",
        "code": "    for (r = 0; r < SIZE; r++) {    // 遍历每一行\n        for (c = 0; c < SIZE; c++) { // 遍历每一列\n            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过\n            if (!near_stone(board, r, c)) continue; // 不是候选点就跳过",
        "note": "找候选点：空位，并且在棋子附近。"
      },
      {
        "t": "算特征并打分",
        "code": "            count++;                // 候选点数量加 1\n            make_features(board, r, c, BLACK, x); // 算这个候选点的 16 个特征\n            out = net_forward(&net, x, hidden); // 网络给这一步打分",
        "note": "同一个网络，不同的输入 <code>x</code>，得到不同分数。"
      },
      {
        "t": "只留最高分",
        "code": "            if (out > best) {       // 如果分数比目前最高还高\n                best = out;         // 记下最高分\n                br = r;             // 记下最好的行号\n                bc = c;             // 记下最好的列号\n            }",
        "note": "分数更高就替换，循环结束就得到最高分的点。",
        "tip": "同分时不会替换，所以会保留先遇到的点。"
      }
    ]
  },
  "tf": [
    {
      "q": "这个网络输出的 0.999 是“赢棋概率 99.9%”。",
      "a": false,
      "why": "它只是“像规则算法会选的好棋”的分数，不是胜率。"
    },
    {
      "q": "选点时，每个候选点都用同一个网络的同一套权重打分。",
      "a": true,
      "why": "权重不变，变的是每个候选点的 16 个特征。"
    },
    {
      "q": "当前程序会把 225 个空位全部交给网络打分。",
      "a": false,
      "why": "只算离已有棋子 2 格以内的候选点。"
    },
    {
      "q": "棋盘为空时，没有候选点，程序就下天元 (7,7)。",
      "a": true,
      "why": "空棋盘按约定下天元。"
    },
    {
      "q": "两个候选点的 16 个特征完全一样，网络会给它们相同的分数。",
      "a": true,
      "why": "网络只看到特征，看不到坐标。"
    },
    {
      "q": "比较哪个候选点分数最高，是网络内部自动完成的。",
      "a": false,
      "why": "网络只给单点打分，取最高是主程序循环做的。"
    }
  ],
  "mc": [
    {
      "q": "网络给一个候选点的输出 0.999，最准确的意思是？",
      "opts": [
        "这一步赢棋概率 99.9%",
        "这一步很像规则算法会选的好棋",
        "棋盘有 870 个空位"
      ],
      "a": 1,
      "why": "网络学的是模仿规则算法的选点标签，不是胜率。"
    },
    {
      "q": "神经网络棋手怎么决定下在哪？",
      "opts": [
        "随便找一个空位",
        "只下在天元",
        "每个候选点算分，选最高的"
      ],
      "a": 2,
      "why": "主程序对候选点逐个打分，再比较最高分。"
    },
    {
      "q": "当前程序会计算哪些候选点？",
      "opts": [
        "已有棋子附近 2 格以内的空位",
        "全部 225 个交点",
        "只有四个角"
      ],
      "a": 0,
      "why": "候选点由 near_stone 判断，和训练数据保持一致。"
    },
    {
      "q": "为什么同一个网络能反复给很多候选点打分？",
      "opts": [
        "每算一个点就重新训练",
        "权重固定，输入特征变化",
        "每个点都需要一个网络"
      ],
      "a": 1,
      "why": "网络权重不变，重复做前向计算。"
    },
    {
      "q": "两个候选点的 16 个特征完全一样时，网络会？",
      "opts": [
        "直接报错",
        "自动根据坐标区分它们",
        "给它们相同的分数"
      ],
      "a": 2,
      "why": "网络输入里没有坐标，只知道 16 个特征。"
    },
    {
      "q": "棋盘为空时，程序会下在哪里？",
      "opts": [
        "天元 (7,7)",
        "左上角 (0,0)",
        "不能下，直接退出"
      ],
      "a": 0,
      "why": "没有候选点时按约定下天元。"
    }
  ],
  "fill": [
    {
      "ask": "跳过已经有棋的格子",
      "code": "if (board[r][c] != ____) continue;",
      "answers": [
        "EMPTY"
      ],
      "hint": "空位常量"
    },
    {
      "ask": "不是候选点就跳过",
      "code": "if (!____(board, r, c)) continue;",
      "answers": [
        "near_stone"
      ],
      "hint": "候选点判断函数"
    },
    {
      "ask": "把 16 个特征放进 x",
      "code": "make_features(board, r, c, BLACK, ____);",
      "answers": [
        "x"
      ],
      "hint": "特征数组"
    },
    {
      "ask": "让网络给这一步打分",
      "code": "out = ____(&net, x, hidden);",
      "answers": [
        "net_forward"
      ],
      "hint": "前向计算函数"
    },
    {
      "ask": "比目前最高分还高",
      "code": "if (out > ____) {",
      "answers": [
        "best"
      ],
      "hint": "目前最高分变量"
    },
    {
      "ask": "记下新的最高分",
      "code": "best = ____;",
      "answers": [
        "out"
      ],
      "hint": "当前分数变量"
    }
  ],
  "program": {
    "title": "网络选点：40 个候选点里选最高分",
    "note": "左边程序打印候选点数量、选中的坐标和分数；右边显示训练好的网络给每个候选点的分数。",
    "scene": "net_scores",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"gomoku.h\"                 // 使用棋盘、候选点、落子函数\n#include \"features.h\"               // 使用 make_features\n#include \"nn.h\"                     // 使用 Net 和 net_forward\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：看神经网络怎样给候选点打分\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int r, c, br = 7, bc = 7, count = 0; // 遍历坐标、最好点、候选点数量\n    Net net;                        // 训练好的网络\n    double x[FEATURE_N], hidden[NN_HID]; // 16 个特征、12 个隐藏输出\n    double out, best = -1.0;        // 当前分数、最高分数\n\n    clear_board(board);             // 先把棋盘清空\n    drop_stone(board, 7, 5, BLACK); // X 放在 (7,5)\n    drop_stone(board, 7, 6, BLACK); // X 放在 (7,6)\n    drop_stone(board, 7, 7, BLACK); // X 放在 (7,7)\n    drop_stone(board, 6, 6, WHITE); // O 放在 (6,6)\n    drop_stone(board, 8, 6, WHITE); // O 放在 (8,6)\n\n    if (!net_load(&net, \"data/weights.txt\")) { // 读取训练好的权重\n        cout << \"cannot load data/weights.txt, run train first\" << endl; // 读不到就提示\n        return 1;                   // 程序出错退出\n    }\n\n    for (r = 0; r < SIZE; r++) {    // 遍历每一行\n        for (c = 0; c < SIZE; c++) { // 遍历每一列\n            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过\n            if (!near_stone(board, r, c)) continue; // 不是候选点就跳过\n            count++;                // 候选点数量加 1\n            make_features(board, r, c, BLACK, x); // 算这个候选点的 16 个特征\n            out = net_forward(&net, x, hidden); // 网络给这一步打分\n            if (out > best) {       // 如果分数比目前最高还高\n                best = out;         // 记下最高分\n                br = r;             // 记下最好的行号\n                bc = c;             // 记下最好的列号\n            }\n        }\n    }\n\n    if (count == 0) {               // 棋盘为空时没有候选点\n        br = 7;                     // 按约定下天元\n        bc = 7;                     // 天元的列号\n        best = 0.5;                 // 没有评分时给一个中间分\n    }\n\n    cout << fixed << setprecision(3); // 输出保留 3 位小数\n    cout << \"candidate points = \" << count << endl; // 打印候选点数量\n    cout << \"network picks (\" << br << \",\" << bc << \")\" // 打印网络选的坐标\n         << \", score = \" << best << endl; // 打印这一手的评分\n    return 0;                       // 程序正常结束\n}\n"
  }
};
})();
