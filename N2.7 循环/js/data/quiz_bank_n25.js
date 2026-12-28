/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 25 批（N121–N124，收官）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N121 带 3 的数字有几个 ---------------- */
  'N121': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "计数器从几起？",
      yes: "0。",
      no: "从 1 起就多一个（样例会输出 5）。"
    },
    {
      at: "int x = i;",
      right: "int x = i;",
      wrong: "int x = 0;",
      ask: "拆位之前要抄一份 i",
      yes: "x = i。",
      no: "x = 0 一位都拆不出来，答案是 0。"
    },
    {
      at: "if (x % 10 == 3) {",
      right: "if (x % 10 == 3) {",
      wrong: "if (x / 10 == 3) {",
      ask: "比的是「最后一位」等于 3",
      yes: "x % 10 == 3。",
      no: "拿商去比就不是一位数字了。"
    },
    {
      at: "ans++;",
      right: "ans++;",
      wrong: "ans += 2;",
      ask: "一个数不管有几位是 3，都只算一次",
      yes: "加 1。",
      no: "加 2，样例会输出 8。"
    },
    {
      at: "while (x > 0) {",
      right: "while (x > 0) {",
      wrong: "while (x > 1) {",
      ask: "x 变成 0 才拆完",
      yes: "x > 0 就继续。",
      no: "写成 > 1，只剩一位的数（比如 3）就拆不到了。"
    }
  ],

  /* ---------------- N122 画一个加号菱形 ---------------- */
  'N122': [
    {
      at: "int w = 2 * n - 1;",
      right: "int w = 2 * n - 1;",
      wrong: "int w = 2 * n + 1;",
      ask: "菱形一共 2n−1 行（也是 2n−1 列）",
      yes: "2 * n - 1。",
      no: "写成 2n+1，图就多了一圈。"
    },
    {
      at: "int d = r - (n - 1);",
      right: "int d = r - (n - 1);",
      wrong: "int d = r - n;",
      ask: "中间那一行是第 r = n−1 行",
      yes: "r − (n − 1)。",
      no: "写成 r − n 会整体偏一行，形状就歪了。"
    },
    {
      at: "if (d < 0) d = -d;",
      right: "if (d < 0) d = -d;",
      wrong: "if (d < 0) d = 0;",
      ask: "离中间行有多远，负的要翻正",
      yes: "d = -d。",
      no: "写成 0，上半部分全挤到中间去了。"
    },
    {
      at: "if (c == d || c == w - 1 - d) cout << '+';",
      right: "if (c == d || c == w - 1 - d) cout << '+';",
      wrong: "if (c == d) cout << '+';",
      ask: "每一行有「左右对称的两个」加号",
      yes: "c == d 或 c == w − 1 − d。",
      no: "只判左边，右半边就没了。"
    },
    {
      at: "else cout << '.';",
      right: "else cout << '.';",
      wrong: "else cout << '+';",
      ask: "加号以外的地方打什么？",
      yes: "句点 .",
      no: "都打加号就变成实心块了。"
    }
  ],

  /* ---------------- N123 一条线上的雷 ---------------- */
  'N123': [
    {
      at: "int a[15] = {};",
      right: "int a[15] = {};",
      wrong: "int a[15];",
      ask: "先把「有没有雷」全清成 0",
      yes: "要（= {}）。",
      no: "没清零，里面是随机数，雷数全乱。"
    },
    {
      at: "a[p] = 1;",
      right: "a[p] = 1;",
      wrong: "a[i] = 1;",
      ask: "有雷的是「编号 p」那一格",
      yes: "a[p] = 1。",
      no: "标到 i 上就跟雷的位置无关了；样例会输出 2 1 1 1 1。"
    },
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt = 1;",
      ask: "每一格的计数先归零",
      yes: "0。",
      no: "从 1 起每格都多 1（样例会输出 2 2 3 2 2）。"
    },
    {
      at: "for (int j = i - 1; j <= i + 1; j++) {",
      right: "for (int j = i - 1; j <= i + 1; j++) {",
      wrong: "for (int j = i; j <= i; j++) {",
      ask: "要数「自己加上左右紧挨着的」",
      yes: "j 从 i−1 到 i+1。",
      no: "只看自己，答案就变成 0 1 0 1 0。"
    },
    {
      at: "if (j < 1 || j > n) continue;",
      right: "if (j < 1 || j > n) continue;",
      wrong: "if (j < 1) continue;",
      ask: "右边越界（j > n）也要跳过",
      yes: "两个边界都判。",
      no: "只判左边，右边会读到数组外（虽然是 0，但不稳）。"
    }
  ],

  /* ---------------- N124 编号换行换列 ---------------- */
  'N124': [
    {
      at: "int r = (p - 1) / m + 1;",
      right: "int r = (p - 1) / m + 1;",
      wrong: "int r = p / m;",
      ask: "编号 p 在第几行？",
      yes: "(p − 1) / m + 1。",
      no: "写成 p / m，样例会输出 1 和 2（正确 2 和 3）。"
    },
    {
      at: "int c = (p - 1) % m + 1;",
      right: "int c = (p - 1) % m + 1;",
      wrong: "int c = p % m + 1;",
      ask: "列号也要「先减 1 再取余加 1」",
      yes: "(p − 1) % m + 1。",
      no: "少了减 1，整行的列号都会偏一位；样例会输出 2 3。"
    },
    {
      at: "int c = (p - 1) % m + 1;",
      right: "int c = (p - 1) % m + 1;",
      wrong: "int c = (p - 1) % m;",
      ask: "列号从 1 开始数",
      yes: "余数还要加 1。",
      no: "不加 1，第一列会变成 0。"
    },
    {
      at: "cout << r << ' ' << c << '\\n';",
      right: "cout << r << ' ' << c << '\\n';",
      wrong: "cout << c << ' ' << r << '\\n';",
      ask: "先输出行号还是列号？",
      yes: "先行号，再列号。",
      no: "顺序反了。"
    },
    {
      at: "for (int i = 0; i < k; i++) {",
      right: "for (int i = 0; i < k; i++) {",
      wrong: "for (int i = 0; i <= k; i++) {",
      ask: "一共问 k 个编号，循环几圈？",
      yes: "k 圈。",
      no: "写成 <= k 会多问一个（读不到，数据错位）。"
    }
  ]

});
