/* 第 8 课 · 规则算法升级：把优先级写进程序 — 功能主线版 */
(function () {
  window.LESSON_08 = {
  "id": "L08",
  "no": "第 8 课",
  "title": "规则算法升级：把优先级写进程序",
  "desc": "list_winning_moves / list_open_four_moves / heuristic_move / 层内打分",
  "animal": "sandcat",
  "teach": {
    "pages": [
      {
        "t": "把四层顺序写进 heuristic_move",
        "p": [
          "规则老师 v2 不再只算一个总分，而是先按四层顺序找“这一层有没有棋”。",
          "顺序：自己马上赢 → 对手马上赢 → 自己做活四 → 对手做活四 → 回原软打分。",
          "哪一层先找到点，就停在哪一层；同一层里再用原软打分选最高。"
        ],
        "note": "先找层，再在层里选点。",
        "tip": "层与层之间是硬顺序；层里面才是分数比较。",
        "board": "main"
      },
      {
        "t": "第 1、2 层：先找马上连五的点",
        "p": [
          "list_winning_moves 把 player 假设放到每个候选点，看是不是直接连五。",
          "先找自己的赢点；没有，再找对手的赢点。",
          "找对手赢点时，要把“对手的棋”假设放上去，所以用 3 - player。"
        ],
        "note": "赢点函数：假设落子，再看 check_win。",
        "tip": "先检查自己，再检查对手。",
        "board": "live4"
      },
      {
        "t": "第 3、4 层：再找能形成活四的点",
        "p": [
          "list_open_four_moves 先假设自己下一步，再数“下一步有几个马上能赢的点”。",
          "至少两个赢点，就是活四 / 双四。",
          "先找自己能做活四；没有，再找对手能做活四，提前堵住。"
        ],
        "note": "活四函数：下一步至少两个赢点。",
        "tip": "堵三就是堵“对手能做活四的点”。",
        "board": "live3"
      },
      {
        "t": "同一层里：还是用原软打分",
        "p": [
          "找到最高层后，这一层可能有多个点。",
          "rank_by_score 把这一层的点按原软打分从高到低排。",
          "所以 (7,8) 仍比 (7,4) 高 2 分；v2 不是推翻旧打分，而是给它加了一层优先级。"
        ],
        "note": "层内排序：还是原来的分数。",
        "tip": "层与层比顺序，层里面比分数。",
        "board": "main2"
      },
      {
        "t": "四层都没有：回 heuristic_move_v1",
        "p": [
          "如果四层都没有点，说明局面很普通。",
          "这时调用 heuristic_move_v1，和以前一样在候选点里选分数最高。",
          "所以 v2 是“硬规则外壳 + 原来的软打分”。"
        ],
        "note": "兜底：原来的软打分。",
        "tip": "普通局面不改变，只改紧急局面的顺序。",
        "board": "main"
      },
      {
        "t": "老师升级了，训练标签也跟着变",
        "p": [
          "生成训练数据时，用 heuristic_move 当老师。",
          "第 1~4 层：这一层的好棋都贴 1，下一层最难的点贴 0。",
          "网络学的是“哪一层是好棋”；同一层的棋都算好，网络不用在一样好的点里硬分高下。"
        ],
        "note": "标签来自升级后的老师。",
        "tip": "第 12、13 课会看到标签和造数据。",
        "board": "both"
      }
    ]
  },
  "walk": {
    "lead": "heuristic_move 的顺序就是这课的骨架：先赢，再堵，再做活四，再防活四，最后回原打分。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout、cin，需要这个头文件\n#include \"gomoku.h\"                 // 使用棋盘、打分和威胁判断的基础函数\n\nusing namespace std;                // 直接写 cout、cin\n\n\n/* 把所有候选点（空位、周围 2 格内有棋子）收集到 rows/cols，返回数量 */\nstatic int collect_candidates(int board[SIZE][SIZE], int rows[], int cols[])\n{\n    int r, c, n = 0;                // n 是候选点数量\n    for (r = 0; r < SIZE; r++) {    // 遍历每一行\n        for (c = 0; c < SIZE; c++) { // 遍历每一列\n            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过\n            if (!near_stone(board, r, c)) continue; // 不是候选点就跳过\n            rows[n] = r;            // 记下行号\n            cols[n] = c;            // 记下列号\n            n++;                    // 数量加 1\n        }\n    }\n    return n;                       // 返回候选点数量\n}\n\n/* 找出所有“下一步马上连五”的候选点：把 player 假设放上去，看是不是直接赢 */\nint list_winning_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家\n                       int rows[], int cols[])            // 输出坐标\n{\n    int cr[225], cc[225];           // 候选点坐标\n    int cn, i, r, c, old, n = 0;    // cn 是候选点数量，n 是赢点数量\n    cn = collect_candidates(board, cr, cc); // 只查棋子附近的候选点\n    for (i = 0; i < cn; i++) {      // 逐个候选点试\n        r = cr[i];                  // 行号\n        c = cc[i];                  // 列号\n        old = board[r][c];          // 保存原来的值（一定是 EMPTY）\n        board[r][c] = player;       // 假设 player 下在这里\n        if (check_win(board, r, c, player)) { // 这一步直接连五\n            rows[n] = r;            // 记下行号\n            cols[n] = c;            // 记下列号\n            n++;                    // 赢点数量加 1\n        }\n        board[r][c] = old;          // 把假设的棋拿走\n    }\n    return n;                       // 返回赢点数量\n}\n\n/* 找出所有“下了会形成活四/双四”的候选点：下一步至少有两个赢点 */\nint list_open_four_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家\n                         int rows[], int cols[])             // 输出坐标\n{\n    int cr[225], cc[225];           // 候选点坐标\n    int tr[225], tc[225];           // 临时存下一步的赢点\n    int cn, i, r, c, old, wins_now, next_wins, n = 0; // 各种计数\n    cn = collect_candidates(board, cr, cc); // 只查棋子附近的候选点\n    for (i = 0; i < cn; i++) {      // 逐个候选点试\n        r = cr[i];                  // 行号\n        c = cc[i];                  // 列号\n        old = board[r][c];          // 保存原来的值\n        board[r][c] = player;       // 假设 player 下在这里\n        wins_now = check_win(board, r, c, player); // 这一步直接赢了吗\n        next_wins = 0;              // 下一步有几个赢点\n        if (!wins_now)              // 不是直接连五，才检查活四\n            next_wins = list_winning_moves(board, player, tr, tc); // 数下一步赢点\n        board[r][c] = old;          // 把假设的棋拿走\n        if (!wins_now && next_wins >= 2) { // 没有直接赢，但下一步至少两个赢点\n            rows[n] = r;            // 记下行号\n            cols[n] = c;            // 记下列号\n            n++;                    // 数量加 1\n        }\n    }\n    return n;                       // 返回能形成活四的点数量\n}\n\n/* 把一组候选点按原软打分从高到低排好；分数相同保持原来顺序 */\nstatic void rank_by_score(int board[SIZE][SIZE], int player, // 棋盘、玩家\n                          int rows[], int cols[], int n)     // 这组点的坐标和数量\n{\n    int scores[225];                // 每个点的原软打分\n    int i, j, r, c, s;              // 循环变量和临时值\n    for (i = 0; i < n; i++)         // 先把每个点的分数算出来\n        scores[i] = score_point(board, rows[i], cols[i], player);\n    for (i = 1; i < n; i++) {       // 插入排序，按分数从高到低\n        r = rows[i];                // 保存当前点\n        c = cols[i];                // 保存当前点\n        s = scores[i];              // 保存当前分数\n        j = i - 1;                  // 从前面已排好的最后一个开始比\n        while (j >= 0 && scores[j] < s) { // 前面的分数更小，就往后挪\n            rows[j + 1] = rows[j];  // 挪行号\n            cols[j + 1] = cols[j];  // 挪列号\n            scores[j + 1] = scores[j]; // 挪分数\n            j--;                    // 继续往前比\n        }\n        rows[j + 1] = r;            // 把当前点放进空位\n        cols[j + 1] = c;            // 把当前点放进空位\n        scores[j + 1] = s;          // 把当前分数放进空位\n    }\n}\n\n/* 抓出第 tier 层的候选点：1=自己马上赢，2=对手马上赢，3=自己做活四，4=对手做活四 */\nstatic int collect_tier(int board[SIZE][SIZE], int player, int tier, // 棋盘、玩家、层号\n                        int rows[], int cols[])                    // 输出坐标\n{\n    if (tier == 1) return list_winning_moves(board, player, rows, cols); // 自己马上赢\n    if (tier == 2) return list_winning_moves(board, 3 - player, rows, cols); // 对手马上赢\n    if (tier == 3) return list_open_four_moves(board, player, rows, cols); // 自己做活四\n    if (tier == 4) return list_open_four_moves(board, 3 - player, rows, cols); // 对手做活四\n    return collect_candidates(board, rows, cols); // 第 5 层：所有候选点\n}\n\n/* 规则老师 v1：只看软打分，在候选点里挑分数最高的一个 */\nint heuristic_move_v1(int board[SIZE][SIZE], int player, int *out_r, int *out_c)\n{\n    int rows[225], cols[225];       // 候选点坐标\n    int n;                          // 候选点数量\n    n = collect_candidates(board, rows, cols); // 收集候选点\n    if (n == 0) {                   // 棋盘还是空的\n        *out_r = 7;                 // 下天元\n        *out_c = 7;                 // 下天元\n        return 1;                   // 选好了\n    }\n    rank_by_score(board, player, rows, cols, n); // 按原软打分排序\n    *out_r = rows[0];               // 最高分的行号\n    *out_c = cols[0];               // 最高分的列号\n    return 1;                       // 选好了\n}\n\n/* 规则老师 v2：先按硬优先级找层，同一层里再用原软打分选最高 */\nint heuristic_move(int board[SIZE][SIZE], int player, int *out_r, int *out_c)\n{\n    int rows[225], cols[225];       // 这一层的候选点坐标\n    int tier, n;                    // 层号和这一层的数量\n    for (tier = 1; tier <= 4; tier++) { // 按顺序找第 1~4 层\n        n = collect_tier(board, player, tier, rows, cols); // 收集这一层的点\n        if (n > 0) {                // 这一层有棋可下，就停在这一层\n            rank_by_score(board, player, rows, cols, n); // 同一层里按原软打分排序\n            *out_r = rows[0];       // 这一层最高分的行号\n            *out_c = cols[0];       // 这一层最高分的列号\n            return 1;               // 选好了\n        }\n    }\n    return heuristic_move_v1(board, player, out_r, out_c); // 四层都没有，回原软打分\n}\n\n/* 给每个格子标上它实际属于哪一层；不在前 4 层的都算第 5 层 */\nstatic void compute_tier_map(int board[SIZE][SIZE], int player, int tier_map[SIZE][SIZE])\n{\n    int rows[225], cols[225], n, i, r, c; // 临时坐标和数量\n    for (r = 0; r < SIZE; r++)      // 先把所有格子都设成第 5 层\n        for (c = 0; c < SIZE; c++) tier_map[r][c] = 5;\n    n = list_winning_moves(board, player, rows, cols); // 自己马上赢\n    for (i = 0; i < n; i++) tier_map[rows[i]][cols[i]] = 1;\n    n = list_winning_moves(board, 3 - player, rows, cols); // 对手马上赢\n    for (i = 0; i < n; i++) {\n        r = rows[i]; c = cols[i];\n        if (tier_map[r][c] == 5) tier_map[r][c] = 2; // 已经标过 1 层的不要改\n    }\n    n = list_open_four_moves(board, player, rows, cols); // 自己做活四\n    for (i = 0; i < n; i++) {\n        r = rows[i]; c = cols[i];\n        if (tier_map[r][c] == 5) tier_map[r][c] = 3; // 已经标过更高层的不要改\n    }\n    n = list_open_four_moves(board, 3 - player, rows, cols); // 对手做活四\n    for (i = 0; i < n; i++) {\n        r = rows[i]; c = cols[i];\n        if (tier_map[r][c] == 5) tier_map[r][c] = 4;\n    }\n}\n\n/* 取出某一层里原软打分最高的前 max_n 个点，返回实际个数 */\nint heuristic_tier_top_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家\n                             int tier, int out_r[], int out_c[], int max_n) // 层号、输出、最多几个\n{\n    int tier_map[SIZE][SIZE];       // 每个格子属于哪一层\n    int rows[225], cols[225], n = 0; // 这一层的点、数量\n    int r, c, i;                    // 循环变量\n    if (max_n > 225) max_n = 225;   // 最多不超过棋盘空位数量\n    compute_tier_map(board, player, tier_map); // 先给每个格子分层\n    for (r = 0; r < SIZE; r++)      // 找出正好属于这一层的候选点\n        for (c = 0; c < SIZE; c++)\n            if (board[r][c] == EMPTY && near_stone(board, r, c) &&\n                tier_map[r][c] == tier) {\n                rows[n] = r; cols[n] = c; n++;\n            }\n    if (n == 0) return 0;           // 这一层没有点\n    rank_by_score(board, player, rows, cols, n); // 同一层里按原软打分排序\n    if (n > max_n) n = max_n;       // 只取前 max_n 个\n    for (i = 0; i < n; i++) {       // 复制结果\n        out_r[i] = rows[i];         // 行号\n        out_c[i] = cols[i];         // 列号\n    }\n    return n;                       // 返回实际个数\n}\n\n/* 取当前最高层以及这一层的所有点；第 5 层就是所有候选点 */\nint heuristic_top_tier_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家\n                             int rows[], int cols[], int *out_tier) // 输出坐标、层号\n{\n    int tier_map[SIZE][SIZE];       // 每个格子属于哪一层\n    int r, c, tier, count = 0;      // 循环变量、最高层号、数量\n    compute_tier_map(board, player, tier_map); // 先给每个格子分层\n    tier = 5;                       // 先假设是第 5 层\n    for (r = 0; r < SIZE; r++)      // 在候选点里找最小层号\n        for (c = 0; c < SIZE; c++)\n            if (board[r][c] == EMPTY && near_stone(board, r, c) &&\n                tier_map[r][c] < tier) tier = tier_map[r][c];\n    for (r = 0; r < SIZE; r++)      // 把这一层的所有点收集起来\n        for (c = 0; c < SIZE; c++)\n            if (board[r][c] == EMPTY && near_stone(board, r, c) &&\n                tier_map[r][c] == tier) {\n                rows[count] = r; cols[count] = c; count++;\n            }\n    *out_tier = tier;               // 写回层号\n    return count;                   // 返回这一层的点数\n}\n\n/* 在比 tier 更低的层里，找原软打分最高的一个点；找不到返回 0 */\nint heuristic_best_below_tier(int board[SIZE][SIZE], int player, int tier, // 棋盘、玩家、当前层\n                              int *out_r, int *out_c, int *out_tier)       // 输出坐标、层号\n{\n    int tier_map[SIZE][SIZE];       // 每个格子属于哪一层\n    int rows[225], cols[225], n = 0; // 这一层的点、数量\n    int r, c, best_tier;            // 循环变量、找最下层号\n    compute_tier_map(board, player, tier_map); // 先给每个格子分层\n    best_tier = 6;                  // 比第 5 层还大的数，表示还没找到\n    for (r = 0; r < SIZE; r++)      // 在候选点里找比 tier 更低的最小层号\n        for (c = 0; c < SIZE; c++)\n            if (board[r][c] == EMPTY && near_stone(board, r, c) &&\n                tier_map[r][c] > tier && tier_map[r][c] < best_tier)\n                best_tier = tier_map[r][c];\n    if (best_tier == 6) return 0;   // 没有更低层了\n    for (r = 0; r < SIZE; r++)      // 把这一层所有点收集起来\n        for (c = 0; c < SIZE; c++)\n            if (board[r][c] == EMPTY && near_stone(board, r, c) &&\n                tier_map[r][c] == best_tier) {\n                rows[n] = r; cols[n] = c; n++;\n            }\n    rank_by_score(board, player, rows, cols, n); // 按原软打分排序\n    *out_r = rows[0];               // 最高分的行号\n    *out_c = cols[0];               // 最高分的列号\n    *out_tier = best_tier;          // 写回层号\n    return 1;                       // 找到了\n}\n\n/* 规则老师 v2 的前几名：第 1 名是正样本，后面的名次可以用来当难负样本 */\nint heuristic_top_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家\n                        int out_r[], int out_c[], int out_tier[], int max_n) // 输出坐标、层号、最多几个\n{\n    int tier_map[SIZE][SIZE];       // 每个格子属于哪一层\n    int rows[225], cols[225];       // 这一层的候选点坐标\n    int r, c, tier, n, i, count = 0; // 各种循环变量和数量\n    if (max_n > 225) max_n = 225;   // 最多不超过棋盘空位数量\n    compute_tier_map(board, player, tier_map); // 先给每个格子分层\n    for (tier = 1; tier <= 5 && count < max_n; tier++) { // 从第 1 层到第 5 层\n        n = 0;\n        for (r = 0; r < SIZE; r++)  // 找出属于这一层的候选点\n            for (c = 0; c < SIZE; c++)\n                if (board[r][c] == EMPTY && near_stone(board, r, c) &&\n                    tier_map[r][c] == tier) {\n                    rows[n] = r; cols[n] = c; n++;\n                }\n        if (n == 0) continue;       // 这一层没有点，看下一层\n        rank_by_score(board, player, rows, cols, n); // 同一层里按原软打分排序\n        for (i = 0; i < n && count < max_n; i++) { // 把这一层的前几名记下来\n            out_r[count] = rows[i]; // 行号\n            out_c[count] = cols[i]; // 列号\n            out_tier[count] = tier; // 层号\n            count++;                // 已记录数量加 1\n        }\n    }\n    return count;                   // 返回一共找到几个\n}\n\n\nint main(void)                      // 主函数：你拿 X，规则老师 v2 拿 O\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int r, c, ar, ac;               // 你输入的行列、老师选中的行列\n\n    clear_board(board);             // 先把棋盘清空\n    cout << \"You are X, rule teacher v2 is O.\" << endl;\n    cout << \"Enter: row col   (-1 -1 quits)\" << endl;\n\n    while (1) {                     // 一直下\n        print_board(board);         // 打印棋盘\n\n        cout << \"Your move: \";      // 提示输入\n        if (!(cin >> r >> c)) break; // 输入失败就结束\n        if (r == -1 && c == -1) break; // 输入 -1 -1 也结束\n        if (!drop_stone(board, r, c, BLACK)) { // 落子失败\n            cout << \"Invalid move, try again.\" << endl;\n            continue;\n        }\n        if (check_win(board, r, c, BLACK)) { // 你赢了\n            print_board(board);\n            cout << \"You win!\" << endl;\n            break;\n        }\n        if (board_full(board)) {    // 棋盘满了\n            print_board(board);\n            cout << \"It is a draw.\" << endl;\n            break;\n        }\n\n        heuristic_move(board, WHITE, &ar, &ac); // 规则老师 v2 选点\n        drop_stone(board, ar, ac, WHITE); // 老师落子\n        cout << \"Rule teacher v2 moves (\" << ar << \",\" << ac << \")\" << endl;\n        if (check_win(board, ar, ac, WHITE)) { // 老师赢了\n            print_board(board);\n            cout << \"Rule teacher v2 wins!\" << endl;\n            break;\n        }\n        if (board_full(board)) {    // 棋盘满了\n            print_board(board);\n            cout << \"It is a draw.\" << endl;\n            break;\n        }\n    }\n    return 0;                       // 正常结束\n}",
        "note": "这段程序把规则老师 v2 放进一个完整的人机对弈里。"
      },
      {
        "t": "第 1、2 层：找马上连五的点",
        "code": "    if (tier == 1) return list_winning_moves(board, player, rows, cols); // 自己马上赢\n    if (tier == 2) return list_winning_moves(board, 3 - player, rows, cols); // 对手马上赢",
        "note": "先找自己的赢点，再找对手的赢点。"
      },
      {
        "t": "第 3、4 层：找能形成活四的点",
        "code": "    if (tier == 3) return list_open_four_moves(board, player, rows, cols); // 自己做活四\n    if (tier == 4) return list_open_four_moves(board, 3 - player, rows, cols); // 对手做活四",
        "note": "活四 / 双四 = 下一步至少两个赢点。"
      },
      {
        "t": "四层都没有，回原软打分",
        "code": "    return heuristic_move_v1(board, player, out_r, out_c); // 四层都没有，回原软打分",
        "note": "普通局面才用旧打分；同一层里仍然按原软打分排序。"
      }
    ]
  },
  "tf": [
    {
      "q": "heuristic_move 先找自己的赢点，再找对手的赢点。",
      "a": true,
      "why": "第 1 层自己赢，第 2 层堵对手赢。"
    },
    {
      "q": "同一层有多个点时，v2 直接取扫描到的第一个，不看分数。",
      "a": false,
      "why": "同一层里还要用 rank_by_score 按原软打分排序。"
    },
    {
      "q": "四层都没有时，v2 回 heuristic_move_v1。",
      "a": true,
      "why": "最后兜底用旧版软打分。"
    },
    {
      "q": "list_open_four_moves 找的是“下一步至少两个赢点”的点。",
      "a": true,
      "why": "先假设落子，再数下一步的赢点。"
    },
    {
      "q": "规则老师 v2 会修改网络权重。",
      "a": false,
      "why": "v2 是规则老师，不碰网络权重。"
    },
    {
      "q": "层内用原软打分，所以 (7,8) 仍可能比 (7,4) 高。",
      "a": true,
      "why": "中心奖励不同，原分数不同。"
    }
  ],
  "mc": [
    {
      "q": "heuristic_move 的判断顺序是？",
      "opts": [
        "随机 → 网络 → 规则",
        "先赢 → 堵四 → 做活四 → 堵三 → 原打分",
        "先打分 → 再判断"
      ],
      "a": 1,
      "why": "四层硬规则之后才回软打分。"
    },
    {
      "q": "找对手的赢点，应该调用？",
      "opts": [
        "list_winning_moves(board, 3 - player, ...)",
        "list_open_four_moves(board, player, ...)",
        "heuristic_move_v1(...)"
      ],
      "a": 0,
      "why": "对手是 3 - player，找的是马上连五的点。"
    },
    {
      "q": "找“下一步至少两个赢点”的点，应该调用？",
      "opts": [
        "list_winning_moves",
        "list_open_four_moves",
        "score_point"
      ],
      "a": 1,
      "why": "list_open_four_moves 会数下一步赢点。"
    },
    {
      "q": "同一层有多个点时，v2 怎么选？",
      "opts": [
        "扫描到的第一个",
        "随机",
        "rank_by_score 按原软打分"
      ],
      "a": 2,
      "why": "层内排序用原软打分。"
    },
    {
      "q": "四层都没有时，v2 调用？",
      "opts": [
        "heuristic_move_v1",
        "network_move_all",
        "list_winning_moves"
      ],
      "a": 0,
      "why": "普通局面回旧版软打分。"
    },
    {
      "q": "训练标签现在主要教网络什么？",
      "opts": [
        "网络权重",
        "每个点的精确坐标",
        "哪一层是好棋"
      ],
      "a": 2,
      "why": "同一层的好棋都算 1，下一层最难的点算 0。"
    }
  ],
  "fill": [
    {
      "ask": "假设自己落子后判断是否连五",
      "code": "if (check_win(board, r, c, ____)) {",
      "answers": [
        "player"
      ],
      "hint": "当前玩家变量"
    },
    {
      "ask": "找对手的赢点",
      "code": "n = list_winning_moves(board, 3 - ____, rows, cols);",
      "answers": [
        "player"
      ],
      "hint": "对手是 3 - player"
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
      "ask": "同一层按原软打分排序",
      "code": "rank_by_score(board, player, rows, cols, ____);",
      "answers": [
        "n"
      ],
      "hint": "这一层有多少个点"
    },
    {
      "ask": "四层都没有，回原软打分",
      "code": "return ____(board, player, out_r, out_c);",
      "answers": [
        "heuristic_move_v1"
      ],
      "hint": "旧版选点函数"
    },
    {
      "ask": "循环四层",
      "code": "for (tier = 1; tier <= ____; tier++) {",
      "answers": [
        "4"
      ],
      "hint": "一共四层"
    }
  ],
  "program": {
    "title": "规则老师 v2：先赢、堵四、做活四、堵三",
    "note": "右边可以直接和 v2 下棋；它会显示这一手是按哪一层选的。",
    "scene": "rule_teacher",
    "code": "#include <iostream>                 // 使用 cout、cin，需要这个头文件\n#include \"gomoku.h\"                 // 使用棋盘、打分和威胁判断的基础函数\n\nusing namespace std;                // 直接写 cout、cin\n\n\n/* 把所有候选点（空位、周围 2 格内有棋子）收集到 rows/cols，返回数量 */\nstatic int collect_candidates(int board[SIZE][SIZE], int rows[], int cols[])\n{\n    int r, c, n = 0;                // n 是候选点数量\n    for (r = 0; r < SIZE; r++) {    // 遍历每一行\n        for (c = 0; c < SIZE; c++) { // 遍历每一列\n            if (board[r][c] != EMPTY) continue; // 有棋的格子跳过\n            if (!near_stone(board, r, c)) continue; // 不是候选点就跳过\n            rows[n] = r;            // 记下行号\n            cols[n] = c;            // 记下列号\n            n++;                    // 数量加 1\n        }\n    }\n    return n;                       // 返回候选点数量\n}\n\n/* 找出所有“下一步马上连五”的候选点：把 player 假设放上去，看是不是直接赢 */\nint list_winning_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家\n                       int rows[], int cols[])            // 输出坐标\n{\n    int cr[225], cc[225];           // 候选点坐标\n    int cn, i, r, c, old, n = 0;    // cn 是候选点数量，n 是赢点数量\n    cn = collect_candidates(board, cr, cc); // 只查棋子附近的候选点\n    for (i = 0; i < cn; i++) {      // 逐个候选点试\n        r = cr[i];                  // 行号\n        c = cc[i];                  // 列号\n        old = board[r][c];          // 保存原来的值（一定是 EMPTY）\n        board[r][c] = player;       // 假设 player 下在这里\n        if (check_win(board, r, c, player)) { // 这一步直接连五\n            rows[n] = r;            // 记下行号\n            cols[n] = c;            // 记下列号\n            n++;                    // 赢点数量加 1\n        }\n        board[r][c] = old;          // 把假设的棋拿走\n    }\n    return n;                       // 返回赢点数量\n}\n\n/* 找出所有“下了会形成活四/双四”的候选点：下一步至少有两个赢点 */\nint list_open_four_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家\n                         int rows[], int cols[])             // 输出坐标\n{\n    int cr[225], cc[225];           // 候选点坐标\n    int tr[225], tc[225];           // 临时存下一步的赢点\n    int cn, i, r, c, old, wins_now, next_wins, n = 0; // 各种计数\n    cn = collect_candidates(board, cr, cc); // 只查棋子附近的候选点\n    for (i = 0; i < cn; i++) {      // 逐个候选点试\n        r = cr[i];                  // 行号\n        c = cc[i];                  // 列号\n        old = board[r][c];          // 保存原来的值\n        board[r][c] = player;       // 假设 player 下在这里\n        wins_now = check_win(board, r, c, player); // 这一步直接赢了吗\n        next_wins = 0;              // 下一步有几个赢点\n        if (!wins_now)              // 不是直接连五，才检查活四\n            next_wins = list_winning_moves(board, player, tr, tc); // 数下一步赢点\n        board[r][c] = old;          // 把假设的棋拿走\n        if (!wins_now && next_wins >= 2) { // 没有直接赢，但下一步至少两个赢点\n            rows[n] = r;            // 记下行号\n            cols[n] = c;            // 记下列号\n            n++;                    // 数量加 1\n        }\n    }\n    return n;                       // 返回能形成活四的点数量\n}\n\n/* 把一组候选点按原软打分从高到低排好；分数相同保持原来顺序 */\nstatic void rank_by_score(int board[SIZE][SIZE], int player, // 棋盘、玩家\n                          int rows[], int cols[], int n)     // 这组点的坐标和数量\n{\n    int scores[225];                // 每个点的原软打分\n    int i, j, r, c, s;              // 循环变量和临时值\n    for (i = 0; i < n; i++)         // 先把每个点的分数算出来\n        scores[i] = score_point(board, rows[i], cols[i], player);\n    for (i = 1; i < n; i++) {       // 插入排序，按分数从高到低\n        r = rows[i];                // 保存当前点\n        c = cols[i];                // 保存当前点\n        s = scores[i];              // 保存当前分数\n        j = i - 1;                  // 从前面已排好的最后一个开始比\n        while (j >= 0 && scores[j] < s) { // 前面的分数更小，就往后挪\n            rows[j + 1] = rows[j];  // 挪行号\n            cols[j + 1] = cols[j];  // 挪列号\n            scores[j + 1] = scores[j]; // 挪分数\n            j--;                    // 继续往前比\n        }\n        rows[j + 1] = r;            // 把当前点放进空位\n        cols[j + 1] = c;            // 把当前点放进空位\n        scores[j + 1] = s;          // 把当前分数放进空位\n    }\n}\n\n/* 抓出第 tier 层的候选点：1=自己马上赢，2=对手马上赢，3=自己做活四，4=对手做活四 */\nstatic int collect_tier(int board[SIZE][SIZE], int player, int tier, // 棋盘、玩家、层号\n                        int rows[], int cols[])                    // 输出坐标\n{\n    if (tier == 1) return list_winning_moves(board, player, rows, cols); // 自己马上赢\n    if (tier == 2) return list_winning_moves(board, 3 - player, rows, cols); // 对手马上赢\n    if (tier == 3) return list_open_four_moves(board, player, rows, cols); // 自己做活四\n    if (tier == 4) return list_open_four_moves(board, 3 - player, rows, cols); // 对手做活四\n    return collect_candidates(board, rows, cols); // 第 5 层：所有候选点\n}\n\n/* 规则老师 v1：只看软打分，在候选点里挑分数最高的一个 */\nint heuristic_move_v1(int board[SIZE][SIZE], int player, int *out_r, int *out_c)\n{\n    int rows[225], cols[225];       // 候选点坐标\n    int n;                          // 候选点数量\n    n = collect_candidates(board, rows, cols); // 收集候选点\n    if (n == 0) {                   // 棋盘还是空的\n        *out_r = 7;                 // 下天元\n        *out_c = 7;                 // 下天元\n        return 1;                   // 选好了\n    }\n    rank_by_score(board, player, rows, cols, n); // 按原软打分排序\n    *out_r = rows[0];               // 最高分的行号\n    *out_c = cols[0];               // 最高分的列号\n    return 1;                       // 选好了\n}\n\n/* 规则老师 v2：先按硬优先级找层，同一层里再用原软打分选最高 */\nint heuristic_move(int board[SIZE][SIZE], int player, int *out_r, int *out_c)\n{\n    int rows[225], cols[225];       // 这一层的候选点坐标\n    int tier, n;                    // 层号和这一层的数量\n    for (tier = 1; tier <= 4; tier++) { // 按顺序找第 1~4 层\n        n = collect_tier(board, player, tier, rows, cols); // 收集这一层的点\n        if (n > 0) {                // 这一层有棋可下，就停在这一层\n            rank_by_score(board, player, rows, cols, n); // 同一层里按原软打分排序\n            *out_r = rows[0];       // 这一层最高分的行号\n            *out_c = cols[0];       // 这一层最高分的列号\n            return 1;               // 选好了\n        }\n    }\n    return heuristic_move_v1(board, player, out_r, out_c); // 四层都没有，回原软打分\n}\n\n/* 给每个格子标上它实际属于哪一层；不在前 4 层的都算第 5 层 */\nstatic void compute_tier_map(int board[SIZE][SIZE], int player, int tier_map[SIZE][SIZE])\n{\n    int rows[225], cols[225], n, i, r, c; // 临时坐标和数量\n    for (r = 0; r < SIZE; r++)      // 先把所有格子都设成第 5 层\n        for (c = 0; c < SIZE; c++) tier_map[r][c] = 5;\n    n = list_winning_moves(board, player, rows, cols); // 自己马上赢\n    for (i = 0; i < n; i++) tier_map[rows[i]][cols[i]] = 1;\n    n = list_winning_moves(board, 3 - player, rows, cols); // 对手马上赢\n    for (i = 0; i < n; i++) {\n        r = rows[i]; c = cols[i];\n        if (tier_map[r][c] == 5) tier_map[r][c] = 2; // 已经标过 1 层的不要改\n    }\n    n = list_open_four_moves(board, player, rows, cols); // 自己做活四\n    for (i = 0; i < n; i++) {\n        r = rows[i]; c = cols[i];\n        if (tier_map[r][c] == 5) tier_map[r][c] = 3; // 已经标过更高层的不要改\n    }\n    n = list_open_four_moves(board, 3 - player, rows, cols); // 对手做活四\n    for (i = 0; i < n; i++) {\n        r = rows[i]; c = cols[i];\n        if (tier_map[r][c] == 5) tier_map[r][c] = 4;\n    }\n}\n\n/* 取出某一层里原软打分最高的前 max_n 个点，返回实际个数 */\nint heuristic_tier_top_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家\n                             int tier, int out_r[], int out_c[], int max_n) // 层号、输出、最多几个\n{\n    int tier_map[SIZE][SIZE];       // 每个格子属于哪一层\n    int rows[225], cols[225], n = 0; // 这一层的点、数量\n    int r, c, i;                    // 循环变量\n    if (max_n > 225) max_n = 225;   // 最多不超过棋盘空位数量\n    compute_tier_map(board, player, tier_map); // 先给每个格子分层\n    for (r = 0; r < SIZE; r++)      // 找出正好属于这一层的候选点\n        for (c = 0; c < SIZE; c++)\n            if (board[r][c] == EMPTY && near_stone(board, r, c) &&\n                tier_map[r][c] == tier) {\n                rows[n] = r; cols[n] = c; n++;\n            }\n    if (n == 0) return 0;           // 这一层没有点\n    rank_by_score(board, player, rows, cols, n); // 同一层里按原软打分排序\n    if (n > max_n) n = max_n;       // 只取前 max_n 个\n    for (i = 0; i < n; i++) {       // 复制结果\n        out_r[i] = rows[i];         // 行号\n        out_c[i] = cols[i];         // 列号\n    }\n    return n;                       // 返回实际个数\n}\n\n/* 取当前最高层以及这一层的所有点；第 5 层就是所有候选点 */\nint heuristic_top_tier_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家\n                             int rows[], int cols[], int *out_tier) // 输出坐标、层号\n{\n    int tier_map[SIZE][SIZE];       // 每个格子属于哪一层\n    int r, c, tier, count = 0;      // 循环变量、最高层号、数量\n    compute_tier_map(board, player, tier_map); // 先给每个格子分层\n    tier = 5;                       // 先假设是第 5 层\n    for (r = 0; r < SIZE; r++)      // 在候选点里找最小层号\n        for (c = 0; c < SIZE; c++)\n            if (board[r][c] == EMPTY && near_stone(board, r, c) &&\n                tier_map[r][c] < tier) tier = tier_map[r][c];\n    for (r = 0; r < SIZE; r++)      // 把这一层的所有点收集起来\n        for (c = 0; c < SIZE; c++)\n            if (board[r][c] == EMPTY && near_stone(board, r, c) &&\n                tier_map[r][c] == tier) {\n                rows[count] = r; cols[count] = c; count++;\n            }\n    *out_tier = tier;               // 写回层号\n    return count;                   // 返回这一层的点数\n}\n\n/* 在比 tier 更低的层里，找原软打分最高的一个点；找不到返回 0 */\nint heuristic_best_below_tier(int board[SIZE][SIZE], int player, int tier, // 棋盘、玩家、当前层\n                              int *out_r, int *out_c, int *out_tier)       // 输出坐标、层号\n{\n    int tier_map[SIZE][SIZE];       // 每个格子属于哪一层\n    int rows[225], cols[225], n = 0; // 这一层的点、数量\n    int r, c, best_tier;            // 循环变量、找最下层号\n    compute_tier_map(board, player, tier_map); // 先给每个格子分层\n    best_tier = 6;                  // 比第 5 层还大的数，表示还没找到\n    for (r = 0; r < SIZE; r++)      // 在候选点里找比 tier 更低的最小层号\n        for (c = 0; c < SIZE; c++)\n            if (board[r][c] == EMPTY && near_stone(board, r, c) &&\n                tier_map[r][c] > tier && tier_map[r][c] < best_tier)\n                best_tier = tier_map[r][c];\n    if (best_tier == 6) return 0;   // 没有更低层了\n    for (r = 0; r < SIZE; r++)      // 把这一层所有点收集起来\n        for (c = 0; c < SIZE; c++)\n            if (board[r][c] == EMPTY && near_stone(board, r, c) &&\n                tier_map[r][c] == best_tier) {\n                rows[n] = r; cols[n] = c; n++;\n            }\n    rank_by_score(board, player, rows, cols, n); // 按原软打分排序\n    *out_r = rows[0];               // 最高分的行号\n    *out_c = cols[0];               // 最高分的列号\n    *out_tier = best_tier;          // 写回层号\n    return 1;                       // 找到了\n}\n\n/* 规则老师 v2 的前几名：第 1 名是正样本，后面的名次可以用来当难负样本 */\nint heuristic_top_moves(int board[SIZE][SIZE], int player, // 棋盘、玩家\n                        int out_r[], int out_c[], int out_tier[], int max_n) // 输出坐标、层号、最多几个\n{\n    int tier_map[SIZE][SIZE];       // 每个格子属于哪一层\n    int rows[225], cols[225];       // 这一层的候选点坐标\n    int r, c, tier, n, i, count = 0; // 各种循环变量和数量\n    if (max_n > 225) max_n = 225;   // 最多不超过棋盘空位数量\n    compute_tier_map(board, player, tier_map); // 先给每个格子分层\n    for (tier = 1; tier <= 5 && count < max_n; tier++) { // 从第 1 层到第 5 层\n        n = 0;\n        for (r = 0; r < SIZE; r++)  // 找出属于这一层的候选点\n            for (c = 0; c < SIZE; c++)\n                if (board[r][c] == EMPTY && near_stone(board, r, c) &&\n                    tier_map[r][c] == tier) {\n                    rows[n] = r; cols[n] = c; n++;\n                }\n        if (n == 0) continue;       // 这一层没有点，看下一层\n        rank_by_score(board, player, rows, cols, n); // 同一层里按原软打分排序\n        for (i = 0; i < n && count < max_n; i++) { // 把这一层的前几名记下来\n            out_r[count] = rows[i]; // 行号\n            out_c[count] = cols[i]; // 列号\n            out_tier[count] = tier; // 层号\n            count++;                // 已记录数量加 1\n        }\n    }\n    return count;                   // 返回一共找到几个\n}\n\n\nint main(void)                      // 主函数：你拿 X，规则老师 v2 拿 O\n{\n    int board[SIZE][SIZE];          // 15×15 的棋盘\n    int r, c, ar, ac;               // 你输入的行列、老师选中的行列\n\n    clear_board(board);             // 先把棋盘清空\n    cout << \"You are X, rule teacher v2 is O.\" << endl;\n    cout << \"Enter: row col   (-1 -1 quits)\" << endl;\n\n    while (1) {                     // 一直下\n        print_board(board);         // 打印棋盘\n\n        cout << \"Your move: \";      // 提示输入\n        if (!(cin >> r >> c)) break; // 输入失败就结束\n        if (r == -1 && c == -1) break; // 输入 -1 -1 也结束\n        if (!drop_stone(board, r, c, BLACK)) { // 落子失败\n            cout << \"Invalid move, try again.\" << endl;\n            continue;\n        }\n        if (check_win(board, r, c, BLACK)) { // 你赢了\n            print_board(board);\n            cout << \"You win!\" << endl;\n            break;\n        }\n        if (board_full(board)) {    // 棋盘满了\n            print_board(board);\n            cout << \"It is a draw.\" << endl;\n            break;\n        }\n\n        heuristic_move(board, WHITE, &ar, &ac); // 规则老师 v2 选点\n        drop_stone(board, ar, ac, WHITE); // 老师落子\n        cout << \"Rule teacher v2 moves (\" << ar << \",\" << ac << \")\" << endl;\n        if (check_win(board, ar, ac, WHITE)) { // 老师赢了\n            print_board(board);\n            cout << \"Rule teacher v2 wins!\" << endl;\n            break;\n        }\n        if (board_full(board)) {    // 棋盘满了\n            print_board(board);\n            cout << \"It is a draw.\" << endl;\n            break;\n        }\n    }\n    return 0;                       // 正常结束\n}"
  },
  "play": {
    "default": "rule_v2",
    "options": [
      "rule_v1",
      "rule_v2"
    ],
    "label": "规则老师 v2（硬优先级）",
    "hint": "试试做一个活三，看 v1 和 v2 会不会都堵；再做一个双四，看谁先赢。"
  }
};
})();
