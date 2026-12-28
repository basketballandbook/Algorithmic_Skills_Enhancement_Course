/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 8 批（N036–N040）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N036 先到 a 再到 b 的车 ---------------- */
  'N036': [
    {
      at: "int pa = -1, pb = -1;",
      right: "int pa = -1, pb = -1;",
      wrong: "int pa = 0, pb = 0;",
      ask: "「还没遇到」用什么记？",
      yes: "−1（站号从 1 起，−1 表示没停过）。",
      no: "用 0 的话，没有一趟车会被判成「没遇到」，判断就失效了。"
    },
    {
      at: "if (c == a) {",
      right: "if (c == a) {",
      wrong: "if (c == b) {",
      ask: "这一站要记的是 a 还是 b？",
      yes: "c == a 时记 pa。",
      no: "写反了，pa 记的是 b 的站号。"
    },
    {
      at: "pa = j;",
      right: "pa = j;",
      wrong: "pa = c;",
      ask: "要记「a 停在第几站」还是「城市编号」？",
      yes: "站号 j（为了后面比先后）。",
      no: "记城市编号，就没法比较先后了；样例会输出 2。"
    },
    {
      at: "for (int j = 1; j <= l; j++) {",
      right: "for (int j = 1; j <= l; j++) {",
      wrong: "for (int j = 1; j < l; j++) {",
      ask: "这趟车停 l 站，要读几站？",
      yes: "l 站。",
      no: "写成 < l 会漏最后一站，b 就永远读不到。"
    },
    {
      at: "cnt++;",
      right: "cnt++;",
      wrong: "cnt += 2;",
      ask: "算一趟车，计数器加几？",
      yes: "加 1。",
      no: "加 2，样例会输出 2。"
    }
  ],

  /* ---------------- N037 转盘 ---------------- */
  'N037': [
    {
      at: "int s = n * (n + 1) / 2;",
      right: "int s = n * (n + 1) / 2;",
      wrong: "int s = n * (n - 1) / 2;",
      ask: "总份数是 1 加到 n",
      yes: "n × (n + 1) / 2。",
      no: "写成 n − 1 就少了 n 份；样例会输出 2（正确 3）。"
    },
    {
      at: "if (k * 100 >= m * s) {",
      right: "if (k * 100 >= m * s) {",
      wrong: "if (k * 100 > m * s) {",
      ask: "概率「不小于 m%」，正好相等算不算？",
      yes: "算，要带等号。",
      no: "写成 >，样例会输出 4（正确 3）。"
    },
    {
      at: "if (k * 100 >= m * s) {",
      right: "if (k * 100 >= m * s) {",
      wrong: "if (k >= m * s) {",
      ask: "比概率要把两边同乘 100",
      yes: "k×100 和 m×s 比。",
      no: "写成 k >= m*s 比例就错了。"
    },
    {
      at: "break;",
      right: "break;",
      wrong: "continue;",
      ask: "找到最小的 k 之后怎么办？",
      yes: "马上停（break）。",
      no: "用 continue 会继续往后找，ans 变成最大的 k。"
    },
    {
      at: "cout << ans << endl;",
      right: "cout << ans << endl;",
      wrong: "cout << s << endl;",
      ask: "最后输出 k 还是总份数？",
      yes: "输出最小的 k（ans）。",
      no: "输出 s 是总份数。"
    }
  ],

  /* ---------------- N038 种子 ---------------- */
  'N038': [
    {
      at: "int total = 0;",
      right: "int total = 0;",
      wrong: "int total = 1;",
      ask: "成长值从几起？",
      yes: "0。",
      no: "从 1 起就凭空多了一点成长值。"
    },
    {
      at: "int add = day / w;",
      right: "int add = day / w;",
      wrong: "int add = day * w;",
      ask: "当天基础增量是「天数除以 w」",
      yes: "day / w（取整）。",
      no: "写成乘，增量会涨得飞快；样例会输出 2（正确 3）。"
    },
    {
      at: "if (day >= x) add += y;",
      right: "if (day >= x) add += y;",
      wrong: "if (day > x) add += y;",
      ask: "题目说「从第 x 天起（含）」",
      yes: "day >= x。",
      no: "写成 > 第 x 天那天就少加 y，样例会输出 4。"
    },
    {
      at: "total += add;",
      right: "total += add;",
      wrong: "total = add;",
      ask: "每天的增量怎么进总数？",
      yes: "累加（total += add）。",
      no: "用 = 覆盖，前面攒的成长值全丢了。"
    },
    {
      at: "while (total < k) {",
      right: "while (total < k) {",
      wrong: "while (total <= k) {",
      ask: "成长值正好到 k 那天就该停了",
      yes: "total < k 才继续，等于 k 就停。",
      no: "写成 <= 会多跑一天。"
    }
  ],

  /* ---------------- N039 寻找数字 ---------------- */
  'N039': [
    {
      at: "int ans = -1;",
      right: "int ans = -1;",
      wrong: "int ans = 0;",
      ask: "找不到时该输出什么？",
      yes: "−1，所以答案先用 −1 打底。",
      no: "用 0 打底，找不到时会输出 0。"
    },
    {
      at: "if (b * b * b * b == a) {",
      right: "if (b * b * b * b == a) {",
      wrong: "if (b * b * b == a) {",
      ask: "要找的是「四次方」",
      yes: "b 乘四次。",
      no: "只乘三次是立方；16 会输出 −1（正确 2）。"
    },
    {
      at: "if (b * b * b * b == a) {",
      right: "if (b * b * b * b == a) {",
      wrong: "if (b * b == a) {",
      ask: "要找的是「四次方」还是平方？",
      yes: "四次方。",
      no: "写成平方，16 会输出 4（正确 2）。"
    },
    {
      at: "ans = b;",
      right: "ans = b;",
      wrong: "ans = a;",
      ask: "找到时记下什么？",
      yes: "记下 b（那个根）。",
      no: "记 a 就是输入本身。"
    },
    {
      at: "for (int b = 1; b * b * b * b <= a; b++) {",
      right: "for (int b = 1; b * b * b * b <= a; b++) {",
      wrong: "for (int b = 1; b < a; b++) {",
      ask: "b 试到四次方超过 a 就够了",
      yes: "b*b*b*b <= a。",
      no: "试到 a 浪费时间，而且 a 很大时会很慢。"
    }
  ],

  /* ---------------- N040 比赛罚时怎么算 ---------------- */
  'N040': [
    {
      at: "int total = 0;",
      right: "int total = 0;",
      wrong: "int total = 1;",
      ask: "总罚时从几起？",
      yes: "0。",
      no: "从 1 起答案会多 1。"
    },
    {
      at: "if (b == 0) fail++;",
      right: "if (b == 0) fail++;",
      wrong: "if (b == 0) fail += 2;",
      ask: "没过一次记几次？",
      yes: "记 1 次。",
      no: "记 2 次，罚时会翻倍。"
    },
    {
      at: "total += a + 20 * fail;",
      right: "total += a + 20 * fail;",
      wrong: "total += a + fail;",
      ask: "每次没过罚多少分钟？",
      yes: "20 分钟，所以 20 * fail。",
      no: "只加 fail，罚时就少了很多；样例会输出 129。"
    },
    {
      at: "total += a + 20 * fail;",
      right: "total += a + 20 * fail;",
      wrong: "total += a * 20 + fail;",
      ask: "是提交时间加罚时，不是提交时间乘 20",
      yes: "a + 20 * fail。",
      no: "写成 a*20 就变成时间乘 20 了。"
    },
    {
      at: "fail = 0;",
      right: "fail = 0;",
      wrong: "fail = 1;",
      ask: "一道题通过以后，错次怎么处理？",
      yes: "清零（下一道题重新数）。",
      no: "留 1 的话会把上一题的错次带到下一题。"
    }
  ]

});
