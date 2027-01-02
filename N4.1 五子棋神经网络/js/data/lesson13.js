/* 第 13 课 · 自己制造训练数据 — 功能主线版 */
(function () {
  window.LESSON_13 = {
  "id": "L13",
  "no": "第 13 课",
  "title": "自己制造训练数据",
  "desc": "gen_data / 候选点 / 写数据文件",
  "animal": "penguin",
  "teach": {
    "pages": [
      {
        "t": "老师下棋，顺手拍照片",
        "p": [
          "练习册不是买的，是老师自己下出来的。",
          "老师一边下，一边给候选点拍照、写答案。",
          "下很多盘，就有很多页照片。"
        ],
        "demo": "<svg viewBox=\"0 0 320 104\">\n            <g font-size=\"11\" font-weight=\"900\" fill=\"#5d7361\">\n              <rect x=\"16\" y=\"20\" width=\"86\" height=\"58\" rx=\"11\" fill=\"#eaf6e2\" stroke=\"#bfe0a8\" stroke-width=\"2\"/><text x=\"59\" y=\"43\" text-anchor=\"middle\">下一盘</text><text x=\"59\" y=\"62\" text-anchor=\"middle\">棋</text>\n              <rect x=\"116\" y=\"20\" width=\"86\" height=\"58\" rx=\"11\" fill=\"#fff8dc\" stroke=\"#f0c93c\" stroke-width=\"2\"/><text x=\"159\" y=\"43\" text-anchor=\"middle\">每个候选</text><text x=\"159\" y=\"62\" text-anchor=\"middle\">点算特征</text>\n              <rect x=\"216\" y=\"20\" width=\"86\" height=\"58\" rx=\"11\" fill=\"#ffedeb\" stroke=\"#f5b3ae\" stroke-width=\"2\"/><text x=\"259\" y=\"43\" text-anchor=\"middle\">贴上</text><text x=\"259\" y=\"62\" text-anchor=\"middle\">标签</text>\n            </g>\n          </svg>",
        "note": "自动对局 → 拍照 → 写答案 → 装订。",
        "tip": "数据是造出来的，造数据的老师要稳定。",
        "board": "main"
      },
      {
        "t": "一个局面，最多出三条样本",
        "p": [
          "同一个盘面，先用规则老师 v2 找最高层。",
          "这一层的好棋最多取 2 个，都贴 1；标准局面是 (7,4)、(7,8)。",
          "再从不是好点的候选里挑 1 个贴 0；标准局面是 (6,7)。普通局面才随机挑，第 1~4 层挑下一层最难点。",
          "2 条好 + 1 条差 = 3 条样本；如果这一层只有 1 个好点，就是 1+1=2 条。",
          "每条样本还是 16 个特征 + 1 个标签，同一个棋盘可以写成 2~3 行。"
        ],
        "tip": "差的那条：普通局面随机；第 1~4 层挑下一层最难点。",
        "note": "最多 2 条正样本 + 1 条负样本 = 最多 3 条。",
        "board": "rows3",
        "boardNote": "同一个盘面：(7,4)、(7,8) 都贴 1（橙圈），(6,7) 贴 0（蓝圈）；最多 3 条样本。",
        "demo": "<div style=\"display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;font-weight:900\"><div style=\"background:#fff8dc;border:2px solid #f0c93c;border-radius:10px;padding:8px\">好样本①<br>(7,4) → 标签 1</div><div style=\"background:#fff8dc;border:2px solid #f0c93c;border-radius:10px;padding:8px\">好样本②<br>(7,8) → 标签 1</div><div style=\"background:#eaf4ff;border:2px solid #b8d7f5;border-radius:10px;padding:8px\">差样本<br>(6,7) → 标签 0</div></div>"
      },
      {
        "t": "练习册第一页写目录",
        "p": [
          "文件第一行写“一共多少张题卡”。",
          "后面每行：16 个小数 + 1 个答案。",
          "这些小数就是第 10 课归一化后的特征：连子 ÷5、活口 ÷2，都在 0~1。",
          "最后那个 0/1 才是标签，不是特征，也不除。",
          "像装订前先写总页数。"
        ],
        "demo": "<svg viewBox=\"0 0 320 106\">\n            <rect x=\"18\" y=\"12\" width=\"284\" height=\"82\" rx=\"12\" fill=\"#24302a\"/>\n            <text x=\"32\" y=\"33\" font-size=\"10.5\" font-family=\"Consolas,monospace\" fill=\"#b9e6a0\">6197</text>\n            <text x=\"32\" y=\"49\" font-size=\"10\" font-family=\"Consolas,monospace\" fill=\"#b9e6a0\">0.8 1.0 0.2 1.0 ... 0.2 1.0 1</text>\n            <text x=\"32\" y=\"64\" font-size=\"10\" font-family=\"Consolas,monospace\" fill=\"#b9e6a0\">0.2 0.5 0.2 1.0 ... 0.2 1.0 0</text>\n            <text x=\"32\" y=\"80\" font-size=\"9\" font-weight=\"700\" fill=\"#7fa07f\">第一行是条数，后面一行一条样本</text>\n          </svg>",
        "note": "第一行数量，后面每行17个数。",
        "tip": "读文件先读数量，再按数量读。"
      },
      {
        "t": "用 C++ 的 out << 装订",
        "p": [
          "<code>ofstream</code> 打开文件，<code>out &lt;&lt;</code> 把每张题卡写进去。",
          "每张一行，写完调用 <code>close()</code>。",
          "像把题卡一张张放进文件夹。"
        ],
        "tip": "写完检查一下，是不是一行一张。",
        "note": "写文件用 out <<，不是 printf。"
      },
      {
        "t": "真实练习册有多少页",
        "p": [
          "完整程序生成 6197 张题卡。",
          "标签 1 有 3572 张，标签 0 有 2625 张，大致平衡。",
          "示例只写 3 张，避免覆盖真的练习册。"
        ],
        "note": "真实数据：6197 张题卡，正样本约六成、负样本约四成。",
        "tip": "题卡不是越多越好，先要干净。"
      },
      {
        "t": "补充：为什么一个局面最多写2条好样本、1条差样本",
        "p": [
          "同一个局面的同一层可能有很多好点；如果把所有好点都贴1，正样本会压倒负样本，而且网络只学“这一层全都对”。",
          "当前生成器最多取这一层的2个好点贴1：既告诉网络“这一层有多个可接受的点”，又给负样本留出空间。好点很多时，也最多取2个。",
          "负样本选“下一层最难”的点，而不是随便抽一个：这样网络必须分辨“这一层”和“下一层”的边界；抽一个太臭的负点，学不到细腻的区别。",
          "普通局面（四层都没有）没有明确的层，才随机挑一个候选点当负样本。",
          "所以一个局面最多2~3条样本；这既让数据不会爆炸，也保持正负都有、边界清楚。"
        ],
        "note": "正样本要表示“多个可接受”；负样本要来自“差一点”的那层。",
        "tip": "如果全部好点都算，数据会失衡；如果负点随机太臭，又学不到区分。"
      },
      {
        "t": "固定种子：同一本练习册",
        "p": [
          "随机数种子一样，下出来的棋和题卡就一样。",
          "像用同样的配方，能做出同一锅汤。",
          "想换味道，就换种子。"
        ],
        "note": "固定种子，结果能重复。",
        "tip": "调试和写报告时，这一点很有用。"
      }
    ]
  },
  "walk": {
    "lead": "同一个局面：老师先找最高层，最多取 2 个好点，再补 1 个差点，写成 3 条样本。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <fstream>                  // 使用 ofstream，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision，需要这个头文件\n#include \"gomoku.h\"                 // 使用棋盘、落子、规则老师函数\n#include \"features.h\"               // 使用 make_features 和 FEATURE_N\n\nusing namespace std;                // 直接写 cout、ofstream、setprecision\n\nint main(void)                      // 主函数：一个盘面写 2~3 条样本\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    double x[FEATURE_N];            // 暂存 16 个特征\n    int top_r[225], top_c[225], tier, n_top; // 最高层、最高层的点\n    int pos_r[2], pos_c[2], n_pos, i, j; // 这一层最多取 2 个好点\n    int nr, nc, nt, has_neg;        // 下一层最难点、有没有负样本\n\n    clear_board(board);             // 先把棋盘清空\n    drop_stone(board, 7, 5, BLACK); // X 放在 (7,5)\n    drop_stone(board, 7, 6, BLACK); // X 放在 (7,6)\n    drop_stone(board, 7, 7, BLACK); // X 放在 (7,7)\n    drop_stone(board, 6, 6, WHITE); // O 放在 (6,6)\n    drop_stone(board, 8, 6, WHITE); // O 放在 (8,6)\n\n    /* 第一步：找这一盘的最高层，再取这一层最多 2 个好点 */\n    n_top = heuristic_top_tier_moves(board, BLACK, top_r, top_c, &tier);\n    if (n_top < 1) {                // 没有候选点\n        cout << \"no candidate\" << endl;\n        return 1;\n    }\n    n_pos = heuristic_tier_top_moves(board, BLACK, tier, pos_r, pos_c, 2);\n    /* 第二步：从下一层找 1 个最难点当负样本 */\n    has_neg = heuristic_best_below_tier(board, BLACK, tier, &nr, &nc, &nt);\n\n    ofstream out(\"data/three_rows.txt\"); // 打开文件\n    if (!out) {                     // 打不开就报错\n        cout << \"file open error\" << endl;\n        return 1;\n    }\n    out << (n_pos + has_neg) << \"\\n\"; // 第一行：一共几条\n    out << fixed << setprecision(4); // 特征保留 4 位小数\n\n    /* 好样本：这一层最多 2 个，每个都贴 1 */\n    for (i = 0; i < n_pos; i++) {\n        make_features(board, pos_r[i], pos_c[i], BLACK, x);\n        for (j = 0; j < FEATURE_N; j++) out << x[j] << \" \";\n        out << 1 << \"\\n\";\n    }\n    /* 差样本：下一层最难点，贴 0；没有就空着 */\n    if (has_neg) {\n        make_features(board, nr, nc, BLACK, x);\n        for (j = 0; j < FEATURE_N; j++) out << x[j] << \" \";\n        out << 0 << \"\\n\";\n    }\n    out.close();                    // 关闭文件\n    cout << (n_pos + has_neg) << \" rows written\" << endl;\n    return 0;\n}",
        "note": "这段程序先用老师函数找出这一层的好点，再写 3 条样本。"
      },
      {
        "t": "老师先找出这一层的好点",
        "code": "    n_top = heuristic_top_tier_moves(board, BLACK, top_r, top_c, &tier);\n    if (n_top < 1) {                // 没有候选点\n        cout << \"no candidate\" << endl;\n        return 1;\n    }\n    n_pos = heuristic_tier_top_moves(board, BLACK, tier, pos_r, pos_c, 2);\n    /* 第二步：从下一层找 1 个最难点当负样本 */",
        "note": "先找最高层；这一层最多取 2 个好点。"
      },
      {
        "t": "打开数据文件",
        "code": "    ofstream out(\"data/three_rows.txt\"); // 打开文件\n    if (!out) {                     // 打不开就报错\n        cout << \"file open error\" << endl;\n        return 1;\n    }\n    out << (n_pos + has_neg) << \"\\n\"; // 第一行：一共几条\n    out << fixed << setprecision(4); // 特征保留 4 位小数\n\n    /* 好样本：这一层最多 2 个，每个都贴 1 */",
        "note": "打开文件，第一行写总条数。",
        "tip": "<code>data</code> 文件夹要提前存在。"
      },
      {
        "t": "两条好 + 一条差，一共三行",
        "code": "    for (i = 0; i < n_pos; i++) {\n        make_features(board, pos_r[i], pos_c[i], BLACK, x);\n        for (j = 0; j < FEATURE_N; j++) out << x[j] << \" \";\n        out << 1 << \"\\n\";\n    }\n    /* 差样本：下一层最难点，贴 0；没有就空着 */\n    if (has_neg) {\n        make_features(board, nr, nc, BLACK, x);\n        for (j = 0; j < FEATURE_N; j++) out << x[j] << \" \";\n        out << 0 << \"\\n\";\n    }\n    out.close();                    // 关闭文件\n    cout << (n_pos + has_neg) << \" rows written\" << endl;",
        "note": "最多 2 条好（标签 1）+ 1 条差（标签 0），同一个盘面最多 3 行。",
        "tip": "第 1~4 层的差点是下一层最难点；普通局面才随机。"
      }
    ]
  },
  "tf": [
    {
      "q": "这门课的训练数据由规则算法自动对局生成。",
      "a": true,
      "why": "规则算法会选点、会打分，正好用来当数据生成器。"
    },
    {
      "q": "每个局面至少有一条标签 1 和一条标签 0 的样本。",
      "a": true,
      "why": "正样本来自最高层，负样本来自低一层；普通局面也是一正一负。"
    },
    {
      "q": "数据文件第一行写样本数量，读程序时可以不读它。",
      "a": false,
      "why": "必须先读数量，后面才知道要循环多少次。"
    },
    {
      "q": "<code>out &lt;&lt; x[i]</code> 会把数据写进文件，不是屏幕。",
      "a": true,
      "why": "out 是文件流，<< 写到文件里。"
    },
    {
      "q": "一条样本的 16 个特征和标签之间，应该用换行隔开。",
      "a": false,
      "why": "16 个特征和标签在同一行，用空格隔开；行尾才换行。"
    },
    {
      "q": "改变随机种子，可以让生成的数据更多样。",
      "a": true,
      "why": "不同种子会走出不同棋局，数据也不一样。"
    }
  ],
  "mc": [
    {
      "q": "你写数据文件时，每打印完一条样本，最后忘了写 <code>\\n</code>，会发生什么？",
      "opts": [
        "程序会编译失败",
        "所有样本会挤在同一行",
        "标签会自动变成 1"
      ],
      "a": 1,
      "why": "没有换行，下一条样本还会接在后面。"
    },
    {
      "q": "同一个局面，最多能产生几条样本？",
      "opts": [
        "1 条",
        "2 条",
        "最多 3 条：2 条好 + 1 条差"
      ],
      "a": 2,
      "why": "第 1~4 层这一层最多取 2 个好点贴 1，再挑 1 个低层最难点贴 0；普通局面是 1 好 + 1 差 = 2 条。"
    },
    {
      "q": "一条样本里有 16 个特征、1 个标签，写进文件时应该怎么排？",
      "opts": [
        "16 个特征和标签放在同一行",
        "16 个特征一行，标签另起一行",
        "只写标签"
      ],
      "a": 0,
      "why": "一行一条样本，标签放在行尾。"
    },
    {
      "q": "如果数据文件第一行不是数量，读取程序会怎样？",
      "opts": [
        "照样能正确读取",
        "可能把第一条特征当成数量读，整个读错",
        "自动跳过去"
      ],
      "a": 1,
      "why": "读取格式必须先约定好，第一行读错后面全乱。"
    },
    {
      "q": "为什么生成完数据后还要保存文件，不直接一直留在内存里？",
      "opts": [
        "保存后数据会自动变多",
        "内存里不能存数组",
        "文件可以长期保存，训练和检查都能用"
      ],
      "a": 2,
      "why": "文件是持久保存的数据，训练程序可以反复读取。"
    },
    {
      "q": "为什么要挑低一层最难的点当负样本？",
      "opts": [
        "让两类都有，而且专门教“第 1 名为什么比第 2 名好”",
        "让标签全部变成 1",
        "让棋盘变小"
      ],
      "a": 0,
      "why": "只随机抽负点，网络学不到优先级；挑低一层最像的点，才是在教对比。"
    }
  ],
  "fill": [
    {
      "ask": "以写入方式打开数据文件",
      "code": "____ out(\"data/three_rows.txt\");",
      "answers": [
        "ofstream"
      ],
      "hint": "输出文件流"
    },
    {
      "ask": "设置保留 4 位小数",
      "code": "out << fixed << setprecision(____);",
      "answers": [
        "4"
      ],
      "hint": "保留几位小数"
    },
    {
      "ask": "遍历 16 个特征",
      "code": "for (i = 0; i < ____; i++)",
      "answers": [
        "FEATURE_N",
        "16"
      ],
      "hint": "特征数量常量"
    },
    {
      "ask": "关闭文件",
      "code": "out.____();",
      "answers": [
        "close"
      ],
      "hint": "关闭文件的函数"
    },
    {
      "ask": "规则算法选中的标签为",
      "code": "out << ____ << endl;",
      "answers": [
        "1"
      ],
      "hint": "最好的一步"
    },
    {
      "ask": "计算第二条样本的 16 个特征",
      "code": "make_features(board, 7, 8, BLACK, ____);",
      "answers": [
        "x"
      ],
      "hint": "输出数组叫 x"
    }
  ],
  "program": {
    "title": "把三条样本写进 data/three_rows.txt",
    "note": "左侧示例：同一个标准局面，最多 2 条好样本 + 1 条差样本；右侧演示完整生成器一遍又一遍下棋、收集样本、最后得到 6197 条数据。",
    "scene": "dataset",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <fstream>                  // 使用 ofstream，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision，需要这个头文件\n#include \"gomoku.h\"                 // 使用棋盘、落子、规则老师函数\n#include \"features.h\"               // 使用 make_features 和 FEATURE_N\n\nusing namespace std;                // 直接写 cout、ofstream、setprecision\n\nint main(void)                      // 主函数：一个盘面写 2~3 条样本\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    double x[FEATURE_N];            // 暂存 16 个特征\n    int top_r[225], top_c[225], tier, n_top; // 最高层、最高层的点\n    int pos_r[2], pos_c[2], n_pos, i, j; // 这一层最多取 2 个好点\n    int nr, nc, nt, has_neg;        // 下一层最难点、有没有负样本\n\n    clear_board(board);             // 先把棋盘清空\n    drop_stone(board, 7, 5, BLACK); // X 放在 (7,5)\n    drop_stone(board, 7, 6, BLACK); // X 放在 (7,6)\n    drop_stone(board, 7, 7, BLACK); // X 放在 (7,7)\n    drop_stone(board, 6, 6, WHITE); // O 放在 (6,6)\n    drop_stone(board, 8, 6, WHITE); // O 放在 (8,6)\n\n    /* 第一步：找这一盘的最高层，再取这一层最多 2 个好点 */\n    n_top = heuristic_top_tier_moves(board, BLACK, top_r, top_c, &tier);\n    if (n_top < 1) {                // 没有候选点\n        cout << \"no candidate\" << endl;\n        return 1;\n    }\n    n_pos = heuristic_tier_top_moves(board, BLACK, tier, pos_r, pos_c, 2);\n    /* 第二步：从下一层找 1 个最难点当负样本 */\n    has_neg = heuristic_best_below_tier(board, BLACK, tier, &nr, &nc, &nt);\n\n    ofstream out(\"data/three_rows.txt\"); // 打开文件\n    if (!out) {                     // 打不开就报错\n        cout << \"file open error\" << endl;\n        return 1;\n    }\n    out << (n_pos + has_neg) << \"\\n\"; // 第一行：一共几条\n    out << fixed << setprecision(4); // 特征保留 4 位小数\n\n    /* 好样本：这一层最多 2 个，每个都贴 1 */\n    for (i = 0; i < n_pos; i++) {\n        make_features(board, pos_r[i], pos_c[i], BLACK, x);\n        for (j = 0; j < FEATURE_N; j++) out << x[j] << \" \";\n        out << 1 << \"\\n\";\n    }\n    /* 差样本：下一层最难点，贴 0；没有就空着 */\n    if (has_neg) {\n        make_features(board, nr, nc, BLACK, x);\n        for (j = 0; j < FEATURE_N; j++) out << x[j] << \" \";\n        out << 0 << \"\\n\";\n    }\n    out.close();                    // 关闭文件\n    cout << (n_pos + has_neg) << \" rows written\" << endl;\n    return 0;\n}"
  }
};
})();
