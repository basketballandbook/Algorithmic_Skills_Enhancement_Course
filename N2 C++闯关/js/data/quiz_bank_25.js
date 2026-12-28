/* ============================================================
   手写的「代码填空」练习 —— 第 25 批（J132–J136）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J132 扶苏与 0 ---------------- */
  'J132': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt;",
      ask: "数影子的盒子一开头是几？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "int d = x % 10;",
      right: "int d = x % 10;",
      wrong: "int d = x / 10;",
      ask: "要取的是末位数字还是去掉末位后的数？",
      yes: "末位：x % 10。",
      no: "x / 10 是砍掉末位的数，不是一位数字。"
    },
    {
      at: "x = x / 10;",
      right: "x = x / 10;",
      wrong: "x = x / 100;",
      ask: "看完末位后怎么砍？",
      yes: "除以 10 只砍一位。",
      no: "除以 100 一次砍两位，一半的数字都没看到。"
    },
    {
      at: "if (d == 8) cnt += 2;",
      right: "if (d == 8) cnt += 2;",
      wrong: "if (d == 8) cnt += 1;",
      ask: "数字 8 有几个影子？",
      yes: "两个（像两个圈）。",
      no: "写成加 1 就少算一个；123456789 会输出 4（正确 5）。"
    },
    {
      at: "else if (d == 0 || d == 2 || d == 6 || d == 9) cnt += 1;",
      right: "else if (d == 0 || d == 2 || d == 6 || d == 9) cnt += 1;",
      wrong: "else if (d == 0 || d == 2 || d == 6 || d == 9) cnt += 2;",
      ask: "0、2、6、9 各有几个影子？",
      yes: "各一个，加 1。",
      no: "加 2 就翻倍了。"
    },
    {
      at: "else if (d == 0 || d == 2 || d == 6 || d == 9) cnt += 1;",
      right: "else if (d == 0 || d == 2 || d == 6 || d == 9) cnt += 1;",
      wrong: "else if (d == 0 || d == 2 || d == 6) cnt += 1;",
      ask: "有影子的数字一共哪几个？",
      yes: "0、2、6、9 四个，少一个都不行。",
      no: "漏了 9；123456789 会输出 4（正确 5）。"
    }
  ],

  /* ---------------- J133 移植柳树 ---------------- */
  'J133': [
    {
      at: "long long cnt = 0;",
      right: "long long cnt = 0;",
      wrong: "long long cnt;",
      ask: "能留下的棵数从几开始数？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "if (i * x % y == 0) cnt++;",
      right: "if (i * x % y == 0) cnt++;",
      wrong: "if (i * x % y == 1) cnt++;",
      ask: "第 i 棵树的位置能被新间距 y 除尽，余数该是几？",
      yes: "余数 0。",
      no: "写成余 1，几乎一棵都留不下。"
    },
    {
      at: "if (i * x % y == 0) cnt++;",
      right: "if (i * x % y == 0) cnt++;",
      wrong: "if (i % y == 0) cnt++;",
      ask: "要判断的是「位置」还是「编号」？",
      yes: "位置 = i × x，用它去对 y 取余。",
      no: "只用编号 i，位置就没算进去。"
    },
    {
      at: "if (i * x % y == 0) cnt++;",
      right: "if (i * x % y == 0) cnt++;",
      wrong: "if (i * x / y == 0) cnt++;",
      ask: "判断「除得尽」看商还是看余数？",
      yes: "看余数是不是 0。",
      no: "看商等于 0 是另一回事，只有 i = 0 时成立。"
    },
    {
      at: "cout << cnt << endl;",
      right: "cout << cnt << endl;",
      wrong: "cout << n << endl;",
      ask: "最后输出什么？",
      yes: "输出能原地不动的棵数 cnt。",
      no: "输出 n 就是原来的棵数。"
    }
  ],

  /* ---------------- J134 线性代数初步 ---------------- */
  'J134': [
    {
      at: "long long ans = a * d;",
      right: "long long ans = a * d;",
      wrong: "long long ans = a * b;",
      ask: "主对角线是左上乘右下，应该是哪两个数？",
      yes: "a 和 d。",
      no: "写成 a * b 乘的是同一行，不是对角线。"
    },
    {
      at: "long long ans = a * d;",
      right: "long long ans = a * d;",
      wrong: "long long ans = a + d;",
      ask: "先算的是乘法还是加法？",
      yes: "主对角线是乘出来的（a × d）。",
      no: "写成加，行列式的值就错了。"
    },
    {
      at: "cout << ans - b * c << endl;",
      right: "cout << ans - b * c << endl;",
      wrong: "cout << ans + b * c << endl;",
      ask: "副对角线要加上还是减掉？",
      yes: "行列式 = 主对角线 − 副对角线。",
      no: "写成加；3 7 4 9 会输出 49（正确 −1）。"
    },
    {
      at: "cout << ans - b * c << endl;",
      right: "cout << ans - b * c << endl;",
      wrong: "cout << b * c - ans << endl;",
      ask: "谁减谁？",
      yes: "主对角线减副对角线。",
      no: "反过来了，结果差个符号（输出 1）。"
    },
    {
      at: "cin >> a >> b >> c >> d;",
      right: "cin >> a >> b >> c >> d;",
      wrong: "cin >> a >> c >> b >> d;",
      ask: "输入是 a b c d 四个数，按什么顺序读？",
      yes: "按题目顺序：a、b、c、d。",
      no: "b 和 c 换位，行列式就成了 a*d − c*b 的另一种配法，答案会错。"
    }
  ],

  /* ---------------- J135 团体程序设计天梯赛 ---------------- */
  'J135': [
    {
      at: "int s1 = 0, s2 = 0, s3 = 0;",
      right: "int s1 = 0, s2 = 0, s3 = 0;",
      wrong: "int s1, s2, s3;",
      ask: "三个和一开始要是几？",
      yes: "都清成 0。",
      no: "没清零，累加出来是乱的。"
    },
    {
      at: "for (int i = 0; i < 8; i++) s1 += a[i];",
      right: "for (int i = 0; i < 8; i++) s1 += a[i];",
      wrong: "for (int i = 0; i < 7; i++) s1 += a[i];",
      ask: "基础级一共几道题？",
      yes: "8 道，下标 0~7。",
      no: "少加一道，基础分就不对了。"
    },
    {
      at: "for (int i = 8; i < 12; i++) s2 += a[i];",
      right: "for (int i = 8; i < 12; i++) s2 += a[i];",
      wrong: "for (int i = 8; i < 11; i++) s2 += a[i];",
      ask: "进阶级几道题？",
      yes: "4 道，下标 8~11。",
      no: "少加一道，进阶分偏小。"
    },
    {
      at: "int ans = s1;",
      right: "int ans = s1;",
      wrong: "int ans = 0;",
      ask: "基础级的分数一开始算不算？",
      yes: "基础分永远有效，先记上。",
      no: "从 0 开始就漏了基础分。"
    },
    {
      at: "if (s2 >= 40) ans += s3;",
      right: "if (s2 >= 40) ans += s3;",
      wrong: "if (s3 >= 40) ans += s3;",
      ask: "登顶分有效的门槛，看哪一段的总分？",
      yes: "看进阶总分 s2 有没有到 40。",
      no: "看 s3 是错的；样例 s3 只有 1 分，会少加 1 分（191）。"
    }
  ],

  /* ---------------- J136 计算阶乘 ---------------- */
  'J136': [
    {
      at: "unsigned long long ans = 1;",
      right: "unsigned long long ans = 1;",
      wrong: "unsigned long long ans = 0;",
      ask: "每组答案的连乘从几开始？",
      yes: "从 1 开始乘。",
      no: "从 0 开始，怎么乘都是 0。"
    },
    {
      at: "for (int i = n - 1; i >= 1; i -= 2) ans = ans * i;",
      right: "for (int i = n - 1; i >= 1; i -= 2) ans = ans * i;",
      wrong: "for (int i = n - 1; i >= 1; i -= 1) ans = ans * i;",
      ask: "n! 除以 n!! 以后，剩下的因子隔几个取一个？",
      yes: "隔一个取一个，所以每轮减 2。",
      no: "每轮减 1 就全乘上了，等于又乘一遍 n!。"
    },
    {
      at: "for (int i = n - 1; i >= 1; i -= 2) ans = ans * i;",
      right: "for (int i = n - 1; i >= 1; i -= 2) ans = ans * i;",
      wrong: "for (int i = n; i >= 1; i -= 2) ans = ans * i;",
      ask: "n 和 n!! 约掉以后，从哪个数开始乘？",
      yes: "从 n − 1 开始（n 已经约掉了）。",
      no: "从 n 开始就多乘了一个 n。"
    },
    {
      at: "cout << ans * 2 << endl;",
      right: "cout << ans * 2 << endl;",
      wrong: "cout << ans << endl;",
      ask: "题目要的是 2 × n! / n!!，那个 2 别忘",
      yes: "最后还要乘 2。",
      no: "漏了乘 2，答案只有一半。"
    },
    {
      at: "for (int k = 1; k <= T; k++) {",
      right: "for (int k = 1; k <= T; k++) {",
      wrong: "for (int k = 1; k < T; k++) {",
      ask: "一共 T 组数据，外层转几圈？",
      yes: "T 圈。",
      no: "少一组；样例 T = 1 会一行都不输出。"
    }
  ]

});
