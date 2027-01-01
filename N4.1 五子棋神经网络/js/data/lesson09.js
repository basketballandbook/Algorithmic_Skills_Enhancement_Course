/* 第 9 课 · 16 个特征慢镜头：从棋盘数到数字 — 功能主线版 */
(function () {
  window.LESSON_09 = {
  "id": "L09",
  "no": "第 9 课",
  "title": "16 个特征慢镜头：从棋盘数到数字",
  "desc": "四个方向 × 四个数",
  "animal": "otter",
  "teach": {
    "pages": [
      {
        "t": "照片上的16个格子怎么排",
        "p": [
          "照片分四行，每行四个数。",
          "第一行是横，第二行是竖，后两行是两条斜线。",
          "每行固定顺序：我方连子、我方活口、对方连子、对方活口。"
        ],
        "demo": "<svg viewBox=\"0 0 320 112\">\n            <g font-size=\"11\" font-weight=\"900\" fill=\"#5d7361\">\n              <rect x=\"14\" y=\"18\" width=\"68\" height=\"66\" rx=\"11\" fill=\"#e7f2ff\" stroke=\"#b8d7f5\" stroke-width=\"2\"/><text x=\"48\" y=\"44\" text-anchor=\"middle\" fill=\"#1b5e9e\">横</text><text x=\"48\" y=\"64\" text-anchor=\"middle\">4 个数</text>\n              <rect x=\"86\" y=\"18\" width=\"68\" height=\"66\" rx=\"11\" fill=\"#e7f2ff\" stroke=\"#b8d7f5\" stroke-width=\"2\"/><text x=\"120\" y=\"44\" text-anchor=\"middle\" fill=\"#1b5e9e\">竖</text><text x=\"120\" y=\"64\" text-anchor=\"middle\">4 个数</text>\n              <rect x=\"158\" y=\"18\" width=\"68\" height=\"66\" rx=\"11\" fill=\"#e7f2ff\" stroke=\"#b8d7f5\" stroke-width=\"2\"/><text x=\"192\" y=\"44\" text-anchor=\"middle\" fill=\"#1b5e9e\">撇</text><text x=\"192\" y=\"64\" text-anchor=\"middle\">4 个数</text>\n              <rect x=\"230\" y=\"18\" width=\"68\" height=\"66\" rx=\"11\" fill=\"#e7f2ff\" stroke=\"#b8d7f5\" stroke-width=\"2\"/><text x=\"264\" y=\"44\" text-anchor=\"middle\" fill=\"#1b5e9e\">捺</text><text x=\"264\" y=\"64\" text-anchor=\"middle\">4 个数</text>\n            </g>\n            <text x=\"160\" y=\"102\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#78907c\">4 × 4 = 16</text>\n          </svg>",
        "note": "横 0~3，竖 4~7，斜线 8~11，另一条斜线 12~15。",
        "tip": "看到 x[7]，就知道是竖方向的对方活口。",
        "board": "main"
      },
      {
        "t": "横方向：X连成四颗",
        "p": [
          "候选点(7,8)假装放X：左边有三颗X，加自己就是四颗，两头都空。",
          "所以填 4/5=0.8、2/2=1.0。",
          "换成O：左边被X挡住，只能填 1/5=0.2、1/2=0.5。",
          "像同一扇门，自己走和对手走，看到的阻力不一样。"
        ],
        "note": "横方向：X 四连、两头空；O 被挡住。",
        "tip": "同一格、同一方向，换成O来下，照片完全变样。",
        "board": "main"
      },
      {
        "t": "竖方向：上下都空",
        "p": [
          "X或O放在这里，上下都空。",
          "连子只有自己1颗，活口2个，所以填 0.2、1.0。",
          "像一条空走廊，两边都不挡路。"
        ],
        "note": "竖方向：双方都只有1颗、2个活口。",
        "tip": "数的是候选点所在的这条线，不是整盘棋。",
        "board": "main"
      },
      {
        "t": "两条斜线：也空",
        "p": [
          "两条斜线旁边都空。",
          "不管假设X还是O，都是1颗、2个活口。",
          "填出来的数都是 0.2、1.0。"
        ],
        "note": "两条斜线在这里情况一样。",
        "tip": "四行都看完，照片才完整。",
        "board": "main"
      },
      {
        "t": "把16个数排成一张卡",
        "p": [
          "横：0.8、1.0、0.2、0.5；竖和两条斜线：都是0.2、1.0、0.2、1.0。",
          "这16个数排成一行，就是学生看到的题面。",
          "先按四格一组读，就能看出四个方向。"
        ],
        "note": "四个一组，读照片；十六个数，就是一道题。",
        "tip": "看到一串小数，先分组，再看每个方向。",
        "board": "main"
      },
      {
        "t": "为什么不拍整张棋盘",
        "p": [
          "整盘棋也能拍，但入门先拍局部。",
          "16格照片更小、更聚焦，学生容易先学会看棋形。",
          "以后可以用卷积看整盘棋；这是取舍，不是唯一答案。"
        ],
        "tip": "照片不是越小越好，而是先够用。",
        "note": "先用局部照片，让学生先学会看棋形。",
        "board": "main"
      }
    ]
  },
  "walk": {
    "lead": "这段程序把候选点 (7,8) 的 16 个特征按四个方向打印出来。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"features.h\"               // 使用 make_features 和 FEATURE_N\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：把一个候选点变成 16 个数\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    double x[FEATURE_N];            // 用来装 16 个特征\n\n    clear_board(board);             // 先把棋盘清空\n    drop_stone(board, 7, 5, BLACK); // X 放在 (7,5)\n    drop_stone(board, 7, 6, BLACK); // X 放在 (7,6)\n    drop_stone(board, 7, 7, BLACK); // X 放在 (7,7)\n    drop_stone(board, 6, 6, WHITE); // O 放在 (6,6)\n    drop_stone(board, 8, 6, WHITE); // O 放在 (8,6)\n\n    make_features(board, 7, 8, BLACK, x); // 假设 X 在 (7,8) 落子，算 16 个特征\n\n    cout << fixed << setprecision(1); // 后面的小数都保留 1 位\n    cout << \"横: \" << x[0] << \" \" << x[1] << \" \" << x[2] << \" \" << x[3] << endl;   // 横方向的 4 个数\n    cout << \"竖: \" << x[4] << \" \" << x[5] << \" \" << x[6] << \" \" << x[7] << endl;   // 竖方向的 4 个数\n    cout << \"撇: \" << x[8] << \" \" << x[9] << \" \" << x[10] << \" \" << x[11] << endl; // 撇方向的 4 个数\n    cout << \"捺: \" << x[12] << \" \" << x[13] << \" \" << x[14] << \" \" << x[15] << endl; // 捺方向的 4 个数\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序把候选点 (7,8) 的 16 个特征按四个方向打印出来。"
      },
      {
        "t": "准备棋盘和输出数组",
        "code": "    int board[SIZE][SIZE];          // 15×15 的棋盘\n    double x[FEATURE_N];            // 用来装 16 个特征",
        "note": "先摆棋盘，再准备一个长度为 16 的输出数组。",
        "tip": "特征一定是小数，所以用 <code>double</code>。"
      },
      {
        "t": "算这一个候选点",
        "code": "    make_features(board, 7, 8, BLACK, x); // 假设 X 在 (7,8) 落子，算 16 个特征",
        "note": "<code>make_features</code> 一次算完四个方向。"
      },
      {
        "t": "按方向打印四行",
        "code": "    cout << fixed << setprecision(1); // 后面的小数都保留 1 位\n    cout << \"横: \" << x[0] << \" \" << x[1] << \" \" << x[2] << \" \" << x[3] << endl;   // 横方向的 4 个数\n    cout << \"竖: \" << x[4] << \" \" << x[5] << \" \" << x[6] << \" \" << x[7] << endl;   // 竖方向的 4 个数\n    cout << \"撇: \" << x[8] << \" \" << x[9] << \" \" << x[10] << \" \" << x[11] << endl; // 撇方向的 4 个数\n    cout << \"捺: \" << x[12] << \" \" << x[13] << \" \" << x[14] << \" \" << x[15] << endl; // 捺方向的 4 个数",
        "note": "四行正好 16 个数，每行是“我方连子、我方活口、对方连子、对方活口”。"
      }
    ]
  },
  "tf": [
    {
      "q": "一个候选点的 16 个特征，来自 4 个方向，每个方向 4 个数。",
      "a": true,
      "why": "4 × 4 = 16。"
    },
    {
      "q": "横方向的四个数，顺序是：我方连子、我方活口、对方连子、对方活口。",
      "a": true,
      "why": "这是本课程固定的顺序。"
    },
    {
      "q": "候选点 (7,8) 横方向，假设 O 落在这里时，O 的连子数是 4。",
      "a": false,
      "why": "O 在横方向左边被 X 挡住，只连 1 颗。"
    },
    {
      "q": "x[7] 表示竖方向的“对方活口数”。",
      "a": true,
      "why": "竖方向是 4~7，第四个数是对方活口。"
    },
    {
      "q": "连子数除以 5、活口数除以 2，是为了把特征归一化到 0~1。",
      "a": true,
      "why": "归一化让输入大小整齐。"
    },
    {
      "q": "16 个特征能完整保留棋盘上所有 225 个格子的信息。",
      "a": false,
      "why": "它只保留候选点四个方向的局部信息，远处信息被丢掉了。"
    }
  ],
  "mc": [
    {
      "q": "x[0]~x[3] 对应哪个方向？",
      "opts": [
        "竖",
        "横",
        "撇"
      ],
      "a": 1,
      "why": "0~3 是横方向。"
    },
    {
      "q": "x[6] 和 x[7] 属于竖方向的哪两个数？",
      "opts": [
        "我方连子、我方活口",
        "我方活口、对方活口",
        "对方连子、对方活口"
      ],
      "a": 2,
      "why": "每个方向四个数依次是：我连、我活、对连、对活。"
    },
    {
      "q": "候选点 (7,8) 横方向，假设 X 落子时，X 的活口为什么是 2？",
      "opts": [
        "因为左右两端 (7,4)、(7,9) 都是空的",
        "因为 X 连了 4 颗",
        "因为棋盘很大"
      ],
      "a": 0,
      "why": "两端的下一格都是空位，所以有两个活口。"
    },
    {
      "q": "把连子数 4 归一化，得到多少？",
      "opts": [
        "0.4",
        "0.8",
        "4.0"
      ],
      "a": 1,
      "why": "4/5 = 0.8。"
    },
    {
      "q": "为什么 O 在 (7,8) 的横方向活口只有 1 个？",
      "opts": [
        "O 没有落子",
        "右边是棋盘边界",
        "左边是 X，右边是空"
      ],
      "a": 2,
      "why": "左端被 X 挡住，只有右端是空位。"
    },
    {
      "q": "竖方向的四个特征，在这个例子里是多少？",
      "opts": [
        "0.2 1.0 0.2 1.0",
        "0.8 1.0 0.2 0.5",
        "0.2 1.0 0.8 1.0"
      ],
      "a": 0,
      "why": "X、O 在竖方向都只有 1 颗、2 个活口。"
    }
  ],
  "fill": [
    {
      "ask": "横方向我方连子数归一化",
      "code": "x[0] = mine / ____.0;",
      "answers": [
        "5"
      ],
      "hint": "最多 5 颗"
    },
    {
      "ask": "横方向我方活口数归一化",
      "code": "x[1] = myopen / ____.0;",
      "answers": [
        "2"
      ],
      "hint": "最多 2 个活口"
    },
    {
      "ask": "竖方向“对方连子”的下标",
      "code": "x[____]",
      "answers": [
        "6"
      ],
      "hint": "竖方向是 4~7，第三个是对方连子"
    },
    {
      "ask": "捺方向的起始下标",
      "code": "x[____]",
      "answers": [
        "12"
      ],
      "hint": "横 0、竖 4、撇 8、捺 12"
    },
    {
      "ask": "计算 (7,8) 的特征",
      "code": "make_features(board, 7, 8, ____, x);",
      "answers": [
        "BLACK"
      ],
      "hint": "从 X 的角度看"
    },
    {
      "ask": "特征总数",
      "code": "#define FEATURE_N ____",
      "answers": [
        "16"
      ],
      "hint": "4 × 4"
    }
  ],
  "program": {
    "title": "把 (7,8) 的 16 个特征按四个方向打印出来",
    "note": "右侧点任意空位，会看到四个方向各自的连子、活口和这一格完整的 16 个数。",
    "scene": "features",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"features.h\"               // 使用 make_features 和 FEATURE_N\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：把一个候选点变成 16 个数\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    double x[FEATURE_N];            // 用来装 16 个特征\n\n    clear_board(board);             // 先把棋盘清空\n    drop_stone(board, 7, 5, BLACK); // X 放在 (7,5)\n    drop_stone(board, 7, 6, BLACK); // X 放在 (7,6)\n    drop_stone(board, 7, 7, BLACK); // X 放在 (7,7)\n    drop_stone(board, 6, 6, WHITE); // O 放在 (6,6)\n    drop_stone(board, 8, 6, WHITE); // O 放在 (8,6)\n\n    make_features(board, 7, 8, BLACK, x); // 假设 X 在 (7,8) 落子，算 16 个特征\n\n    cout << fixed << setprecision(1); // 后面的小数都保留 1 位\n    cout << \"横: \" << x[0] << \" \" << x[1] << \" \" << x[2] << \" \" << x[3] << endl;   // 横方向的 4 个数\n    cout << \"竖: \" << x[4] << \" \" << x[5] << \" \" << x[6] << \" \" << x[7] << endl;   // 竖方向的 4 个数\n    cout << \"撇: \" << x[8] << \" \" << x[9] << \" \" << x[10] << \" \" << x[11] << endl; // 撇方向的 4 个数\n    cout << \"捺: \" << x[12] << \" \" << x[13] << \" \" << x[14] << \" \" << x[15] << endl; // 捺方向的 4 个数\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
