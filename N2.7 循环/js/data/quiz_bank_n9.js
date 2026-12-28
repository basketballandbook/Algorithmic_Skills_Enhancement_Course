/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 9 批（N041–N045）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N041 最大回文数 ---------------- */
  'N041': [
    {
      at: "int best = -1;",
      right: "int best = -1;",
      wrong: "int best = 0;",
      ask: "擂台的初值要比所有候选都小",
      yes: "−1（候选都是正整数）。",
      no: "用 0 打底，万一没有回文数就会输出 0。"
    },
    {
      at: "int t = x;",
      right: "int t = x;",
      wrong: "int t = 0;",
      ask: "拆位之前要把 x 抄一份给 t",
      yes: "t = x。",
      no: "t = 0 的话 while 一次都不进，倒过来的数永远是 0，会输出 −1。"
    },
    {
      at: "r = r * 10 + t % 10;",
      right: "r = r * 10 + t % 10;",
      wrong: "r = r + t % 10;",
      ask: "倒着拼数：每次把 r 往左挪一位再接个位",
      yes: "r * 10 + t % 10。",
      no: "只加个位拼不出倒过来的数。"
    },
    {
      at: "t = t / 10;",
      right: "t = t / 10;",
      wrong: "t = t / 100;",
      ask: "每轮扔掉一位还是一次扔两位？",
      yes: "除以 10（一次一位）。",
      no: "除以 100 会漏掉一半数字。"
    },
    {
      at: "if (r == x && x > best) best = x;",
      right: "if (r == x && x > best) best = x;",
      wrong: "if (r == x) best = x;",
      ask: "要找最大的，得跟擂台比吧？",
      yes: "又回文又比擂台大才换。",
      no: "不比较就换，最后留下的是最后一个回文数；样例会输出 121（正确 1221）。"
    }
  ],

  /* ---------------- N042 散步 ---------------- */
  'N042': [
    {
      at: "int pos = 0;",
      right: "int pos = 0;",
      wrong: "int pos = 1;",
      ask: "一开始站在哪？",
      yes: "0 米。",
      no: "从 1 起位置就整体偏了。"
    },
    {
      at: "if (i % 2 == 1) pos += 3;",
      right: "if (i % 2 == 1) pos += 3;",
      wrong: "if (i % 2 == 0) pos += 3;",
      ask: "奇数次往哪走？",
      yes: "奇数次往前 3 米。",
      no: "条件写反，前进后退全颠倒。"
    },
    {
      at: "if (i % 2 == 1) pos += 3;",
      right: "if (i % 2 == 1) pos += 3;",
      wrong: "if (i % 2 == 1) pos += 2;",
      ask: "往前走几米？",
      yes: "3 米。",
      no: "写成 2 米，样例会输出 2（正确 4）。"
    },
    {
      at: "else pos -= 2;",
      right: "else pos -= 2;",
      wrong: "else pos += 2;",
      ask: "偶数次往哪走？",
      yes: "往后退 2 米（减）。",
      no: "写成加，样例会输出 12。"
    },
    {
      at: "for (int i = 1; i <= x; i++) {",
      right: "for (int i = 1; i <= x; i++) {",
      wrong: "for (int i = 1; i < x; i++) {",
      ask: "一共走 X 次，循环几圈？",
      yes: "X 圈。",
      no: "写成 < x 少走一次，样例会输出 1。"
    }
  ],

  /* ---------------- N043 OIJ ---------------- */
  'N043': [
    {
      at: "if (c == 'J') cout << 'O';",
      right: "if (c == 'J') cout << 'O';",
      wrong: "if (c == 'J') cout << 'J';",
      ask: "J 要换成什么？",
      yes: "O。",
      no: "不变的话 J O I 会输出 JIJ。"
    },
    {
      at: "else if (c == 'O') cout << 'I';",
      right: "else if (c == 'O') cout << 'I';",
      wrong: "else if (c == 'O') cout << 'O';",
      ask: "O 要换成什么？",
      yes: "I。",
      no: "不变的话样例会输出 JOI。"
    },
    {
      at: "else cout << 'J';",
      right: "else cout << 'J';",
      wrong: "else cout << 'I';",
      ask: "最后剩下的 I 要换成什么？",
      yes: "J（绕回开头）。",
      no: "写成 I 就没换。"
    },
    {
      at: "for (int i = 0; i < n; i++) {",
      right: "for (int i = 0; i < n; i++) {",
      wrong: "for (int i = 0; i <= n; i++) {",
      ask: "一共 N 个字母，循环几圈？",
      yes: "N 圈（0 到 N−1）。",
      no: "写成 <= N 会多读一个（读不到，会重复最后一个字母）。"
    },
    {
      at: "char c;",
      right: "char c;",
      wrong: "int c;",
      ask: "输入是字母，用哪种盒子接？",
      yes: "char。",
      no: "用 int 接，cin 读字母会失败，c 的值是乱的。"
    }
  ],

  /* ---------------- N044 中间挖空的方框 ---------------- */
  'N044': [
    {
      at: "int k = (a - b) / 2;",
      right: "int k = (a - b) / 2;",
      wrong: "int k = (a - b);",
      ask: "小正方形居中，一边留多宽？",
      yes: "(a − b) / 2 层。",
      no: "不留两边的话洞就顶到边上了；样例会全是星。"
    },
    {
      at: "int k = (a - b) / 2;",
      right: "int k = (a - b) / 2;",
      wrong: "int k = (a + b) / 2;",
      ask: "留的是「大边减小边再取半」",
      yes: "(a − b) / 2。",
      no: "写成加，留的比大正方形还宽。"
    },
    {
      at: "if (i < k || i >= a - k || j < k || j >= a - k) cout << '*';",
      right: "if (i < k || i >= a - k || j < k || j >= a - k) cout << '*';",
      wrong: "if (i < k || i >= a - k || j < k) cout << '*';",
      ask: "右边那一列也要边框",
      yes: "j >= a − k 也要写上。",
      no: "少了右边这个条件，右边框就漏了；样例会印出多空格。"
    },
    {
      at: "if (i < k || i >= a - k || j < k || j >= a - k) cout << '*';",
      right: "if (i < k || i >= a - k || j < k || j >= a - k) cout << '*';",
      wrong: "if (i < k && i >= a - k && j < k && j >= a - k) cout << '*';",
      ask: "四个条件是「命中一个就算」还是「全部命中」？",
      yes: "命中一个就是边框，用 ||。",
      no: "用 && 四个条件永远无法同时成立，全打成空格。"
    },
    {
      at: "else cout << ' ';",
      right: "else cout << ' ';",
      wrong: "else cout << '*';",
      ask: "四条边都不沾的格子打什么？",
      yes: "打空格（挖空）。",
      no: "都打星就是实心方框，洞没了。"
    }
  ],

  /* ---------------- N045 等差矩阵 ---------------- */
  'N045': [
    {
      at: "int v = i * j;",
      right: "int v = i * j;",
      wrong: "int v = i + j;",
      ask: "第 i 行第 j 列填什么？",
      yes: "i × j。",
      no: "写成加，第一行会变成 2 3 4 5。"
    },
    {
      at: "if (j > 1) cout << ' ';",
      right: "if (j > 1) cout << ' ';",
      wrong: "cout << ' ';",
      ask: "每行第一个数前面要不要空格？",
      yes: "不加，从第二个数起才加。",
      no: "每格都加，行首多一个空格。"
    },
    {
      at: "cout << '\\n';",
      right: "cout << '\\n';",
      wrong: "cout << ' ';",
      ask: "一行打完要做什么？",
      yes: "换行。",
      no: "换成空格，全挤在一行。"
    },
    {
      at: "for (int j = 1; j <= m; j++) {",
      right: "for (int j = 1; j <= m; j++) {",
      wrong: "for (int j = 1; j < m; j++) {",
      ask: "每行有 m 个数",
      yes: "j 到 m。",
      no: "写成 < m 每行少一个数。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "一共 n 行",
      yes: "i 到 n。",
      no: "写成 < n 少打一行。"
    }
  ]

});
