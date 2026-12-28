/* ============================================================
   手写的「代码填空」练习 —— 第 14 批（J077–J081）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J077 角谷猜想 ---------------- */
  'J077': [
    {
      at: "if (n % 2 == 1) {",
      right: "if (n % 2 == 1) {",
      wrong: "if (n % 2 == 0) {",
      ask: "什么时候「乘 3 加 1」？",
      yes: "单数（n % 2 == 1）的时候。",
      no: "条件写反：5 会先走除以 2 那一支，整条链子就不对了。"
    },
    {
      at: "n = n * 3 + 1;",
      right: "n = n * 3 + 1;",
      wrong: "n = n * 3;",
      ask: "规则说的是「乘 3 加 1」，别漏了那一步",
      yes: "乘 3 以后还要加 1。",
      no: "少了加 1，数会变成 15，后面全错。"
    },
    {
      at: "n = n / 2;",
      right: "n = n / 2;",
      wrong: "n = n / 3;",
      ask: "偶数这一支要怎么变？",
      yes: "除以 2。",
      no: "除以 3 就不是角谷猜想了。"
    },
    {
      at: "cout << n << \"*3+1=\" << n * 3 + 1 << endl;",
      right: "cout << n << \"*3+1=\" << n * 3 + 1 << endl;",
      wrong: "cout << n * 3 + 1 << \"*3+1=\" << n * 3 + 1 << endl;",
      ask: "算式左边应该打旧数还是新数？",
      yes: "先打旧的 n，再打算出来的新数，才是完整算式。",
      no: "左边也写新数，就成了 16*3+1=16，算式自相矛盾。"
    },
    {
      at: "cout << \"End\" << endl;",
      right: "cout << \"End\" << endl;",
      wrong: "cout << \"end\" << endl;",
      ask: "最后一行要输出什么？",
      yes: "题目要求大写 E 的 End。",
      no: "写成小写 end，判题算错。"
    }
  ],

  /* ---------------- J078 含 k 个 3 的数 ---------------- */
  'J078': [
    {
      at: "long long m;",
      right: "long long m;",
      wrong: "int m;",
      ask: "m 最大可以到 10¹⁵，用哪种盒子？",
      yes: "long long 才装得下。",
      no: "int 最多 21 亿，10¹⁵ 装进去会溢出成一个乱数。"
    },
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt;",
      ask: "数 3 的筐一开头怎么处理？",
      yes: "清零。",
      no: "没清零，里面是随机数，数出来的个数是乱的。"
    },
    {
      at: "if (m % 10 == 3) cnt++;",
      right: "if (m % 10 == 3) cnt++;",
      wrong: "if (m % 10 == 3) cnt--;",
      ask: "看到个位是 3，筐里怎么变？",
      yes: "加一个（cnt++）。",
      no: "写成减一，最后数是负的，永远输出 NO。"
    },
    {
      at: "m = m / 10;",
      right: "m = m / 10;",
      wrong: "m = m / 100;",
      ask: "看完个位以后，怎么把它扔掉？",
      yes: "除以 10 只去掉最后一位。",
      no: "除以 100 一次扔掉两位，3 就数不全了。"
    },
    {
      at: "cin >> m >> k;",
      right: "cin >> m >> k;",
      wrong: "cin >> k >> m;",
      ask: "输入先是 m 还是先 k？",
      yes: "先 m（那个大数），再 k（要有几个 3）。",
      no: "读反了，判断的对象和个数都换位了。"
    },
    {
      at: "if (cnt == k) cout << \"YES\" << endl;",
      right: "if (cnt == k) cout << \"YES\" << endl;",
      wrong: "if (cnt == k) cout << \"Yes\" << endl;",
      ask: "题目要求输出什么词？",
      yes: "全大写：YES。",
      no: "写成 Yes，大小写不对。"
    }
  ],

  /* ---------------- J079 求出 e 的值 ---------------- */
  'J079': [
    {
      at: "double e = 1;",
      right: "double e = 1;",
      wrong: "double e = 0;",
      ask: "公式里最前面那个 1 要不要先放进去？",
      yes: "e = 1 + 1/1! + …，先把 1 放进和里。",
      no: "从 0 开始就漏了那个 1，答案会少 1（1.71828…）。"
    },
    {
      at: "double term = 1;",
      right: "double term = 1;",
      wrong: "double term = 0;",
      ask: "当前这一项一开始是多少？",
      yes: "先放 1，后面除以 i 才得到 1/i!。",
      no: "从 0 开始，怎么除都是 0，和永远是 1。"
    },
    {
      at: "term = term / i;",
      right: "term = term / i;",
      wrong: "term = term * i;",
      ask: "上一项怎么变成下一项？",
      yes: "除以 i，才是 1/i!。",
      no: "越乘越大，算出来的不是 e。"
    },
    {
      at: "e = e + term;",
      right: "e = e + term;",
      wrong: "e = term;",
      ask: "每一项算出来以后怎么处理？",
      yes: "加进和里（e = e + term）。",
      no: "用 = 会覆盖，最后只剩最后一项。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "要加到 1/n!，循环转到几？",
      yes: "i 从 1 到 n。",
      no: "少算最后一项；输入 10 会差 1/10!。"
    },
    {
      at: "printf(\"%.10f\\n\", e);",
      right: "printf(\"%.10f\\n\", e);",
      wrong: "printf(\"%.5f\\n\", e);",
      ask: "题目要保留几位小数？",
      yes: "十位。",
      no: "五位只会输出 2.71828，不够。"
    }
  ],

  /* ---------------- J080 计算多项式的值 ---------------- */
  'J080': [
    {
      at: "double s = 1;",
      right: "double s = 1;",
      wrong: "double s = 0;",
      ask: "多项式最后那个「+1」要不要算进去？",
      yes: "先把常数项 1 放进和里。",
      no: "从 0 开始就漏了那个 1；输入 2.0 4 会输出 30.00。"
    },
    {
      at: "double p = 1;",
      right: "double p = 1;",
      wrong: "double p = 0;",
      ask: "p 用来存 x 的方次，从几开始？",
      yes: "从 1 开始，乘一次 x 就变成 x。",
      no: "从 0 开始，怎么乘都是 0，和永远是 1。"
    },
    {
      at: "p = p * x;",
      right: "p = p * x;",
      wrong: "p = p + x;",
      ask: "方次升一级是乘还是加？",
      yes: "再乘一个 x（p * x）。",
      no: "写成加，就不是 x 的方次了。"
    },
    {
      at: "s = s + p;",
      right: "s = s + p;",
      wrong: "s = p;",
      ask: "每一层的值怎么处理？",
      yes: "加进和里。",
      no: "用 = 覆盖，最后只剩最高次那一项。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "最高是 x 的 n 次方，要循环几层？",
      yes: "n 层。",
      no: "少一层，最高只到 x 的 n−1 次方；输入 2.0 4 会输出 15.00。"
    },
    {
      at: "printf(\"%.2f\\n\", s);",
      right: "printf(\"%.2f\\n\", s);",
      wrong: "printf(\"%.1f\\n\", s);",
      ask: "结果要保留几位小数？",
      yes: "两位。",
      no: "一位会输出 31.0，不是 31.00。"
    }
  ],

  /* ---------------- J081 与 7 无关的数 ---------------- */
  'J081': [
    {
      at: "int sum = 0;",
      right: "int sum = 0;",
      wrong: "int sum;",
      ask: "平方和的账本一开头怎么处理？",
      yes: "清零。",
      no: "没清零，里面是随机数，最后加出来是乱的。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "题目是「小于等于 n」，终点算不算？",
      yes: "算，所以 i <= n。",
      no: "少了 n 这个数；如果 n 与 7 无关，答案就会偏小。"
    },
    {
      at: "if (i % 7 == 0) continue;",
      right: "if (i % 7 == 0) continue;",
      wrong: "if (i % 7 == 0) break;",
      ask: "7 的倍数该怎么处理？",
      yes: "跳过这一个，后面还要接着数（continue）。",
      no: "用 break 就整个循环停了；输入 21 会输出 91（正确 2336）。"
    },
    {
      at: "int t = i, bad = 0;",
      right: "int t = i, bad = 0;",
      wrong: "int t = i, bad = 1;",
      ask: "bad 这个记号一开始应该是几？",
      yes: "先当它是干净的（0），发现 7 才改成 1。",
      no: "从 1 开始，所有数都被当成脏的，最后输出 0。"
    },
    {
      at: "if (t % 10 == 7) bad = 1;",
      right: "if (t % 10 == 7) bad = 1;",
      wrong: "if (t % 10 == 7) bad = 0;",
      ask: "发现某一位是 7，记号怎么改？",
      yes: "标成「脏」（bad = 1）。",
      no: "写成 0 等于什么都没记，含 7 的数也会被加进去。"
    },
    {
      at: "if (bad == 0) sum = sum + i * i;",
      right: "if (bad == 0) sum = sum + i * i;",
      wrong: "if (bad == 0) sum = sum + i;",
      ask: "题目要的是平方和，加什么？",
      yes: "加 i 的平方（i * i）。",
      no: "只加 i 就是普通的和，不是平方和。"
    }
  ]

});
