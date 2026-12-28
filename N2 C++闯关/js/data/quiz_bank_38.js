/* ============================================================
   手写的「代码填空」练习 —— 第 38 批（J198–J202）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J198 int 乘 int ---------------- */
  'J198': [
    {
      at: "long long xl, xu, yl, yu;",
      right: "long long xl, xu, yl, yu;",
      wrong: "int xl, xu, yl, yu;",
      ask: "范围的上界可以到 2³¹，本身用哪种盒子装？",
      yes: "long long，不然读进来就溢出了。",
      no: "用 int 连读都读不对。"
    },
    {
      at: "long long p = xu * yu;",
      right: "long long p = xu * yu;",
      wrong: "long long p = xl * yl;",
      ask: "什么时候乘积最大？",
      yes: "两边都取最大值（xu × yu）。",
      no: "取最小值算出来永远很小，判断就没意义了。"
    },
    {
      at: "if (p > 2147483647) cout << \"long long int\" << endl;",
      right: "if (p > 2147483647) cout << \"long long int\" << endl;",
      wrong: "if (p < 2147483647) cout << \"long long int\" << endl;",
      ask: "什么时候说明 int 装不下？",
      yes: "乘积超过 int 上限（2³¹−1）的时候。",
      no: "条件写反，1 乘 5 会输出 long long int。"
    },
    {
      at: "if (p > 2147483647) cout << \"long long int\" << endl;",
      right: "if (p > 2147483647) cout << \"long long int\" << endl;",
      wrong: "if (p >= 2147483647) cout << \"long long int\" << endl;",
      ask: "乘积正好等于 2147483647 时，int 装得下吗？",
      yes: "int 上限就是它，装得下，所以是严格大于。",
      no: "写成 >= 就把正好等于的情况也算成超范围了。"
    },
    {
      at: "cin >> xl >> xu >> yl >> yu;",
      right: "cin >> xl >> xu >> yl >> yu;",
      wrong: "cin >> xl >> yl >> xu >> yu;",
      ask: "第一行是两个 x 范围，第二行是两个 y 范围",
      yes: "先 xl、xu，再 yl、yu。",
      no: "顺序打乱，范围就对不上了。"
    }
  ],

  /* ---------------- J199 NK ---------------- */
  'J199': [
    {
      at: "int m = 1;",
      right: "int m = 1;",
      wrong: "int m = 0;",
      ask: "N 的 N 次方，累乘从几开始？",
      yes: "从 1 开始乘。",
      no: "从 0 开始，乘出来永远是 0。"
    },
    {
      at: "for (int i = 1; i <= n; i++) m = m * n;",
      right: "for (int i = 1; i <= n; i++) m = m * n;",
      wrong: "for (int i = 1; i < n; i++) m = m * n;",
      ask: "N 的 N 次方要乘几次？",
      yes: "乘 N 次。",
      no: "少乘一次；4 会算出 64（正确 256）。"
    },
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt;",
      ask: "计数器从几开始？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "for (int x = n; x <= m; x = x + 10) {",
      right: "for (int x = n; x <= m; x = x + 10) {",
      wrong: "for (int x = n; x <= m; x = x + 1) {",
      ask: "个位要是 N，下一个候选数比这个大多少？",
      yes: "跨 10（4、14、24…）。",
      no: "一个一个试，个位不符的也会被算进去。"
    },
    {
      at: "if (x % k % n == 0) cnt++;",
      right: "if (x % k % n == 0) cnt++;",
      wrong: "if (x % k == 0) cnt++;",
      ask: "题目要「余数是 N 的倍数」",
      yes: "先 x % k 得到余数，再看它 % n 是不是 0。",
      no: "只判 x % k == 0 就变成「余数为 0」了。"
    }
  ],

  /* ---------------- J200 异或构造题 ---------------- */
  'J200': [
    {
      at: "t = r;",
      right: "t = r;",
      wrong: "t = 0;",
      ask: "每个新数进来，先要把谁存进 t？",
      yes: "当前的异或和 r。",
      no: "存 0 就等于把前面所有数的异或结果丢了。"
    },
    {
      at: "if (t % 2 != a % 2) r = r + p;",
      right: "if (t % 2 != a % 2) r = r + p;",
      wrong: "if (t % 2 == a % 2) r = r + p;",
      ask: "异或的规则：这一位什么时候结果是 1？",
      yes: "两位不同（t % 2 != a % 2）的时候。",
      no: "条件写反，1 异或 2 会算出来不对。"
    },
    {
      at: "if (t % 2 != a % 2) r = r + p;",
      right: "if (t % 2 != a % 2) r = r + p;",
      wrong: "if (t % 2 != a % 2) r = r + p * 2;",
      ask: "这一位成立时，加的是当前位权 p",
      yes: "加 p，不是 2p。",
      no: "加 2p 位权就错了一位。"
    },
    {
      at: "p = p * 2;",
      right: "p = p * 2;",
      wrong: "p = p * 10;",
      ask: "二进制里往左挪一位，位权怎么变？",
      yes: "每次乘 2。",
      no: "乘 10 是十进制，位权就错了。"
    },
    {
      at: "cout << r << \" \" << 0 << endl;",
      right: "cout << r << \" \" << 0 << endl;",
      wrong: "cout << r << \" \" << r << endl;",
      ask: "第二个数是什么？",
      yes: "x 取异或和以后，整体异或结果是 0。",
      no: "输出 r 就不是结果了；样例会输出 3 3（正确 3 0）。"
    }
  ],

  /* ---------------- J201 颜料覆盖 ---------------- */
  'J201': [
    {
      at: "int best = -1, pos = 0, cnt = 0, bestCnt = 0, x;",
      right: "int best = -1, pos = 0, cnt = 0, bestCnt = 0, x;",
      wrong: "int best = 0, pos = 0, cnt = 0, bestCnt = 0, x;",
      ask: "擂主一开始要比所有可能的值都小，取 −1 还是 0？",
      yes: "强度是正数，−1 保证第一次一定换擂主。",
      no: "从 0 开始，遇到第一笔是 0 时不会换。"
    },
    {
      at: "pos = j;",
      right: "pos = j;",
      wrong: "pos = i;",
      ask: "「第几次」指的是这一次绘画",
      yes: "是列号 j（第几次绘画）。",
      no: "i 是区域编号，不是次数。"
    },
    {
      at: "bestCnt = cnt;",
      right: "bestCnt = cnt;",
      wrong: "bestCnt = j;",
      ask: "「之前涂过且更小的次数」怎么记？",
      yes: "抄下当时的计数器 cnt。",
      no: "抄 j 就变成次数编号了。"
    },
    {
      at: "if (x != 0) cnt++;",
      right: "if (x != 0) cnt++;",
      wrong: "cnt++;",
      ask: "强度为 0 算不算「涂过」？",
      yes: "0 表示没涂，不能算。",
      no: "全都算，样例会输出 4 3（正确 4 1）。"
    },
    {
      at: "cout << pos << \" \" << bestCnt << endl;",
      right: "cout << pos << \" \" << bestCnt << endl;",
      wrong: "cout << bestCnt << \" \" << pos << endl;",
      ask: "先报第几次还是先报次数？",
      yes: "先「第几次」（pos）。",
      no: "顺序反了。"
    }
  ],

  /* ---------------- J202 装满葡萄汁的酒杯 ---------------- */
  'J202': [
    {
      at: "if (a <= 100) cout << 100 << endl;",
      right: "if (a <= 100) cout << 100 << endl;",
      wrong: "if (a <= 100) cout << 150 << endl;",
      ask: "最小的杯子能装下时，要选多大的？",
      yes: "就选 100mL 那只。",
      no: "写成 150 就不是最小容量了。"
    },
    {
      at: "if (a <= 100) cout << 100 << endl;",
      right: "if (a <= 100) cout << 100 << endl;",
      wrong: "if (a < 100) cout << 100 << endl;",
      ask: "正好 100mL 时，100 的杯子装得下吗？",
      yes: "装得下，要带等号。",
      no: "写成 < 100，正好 100mL 会去选 150 的杯子。"
    },
    {
      at: "else if (a <= 300) cout << 300 << endl;",
      right: "else if (a <= 300) cout << 300 << endl;",
      wrong: "else if (a <= 200) cout << 300 << endl;",
      ask: "第三个杯子的容量是多少？",
      yes: "300mL。",
      no: "写成 200，201~300mL 会跳去选 400 的杯子。"
    },
    {
      at: "else if (a <= 400) cout << 400 << endl;",
      right: "else if (a <= 400) cout << 400 << endl;",
      wrong: "else if (a <= 300) cout << 400 << endl;",
      ask: "400 这只杯子能装多少？",
      yes: "到 400mL。",
      no: "写成 <= 300，301~400mL 会直接跳去选 1000 的杯子。"
    },
    {
      at: "else cout << 1000 << endl;",
      right: "else cout << 1000 << endl;",
      wrong: "else cout << 400 << endl;",
      ask: "超过 400mL 该选哪个杯子？",
      yes: "只剩 1000mL 那只。",
      no: "400 装不下更多，会溢出。"
    }
  ]

});
