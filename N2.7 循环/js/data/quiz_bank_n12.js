/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 12 批（N056–N060）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N056 画等腰三角形 ---------------- */
  'N056': [
    {
      at: "for (int j = 1; j <= n - i; j++)",
      right: "for (int j = 1; j <= n - i; j++)",
      wrong: "for (int j = 1; j <= n; j++)",
      ask: "第 i 行前面补几个空格？",
      yes: "n − i 个（越往下越少）。",
      no: "写成 n，每行都空同样多，三角形就歪了。"
    },
    {
      at: "for (int j = 1; j <= n - i; j++)",
      right: "for (int j = 1; j <= n - i; j++)",
      wrong: "for (int j = 1; j <= i; j++)",
      ask: "空格是越往下越多还是越少？",
      yes: "越往下越少（n − i）。",
      no: "写成 i 就反了，上面反而最靠右。"
    },
    {
      at: "for (int k = 1; k <= 2 * i - 1; k++)",
      right: "for (int k = 1; k <= 2 * i - 1; k++)",
      wrong: "for (int k = 1; k <= i; k++)",
      ask: "第 i 行打几个星？",
      yes: "2i − 1 个（1、3、5…）。",
      no: "写成 i 就是 1、2、3 个，不是等腰三角形。"
    },
    {
      at: "for (int k = 1; k <= 2 * i - 1; k++)",
      right: "for (int k = 1; k <= 2 * i - 1; k++)",
      wrong: "for (int k = 1; k <= 2 * i + 1; k++)",
      ask: "第 1 行只要 1 个星",
      yes: "2i − 1（i = 1 时是 1）。",
      no: "写成 2i + 1，第 1 行就是 3 个星。"
    },
    {
      at: "cout << endl;",
      right: "cout << endl;",
      wrong: "cout << ' ';",
      ask: "一行画完要做什么？",
      yes: "换行。",
      no: "换成空格，全部挤在一行。"
    }
  ],

  /* ---------------- N057 破解等式 ---------------- */
  'N057': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "数对的个数从几起？",
      yes: "0。",
      no: "从 1 起就多一对，样例会输出 4。"
    },
    {
      at: "if (a % x != 0) continue;",
      right: "if (a % x != 0) continue;",
      wrong: "if (a % x == 0) continue;",
      ask: "x 必须能整除 a，除不尽就跳过",
      yes: "a % x != 0 时跳过。",
      no: "条件写反，留下的是除不尽的那些；样例会输出 1。"
    },
    {
      at: "if (t < c && (c - t) % b == 0) {",
      right: "if (t < c && (c - t) % b == 0) {",
      wrong: "if (t < c && (c - t) % b == 1) {",
      ask: "y = (c − t) / b 要是整数，余数该是几？",
      yes: "余数 0。",
      no: "写成余 1，几乎凑不出；样例会输出 0。"
    },
    {
      at: "if (t < c && (c - t) % b == 0) {",
      right: "if (t < c && (c - t) % b == 0) {",
      wrong: "if (t <= c && (c - t) % b == 0) {",
      ask: "y 必须是「正整数」，t 能等于 c 吗？",
      yes: "t 要小于 c（否则 y = 0 不是正整数）。",
      no: "写成 <= 会把 y = 0 的情况也算进去。"
    },
    {
      at: "ans++;",
      right: "ans++;",
      wrong: "ans += 2;",
      ask: "凑成一对加几？",
      yes: "加 1。",
      no: "加 2，样例会输出 6。"
    }
  ],

  /* ---------------- N058 手机电量显示 ---------------- */
  'N058': [
    {
      at: "if (p <= 10) {",
      right: "if (p <= 10) {",
      wrong: "if (p < 10) {",
      ask: "「不超过 10」正好 10 算不算 R？",
      yes: "算，要带等号。",
      no: "写成 < 10，10 会显示 L。"
    },
    {
      at: "else if (p <= 20) {",
      right: "else if (p <= 20) {",
      wrong: "else if (p < 20) {",
      ask: "正好 20 显示什么？",
      yes: "题目说 11~20 显示 L，所以 20 是 L。",
      no: "写成 < 20，20 会直接显示数字 20。"
    },
    {
      at: "cout << \"R\" << endl;",
      right: "cout << \"R\" << endl;",
      wrong: "cout << \"r\" << endl;",
      ask: "题目要大写还是小写？",
      yes: "大写 R。",
      no: "小写 r 不对。"
    },
    {
      at: "cout << p << endl;",
      right: "cout << p << endl;",
      wrong: "cout << \"P\" << endl;",
      ask: "电量大于 20 时显示什么？",
      yes: "直接显示数字 p。",
      no: "写成字母 P 就不对了。"
    },
    {
      at: "for (int i = 0; i < n; i++) {",
      right: "for (int i = 0; i < n; i++) {",
      wrong: "for (int i = 0; i <= n; i++) {",
      ask: "一共 n 部手机，循环几圈？",
      yes: "n 圈。",
      no: "写成 <= n 会多读一部（读不到，值不对）。"
    }
  ],

  /* ---------------- N059 考场安排 ---------------- */
  'N059': [
    {
      at: "int sum = 0;",
      right: "int sum = 0;",
      wrong: "int sum = 1;",
      ask: "座位总数从几起？",
      yes: "0。",
      no: "从 1 起会虚多一个座位。"
    },
    {
      at: "sum += r * c;",
      right: "sum += r * c;",
      wrong: "sum += r + c;",
      ask: "一个考场几个座位？",
      yes: "r × c。",
      no: "写成加，座位数就少多了；样例会输出 0。"
    },
    {
      at: "if (sum >= m) {",
      right: "if (sum >= m) {",
      wrong: "if (sum > m) {",
      ask: "座位数正好等于考生数，够用吗？",
      yes: "够，要带等号。",
      no: "写成 > 会把正好够的情况漏掉。"
    },
    {
      at: "halls = i + 1;",
      right: "halls = i + 1;",
      wrong: "halls = i;",
      ask: "第 i 个考场（从 0 数）用到了，一共用了几场？",
      yes: "i + 1 场。",
      no: "写成 i 会少算一场；样例会输出 4（正确 6）。"
    },
    {
      at: "cout << halls * 2 << endl;",
      right: "cout << halls * 2 << endl;",
      wrong: "cout << halls << endl;",
      ask: "每个考场配几名监考员？",
      yes: "2 名，所以要乘 2。",
      no: "不乘 2，样例会输出 3（正确 6）。"
    }
  ],

  /* ---------------- N060 树枝收集 ---------------- */
  'N060': [
    {
      at: "int ok = 0;",
      right: "int ok = 0;",
      wrong: "int ok = 1;",
      ask: "每一根先当合格还是不合格？",
      yes: "先当不合格（0），凑出来再改。",
      no: "一开始就是 1，五根全都算合格。"
    },
    {
      at: "if (x + y == z) ok = 1;",
      right: "if (x + y == z) ok = 1;",
      wrong: "if (x + y == x) ok = 1;",
      ask: "第一组是「手上两根加起来等于候选」",
      yes: "x + y == z。",
      no: "写成 == x，条件就没意义了。"
    },
    {
      at: "if (ok == 1) {",
      right: "if (ok == 1) {",
      wrong: "if (ok == 0) {",
      ask: "什么时候才记这根？",
      yes: "合格（ok == 1）的时候。",
      no: "条件写反，样例会输出 4 100。"
    },
    {
      at: "if (z > best) best = z;",
      right: "if (z > best) best = z;",
      wrong: "if (z < best) best = z;",
      ask: "要留最长的那根",
      yes: "更长才换（z > best）。",
      no: "条件写反，最后 best 是 0。"
    },
    {
      at: "cnt++;",
      right: "cnt++;",
      wrong: "cnt += 2;",
      ask: "合格一根，计数加几？",
      yes: "加 1。",
      no: "加 2，样例会输出 2 8。"
    }
  ]

});
