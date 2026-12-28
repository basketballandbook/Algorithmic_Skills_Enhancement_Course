/* ============================================================
   手写的「代码填空」练习 —— 第 42 批（J218–J222）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J218 编程学习 ---------------- */
  'J218': [
    {
      at: "cout << (y - x + 1) / 2 << endl;",
      right: "cout << (y - x + 1) / 2 << endl;",
      wrong: "cout << (y - x) / 2 << endl;",
      ask: "还差 3 道题、每天最多做 2 道，要几天？",
      yes: "要多算一天给零头，所以先加 1 再除以 2。",
      no: "不加 1，差 3 道会算成 1 天（其实要 2 天）。"
    },
    {
      at: "cout << (y - x + 1) / 2 << endl;",
      right: "cout << (y - x + 1) / 2 << endl;",
      wrong: "cout << (y - x) * 2 << endl;",
      ask: "一天做 1~2 道，天数是差除以 2 还是乘 2？",
      yes: "除以 2（每天最多 2 道）。",
      no: "写成乘 2，天数反而变多。"
    },
    {
      at: "cout << (y - x + 1) / 2 << endl;",
      right: "cout << (y - x + 1) / 2 << endl;",
      wrong: "cout << (x - y + 1) / 2 << endl;",
      ask: "还差几道，是谁减谁？",
      yes: "目标减已经做的（y − x）。",
      no: "反着减是负数。"
    },
    {
      at: "cout << (y - x + 1) / 2 << endl;",
      right: "cout << (y - x + 1) / 2 << endl;",
      wrong: "cout << (y - x + 1) << endl;",
      ask: "最后要不要除以每天能做的 2 道？",
      yes: "要除以 2。",
      no: "不除，3 道差会输出 4 天。"
    },
    {
      at: "long long x, y;",
      right: "long long x, y;",
      wrong: "int x, y;",
      ask: "题数可能很大，用哪种盒子更稳？",
      yes: "long long。",
      no: "int 在很大的数上可能溢出。"
    }
  ],

  /* ---------------- J219 气球 ---------------- */
  'J219': [
    {
      at: "if (x == 1) cout << 'B';",
      right: "if (x == 1) cout << 'B';",
      wrong: "if (x == 1) cout << 'Y';",
      ask: "做完第 1 题拿什么气球？",
      yes: "蓝气球 B。",
      no: "写成 Y 就串了。"
    },
    {
      at: "else if (x == 2) cout << 'Y';",
      right: "else if (x == 2) cout << 'Y';",
      wrong: "else if (x == 2) cout << 'B';",
      ask: "第 2 题是黄气球吧？",
      yes: "Y（yellow）。",
      no: "写成 B 就错了。"
    },
    {
      at: "if (y == 1) cout << 'B';",
      right: "if (y == 1) cout << 'B';",
      wrong: "if (y == 1) cout << 'R';",
      ask: "第二个做的是第 1 题，拿什么？",
      yes: "还是 B。",
      no: "写成 R 就对不上题号了。"
    },
    {
      at: "if (z == 1) cout << 'B';",
      right: "if (z == 1) cout << 'B';",
      wrong: "if (z == 1) cout << 'Y';",
      ask: "第三个做的是第 1 题，拿什么？",
      yes: "B。",
      no: "写成 Y 就错了。"
    },
    {
      at: "cin >> x >> y >> z;",
      right: "cin >> x >> y >> z;",
      wrong: "cin >> x >> z >> y;",
      ask: "输入是做题顺序，按先后读进 x、y、z",
      yes: "按顺序读三个。",
      no: "顺序打乱，气球顺序就错了。"
    }
  ],

  /* ---------------- J220 明日复明日 ---------------- */
  'J220': [
    {
      at: "if (m == 2) days = 28;",
      right: "if (m == 2) days = 28;",
      wrong: "if (m == 2) days = 29;",
      ask: "题目说今年不是闰年，2 月有几天？",
      yes: "28 天。",
      no: "写成 29 是闰年了，和题目设定不符。"
    },
    {
      at: "else if (m == 4 || m == 6 || m == 9 || m == 11) days = 30;",
      right: "else if (m == 4 || m == 6 || m == 9 || m == 11) days = 30;",
      wrong: "else if (m == 4 || m == 6 || m == 9) days = 30;",
      ask: "小月一共有几个？",
      yes: "4、6、9、11 四个。",
      no: "漏了 11 月，11 月 30 号的后一天会变成 11 月 31 号。"
    },
    {
      at: "if (d < days) d = d + 1;",
      right: "if (d < days) d = d + 1;",
      wrong: "if (d > days) d = d + 1;",
      ask: "什么时候只是日子加一天？",
      yes: "还没到月底（d < days）的时候。",
      no: "条件写反，样例会输出 4 1。"
    },
    {
      at: "if (m == 13) m = 1;",
      right: "if (m == 13) m = 1;",
      wrong: "if (m == 12) m = 1;",
      ask: "12 月 31 日的后一天，月份加到了几？",
      yes: "加到 13，要绕回 1。",
      no: "写成 12，12 月还没加就被绕回去了。"
    },
    {
      at: "cout << m << \" \" << d << endl;",
      right: "cout << m << \" \" << d << endl;",
      wrong: "cout << d << \" \" << m << endl;",
      ask: "先输出月份还是日期？",
      yes: "先月份，再日期。",
      no: "顺序反了。"
    }
  ],

  /* ---------------- J221 休息时间 ---------------- */
  'J221': [
    {
      at: "t = h * 3600 + m * 60 + s + k;",
      right: "t = h * 3600 + m * 60 + s + k;",
      wrong: "t = h * 60 + m * 60 + s + k;",
      ask: "1 小时是多少秒？",
      yes: "3600 秒。",
      no: "写成 60 就把小时当分钟了。"
    },
    {
      at: "t = h * 3600 + m * 60 + s + k;",
      right: "t = h * 3600 + m * 60 + s + k;",
      wrong: "t = h * 3600 + m + s + k;",
      ask: "分钟要换算成秒吧？",
      yes: "m * 60。",
      no: "不乘 60，分钟就没换算。"
    },
    {
      at: "cout << t / 3600 << \" \" << t % 3600 / 60 << \" \" << t % 60 << endl;",
      right: "cout << t / 3600 << \" \" << t % 3600 / 60 << \" \" << t % 60 << endl;",
      wrong: "cout << t / 3600 << \" \" << t / 60 << \" \" << t % 60 << endl;",
      ask: "分钟要取「去掉整小时后的那部分」",
      yes: "t % 3600 / 60。",
      no: "直接 t / 60 会把小时也算进分钟里。"
    },
    {
      at: "cout << t / 3600 << \" \" << t % 3600 / 60 << \" \" << t % 60 << endl;",
      right: "cout << t / 3600 << \" \" << t % 3600 / 60 << \" \" << t % 60 << endl;",
      wrong: "cout << t / 60 << \" \" << t % 3600 / 60 << \" \" << t % 60 << endl;",
      ask: "小时数怎么算？",
      yes: "总秒数除以 3600。",
      no: "除以 60 得到的是总分钟数。"
    },
    {
      at: "cout << t / 3600 << \" \" << t % 3600 / 60 << \" \" << t % 60 << endl;",
      right: "cout << t / 3600 << \" \" << t % 3600 / 60 << \" \" << t % 60 << endl;",
      wrong: "cout << t / 3600 << \" \" << t % 3600 / 60 << \" \" << t / 60 << endl;",
      ask: "剩下的秒数怎么算？",
      yes: "t % 60。",
      no: "写成 t / 60 得到的是分钟。"
    }
  ],

  /* ---------------- J222 立方数 ---------------- */
  'J222': [
    {
      at: "int ok = 0;",
      right: "int ok = 0;",
      wrong: "int ok = 1;",
      ask: "一开始先当它是立方数还是不是？",
      yes: "先当不是（0），找到再改。",
      no: "从 1 开始，9 也会输出 Yes。"
    },
    {
      at: "for (int i = 1; i <= 10; i++) {",
      right: "for (int i = 1; i <= 10; i++) {",
      wrong: "for (int i = 1; i <= 5; i++) {",
      ask: "n 最大 1000，10³ = 1000，试到几？",
      yes: "1 到 10。",
      no: "只到 5，216、343 这些就漏掉了。"
    },
    {
      at: "if (i * i * i == n) ok = 1;",
      right: "if (i * i * i == n) ok = 1;",
      wrong: "if (i * i == n) ok = 1;",
      ask: "立方数是三个相同的数相乘",
      yes: "i * i * i == n。",
      no: "只乘两次是平方数；8 会被判成 No。"
    },
    {
      at: "if (i * i * i == n) ok = 1;",
      right: "if (i * i * i == n) ok = 1;",
      wrong: "if (i * i * i == n) ok = 0;",
      ask: "找到立方根时，记号怎么改？",
      yes: "改成 1（找到了）。",
      no: "写成 0，那永远输出 No。"
    },
    {
      at: "if (ok == 1) cout << \"Yes\" << endl;",
      right: "if (ok == 1) cout << \"Yes\" << endl;",
      wrong: "if (ok == 1) cout << \"yes\" << endl;",
      ask: "题目要输出什么词？",
      yes: "Yes（首字母大写）。",
      no: "小写 yes 不对。"
    }
  ]

});
