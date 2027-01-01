/* 第 28 课 · 诊断：活四为什么一手堵不完 — 功能主线版 */
(function () {
  window.LESSON_28 = {
  "id": "L28",
  "no": "第 28 课",
  "title": "诊断：活四为什么一手堵不完",
  "desc": "冲四 / 活四 / 两个赢点 / 诊断",
  "animal": "pinkbear",
  "teach": {
    "pages": [
      {
        "t": "冲四一扇门，活四两扇门",
        "p": [
          "冲四：只有一个赢点，堵住就完。",
          "活四：两个赢点，一手只能关一扇门。",
          "所以活四不是“没看见”，是“关不完”。"
        ],
        "note": "冲四1个赢点，活四2个赢点。",
        "tip": "如果自己下一步就能赢，那当然先赢。",
        "board": "live4"
      },
      {
        "t": "看起来没反应",
        "p": [
          "网络堵了一个赢点，另一个还在。",
          "你从另一头连五，就觉得它没管。",
          "像门有两扇，保安只能守一扇。"
        ],
        "note": "不是没看见，是看见了也只能堵一个。",
        "tip": "全盘扫描解决“漏算”，解决不了“两个赢点”。",
        "board": "live4"
      },
      {
        "t": "别等活四才防",
        "p": [
          "活三时，先占一个延伸点。",
          "占住后，在这条线上最多冲四。",
          "像火苗刚起就灭，不要等烧到房顶。"
        ],
        "note": "防守要早一步。",
        "tip": "等活四再堵，已经晚了。",
        "board": "live3"
      },
      {
        "t": "诊断程序打印什么",
        "p": [
          "摆出X活四，数两个赢点。",
          "再看网络选哪个，只堵一个。",
          "像把火灾现场照相。"
        ],
        "note": "诊断不是改网络，而是把问题看清楚。",
        "tip": "有时候不是算法不够聪明，而是局面很难救。",
        "board": "live4"
      },
      {
        "t": "不是扫描范围问题",
        "p": [
          "全盘扫描能看到两个赢点。",
          "一手只能下一个，问题在规则。",
          "不是“没看到”，是“来不及”。"
        ],
        "note": "全盘扫描解决“看见”，不解决“两个赢点”。",
        "tip": "下一步要加战术判断。",
        "board": "live4"
      },
      {
        "t": "改进方向：战术保险",
        "p": [
          "先赢→再堵→再防活四→最后问网络。",
          "网络负责普通，战术负责紧急。",
          "像先灭火，再让小组做常规判断。"
        ],
        "note": "下一课：先赢、再堵、再防活四。",
        "tip": "这叫“战术层 + 网络”，不是纯网络。",
        "board": "live4"
      }
    ]
  },
  "walk": {
    "lead": "这个程序只做诊断：数出两个赢点，再看网络选了哪一个。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"gomoku.h\"                 // 使用棋盘、落子、判赢函数\n#include \"tactics.h\"                // 使用威胁点检查函数\n#include \"features.h\"               // 使用 make_features\n#include \"nn.h\"                     // 使用 Net 和 net_forward\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：分析“活四为什么堵不住”\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int xr[225], xc[225], orow[225], ocol[225]; // X、O 的赢点\n    int nx, no;                     // X、O 各有多少个马上赢的点\n    int r, c, br = 7, bc = 7;       // 遍历坐标、网络选点\n    double best = -1.0, out;        // 网络最高分、当前分数\n    double x[FEATURE_N], hidden[NN_HID]; // 16 个特征、12 个隐藏输出\n    Net net;                        // 训练好的网络\n\n    clear_board(board);             // 清空棋盘\n    drop_stone(board, 7, 5, BLACK); // X 在 (7,5)\n    drop_stone(board, 7, 6, BLACK); // X 在 (7,6)\n    drop_stone(board, 7, 7, BLACK); // X 在 (7,7)\n    drop_stone(board, 7, 8, BLACK); // X 在 (7,8)，横着四颗\n    drop_stone(board, 6, 6, WHITE); // O 在 (6,6)\n    drop_stone(board, 8, 6, WHITE); // O 在 (8,6)\n\n    nx = list_winning_moves(board, BLACK, xr, xc); // 找 X 马上能赢的点\n    no = list_winning_moves(board, WHITE, orow, ocol); // 找 O 马上能赢的点\n    cout << \"X immediate winning points: \" << nx << endl; // 打印 X 的赢点数量\n    for (int i = 0; i < nx; i++)    // 逐个打印 X 的赢点\n        cout << \"  (\" << xr[i] << \",\" << xc[i] << \")\" << endl; // 打印坐标\n    cout << \"O immediate winning points: \" << no << endl; // 打印 O 的赢点数量\n\n    if (!net_load(&net, \"data/weights.txt\")) { // 读取训练好的网络\n        cout << \"cannot load data/weights.txt, run train first\" << endl; // 读不到就提示\n        return 1;                   // 出错退出\n    }\n\n    for (r = 0; r < SIZE; r++) {    // 遍历每一行\n        for (c = 0; c < SIZE; c++) { // 遍历每一列\n            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过\n            make_features(board, r, c, WHITE, x); // 算全盘版的 16 个特征\n            out = net_forward(&net, x, hidden); // 网络给这个空位打分\n            if (out > best) {       // 分数比目前最高还高\n                best = out;         // 记下最高分\n                br = r;             // 记下最好的行号\n                bc = c;             // 记下最好的列号\n            }\n        }\n    }\n\n    cout << fixed << setprecision(3); // 输出保留 3 位小数\n    cout << \"Network (O) picks (\" << br << \",\" << bc // 打印网络选点\n         << \"), score = \" << best << endl; // 打印分数\n    if (nx >= 2) {                  // X 有两个赢点\n        cout << \"X has two winning points: O can only block one.\" << endl; // 说明堵不完\n        cout << \"After O blocks one, X wins at the other.\" << endl; // 说明结果\n    }\n    return 0;                       // 程序正常结束\n}\n",
        "note": "它先找 X 的赢点，再找 O 的赢点，最后打印网络选择。"
      },
      {
        "t": "找马上能赢的点",
        "code": "    nx = list_winning_moves(board, BLACK, xr, xc); // 找 X 马上能赢的点\n    no = list_winning_moves(board, WHITE, orow, ocol); // 找 O 马上能赢的点",
        "note": "找马上能赢的点：尝试每一个空位，下这里能连五就记下来。"
      },
      {
        "t": "数出两个赢点",
        "code": "    cout << \"X immediate winning points: \" << nx << endl; // 打印 X 的赢点数量\n    for (int i = 0; i < nx; i++)    // 逐个打印 X 的赢点\n        cout << \"  (\" << xr[i] << \",\" << xc[i] << \")\" << endl; // 打印坐标",
        "note": "X 的活四会出现两个赢点，这就是一手堵不完的原因。"
      },
      {
        "t": "看网络怎么选",
        "code": "            make_features(board, r, c, WHITE, x); // 算全盘版的 16 个特征\n            out = net_forward(&net, x, hidden); // 网络给这个空位打分",
        "note": "网络仍然在全部空位里选最高分；它选到一个赢点，另一个还在。",
        "tip": "这就是“堵了但没堵完”。"
      }
    ]
  },
  "tf": [
    {
      "q": "冲四只有 1 个马上能连五的点，活四有 2 个。",
      "a": true,
      "why": "冲四一头被堵，活四两头都空。"
    },
    {
      "q": "对手形成活四后，如果我方下一手占一个赢点，就能防住另一个。",
      "a": false,
      "why": "另一个赢点还在，对方下一手就能从另一头连五。"
    },
    {
      "q": "全盘扫描能解决活四问题，因为所有赢点都会被看到。",
      "a": false,
      "why": "看到两个赢点也一手只能占一个，规则上无法同时堵。"
    },
    {
      "q": "防守活四的关键时机，其实在对手只有活三的时候。",
      "a": true,
      "why": "活三时提前占一个延伸点，就能阻止活四。"
    },
    {
      "q": "如果 X 已经活四，O 无论用网络还是规则算法，都无法在一手内堵住两个赢点。",
      "a": true,
      "why": "一手只能落一个子。"
    },
    {
      "q": "战术保险的思路是：能赢先赢，不能赢就先堵对手能赢的点。",
      "a": true,
      "why": "这是下一课改进的顺序。"
    }
  ],
  "mc": [
    {
      "q": "活四有几个马上能连五的赢点？",
      "opts": [
        "1 个",
        "2 个",
        "5 个"
      ],
      "a": 1,
      "why": "活四两头都空，有两个赢点。"
    },
    {
      "q": "为什么网络不能同时堵住活四的两个赢点？",
      "opts": [
        "因为棋盘不够大",
        "因为网络不会算分",
        "因为一手只能下一个子"
      ],
      "a": 2,
      "why": "规则决定了一手只能占一个点。"
    },
    {
      "q": "要防止对手形成活四，应该更早关注什么？",
      "opts": [
        "对手的活三",
        "自己的第一步",
        "棋盘大小"
      ],
      "a": 0,
      "why": "活三可以提前占住一个延伸点。"
    },
    {
      "q": "诊断程序打印 X immediate winning points 是为了？",
      "opts": [
        "统计训练准确率",
        "数出 X 有几个马上能赢的点",
        "统计网络权重"
      ],
      "a": 1,
      "why": "它用 list_winning_moves 找赢点。"
    },
    {
      "q": "全盘版网络在这道题里能做什么？",
      "opts": [
        "重新训练自己",
        "一手堵两个点",
        "把所有空位都纳入评分"
      ],
      "a": 2,
      "why": "全盘扫描只改变评分范围。"
    },
    {
      "q": "下一课的改进方向是？",
      "opts": [
        "给网络加战术保险",
        "把棋盘缩小",
        "删掉神经网络"
      ],
      "a": 0,
      "why": "先战术判断，再问网络。"
    }
  ],
  "fill": [
    {
      "ask": "找马上能赢的点",
      "code": "nx = ____(board, BLACK, xr, xc);",
      "answers": [
        "list_winning_moves"
      ],
      "hint": "找赢点的函数"
    },
    {
      "ask": "跳过有棋的格子",
      "code": "if (board[r][c] != ____) continue;",
      "answers": [
        "EMPTY"
      ],
      "hint": "空位常量"
    },
    {
      "ask": "X 在 (7,8) 放黑棋",
      "code": "drop_stone(board, 7, 8, ____);",
      "answers": [
        "BLACK"
      ],
      "hint": "黑棋常量"
    },
    {
      "ask": "X 有两个赢点",
      "code": "if (nx >= ____) {",
      "answers": [
        "2"
      ],
      "hint": "活四有两个赢点"
    },
    {
      "ask": "读取训练好的网络",
      "code": "if (!____(&net, \"data/weights.txt\")) {",
      "answers": [
        "net_load"
      ],
      "hint": "读取权重函数"
    },
    {
      "ask": "打印 X 的赢点数量",
      "code": "cout << \"X immediate winning points: \" << ____ << endl;",
      "answers": [
        "nx"
      ],
      "hint": "X 赢点数量变量"
    }
  ],
  "program": {
    "title": "诊断：活四有两个赢点，网络只能堵一个",
    "note": "右边会画出 X 的活四和两个马上能赢的点；网络选了其中一个，另一个仍然存在。",
    "scene": "threat_diag",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"gomoku.h\"                 // 使用棋盘、落子、判赢函数\n#include \"tactics.h\"                // 使用威胁点检查函数\n#include \"features.h\"               // 使用 make_features\n#include \"nn.h\"                     // 使用 Net 和 net_forward\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：分析“活四为什么堵不住”\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int xr[225], xc[225], orow[225], ocol[225]; // X、O 的赢点\n    int nx, no;                     // X、O 各有多少个马上赢的点\n    int r, c, br = 7, bc = 7;       // 遍历坐标、网络选点\n    double best = -1.0, out;        // 网络最高分、当前分数\n    double x[FEATURE_N], hidden[NN_HID]; // 16 个特征、12 个隐藏输出\n    Net net;                        // 训练好的网络\n\n    clear_board(board);             // 清空棋盘\n    drop_stone(board, 7, 5, BLACK); // X 在 (7,5)\n    drop_stone(board, 7, 6, BLACK); // X 在 (7,6)\n    drop_stone(board, 7, 7, BLACK); // X 在 (7,7)\n    drop_stone(board, 7, 8, BLACK); // X 在 (7,8)，横着四颗\n    drop_stone(board, 6, 6, WHITE); // O 在 (6,6)\n    drop_stone(board, 8, 6, WHITE); // O 在 (8,6)\n\n    nx = list_winning_moves(board, BLACK, xr, xc); // 找 X 马上能赢的点\n    no = list_winning_moves(board, WHITE, orow, ocol); // 找 O 马上能赢的点\n    cout << \"X immediate winning points: \" << nx << endl; // 打印 X 的赢点数量\n    for (int i = 0; i < nx; i++)    // 逐个打印 X 的赢点\n        cout << \"  (\" << xr[i] << \",\" << xc[i] << \")\" << endl; // 打印坐标\n    cout << \"O immediate winning points: \" << no << endl; // 打印 O 的赢点数量\n\n    if (!net_load(&net, \"data/weights.txt\")) { // 读取训练好的网络\n        cout << \"cannot load data/weights.txt, run train first\" << endl; // 读不到就提示\n        return 1;                   // 出错退出\n    }\n\n    for (r = 0; r < SIZE; r++) {    // 遍历每一行\n        for (c = 0; c < SIZE; c++) { // 遍历每一列\n            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过\n            make_features(board, r, c, WHITE, x); // 算全盘版的 16 个特征\n            out = net_forward(&net, x, hidden); // 网络给这个空位打分\n            if (out > best) {       // 分数比目前最高还高\n                best = out;         // 记下最高分\n                br = r;             // 记下最好的行号\n                bc = c;             // 记下最好的列号\n            }\n        }\n    }\n\n    cout << fixed << setprecision(3); // 输出保留 3 位小数\n    cout << \"Network (O) picks (\" << br << \",\" << bc // 打印网络选点\n         << \"), score = \" << best << endl; // 打印分数\n    if (nx >= 2) {                  // X 有两个赢点\n        cout << \"X has two winning points: O can only block one.\" << endl; // 说明堵不完\n        cout << \"After O blocks one, X wins at the other.\" << endl; // 说明结果\n    }\n    return 0;                       // 程序正常结束\n}\n"
  }
};
})();
