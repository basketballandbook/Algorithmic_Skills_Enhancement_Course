/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 4 批（N016–N020）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N016 数出二进制里的 1 ---------------- */
  'N016': [
    {
      at: "int total = 0;",
      right: "int total = 0;",
      wrong: "int total = 1;",
      ask: "1 的总数从几开始记？",
      yes: "0。",
      no: "从 1 起就多数一个。"
    },
    {
      at: "while (x > 0) {",
      right: "while (x > 0) {",
      wrong: "while (x > 1) {",
      ask: "拆到 0 才停，什么时候结束？",
      yes: "x 变成 0 才停（x > 0 继续）。",
      no: "写成 x > 1，最高位的 1 会漏掉。"
    },
    {
      at: "if (x % 2 == 1) {",
      right: "if (x % 2 == 1) {",
      wrong: "if (x % 2 == 0) {",
      ask: "什么时候记一笔？",
      yes: "最低位是 1（x % 2 == 1）的时候。",
      no: "条件写反，数的是 0 的个数。"
    },
    {
      at: "x /= 2;",
      right: "x /= 2;",
      wrong: "x /= 10;",
      ask: "二进制是一位一位往右挪，除以几？",
      yes: "除以 2。",
      no: "除以 10 是十进制，二进制就不对了。"
    },
    {
      at: "cout << total << ' ' << total % 2 << endl;",
      right: "cout << total << ' ' << total % 2 << endl;",
      wrong: "cout << total << ' ' << total / 2 << endl;",
      ask: "校验码：1 的总数是奇数就 1、偶数就 0",
      yes: "总数对 2 取余（total % 2）。",
      no: "写成除以 2 得到的是商，不是 0/1。"
    }
  ],

  /* ---------------- N017 金字塔的石块 ---------------- */
  'N017': [
    {
      at: "int total = 0;",
      right: "int total = 0;",
      wrong: "int total = 1;",
      ask: "石块总数从几起？",
      yes: "0。",
      no: "从 1 起就多一块，5 层会输出 56。"
    },
    {
      at: "total += i * i;",
      right: "total += i * i;",
      wrong: "total += i;",
      ask: "第 i 层要几块？",
      yes: "i × i 块。",
      no: "写成 i 就变成 1+2+…+5 = 15 了（正确 55）。"
    },
    {
      at: "total += i * i;",
      right: "total += i * i;",
      wrong: "total = i * i;",
      ask: "每层都要累加进总数",
      yes: "累加（+=）。",
      no: "用 = 覆盖，最后只剩第 n 层。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "一共垒 n 层，走几层？",
      yes: "n 层（1 到 n）。",
      no: "写成 < n 少算最后一层，5 层会输出 30。"
    },
    {
      at: "cout << total << endl;",
      right: "cout << total << endl;",
      wrong: "cout << n << endl;",
      ask: "最后输出什么？",
      yes: "石块总数 total。",
      no: "输出 n 是层数。"
    }
  ],

  /* ---------------- N018 考试判定 ---------------- */
  'N018': [
    {
      at: "int need = B;",
      right: "int need = B;",
      wrong: "int need = A;",
      ask: "默认先按哪一类的线算？",
      yes: "II 类（B），因为下面只把 I 类改成 A。",
      no: "从 A 开始，II 类的人会用错线。"
    },
    {
      at: "if (op == 1) need = A;",
      right: "if (op == 1) need = A;",
      wrong: "need = B;",
      ask: "I 类的人要用哪条线？",
      yes: "A 线，所以 op == 1 时换成 A。",
      no: "写成固定 B，样例第二个 4 分会判成不通过（正确 Y）。"
    },
    {
      at: "if (x >= need) cout << 'Y';",
      right: "if (x >= need) cout << 'Y';",
      wrong: "if (x > need) cout << 'Y';",
      ask: "正好压线算不算通过？",
      yes: "题目说「到了及格线就算通过」，要带等号。",
      no: "写成 >，正好 4 分会打成 N。"
    },
    {
      at: "if (x >= need) cout << 'Y';",
      right: "if (x >= need) cout << 'Y';",
      wrong: "if (x >= need) cout << 'y';",
      ask: "题目要大写还是小写？",
      yes: "大写 Y。",
      no: "小写 y 不对。"
    },
    {
      at: "else cout << 'N';",
      right: "else cout << 'N';",
      wrong: "else cout << 'Y';",
      ask: "没够线打什么？",
      yes: "打 N。",
      no: "两个分支都打 Y，就全是通过了。"
    }
  ],

  /* ---------------- N019 黑白方格 ---------------- */
  'N019': [
    {
      at: "if ((i + j) % 2 == 0) cout << '#';",
      right: "if ((i + j) % 2 == 0) cout << '#';",
      wrong: "if ((i + j) % 2 == 1) cout << '#';",
      ask: "行号加列号是偶数时填什么？",
      yes: "填 #。",
      no: "条件写反，颜色全反了。"
    },
    {
      at: "if ((i + j) % 2 == 0) cout << '#';",
      right: "if ((i + j) % 2 == 0) cout << '#';",
      wrong: "if (i % 2 == 0) cout << '#';",
      ask: "颜色由行号和列号一起决定",
      yes: "用 i + j。",
      no: "只看行号，整行都是同一个颜色。"
    },
    {
      at: "else cout << '.';",
      right: "else cout << '.';",
      wrong: "else cout << '#';",
      ask: "余 0 的格子填 # 还是 .？",
      yes: "填 #。",
      no: "写成 . 就全变成点阵了。"
    },
    {
      at: "cout << endl;",
      right: "cout << endl;",
      wrong: "cout << ' ';",
      ask: "一行填满后要做什么？",
      yes: "换行。",
      no: "换成空格，全挤在一行。"
    },
    {
      at: "for (int j = 0; j < n; j++) {",
      right: "for (int j = 0; j < n; j++) {",
      wrong: "for (int j = 0; j <= n; j++) {",
      ask: "每行有几格？",
      yes: "n 格（0 到 n−1）。",
      no: "写成 <= n 每行多一格，就不方了。"
    }
  ],

  /* ---------------- N020 棋盘上的麦子 ---------------- */
  'N020': [
    {
      at: "int cell = 1, sum = 0;",
      right: "int cell = 1, sum = 0;",
      wrong: "int cell = 1, sum = 1;",
      ask: "总数从几开始？",
      yes: "0（第一格还没加进去）。",
      no: "从 1 起就多算一粒，10 格会输出 1024。"
    },
    {
      at: "sum += cell;",
      right: "sum += cell;",
      wrong: "sum = cell;",
      ask: "每格的麦子怎么进总数？",
      yes: "累加（sum += cell）。",
      no: "用 = 覆盖，最后只剩最后一格。"
    },
    {
      at: "cell *= 2;",
      right: "cell *= 2;",
      wrong: "cell += 2;",
      ask: "后一格是前一格的几倍？",
      yes: "2 倍（乘 2）。",
      no: "写成加 2，增长就慢多了。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "一共 n 个格子，循环几圈？",
      yes: "n 圈。",
      no: "写成 < n 少算最后一格，10 格会输出 511。"
    },
    {
      at: "cout << sum << endl;",
      right: "cout << sum << endl;",
      wrong: "cout << cell << endl;",
      ask: "最后输出总数还是下一格的数？",
      yes: "输出总数 sum。",
      no: "输出 cell 是下一格该放的数（1024）。"
    }
  ]

});
