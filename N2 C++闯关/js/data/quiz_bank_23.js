/* ============================================================
   手写的「代码填空」练习 —— 第 23 批（J122–J126）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J122 风神瞳 ---------------- */
  'J122': [
    {
      at: "long long dx = x0 - x1;",
      right: "long long dx = x0 - x1;",
      wrong: "long long dx = x0 + x1;",
      ask: "横着差几格，是减还是加？",
      yes: "两个坐标相减（x0 − x1）。",
      no: "写成加就不是「差」了，后面所有判断都跟着错。"
    },
    {
      at: "if (dx == 0 || dy == 0) cout << \"Yes\" << endl;",
      right: "if (dx == 0 || dy == 0) cout << \"Yes\" << endl;",
      wrong: "if (dx == 0 && dy == 0) cout << \"Yes\" << endl;",
      ask: "车「同行或同列」就能吃，两个条件怎么连？",
      yes: "同一行或者同一列，用 ||。",
      no: "用 && 要求横竖差都为 0（就是同一个点），样例会输出 No。"
    },
    {
      at: "if (dx == 0 || dy == 0) cout << \"Yes\" << endl;",
      right: "if (dx == 0 || dy == 0) cout << \"Yes\" << endl;",
      wrong: "if (dx == 0) cout << \"Yes\" << endl;",
      ask: "同一行和同一列是不是都要判断？",
      yes: "两个都要，少一个就吃不到。",
      no: "只查同一列；同一行的两个棋子会被判成吃不到。"
    },
    {
      at: "if (dx * dx + dy * dy == 5) cout << \"Yes\" << endl;",
      right: "if (dx * dx + dy * dy == 5) cout << \"Yes\" << endl;",
      wrong: "if (dx * dx + dy * dy == 4) cout << \"Yes\" << endl;",
      ask: "马走「日」字，横竖差的平方和是多少？",
      yes: "1² + 2² = 5。",
      no: "写成 4 就变成走「田」字的一半了，马步全判错。"
    },
    {
      at: "if (dx * dx == 4 && dy * dy == 4) cout << \"Yes\" << endl;",
      right: "if (dx * dx == 4 && dy * dy == 4) cout << \"Yes\" << endl;",
      wrong: "if (dx * dx == 4 || dy * dy == 4) cout << \"Yes\" << endl;",
      ask: "象走「田」字，横竖差都要是 2，怎么连？",
      yes: "两个都要满足，用 &&。",
      no: "用 || 只要一边差 2 就算，象会走到不该走的地方。"
    }
  ],

  /* ---------------- J123 最澄澈的空与海 ---------------- */
  'J123': [
    {
      at: "long long f = 1;",
      right: "long long f = 1;",
      wrong: "long long f = 0;",
      ask: "阶乘的连乘从几开始？",
      yes: "从 1 开始乘。",
      no: "从 0 开始，乘出来永远是 0，答案全错。"
    },
    {
      at: "f = f * i;",
      right: "f = f * i;",
      wrong: "f = f * n;",
      ask: "求 n! 的时候每一轮乘什么？",
      yes: "乘当前的 i（1、2、3…）。",
      no: "每轮都乘 n，算出来是 n 的 n 次方。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "n! 要乘到几？",
      yes: "1 到 n 都要乘。",
      no: "少乘 n；n = 5 会算出 24，正确是 120。"
    },
    {
      at: "long long x = 2 * (f - n);",
      right: "long long x = 2 * (f - n);",
      wrong: "long long x = 2 * (f + n);",
      ask: "x = 2 × (n! − n)，减号别弄反",
      yes: "是减 n。",
      no: "写成加，x 就偏大了。"
    },
    {
      at: "long long y = 2 * (f - 2 * n);",
      right: "long long y = 2 * (f - 2 * n);",
      wrong: "long long y = 2 * (f - n);",
      ask: "y 的式子里是 n! 减 n 还是减 2n？",
      yes: "减 2n。",
      no: "写成减 n，y 就和 x 一样了，两条式子都不满足。"
    },
    {
      at: "cout << x << \" \" << y << \" \" << 2 << endl;",
      right: "cout << x << \" \" << y << \" \" << 2 << endl;",
      wrong: "cout << y << \" \" << x << \" \" << 2 << endl;",
      ask: "三个数按什么顺序输出？",
      yes: "先 x，再 y，最后 z = 2。",
      no: "x、y 换位，代回式子里不成立。"
    }
  ],

  /* ---------------- J124 破碎的历史 ---------------- */
  'J124': [
    {
      at: "long long T = S * 100000000 + 0.5;",
      right: "long long T = S * 100000000 + 0.5;",
      wrong: "long long T = S * 1000000 + 0.5;",
      ask: "输入的小数精确到小数点后几位？",
      yes: "8 位，所以要乘 10⁸。",
      no: "乘少了两位，精度不够，答案会错。"
    },
    {
      at: "int cnt[10005] = {};",
      right: "int cnt[10005] = {};",
      wrong: "int cnt[10005];",
      ask: "这个表一开始要先全填 0 吧？",
      yes: "必须清零，没记录的乘积就是 0。",
      no: "没清零，里面是随机数，乘出来的方案数是乱的。"
    },
    {
      at: "for (int i = 0; i <= 100; i++)",
      right: "for (int i = 0; i <= 100; i++)",
      wrong: "for (int i = 0; i <= 100; i--)",
      ask: "i 从 0 数到 100，是加还是减？",
      yes: "i++，一直加到 100。",
      no: "写 i-- 会越跑越小，停不下来。"
    },
    {
      at: "for (int j = 0; j <= 100; j++) cnt[i * j]++;",
      right: "for (int j = 0; j <= 100; j++) cnt[i * j]++;",
      wrong: "for (int j = 0; j <= 100; j++) cnt[i + j]++;",
      ask: "两个概率相乘的「乘积」怎么来？",
      yes: "(1−p) 的乘积就是两个整数相乘：i * j。",
      no: "写成加，记的就不是乘积了。"
    },
    {
      at: "if (T % p == 0 && T / p <= 10000)",
      right: "if (T % p == 0 && T / p <= 10000)",
      wrong: "if (T % p == 0 || T / p <= 10000)",
      ask: "「除得尽」而且「另一半在表里」，两个条件怎么连？",
      yes: "两个都要满足，用 &&。",
      no: "用 || 会多算很多不可能的情况。"
    },
    {
      at: "ans = ans + cnt[p] * cnt[T / p];",
      right: "ans = ans + cnt[p] * cnt[T / p];",
      wrong: "ans = ans + cnt[p] + cnt[T / p];",
      ask: "两半的配法合起来有几种？",
      yes: "前半几种 × 后半几种，用乘。",
      no: "写成加就不是配法总数了。"
    }
  ],

  /* ---------------- J125 Factorial B ---------------- */
  'J125': [
    {
      at: "long long n;",
      right: "long long n;",
      wrong: "int n;",
      ask: "n 可以到 10¹⁸，用哪种盒子？",
      yes: "long long。",
      no: "int 装不下，读进来就溢出了。"
    },
    {
      at: "if (n < 4) cout << \"No\" << endl;",
      right: "if (n < 4) cout << \"No\" << endl;",
      wrong: "if (n < 3) cout << \"No\" << endl;",
      ask: "3! = 6 是 12 的倍数吗？",
      yes: "不是，所以 n = 3 要输出 No，条件是 n < 4。",
      no: "写成 n < 3，输入 3 会输出 Yes。"
    },
    {
      at: "if (n < 4) cout << \"No\" << endl;",
      right: "if (n < 4) cout << \"No\" << endl;",
      wrong: "if (n > 4) cout << \"No\" << endl;",
      ask: "什么样的情况下 n! 不是 12 的倍数？",
      yes: "n 比 4 小的时候。",
      no: "条件写反，输入 3 会输出 Yes。"
    },
    {
      at: "if (n < 4) cout << \"No\" << endl;",
      right: "if (n < 4) cout << \"No\" << endl;",
      wrong: "if (n <= 4) cout << \"No\" << endl;",
      ask: "4! = 24，是 12 的倍数吗？",
      yes: "是，所以 n = 4 要输出 Yes，条件不能带等号。",
      no: "写成 <= 4，输入 4 会输出 No。"
    },
    {
      at: "if (n < 4) cout << \"No\" << endl;",
      right: "if (n < 4) cout << \"No\" << endl;",
      wrong: "if (n < 4) cout << \"NO\" << endl;",
      ask: "题目要输出什么词？",
      yes: "No（首字母大写）。",
      no: "全大写 NO 不对。"
    }
  ],

  /* ---------------- J126 Stone Gambling S ---------------- */
  'J126': [
    {
      at: "long long x, y;",
      right: "long long x, y;",
      wrong: "int x, y;",
      ask: "石头数可以到 10¹⁸，用哪种盒子？",
      yes: "long long。",
      no: "int 装不下，读进来就是错的数。"
    },
    {
      at: "if (x < y) x = x + 1;",
      right: "if (x < y) x = x + 1;",
      wrong: "if (x < y) x = x - 1;",
      ask: "自己比对方少的时候，从石头堆里拿几块？",
      yes: "拿 1 块，所以是加 1。",
      no: "写成减就变成扔石头，和题目规则相反。"
    },
    {
      at: "if (x < y) x = x + 1;",
      right: "if (x < y) x = x + 1;",
      wrong: "if (x <= y) x = x + 1;",
      ask: "两块数一样多时该怎么办？",
      yes: "题目说「比对方少」才加 1；一样多算「不少于」，要除以 2。",
      no: "写成 <=，一样多也会加 1，规则就错了。"
    },
    {
      at: "else x = x / 2;",
      right: "else x = x / 2;",
      wrong: "else x = x / 3;",
      ask: "不少的时候扔掉一半，只剩多少？",
      yes: "只剩 ⌊x/2⌋，所以除以 2。",
      no: "除以 3 就剩三分之一了。"
    },
    {
      at: "for (int i = 1; i <= T; i++) {",
      right: "for (int i = 1; i <= T; i++) {",
      wrong: "for (int i = 1; i < T; i++) {",
      ask: "一共 T 局，循环转几圈？",
      yes: "T 圈。",
      no: "少一局；样例 T = 1 会一行都不输出。"
    },
    {
      at: "cout << x << \" \" << y << endl;",
      right: "cout << x << \" \" << y << endl;",
      wrong: "cout << y << \" \" << x << endl;",
      ask: "先输出谁的石头数？",
      yes: "先 Farmer John（x），再 Bessie（y）。",
      no: "两人顺序反了，样例会输出 1 0（正确 0 1）。"
    }
  ]

});
