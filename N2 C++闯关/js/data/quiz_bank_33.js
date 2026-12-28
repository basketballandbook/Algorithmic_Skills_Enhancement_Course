/* ============================================================
   手写的「代码填空」练习 —— 第 33 批（J173–J177）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J173 画正方形 ---------------- */
  'J173': [
    {
      at: "char c = 'A' + (i + j) % 26;",
      right: "char c = 'A' + (i + j) % 26;",
      wrong: "char c = 'A' + i * j;",
      ask: "第 i 行第 j 列的字母，是行号「加」列号还是「乘」？",
      yes: "往右一格、往下一行都各往后一个字母，所以是加。",
      no: "写成乘，样例会变成 A、B、D 这种。"
    },
    {
      at: "char c = 'A' + (i + j) % 26;",
      right: "char c = 'A' + (i + j) % 26;",
      wrong: "char c = 'A' + (i - j) % 26;",
      ask: "往右走一格，字母是往前还是往后？",
      yes: "往右、往下都往后（加），所以是 i + j。",
      no: "写成减，第二行就变成 ABC 倒着来了。"
    },
    {
      at: "char c = 'A' + (i + j) % 26;",
      right: "char c = 'A' + (i + j) % 26;",
      wrong: "char c = 'a' + (i + j) % 26;",
      ask: "图案用大写还是小写字母？",
      yes: "大写，从 'A' 起。",
      no: "写成 'a' 全是小写。"
    },
    {
      at: "for (int j = 0; j < n; j++) {",
      right: "for (int j = 0; j < n; j++) {",
      wrong: "for (int j = 0; j <= n; j++) {",
      ask: "每行要有几个字母？",
      yes: "n 个（0 到 n−1，共 n 个）。",
      no: "写成 <= n 每行多一个，3 会变成 4 列。"
    },
    {
      at: "for (int i = 0; i < n; i++) {",
      right: "for (int i = 0; i < n; i++) {",
      wrong: "for (int i = 0; i <= n; i++) {",
      ask: "正方形一共几行？",
      yes: "n 行。",
      no: "写成 <= n 会多画一行。"
    }
  ],

  /* ---------------- J174 勾股数 ---------------- */
  'J174': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt;",
      ask: "组数从几开始记？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "for (int b = a; b <= n; b++) {",
      right: "for (int b = a; b <= n; b++) {",
      wrong: "for (int b = 1; b <= n; b++) {",
      ask: "题目要求 1 ≤ a ≤ b，b 从几开始？",
      yes: "从 a 开始，短的排前面，才不会重复。",
      no: "从 1 开始，(3,4,5) 和 (4,3,5) 会被数两次。"
    },
    {
      at: "int c = sqrt(a * a + b * b);",
      right: "int c = sqrt(a * a + b * b);",
      wrong: "int c = sqrt(a + b);",
      ask: "勾股定理里是平方和再开方",
      yes: "a² + b² 再开方。",
      no: "写成 sqrt(a + b) 就没有平方了。"
    },
    {
      at: "if (c * c == a * a + b * b && c <= n) cnt++;",
      right: "if (c * c == a * a + b * b && c <= n) cnt++;",
      wrong: "if (c == a + b) cnt++;",
      ask: "怎么验证斜边是整数？",
      yes: "把 c 乘回去，看等不等于 a² + b²。",
      no: "写成 c == a + b 是另一回事。"
    },
    {
      at: "if (c * c == a * a + b * b && c <= n) cnt++;",
      right: "if (c * c == a * a + b * b && c <= n) cnt++;",
      wrong: "if (c * c == a * a + b * b) cnt++;",
      ask: "题目要求 c ≤ n，这个条件能省吗？",
      yes: "不能省，超上限的不算。",
      no: "省掉以后，c 超过 n 的也会被数进去。"
    }
  ],

  /* ---------------- J175 闰年求和 ---------------- */
  'J175': [
    {
      at: "int sum = 0;",
      right: "int sum = 0;",
      wrong: "int sum;",
      ask: "闰年年份之和从几开始？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) sum += y;",
      right: "if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) sum += y;",
      wrong: "if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) sum += 1;",
      ask: "题目要的是「这些年加起来」还是「有几个」？",
      yes: "把年份本身加进去（sum += y）。",
      no: "加 1 就变成数个数了；2018 2022 会输出 1（正确 2020）。"
    },
    {
      at: "if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) sum += y;",
      right: "if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) sum += y;",
      wrong: "if (y % 4 == 0 && y % 100 != 0) sum += y;",
      ask: "能被 400 整除的整百年份也是闰年吧？",
      yes: "要补上 || y % 400 == 0。",
      no: "少了这条，2000 这种年份会被漏掉。"
    },
    {
      at: "for (int y = a + 1; y < b; y++) {",
      right: "for (int y = a + 1; y < b; y++) {",
      wrong: "for (int y = a; y < b; y++) {",
      ask: "题目说「不包含起始年份」，从哪年开始？",
      yes: "a + 1。",
      no: "从 a 开始就把起始年份也算进去了。"
    },
    {
      at: "for (int y = a + 1; y < b; y++) {",
      right: "for (int y = a + 1; y < b; y++) {",
      wrong: "for (int y = a + 1; y <= b; y++) {",
      ask: "终止年份算不算？",
      yes: "不算，所以是 y < b。",
      no: "写成 <= b 就把终止年份也算进去了。"
    }
  ],

  /* ---------------- J176 当天的第几秒 ---------------- */
  'J176': [
    {
      at: "if (ap == 'P') h = h + 12;",
      right: "if (ap == 'P') h = h + 12;",
      wrong: "if (ap == 'P') h = h - 12;",
      ask: "下午的钟点要加 12 还是减 12？",
      yes: "下午 1 点 = 13 点，所以要加 12。",
      no: "写成减 12 就变成负数时间了。"
    },
    {
      at: "if (ap == 'P') h = h + 12;",
      right: "if (ap == 'P') h = h + 12;",
      wrong: "if (ap == 'A') h = h + 12;",
      ask: "哪个字母表示下午？",
      yes: "P 是下午（PM）。",
      no: "写成 A 就正好反了。"
    },
    {
      at: "cout << h * 3600 + m * 60 + s << endl;",
      right: "cout << h * 3600 + m * 60 + s << endl;",
      wrong: "cout << h * 60 + m * 60 + s << endl;",
      ask: "1 小时等于多少秒？",
      yes: "3600 秒。",
      no: "写成 60 就把小时当分钟算了。"
    },
    {
      at: "cout << h * 3600 + m * 60 + s << endl;",
      right: "cout << h * 3600 + m * 60 + s << endl;",
      wrong: "cout << h * 3600 + m + s << endl;",
      ask: "1 分钟等于多少秒？",
      yes: "60 秒，所以分钟要乘 60。",
      no: "不乘 60，分钟就没换算。"
    },
    {
      at: "cin >> h >> m >> s >> ap;",
      right: "cin >> h >> m >> s >> ap;",
      wrong: "cin >> h >> m >> s;",
      ask: "最后那个 A/P 要不要读进来？",
      yes: "要读进字符盒子 ap，不然判断不了上午下午。",
      no: "不读 ap，里面的值是随机的。"
    }
  ],

  /* ---------------- J177 逛商场 ---------------- */
  'J177': [
    {
      at: "int n, cnt = 0, x;",
      right: "int n, cnt = 0, x;",
      wrong: "int n, cnt, x;",
      ask: "数买了几件的计数器从几开始？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "if (a[i] <= x) {",
      right: "if (a[i] <= x) {",
      wrong: "if (a[i] < x) {",
      ask: "剩下的钱正好够，买不买？",
      yes: "够就买，所以带等号。",
      no: "写成 < 会漏买正好花完的那件；样例会输出 3（正确 4）。"
    },
    {
      at: "x = x - a[i];",
      right: "x = x - a[i];",
      wrong: "x = x + a[i];",
      ask: "买下以后钱怎么变？",
      yes: "要减掉这件价钱。",
      no: "写成加，钱越花越多。"
    },
    {
      at: "cnt++;",
      right: "cnt++;",
      wrong: "cnt += a[i];",
      ask: "买到一件，件数怎么变？",
      yes: "加 1。",
      no: "加上价钱就变成金额了。"
    },
    {
      at: "cout << cnt << endl;",
      right: "cout << cnt << endl;",
      wrong: "cout << x << endl;",
      ask: "最后要输出什么？",
      yes: "买到的件数 cnt。",
      no: "输出 x 是剩下的钱。"
    }
  ]

});
