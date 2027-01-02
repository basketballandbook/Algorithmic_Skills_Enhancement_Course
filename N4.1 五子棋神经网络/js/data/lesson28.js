/* 第 28 课 · 完整人机对弈：你拿 X，网络拿 O — 功能主线版 */
(function () {
  window.LESSON_28 = {
  "id": "L28",
  "no": "第 28 课",
  "title": "完整人机对弈：你拿 X，网络拿 O",
  "desc": "输入行列 / 落子 / 判赢 / 网络应对",
  "animal": "hamster",
  "teach": {
    "pages": [
      {
        "t": "学生小组正式上场",
        "p": [
          "读书包、清棋盘、打印、你下、网络下、判赢。",
          "这些事放进一个循环，直到结束。",
          "像一场正式比赛，轮流上场。"
        ],
        "note": "读权重 → 你下 → 网络下 → 判赢。",
        "tip": "每一盘开始前，棋盘都要重新清空。",
        "board": "main"
      },
      {
        "t": "你下",
        "p": [
          "输入行号、列号，本课程从0开始。",
          "检查越界/有棋，不合法重来。",
          "像你亲自走一步棋。"
        ],
        "note": "你拿X，先下；网络拿O，后下。",
        "tip": "输入格式是“行 列”，不是“列 行”。",
        "board": "main"
      },
      {
        "t": "网络下",
        "p": [
          "找候选、拍照、打分、选最高、落子。",
          "打印它选了哪、打了多少分。",
          "像学生小组交卷。"
        ],
        "note": "网络选点 = 候选点拍照 → 小组打分 → 选最高。",
        "tip": "网络每次只选一个点。",
        "board": "main"
      },
      {
        "t": "轮流和结束",
        "p": [
          "你下完先判赢、判满；再轮到网络。",
          "网络下完也判赢、判满。",
          "三种结果：你赢、网络赢、平局。"
        ],
        "note": "每落一子：判赢 → 判满 → 换对方。",
        "tip": "判赢要放在换人之前。",
        "board": "main"
      },
      {
        "t": "怎么运行",
        "p": [
          "编译、运行、读 weights.txt。",
          "没有书包就先训练。",
          "像上场前先检查装备。"
        ],
        "note": "先编译，再运行；权重文件必须存在。",
        "tip": "没有权重文件，网络不知道怎么选点。",
        "board": "main"
      },
      {
        "t": "看它下棋时看什么",
        "p": [
          "只看局部16格照片，不会搜索。",
          "相同照片可能按顺序选。",
          "像只看一步的裁判，不是棋神。"
        ],
        "note": "一步棋感 ≠ 整盘棋力。",
        "tip": "你可以故意做活三、冲四，看它会不会堵。",
        "board": "main"
      }
    ]
  },
  "walk": {
    "lead": "这一课是完整人机对弈：你输入坐标，网络用第 27 课的选点，轮流下到分出胜负。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout、cin，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"gomoku.h\"                 // 使用棋盘、落子、判赢函数\n#include \"features.h\"               // 使用 make_features\n#include \"nn.h\"                     // 使用 Net 和 net_forward\n\nusing namespace std;                // 直接写 cout、cin、setprecision\n\n/* 神经网络选点：给每个候选点打分，选分数最高的一个 */\nstatic int network_move(Net *net, int board[SIZE][SIZE], int player, // 网络、棋盘、当前玩家\n                        int *out_r, int *out_c, double *out_score)     // 输出：坐标和分数\n{\n    int r, c, count = 0;            // 遍历坐标、候选点数量\n    int br = 7, bc = 7;             // 最好的坐标，默认天元\n    double best = -1.0;             // 目前最高分，先设成 -1\n    double x[FEATURE_N], hidden[NN_HID]; // 16 个特征、12 个隐藏输出\n\n    for (r = 0; r < SIZE; r++) {    // 遍历每一行\n        for (c = 0; c < SIZE; c++) { // 遍历每一列\n            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过\n            if (!near_stone(board, r, c)) continue; // 不是候选点就跳过\n            count++;                // 候选点数量加 1\n            make_features(board, r, c, player, x); // 算这个候选点的 16 个特征\n            double out = net_forward(net, x, hidden); // 网络给这一步打分\n            if (out > best) {       // 比目前最高还高\n                best = out;         // 更新最高分\n                br = r;             // 更新最好行号\n                bc = c;             // 更新最好列号\n            }\n        }\n    }\n\n    if (count == 0) {               // 棋盘为空，没有候选点\n        br = 7;                     // 按约定下天元\n        bc = 7;                     // 天元的列号\n        best = 0.5;                 // 给一个中间分\n    }\n\n    *out_r = br;                    // 把行号写回主程序\n    *out_c = bc;                    // 把列号写回主程序\n    *out_score = best;              // 把分数写回主程序\n    return 1;                       // 选好了\n}\n\nint main(void)                      // 主函数：人机对弈\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int r, c, ar, ac;               // 你输入的坐标、网络选出的坐标\n    double score;                   // 网络给这一步的分数\n    Net net;                        // 训练好的网络\n\n    if (!net_load(&net, \"data/weights.txt\")) { // 读取训练好的权重\n        cout << \"cannot load data/weights.txt, run train first\" << endl; // 提醒先训练\n        return 1;                   // 程序出错退出\n    }\n\n    clear_board(board);             // 清空棋盘\n    cout << \"You are X, trained network is O.\" << endl; // 说明谁执黑谁执白\n    cout << \"Enter: row col   (-1 -1 quits)\" << endl;   // 输入提示\n\n    while (1) {                     // 一直下，直到有人赢或你退出\n        print_board(board);         // 先打印当前棋盘\n\n        cout << \"Your move: \";     // 提示你输入\n        if (!(cin >> r >> c)) break; // 输入失败就结束\n        if (r == -1 && c == -1) break; // 输入 -1 -1 就退出\n        if (!drop_stone(board, r, c, BLACK)) { // 落子失败\n            cout << \"Invalid move, try again.\" << endl; // 提示重新输入\n            continue;               // 回到循环开头\n        }\n\n        if (check_win(board, r, c, BLACK)) { // 你连成五子\n            print_board(board);     // 打印最后棋盘\n            cout << \"You win!\" << endl; // 打印结果\n            break;                  // 结束游戏\n        }\n        if (board_full(board)) {    // 棋盘下满\n            print_board(board);     // 打印最后棋盘\n            cout << \"It is a draw.\" << endl; // 打印平局\n            break;                  // 结束游戏\n        }\n\n        network_move(&net, board, WHITE, &ar, &ac, &score); // 网络替白棋选点\n        drop_stone(board, ar, ac, WHITE); // 网络落子\n        cout << \"Network plays: (\" << ar << \",\" << ac << \")\" // 打印网络落点\n             << \", score = \" << fixed << setprecision(3) << score << endl; // 打印评分\n\n        if (check_win(board, ar, ac, WHITE)) { // 网络连成五子\n            print_board(board);     // 打印最后棋盘\n            cout << \"Network wins!\" << endl; // 打印结果\n            break;                  // 结束游戏\n        }\n        if (board_full(board)) {    // 棋盘下满\n            print_board(board);     // 打印最后棋盘\n            cout << \"It is a draw.\" << endl; // 打印平局\n            break;                  // 结束游戏\n        }\n    }\n\n    cout << \"Game over.\" << endl;  // 退出时也说一声\n    return 0;                       // 程序正常结束\n}\n",
        "note": "这段是完整人机对弈：你输入坐标，网络选点。"
      },
      {
        "t": "你输入并检查落子",
        "code": "        cout << \"Your move: \";     // 提示你输入\n        if (!(cin >> r >> c)) break; // 输入失败就结束\n        if (r == -1 && c == -1) break; // 输入 -1 -1 就退出\n        if (!drop_stone(board, r, c, BLACK)) { // 落子失败\n            cout << \"Invalid move, try again.\" << endl; // 提示重新输入\n            continue;               // 回到循环开头\n        }",
        "note": "输入后 <code>drop_stone</code> 检查；不合法就重新输入。"
      },
      {
        "t": "网络选点",
        "code": "            make_features(board, r, c, player, x); // 算这个候选点的 16 个特征\n            double out = net_forward(net, x, hidden); // 网络给这一步打分\n            if (out > best) {       // 比目前最高还高\n                best = out;         // 更新最高分\n                br = r;             // 更新最好行号\n                bc = c;             // 更新最好列号\n            }",
        "note": "网络用相同的候选点、特征、打分流程。"
      },
      {
        "t": "网络落子后也要判赢",
        "code": "        if (check_win(board, ar, ac, WHITE)) { // 网络连成五子\n            print_board(board);     // 打印最后棋盘\n            cout << \"Network wins!\" << endl; // 打印结果\n            break;                  // 结束游戏\n        }",
        "note": "你下完要判赢，网络下完也要判赢。",
        "tip": "网络赢了以后不要再让它继续下。"
      }
    ]
  },
  "tf": [
    {
      "q": "运行 human_vs_net.exe 之前，需要先准备好 data/weights.txt。",
      "a": true,
      "why": "程序一开始就调用 net_load 读取训练好的权重。"
    },
    {
      "q": "你拿 X，先下；训练好的网络拿 O，后下。",
      "a": true,
      "why": "程序提示 You are X, trained network is O。"
    },
    {
      "q": "你输入一个已经被占用的位置，程序会接受并覆盖它。",
      "a": false,
      "why": "drop_stone 发现已经有棋会返回 0，程序会提示重新输入。"
    },
    {
      "q": "网络选点时，是给每个候选点打分后选最高的。",
      "a": true,
      "why": "network_move 和上一课一样循环所有候选点，保留最高分。"
    },
    {
      "q": "人和网络每落一子，都要检查有没有连五、棋盘有没有满。",
      "a": true,
      "why": "每一方落子后都要判赢和判满。"
    },
    {
      "q": "只要输入权重文件，网络就一定不会输给人类。",
      "a": false,
      "why": "它只是模仿规则算法的一步棋感，能力和局限都已经看到了。"
    }
  ],
  "mc": [
    {
      "q": "程序一开始读取哪个文件？",
      "opts": [
        "index.html",
        "data/gomoku_data.txt",
        "data/weights.txt"
      ],
      "a": 2,
      "why": "net_load 读取训练好的权重。"
    },
    {
      "q": "你输入 7 7 表示？",
      "opts": [
        "第 7 行第 7 列",
        "第 7 列第 7 行",
        "下 7 颗棋"
      ],
      "a": 0,
      "why": "输入格式是“行 列”。"
    },
    {
      "q": "为什么输入 -1 -1 会退出？",
      "opts": [
        "因为棋盘里没有 -1",
        "因为程序专门判断了这一对坐标",
        "因为网络认输"
      ],
      "a": 1,
      "why": "主循环里有 r == -1 && c == -1 的判断。"
    },
    {
      "q": "网络选点的函数里，最后保留的是什么？",
      "opts": [
        "候选点数量",
        "棋盘满没满",
        "分数最高的坐标和分数"
      ],
      "a": 2,
      "why": "不断比较 out > best，保留最高分的坐标。"
    },
    {
      "q": "你落子之后，程序的正确顺序是？",
      "opts": [
        "先判赢、判满，再让网络下",
        "先让网络下，再判赢",
        "直接重开棋盘"
      ],
      "a": 0,
      "why": "你下完先检查你是否已经赢或棋盘满。"
    },
    {
      "q": "下面哪一句是对的？",
      "opts": [
        "这个网络会向前搜索三步",
        "这个网络只看候选点的 16 个局部特征",
        "这个网络一定会赢规则算法"
      ],
      "a": 1,
      "why": "它只做单点局部打分，不会搜索。"
    }
  ],
  "fill": [
    {
      "ask": "读取训练好的权重",
      "code": "if (!____(&net, \"data/weights.txt\")) {",
      "answers": [
        "net_load"
      ],
      "hint": "读取权重的函数"
    },
    {
      "ask": "读入你输入的坐标",
      "code": "if (!(____ >> r >> c)) break;",
      "answers": [
        "cin"
      ],
      "hint": "控制台输入对象"
    },
    {
      "ask": "把 X 放在你输入的位置",
      "code": "if (!drop_stone(board, r, c, ____)) {",
      "answers": [
        "BLACK"
      ],
      "hint": "黑棋常量"
    },
    {
      "ask": "让网络替白棋选点",
      "code": "network_move(&net, board, ____, &ar, &ac, &score);",
      "answers": [
        "WHITE"
      ],
      "hint": "白棋常量"
    },
    {
      "ask": "记录网络给出的分数",
      "code": "double ____;                   // 网络给这一步的分数",
      "answers": [
        "score"
      ],
      "hint": "分数变量"
    },
    {
      "ask": "检查网络有没有连成五子",
      "code": "if (____(board, ar, ac, WHITE)) {",
      "answers": [
        "check_win"
      ],
      "hint": "判赢函数"
    }
  ],
  "program": {
    "title": "人机对弈：输入行、列，和训练好的网络下一盘",
    "note": "左边是完整程序；右边你可以自己点棋盘，也可以点「运行演示」看规则算法对神经网络自动走 8 手。",
    "scene": "vs_net",
    "code": "#include <iostream>                 // 使用 cout、cin，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"gomoku.h\"                 // 使用棋盘、落子、判赢函数\n#include \"features.h\"               // 使用 make_features\n#include \"nn.h\"                     // 使用 Net 和 net_forward\n\nusing namespace std;                // 直接写 cout、cin、setprecision\n\n/* 神经网络选点：给每个候选点打分，选分数最高的一个 */\nstatic int network_move(Net *net, int board[SIZE][SIZE], int player, // 网络、棋盘、当前玩家\n                        int *out_r, int *out_c, double *out_score)     // 输出：坐标和分数\n{\n    int r, c, count = 0;            // 遍历坐标、候选点数量\n    int br = 7, bc = 7;             // 最好的坐标，默认天元\n    double best = -1.0;             // 目前最高分，先设成 -1\n    double x[FEATURE_N], hidden[NN_HID]; // 16 个特征、12 个隐藏输出\n\n    for (r = 0; r < SIZE; r++) {    // 遍历每一行\n        for (c = 0; c < SIZE; c++) { // 遍历每一列\n            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过\n            if (!near_stone(board, r, c)) continue; // 不是候选点就跳过\n            count++;                // 候选点数量加 1\n            make_features(board, r, c, player, x); // 算这个候选点的 16 个特征\n            double out = net_forward(net, x, hidden); // 网络给这一步打分\n            if (out > best) {       // 比目前最高还高\n                best = out;         // 更新最高分\n                br = r;             // 更新最好行号\n                bc = c;             // 更新最好列号\n            }\n        }\n    }\n\n    if (count == 0) {               // 棋盘为空，没有候选点\n        br = 7;                     // 按约定下天元\n        bc = 7;                     // 天元的列号\n        best = 0.5;                 // 给一个中间分\n    }\n\n    *out_r = br;                    // 把行号写回主程序\n    *out_c = bc;                    // 把列号写回主程序\n    *out_score = best;              // 把分数写回主程序\n    return 1;                       // 选好了\n}\n\nint main(void)                      // 主函数：人机对弈\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int r, c, ar, ac;               // 你输入的坐标、网络选出的坐标\n    double score;                   // 网络给这一步的分数\n    Net net;                        // 训练好的网络\n\n    if (!net_load(&net, \"data/weights.txt\")) { // 读取训练好的权重\n        cout << \"cannot load data/weights.txt, run train first\" << endl; // 提醒先训练\n        return 1;                   // 程序出错退出\n    }\n\n    clear_board(board);             // 清空棋盘\n    cout << \"You are X, trained network is O.\" << endl; // 说明谁执黑谁执白\n    cout << \"Enter: row col   (-1 -1 quits)\" << endl;   // 输入提示\n\n    while (1) {                     // 一直下，直到有人赢或你退出\n        print_board(board);         // 先打印当前棋盘\n\n        cout << \"Your move: \";     // 提示你输入\n        if (!(cin >> r >> c)) break; // 输入失败就结束\n        if (r == -1 && c == -1) break; // 输入 -1 -1 就退出\n        if (!drop_stone(board, r, c, BLACK)) { // 落子失败\n            cout << \"Invalid move, try again.\" << endl; // 提示重新输入\n            continue;               // 回到循环开头\n        }\n\n        if (check_win(board, r, c, BLACK)) { // 你连成五子\n            print_board(board);     // 打印最后棋盘\n            cout << \"You win!\" << endl; // 打印结果\n            break;                  // 结束游戏\n        }\n        if (board_full(board)) {    // 棋盘下满\n            print_board(board);     // 打印最后棋盘\n            cout << \"It is a draw.\" << endl; // 打印平局\n            break;                  // 结束游戏\n        }\n\n        network_move(&net, board, WHITE, &ar, &ac, &score); // 网络替白棋选点\n        drop_stone(board, ar, ac, WHITE); // 网络落子\n        cout << \"Network plays: (\" << ar << \",\" << ac << \")\" // 打印网络落点\n             << \", score = \" << fixed << setprecision(3) << score << endl; // 打印评分\n\n        if (check_win(board, ar, ac, WHITE)) { // 网络连成五子\n            print_board(board);     // 打印最后棋盘\n            cout << \"Network wins!\" << endl; // 打印结果\n            break;                  // 结束游戏\n        }\n        if (board_full(board)) {    // 棋盘下满\n            print_board(board);     // 打印最后棋盘\n            cout << \"It is a draw.\" << endl; // 打印平局\n            break;                  // 结束游戏\n        }\n    }\n\n    cout << \"Game over.\" << endl;  // 退出时也说一声\n    return 0;                       // 程序正常结束\n}\n"
  },
  "play": {
    "default": "net_trained_candidate",
    "options": [
      "net_untrained",
      "net_trained_candidate",
      "rule_v2"
    ],
    "label": "网络（训练后·候选点版）",
    "hint": "你拿 X，网络拿 O；试试能不能赢它。"
  }
};
})();
