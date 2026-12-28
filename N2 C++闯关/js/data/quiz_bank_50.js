/* ============================================================
   手写的「代码填空」练习 —— 第 50 批（J258–J263）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J258 庆典队列 ---------------- */
  'J258': [
    {
      at: "cout << n / A << endl;",
      right: "cout << n / A << endl;",
      wrong: "cout << n % A << endl;",
      ask: "每行几个人，用除还是取余？",
      yes: "整除（n / A）得到每行人数。",
      no: "取余是剩下几个没排进去的人。"
    },
    {
      at: "cout << n / A << endl;",
      right: "cout << n / A << endl;",
      wrong: "cout << n * A << endl;",
      ask: "是分份还是乘起来？",
      yes: "除（分成 A 行）。",
      no: "写成乘，50 人会输出 550。"
    },
    {
      at: "cout << n / A << endl;",
      right: "cout << n / A << endl;",
      wrong: "cout << (n + A - 1) / A << endl;",
      ask: "题目说不一定要把所有人排进去",
      yes: "所以是向下取整（直接除），不是往上凑。",
      no: "写成向上取整，50 人 11 行会输出 5（正确 4）。"
    },
    {
      at: "cout << n / A << endl;",
      right: "cout << n / A << endl;",
      wrong: "cout << A / n << endl;",
      ask: "谁除以谁？",
      yes: "总人数除以行数。",
      no: "反着除，50 / 11 会变成 11 / 50 = 0。"
    },
    {
      at: "cin >> n >> A;",
      right: "cin >> n >> A;",
      wrong: "cin >> A >> n;",
      ask: "先给人数还是行数？",
      yes: "先 n（人数），再 A（行数）。",
      no: "读反了，50 和 11 会互换。"
    }
  ],

  /* ---------------- J259 朱猪时刻 ---------------- */
  'J259': [
    {
      at: "cout << (3 - m % 5 + 5) % 5 << endl;",
      right: "cout << (3 - m % 5 + 5) % 5 << endl;",
      wrong: "cout << (m % 5 - 3 + 5) % 5 << endl;",
      ask: "要「补到余 3」，是谁减谁？",
      yes: "3 减去现在余数（3 − m % 5）。",
      no: "反着减，08:15 会输出 2（正确 3）。"
    },
    {
      at: "cout << (3 - m % 5 + 5) % 5 << endl;",
      right: "cout << (3 - m % 5 + 5) % 5 << endl;",
      wrong: "cout << 3 - m / 5 << endl;",
      ask: "比的是分钟对 5 的余数，不是商",
      yes: "用 m % 5。",
      no: "用 m / 5 就没意义了；08:15 会输出 0。"
    },
    {
      at: "cout << (3 - m % 5 + 5) % 5 << endl;",
      right: "cout << (3 - m % 5 + 5) % 5 << endl;",
      wrong: "cout << 5 - m % 5 << endl;",
      ask: "余数要补到 3，不是补到 5",
      yes: "3 − m % 5，再加 5 取余。",
      no: "补到 5 就变成下一个整 5 分了。"
    },
    {
      at: "cout << (3 - m % 5 + 5) % 5 << endl;",
      right: "cout << (3 - m % 5 + 5) % 5 << endl;",
      wrong: "cout << (3 - m % 5) << endl;",
      ask: "余数已经是 3 时，答案应该是 0",
      yes: "加 5 再 %5 才能保证结果在 0~4。",
      no: "不加 5 取余，余数大于 3 时会输出负数。"
    },
    {
      at: "cin >> h >> m;",
      right: "cin >> h >> m;",
      wrong: "cin >> m >> h;",
      ask: "输入是「hh mm」，先小时",
      yes: "先 h 再 m。",
      no: "读反了，08 15 会变成 h=15、m=8。"
    }
  ],

  /* ---------------- J260 商店折扣 ---------------- */
  'J260': [
    {
      at: "double b = p * n / 10.0;",
      right: "double b = p * n / 10.0;",
      wrong: "double b = p * n / 10;",
      ask: "打 n 折是原价乘 n 除以 10，要留小数",
      yes: "除以 10.0。",
      no: "除以 10 是整除，结果被截断；样例会输出 2.00（正确 2.20）。"
    },
    {
      at: "double b = p * n / 10.0;",
      right: "double b = p * n / 10.0;",
      wrong: "double b = p + n / 10.0;",
      ask: "打折是「乘 n 再除 10」",
      yes: "p * n / 10.0。",
      no: "写成加，折扣就算错了。"
    },
    {
      at: "if (b < a) a = b;",
      right: "if (b < a) a = b;",
      wrong: "if (b > a) a = b;",
      ask: "两个方案里要留便宜的那个",
      yes: "打折更便宜才换（b < a）。",
      no: "写成 >，留下的反而是贵的；样例会输出 4.00。"
    },
    {
      at: "printf(\"%.2f\\n\", a);",
      right: "printf(\"%.2f\\n\", a);",
      wrong: "printf(\"%.1f\\n\", a);",
      ask: "题目要保留几位小数？",
      yes: "两位。",
      no: "一位会输出 2.2。"
    },
    {
      at: "if (p >= x) a = p - y;",
      right: "if (p >= x) a = p - y;",
      wrong: "if (p > x) a = p - y;",
      ask: "「满 x 元」正好 x 元算不算？",
      yes: "算，要带等号。",
      no: "写成 >，正好 x 元就用不了满减。"
    }
  ],

  /* ---------------- J261 小 K 的疑惑 ---------------- */
  'J261': [
    {
      at: "int yellow = (a - 1) * (b - 1);",
      right: "int yellow = (a - 1) * (b - 1);",
      wrong: "int yellow = a * b;",
      ask: "第一行和第一列是红帽，黄帽占多少？",
      yes: "剥掉一行一列：(a−1) × (b−1)。",
      no: "用 a × b 就把红帽也算进去了。"
    },
    {
      at: "int yellow = (a - 1) * (b - 1);",
      right: "int yellow = (a - 1) * (b - 1);",
      wrong: "int yellow = (a - 1) + (b - 1);",
      ask: "行和列是乘还是加？",
      yes: "乘（方阵的格子数）。",
      no: "写成加，4 6 会算出 8。"
    },
    {
      at: "int yellow = (a - 1) * (b - 1);",
      right: "int yellow = (a - 1) * (b - 1);",
      wrong: "int yellow = (a - 1) * b;",
      ask: "第一列也要剥掉吧？",
      yes: "两个都要减 1。",
      no: "只减行，4 6 会算出 18。"
    },
    {
      at: "cout << yellow - 1 << endl;",
      right: "cout << yellow - 1 << endl;",
      wrong: "cout << yellow << endl;",
      ask: "小 K 自己看不到自己，他那顶黄帽要减掉",
      yes: "yellow − 1。",
      no: "不减 1，4 6 会输出 15（正确 14）。"
    },
    {
      at: "cin >> a >> b;",
      right: "cin >> a >> b;",
      wrong: "cin >> b >> a;",
      ask: "先给行数还是列数？",
      yes: "先 a（行），再 b（列）。",
      no: "读反了；4 6 碰巧结果一样，换成 4 7 就错了。"
    }
  ],

  /* ---------------- J262 曼波 No More ---------------- */
  'J262': [
    {
      at: "cout << (x2 / r - x1 / r + 1) * (y2 / c - y1 / c + 1) << endl;",
      right: "cout << (x2 / r - x1 / r + 1) * (y2 / c - y1 / c + 1) << endl;",
      wrong: "cout << (x2 / r - x1 / r) * (y2 / c - y1 / c) << endl;",
      ask: "从第 a 片到第 b 片，一共几片？",
      yes: "b − a + 1（两头都算）。",
      no: "少了 +1，样例会输出 4（正确 9）。"
    },
    {
      at: "cout << (x2 / r - x1 / r + 1) * (y2 / c - y1 / c + 1) << endl;",
      right: "cout << (x2 / r - x1 / r + 1) * (y2 / c - y1 / c + 1) << endl;",
      wrong: "cout << (x2 / r - x1 / r) * (y2 / c - y1 / c + 1) << endl;",
      ask: "竖着的那一项也要 +1",
      yes: "两边都 +1。",
      no: "少一个 +1，样例会输出 6。"
    },
    {
      at: "cout << (x2 / r - x1 / r + 1) * (y2 / c - y1 / c + 1) << endl;",
      right: "cout << (x2 / r - x1 / r + 1) * (y2 / c - y1 / c + 1) << endl;",
      wrong: "cout << (x2 / r - x1 / r + 1) * (y2 / c - y1 / c) << endl;",
      ask: "横着的那一项也要 +1",
      yes: "两边都 +1。",
      no: "少一个 +1，样例会输出 6。"
    },
    {
      at: "cout << (x2 / r - x1 / r + 1) * (y2 / c - y1 / c + 1) << endl;",
      right: "cout << (x2 / r - x1 / r + 1) * (y2 / c - y1 / c + 1) << endl;",
      wrong: "cout << (x2 / r - x1 / r + 1) + (y2 / c - y1 / c + 1) << endl;",
      ask: "竖片数和横片数怎么合？",
      yes: "相乘，才是总片数。",
      no: "写成加，样例会输出 6。"
    },
    {
      at: "cin >> x1 >> y1 >> x2 >> y2;",
      right: "cin >> x1 >> y1 >> x2 >> y2;",
      wrong: "cin >> x1 >> y1 >> y2 >> x2;",
      ask: "第二行是「左上 x y、右下 x y」",
      yes: "按 x1 y1 x2 y2 读。",
      no: "后两个换位，右下角坐标就错了。"
    }
  ],

  /* ---------------- J263 环保能量球 ---------------- */
  'J263': [
    {
      at: "cout << n + n / x << endl;",
      right: "cout << n + n / x << endl;",
      wrong: "cout << n << endl;",
      ask: "除了走路点数，还有里程奖励",
      yes: "要加上 n / x（走满几段）。",
      no: "只输出 n，奖励就漏了。"
    },
    {
      at: "cout << n + n / x << endl;",
      right: "cout << n + n / x << endl;",
      wrong: "cout << n * n / x << endl;",
      ask: "奖励是「段数」，不是 n 乘段数",
      yes: "n + n / x。",
      no: "写成乘，5 公里 2 一段会输出 12。"
    },
    {
      at: "cout << n + n / x << endl;",
      right: "cout << n + n / x << endl;",
      wrong: "cout << n / x << endl;",
      ask: "走路本身也要给能量",
      yes: "n + n / x。",
      no: "只输出奖励，走路点数漏了。"
    },
    {
      at: "cout << n + n / x << endl;",
      right: "cout << n + n / x << endl;",
      wrong: "cout << n + x << endl;",
      ask: "奖励是按「每 x 公里一段」数出来的，不是加 x",
      yes: "n / x 才是段数。",
      no: "写成 n + x，2 公里和 5 一段会输出 7（正确 2）。"
    },
    {
      at: "for (int i = 0; i < t; i++) {",
      right: "for (int i = 0; i < t; i++) {",
      wrong: "for (int i = 0; i <= t; i++) {",
      ask: "一共 t 组数据，转几圈？",
      yes: "t 圈（0 到 t−1）。",
      no: "写成 <= t 会多读一组，读不到数据。"
    },
    {
      at: "cin >> n >> x;",
      right: "cin >> n >> x;",
      wrong: "cin >> x >> n;",
      ask: "每组先给公里数，再给奖励间隔",
      yes: "先 n 再 x。",
      no: "读反了，5 和 2 会互换。"
    }
  ]

});
