/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 13 批（N061–N065）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N061 数字替换 ---------------- */
  'N061': [
    {
      at: "int p = 1;",
      right: "int p = 1;",
      wrong: "int p = 0;",
      ask: "位权从几开始？",
      yes: "1（个位的位权）。",
      no: "位权是 0，拼出来的 B 永远是 0。"
    },
    {
      at: "int r = A % 10;",
      right: "int r = A % 10;",
      wrong: "int r = A / 10;",
      ask: "要取的是末位数字还是去掉末位后的数？",
      yes: "A % 10。",
      no: "取商就不是一位数字了。"
    },
    {
      at: "if (r == 4) {",
      right: "if (r == 4) {",
      wrong: "if (r == 8) {",
      ask: "要把几改成 8？",
      yes: "4。",
      no: "判成 8 就一个都改不了（样例会输出 8459045）。"
    },
    {
      at: "r = 8;",
      right: "r = 8;",
      wrong: "r = 4;",
      ask: "4 要换成几？",
      yes: "8。",
      no: "写成 4 就是没换。"
    },
    {
      at: "B = B + r * p;",
      right: "B = B + r * p;",
      wrong: "B = B + r;",
      ask: "每位要先乘位权再拼",
      yes: "r × p。",
      no: "只加 r，数位全挤在一起了。"
    }
  ],

  /* ---------------- N062 画画 ---------------- */
  'N062': [
    {
      at: "if (j == 0 || j == n - 1) {",
      right: "if (j == 0 || j == n - 1) {",
      wrong: "if (j == 0) {",
      ask: "左右两条竖边都要判",
      yes: "j == 0 或 j == n−1。",
      no: "只判左边，右边没边。"
    },
    {
      at: "if (j == 0 || j == n - 1) {",
      right: "if (j == 0 || j == n - 1) {",
      wrong: "if (i == 0 || i == n - 1) {",
      ask: "竖边是按列号判的",
      yes: "用 j。",
      no: "按行号判，竖边就跑到上下两行去了。"
    },
    {
      at: "else cout << '|';",
      right: "else cout << '|';",
      wrong: "else cout << '-';",
      ask: "左右两条边（不是角）画什么？",
      yes: "竖线 |。",
      no: "写成减号，边框就全成了横线。"
    },
    {
      at: "if (i == 0 || i == n - 1) cout << '-';",
      right: "if (i == 0 || i == n - 1) cout << '-';",
      wrong: "if (i == 0 || i == n - 1) cout << '+';",
      ask: "上下两条边中间画什么？",
      yes: "减号 -。",
      no: "写成加号，整行都是加号了。"
    },
    {
      at: "else cout << '*';",
      right: "else cout << '*';",
      wrong: "else cout << ' ';",
      ask: "正方形里面填什么？",
      yes: "星号 *。",
      no: "填空格，中间就成空的了。"
    }
  ],

  /* ---------------- N063 网格图 ---------------- */
  'N063': [
    {
      at: "int R = 2 * n + 1;",
      right: "int R = 2 * n + 1;",
      wrong: "int R = n;",
      ask: "网格一共几行（含横线行）？",
      yes: "2n + 1 行。",
      no: "写成 n 只画得出几行线，格子都没了。"
    },
    {
      at: "int C = 2 * m + 1;",
      right: "int C = 2 * m + 1;",
      wrong: "int C = m;",
      ask: "网格一共几列（含竖线列）？",
      yes: "2m + 1 列。",
      no: "写成 m 列就太窄了。"
    },
    {
      at: "if (r % 2 == 0 && c % 2 == 0) cout << '+';",
      right: "if (r % 2 == 0 && c % 2 == 0) cout << '+';",
      wrong: "if (r % 2 == 0 || c % 2 == 0) cout << '+';",
      ask: "交叉点需要「行是偶数」并且「列也是偶数」",
      yes: "两个都要，用 &&。",
      no: "用 || 会把横线和竖线上的点都当成交叉点。"
    },
    {
      at: "else if (r % 2 == 0) cout << '-';",
      right: "else if (r % 2 == 0) cout << '-';",
      wrong: "else if (r % 2 == 0) cout << '|';",
      ask: "偶数行剩下的是横线",
      yes: "减号 -。",
      no: "写成竖线，横线就没了。"
    },
    {
      at: "else if (c % 2 == 0) cout << '|';",
      right: "else if (c % 2 == 0) cout << '|';",
      wrong: "else if (c % 2 == 0) cout << '-';",
      ask: "奇数行上偶数列是竖线",
      yes: "竖线 |。",
      no: "写成减号，竖线就没了。"
    }
  ],

  /* ---------------- N064 差不多就得了 ---------------- */
  'N064': [
    {
      at: "int sumA = 0, sumB = 0;",
      right: "int sumA = 0, sumB = 0;",
      wrong: "int sumA = 1, sumB = 0;",
      ask: "两本账一开始都是几？",
      yes: "都是 0。",
      no: "从 1 起，第一块饼干的分配就判错了。"
    },
    {
      at: "if (sumA <= sumB) {",
      right: "if (sumA <= sumB) {",
      wrong: "if (sumA < sumB) {",
      ask: "一样重时给谁？",
      yes: "给 Alice（所以是 <=）。",
      no: "写成 <，一样重就给 Bob 了；样例会输出 BABB。"
    },
    {
      at: "if (sumA <= sumB) {",
      right: "if (sumA <= sumB) {",
      wrong: "if (sumA >= sumB) {",
      ask: "给「总重量更轻」的那个人",
      yes: "Alice 不更重（<=）就给她。",
      no: "写成 >= 正好反了。"
    },
    {
      at: "sumA += a;",
      right: "sumA += a;",
      wrong: "sumA = a;",
      ask: "Alice 的账怎么变？",
      yes: "累加（sumA += a）。",
      no: "用 = 覆盖，前面拿的饼干就没了。"
    },
    {
      at: "cout << 'A';",
      right: "cout << 'A';",
      wrong: "cout << 'B';",
      ask: "给 Alice 打哪个字母？",
      yes: "A。",
      no: "打成 B 就全反了。"
    }
  ],

  /* ---------------- N065 隔 k 分钟看一次表 ---------------- */
  'N065': [
    {
      at: "int dep = a * 60 + b;",
      right: "int dep = a * 60 + b;",
      wrong: "int dep = a + b;",
      ask: "起飞时刻化成分钟数怎么算？",
      yes: "a × 60 + b。",
      no: "写成 a + b 就不是分钟数了。"
    },
    {
      at: "for (int t = k; t <= m; t += k) {",
      right: "for (int t = k; t <= m; t += k) {",
      wrong: "for (int t = k; t <= m; t++) {",
      ask: "每过 k 分钟看一次，不是每 1 分钟",
      yes: "t += k。",
      no: "写成 t++ 就每分钟都看一次了。"
    },
    {
      at: "for (int t = k; t <= m; t += k) {",
      right: "for (int t = k; t <= m; t += k) {",
      wrong: "for (int t = k; t < m; t += k) {",
      ask: "「一直看到第 m 分钟为止」，m 那次算不算？",
      yes: "算，t <= m。",
      no: "写成 < m 会漏掉正好第 m 分钟那次。"
    },
    {
      at: "int cur = (dep + t) % 1440;",
      right: "int cur = (dep + t) % 1440;",
      wrong: "int cur = dep + t;",
      ask: "过了 23:59 要绕回 0 点",
      yes: "对 1440（一天分钟数）取余。",
      no: "不取余，时刻会超过 24 小时。"
    },
    {
      at: "cout << cur / 60 << ' ' << cur % 60 << endl;",
      right: "cout << cur / 60 << ' ' << cur % 60 << endl;",
      wrong: "cout << cur % 60 << ' ' << cur / 60 << endl;",
      ask: "先输出时还是先输出分？",
      yes: "先时（cur / 60），再分（cur % 60）。",
      no: "顺序反了。"
    }
  ]

});
