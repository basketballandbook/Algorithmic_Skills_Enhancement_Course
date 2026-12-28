/* ============================================================
   手写的「代码填空」练习 —— 第 47 批（J243–J247）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J243 铁路旅行 3 ---------------- */
  'J243': [
    {
      at: "if (Q <= P) cost = Q * A;",
      right: "if (Q <= P) cost = Q * A;",
      wrong: "if (Q <= P) cost = Q * B;",
      ask: "近距离这一段每公里多少钱？",
      yes: "前 P 公里每公里 A 日元。",
      no: "写成 B 就用了远距离的价。"
    },
    {
      at: "else cost = P * A + (Q - P) * B;",
      right: "else cost = P * A + (Q - P) * B;",
      wrong: "else cost = P * A + Q * B;",
      ask: "超出 P 公里的那一段有多长？",
      yes: "Q − P 公里。",
      no: "写成 Q 就把前 P 公里也算成 B 价了；样例会输出 11（正确 8）。"
    },
    {
      at: "else cost = P * A + (Q - P) * B;",
      right: "else cost = P * A + (Q - P) * B;",
      wrong: "else cost = Q * A + (Q - P) * B;",
      ask: "前一段是多少公里？",
      yes: "P 公里（不是 Q）。",
      no: "写成 Q 就把前段算多了。"
    },
    {
      at: "else cost = P * A + (Q - P) * B;",
      right: "else cost = P * A + (Q - P) * B;",
      wrong: "else cost = P * B + (Q - P) * A;",
      ask: "两段的单价别弄反",
      yes: "前段 A、后段 B。",
      no: "弄反了，样例会输出 7（正确 8）。"
    },
    {
      at: "cin >> P >> Q >> A >> B;",
      right: "cin >> P >> Q >> A >> B;",
      wrong: "cin >> Q >> P >> A >> B;",
      ask: "第一行是 P 和 Q，顺序能换吗？",
      yes: "先 P（分界公里数），再 Q（总公里数）。",
      no: "读反了，判断远近就错了。"
    }
  ],

  /* ---------------- J244 现金 ---------------- */
  'J244': [
    {
      at: "cout << A * 1000 + B * 10000 << endl;",
      right: "cout << A * 1000 + B * 10000 << endl;",
      wrong: "cout << A * 10000 + B * 1000 << endl;",
      ask: "1000 日元的纸币有 A 张，10000 日元的有 B 张",
      yes: "A × 1000 + B × 10000。",
      no: "面额弄反，7 张和 2 张会算成 72000。"
    },
    {
      at: "cout << A * 1000 + B * 10000 << endl;",
      right: "cout << A * 1000 + B * 10000 << endl;",
      wrong: "cout << A + B << endl;",
      ask: "张数要不要乘面额？",
      yes: "要乘（换成钱）。",
      no: "只加张数，7 + 2 会输出 9。"
    },
    {
      at: "cout << A * 1000 + B * 10000 << endl;",
      right: "cout << A * 1000 + B * 10000 << endl;",
      wrong: "cout << A * 100 + B * 10000 << endl;",
      ask: "1000 日元那张的面额是多少？",
      yes: "1000。",
      no: "写成 100 就少了一个零。"
    },
    {
      at: "cout << A * 1000 + B * 10000 << endl;",
      right: "cout << A * 1000 + B * 10000 << endl;",
      wrong: "cout << A * 1000 - B * 10000 << endl;",
      ask: "两笔钱是加还是减？",
      yes: "加（手里的钱）。",
      no: "写成减就是负数了。"
    },
    {
      at: "cin >> A >> B;",
      right: "cin >> A >> B;",
      wrong: "cin >> B >> A;",
      ask: "第一行是 1000 日元纸币的张数",
      yes: "先 A 再 B。",
      no: "读反了，7 和 2 会互换，结果变成 72000。"
    }
  ],

  /* ---------------- J245 黑桃 J ---------------- */
  'J245': [
    {
      at: "if (a + b + c <= 21) cout << 1 << endl;",
      right: "if (a + b + c <= 21) cout << 1 << endl;",
      wrong: "if (a + b + c <= 21) cout << 0 << endl;",
      ask: "和不超过 21 时输出什么？",
      yes: "输出 1。",
      no: "写成 0，5 10 6 会输出 0。"
    },
    {
      at: "if (a + b + c <= 21) cout << 1 << endl;",
      right: "if (a + b + c <= 21) cout << 1 << endl;",
      wrong: "if (a * b * c <= 21) cout << 1 << endl;",
      ask: "题目说的是「三个数的和」",
      yes: "是加不是乘。",
      no: "写成乘，5×10×6 = 300 会输出 0。"
    },
    {
      at: "if (a + b + c <= 21) cout << 1 << endl;",
      right: "if (a + b + c <= 21) cout << 1 << endl;",
      wrong: "if (a + b + c < 20) cout << 1 << endl;",
      ask: "和正好 21 算不算「不超过 21」？",
      yes: "算，要带等号。",
      no: "写成 < 20，21 会输出 0。"
    },
    {
      at: "if (a + b + c <= 21) cout << 1 << endl;",
      right: "if (a + b + c <= 21) cout << 1 << endl;",
      wrong: "if (a + b + c < 21) cout << 1 << endl;",
      ask: "正好 21 时应该是 1 还是 0？",
      yes: "不超过 21 就算，输出 1。",
      no: "写成 < 21，正好 21 会输出 0。"
    },
    {
      at: "else cout << 0 << endl;",
      right: "else cout << 0 << endl;",
      wrong: "else cout << 1 << endl;",
      ask: "超过 21 时输出什么？",
      yes: "输出 0。",
      no: "两个分支都输出 1，就永远是 1 了。"
    }
  ],

  /* ---------------- J246 数字谜 ---------------- */
  'J246': [
    {
      at: "int g = a % 10;",
      right: "int g = a % 10;",
      wrong: "int g = a / 10;",
      ask: "a 现在的个位怎么取？",
      yes: "a % 10。",
      no: "除以 10 拿到的是十位；47 会得 4，答案就错了。"
    },
    {
      at: "cout << (b - g + 10) % 10 << endl;",
      right: "cout << (b - g + 10) % 10 << endl;",
      wrong: "cout << (g - b + 10) % 10 << endl;",
      ask: "要加多少才能到 b，是谁减谁？",
      yes: "b − g（目标减现在的）。",
      no: "反着减，47 到 9 会算出 8（正确 2）。"
    },
    {
      at: "cout << (b - g + 10) % 10 << endl;",
      right: "cout << (b - g + 10) % 10 << endl;",
      wrong: "cout << (b - g + 10) << endl;",
      ask: "个位只走一圈（0~9），要取余",
      yes: "最后 % 10。",
      no: "不取余，答案是 12 而不是 2。"
    },
    {
      at: "cout << (b - g + 10) % 10 << endl;",
      right: "cout << (b - g + 10) % 10 << endl;",
      wrong: "cout << (b - g) % 10 << endl;",
      ask: "b 比现在的个位小时，差会是负数吧？",
      yes: "先加 10 再取余，保证非负。",
      no: "不加 10，b 小的时候会得到负数。"
    },
    {
      at: "cin >> a >> b;",
      right: "cin >> a >> b;",
      wrong: "cin >> b >> a;",
      ask: "先给两位数还是先给目标个位？",
      yes: "先 a（两位数），再 b（目标个位）。",
      no: "读反了，47 和 9 会互换。"
    }
  ],

  /* ---------------- J247 会场座位 ---------------- */
  'J247': [
    {
      at: "if (a % 2 == 1) pa = (99 - a) / 2;",
      right: "if (a % 2 == 1) pa = (99 - a) / 2;",
      wrong: "if (a % 2 == 1) pa = (99 + a) / 2;",
      ask: "奇数从 99 开始往左排，位置怎么算？",
      yes: "(99 − a) / 2。",
      no: "写成加就对不上座位表了。"
    },
    {
      at: "if (a % 2 == 1) pa = (99 - a) / 2;",
      right: "if (a % 2 == 1) pa = (99 - a) / 2;",
      wrong: "if (a % 2 == 1) pa = a / 2;",
      ask: "奇数和偶数的位置算法不一样",
      yes: "奇数用 (99 − a) / 2。",
      no: "直接 a / 2 就和偶数算法混了。"
    },
    {
      at: "else pa = 50 + a / 2;",
      right: "else pa = 50 + a / 2;",
      wrong: "else pa = a / 2;",
      ask: "偶数在右半边，前面还隔着 0 和 50 个奇数",
      yes: "要加 50 的偏移。",
      no: "不加 50，位置就整体错位；样例会输出 45（正确 3）。"
    },
    {
      at: "if (d < 0) d = -d;",
      right: "if (d < 0) d = -d;",
      wrong: "if (d < 0) d = d;",
      ask: "差是负数时要翻成正数",
      yes: "取相反数（d = -d）。",
      no: "写成 d = d 等于没处理，负数会原样输出。"
    },
    {
      at: "cout << d - 1 << endl;",
      right: "cout << d - 1 << endl;",
      wrong: "cout << d << endl;",
      ask: "「之间隔着几个座位」要不要减掉一头？",
      yes: "两个座位之间的空位是 d − 1。",
      no: "不减 1，样例会输出 4（正确 3）。"
    }
  ]

});
