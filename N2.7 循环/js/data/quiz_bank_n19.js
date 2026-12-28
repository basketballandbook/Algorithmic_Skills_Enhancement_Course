/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 19 批（N091–N095）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N091 攒钱买盒子 ---------------- */
  'N091': [
    {
      at: "int day = 0;",
      right: "int day = 0;",
      wrong: "int day = 1;",
      ask: "天数从几开始数？",
      yes: "0（攒一天才加 1）。",
      no: "从 1 起会多算一天（样例会输出 6）。"
    },
    {
      at: "while (s < n) {",
      right: "while (s < n) {",
      wrong: "while (s <= n) {",
      ask: "钱正好等于 n 时还要再攒吗？",
      yes: "不用，正好够就算，用 s < n。",
      no: "写成 <= 会多攒一天（样例会输出 6）。"
    },
    {
      at: "s += k;",
      right: "s += k;",
      wrong: "s += 1;",
      ask: "每天放几元？",
      yes: "k 元。",
      no: "写成 1 元，天数就多多了。"
    },
    {
      at: "day++;",
      right: "day++;",
      wrong: "day += 2;",
      ask: "攒一次记几天？",
      yes: "1 天。",
      no: "记 2 天，样例会输出 10。"
    },
    {
      at: "while (s < n) {",
      right: "while (s < n) {",
      wrong: "while (s > n) {",
      ask: "什么时候继续攒？",
      yes: "钱还不够（s < n）的时候。",
      no: "条件写反，一次都不进循环，输出 0。"
    }
  ],

  /* ---------------- N092 杨辉三角 ---------------- */
  'N092': [
    {
      at: "a[0] = 1;",
      right: "a[0] = 1;",
      wrong: "a[0] = 0;",
      ask: "尖上那个数是几？",
      yes: "1。",
      no: "写成 0，整个三角全是 0。"
    },
    {
      at: "for (int j = i; j >= 1; j--) {",
      right: "for (int j = i; j >= 1; j--) {",
      wrong: "for (int j = 1; j <= i; j++) {",
      ask: "要从右往左加，才用得上「上一行」的值",
      yes: "j 从 i 递减到 1。",
      no: "正着加会把这一行刚算出来的值又用上，结果不对。"
    },
    {
      at: "a[j] += a[j - 1];",
      right: "a[j] += a[j - 1];",
      wrong: "a[j] += a[j];",
      ask: "每个数加上「左邻」的值",
      yes: "a[j] += a[j−1]。",
      no: "写成自己加自己，数就翻倍了。"
    },
    {
      at: "for (int j = 0; j <= i; j++) {",
      right: "for (int j = 0; j <= i; j++) {",
      wrong: "for (int j = 0; j < i; j++) {",
      ask: "第 i 行有几个数？",
      yes: "i + 1 个，所以 j <= i。",
      no: "写成 < i 会少印最后一个 1。"
    },
    {
      at: "if (j > 0) cout << ' ';",
      right: "if (j > 0) cout << ' ';",
      wrong: "cout << ' ';",
      ask: "每行第一个数前面要不要空格？",
      yes: "不要。",
      no: "每格都补，行首多一个空格。"
    }
  ],

  /* ---------------- N093 小 S 大战小 Q ---------------- */
  'N093': [
    {
      at: "int s = 0, q = 0;",
      right: "int s = 0, q = 0;",
      wrong: "int s = 1, q = 0;",
      ask: "两队胜局都从 0 起",
      yes: "0。",
      no: "从 1 起就多算一局（样例会输出 3 1）。"
    },
    {
      at: "if (a[i] > b[i]) s++;",
      right: "if (a[i] > b[i]) s++;",
      wrong: "if (a[i] > b[i]) s += 2;",
      ask: "赢一局加几？",
      yes: "加 1。",
      no: "加 2，样例会输出 4 1。"
    },
    {
      at: "else if (a[i] < b[i]) q++;",
      right: "else if (a[i] < b[i]) q++;",
      wrong: "else if (a[i] > b[i]) q++;",
      ask: "Q 什么时候赢？",
      yes: "Q 的战斗力更大（a[i] < b[i]）。",
      no: "条件写反，两队胜局会一样。"
    },
    {
      at: "cout << s << ' ' << q << endl;",
      right: "cout << s << ' ' << q << endl;",
      wrong: "cout << q << ' ' << s << endl;",
      ask: "先印哪队的胜局？",
      yes: "先 S，再 Q。",
      no: "顺序反了。"
    },
    {
      at: "if (s > q) cout << \"S\" << endl;",
      right: "if (s > q) cout << \"S\" << endl;",
      wrong: "if (s < q) cout << \"S\" << endl;",
      ask: "S 胜局多时印 S",
      yes: "s > q。",
      no: "条件写反，样例会印 Q。"
    }
  ],

  /* ---------------- N094 放行李找空位 ---------------- */
  'N094': [
    {
      at: "int bestD = 1000, bestSeat = -1;",
      right: "int bestD = 1000, bestSeat = -1;",
      wrong: "int bestD = 0, bestSeat = -1;",
      ask: "「最近距离」的初值要够大",
      yes: "放 1000（比任何距离都大）。",
      no: "放 0 就永远换不了，最后输出 −1。"
    },
    {
      at: "int d = i - q;",
      right: "int d = i - q;",
      wrong: "int d = q - i;",
      ask: "距离是「位置减 q」，取绝对值后一样",
      yes: "i − q（取正）。",
      no: "写反了也能取正，但语义上要先减 q。"
    },
    {
      at: "if (d < 0) d = -d;",
      right: "if (d < 0) d = -d;",
      wrong: "if (d < 0) d = 0;",
      ask: "差是负数时怎么变成距离？",
      yes: "取相反数（-d）。",
      no: "写成 0，最近距离永远是 0。"
    },
    {
      at: "if (a[i] == 0 && d < bestD) {",
      right: "if (a[i] == 0 && d < bestD) {",
      wrong: "if (a[i] == 1 && d < bestD) {",
      ask: "只在「空位」里挑",
      yes: "a[i] == 0 才是空位。",
      no: "写成 1 挑的是已经放了包的位置。"
    },
    {
      at: "else cout << bestSeat << ' ' << bestD << endl;",
      right: "else cout << bestSeat << ' ' << bestD << endl;",
      wrong: "else cout << bestD << ' ' << bestSeat << endl;",
      ask: "先印位置号还是先印距离？",
      yes: "先位置号，再距离。",
      no: "顺序反了。"
    }
  ],

  /* ---------------- N095 连续 k 个的最大和 ---------------- */
  'N095': [
    {
      at: "int best = 0;",
      right: "int best = 0;",
      wrong: "int best = 1;",
      ask: "最大的和从几起？",
      yes: "0（数都是正数，一定会被换）。",
      no: "从 1 起也没错，但完全是多余的。"
    },
    {
      at: "for (int i = 0; i + k <= n; i++) {",
      right: "for (int i = 0; i + k <= n; i++) {",
      wrong: "for (int i = 0; i + k < n; i++) {",
      ask: "窗口左端最多滑到哪儿？",
      yes: "i + k <= n（最后一窗要算）。",
      no: "写成 < n 会漏掉最后一组；样例会输出 5（正确 6）。"
    },
    {
      at: "int s = 0;",
      right: "int s = 0;",
      wrong: "int s = 1;",
      ask: "每一段的和都从 0 开始算",
      yes: "0。",
      no: "从 1 起每段和都多 1（样例会输出 7）。"
    },
    {
      at: "for (int j = i; j < i + k; j++) s += a[j];",
      right: "for (int j = i; j < i + k; j++) s += a[j];",
      wrong: "for (int j = i; j <= i + k; j++) s += a[j];",
      ask: "窗口里正好 k 个数",
      yes: "j < i + k。",
      no: "写成 <= 会多算一个数。"
    },
    {
      at: "if (s > best) best = s;",
      right: "if (s > best) best = s;",
      wrong: "if (s < best) best = s;",
      ask: "要最大值，什么时候换？",
      yes: "更大才换。",
      no: "条件写反，最后 best 是 0。"
    }
  ]

});
