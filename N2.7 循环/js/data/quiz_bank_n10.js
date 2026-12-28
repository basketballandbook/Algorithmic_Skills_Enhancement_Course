/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 10 批（N046–N050）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N046 四叶玫瑰数 ---------------- */
  'N046': [
    {
      at: "int t = x, sum = 0;",
      right: "int t = x, sum = 0;",
      wrong: "int t = 0, sum = 0;",
      ask: "拆位之前要把 x 抄一份给 t",
      yes: "t = x。",
      no: "t = 0 拆不出任何数字，一个玫瑰数都找不到。"
    },
    {
      at: "for (int k = 0; k < 4; k++) {",
      right: "for (int k = 0; k < 4; k++) {",
      wrong: "for (int k = 0; k < 3; k++) {",
      ask: "四位数有几位？",
      yes: "四位，拆 4 次。",
      no: "只拆 3 次会漏掉最高位，1634 也算不出来（应该输出 1634）。"
    },
    {
      at: "int d = t % 10;",
      right: "int d = t % 10;",
      wrong: "int d = t / 10;",
      ask: "要取的是末位数字还是去掉末位后的数？",
      yes: "t % 10。",
      no: "取商就不是一位数字了。"
    },
    {
      at: "sum += d * d * d * d;",
      right: "sum += d * d * d * d;",
      wrong: "sum += d + d + d + d;",
      ask: "题目要的是四次方",
      yes: "d 乘四次。",
      no: "写成四个 d 相加，结果差很远。"
    },
    {
      at: "if (sum == x) cout << x << ' ';",
      right: "if (sum == x) cout << x << ' ';",
      wrong: "if (sum >= x) cout << x << ' ';",
      ask: "什么时候才算四叶玫瑰数？",
      yes: "四次方之和等于原数（==）。",
      no: "写成 >= 会把大得多的也挑出来。"
    }
  ],

  /* ---------------- N047 看书 ---------------- */
  'N047': [
    {
      at: "int read = 0, day = 0, today = x;",
      right: "int read = 0, day = 0, today = x;",
      wrong: "int read = 0, day = 0, today = y;",
      ask: "第一天看几页？",
      yes: "x 页。",
      no: "写成 y 就从「每天多看的页数」开始了；样例会输出 6。"
    },
    {
      at: "read += today;",
      right: "read += today;",
      wrong: "read = today;",
      ask: "每天看的页数怎么累计？",
      yes: "累加（read += today）。",
      no: "用 = 覆盖，前面看的全丢了，会一直看不到头。"
    },
    {
      at: "day++;",
      right: "day++;",
      wrong: "day += 2;",
      ask: "过一天，天数是加几？",
      yes: "加 1。",
      no: "加 2 天数就不对了（样例会输出 10）。"
    },
    {
      at: "today += y;",
      right: "today += y;",
      wrong: "today += 1;",
      ask: "明天比今天多看几页？",
      yes: "多看 y 页。",
      no: "写成多看 1 页，进度就慢多了。"
    },
    {
      at: "while (read < n) {",
      right: "while (read < n) {",
      wrong: "while (read <= n) {",
      ask: "正好看完 n 页那天就该停了",
      yes: "read < n 才继续。",
      no: "写成 <= 会多算一天。"
    }
  ],

  /* ---------------- N048 字母菱形 ---------------- */
  'N048': [
    {
      at: "int c = n / 2;",
      right: "int c = n / 2;",
      wrong: "int c = n;",
      ask: "正中心的行列下标是几？",
      yes: "n / 2（n 是奇数）。",
      no: "写成 n 就跑到方阵外面了。"
    },
    {
      at: "int d = fabs(i - c) + fabs(j - c);",
      right: "int d = fabs(i - c) + fabs(j - c);",
      wrong: "int d = fabs(i - c);",
      ask: "到中心的距离是「行差 + 列差」",
      yes: "两个差加起来。",
      no: "只看行差，画出来是竖条不是菱形。"
    },
    {
      at: "if (d <= c) {",
      right: "if (d <= c) {",
      wrong: "if (d < c) {",
      ask: "最外圈的距离正好等于 c，算不算菱形里？",
      yes: "算，要带等号。",
      no: "写成 < c，最外圈的 A 就没了。"
    },
    {
      at: "char ch = Center - d;",
      right: "char ch = Center - d;",
      wrong: "char ch = Center + d;",
      ask: "往外走一圈，字母往前还是往后？",
      yes: "往外字母变小，所以减 d。",
      no: "写成加，往外变成更大的字母了。"
    },
    {
      at: "} else cout << '.';",
      right: "} else cout << '.';",
      wrong: "} else cout << ' ';",
      ask: "菱形外面填什么？",
      yes: "句号。",
      no: "写成空格，和题目要求不符。"
    }
  ],

  /* ---------------- N049 魔方回收 ---------------- */
  'N049': [
    {
      at: "corner += 8 - a;",
      right: "corner += 8 - a;",
      wrong: "corner += 8 + a;",
      ask: "一台魔方里好角块有几个？",
      yes: "8 减坏掉的 a。",
      no: "写成加，坏得越多反而「好」的越多。"
    },
    {
      at: "edge += 12 - e;",
      right: "edge += 12 - e;",
      wrong: "edge += 12 - a;",
      ask: "棱块要减的是「坏的棱块数」",
      yes: "12 − e。",
      no: "写成减 a（角块）就串了。"
    },
    {
      at: "if (c == 0) axis++;",
      right: "if (c == 0) axis++;",
      wrong: "if (c == 1) axis++;",
      ask: "c 等于几表示转轴没坏？",
      yes: "c == 0 没坏。",
      no: "写成 1 就数成坏的了；样例会输出 1。"
    },
    {
      at: "int byC = corner / 8;",
      right: "int byC = corner / 8;",
      wrong: "int byC = corner % 8;",
      ask: "角块够装几台，用除还是取余？",
      yes: "除以 8。",
      no: "取余是剩下的零头，不是台数。"
    },
    {
      at: "if (byE < ans) ans = byE;",
      right: "if (byE < ans) ans = byE;",
      wrong: "if (byE > ans) ans = byE;",
      ask: "三种零件里最少的那种决定台数",
      yes: "更少才换（byE < ans）。",
      no: "写成 >，留下的是最多的那种。"
    }
  ],

  /* ---------------- N050 整除判断 ---------------- */
  'N050': [
    {
      at: "int sum = 0;",
      right: "int sum = 0;",
      wrong: "int sum = 1;",
      ask: "每个数的数位和都要从 0 重新加",
      yes: "0。",
      no: "从 1 起，每个数位和都多 1。"
    },
    {
      at: "int t = x;",
      right: "int t = x;",
      wrong: "int t = 0;",
      ask: "拆位之前要复印一份原数",
      yes: "t = x。",
      no: "t = 0 数位和永远是 0，8 反而会被挑出来。"
    },
    {
      at: "sum += t % 10;",
      right: "sum += t % 10;",
      wrong: "sum += t / 10;",
      ask: "数位和加的是末位数字",
      yes: "t % 10。",
      no: "加商就不是数位和了。"
    },
    {
      at: "if (x % m != 0 && sum % m == 0) {",
      right: "if (x % m != 0 && sum % m == 0) {",
      wrong: "if (x % m == 0 && sum % m == 0) {",
      ask: "第一条是「本身不是 m 的倍数」",
      yes: "x % m != 0。",
      no: "写成 == 0 挑的正好相反；样例会输出 12 和 24。"
    },
    {
      at: "if (!printed) {",
      right: "if (!printed) {",
      wrong: "if (printed) {",
      ask: "什么时候输出 None？",
      yes: "一个都没挑到（printed 还是 false）。",
      no: "条件写反，挑到了反而会多打一行 None。"
    }
  ]

});
