/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 21 批（N101–N105）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N101 差都一样的一段 ---------------- */
  'N101': [
    {
      at: "int best = 1;",
      right: "int best = 1;",
      wrong: "int best = 0;",
      ask: "只有一个数时也是好段，答案至少是几？",
      yes: "1。",
      no: "从 0 起，n = 1 会输出 0。"
    },
    {
      at: "int cur = 1;",
      right: "int cur = 1;",
      wrong: "int cur = 0;",
      ask: "「当前连着几对差相同」从几起？",
      yes: "1（一开始就当一段）。",
      no: "从 0 起会少算一个，样例会输出 2（正确 3）。"
    },
    {
      at: "if (a[i] - a[i - 1] == a[i - 1] - a[i - 2]) cur++;",
      right: "if (a[i] - a[i - 1] == a[i - 1] - a[i - 2]) cur++;",
      wrong: "if (a[i] - a[i - 1] == a[i - 2]) cur++;",
      ask: "要比较的是「相邻两对的差」",
      yes: "a[i]−a[i−1] 和 a[i−1]−a[i−2]。",
      no: "写成跟 a[i−2] 比就完全不是差相同了。"
    },
    {
      at: "else cur = 1;",
      right: "else cur = 1;",
      wrong: "else cur = 0;",
      ask: "差不一样时，新的一段从几个数算起？",
      yes: "这一对本身也算，所以回到 1。",
      no: "回到 0 会少数一个。"
    },
    {
      at: "if (cur + 1 > best) best = cur + 1;",
      right: "if (cur + 1 > best) best = cur + 1;",
      wrong: "if (cur > best) best = cur;",
      ask: "cur 是「连着几对」，个数要加 1",
      yes: "比较 cur + 1。",
      no: "少了 +1，样例会输出 2（正确 3）。"
    }
  ],

  /* ---------------- N102 好座位有几个 ---------------- */
  'N102': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt = 1;",
      ask: "好座位个数从几起？",
      yes: "0。",
      no: "从 1 起就多一个（样例会输出 11）。"
    },
    {
      at: "bool good = false;",
      right: "bool good = false;",
      wrong: "bool good = true;",
      ask: "每个座位先假设好不好？",
      yes: "先假设不好（false），命中一条再改。",
      no: "一开始就是 true，全都算好座位。"
    },
    {
      at: "if (i == 1) good = true;",
      right: "if (i == 1) good = true;",
      wrong: "if (i == 0) good = true;",
      ask: "第一排的座位全是好座位",
      yes: "i == 1。",
      no: "写成 0，第一排就不算了（样例会输出 7）。"
    },
    {
      at: "if (j == 1 || j == c[i]) good = true;",
      right: "if (j == 1 || j == c[i]) good = true;",
      wrong: "if (j == 1) good = true;",
      ask: "最左和最右都算",
      yes: "j == 1 或 j == c[i]。",
      no: "只判最左，最右的座位就漏了。"
    },
    {
      at: "if ((i * j) % 10 == 6) good = true;",
      right: "if ((i * j) % 10 == 6) good = true;",
      wrong: "if ((i + j) % 10 == 6) good = true;",
      ask: "第三条是「行号乘列号的个位是 6」",
      yes: "i * j % 10 == 6。",
      no: "写成加就变成和的个位了。"
    }
  ],

  /* ---------------- N103 考试总分 ---------------- */
  'N103': [
    {
      at: "int total = 0;",
      right: "int total = 0;",
      wrong: "int total = 1;",
      ask: "总分从几起？",
      yes: "0。",
      no: "从 1 起就多 1 分（样例会输出 119）。"
    },
    {
      at: "int d = p[i] - q[i];",
      right: "int d = p[i] - q[i];",
      wrong: "int d = p[i] + q[i];",
      ask: "「差几分」是减还是加？",
      yes: "我的答案减标准答案。",
      no: "写成加就不是差了。"
    },
    {
      at: "if (d < 0) d = -d;",
      right: "if (d < 0) d = -d;",
      wrong: "if (d < 0) d = 0;",
      ask: "差是负的要翻成正的",
      yes: "d = -d。",
      no: "写成 0，等于不扣分（样例会输出 121）。"
    },
    {
      at: "int get = s[i] - d;",
      right: "int get = s[i] - d;",
      wrong: "int get = s[i] + d;",
      ask: "得分 = 满分扣掉差",
      yes: "s[i] − d。",
      no: "写成加，答错了反而多得分。"
    },
    {
      at: "if (get > 0) total += get;",
      right: "if (get > 0) total += get;",
      wrong: "total += get;",
      ask: "扣穿了（负数）的题要不要加？",
      yes: "不加，扣到 0 分为止。",
      no: "负数也加，样例会输出 117。"
    }
  ],

  /* ---------------- N104 转一次机最省钱 ---------------- */
  'N104': [
    {
      at: "int best = y;",
      right: "int best = y;",
      wrong: "int best = 0;",
      ask: "直飞价先当保底",
      yes: "best = y。",
      no: "从 0 起，最后输出 0。"
    },
    {
      at: "for (int w = 2; w < n; w++) {",
      right: "for (int w = 2; w < n; w++) {",
      wrong: "for (int w = 2; w <= n; w++) {",
      ask: "转机点只能是「中间」的城市",
      yes: "1 和 n 是起点终点，所以 2 ~ n−1。",
      no: "写成 <= n 把终点也当转机点了。"
    },
    {
      at: "if (a[w] == -1 || b[w] == -1) continue;",
      right: "if (a[w] == -1 || b[w] == -1) continue;",
      wrong: "if (a[w] == -1 && b[w] == -1) continue;",
      ask: "只要有「一段」没票就走不通",
      yes: "任一段是 −1 就跳过，用 ||。",
      no: "用 && 要求两段都没票才跳过；样例会输出 3（正确 11）。"
    },
    {
      at: "int two = a[w] + b[w];",
      right: "int two = a[w] + b[w];",
      wrong: "int two = a[w] - b[w];",
      ask: "转机总价是两段相加",
      yes: "a + b。",
      no: "写成减没有意义。"
    },
    {
      at: "if (two < best) best = two;",
      right: "if (two < best) best = two;",
      wrong: "if (two > best) best = two;",
      ask: "要最便宜，什么时候换？",
      yes: "更小才换。",
      no: "条件写反，留下的是贵的（样例会输出 12）。"
    }
  ],

  /* ---------------- N105 优美的数字 ---------------- */
  'N105': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "漂亮数个数从几起？",
      yes: "0。",
      no: "从 1 起就多一个（样例会输出 12）。"
    },
    {
      at: "bool ok = true;",
      right: "bool ok = true;",
      wrong: "bool ok = false;",
      ask: "每个数先当它是漂亮数",
      yes: "true，发现不一样再翻 false。",
      no: "一开始就 false，一个都数不到。"
    },
    {
      at: "int d = x % 10;",
      right: "int d = x % 10;",
      wrong: "int d = x / 10;",
      ask: "拿哪一位当标准？",
      yes: "个位（x % 10）。",
      no: "取商就不是一位数字了。"
    },
    {
      at: "if (x % 10 != d) ok = false;",
      right: "if (x % 10 != d) ok = false;",
      wrong: "if (x % 10 == d) ok = false;",
      ask: "哪一位「跟标准不一样」时才翻牌？",
      yes: "!= d 时翻 false。",
      no: "条件写反，一样才翻，结果全反。"
    },
    {
      at: "if (ok) ans++;",
      right: "if (ok) ans++;",
      wrong: "if (!ok) ans++;",
      ask: "什么样的数才算一个？",
      yes: "ok 还是 true 的。",
      no: "条件写反，数成了不漂亮的。"
    }
  ]

});
