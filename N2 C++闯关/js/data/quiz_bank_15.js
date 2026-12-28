/* ============================================================
   手写的「代码填空」练习 —— 第 15 批（J082–J086）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J082 数字统计 ---------------- */
  'J082': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt;",
      ask: "数 2 的账本一开头怎么处理？",
      yes: "清零。",
      no: "没清零，里面是随机数，数出来是乱的。"
    },
    {
      at: "int t = i;",
      right: "int t = i;",
      wrong: "int t = i / 10;",
      ask: "拆位之前要不要原样抄一份？",
      yes: "原样抄 i，一位一位拆它。",
      no: "先除以 10 就丢了最后一位，末尾是 2 的那些数会漏掉。"
    },
    {
      at: "if (t % 10 == 2) cnt++;",
      right: "if (t % 10 == 2) cnt++;",
      wrong: "if (t % 10 == 2) cnt--;",
      ask: "末位是 2，账本怎么变？",
      yes: "记一笔（cnt++）。",
      no: "写成减一，最后数是负的。"
    },
    {
      at: "t = t / 10;",
      right: "t = t / 10;",
      wrong: "t = t / 100;",
      ask: "看完末位以后怎么扔？",
      yes: "除以 10 只扔一位。",
      no: "除以 100 一次扔两位，一半的数字都看不到。"
    },
    {
      at: "if (t % 10 == 2) cnt++;",
      right: "if (t % 10 == 2) cnt++;",
      wrong: "cnt++;",
      ask: "是每一位都记一笔吗？",
      yes: "只有末位是 2 才记。",
      no: "全都记，最后数出来的是所有数的位数之和。"
    },
    {
      at: "for (int i = L; i <= R; i++) {",
      right: "for (int i = L; i <= R; i++) {",
      wrong: "for (int i = L; i < R; i++) {",
      ask: "题目是 [L, R] 这个范围，R 算不算？",
      yes: "算，i <= R。",
      no: "少了 R 这个数；2 到 22 会少算 22 里那两个 2。"
    }
  ],

  /* ---------------- J083 画矩形 ---------------- */
  'J083': [
    {
      at: "if (f == 1) cout << c;",
      right: "if (f == 1) cout << c;",
      wrong: "if (f == 0) cout << c;",
      ask: "f 是 1 表示实心还是空心？",
      yes: "f = 1 是实心，每格都涂。",
      no: "条件写反：要实心却画成空心，要空心却画成实心。"
    },
    {
      at: "else if (i == 1 || i == a || j == 1 || j == b) cout << c;",
      right: "else if (i == 1 || i == a || j == 1 || j == b) cout << c;",
      wrong: "else if (i == 1 || i == a || j == 1 || j == b) cout << \" \";",
      ask: "空心矩形的四条边涂什么？",
      yes: "边上要涂符号 c。",
      no: "边上也填空格，最后什么都画不出来。"
    },
    {
      at: "else cout << \" \";",
      right: "else cout << \" \";",
      wrong: "else cout << c;",
      ask: "空心矩形里面填什么？",
      yes: "填空格，把中间掏空。",
      no: "中间也涂符号，就变成实心了。"
    },
    {
      at: "cin >> a >> b >> c >> f;",
      right: "cin >> a >> b >> c >> f;",
      wrong: "cin >> a >> b >> f >> c;",
      ask: "输入是「高、宽、符号、空不空」，顺序怎么写？",
      yes: "先 c（符号）再 f（0/1）。",
      no: "把符号和数字换位，读进去就乱了。"
    },
    {
      at: "for (int i = 1; i <= a; i++) {",
      right: "for (int i = 1; i <= a; i++) {",
      wrong: "for (int i = 1; i <= b; i++) {",
      ask: "外面这一层循环管什么？",
      yes: "管行数，一共 a 行。",
      no: "用 b 就画成 b 行了，行数和宽度搞混。"
    }
  ],

  /* ---------------- J084 质因数分解 ---------------- */
  'J084': [
    {
      at: "for (int i = 2; i * i <= n; i++) {",
      right: "for (int i = 2; i * i <= n; i++) {",
      wrong: "for (int i = 1; i * i <= n; i++) {",
      ask: "试除从哪个数开始？",
      yes: "从 2 开始（1 不是质数）。",
      no: "从 1 开始，n % 1 永远是 0，第一次就输出 n。"
    },
    {
      at: "if (n % i == 0) {",
      right: "if (n % i == 0) {",
      wrong: "if (n / i == 0) {",
      ask: "「i 是 n 的因子」怎么判断？",
      yes: "看余数是不是 0：n % i == 0。",
      no: "看商永远不等于 0（n 比 i 大），一次都进不去，什么都不输出。"
    },
    {
      at: "cout << n / i << endl;",
      right: "cout << n / i << endl;",
      wrong: "cout << i << endl;",
      ask: "题目要较大的质数还是较小的？",
      yes: "要较大的，就是 n 除以小的那个。",
      no: "输出 i 是小的那个；21 会输出 3，正确是 7。"
    },
    {
      at: "cout << n / i << endl;",
      right: "cout << n / i << endl;",
      wrong: "cout << n % i << endl;",
      ask: "大质数怎么算？",
      yes: "n 除以小质数（n / i）。",
      no: "取余数是 0，输出 0。"
    },
    {
      at: "cout << n / i << endl;",
      right: "cout << n / i << endl;",
      wrong: "cout << n * i << endl;",
      ask: "大质数 = n 乘 i 还是除 i？",
      yes: "n 是两个质数的积，除以小的就是大的。",
      no: "乘起来就更大了，不是答案。"
    }
  ],

  /* ---------------- J085 第 n 小的质数 ---------------- */
  'J085': [
    {
      at: "int cnt = 0, x = 1;",
      right: "int cnt = 0, x = 1;",
      wrong: "int cnt = 0, x = 2;",
      ask: "开始试之前 x 从几起？",
      yes: "从 1 起，进循环先 x++ 变 2，正好从第一个质数 2 开始数。",
      no: "从 2 起会先跳过 2，第 10 个会变成 31（正确 29）。"
    },
    {
      at: "if (ok == 1) cnt++;",
      right: "if (ok == 1) cnt++;",
      wrong: "cnt++;",
      ask: "是每个数都算一个质数吗？",
      yes: "只有合格的（质数）才数。",
      no: "全都数，第 10 个会输出 10。"
    },
    {
      at: "while (cnt < n) {",
      right: "while (cnt < n) {",
      wrong: "while (cnt <= n) {",
      ask: "数到第 n 个就停，条件怎么写？",
      yes: "cnt < n 时继续，数满 n 个就停。",
      no: "写成 <= 会多数一个，输出第 n+1 个质数（31）。"
    },
    {
      at: "x++;",
      right: "x++;",
      wrong: "x += 2;",
      ask: "下一个候选数怎么走？",
      yes: "一个一个试（x++）。",
      no: "每次跳两个会跳过 2，第 10 个变成 31。"
    },
    {
      at: "cout << x << endl;",
      right: "cout << x << endl;",
      wrong: "cout << cnt << endl;",
      ask: "最后输出什么？",
      yes: "输出手里那个质数 x。",
      no: "输出 cnt 就是 n，没有意义。"
    }
  ],

  /* ---------------- J086 不定方程求解 ---------------- */
  'J086': [
    {
      at: "for (int x = 0; a * x <= c; x++) {",
      right: "for (int x = 0; a * x <= c; x++) {",
      wrong: "for (int x = 0; x <= c; x++) {",
      ask: "x 最大能到多少？",
      yes: "a·x 不能超过 c，所以条件是 a * x <= c。",
      no: "写成 x <= c 会多试很多 x，算出多余的解。"
    },
    {
      at: "for (int x = 0; a * x <= c; x++) {",
      right: "for (int x = 0; a * x <= c; x++) {",
      wrong: "for (int x = 1; a * x <= c; x++) {",
      ask: "题目说 x、y 都是非负整数，x = 0 算不算？",
      yes: "算，所以从 0 开始。",
      no: "从 1 开始就漏了 x = 0 的那组解；2 3 18 会少算一组。"
    },
    {
      at: "if ((c - a * x) % b == 0) cnt++;",
      right: "if ((c - a * x) % b == 0) cnt++;",
      wrong: "if ((c - a * x) / b == 0) cnt++;",
      ask: "剩下的能不能由 b·y 凑出来，看什么？",
      yes: "看能不能被 b 整除（余数 0）。",
      no: "看商是不是 0，条件完全不是一回事。"
    },
    {
      at: "if ((c - a * x) % b == 0) cnt++;",
      right: "if ((c - a * x) % b == 0) cnt++;",
      wrong: "if ((c - a * x) % b == 1) cnt++;",
      ask: "整除时余数应该是几？",
      yes: "余数 0。",
      no: "写成余数 1，几乎永远不成立。"
    },
    {
      at: "if ((c - a * x) % b == 0) cnt++;",
      right: "if ((c - a * x) % b == 0) cnt++;",
      wrong: "if ((c - a * x) % b == 0) cnt += 2;",
      ask: "每凑出一组解，记几组？",
      yes: "一组解就加一。",
      no: "加二会翻倍，2 3 18 会输出 8。"
    },
    {
      at: "cin >> a >> b >> c;",
      right: "cin >> a >> b >> c;",
      wrong: "cin >> a >> c >> b;",
      ask: "输入顺序是 a、b、c，能换吗？",
      yes: "按题目顺序读。",
      no: "b 和 c 换位，方程就变了。"
    }
  ]

});
