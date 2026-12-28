/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 3 批（N011–N015）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N011 阶乘末尾几个零 ---------------- */
  'N011': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "0 的个数从几开始数？",
      yes: "0。",
      no: "从 1 起就多数一个，5! 会输出 2（正确 1）。"
    },
    {
      at: "ans++;",
      right: "ans++;",
      wrong: "ans += 2;",
      ask: "每拆出一个 5，0 的个数加几？",
      yes: "加 1。",
      no: "加 2 就翻倍了，5! 会输出 2。"
    },
    {
      at: "int t = i;",
      right: "int t = i;",
      wrong: "int t = 1;",
      ask: "要拆的是哪个数？",
      yes: "当前这个 5 的倍数 i。",
      no: "写成 1 拆不出 5，答案全是 0。"
    },
    {
      at: "while (t % 5 == 0) {",
      right: "while (t % 5 == 0) {",
      wrong: "while (t % 2 == 0) {",
      ask: "数的是因子 5 还是因子 2？",
      yes: "5（末尾的 0 由一对 2 和 5 组成，5 更少，只数 5）。",
      no: "写成 %2，5! 里一个因子 2 都拆不出来，会输出 0。"
    },
    {
      at: "for (int i = 5; i <= n; i += 5) {",
      right: "for (int i = 5; i <= n; i += 5) {",
      wrong: "for (int i = 5; i <= n; i += 10) {",
      ask: "5 的倍数一个都不能漏，每轮走几？",
      yes: "加 5。",
      no: "加 10 会漏掉 15、25、35…，25 里藏着两个 5 就数不到了。"
    }
  ],

  /* ---------------- N012 凑到整十数 ---------------- */
  'N012': [
    {
      at: "g = a % 10;",
      right: "g = a % 10;",
      wrong: "g = a / 10;",
      ask: "个位数字怎么切出来？",
      yes: "a % 10。",
      no: "除以 10 拿到的是前面的部分；43 会得 4，结果变成 39。"
    },
    {
      at: "if (g < 5) ans = a - g;",
      right: "if (g < 5) ans = a - g;",
      wrong: "if (g < 5) ans = a + g;",
      ask: "个位小于 5 时要把个位舍掉",
      yes: "a − g（舍掉个位）。",
      no: "写成加反而变大了；43 会输出 47。"
    },
    {
      at: "if (g < 5) ans = a - g;",
      right: "if (g < 5) ans = a - g;",
      wrong: "if (g <= 5) ans = a - g;",
      ask: "个位正好是 5 时该怎么凑？",
      yes: "题目说「5 或更大就往前进十」，所以是 g < 5 舍、否则进。",
      no: "写成 <= 5，25 会被凑成 20（正确 30）。"
    },
    {
      at: "else ans = a - g + 10;",
      right: "else ans = a - g + 10;",
      wrong: "else ans = a - g;",
      ask: "个位是 5 以上时要往前进十",
      yes: "减掉个位再加 10。",
      no: "只减不加，58 会凑成 50（正确 60）。"
    },
    {
      at: "else ans = a - g + 10;",
      right: "else ans = a - g + 10;",
      wrong: "else ans = a + g + 10;",
      ask: "先舍掉个位，再加 10",
      yes: "a − g + 10。",
      no: "写成加 g 就变成 63 了。"
    }
  ],

  /* ---------------- N013 个位是 3 的数 ---------------- */
  'N013': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt = 1;",
      ask: "计数器一开始是几？",
      yes: "0。",
      no: "从 1 起就多算一个，25 会输出 4。"
    },
    {
      at: "if (i % 10 == 3) {",
      right: "if (i % 10 == 3) {",
      wrong: "if (i % 10 != 3) {",
      ask: "要数个位是 3 的数",
      yes: "i % 10 == 3。",
      no: "写成 != 3 数的是个位不是 3 的数。"
    },
    {
      at: "if (i % 10 == 3) {",
      right: "if (i % 10 == 3) {",
      wrong: "if (i / 10 == 3) {",
      ask: "「个位是 3」看的是哪一位？",
      yes: "i % 10。",
      no: "i / 10 == 3 找的是 30~39，3 到 25 里一个也没有。"
    },
    {
      at: "cnt++;",
      right: "cnt++;",
      wrong: "cnt += 2;",
      ask: "找到一个加几？",
      yes: "加 1。",
      no: "加 2，25 会输出 6。"
    },
    {
      at: "cout << cnt << endl;",
      right: "cout << cnt << endl;",
      wrong: "cout << n << endl;",
      ask: "最后输出什么？",
      yes: "个数 cnt。",
      no: "输出 n 就是上限本身。"
    }
  ],

  /* ---------------- N014 两车什么时候再见面 ---------------- */
  'N014': [
    {
      at: "int t = a % b;",
      right: "int t = a % b;",
      wrong: "int t = a / b;",
      ask: "辗转相除里留下的是余数",
      yes: "a % b。",
      no: "留商就除不下去了。"
    },
    {
      at: "int a = m, b = n;",
      right: "int a = m, b = n;",
      wrong: "int a = 1, b = n;",
      ask: "用来辗转相除的是「m 和 n 的一份拷贝」",
      yes: "a = m、b = n。",
      no: "把 a 写成 1，最大公约数永远是 1，样例会输出 24（正确 12）。"
    },
    {
      at: "cout << m / a * n << endl;",
      right: "cout << m / a * n << endl;",
      wrong: "cout << m / a + n << endl;",
      ask: "最小公倍数 = m ÷ 公约数 × n（先除后乘）",
      yes: "m / a * n。",
      no: "写成加，4 和 6 会输出 8（正确 12）。"
    },
    {
      at: "cout << m / a * n << endl;",
      right: "cout << m / a * n << endl;",
      wrong: "cout << m * n << endl;",
      ask: "最少天数 = 最小公倍数 = m × n ÷ 最大公约数",
      yes: "先除以 a（最大公约数）再乘 n。",
      no: "直接乘就不是最小了；4 和 6 会输出 24（正确 12）。"
    },
    {
      at: "cout << m / a * n << endl;",
      right: "cout << m / a * n << endl;",
      wrong: "cout << m / a / n << endl;",
      ask: "除去以后要乘回来，不是再除",
      yes: "m / a * n。",
      no: "写成除，4 和 6 会输出 0。"
    }
  ],

  /* ---------------- N015 数出面积是整数的三角形 ---------------- */
  'N015': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt = 1;",
      ask: "个数从几开始数？",
      yes: "0。",
      no: "从 1 起就多算一个，n = 3 会输出 4（正确 3）。"
    },
    {
      at: "for (int b = a; b <= n; b++) {",
      right: "for (int b = a; b <= n; b++) {",
      wrong: "for (int b = 1; b <= n; b++) {",
      ask: "交换 a、b 算同一个，b 从几开始？",
      yes: "从 a 开始（b ≥ a），不重复数。",
      no: "从 1 开始每对都数两次，n = 3 会输出 6。"
    },
    {
      at: "if (a * b % 2 == 0) {",
      right: "if (a * b % 2 == 0) {",
      wrong: "if (a * b % 2 == 1) {",
      ask: "面积 = a×b/2 是整数，说明 a×b 是偶数还是奇数？",
      yes: "偶数（a * b % 2 == 0）。",
      no: "写成 == 1 数的是面积为半整数的那些。"
    },
    {
      at: "if (a * b % 2 == 0) {",
      right: "if (a * b % 2 == 0) {",
      wrong: "if (a + b % 2 == 0) {",
      ask: "要判断的是乘积的奇偶",
      yes: "a * b 再取余。",
      no: "写成 a + b 就变成判断和的奇偶了。"
    },
    {
      at: "cnt++;",
      right: "cnt++;",
      wrong: "cnt += 2;",
      ask: "数到一个三角形加几？",
      yes: "加 1。",
      no: "加 2，n = 3 会输出 6。"
    }
  ]

});
