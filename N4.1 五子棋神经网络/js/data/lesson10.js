/* 第 10 课 · 给每一步贴标签 — 功能主线版 */
(function () {
  window.LESSON_10 = {
  "id": "L10",
  "no": "第 10 课",
  "title": "给每一步贴标签",
  "desc": "规则算法当老师 / 标签 1 和 0",
  "animal": "panda",
  "teach": {
    "pages": [
      {
        "t": "老师要在照片背面写答案",
        "p": [
          "照片拍好了，但学生不知道好不好。",
          "老师给每张照片写：1=我会选，0=我不会选。",
          "这个1/0就是标签，像作业本上的红勾和叉。"
        ],
        "demo": "<svg viewBox=\"0 0 320 104\">\n            <rect x=\"24\" y=\"20\" width=\"120\" height=\"58\" rx=\"12\" fill=\"#eaf8e3\" stroke=\"#a8d894\" stroke-width=\"2\"/>\n            <text x=\"84\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#3f6b4a\">规则算法选的</text>\n            <text x=\"84\" y=\"66\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"900\" fill=\"#2f7d1f\">1</text>\n            <rect x=\"176\" y=\"20\" width=\"120\" height=\"58\" rx=\"12\" fill=\"#ffedeb\" stroke=\"#f5b3ae\" stroke-width=\"2\"/>\n            <text x=\"236\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#a3332c\">其它候选点</text>\n            <text x=\"236\" y=\"66\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"900\" fill=\"#c03a34\">0</text>\n          </svg>",
        "note": "标签 = 老师在照片背面写的答案。",
        "tip": "标签是“老师认为好”，不是宇宙真理。",
        "board": "main1"
      },
      {
        "t": "一张照片+一个答案=一道题",
        "p": [
          "16个特征 + 标签，就是一条训练样本。",
          "像一张题卡：正面是照片，背面是答案。",
          "练习册就是很多张这样的题卡。"
        ],
        "note": "16个输入 + 1个答案 = 一道题。",
        "tip": "文件里一行，就是一张题卡。",
        "board": "main1"
      },
      {
        "t": "为什么不能全写1",
        "p": [
          "如果每张都写1，学生学会“全选1”就能交差。",
          "如果全写0，学生又学会“全不选”。",
          "所以练习册里要有一正一负，学生才得认真看照片。"
        ],
        "tip": "只留一种答案，等于没出题。",
        "note": "一正一负，学生才不敢偷懒。",
        "board": "both"
      },
      {
        "t": "负样本：抽一张没选中的",
        "p": [
          "老师选中的点标1。",
          "再从其它候选点里抽一个标0。",
          "0不是“坏棋”，只是“老师这次没选它”。",
          "像选择题里，有1个正确答案，再配1个干扰项。"
        ],
        "demo": "<svg viewBox=\"0 0 320 94\">\n            <rect x=\"28\" y=\"16\" width=\"264\" height=\"62\" rx=\"12\" fill=\"#f7fbf4\" stroke=\"#cfe3c6\" stroke-width=\"2\"/>\n            <text x=\"160\" y=\"42\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"900\" fill=\"#3f6b4a\">每个局面：1 个标签 1 + 1 个标签 0</text>\n            <text x=\"160\" y=\"65\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#78907c\">大约一半正、一半负</text>\n          </svg>",
        "note": "一个局面：一张正题卡，一张负题卡。",
        "tip": "0是没被选中，不是绝对坏棋。",
        "board": "both"
      },
      {
        "t": "老师会不会写错答案",
        "p": [
          "会。老师只看一步，也会犯错。",
          "所以标签是“老师认为好”，不是“绝对正确”。",
          "像跟着一个普通教练学，学得再像也未必超过教练。"
        ],
        "tip": "学生模仿老师，可能被老师带偏。",
        "note": "老师也会出错，标签有噪声很正常。"
      },
      {
        "t": "这就是监督学习",
        "p": [
          "每道题都有答案，学生做完对答案、改错，叫监督学习。",
          "如果没答案，自己下棋用输赢当奖励，是另一种学法。",
          "本课程先走“有老师教”这条简单路。"
        ],
        "tip": "有老师学得快，但老师也限制了上限。",
        "note": "有老师给答案，叫监督学习。"
      }
    ]
  },
  "walk": {
    "lead": "这段程序让规则老师选一步，给它贴 1，再找另一个候选点贴 0。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include \"features.h\"               // 使用 make_features 和 FEATURE_N\n\nusing namespace std;                // 直接写 cout\n\nint main(void)                      // 主函数：给一步好棋贴 1，给一步普通棋贴 0\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘数组\n    int br, bc;                     // 规则算法选中的最好一步：行 br、列 bc\n    double x[FEATURE_N];            // 用来暂存 16 个特征\n\n    clear_board(board);             // 先把棋盘清空\n    drop_stone(board, 7, 5, BLACK); // 第 7 行第 5 列放黑棋\n    drop_stone(board, 7, 6, BLACK); // 第 7 行第 6 列放黑棋\n    drop_stone(board, 7, 7, BLACK); // 第 7 行第 7 列放黑棋\n    drop_stone(board, 6, 6, WHITE); // 第 6 行第 6 列放白棋\n    drop_stone(board, 8, 6, WHITE); // 第 8 行第 6 列放白棋\n\n    /* 规则算法当老师：它选中的一步贴 1 */\n    heuristic_move(board, BLACK, &br, &bc); // 规则算法选点，坐标写进 br、bc\n    make_features(board, br, bc, BLACK, x); // 把最好一步的 16 个特征算出来\n    cout << \"best  (\" << br << \",\" << bc << \") label=1\" << endl; // 打印“最好的一步，标签 1”\n\n    /* 随便挑另一个候选点：不是老师选的就贴 0 */\n    if (br != 7 || bc != 9) {       // 保证 (7,9) 不是刚才那个最好点\n        make_features(board, 7, 9, BLACK, x); // 算 (7,9) 的 16 个特征\n        cout << \"other (7,9) label=0\" << endl;      // 打印“普通的一步，标签 0”\n    }\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序让规则老师选一步，给它贴 1，再找另一个点贴 0。"
      },
      {
        "t": "让规则算法选最好的一步",
        "code": "    heuristic_move(board, BLACK, &br, &bc); // 规则算法选点，坐标写进 br、bc\n    make_features(board, br, bc, BLACK, x); // 把最好一步的 16 个特征算出来\n    cout << \"best  (\" << br << \",\" << bc << \") label=1\" << endl; // 打印“最好的一步，标签 1”",
        "note": "<code>heuristic_move</code> 选出的点就是正样本。"
      },
      {
        "t": "再挑一个不是最好的点",
        "code": "    if (br != 7 || bc != 9) {       // 保证 (7,9) 不是刚才那个最好点\n        make_features(board, 7, 9, BLACK, x); // 算 (7,9) 的 16 个特征\n        cout << \"other (7,9) label=0\" << endl;      // 打印“普通的一步，标签 0”\n    }",
        "note": "另找一个不是最好的候选点，作为负样本。",
        "tip": "同一个局面同一个点，不能既贴 1 又贴 0。"
      },
      {
        "t": "真正的数据生成会做得更多",
        "code": "    cout << \"other (7,9) label=0\" << endl;      // 打印“普通的一步，标签 0”",
        "note": "真实数据生成会把 16 个特征和标签写进文件。"
      }
    ]
  },
  "tf": [
    {
      "q": "训练数据里的标签，表示“这一步是不是规则算法认为最好的”。",
      "a": true,
      "why": "这门课用规则算法当老师，它选中的贴 1。"
    },
    {
      "q": "同一个局面里，所有候选点都应该贴 1，这样网络学得更好。",
      "a": false,
      "why": "全贴 1 网络会学会“全猜 1”，没有区分能力。"
    },
    {
      "q": "正负样本数量差不多，可以避免网络靠“全猜 0”混过去。",
      "a": true,
      "why": "如果负样本太多，全猜 0 的准确率也会很高。"
    },
    {
      "q": "标签是绝对正确的，不可能有错。",
      "a": false,
      "why": "标签来自规则算法，它只看一步，也会有失误。"
    },
    {
      "q": "一行训练数据 = 16 个特征 + 1 个标签。",
      "a": true,
      "why": "输入 16 个数，答案 1 个数。"
    },
    {
      "q": "如果同一个候选点既贴 1 又贴 0，网络会更容易学。",
      "a": false,
      "why": "自相矛盾的标签会让网络无所适从。"
    }
  ],
  "mc": [
    {
      "q": "你正在生成数据，某个局面规则算法选中了 (7,8)。那么 (7,8) 的标签应该是？",
      "opts": [
        "1",
        "0",
        "随机 0 或 1"
      ],
      "a": 0,
      "why": "规则算法选中的最好一步，标签为 1。"
    },
    {
      "q": "规则算法选了 (7,8)，你又从其它候选点里随机挑了一个 (7,9)。(7,9) 的标签应该是？",
      "opts": [
        "1",
        "0",
        "看分数再定，一定是 1"
      ],
      "a": 1,
      "why": "没被规则算法选中的候选点贴 0。"
    },
    {
      "q": "如果训练数据里 99% 都是标签 0，会发生什么？",
      "opts": [
        "网络学得更好",
        "网络会自己生成标签 1",
        "网络可能学会全猜 0，准确率看起来还挺高"
      ],
      "a": 2,
      "why": "类别不平衡时，全猜多数类也能有高准确率，但学不到有用的东西。"
    },
    {
      "q": "为什么规则算法的标签不能叫“绝对正确的答案”？",
      "opts": [
        "因为规则算法只看一步，也可能失误",
        "因为标签是随机写的",
        "因为五子棋没有规则"
      ],
      "a": 0,
      "why": "规则算法有局限，它认为的好棋不一定是全局最优。"
    },
    {
      "q": "本课生成数据时，一个局面保留几个正样本？",
      "opts": [
        "所有候选点",
        "1 个",
        "0 个"
      ],
      "a": 1,
      "why": "只把规则算法真正选中的那一步贴 1。"
    },
    {
      "q": "下面哪一项不是一行训练数据必须包含的？",
      "opts": [
        "16 个特征",
        "标签",
        "玩家的姓名"
      ],
      "a": 2,
      "why": "姓名和棋局好坏无关。"
    }
  ],
  "fill": [
    {
      "ask": "规则算法选中的最好一步，标签为",
      "code": "cout << \"label=\" << ____ << endl;",
      "answers": [
        "1"
      ],
      "hint": "最好的一步贴 1"
    },
    {
      "ask": "把 16 个特征填进数组",
      "code": "make_features(board, br, bc, BLACK, ____);",
      "answers": [
        "x"
      ],
      "hint": "输出数组叫 x"
    },
    {
      "ask": "当前玩家是黑棋",
      "code": "heuristic_move(board, ____, &br, &bc);",
      "answers": [
        "BLACK",
        "1"
      ],
      "hint": "黑棋常量"
    },
    {
      "ask": "判断另一个点是不是已经贴过 1",
      "code": "if (br != 7 || bc != ____) {",
      "answers": [
        "9"
      ],
      "hint": "例子里的列号是 9"
    },
    {
      "ask": "打印标签",
      "code": "cout << \"other label=\" << ____ << endl;",
      "answers": [
        "0"
      ],
      "hint": "没被选中的点贴 0"
    },
    {
      "ask": "规则算法选中的行号变量",
      "code": "heuristic_move(board, BLACK, &____, &bc);",
      "answers": [
        "br"
      ],
      "hint": "行坐标变量是 br"
    }
  ],
  "program": {
    "title": "规则算法选中的贴 1，没选中的贴 0",
    "note": "右侧棋盘上金色星星是规则算法认为最好的点，点其它候选点会显示标签 0。",
    "scene": "labels",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include \"features.h\"               // 使用 make_features 和 FEATURE_N\n\nusing namespace std;                // 直接写 cout\n\nint main(void)                      // 主函数：给一步好棋贴 1，给一步普通棋贴 0\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘数组\n    int br, bc;                     // 规则算法选中的最好一步：行 br、列 bc\n    double x[FEATURE_N];            // 用来暂存 16 个特征\n\n    clear_board(board);             // 先把棋盘清空\n    drop_stone(board, 7, 5, BLACK); // 第 7 行第 5 列放黑棋\n    drop_stone(board, 7, 6, BLACK); // 第 7 行第 6 列放黑棋\n    drop_stone(board, 7, 7, BLACK); // 第 7 行第 7 列放黑棋\n    drop_stone(board, 6, 6, WHITE); // 第 6 行第 6 列放白棋\n    drop_stone(board, 8, 6, WHITE); // 第 8 行第 6 列放白棋\n\n    /* 规则算法当老师：它选中的一步贴 1 */\n    heuristic_move(board, BLACK, &br, &bc); // 规则算法选点，坐标写进 br、bc\n    make_features(board, br, bc, BLACK, x); // 把最好一步的 16 个特征算出来\n    cout << \"best  (\" << br << \",\" << bc << \") label=1\" << endl; // 打印“最好的一步，标签 1”\n\n    /* 随便挑另一个候选点：不是老师选的就贴 0 */\n    if (br != 7 || bc != 9) {       // 保证 (7,9) 不是刚才那个最好点\n        make_features(board, 7, 9, BLACK, x); // 算 (7,9) 的 16 个特征\n        cout << \"other (7,9) label=0\" << endl;      // 打印“普通的一步，标签 0”\n    }\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
