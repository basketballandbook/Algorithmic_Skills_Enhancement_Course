/* 第 29 课 · 战术版：先赢、再堵、再防活四 — 功能主线版 */
(function () {
  window.LESSON_29 = {
  "id": "L29",
  "no": "第 29 课",
  "title": "战术版：先赢、再堵、再防活四",
  "desc": "战术保险 / 立即赢 / 堵五 / 防活四",
  "animal": "sandcat",
  "teach": {
    "pages": [
      {
        "t": "先装保险丝，再让小组上场",
        "p": [
          "网络先打分，但紧急情况它顾不过来。",
          "加一层战术保险：先赢、再堵、再防活四。",
          "像电路先装保险丝。"
        ],
        "note": "战术层在前，网络在后。",
        "tip": "这不是重新训练，是在网络外面加判断。",
        "board": "live4"
      },
      {
        "t": "自己能赢先赢",
        "p": [
          "先找自己下一手能连五的点。",
          "有就立刻下，不用问网络。",
          "像考试先拿最确定的分。"
        ],
        "note": "有赢点：先赢。",
        "tip": "检查的是“下一手能连五”的点。",
        "board": "five"
      },
      {
        "t": "对手能赢先堵",
        "p": [
          "没自己的赢点，就看对手有没有。",
          "一个赢点堵；两个赢点就是活四，只能堵一个。",
          "像对手要破门，先堵门。"
        ],
        "note": "对手有赢点：先堵。",
        "tip": "对手有两个赢点时，战术版也会提醒你“只能堵一个”。",
        "board": "live4"
      },
      {
        "t": "活四提前防",
        "p": [
          "没有立即赢/输，先看自己能不能做活四。",
          "再看对手能不能做活四，提前占点。",
          "像看到对方要搭桥，先把关键木头拿走。"
        ],
        "note": "自己能活四就做，对手能活四就提前堵。",
        "tip": "防活四比等活四再堵早一步，才有用。",
        "board": "live3"
      },
      {
        "t": "都没有，才问网络",
        "p": [
          "先处理紧急情况，普通局面交给学生小组。",
          "网络仍全盘扫描、选最高。",
          "像先灭火，再让小组做常规判断。"
        ],
        "note": "没有紧急威胁，网络选点。",
        "tip": "战术层和网络各管一部分。",
        "board": "live4"
      },
      {
        "t": "能解决什么，不能解决什么",
        "p": [
          "能补冲四不堵、错过赢棋、活三不防。",
          "不能解决已形成活四、双威胁、多步杀。",
          "保险丝不是万能，但能防最急的明火。"
        ],
        "note": "战术保险能补最急的漏洞，不能代替搜索。",
        "tip": "下一步可以继续加：双威胁、两步杀、向前搜索。",
        "board": "live4"
      }
    ]
  },
  "walk": {
    "lead": "smart_move 的顺序就是这课的骨架：先赢，再堵，再做活四，再防活四，最后网络。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout、cin，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"gomoku.h\"                 // 使用棋盘、落子、判赢函数\n#include \"features.h\"               // 使用 make_features\n#include \"nn.h\"                     // 使用 Net 和 net_forward\n#include \"tactics.h\"                // 使用威胁点检查函数\n\nusing namespace std;                // 直接写 cout、cin、setprecision\n\n/* 全盘版网络选点：所有空位都打分 */\nstatic int network_move_all(Net *net, int board[SIZE][SIZE], int player, // 网络、棋盘、玩家\n                            int *out_r, int *out_c, double *out_score)     // 输出：坐标和分数\n{\n    int r, c, count = 0;            // 遍历坐标、空位数量\n    int br = 7, bc = 7;             // 最好的坐标\n    double best = -1.0;             // 目前最高分\n    double x[FEATURE_N], hidden[NN_HID]; // 16 个特征、12 个隐藏输出\n\n    for (r = 0; r < SIZE; r++) {    // 每一行\n        for (c = 0; c < SIZE; c++) { // 每一列\n            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过\n            count++;                // 空位数量加 1\n            make_features(board, r, c, player, x); // 算这个空位的 16 个特征\n            double out = net_forward(net, x, hidden); // 网络给这一步打分\n            if (out > best) {       // 比目前最高还高\n                best = out;         // 更新最高分\n                br = r;             // 更新最好行号\n                bc = c;             // 更新最好列号\n            }\n        }\n    }\n\n    *out_r = br;                    // 写回坐标\n    *out_c = bc;                    // 写回坐标\n    *out_score = count ? best : 0.0; // 写回分数\n    return count;                   // 返回比较了多少个空位\n}\n\n/* 战术版选点：先赢、再堵、再防活四，最后才问网络 */\nstatic int smart_move(Net *net, int board[SIZE][SIZE], int player, // 网络、棋盘、玩家\n                      int *out_r, int *out_c, double *out_score, int *out_reason) // 结果\n{\n    int rows[225], cols[225];       // 找出来的点\n    int n;                          // 找到的数量\n    int other = 3 - player;         // 对手\n\n    n = list_winning_moves(board, player, rows, cols); // 我能马上赢吗\n    if (n > 0) {                    // 有，直接赢\n        *out_r = rows[0];           // 行号\n        *out_c = cols[0];           // 列号\n        *out_score = 1.0;           // 赢棋分数\n        *out_reason = 0;            // 原因：马上赢\n        return 1;                   // 选好了\n    }\n\n    n = list_winning_moves(board, other, rows, cols); // 对手能马上赢吗\n    if (n > 0) {                    // 有，必须堵\n        *out_r = rows[0];           // 堵第一个赢点\n        *out_c = cols[0];           // 列号\n        *out_score = 1.0;           // 打法分数\n        *out_reason = n > 1 ? 5 : 1; // 两个赢点就堵不完，标成 5\n        return 1;                   // 选好了\n    }\n\n    n = list_open_four_moves(board, player, rows, cols); // 我能形成活四吗\n    if (n > 0) {                    // 有，形成活四\n        *out_r = rows[0];           // 行号\n        *out_c = cols[0];           // 列号\n        *out_score = 1.0;           // 打法分数\n        *out_reason = 2;            // 原因：自己形成活四\n        return 1;                   // 选好了\n    }\n\n    n = list_open_four_moves(board, other, rows, cols); // 对手能形成活四吗\n    if (n > 0) {                    // 有，提前堵住这个点\n        *out_r = rows[0];           // 行号\n        *out_c = cols[0];           // 列号\n        *out_score = 1.0;           // 打法分数\n        *out_reason = 3;            // 原因：防止对手形成活四\n        return 1;                   // 选好了\n    }\n\n    network_move_all(net, board, player, out_r, out_c, out_score); // 没有紧急威胁，问网络\n    *out_reason = 4;                // 原因：网络选点\n    return 1;                       // 选好了\n}\n\nint main(void)                      // 主函数：和战术版下一盘\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int r, c, ar, ac, reason;       // 输入坐标、选点坐标、战术原因\n    double score;                   // 打分\n    Net net;                        // 训练好的网络\n\n    if (!net_load(&net, \"data/weights.txt\")) { // 读取权重\n        cout << \"cannot load data/weights.txt, run train first\" << endl; // 提示\n        return 1;                   // 出错退出\n    }\n\n    clear_board(board);             // 清空棋盘\n    cout << \"You are X, tactical network is O.\" << endl; // 说明身份\n    cout << \"Enter: row col   (-1 -1 quits)\" << endl;    // 输入提示\n\n    while (1) {                     // 一直下\n        print_board(board);         // 打印棋盘\n\n        cout << \"Your move: \";     // 提示输入\n        if (!(cin >> r >> c)) break; // 输入失败结束\n        if (r == -1 && c == -1) break; // 退出\n        if (!drop_stone(board, r, c, BLACK)) { // 落子失败\n            cout << \"Invalid move, try again.\" << endl; // 提示\n            continue;               // 重新输入\n        }\n\n        if (check_win(board, r, c, BLACK)) { // 你赢了\n            print_board(board);     // 打印最后棋盘\n            cout << \"You win!\" << endl; // 打印结果\n            break;                  // 结束\n        }\n        if (board_full(board)) {    // 平局\n            print_board(board);     // 打印最后棋盘\n            cout << \"It is a draw.\" << endl; // 打印结果\n            break;                  // 结束\n        }\n\n        smart_move(&net, board, WHITE, &ar, &ac, &score, &reason); // 战术版选点\n        drop_stone(board, ar, ac, WHITE); // 落子\n        if (reason == 0) cout << \"Smart O: win now at \"; // 马上赢\n        else if (reason == 1) cout << \"Smart O: block immediate win at \"; // 堵五\n        else if (reason == 2) cout << \"Smart O: make open four at \"; // 做活四\n        else if (reason == 3) cout << \"Smart O: prevent open four at \"; // 防活四\n        else if (reason == 5) cout << \"Smart O: block one of two wins at \"; // 两个赢点\n        else cout << \"Smart O: network move at \"; // 网络选点\n        cout << \"(\" << ar << \",\" << ac << \")\" << endl; // 打印坐标\n        if (reason == 4) cout << \"  network score = \" << fixed << setprecision(3) << score << endl; // 打印网络分数\n\n        if (check_win(board, ar, ac, WHITE)) { // 网络赢了\n            print_board(board);     // 打印最后棋盘\n            cout << \"Tactical network wins!\" << endl; // 打印结果\n            break;                  // 结束\n        }\n        if (board_full(board)) {    // 平局\n            print_board(board);     // 打印最后棋盘\n            cout << \"It is a draw.\" << endl; // 打印结果\n            break;                  // 结束\n        }\n    }\n\n    cout << \"Game over.\" << endl;  // 结束\n    return 0;                       // 正常结束\n}\n",
        "note": "这段程序先看自己能不能赢，再看对手能不能赢。"
      },
      {
        "t": "先检查自己赢、再检查对手赢",
        "code": "    n = list_winning_moves(board, player, rows, cols); // 我能马上赢吗\n    if (n > 0) {                    // 有，直接赢\n        *out_r = rows[0];           // 行号\n        *out_c = cols[0];           // 列号\n        *out_score = 1.0;           // 赢棋分数\n        *out_reason = 0;            // 原因：马上赢\n        return 1;                   // 选好了\n    }",
        "note": "能赢先赢；对手有赢点就堵。"
      },
      {
        "t": "再检查活四",
        "code": "    n = list_open_four_moves(board, player, rows, cols); // 我能形成活四吗\n    if (n > 0) {                    // 有，形成活四\n        *out_r = rows[0];           // 行号\n        *out_c = cols[0];           // 列号\n        *out_score = 1.0;           // 打法分数\n        *out_reason = 2;            // 原因：自己形成活四\n        return 1;                   // 选好了\n    }",
        "note": "然后看自己能不能做活四，对手能不能做活四。"
      },
      {
        "t": "最后才交给网络",
        "code": "    network_move_all(net, board, player, out_r, out_c, out_score); // 没有紧急威胁，问网络\n    *out_reason = 4;                // 原因：网络选点",
        "note": "四种紧急情况都没有，才调用网络选点。",
        "tip": "战术层的存在，就是不让网络在紧急局面里乱下。"
      }
    ]
  },
  "tf": [
    {
      "q": "战术版会先检查自己有没有马上连五的点。",
      "a": true,
      "why": "smart_move 一开始调用 list_winning_moves(board, player)。"
    },
    {
      "q": "如果对手有一个马上连五的点，战术版会先堵这个点。",
      "a": true,
      "why": "第二步检查对手赢点并堵掉。"
    },
    {
      "q": "如果自己可以形成活四，战术版优先做活四；如果对手可以形成活四，先防。",
      "a": true,
      "why": "第三、第四步分别检查双方活四。"
    },
    {
      "q": "对手已经形成活四、有两个赢点时，战术版能同时堵住两个。",
      "a": false,
      "why": "一手只能下一个点，两个赢点堵不完。"
    },
    {
      "q": "没有紧急威胁时，战术版会把选择交回给神经网络。",
      "a": true,
      "why": "最后调用 network_move_all，用全盘网络选点。"
    },
    {
      "q": "增加战术层需要重新训练网络权重。",
      "a": false,
      "why": "战术层是网络外面的判断，不改权重。"
    }
  ],
  "mc": [
    {
      "q": "战术版的判断顺序是什么？",
      "opts": [
        "先随机下",
        "只问网络",
        "先赢 → 再堵 → 做活四 → 防活四 → 网络"
      ],
      "a": 2,
      "why": "这是 smart_move 的顺序。"
    },
    {
      "q": "对手有一个马上连五的点，应该？",
      "opts": [
        "堵住它",
        "去下自己的棋",
        "重新训练"
      ],
      "a": 0,
      "why": "不堵的话对手下一手就赢。"
    },
    {
      "q": "对手能形成活四的点，为什么要提前堵？",
      "opts": [
        "因为活四只有一个赢点",
        "因为活四有两个赢点，形成后就堵不完",
        "因为活四不能赢"
      ],
      "a": 1,
      "why": "提前占住延伸点，不让他形成活四。"
    },
    {
      "q": "战术版什么时候才让网络选点？",
      "opts": [
        "只在第一步",
        "每一步都让网络选",
        "没有紧急赢、堵、活四情况时"
      ],
      "a": 2,
      "why": "网络是最后的普通局面选择。"
    },
    {
      "q": "战术版已经很强，下面哪项它仍然解决不了？",
      "opts": [
        "已经形成的活四",
        "对手冲四",
        "自己的赢点"
      ],
      "a": 0,
      "why": "活四两个赢点，一手堵不完。"
    },
    {
      "q": "这个战术层会不会修改网络权重？",
      "opts": [
        "会，每一手都改",
        "不会，只是外面加判断",
        "会，训练时改"
      ],
      "a": 1,
      "why": "战术层不改 217 个权重。"
    }
  ],
  "fill": [
    {
      "ask": "找自己的赢点",
      "code": "n = ____(board, player, rows, cols);",
      "answers": [
        "list_winning_moves"
      ],
      "hint": "找赢点的函数"
    },
    {
      "ask": "找对手的赢点",
      "code": "n = list_winning_moves(board, ____, rows, cols);",
      "answers": [
        "other"
      ],
      "hint": "对手变量"
    },
    {
      "ask": "找能形成活四的点",
      "code": "n = ____(board, player, rows, cols);",
      "answers": [
        "list_open_four_moves"
      ],
      "hint": "找活四点的函数"
    },
    {
      "ask": "对手有两个赢点时标记原因",
      "code": "*out_reason = n > 1 ? ____ : 1;",
      "answers": [
        "5"
      ],
      "hint": "两个赢点的原因编号"
    },
    {
      "ask": "没有紧急威胁时调用网络",
      "code": "____(net, board, player, out_r, out_c, out_score);",
      "answers": [
        "network_move_all"
      ],
      "hint": "全盘网络选点函数"
    },
    {
      "ask": "你落子后检查你赢没赢",
      "code": "if (check_win(board, r, c, ____)) {",
      "answers": [
        "BLACK"
      ],
      "hint": "黑棋常量"
    }
  ],
  "program": {
    "title": "战术版：先赢、再堵、再防活四，最后才问网络",
    "note": "右边可以直接和战术版下棋；棋盘下方有“全屏放大”，按 Esc 退出。它会打印这一手是“马上赢、堵五、防活四”还是“问网络”。",
    "scene": "vs_smart",
    "code": "#include <iostream>                 // 使用 cout、cin，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"gomoku.h\"                 // 使用棋盘、落子、判赢函数\n#include \"features.h\"               // 使用 make_features\n#include \"nn.h\"                     // 使用 Net 和 net_forward\n#include \"tactics.h\"                // 使用威胁点检查函数\n\nusing namespace std;                // 直接写 cout、cin、setprecision\n\n/* 全盘版网络选点：所有空位都打分 */\nstatic int network_move_all(Net *net, int board[SIZE][SIZE], int player, // 网络、棋盘、玩家\n                            int *out_r, int *out_c, double *out_score)     // 输出：坐标和分数\n{\n    int r, c, count = 0;            // 遍历坐标、空位数量\n    int br = 7, bc = 7;             // 最好的坐标\n    double best = -1.0;             // 目前最高分\n    double x[FEATURE_N], hidden[NN_HID]; // 16 个特征、12 个隐藏输出\n\n    for (r = 0; r < SIZE; r++) {    // 每一行\n        for (c = 0; c < SIZE; c++) { // 每一列\n            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过\n            count++;                // 空位数量加 1\n            make_features(board, r, c, player, x); // 算这个空位的 16 个特征\n            double out = net_forward(net, x, hidden); // 网络给这一步打分\n            if (out > best) {       // 比目前最高还高\n                best = out;         // 更新最高分\n                br = r;             // 更新最好行号\n                bc = c;             // 更新最好列号\n            }\n        }\n    }\n\n    *out_r = br;                    // 写回坐标\n    *out_c = bc;                    // 写回坐标\n    *out_score = count ? best : 0.0; // 写回分数\n    return count;                   // 返回比较了多少个空位\n}\n\n/* 战术版选点：先赢、再堵、再防活四，最后才问网络 */\nstatic int smart_move(Net *net, int board[SIZE][SIZE], int player, // 网络、棋盘、玩家\n                      int *out_r, int *out_c, double *out_score, int *out_reason) // 结果\n{\n    int rows[225], cols[225];       // 找出来的点\n    int n;                          // 找到的数量\n    int other = 3 - player;         // 对手\n\n    n = list_winning_moves(board, player, rows, cols); // 我能马上赢吗\n    if (n > 0) {                    // 有，直接赢\n        *out_r = rows[0];           // 行号\n        *out_c = cols[0];           // 列号\n        *out_score = 1.0;           // 赢棋分数\n        *out_reason = 0;            // 原因：马上赢\n        return 1;                   // 选好了\n    }\n\n    n = list_winning_moves(board, other, rows, cols); // 对手能马上赢吗\n    if (n > 0) {                    // 有，必须堵\n        *out_r = rows[0];           // 堵第一个赢点\n        *out_c = cols[0];           // 列号\n        *out_score = 1.0;           // 打法分数\n        *out_reason = n > 1 ? 5 : 1; // 两个赢点就堵不完，标成 5\n        return 1;                   // 选好了\n    }\n\n    n = list_open_four_moves(board, player, rows, cols); // 我能形成活四吗\n    if (n > 0) {                    // 有，形成活四\n        *out_r = rows[0];           // 行号\n        *out_c = cols[0];           // 列号\n        *out_score = 1.0;           // 打法分数\n        *out_reason = 2;            // 原因：自己形成活四\n        return 1;                   // 选好了\n    }\n\n    n = list_open_four_moves(board, other, rows, cols); // 对手能形成活四吗\n    if (n > 0) {                    // 有，提前堵住这个点\n        *out_r = rows[0];           // 行号\n        *out_c = cols[0];           // 列号\n        *out_score = 1.0;           // 打法分数\n        *out_reason = 3;            // 原因：防止对手形成活四\n        return 1;                   // 选好了\n    }\n\n    network_move_all(net, board, player, out_r, out_c, out_score); // 没有紧急威胁，问网络\n    *out_reason = 4;                // 原因：网络选点\n    return 1;                       // 选好了\n}\n\nint main(void)                      // 主函数：和战术版下一盘\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int r, c, ar, ac, reason;       // 输入坐标、选点坐标、战术原因\n    double score;                   // 打分\n    Net net;                        // 训练好的网络\n\n    if (!net_load(&net, \"data/weights.txt\")) { // 读取权重\n        cout << \"cannot load data/weights.txt, run train first\" << endl; // 提示\n        return 1;                   // 出错退出\n    }\n\n    clear_board(board);             // 清空棋盘\n    cout << \"You are X, tactical network is O.\" << endl; // 说明身份\n    cout << \"Enter: row col   (-1 -1 quits)\" << endl;    // 输入提示\n\n    while (1) {                     // 一直下\n        print_board(board);         // 打印棋盘\n\n        cout << \"Your move: \";     // 提示输入\n        if (!(cin >> r >> c)) break; // 输入失败结束\n        if (r == -1 && c == -1) break; // 退出\n        if (!drop_stone(board, r, c, BLACK)) { // 落子失败\n            cout << \"Invalid move, try again.\" << endl; // 提示\n            continue;               // 重新输入\n        }\n\n        if (check_win(board, r, c, BLACK)) { // 你赢了\n            print_board(board);     // 打印最后棋盘\n            cout << \"You win!\" << endl; // 打印结果\n            break;                  // 结束\n        }\n        if (board_full(board)) {    // 平局\n            print_board(board);     // 打印最后棋盘\n            cout << \"It is a draw.\" << endl; // 打印结果\n            break;                  // 结束\n        }\n\n        smart_move(&net, board, WHITE, &ar, &ac, &score, &reason); // 战术版选点\n        drop_stone(board, ar, ac, WHITE); // 落子\n        if (reason == 0) cout << \"Smart O: win now at \"; // 马上赢\n        else if (reason == 1) cout << \"Smart O: block immediate win at \"; // 堵五\n        else if (reason == 2) cout << \"Smart O: make open four at \"; // 做活四\n        else if (reason == 3) cout << \"Smart O: prevent open four at \"; // 防活四\n        else if (reason == 5) cout << \"Smart O: block one of two wins at \"; // 两个赢点\n        else cout << \"Smart O: network move at \"; // 网络选点\n        cout << \"(\" << ar << \",\" << ac << \")\" << endl; // 打印坐标\n        if (reason == 4) cout << \"  network score = \" << fixed << setprecision(3) << score << endl; // 打印网络分数\n\n        if (check_win(board, ar, ac, WHITE)) { // 网络赢了\n            print_board(board);     // 打印最后棋盘\n            cout << \"Tactical network wins!\" << endl; // 打印结果\n            break;                  // 结束\n        }\n        if (board_full(board)) {    // 平局\n            print_board(board);     // 打印最后棋盘\n            cout << \"It is a draw.\" << endl; // 打印结果\n            break;                  // 结束\n        }\n    }\n\n    cout << \"Game over.\" << endl;  // 结束\n    return 0;                       // 正常结束\n}\n"
  }
};
})();
