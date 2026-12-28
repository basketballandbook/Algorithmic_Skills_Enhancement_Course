/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 17 批（N081–N085）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N081 挑气球扎一束 ---------------- */
  'N081': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "束数从几起？",
      yes: "0。",
      no: "从 1 起就多一束（样例会输出 10）。"
    },
    {
      at: "for (int x = 0; x <= a; x++) {",
      right: "for (int x = 0; x <= a; x++) {",
      wrong: "for (int x = 1; x <= a; x++) {",
      ask: "红气球可以一只都不取吗？",
      yes: "可以，x 从 0 开始。",
      no: "从 1 起就漏掉了红气球取 0 的那些束。"
    },
    {
      at: "for (int y = x; y <= b; y++) {",
      right: "for (int y = x; y <= b; y++) {",
      wrong: "for (int y = 0; y <= b; y++) {",
      ask: "题目要求「黄的不少于红的」，y 从几起？",
      yes: "从 x 开始。",
      no: "从 0 开始会把 y < x 的组合也算进去。"
    },
    {
      at: "for (int z = y; z <= c; z++) {",
      right: "for (int z = y; z <= c; z++) {",
      wrong: "for (int z = 0; z <= c; z++) {",
      ask: "「蓝的不少于黄的」，z 从几起？",
      yes: "从 y 开始。",
      no: "从 0 开始会多算很多不合规的组合。"
    },
    {
      at: "if (x + y + z > 0) ans++;",
      right: "if (x + y + z > 0) ans++;",
      wrong: "ans++;",
      ask: "能不能一只都不取？",
      yes: "不能，所以要挡住全 0 的那种。",
      no: "不判断会把空束也算一束。"
    }
  ],

  /* ---------------- N082 数一数黄金格 ---------------- */
  'N082': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "黄金格计数从几起？",
      yes: "0。",
      no: "从 1 起就多一格（样例会输出 6）。"
    },
    {
      at: "if (r * c <= x) ans++;",
      right: "if (r * c <= x) ans++;",
      wrong: "if (r + c <= x) ans++;",
      ask: "黄金格的条件是「行号乘列号」不超过 x",
      yes: "r * c <= x。",
      no: "写成加就不是乘积了。"
    },
    {
      at: "if (r * c <= x) ans++;",
      right: "if (r * c <= x) ans++;",
      wrong: "if (r * c < x) ans++;",
      ask: "乘积正好等于 x 算不算黄金格？",
      yes: "「不超过」就包括相等。",
      no: "写成 < 会漏掉乘积正好等于 x 的格子。"
    },
    {
      at: "for (int r = 1; r <= h; r++) {",
      right: "for (int r = 1; r <= h; r++) {",
      wrong: "for (int r = 0; r <= h; r++) {",
      ask: "行号从几开始编号？",
      yes: "从 1 开始。",
      no: "从 0 开始，0 乘任何数都是 0，会凭空多出一行黄金格。"
    },
    {
      at: "for (int c = 1; c <= w; c++) {",
      right: "for (int c = 1; c <= w; c++) {",
      wrong: "for (int c = 1; c < w; c++) {",
      ask: "一共 w 列，最后一列算不算？",
      yes: "算，c <= w。",
      no: "写成 < w 会漏掉最后一列。"
    }
  ],

  /* ---------------- N083 两辆校车的座位 ---------------- */
  'N083': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "搭配种数从几起？",
      yes: "0。",
      no: "从 1 起就多一种（样例会输出 4）。"
    },
    {
      at: "for (int y = x + 1; y <= 99; y++) {",
      right: "for (int y = x + 1; y <= 99; y++) {",
      wrong: "for (int y = x; y <= 99; y++) {",
      ask: "中巴必须比小巴多，y 从几起？",
      yes: "从 x + 1 开始。",
      no: "从 x 开始会把 y == x 和对称的情况也算进去（样例会输出 6）。"
    },
    {
      at: "if (x + y == s) ans++;",
      right: "if (x + y == s) ans++;",
      wrong: "if (x + y <= s) ans++;",
      ask: "两车座位「正好」是 s 才记一种",
      yes: "x + y == s。",
      no: "写成 <= 会多算很多种。"
    },
    {
      at: "if (x + y == s) ans++;",
      right: "if (x + y == s) ans++;",
      wrong: "if (x - y == s) ans++;",
      ask: "是两车座位「加起来」",
      yes: "x + y == s。",
      no: "写成减，永远凑不出来（答案 0）。"
    },
    {
      at: "for (int x = 10; x <= 99; x++) {",
      right: "for (int x = 10; x <= 99; x++) {",
      wrong: "for (int x = 10; x <= s; x++) {",
      ask: "小巴座位是两位数，最大到 99",
      yes: "x <= 99。",
      no: "写成 x <= s，s 小的时候会漏掉一些组合。"
    }
  ],

  /* ---------------- N084 车厢号里有三个 2 ---------------- */
  'N084': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "幸运节数从几起？",
      yes: "0。",
      no: "从 1 起就多一节（样例会输出 3）。"
    },
    {
      at: "int t = i;",
      right: "int t = i;",
      wrong: "int t = 0;",
      ask: "拆位之前要抄一份车号",
      yes: "t = i。",
      no: "t = 0 一位都拆不出来，答案是 0。"
    },
    {
      at: "if (t % 10 == 2) cnt++;",
      right: "if (t % 10 == 2) cnt++;",
      wrong: "if (t / 10 == 2) cnt++;",
      ask: "比的是「末位数字」等于 2",
      yes: "t % 10 == 2。",
      no: "拿商去比就不是一位数字了。"
    },
    {
      at: "if (cnt == 3) ans++;",
      right: "if (cnt == 3) ans++;",
      wrong: "if (cnt >= 3) ans++;",
      ask: "题目要「正好三次」",
      yes: "cnt == 3。",
      no: "写成 >= 3，2222（四个 2）也会被算进去（样例会输出 3）。"
    },
    {
      at: "for (int i = l; i <= r; i++) {",
      right: "for (int i = l; i <= r; i++) {",
      wrong: "for (int i = l; i < r; i++) {",
      ask: "r 这节车厢算不算？",
      yes: "算，i <= r。",
      no: "写成 < r 会漏掉最后一节（样例会输出 1）。"
    }
  ],

  /* ---------------- N085 数字加密 ---------------- */
  'N085': [
    {
      at: "int n, sum = 0;",
      right: "int n, sum = 0;",
      wrong: "int n, sum = 1;",
      ask: "总和从几起？",
      yes: "0。",
      no: "从 1 起答案会多 1（样例会输出 146）。"
    },
    {
      at: "int x, mx = 0, cnt = 0;",
      right: "int x, mx = 0, cnt = 0;",
      wrong: "int x, mx = 1, cnt = 0;",
      ask: "「最大位」的擂台一开始放几？",
      yes: "0（不会有比它更小的数字位）。",
      no: "写 1 也能跑，但万一出现全是 0 的数就不对了。"
    },
    {
      at: "if (x % 10 > mx) mx = x % 10;",
      right: "if (x % 10 > mx) mx = x % 10;",
      wrong: "if (x % 10 < mx) mx = x % 10;",
      ask: "要留「最大的那一位」",
      yes: "更大才换（>）。",
      no: "条件写反，留成了最小的那一位。"
    },
    {
      at: "cnt++;",
      right: "cnt++;",
      wrong: "cnt += 2;",
      ask: "拆掉一位，位数加几？",
      yes: "加 1。",
      no: "加 2 位数就翻倍，拼出来的数会多几位。"
    },
    {
      at: "v = v * 10 + mx;",
      right: "v = v * 10 + mx;",
      wrong: "v = v + mx;",
      ask: "每一位都是「往左挪一格再接上 mx」",
      yes: "v * 10 + mx。",
      no: "只加 mx，拼出来就不对了。"
    }
  ]

});
