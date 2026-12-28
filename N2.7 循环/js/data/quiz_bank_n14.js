/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 14 批（N066–N070）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N066 音量加加减减 ---------------- */
  'N066': [
    {
      at: "if (a[i] == 1 && v < 10) v++;",
      right: "if (a[i] == 1 && v < 10) v++;",
      wrong: "if (a[i] == 0 && v < 10) v++;",
      ask: "按 1 是加还是减？",
      yes: "按 1 加一点。",
      no: "条件写反，加键变减键；样例会输出 0（正确 6）。"
    },
    {
      at: "if (a[i] == 1 && v < 10) v++;",
      right: "if (a[i] == 1 && v < 10) v++;",
      wrong: "if (a[i] == 1 && v <= 10) v++;",
      ask: "已经到 10 了还能再加吗？",
      yes: "不能，所以是 v < 10。",
      no: "写成 <= 10，音量会加到 11。"
    },
    {
      at: "if (a[i] == 0 && v > 0) v--;",
      right: "if (a[i] == 0 && v > 0) v--;",
      wrong: "if (a[i] == 0 && v > 0) v++;",
      ask: "按 0 是加还是减？",
      yes: "减一点（v--）。",
      no: "写成加，两个键都在加音量。"
    },
    {
      at: "if (a[i] == 1 && v < 10) v++;",
      right: "if (a[i] == 1 && v < 10) v++;",
      wrong: "if (a[i] == 1 && v < 10) v += 2;",
      ask: "按一次加几点？",
      yes: "一点。",
      no: "加 2 点，音量涨得太快。"
    },
    {
      at: "int a[105] = {};",
      right: "int a[105] = {};",
      wrong: "int a[105];",
      ask: "这个数组要不要先清零？",
      yes: "要（虽然会全部读满，清零更稳）。",
      no: "没清零时万一少读一个，里面就是随机数。"
    }
  ],

  /* ---------------- N067 12 个月交多少税 ---------------- */
  'N067': [
    {
      at: "double income, tax = 0.0;",
      right: "double income, tax = 0.0;",
      wrong: "double income, tax = 1.0;",
      ask: "全年税从几起？",
      yes: "0。",
      no: "从 1 起，答案会多 1 元。"
    },
    {
      at: "double over = income - 800.0;",
      right: "double over = income - 800.0;",
      wrong: "double over = income + 800.0;",
      ask: "要扣掉 800 元再算税",
      yes: "income − 800。",
      no: "写成加，税会算得离谱。"
    },
    {
      at: "if (over < 0) over = 0;",
      right: "if (over < 0) over = 0;",
      wrong: "if (over < 0) over = -over;",
      ask: "报酬不到 800 时，超出部分算多少？",
      yes: "算 0（不用交税）。",
      no: "写成相反数，反而要交税。"
    },
    {
      at: "tax += over * 0.2;",
      right: "tax += over * 0.2;",
      wrong: "tax += over * 2;",
      ask: "税率是 20%，即 0.2",
      yes: "乘 0.2。",
      no: "写成乘 2，税翻十倍。"
    },
    {
      at: "tax += over * 0.2;",
      right: "tax += over * 0.2;",
      wrong: "tax = over * 0.2;",
      ask: "12 个月的税怎么处理？",
      yes: "累加（tax += …）。",
      no: "用 = 覆盖，最后只剩 12 月的税。"
    }
  ],

  /* ---------------- N068 区间里有几个平方数 ---------------- */
  'N068': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt = 1;",
      ask: "个数从几起？",
      yes: "0。",
      no: "从 1 起就多一个（样例会输出 5）。"
    },
    {
      at: "if (k * k >= l) cnt++;",
      right: "if (k * k >= l) cnt++;",
      wrong: "if (k * k <= l) cnt++;",
      ask: "什么样的平方数算在区间里？",
      yes: "不小于左端（k*k >= l）。",
      no: "条件写反，几乎数不到。"
    },
    {
      at: "if (k * k >= l) cnt++;",
      right: "if (k * k >= l) cnt++;",
      wrong: "if (k * k > l) cnt++;",
      ask: "左端点本身是平方数时算不算？",
      yes: "算（区间两头都算），要用 >=。",
      no: "写成 >，1 就不数了（样例会输出 3）。"
    },
    {
      at: "for (int k = 1; k * k <= r; k++) {",
      right: "for (int k = 1; k * k <= r; k++) {",
      wrong: "for (int k = 1; k < r; k++) {",
      ask: "k² 超过 r 就没必要再试了",
      yes: "k * k <= r。",
      no: "试到 r 浪费时间，结果也可能重复计数。"
    },
    {
      at: "cout << cnt << endl;",
      right: "cout << cnt << endl;",
      wrong: "cout << r << endl;",
      ask: "最后输出什么？",
      yes: "平方数的个数 cnt。",
      no: "输出 r 是区间右端点。"
    }
  ],

  /* ---------------- N069 直角三角形 ---------------- */
  'N069': [
    {
      at: "double c = sqrt(a * a + b * b);",
      right: "double c = sqrt(a * a + b * b);",
      wrong: "double c = a + b;",
      ask: "斜边不能直接拿两条边相加",
      yes: "要先平方相加再开方。",
      no: "写成直接相加，3 和 4 会得到 7，样例会输出 4（正确 6）。"
    },
    {
      at: "double c = sqrt(a * a + b * b);",
      right: "double c = sqrt(a * a + b * b);",
      wrong: "double c = a * a + b * b;",
      ask: "最后还要开根号",
      yes: "sqrt。",
      no: "不开方得到的是平方和，项数会算错。"
    },
    {
      at: "if (c > lim) break;",
      right: "if (c > lim) break;",
      wrong: "if (c >= lim) break;",
      ask: "「第一次比上限大」正好等于算不算？",
      yes: "要严格大于。",
      no: "写成 >= 会把正好等于上限也算成超了。"
    },
    {
      at: "a = b;",
      right: "a = b;",
      wrong: "a = c;",
      ask: "下一轮的第一项是谁？",
      yes: "原来的第二项 b。",
      no: "写成 c，数列就断开了。"
    },
    {
      at: "idx++;",
      right: "idx++;",
      wrong: "idx += 2;",
      ask: "下一项，项号加几？",
      yes: "加 1。",
      no: "加 2 项号就跳了。"
    }
  ],

  /* ---------------- N070 画方框 ---------------- */
  'N070': [
    {
      at: "if (i == 1 || i == n || j == 1 || j == n) {",
      right: "if (i == 1 || i == n || j == 1 || j == n) {",
      wrong: "if (i == 1 || i == n) {",
      ask: "除了上下两行，左右两列也要涂",
      yes: "四个条件都要。",
      no: "只判 i，左右两条边就没了。"
    },
    {
      at: "if (i == 1 || i == n || j == 1 || j == n) {",
      right: "if (i == 1 || i == n || j == 1 || j == n) {",
      wrong: "if (j == 1 || j == n) {",
      ask: "上下两行也是边框",
      yes: "i 的两个条件也要。",
      no: "只判 j，上下两条边就没了。"
    },
    {
      at: "cout << '#';",
      right: "cout << '#';",
      wrong: "cout << '.';",
      ask: "边框涂什么？",
      yes: "井号 #。",
      no: "写成点，边框就看不见了。"
    },
    {
      at: "cout << '.';",
      right: "cout << '.';",
      wrong: "cout << '#';",
      ask: "框里面填什么？",
      yes: "点 .",
      no: "填井号就变成实心方框了。"
    },
    {
      at: "cout << endl;",
      right: "cout << endl;",
      wrong: "cout << ' ';",
      ask: "一行画满后要做什么？",
      yes: "换行。",
      no: "换成空格，全挤在一行。"
    }
  ]

});
