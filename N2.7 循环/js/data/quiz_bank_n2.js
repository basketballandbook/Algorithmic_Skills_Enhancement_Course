/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 2 批（N006–N010）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N006 周长与面积计算 ---------------- */
  'N006': [
    {
      at: "s += i;",
      right: "s += i;",
      wrong: "s += 1;",
      ask: "边长和加的是每块的边长 i",
      yes: "加 i（1+2+…+n）。",
      no: "每次加 1，边长和就变成 n 了；5 会输出 0。"
    },
    {
      at: "area += i * i;",
      right: "area += i * i;",
      wrong: "area += i;",
      ask: "每块正方形的面积是多少？",
      yes: "边长乘边长（i * i）。",
      no: "写成 i 就算成周长的一部分了；5 会输出 15（正确 55）。"
    },
    {
      at: "int per = 4 * s;",
      right: "int per = 4 * s;",
      wrong: "int per = 2 * s;",
      ask: "每块正方形有 4 条边，先把它们全加起来",
      yes: "4 * s。",
      no: "写成 2 * s，周长就少了一半。"
    },
    {
      at: "per -= n * (n - 1);",
      right: "per -= n * (n - 1);",
      wrong: "per -= n * n;",
      ask: "相邻两块贴住的边一共多少段？",
      yes: "第 i 块和第 i+1 块贴住 i 段，总和是 1+2+…+(n−1)，等于 n(n−1)/2 段，每段两条边要减两次，所以减 n(n−1)。",
      no: "写成 n*n 就把贴住段数算多了。"
    },
    {
      at: "per -= n * (n - 1);",
      right: "per -= n * (n - 1);",
      wrong: "per += n * (n - 1);",
      ask: "贴住的边是加上还是减掉？",
      yes: "藏起来了，要减掉。",
      no: "写成加，周长反而变大。"
    }
  ],

  /* ---------------- N007 第一次交作业要等几天 ---------------- */
  'N007': [
    {
      at: "int ans = 1000000;",
      right: "int ans = 1000000;",
      wrong: "int ans = 0;",
      ask: "要找「最少等几天」，擂台先放什么？",
      yes: "放一个很大的数，保证第一门课就能换。",
      no: "放 0 就永远换不了，输出 0。"
    },
    {
      at: "int day = w + 7 * d;",
      right: "int day = w + 7 * d;",
      wrong: "int day = w + d;",
      ask: "隔 d 周是隔多少天？",
      yes: "7 × d 天。",
      no: "写成 d 天，样例会输出 0（正确 12）。"
    },
    {
      at: "int day = w + 7 * d;",
      right: "int day = w + 7 * d;",
      wrong: "int day = w + 14 * d;",
      ask: "第二次课是隔 d 周，不是 2d 周",
      yes: "只加 7 × d。",
      no: "写成 14*d 多等了一轮。"
    },
    {
      at: "int need = day - 6;",
      right: "int need = day - 6;",
      wrong: "int need = day - 7;",
      ask: "今天是第 1 周的星期六，已经过了 6 天",
      yes: "减 6（第 7 天是星期日）。",
      no: "减 7 会少数一天。"
    },
    {
      at: "if (need < ans) ans = need;",
      right: "if (need < ans) ans = need;",
      wrong: "if (need > ans) ans = need;",
      ask: "要最少的天数，什么时候换？",
      yes: "更早（更小）才换。",
      no: "条件写反，留下的是最大的。"
    }
  ],

  /* ---------------- N008 统计每道题的未通过率 ---------------- */
  'N008': [
    {
      at: "int a, y = 0;",
      right: "int a, y = 0;",
      wrong: "int a, y;",
      ask: "每道题「通过条数」一开始是几？",
      yes: "0，读完记录往上加。",
      no: "没清零，里面是上一轮或随机的数。"
    },
    {
      at: "y += v;",
      right: "y += v;",
      wrong: "y += 1;",
      ask: "读到 0 的时候也要加 1 吗？",
      yes: "只加 v 本身（读到 1 才加 1，读到 0 加 0）。",
      no: "每读一条都加 1，通过数就等于总条数，未通过率全是 0。"
    },
    {
      at: "printf(\"%.2f\\n\", 1.0 * (a - y) / a);",
      right: "printf(\"%.2f\\n\", 1.0 * (a - y) / a);",
      wrong: "printf(\"%.2f\\n\", (a - y) / a);",
      ask: "a、y 都是整数，直接相除会怎样？",
      yes: "先乘 1.0 变成小数再除。",
      no: "直接相除是整除，未通过率会变成 0.00。"
    },
    {
      at: "printf(\"%.2f\\n\", 1.0 * (a - y) / a);",
      right: "printf(\"%.2f\\n\", 1.0 * (a - y) / a);",
      wrong: "printf(\"%.1f\\n\", 1.0 * (a - y) / a);",
      ask: "题目要保留几位小数？",
      yes: "两位。",
      no: "一位会输出 0.5。"
    },
    {
      at: "for (int j = 0; j < a; j++) {",
      right: "for (int j = 0; j < a; j++) {",
      wrong: "for (int j = 0; j <= a; j++) {",
      ask: "这一行有几条记录？",
      yes: "a 条（0 到 a−1）。",
      no: "写成 <= a 会多读一条，读到下一行去了。"
    }
  ],

  /* ---------------- N009 密码一次一次变 ---------------- */
  'N009': [
    {
      at: "for (int i = 1; i < k; i++) {",
      right: "for (int i = 1; i < k; i++) {",
      wrong: "for (int i = 1; i <= k; i++) {",
      ask: "第一次开门用的就是 x，还要变几次？",
      yes: "变 k − 1 次，所以 i < k。",
      no: "写成 <= k 会多算一次；样例会输出 5（正确 2）。"
    },
    {
      at: "x = (x * x + c) % 100;",
      right: "x = (x * x + c) % 100;",
      wrong: "x = x * x + c;",
      ask: "新密码要对 100 取余",
      yes: "取余，密码才是 0~99。",
      no: "不取余，数会越滚越大。"
    },
    {
      at: "x = (x * x + c) % 100;",
      right: "x = (x * x + c) % 100;",
      wrong: "x = (x + c) % 100;",
      ask: "新密码是「平方加 c」，别少了平方",
      yes: "x * x + c。",
      no: "写成 x + c，样例会输出 6（正确 2）。"
    },
    {
      at: "x = (x * x + c) % 100;",
      right: "x = (x * x + c) % 100;",
      wrong: "x = (x * x + c) % 10;",
      ask: "密码是 0~99，取余要除几？",
      yes: "100。",
      no: "写成 %10 只剩个位，范围就不对了。"
    },
    {
      at: "cin >> x >> c >> k;",
      right: "cin >> x >> c >> k;",
      wrong: "cin >> c >> x >> k;",
      ask: "第一个数是第一次的密码",
      yes: "先 x，再 c，再 k。",
      no: "x 和 c 换位，算式就变了。"
    }
  ],

  /* ---------------- N010 用星号铺台阶 ---------------- */
  'N010': [
    {
      at: "for (int j = 1; j <= i; j++) {",
      right: "for (int j = 1; j <= i; j++) {",
      wrong: "for (int j = 1; j <= n; j++) {",
      ask: "第 i 行要打几个星？",
      yes: "i 个，所以 j 到 i 为止。",
      no: "写成 n，每行都一样长，就不是台阶了。"
    },
    {
      at: "for (int j = 1; j <= i; j++) {",
      right: "for (int j = 1; j <= i; j++) {",
      wrong: "for (int j = 1; j < i; j++) {",
      ask: "第 i 行正好打 i 个星",
      yes: "j <= i。",
      no: "写成 < i 每行少一个星。"
    },
    {
      at: "cout << '*';",
      right: "cout << '*';",
      wrong: "cout << '*' << endl;",
      ask: "一行里的星要连在一起",
      yes: "先不换行，等这一行打完再换。",
      no: "每打一个就换行，会变成竖着一列。"
    },
    {
      at: "cout << endl;",
      right: "cout << endl;",
      wrong: "cout << ' ';",
      ask: "一行打完之后要做什么？",
      yes: "换行（endl）。",
      no: "换成空格，所有星都在同一行。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "一共铺 n 行，外层转几圈？",
      yes: "n 圈（1 到 n）。",
      no: "写成 < n 会少画最后一行。"
    }
  ]

});
