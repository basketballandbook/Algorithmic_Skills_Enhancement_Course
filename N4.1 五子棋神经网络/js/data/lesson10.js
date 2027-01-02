/* 第 10 课 · 把空位变成 16 个数字 — 功能主线版 */
(function () {
  window.LESSON_10 = {
  "id": "L10",
  "no": "第 10 课",
  "title": "把空位变成 16 个数字",
  "desc": "四方向 / 连子 / 活口 / 归一化",
  "animal": "rabbit",
  "teach": {
    "pages": [
      {
        "t": "先给候选点拍一张16格照片",
        "p": [
          "棋盘太乱，老师和学生都看不过来。",
          "想个办法：给每个候选点拍一张16格的小照片——不是真拍照，是把周围棋形写成16个数。",
          "整门课就像办一所小学：老师拍照片、写答案、装练习册；学生小组刷题、考试；最后上场比赛。"
        ],
        "demo": "<svg viewBox=\"0 0 320 112\">\n            <rect x=\"22\" y=\"18\" width=\"112\" height=\"62\" rx=\"12\" fill=\"#f1d79d\" stroke=\"#d8ad62\" stroke-width=\"2\"/>\n            <circle cx=\"78\" cy=\"49\" r=\"22\" fill=\"none\" stroke=\"#e8615a\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\"/>\n            <text x=\"78\" y=\"96\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#78907c\">一个空位</text>\n            <text x=\"158\" y=\"58\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"900\" fill=\"#b37f00\">→</text>\n            <rect x=\"190\" y=\"18\" width=\"108\" height=\"62\" rx=\"12\" fill=\"#eaf8e3\" stroke=\"#a8d894\" stroke-width=\"2\"/>\n            <text x=\"244\" y=\"44\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#2f7d1f\">16 个 0~1</text>\n            <text x=\"244\" y=\"65\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#2f7d1f\">的数字</text>\n          </svg>",
        "note": "拍照 → 写答案 → 装练习册 → 刷题 → 考试 → 上场。",
        "tip": "照片 = 16个特征；背面的答案 = 标签；学生 = 网络。",
        "board": "main"
      },
      {
        "t": "四个方向，每个方向四个观察点",
        "p": [
          "拍照时，镜头对准四个方向：横、竖、两条斜线。",
          "每个方向看四件事：我方连了几颗、两头几个空、对方连了几颗、几个空。",
          "4 × 4 = 16格，每格填一个 0~1 的数。"
        ],
        "demo": "<svg viewBox=\"0 0 320 116\">\n            <g font-weight=\"900\" font-size=\"11\" fill=\"#5d7361\">\n              <rect x=\"16\" y=\"16\" width=\"132\" height=\"82\" rx=\"10\" fill=\"#eef6e9\" stroke=\"#cfe3c6\" stroke-width=\"2\"/>\n              <text x=\"82\" y=\"40\" text-anchor=\"middle\">方向 1：横 —</text>\n              <text x=\"82\" y=\"61\" text-anchor=\"middle\">方向 2：竖 |</text>\n              <text x=\"82\" y=\"82\" text-anchor=\"middle\">方向 3：撇 ╲</text>\n            </g>\n            <g font-weight=\"900\" font-size=\"11\" fill=\"#8a6a00\">\n              <rect x=\"164\" y=\"16\" width=\"140\" height=\"82\" rx=\"10\" fill=\"#fff8dc\" stroke=\"#f0c93c\" stroke-width=\"2\"/>\n              <text x=\"234\" y=\"40\" text-anchor=\"middle\">方向 4：捺 ╱</text>\n              <text x=\"234\" y=\"61\" text-anchor=\"middle\">× (我的连子, 活口)</text>\n              <text x=\"234\" y=\"82\" text-anchor=\"middle\">× (对手的连子, 活口)</text>\n            </g>\n          </svg>",
        "note": "四个方向 × 四个观察点 = 16个输入。",
        "tip": "拍照前先问：这是“我方”还是“对方”？",
        "board": "main"
      },
      {
        "t": "先假装下一颗，再拍",
        "p": [
          "要拍的是“如果我下在这里，棋盘会变成什么样”。",
          "先临时放一颗自己的棋，数完再拿走；再换成对手，数一遍。",
          "像试穿衣服：穿上看看，再脱下来，不能真的把棋盘改乱。"
        ],
        "note": "数完一定要把棋盘恢复原样。",
        "tip": "先假设落子，再数棋形。",
        "board": "main"
      },
      {
        "t": "把数字压到同一把尺子",
        "p": [
          "原始数是整数：连子最多 5 颗，活口最多 2 个。",
          "为了统一到 0~1，连子除以 5，活口除以 2；例如 4 颗=0.8，1 个活口=0.5。",
          "不除也能算，但 5 和 2 大小不一，网络容易被大数带跑，训练更不稳。",
          "除以固定常数不丢信息，乘回去就是原数；这一步叫归一化。",
          "标签是答案 1/0，不参与除法。"
        ],
        "demo": "<svg viewBox=\"0 0 320 100\">\n            <rect x=\"28\" y=\"24\" width=\"120\" height=\"52\" rx=\"12\" fill=\"#eef6e9\" stroke=\"#cfe3c6\" stroke-width=\"2\"/>\n            <text x=\"88\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#3f6b4a\">连了 3 颗</text>\n            <text x=\"88\" y=\"63\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#3f6b4a\">3 / 5 = 0.6</text>\n            <rect x=\"174\" y=\"24\" width=\"120\" height=\"52\" rx=\"12\" fill=\"#fff8dc\" stroke=\"#f0c93c\" stroke-width=\"2\"/>\n            <text x=\"234\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#8a6a00\">2 个活口</text>\n            <text x=\"234\" y=\"63\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#8a6a00\">2 / 2 = 1.0</text>\n          </svg>",
        "note": "把不同大小的数压到 0~1，叫归一化；乘回去就是原数。",
        "tip": "输入都差不多大，学生才不容易被大数带跑。",
        "board": "main"
      },
      {
        "t": "换个人下，照片就换一面",
        "p": [
          "同样一个棋盘，轮到黑棋和轮到白棋，照片里的“我方/对方”会互换。",
          "所以拍照时必须告诉它：现在轮到谁。",
          "像同一张合影，站在不同人的角度说“左边”，指的并不是同一个人。"
        ],
        "tip": "拍照前先问：现在轮到谁？",
        "note": "同一个棋盘，换个玩家，16个数会变。",
        "board": "main"
      },
      {
        "t": "补充：为什么归一化后训练更稳",
        "p": [
          "原始特征的数很大：连子最多5颗，活口最多2个。网络第一层算 <code>z = b + 权重×输入 + ……</code>；如果有的输入天生大5倍，同样的权重变化会让z大很多。",
          "sigmoid 在两端很平：z很大或很小时，输出接近1或0，斜率很小。误差往回传时要乘斜率，斜率小，梯度小，前面的权重学得慢。",
          "归一化后，16个输入都在0~1，权重只要在差不多的范围里，z就不会因为某个特征特别大而更容易冲进两端；各个特征对z的影响也更公平。",
          "这只是“把不同量纲拉到同一把尺子上”，并没有改变谁大谁小：0.8×5=4颗，1.0×2=2个活口，信息没丢。标签0/1是答案，不参与除法。",
          "当然，归一化不是万能药：学习率太大、标签错、数据太少，训练仍可能不好。它解决的是输入尺子不统一的问题。"
        ],
        "note": "归一化 = 换一把统一的尺子；让16个输入的尺度接近，训练不容易被大数带偏。",
        "tip": "为什么要除5和2？因为连子上限是5，活口上限是2；只除对特征，标签不除。"
      },
      {
        "t": "16个数就是题面",
        "p": [
          "学生小组不看整盘棋，只看这张16格照片。",
          "照片漏掉的信息，它再聪明也学不到。",
          "后面的网络、训练、对弈，全都围着这张照片转。"
        ],
        "tip": "先把照片拍对，再谈学生聪不聪明。",
        "note": "网络能看到什么，由这16个数决定。",
        "board": "main"
      }
    ]
  },
  "walk": {
    "lead": "这段程序摆出一个三连局面，再算候选点 (7,8) 的 16 个特征。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"features.h\"               // 使用 make_features 和 FEATURE_N\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：把 (7,8) 这个空位变成 16 个特征\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘数组\n    double x[FEATURE_N];            // 用来装 16 个特征，类型是小数\n    int i;                          // 循环变量\n\n    clear_board(board);             // 先把棋盘清空\n    drop_stone(board, 7, 5, BLACK); // 第 7 行第 5 列放黑棋\n    drop_stone(board, 7, 6, BLACK); // 第 7 行第 6 列放黑棋\n    drop_stone(board, 7, 7, BLACK); // 第 7 行第 7 列放黑棋\n    drop_stone(board, 6, 6, WHITE); // 第 6 行第 6 列放白棋\n    drop_stone(board, 8, 6, WHITE); // 第 8 行第 6 列放白棋\n\n    /* 把 (7,8) 这个空位，从黑棋的角度变成 16 个数 */\n    make_features(board, 7, 8, BLACK, x); // 结果全部写进数组 x\n\n    cout << fixed << setprecision(1); // 后面的小数都保留 1 位\n    for (i = 0; i < FEATURE_N; i++)  // 循环 16 次\n        cout << x[i] << \" \";         // 每个特征打印一位小数\n    cout << endl;                    // 16 个数打印完，换行\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序摆出一个三连局面，再算候选点 (7,8) 的 16 个特征。"
      },
      {
        "t": "摆局面，准备输出数组",
        "code": "    double x[FEATURE_N];            // 用来装 16 个特征，类型是小数\n    int i;                          // 循环变量",
        "note": "先摆棋盘，再准备一个长度为 16 的数组 <code>x</code>。",
        "tip": "<code>double</code> 是带小数的数，特征会有 0.6、1.0 这样的小数。"
      },
      {
        "t": "翻译这一个空位",
        "code": "    make_features(board, 7, 8, BLACK, x); // 结果全部写进数组 x",
        "note": "<code>make_features</code> 临时下子、数四个方向，再把棋盘恢复。"
      },
      {
        "t": "打印 16 个特征",
        "code": "    cout << fixed << setprecision(1); // 后面的小数都保留 1 位\n    for (i = 0; i < FEATURE_N; i++)  // 循环 16 次\n        cout << x[i] << \" \";         // 每个特征打印一位小数",
        "note": "最后把 16 个数打印成一行。",
        "tip": "如果打印全 0，检查候选点是不是已经有棋子。"
      }
    ]
  },
  "tf": [
    {
      "q": "一个候选点会变成 16 个输入特征。",
      "a": true,
      "why": "4 个方向，每个方向 4 个数，一共 16 个。"
    },
    {
      "q": "特征里只需要看自己的棋，完全不用管对手。",
      "a": false,
      "why": "对手的连子和活口同样重要，堵棋就靠它。"
    },
    {
      "q": "归一化就是把连子数除以 5、活口数除以 2，让数落在 0~1 附近。",
      "a": true,
      "why": "这样输入大小比较整齐，训练更稳定。"
    },
    {
      "q": "计算特征时，临时放在候选点的棋子，算完可以不用拿掉。",
      "a": false,
      "why": "不拿掉就会污染棋盘，后面所有计算都会错。"
    },
    {
      "q": "同一个棋盘、同一个空位，黑棋和白棋看到的 16 个特征是一样的。",
      "a": false,
      "why": "“我方”和“对方”互换，特征顺序也会变。"
    },
    {
      "q": "如果特征设计得不好，网络可能学不会关键棋型。",
      "a": true,
      "why": "网络只能从输入里找规律，看不到的信息它学不出来。"
    }
  ],
  "mc": [
    {
      "q": "一个空位横着数：假设自己下这里有 3 颗相连，两头都空。对应的两个特征是多少？",
      "opts": [
        "3 和 2",
        "5 和 2",
        "0.6 和 1.0"
      ],
      "a": 2,
      "why": "连子 3/5=0.6，活口 2/2=1.0，都要归一化。"
    },
    {
      "q": "你正在给“白棋的候选点”算特征，但是忘记传玩家，传成了黑棋，会发生什么？",
      "opts": [
        "“我方”和“对方”的数会对调",
        "棋盘会被清空",
        "程序一定编译失败"
      ],
      "a": 0,
      "why": "特征取决于站在谁的角度，玩家传错，双方信息就换了。"
    },
    {
      "q": "为什么输入不用“连了 17 颗”这种大数？",
      "opts": [
        "因为棋盘只有 15 列，连不到那么多",
        "因为归一化到 0~1 更利于训练",
        "因为网络只能输出 0~1"
      ],
      "a": 1,
      "why": "输入归一化后大小相近，梯度更稳。"
    },
    {
      "q": "候选点已经有棋子了，还能算特征吗？",
      "opts": [
        "能，把棋子覆盖掉就行",
        "能，但只能算黑棋",
        "不能，这个点不是空位，不能作为候选点"
      ],
      "a": 2,
      "why": "候选点必须是空位，否则不是合法落点。"
    },
    {
      "q": "下面哪一项**不是**这 16 个特征之一？",
      "opts": [
        "玩家已经下了多少手",
        "对方连子数",
        "我方活口数"
      ],
      "a": 0,
      "why": "特征只看候选点四个方向，不看总手数。"
    },
    {
      "q": "特征里的“活口”到底是什么意思？",
      "opts": [
        "这一方向一共有几颗棋",
        "这一头紧挨着的下一格是空的",
        "棋盘还剩多少空位"
      ],
      "a": 1,
      "why": "活口是某一端还能继续延长的那一个空位。"
    }
  ],
  "fill": [
    {
      "ask": "连子最多数到 5 颗，做归一化",
      "code": "x[d * 4 + 0] = mine / ____.0;",
      "answers": [
        "5"
      ],
      "hint": "最多 5 颗"
    },
    {
      "ask": "活口最多 2 个，做归一化",
      "code": "x[d * 4 + 1] = myopen / ____.0;",
      "answers": [
        "2"
      ],
      "hint": "两端最多两个活口"
    },
    {
      "ask": "16 个特征放进的数组",
      "code": "#define FEATURE_N ____",
      "answers": [
        "16"
      ],
      "hint": "4 个方向 × 4 个数"
    },
    {
      "ask": "从黑棋角度看 (7,8)",
      "code": "make_features(board, 7, 8, ____, x);",
      "answers": [
        "BLACK",
        "1"
      ],
      "hint": "当前轮到黑棋"
    },
    {
      "ask": "把候选点先当作自己的棋",
      "code": "board[r][c] = ____;",
      "answers": [
        "player"
      ],
      "hint": "假设当前玩家下在这里"
    },
    {
      "ask": "打印 16 个特征",
      "code": "for (i = 0; i < ____; i++)",
      "answers": [
        "FEATURE_N",
        "16"
      ],
      "hint": "特征数量常量"
    }
  ],
  "program": {
    "title": "把 (7,8) 这个空位翻译成 16 个数字",
    "note": "右侧可以点任意空位，看它四个方向的连子、活口和完整的 16 个数字。",
    "scene": "features",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"features.h\"               // 使用 make_features 和 FEATURE_N\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：把 (7,8) 这个空位变成 16 个特征\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘数组\n    double x[FEATURE_N];            // 用来装 16 个特征，类型是小数\n    int i;                          // 循环变量\n\n    clear_board(board);             // 先把棋盘清空\n    drop_stone(board, 7, 5, BLACK); // 第 7 行第 5 列放黑棋\n    drop_stone(board, 7, 6, BLACK); // 第 7 行第 6 列放黑棋\n    drop_stone(board, 7, 7, BLACK); // 第 7 行第 7 列放黑棋\n    drop_stone(board, 6, 6, WHITE); // 第 6 行第 6 列放白棋\n    drop_stone(board, 8, 6, WHITE); // 第 8 行第 6 列放白棋\n\n    /* 把 (7,8) 这个空位，从黑棋的角度变成 16 个数 */\n    make_features(board, 7, 8, BLACK, x); // 结果全部写进数组 x\n\n    cout << fixed << setprecision(1); // 后面的小数都保留 1 位\n    for (i = 0; i < FEATURE_N; i++)  // 循环 16 次\n        cout << x[i] << \" \";         // 每个特征打印一位小数\n    cout << endl;                    // 16 个数打印完，换行\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
