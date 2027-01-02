/* 第 29 课 · 改进：全部空位都打分，训练完再下一盘 — 功能主线版 */
(function () {
  window.LESSON_29 = {
  "id": "L29",
  "no": "第 29 课",
  "title": "改进：全部空位都打分，训练完再下一盘",
  "desc": "全盘扫描 / 训练用时 / 训练后下棋",
  "animal": "bluefox",
  "teach": {
    "pages": [
      {
        "t": "旧版只拍附近",
        "p": [
          "旧版只给棋子附近2格的空位拍照。",
          "远处空位连照片都不拍。",
          "像裁判只看围在棋盘中间的棋。"
        ],
        "note": "旧版：只看棋子附近2格的空位。",
        "tip": "候选点过滤会让选点范围变小。",
        "board": "main"
      },
      {
        "t": "新版所有空位都拍",
        "p": [
          "只要空着就拍、打分。",
          "第一手后224个空位都进比较。",
          "不再漏远处。"
        ],
        "note": "新版：所有空位都拍照片。",
        "tip": "比较的点更多，计算量也更大。",
        "board": "main"
      },
      {
        "t": "选法没变",
        "p": [
          "还是每个拍16格照片、打分、选最高。",
          "只是拍的照片变多。",
          "像从看40张照片变成看224张。"
        ],
        "note": "扫描所有空位 → 逐个拍照 → 选最高。",
        "tip": "范围变大，选法没变。",
        "board": "main"
      },
      {
        "t": "训练数据没变",
        "p": [
          "学生小组以前只学过附近候选的照片。",
          "远处空位很多仍是“四周全空”的照片，看不出距离。",
          "全盘扫描不等于变聪明。"
        ],
        "note": "改的是拍照范围，不是训练题。",
        "tip": "要真正变强，还得让照片和训练覆盖更多局面。",
        "board": "main"
      },
      {
        "t": "训练80轮要多久",
        "p": [
          "右边现场训练、计时、下棋。",
          "电脑快慢不同。",
          "不是加载书包，是现场重新做一遍。"
        ],
        "note": "先训练，再看用时，再下棋。",
        "tip": "不是加载 weights.txt，而是当场重新训练。",
        "board": "main"
      },
      {
        "t": "训练完直接下",
        "p": [
          "你拿X，网络拿O。",
          "每步打印比较了多少空位。",
          "观察它会不会堵四、会不会选远点。"
        ],
        "note": "训练完自动出现棋局。",
        "tip": "如果效果不理想，问题可能在照片、答案和小组。",
        "board": "main"
      }
    ]
  },
  "walk": {
    "lead": "这课的核心改动只有一处：把“只算附近 2 格”改成“所有空位都算”。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout、cin，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"gomoku.h\"                 // 使用棋盘、落子、判赢函数\n#include \"features.h\"               // 使用 make_features\n#include \"nn.h\"                     // 使用 Net 和 net_forward\n\nusing namespace std;                // 直接写 cout、cin、setprecision\n\n/* 全盘版：给所有空位打分，不再只看棋子附近 2 格 */\nstatic int network_move_all(Net *net, int board[SIZE][SIZE], int player, // 网络、棋盘、当前玩家\n                            int *out_r, int *out_c, double *out_score)     // 输出：坐标和分数\n{\n    int r, c, count = 0;            // 遍历坐标、空位数量\n    int br = 7, bc = 7;             // 最好的坐标，默认天元\n    double best = -1.0;             // 目前最高分\n    double x[FEATURE_N], hidden[NN_HID]; // 16 个特征、12 个隐藏输出\n\n    for (r = 0; r < SIZE; r++) {    // 遍历每一行\n        for (c = 0; c < SIZE; c++) { // 遍历每一列\n            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过\n            count++;                // 空位数量加 1\n            make_features(board, r, c, player, x); // 算这个空位的 16 个特征\n            double out = net_forward(net, x, hidden); // 网络给这一步打分\n            if (out > best) {       // 比目前最高还高\n                best = out;         // 更新最高分\n                br = r;             // 更新最好行号\n                bc = c;             // 更新最好列号\n            }\n        }\n    }\n\n    if (count == 0) {               // 棋盘下满，没有空位\n        br = 7;                     // 返回一个合法坐标\n        bc = 7;                     // 列号\n        best = 0.0;                 // 分数\n    }\n\n    *out_r = br;                    // 把行号写回主程序\n    *out_c = bc;                    // 把列号写回主程序\n    *out_score = best;              // 把分数写回主程序\n    return count;                   // 返回比较了多少个空位\n}\n\nint main(void)                      // 主函数：人机对弈\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int r, c, ar, ac, checked;      // 你输入的坐标、网络选出的坐标、空位数量\n    double score;                   // 网络给这一步的分数\n    Net net;                        // 训练好的网络\n\n    if (!net_load(&net, \"data/weights.txt\")) { // 读取训练好的权重\n        cout << \"cannot load data/weights.txt, run train first\" << endl; // 提醒先训练\n        return 1;                   // 程序出错退出\n    }\n\n    clear_board(board);             // 清空棋盘\n    cout << \"You are X, trained network is O.\" << endl; // 说明谁执黑谁执白\n    cout << \"Full-board version: every empty point is scored.\" << endl; // 说明这是全盘版\n    cout << \"Enter: row col   (-1 -1 quits)\" << endl;   // 输入提示\n\n    while (1) {                     // 一直下，直到有人赢或你退出\n        print_board(board);         // 先打印当前棋盘\n\n        cout << \"Your move: \";     // 提示你输入\n        if (!(cin >> r >> c)) break; // 输入失败就结束\n        if (r == -1 && c == -1) break; // 输入 -1 -1 就退出\n        if (!drop_stone(board, r, c, BLACK)) { // 落子失败\n            cout << \"Invalid move, try again.\" << endl; // 提示重新输入\n            continue;               // 回到循环开头\n        }\n\n        if (check_win(board, r, c, BLACK)) { // 你连成五子\n            print_board(board);     // 打印最后棋盘\n            cout << \"You win!\" << endl; // 打印结果\n            break;                  // 结束游戏\n        }\n        if (board_full(board)) {    // 棋盘下满\n            print_board(board);     // 打印最后棋盘\n            cout << \"It is a draw.\" << endl; // 打印平局\n            break;                  // 结束游戏\n        }\n\n        checked = network_move_all(&net, board, WHITE, &ar, &ac, &score); // 网络选点\n        drop_stone(board, ar, ac, WHITE); // 网络落子\n        cout << \"Network plays: (\" << ar << \",\" << ac << \")\" // 打印网络落点\n             << \", score = \" << fixed << setprecision(3) << score // 打印评分\n             << \", empty points checked = \" << checked << endl; // 打印检查了多少空位\n\n        if (check_win(board, ar, ac, WHITE)) { // 网络连成五子\n            print_board(board);     // 打印最后棋盘\n            cout << \"Network wins!\" << endl; // 打印结果\n            break;                  // 结束游戏\n        }\n        if (board_full(board)) {    // 棋盘下满\n            print_board(board);     // 打印最后棋盘\n            cout << \"It is a draw.\" << endl; // 打印平局\n            break;                  // 结束游戏\n        }\n    }\n\n    cout << \"Game over.\" << endl;  // 退出时也说一声\n    return 0;                       // 程序正常结束\n}\n",
        "note": "这段程序只改了一处：把“只看附近”改成“所有空位都算”。"
      },
      {
        "t": "遍历全部空位",
        "code": "    for (r = 0; r < SIZE; r++) {    // 遍历每一行\n        for (c = 0; c < SIZE; c++) { // 遍历每一列\n            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过\n            count++;                // 空位数量加 1",
        "note": "只跳过有棋的格子，所有空位都进入后面的打分。"
      },
      {
        "t": "空位也要打分",
        "code": "            make_features(board, r, c, player, x); // 算这个空位的 16 个特征\n            double out = net_forward(net, x, hidden); // 网络给这一步打分\n            if (out > best) {       // 比目前最高还高\n                best = out;         // 更新最高分\n                br = r;             // 更新最好行号\n                bc = c;             // 更新最好列号\n            }",
        "note": "选法没有变，仍然是选输出最高的点。"
      },
      {
        "t": "打印检查了多少空位",
        "code": "        cout << \"Network plays: (\" << ar << \",\" << ac << \")\" // 打印网络落点\n             << \", score = \" << fixed << setprecision(3) << score // 打印评分\n             << \", empty points checked = \" << checked << endl; // 打印检查了多少空位",
        "note": "全盘版会明确告诉你，这一手比较了多少个空位。"
      }
    ]
  },
  "tf": [
    {
      "q": "全盘版会把所有空位都送进网络打分，不再用 near_stone 过滤。",
      "a": true,
      "why": "循环里只跳过有棋的格子，不再判断附近有没有棋子。"
    },
    {
      "q": "旧版只给已有棋子附近 2 格以内的空位打分。",
      "a": true,
      "why": "旧版 network_move 里有 near_stone 检查。"
    },
    {
      "q": "把候选点改成全部空位，就相当于自动重新训练了网络。",
      "a": false,
      "why": "改扫描范围不等于改训练数据；训练数据还是原来的。"
    },
    {
      "q": "远空位的特征网络在训练时基本没见过。",
      "a": true,
      "why": "旧训练数据只收棋子附近的候选点。"
    },
    {
      "q": "全盘版一定比旧版更聪明，因为它检查的点更多。",
      "a": false,
      "why": "检查点更多不代表模型就更好；特征和训练数据也很重要。"
    },
    {
      "q": "训练页面会显示这次训练用了多少秒。",
      "a": true,
      "why": "训练用时会在训练面板里显示。"
    }
  ],
  "mc": [
    {
      "q": "这一课的全盘版怎么选点？",
      "opts": [
        "所有空位都打分，选最高",
        "只算棋子附近 2 格",
        "只看天元"
      ],
      "a": 0,
      "why": "全盘版去掉了 near_stone 过滤。"
    },
    {
      "q": "旧版会跳过下面哪种空位？",
      "opts": [
        "有棋的格子",
        "离任何棋子都超过 2 格的空位",
        "棋盘边缘的空位"
      ],
      "a": 1,
      "why": "旧版要求附近 2 格内有棋子。"
    },
    {
      "q": "为什么全盘版不一定更强？",
      "opts": [
        "因为网络不能打分",
        "因为空位变少了",
        "训练数据还是旧的候选点，远处特征没见过"
      ],
      "a": 2,
      "why": "扫描范围变了，但训练数据没有变。"
    },
    {
      "q": "训练面板里新显示的是什么？",
      "opts": [
        "训练用时",
        "对手的胜率",
        "棋盘边长"
      ],
      "a": 0,
      "why": "训练完成后会显示这次训练用了多少秒。"
    },
    {
      "q": "训练完成后，新演示会自动出现什么？",
      "opts": [
        "代码编辑器",
        "棋局页面",
        "地图"
      ],
      "a": 1,
      "why": "训练完自动进入全盘版人机对弈。"
    },
    {
      "q": "全盘版选点时，程序返回的 check 是什么？",
      "opts": [
        "训练用了多少秒",
        "网络赢了几盘",
        "这一手比较了多少个空位"
      ],
      "a": 2,
      "why": "check 返回空位数量。"
    }
  ],
  "fill": [
    {
      "ask": "跳过有棋的格子",
      "code": "if (board[r][c] != ____) continue;",
      "answers": [
        "EMPTY"
      ],
      "hint": "空位常量"
    },
    {
      "ask": "给空位打分",
      "code": "double out = ____(net, x, hidden);",
      "answers": [
        "net_forward"
      ],
      "hint": "前向计算函数"
    },
    {
      "ask": "保留最高分",
      "code": "if (out > ____) {",
      "answers": [
        "best"
      ],
      "hint": "目前最高分变量"
    },
    {
      "ask": "调用全盘版选点函数",
      "code": "checked = ____(&net, board, WHITE, &ar, &ac, &score);",
      "answers": [
        "network_move_all"
      ],
      "hint": "全盘选点函数名"
    },
    {
      "ask": "打印检查了多少空位",
      "code": "<< \", empty points checked = \" << ____ << endl;",
      "answers": [
        "checked"
      ],
      "hint": "记录空位数量的变量"
    },
    {
      "ask": "遍历棋盘边长",
      "code": "for (r = 0; r < ____; r++) {",
      "answers": [
        "SIZE"
      ],
      "hint": "棋盘边长常量"
    }
  ],
  "program": {
    "title": "全盘版：每个空位都算分，训练完下一盘",
    "note": "左边是全盘版完整程序；右边先训练 80 轮并显示用时，训练完自动出现棋局，你可以直接点棋盘下。",
    "scene": "train_play",
    "code": "#include <iostream>                 // 使用 cout、cin，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"gomoku.h\"                 // 使用棋盘、落子、判赢函数\n#include \"features.h\"               // 使用 make_features\n#include \"nn.h\"                     // 使用 Net 和 net_forward\n\nusing namespace std;                // 直接写 cout、cin、setprecision\n\n/* 全盘版：给所有空位打分，不再只看棋子附近 2 格 */\nstatic int network_move_all(Net *net, int board[SIZE][SIZE], int player, // 网络、棋盘、当前玩家\n                            int *out_r, int *out_c, double *out_score)     // 输出：坐标和分数\n{\n    int r, c, count = 0;            // 遍历坐标、空位数量\n    int br = 7, bc = 7;             // 最好的坐标，默认天元\n    double best = -1.0;             // 目前最高分\n    double x[FEATURE_N], hidden[NN_HID]; // 16 个特征、12 个隐藏输出\n\n    for (r = 0; r < SIZE; r++) {    // 遍历每一行\n        for (c = 0; c < SIZE; c++) { // 遍历每一列\n            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过\n            count++;                // 空位数量加 1\n            make_features(board, r, c, player, x); // 算这个空位的 16 个特征\n            double out = net_forward(net, x, hidden); // 网络给这一步打分\n            if (out > best) {       // 比目前最高还高\n                best = out;         // 更新最高分\n                br = r;             // 更新最好行号\n                bc = c;             // 更新最好列号\n            }\n        }\n    }\n\n    if (count == 0) {               // 棋盘下满，没有空位\n        br = 7;                     // 返回一个合法坐标\n        bc = 7;                     // 列号\n        best = 0.0;                 // 分数\n    }\n\n    *out_r = br;                    // 把行号写回主程序\n    *out_c = bc;                    // 把列号写回主程序\n    *out_score = best;              // 把分数写回主程序\n    return count;                   // 返回比较了多少个空位\n}\n\nint main(void)                      // 主函数：人机对弈\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int r, c, ar, ac, checked;      // 你输入的坐标、网络选出的坐标、空位数量\n    double score;                   // 网络给这一步的分数\n    Net net;                        // 训练好的网络\n\n    if (!net_load(&net, \"data/weights.txt\")) { // 读取训练好的权重\n        cout << \"cannot load data/weights.txt, run train first\" << endl; // 提醒先训练\n        return 1;                   // 程序出错退出\n    }\n\n    clear_board(board);             // 清空棋盘\n    cout << \"You are X, trained network is O.\" << endl; // 说明谁执黑谁执白\n    cout << \"Full-board version: every empty point is scored.\" << endl; // 说明这是全盘版\n    cout << \"Enter: row col   (-1 -1 quits)\" << endl;   // 输入提示\n\n    while (1) {                     // 一直下，直到有人赢或你退出\n        print_board(board);         // 先打印当前棋盘\n\n        cout << \"Your move: \";     // 提示你输入\n        if (!(cin >> r >> c)) break; // 输入失败就结束\n        if (r == -1 && c == -1) break; // 输入 -1 -1 就退出\n        if (!drop_stone(board, r, c, BLACK)) { // 落子失败\n            cout << \"Invalid move, try again.\" << endl; // 提示重新输入\n            continue;               // 回到循环开头\n        }\n\n        if (check_win(board, r, c, BLACK)) { // 你连成五子\n            print_board(board);     // 打印最后棋盘\n            cout << \"You win!\" << endl; // 打印结果\n            break;                  // 结束游戏\n        }\n        if (board_full(board)) {    // 棋盘下满\n            print_board(board);     // 打印最后棋盘\n            cout << \"It is a draw.\" << endl; // 打印平局\n            break;                  // 结束游戏\n        }\n\n        checked = network_move_all(&net, board, WHITE, &ar, &ac, &score); // 网络选点\n        drop_stone(board, ar, ac, WHITE); // 网络落子\n        cout << \"Network plays: (\" << ar << \",\" << ac << \")\" // 打印网络落点\n             << \", score = \" << fixed << setprecision(3) << score // 打印评分\n             << \", empty points checked = \" << checked << endl; // 打印检查了多少空位\n\n        if (check_win(board, ar, ac, WHITE)) { // 网络连成五子\n            print_board(board);     // 打印最后棋盘\n            cout << \"Network wins!\" << endl; // 打印结果\n            break;                  // 结束游戏\n        }\n        if (board_full(board)) {    // 棋盘下满\n            print_board(board);     // 打印最后棋盘\n            cout << \"It is a draw.\" << endl; // 打印平局\n            break;                  // 结束游戏\n        }\n    }\n\n    cout << \"Game over.\" << endl;  // 退出时也说一声\n    return 0;                       // 程序正常结束\n}\n"
  },
  "play": {
    "default": "net_trained_all",
    "options": [
      "net_trained_candidate",
      "net_trained_all",
      "rule_v2"
    ],
    "label": "网络（训练后·全盘版）",
    "hint": "下一手离棋子远一点，看候选点版和全盘版谁会发现。"
  }
};
})();
