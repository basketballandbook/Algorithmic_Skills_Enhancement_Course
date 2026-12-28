/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 24 批（N116–N120）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N116 果园里挑苹果 ---------------- */
  'N116': [
    {
      at: "int mx = 0;",
      right: "int mx = 0;",
      wrong: "int mx = 1;",
      ask: "前 k 个里最大的，擂台先放几？",
      yes: "0（苹果大小都是正整数）。",
      no: "放 1 也能跑，但如果苹果都很小就判错了。"
    },
    {
      at: "for (int i = 0; i < k; i++)",
      right: "for (int i = 0; i < k; i++)",
      wrong: "for (int i = 0; i < n; i++)",
      ask: "擂台只在前 k 个里打",
      yes: "i < k。",
      no: "写成 i < n 就把后面的也算进擂台了；样例会输出 5（正确 4）。"
    },
    {
      at: "if (a[i] > mx) mx = a[i];",
      right: "if (a[i] > mx) mx = a[i];",
      wrong: "if (a[i] < mx) mx = a[i];",
      ask: "要留最大的，什么时候换？",
      yes: "更大才换（>）。",
      no: "条件写反，留下的是最小的。"
    },
    {
      at: "int ans = a[n - 1];",
      right: "int ans = a[n - 1];",
      wrong: "int ans = a[0];",
      ask: "「一直没找到更大的」时的保底答案是哪个？",
      yes: "最后一个苹果 a[n−1]。",
      no: "写成 a[0]，保底就变成第一个了。"
    },
    {
      at: "ans = a[i];",
      right: "ans = a[i];",
      wrong: "ans = mx;",
      ask: "选中的是「第一个比 mx 大的苹果」",
      yes: "ans = a[i]。",
      no: "写成 mx，输出的还是前 k 个里的最大值（样例会输出 3）。"
    },
    {
      at: "break;",
      right: "break;",
      wrong: "continue;",
      ask: "找到「第一个」更大的就停",
      yes: "break。",
      no: "用 continue 会一直往后找，最后输出 5（正确 4）。"
    }
  ],

  /* ---------------- N117 金苹果岛 ---------------- */
  'N117': [
    {
      at: "int cap = 1;",
      right: "int cap = 1;",
      wrong: "int cap = 0;",
      ask: "一开始的代码能力是几？",
      yes: "1。",
      no: "从 0 起，后面的数全不对（样例会输出 3）。"
    },
    {
      at: "cap = cap * 2 + a;",
      right: "cap = cap * 2 + a;",
      wrong: "cap = cap + a;",
      ask: "每吃一个苹果，能力先翻倍再加 a",
      yes: "cap * 2 + a。",
      no: "少了翻倍，样例会输出 3。"
    },
    {
      at: "cap = cap * 2 + a;",
      right: "cap = cap * 2 + a;",
      wrong: "cap = cap * 2 - a;",
      ask: "苹果上的数是加还是减？",
      yes: "加上（负数就自然变成减）。",
      no: "写成减，正数苹果也会被扣掉。"
    },
    {
      at: "for (int i = 0; i < n; i++) {",
      right: "for (int i = 0; i < n; i++) {",
      wrong: "for (int i = 0; i <= n; i++) {",
      ask: "一共 n 个苹果，循环几圈？",
      yes: "n 圈。",
      no: "写成 <= n 会多读一个（读不到，值不对）。"
    },
    {
      at: "cin >> a;",
      right: "cin >> a;",
      wrong: "cin >> n;",
      ask: "每圈读的是「苹果上的数」",
      yes: "cin >> a。",
      no: "读进 n 就把圈数改了，还读不到苹果。"
    }
  ],

  /* ---------------- N118 幸运 ---------------- */
  'N118': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt = 1;",
      ask: "幸运数个数从几起？",
      yes: "0。",
      no: "从 1 起就多一个（样例会输出 5）。"
    },
    {
      at: "int a = x / 100;",
      right: "int a = x / 100;",
      wrong: "int a = x % 100;",
      ask: "百位怎么取？",
      yes: "除以 100。",
      no: "取余拿到的是后两位。"
    },
    {
      at: "int b = x / 10 % 10;",
      right: "int b = x / 10 % 10;",
      wrong: "int b = x / 100 % 10;",
      ask: "十位怎么取？",
      yes: "除以 10 再取末位。",
      no: "除以 100 拿到的是百位。"
    },
    {
      at: "if (a + c == b) cnt++;",
      right: "if (a + c == b) cnt++;",
      wrong: "if (a + b == c) cnt++;",
      ask: "题目要求「百位加个位等于十位」",
      yes: "a + c == b。",
      no: "写成 a + b == c 就配错位了。"
    },
    {
      at: "for (int x = 100; x <= n; x++) {",
      right: "for (int x = 100; x <= n; x++) {",
      wrong: "for (int x = 100; x < n; x++) {",
      ask: "N 本身也要检查",
      yes: "x <= n。",
      no: "写成 < n 会漏掉 N 这个数（如果它正好是幸运数）。"
    }
  ],

  /* ---------------- N119 左右核对 ---------------- */
  'N119': [
    {
      at: "int j = n - 1 - i;",
      right: "int j = n - 1 - i;",
      wrong: "int j = n - i;",
      ask: "从右数第 i 个的下标是几？",
      yes: "n − 1 − i。",
      no: "写成 n − i 会往后错一位（甚至越界），样例会输出 0 1 1 1 0。"
    },
    {
      at: "if (a[i] == a[j]) cout << 1;",
      right: "if (a[i] == a[j]) cout << 1;",
      wrong: "if (a[i] != a[j]) cout << 1;",
      ask: "两个数「相等」时印 1",
      yes: "a[i] == a[j]。",
      no: "条件写反，相等的反而印 0（样例会全 0）。"
    },
    {
      at: "if (a[i] == a[j]) cout << 1;",
      right: "if (a[i] == a[j]) cout << 1;",
      wrong: "if (a[i] == a[j]) cout << 0;",
      ask: "相等时印的是 1 还是 0？",
      yes: "印 1。",
      no: "印 0 就全反了。"
    },
    {
      at: "for (int i = 0; i < n; i++) {",
      right: "for (int i = 0; i < n; i++) {",
      wrong: "for (int i = 0; i < n - 1; i++) {",
      ask: "题目要输出 n 个 0 或 1",
      yes: "i < n。",
      no: "写成 n−1 会少印最后一个（样例会输出 4 个数）。"
    },
    {
      at: "if (i + 1 < n) cout << ' ';",
      right: "if (i + 1 < n) cout << ' ';",
      wrong: "if (i + 1 <= n) cout << ' ';",
      ask: "最后一个数后面要不要空格？",
      yes: "不要，i + 1 < n 才补。",
      no: "写成 <= n，行末会多一个空格，而且不再换行。"
    }
  ],

  /* ---------------- N120 成绩补录 ---------------- */
  'N120': [
    {
      at: "for (int i = 1; i <= n; i++) score[i] = -1;",
      right: "for (int i = 1; i <= n; i++) score[i] = -1;",
      wrong: "for (int i = 1; i <= n; i++) score[i] = 0;",
      ask: "「还没录过」用几来标记？",
      yes: "−1（成绩不会为负）。",
      no: "标成 0 再判 −1 就永远判不到，没录过的课会数成 0 门。"
    },
    {
      at: "score[c] = s;",
      right: "score[c] = s;",
      wrong: "score[i] = s;",
      ask: "成绩记到哪一门课上？",
      yes: "课程号 c。",
      no: "记到 i 上去，就跟课程号无关了；样例会输出 0 2。"
    },
    {
      at: "if (score[i] == -1) none++;",
      right: "if (score[i] == -1) none++;",
      wrong: "if (score[i] == 0) none++;",
      ask: "哪一门算「没录过」？",
      yes: "还是 −1 的。",
      no: "判 0 就判不到了。"
    },
    {
      at: "int none = 0, low = 0;",
      right: "int none = 0, low = 0;",
      wrong: "int none = 1, low = 0;",
      ask: "两个计数器都从 0 起",
      yes: "0。",
      no: "从 1 起就多一门（样例会输出 2 1）。"
    },
    {
      at: "else if (score[i] < 60) low++;",
      right: "else if (score[i] < 60) low++;",
      wrong: "else if (score[i] <= 60) low++;",
      ask: "「不到 60 分」正好 60 算吗？",
      yes: "不算（60 分及格）。",
      no: "写成 <= 60 会把 60 分也算成低分。"
    }
  ]

});
