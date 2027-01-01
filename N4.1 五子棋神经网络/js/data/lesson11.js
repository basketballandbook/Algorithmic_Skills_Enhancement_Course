/* 第 11 课 · 自己制造训练数据 — 功能主线版 */
(function () {
  window.LESSON_11 = {
  "id": "L11",
  "no": "第 11 课",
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
        "t": "一个局面出两张题",
        "p": [
          "老师选中一个点，拍一张照片，背面写1。",
          "再随机抽一个没选中的点，拍一张，背面写0。",
          "一个局面最多两张题，练习册整整齐齐。"
        ],
        "tip": "只留一正一负，练习册好检查。",
        "note": "每个局面最多两张题卡。",
        "board": "both"
      },
      {
        "t": "练习册第一页写目录",
        "p": [
          "文件第一行写“一共多少张题卡”。",
          "后面每行：16个小数 + 1个答案。",
          "像装订前先写总页数。"
        ],
        "demo": "<svg viewBox=\"0 0 320 106\">\n            <rect x=\"18\" y=\"12\" width=\"284\" height=\"82\" rx=\"12\" fill=\"#24302a\"/>\n            <text x=\"32\" y=\"33\" font-size=\"10.5\" font-family=\"Consolas,monospace\" fill=\"#b9e6a0\">1254</text>\n            <text x=\"32\" y=\"49\" font-size=\"10\" font-family=\"Consolas,monospace\" fill=\"#b9e6a0\">0.8 1.0 0.2 1.0 ... 0.2 1.0 1</text>\n            <text x=\"32\" y=\"64\" font-size=\"10\" font-family=\"Consolas,monospace\" fill=\"#b9e6a0\">0.2 0.5 0.2 1.0 ... 0.2 1.0 0</text>\n            <text x=\"32\" y=\"80\" font-size=\"9\" font-weight=\"700\" fill=\"#7fa07f\">第一行是条数，后面一行一条样本</text>\n          </svg>",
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
          "完整程序生成1254张题卡。",
          "标签1和标签0几乎各半。",
          "示例只写2张，避免覆盖真的练习册。"
        ],
        "note": "真实数据：1254张题卡，正负几乎各一半。",
        "tip": "题卡不是越多越好，先要干净。"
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
    "lead": "这段程序把两条样本写到文本文件里：一条标签 1，一条标签 0。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <fstream>                  // 使用 ofstream，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision，需要这个头文件\n#include \"features.h\"               // 使用 make_features 和 FEATURE_N\n\nusing namespace std;                // 直接写 cout、ofstream、setprecision\n\nint main(void)                      // 主函数：把两条训练样本写进文本文件\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘数组\n    int br, bc, i;                  // br/bc 是最好一步的坐标，i 是循环变量\n    double x[FEATURE_N];            // 暂存 16 个特征\n\n    clear_board(board);             // 先把棋盘清空\n    drop_stone(board, 7, 5, BLACK); // 第 7 行第 5 列放黑棋\n    drop_stone(board, 7, 6, BLACK); // 第 7 行第 6 列放黑棋\n    drop_stone(board, 7, 7, BLACK); // 第 7 行第 7 列放黑棋\n    drop_stone(board, 6, 6, WHITE); // 第 6 行第 6 列放白棋\n    drop_stone(board, 8, 6, WHITE); // 第 8 行第 6 列放白棋\n\n    /* 规则算法选中的最好一步 */\n    heuristic_move(board, BLACK, &br, &bc); // 规则算法选点，坐标写进 br、bc\n\n    ofstream out(\"data/two_rows.txt\"); // 打开文件，准备写入\n    if (!out) {                     // 文件打不开就报错\n        cout << \"file open error\" << endl; // 打印错误信息\n        return 1;                   // 返回 1，表示程序出错\n    }\n    out << 2 << \"\\n\";              /* 第一行：一共几条 */\n    out << fixed << setprecision(4); // 后面的小数都保留 4 位\n\n    /* 第一条：好棋，标签 1 */\n    make_features(board, br, bc, BLACK, x); // 算最好一步的 16 个特征\n    for (i = 0; i < FEATURE_N; i++)      // 循环 16 次\n        out << x[i] << \" \";              // 每个特征写 4 位小数\n    out << 1 << \"\\n\";                  // 行尾写标签 1，再换行\n\n    /* 第二条：不是最好的一步，标签 0 */\n    make_features(board, 7, 9, BLACK, x); // 算 (7,9) 的 16 个特征\n    for (i = 0; i < FEATURE_N; i++)      // 循环 16 次\n        out << x[i] << \" \";              // 每个特征写 4 位小数\n    out << 0 << \"\\n\";                  // 行尾写标签 0，再换行\n\n    out.close();                    // 关闭文件，确保数据真正写进去\n    cout << \"2 rows written\" << endl; // 打印完成提示\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序摆一个局面，让老师选点，再写两条样本。"
      },
      {
        "t": "让规则算法选最好的一步",
        "code": "    heuristic_move(board, BLACK, &br, &bc); // 规则算法选点，坐标写进 br、bc",
        "note": "老师选中的点算特征，标签写 1。"
      },
      {
        "t": "打开数据文件",
        "code": "    ofstream out(\"data/two_rows.txt\"); // 打开文件，准备写入\n    if (!out) {                     // 文件打不开就报错\n        cout << \"file open error\" << endl; // 打印错误信息\n        return 1;                   // 返回 1，表示程序出错\n    }\n    out << 2 << \"\\n\";              /* 第一行：一共几条 */\n    out << fixed << setprecision(4); // 后面的小数都保留 4 位",
        "note": "打开文件，先写一共 2 条。",
        "tip": "<code>data</code> 文件夹要提前存在。"
      },
      {
        "t": "一条样本的写法",
        "code": "    make_features(board, br, bc, BLACK, x); // 算最好一步的 16 个特征\n    for (i = 0; i < FEATURE_N; i++)      // 循环 16 次\n        out << x[i] << \" \";              // 每个特征写 4 位小数\n    out << 1 << \"\\n\";                  // 行尾写标签 1，再换行",
        "note": "每条样本写 16 个特征，再写标签和换行。",
        "tip": "数据文件里每一行的列数必须一致，后面读取才方便。"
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
      "q": "每个局面都会贡献 1 条标签 1 和 1 条标签 0 的样本。",
      "a": true,
      "why": "这是本课保持正负平衡的做法。"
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
      "q": "规则算法的完整生成器跑出了 1254 条数据，其中标签 1 有 628 条。这个比例说明什么？",
      "opts": [
        "数据全部是噪声",
        "正样本严重不足",
        "正负样本几乎平衡"
      ],
      "a": 2,
      "why": "628 对 626，几乎一半一半。"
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
      "q": "本课“随机挑一个其它候选点当负样本”，主要目的是？",
      "opts": [
        "让正负样本数量平衡",
        "让标签全部变成 1",
        "让棋盘变小"
      ],
      "a": 0,
      "why": "每个局面正负各一条，避免类别失衡。"
    }
  ],
  "fill": [
    {
      "ask": "以写入方式打开数据文件",
      "code": "____ out(\"data/two_rows.txt\");",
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
      "code": "make_features(board, 7, 9, BLACK, ____);",
      "answers": [
        "x"
      ],
      "hint": "输出数组叫 x"
    }
  ],
  "program": {
    "title": "把两条样本写进 data/two_rows.txt",
    "note": "右侧演示了完整生成器一遍又一遍下棋、收集样本、最后得到 1254 条数据的过程。",
    "scene": "dataset",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <fstream>                  // 使用 ofstream，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision，需要这个头文件\n#include \"features.h\"               // 使用 make_features 和 FEATURE_N\n\nusing namespace std;                // 直接写 cout、ofstream、setprecision\n\nint main(void)                      // 主函数：把两条训练样本写进文本文件\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘数组\n    int br, bc, i;                  // br/bc 是最好一步的坐标，i 是循环变量\n    double x[FEATURE_N];            // 暂存 16 个特征\n\n    clear_board(board);             // 先把棋盘清空\n    drop_stone(board, 7, 5, BLACK); // 第 7 行第 5 列放黑棋\n    drop_stone(board, 7, 6, BLACK); // 第 7 行第 6 列放黑棋\n    drop_stone(board, 7, 7, BLACK); // 第 7 行第 7 列放黑棋\n    drop_stone(board, 6, 6, WHITE); // 第 6 行第 6 列放白棋\n    drop_stone(board, 8, 6, WHITE); // 第 8 行第 6 列放白棋\n\n    /* 规则算法选中的最好一步 */\n    heuristic_move(board, BLACK, &br, &bc); // 规则算法选点，坐标写进 br、bc\n\n    ofstream out(\"data/two_rows.txt\"); // 打开文件，准备写入\n    if (!out) {                     // 文件打不开就报错\n        cout << \"file open error\" << endl; // 打印错误信息\n        return 1;                   // 返回 1，表示程序出错\n    }\n    out << 2 << \"\\n\";              /* 第一行：一共几条 */\n    out << fixed << setprecision(4); // 后面的小数都保留 4 位\n\n    /* 第一条：好棋，标签 1 */\n    make_features(board, br, bc, BLACK, x); // 算最好一步的 16 个特征\n    for (i = 0; i < FEATURE_N; i++)      // 循环 16 次\n        out << x[i] << \" \";              // 每个特征写 4 位小数\n    out << 1 << \"\\n\";                  // 行尾写标签 1，再换行\n\n    /* 第二条：不是最好的一步，标签 0 */\n    make_features(board, 7, 9, BLACK, x); // 算 (7,9) 的 16 个特征\n    for (i = 0; i < FEATURE_N; i++)      // 循环 16 次\n        out << x[i] << \" \";              // 每个特征写 4 位小数\n    out << 0 << \"\\n\";                  // 行尾写标签 0，再换行\n\n    out.close();                    // 关闭文件，确保数据真正写进去\n    cout << \"2 rows written\" << endl; // 打印完成提示\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
