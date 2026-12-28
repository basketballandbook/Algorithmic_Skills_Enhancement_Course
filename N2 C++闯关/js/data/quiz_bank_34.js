/* ============================================================
   手写的「代码填空」练习 —— 第 34 批（J178–J182）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J178 等式判断 ---------------- */
  'J178': [
    {
      at: "long long a, b, c;",
      right: "long long a, b, c;",
      wrong: "int a, b, c;",
      ask: "a、b、c 可以到 ±2³¹，用哪种盒子？",
      yes: "long long 才稳。",
      no: "int 在边界上会溢出。"
    },
    {
      at: "if (a + b == c) cout << \"plus\" << endl;",
      right: "if (a + b == c) cout << \"plus\" << endl;",
      wrong: "if (a - b == c) cout << \"plus\" << endl;",
      ask: "plus 对应哪条式子？",
      yes: "a + b = c。",
      no: "写成减法，1 2 3 会输出 illegal。"
    },
    {
      at: "if (a + b == c) cout << \"plus\" << endl;",
      right: "if (a + b == c) cout << \"plus\" << endl;",
      wrong: "if (a * b == c) cout << \"plus\" << endl;",
      ask: "是加还是乘？",
      yes: "是加（a + b == c）。",
      no: "写成乘，1 2 3 会输出 illegal。"
    },
    {
      at: "if (a + b == c) cout << \"plus\" << endl;",
      right: "if (a + b == c) cout << \"plus\" << endl;",
      wrong: "if (a + b == c) cout << \"Plus\" << endl;",
      ask: "题目要输出什么词？",
      yes: "全小写 plus。",
      no: "首字母大写不对。"
    },
    {
      at: "else if (a - b == c) cout << \"minus\" << endl;",
      right: "else if (a - b == c) cout << \"minus\" << endl;",
      wrong: "else if (a + b == c) cout << \"minus\" << endl;",
      ask: "minus 对应哪条式子？",
      yes: "a − b = c。",
      no: "写成加，减法的情况永远判不出来。"
    }
  ],

  /* ---------------- J179 数组与内存 EV ---------------- */
  'J179': [
    {
      at: "long long pos = p * m + q;",
      right: "long long pos = p * m + q;",
      wrong: "long long pos = p * n + q;",
      ask: "每行有 m 个格子，第 p 行前面隔了多少格？",
      yes: "p 行 × 每行 m 个 = p * m。",
      no: "乘 n 就把行宽当成 n 了。"
    },
    {
      at: "long long pos = p * m + q;",
      right: "long long pos = p * m + q;",
      wrong: "long long pos = p + q;",
      ask: "整行的格子也算进去吧？",
      yes: "要 p * m 再 + q。",
      no: "只加 p + q 就漏了整行的格子。"
    },
    {
      at: "long long total = n * m;",
      right: "long long total = n * m;",
      wrong: "long long total = n + m;",
      ask: "二维数组一共占多少格？",
      yes: "N × M 个。",
      no: "写成加就不是总格数了。"
    },
    {
      at: "if (pos >= total) cout << \"Segmentation fault.\" << endl;",
      right: "if (pos >= total) cout << \"Segmentation fault.\" << endl;",
      wrong: "if (pos >= total) cout << \"Segmentation Fault.\" << endl;",
      ask: "这句报错的大小写有要求吗？",
      yes: "题目给的是 Segmentation fault.（f 小写）。",
      no: "写成 Fault 就和题面对不上。"
    },
    {
      at: "else cout << \"Program ends with return value 0.\" << endl;",
      right: "else cout << \"Program ends with return value 0.\" << endl;",
      wrong: "else cout << \"Program ends with return value 0\" << endl;",
      ask: "这句末尾有没有句号？",
      yes: "有句号。",
      no: "少了句号，样例输出对不上。"
    }
  ],

  /* ---------------- J180 扶苏迭代 ---------------- */
  'J180': [
    {
      at: "for (long long nx = (x + a) / a; nx != x; nx = (x + a) / a) {",
      right: "for (long long nx = (x + a) / a; nx != x; nx = (x + a) / a) {",
      wrong: "for (long long nx = (x + a) / a; nx == x; nx = (x + a) / a) {",
      ask: "什么时候继续迭代？",
      yes: "新算出来的数和当前数不同就继续（nx != x）。",
      no: "条件写反，一开始相等才会进去，几乎不输出。"
    },
    {
      at: "for (long long nx = (x + a) / a; nx != x; nx = (x + a) / a) {",
      right: "for (long long nx = (x + a) / a; nx != x; nx = (x + a) / a) {",
      wrong: "for (long long nx = (x - a) / a; nx != x; nx = (x - a) / a) {",
      ask: "迭代式是 (x + a) / a 还是减？",
      yes: "是加 a。",
      no: "写成减 a 就不是题目给的式子了。"
    },
    {
      at: "for (long long nx = (x + a) / a; nx != x; nx = (x + a) / a) {",
      right: "for (long long nx = (x + a) / a; nx != x; nx = (x + a) / a) {",
      wrong: "for (long long nx = (x + a) / 2; nx != x; nx = (x + a) / 2) {",
      ask: "除以的是 a 还是 2？",
      yes: "除以 a。",
      no: "写成除以 2，a 不是 2 的时候就错了。"
    },
    {
      at: "cout << \" \" << nx;",
      right: "cout << \" \" << nx;",
      wrong: "cout << nx;",
      ask: "两个数之间要不要空格？",
      yes: "要，先补一个空格再打数。",
      no: "没空格会粘成一串（32）。"
    },
    {
      at: "cout << x;",
      right: "cout << x;",
      wrong: "cout << a;",
      ask: "这一行先打什么？",
      yes: "先打起点 x₀。",
      no: "打 a 就不是迭代过程了。"
    },
    {
      at: "for (int t = 1; t <= T; t++) {",
      right: "for (int t = 1; t <= T; t++) {",
      wrong: "for (int t = 1; t < T; t++) {",
      ask: "一共 T 组数据，外层转几圈？",
      yes: "T 圈。",
      no: "少一组；样例 T = 2 只会输出一行。"
    }
  ],

  /* ---------------- J181 椰奶国 ---------------- */
  'J181': [
    {
      at: "while (T--) {",
      right: "while (T--) {",
      wrong: "while (--T) {",
      ask: "T 组数据，是先减再判还是先判再减？",
      yes: "T-- 先判断再减，正好跑 T 组。",
      no: "写成 --T 会少跑一组；样例 T = 1 会一行都不输出。"
    },
    {
      at: "day += h;",
      right: "day += h;",
      wrong: "day = h;",
      ask: "一整天的秒数怎么攒？",
      yes: "每一小时都累加（day += h）。",
      no: "用 = 覆盖，最后只剩最后一小时。"
    },
    {
      at: "long long ans = (pe + 5 * F * (F - 1) + F + G) - (pa + 5 * B * (B - 1) + B + C);",
      right: "long long ans = (pe + 5 * F * (F - 1) + F + G) - (pa + 5 * B * (B - 1) + B + C);",
      wrong: "long long ans = (pe + 5 * F * (F - 1) + F + G) + (pa + 5 * B * (B - 1) + B + C);",
      ask: "经过多少秒 = 结束时刻 − 开始时刻",
      yes: "要减掉开始时刻那一串。",
      no: "写成加，时间就变成两段之和了。"
    },
    {
      at: "long long h = 5 * i * (i + 1) + i + 1;",
      right: "long long h = 5 * i * (i + 1) + i + 1;",
      wrong: "long long h = 5 * i * (i + 1);",
      ask: "第 i 小时有 i+1 分钟，每分钟后还要算第 0 秒那一下",
      yes: "公式末尾还有 + i + 1（每分钟的第 0 秒是 1 秒）。",
      no: "漏掉这一项，每小时的秒数就少了。"
    },
    {
      at: "if (ans < 0) ans += day;",
      right: "if (ans < 0) ans += day;",
      wrong: "if (ans < 0) ans -= day;",
      ask: "两个时刻跨了零点，差是负数怎么办？",
      yes: "补上一整天的秒数（ans += day）。",
      no: "减去就更负了。"
    }
  ],

  /* ---------------- J182 买文具 ---------------- */
  'J182': [
    {
      at: "int cost = x * 2 + y * 5 + z * 3;",
      right: "int cost = x * 2 + y * 5 + z * 3;",
      wrong: "int cost = x + y + z;",
      ask: "总价怎么算？",
      yes: "笔 2 元、本 5 元、尺 3 元，各自乘数量再加。",
      no: "写成数量相加就完全不是钱了。"
    },
    {
      at: "int cost = x * 2 + y * 5 + z * 3;",
      right: "int cost = x * 2 + y * 5 + z * 3;",
      wrong: "int cost = x * 5 + y * 2 + z * 3;",
      ask: "签字笔几元一支？记事本几元一本？",
      yes: "笔 2 元、本 5 元。",
      no: "价格搞反了；1 支笔 2 本本子就算错了。"
    },
    {
      at: "if (q >= cost) {",
      right: "if (q >= cost) {",
      wrong: "if (q > cost) {",
      ask: "钱正好够，算不算够？",
      yes: "够，带等号。",
      no: "写成 > 会把正好够的情况判成不够。"
    },
    {
      at: "cout << q - cost << endl;",
      right: "cout << q - cost << endl;",
      wrong: "cout << cost - q << endl;",
      ask: "钱够的时候，第二行报什么？",
      yes: "剩下多少钱：q − cost。",
      no: "反着减就是负数了。"
    },
    {
      at: "cout << \"Yes\" << endl;",
      right: "cout << \"Yes\" << endl;",
      wrong: "cout << \"YES\" << endl;",
      ask: "题目要输出什么词？",
      yes: "Yes（首字母大写）。",
      no: "全大写 YES 不对。"
    },
    {
      at: "cin >> x >> y >> z >> q;",
      right: "cin >> x >> y >> z >> q;",
      wrong: "cin >> x >> y >> q >> z;",
      ask: "四行是笔、本、尺、钱，顺序能换吗？",
      yes: "按题目顺序读。",
      no: "钱被读进 z，算出来就错了。"
    }
  ]

});
