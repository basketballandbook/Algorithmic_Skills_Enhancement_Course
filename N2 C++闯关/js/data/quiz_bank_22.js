/* ============================================================
   手写的「代码填空」练习 —— 第 22 批（J117–J121）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J117 铺地毯 ---------------- */
  'J117': [
    {
      at: "else cout << (a / c) * (b / c) << endl;",
      right: "else cout << (a / c) * (b / c) << endl;",
      wrong: "else cout << (a * b) / c << endl;",
      ask: "张数怎么算？",
      yes: "横着几张（a/c）乘竖着几排（b/c）。",
      no: "(a*b)/c 算的是面积除以边长，不是张数；20 15 5 会输出 60。"
    },
    {
      at: "else cout << (a / c) * (b / c) << endl;",
      right: "else cout << (a / c) * (b / c) << endl;",
      wrong: "else cout << (a / c) + (b / c) << endl;",
      ask: "行和排之间是乘还是加？",
      yes: "横着 4 张、竖着 3 排，一共 4 × 3 = 12 张。",
      no: "写成加只有 7 张，铺不满。"
    },
    {
      at: "else cout << (a / c) * (b / c) << endl;",
      right: "else cout << (a / c) * (b / c) << endl;",
      wrong: "else cout << (a / c) * b << endl;",
      ask: "竖着一排有几张？",
      yes: "b / c 张，不是整个 b。",
      no: "用 b 就把长度当张数了，20 15 5 会输出 60。"
    },
    {
      at: "if (a % c != 0 || b % c != 0) cout << -1 << endl;",
      right: "if (a % c != 0 || b % c != 0) cout << -1 << endl;",
      wrong: "if (a % c != 0 && b % c != 0) cout << -1 << endl;",
      ask: "两条边里「有一条」除不尽就铺不满，两个条件怎么连？",
      yes: "有一条就够，用 ||。",
      no: "用 && 要求两条都除不尽才报 -1，只有一条剩零头时会被漏掉。"
    },
    {
      at: "cin >> a >> b >> c;",
      right: "cin >> a >> b >> c;",
      wrong: "cin >> a >> c >> b;",
      ask: "输入是 长、宽、边长，读的顺序怎么写？",
      yes: "按题目顺序：a、b、c。",
      no: "把 b 和 c 换位，边长被当成宽，答案就错了。"
    }
  ],

  /* ---------------- J118 一次函数 ---------------- */
  'J118': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt;",
      ask: "数「有几个点在线上」的计数器一开头是几？",
      yes: "从 0 开始。",
      no: "没清零，里面是随机数，结果乱。"
    },
    {
      at: "if (y == k * x + b) cnt++;",
      right: "if (y == k * x + b) cnt++;",
      wrong: "if (x == k * y + b) cnt++;",
      ask: "要把哪个坐标代进 y = kx + b？",
      yes: "把 x 代进去算高度，看等不等于 y。",
      no: "x、y 写反了，判断的就不是这条直线。"
    },
    {
      at: "if (y == k * x + b) cnt++;",
      right: "if (y == k * x + b) cnt++;",
      wrong: "if (y = k * x + b) cnt++;",
      ask: "判断「相等」用哪个符号？",
      yes: "两个等号。",
      no: "一个等号是赋值，只要算出来不是 0 就成立，5 个点会被全算上。"
    },
    {
      at: "cin >> x >> y;",
      right: "cin >> x >> y;",
      wrong: "cin >> y >> x;",
      ask: "每行先给 x 还是 y？",
      yes: "先 x，再 y。",
      no: "读反了，坐标全错位。"
    },
    {
      at: "cout << cnt << endl;",
      right: "cout << cnt << endl;",
      wrong: "cout << n << endl;",
      ask: "最后输出什么？",
      yes: "输出在线上的点数 cnt。",
      no: "输出 n 就是点的总数。"
    }
  ],

  /* ---------------- J119 就要 62 ---------------- */
  'J119': [
    {
      at: "long long t = x;",
      right: "long long t = x;",
      wrong: "long long t = x / 10;",
      ask: "拆位之前要不要原样抄一份？",
      yes: "原样抄 x，从最后一位开始看。",
      no: "先除以 10 就去掉了最后一位，末尾是 62 的数会漏。"
    },
    {
      at: "if (t % 100 == 62) found = 1;",
      right: "if (t % 100 == 62) found = 1;",
      wrong: "if (t % 10 == 62) found = 1;",
      ask: "「62 挨在一起」看几位？",
      yes: "看末尾两位（% 100）。",
      no: "% 10 只是一位，永远不会等于 62，永远判不出来。"
    },
    {
      at: "if (t % 100 == 62) found = 1;",
      right: "if (t % 100 == 62) found = 1;",
      wrong: "if (t % 100 == 26) found = 1;",
      ask: "题目要找的是 62 还是 26？",
      yes: "是 62（6 在前、2 在后）。",
      no: "写成 26 就找反了。"
    },
    {
      at: "t = t / 10;",
      right: "t = t / 10;",
      wrong: "t = t / 100;",
      ask: "每看一次，窗口往前挪几位？",
      yes: "挪一位（除以 10），相邻两位才都检查到。",
      no: "一次挪两位，一半的位置会被跳过。"
    },
    {
      at: "if (found == 1) cout << \"Yes\" << endl;",
      right: "if (found == 1) cout << \"Yes\" << endl;",
      wrong: "if (found == 1) cout << \"yes\" << endl;",
      ask: "题目要输出什么？",
      yes: "首字母大写：Yes。",
      no: "小写 yes 不对。"
    }
  ],

  /* ---------------- J120 九九乘方表 ---------------- */
  'J120': [
    {
      at: "for (int j = 1; j <= i; j++) {",
      right: "for (int j = 1; j <= i; j++) {",
      wrong: "for (int j = 1; j <= n; j++) {",
      ask: "第 i 行要摆几项？",
      yes: "第 i 行摆 i 项，所以 j 到 i 为止。",
      no: "写成 n，每一行都摆 n 项，形状就不对了。"
    },
    {
      at: "int p = 1;",
      right: "int p = 1;",
      wrong: "int p = 0;",
      ask: "每一项的连乘从几开始？",
      yes: "从 1 开始乘。",
      no: "从 0 开始，乘出来永远是 0。"
    },
    {
      at: "for (int k = 1; k <= j; k++) p = p * i;",
      right: "for (int k = 1; k <= j; k++) p = p * i;",
      wrong: "for (int k = 1; k <= i; k++) p = p * i;",
      ask: "i 的 j 次方要乘几次？",
      yes: "乘 j 次（k 到 j）。",
      no: "乘 i 次就不对了：2 的 1 次方会被算成 2 的 2 次方。"
    },
    {
      at: "for (int k = 1; k <= j; k++) p = p * i;",
      right: "for (int k = 1; k <= j; k++) p = p * i;",
      wrong: "for (int k = 1; k <= j; k++) p = p + i;",
      ask: "乘方是连乘还是连加？",
      yes: "连乘（p * i）。",
      no: "连加就变成乘法了。"
    },
    {
      at: "if (j > 1) cout << \" \";",
      right: "if (j > 1) cout << \" \";",
      wrong: "cout << \" \";",
      ask: "每一行的第一个项前面要不要空格？",
      yes: "只有第二项起才补空格，行首不能有空格。",
      no: "每项都补，行首多一个空格，判题对不上。"
    },
    {
      at: "cout << i << \" ^ \" << j << \" = \" << p;",
      right: "cout << i << \" ^ \" << j << \" = \" << p;",
      wrong: "cout << i << \"^\" << j << \"=\" << p;",
      ask: "格式是「a ^ b = c」，等号两边要不要空格？",
      yes: "^ 和 = 前后各有一个空格。",
      no: "少了空格，输出和样例对不上。"
    }
  ],

  /* ---------------- J121 晚秋绝诗 ---------------- */
  'J121': [
    {
      at: "long long y = x - 2 * z;",
      right: "long long y = x - 2 * z;",
      wrong: "long long y = x - z;",
      ask: "甲给乙 z 升以后两仓相等，乙原来有多少？",
      yes: "甲少了 z、乙多了 z，所以乙原来 = x − 2z。",
      no: "只减一份 z 就少了；5 1 会算出 3.33 → 4 次（正确 2 次）。"
    },
    {
      at: "long long y = x - 2 * z;",
      right: "long long y = x - 2 * z;",
      wrong: "long long y = x + 2 * z;",
      ask: "乙仓库原来比甲多还是少？",
      yes: "甲给完后才相等，说明乙原来比甲少 2z。",
      no: "写成加就变成「乙比甲还多」，答案差很多。"
    },
    {
      at: "long long ans = ceil(y / c);",
      right: "long long ans = ceil(y / c);",
      wrong: "long long ans = y / c;",
      ask: "装不满一整车的部分怎么办？",
      yes: "也要再跑一趟，向上取整 ceil。",
      no: "直接转成整数是往下截断：3 / 1.5 = 2 还好，2.2 / 1 = 2（其实要 3 趟）。"
    },
    {
      at: "long long ans = ceil(y / c);",
      right: "long long ans = ceil(y / c);",
      wrong: "long long ans = floor(y / c);",
      ask: "桶装不满时该往上还是往下？",
      yes: "剩下的也得运，所以是向上取整。",
      no: "floor 往下取整，样例会输出 2（这次碰巧对），但 4 升 / 1.5 就会少算一趟。"
    },
    {
      at: "double c;",
      right: "double c;",
      wrong: "long long c;",
      ask: "卡车的容量可能是 1.5 升这样的小数，用哪种盒子？",
      yes: "double。",
      no: "用整数接，1.5 只能读到 1，趟数会算多。"
    }
  ]

});
