/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 6 批（N026–N030）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N026 传染病 ---------------- */
  'N026': [
    {
      at: "int p = a;",
      right: "int p = a;",
      wrong: "int p = 1;",
      ask: "第 1 天有多少人？",
      yes: "a 个人。",
      no: "从 1 起，第 1 天的人数就不对了。"
    },
    {
      at: "int ans = 1;",
      right: "int ans = 1;",
      wrong: "int ans = 0;",
      ask: "乘积从几开始乘？",
      yes: "从 1 开始。",
      no: "从 0 开始，怎么乘都是 0。"
    },
    {
      at: "ans = ans * p;",
      right: "ans = ans * p;",
      wrong: "ans = ans + p;",
      ask: "每天的人数是「乘」进乘积还是「加」？",
      yes: "乘（乘积）。",
      no: "写成加就变成求和了；样例会输出 21。"
    },
    {
      at: "p = p * q;",
      right: "p = p * q;",
      wrong: "p = p + q;",
      ask: "后一天是前一天的几倍？",
      yes: "q 倍（乘 q）。",
      no: "写成加就不是翻倍了。"
    },
    {
      at: "for (int i = 1; i <= k; i++) {",
      right: "for (int i = 1; i <= k; i++) {",
      wrong: "for (int i = 1; i < k; i++) {",
      ask: "要乘前 k 天，循环几圈？",
      yes: "k 圈。",
      no: "写成 < k 少乘一天；样例会输出 18。"
    }
  ],

  /* ---------------- N027 乘法问题 ---------------- */
  'N027': [
    {
      at: "int ans = 1;",
      right: "int ans = 1;",
      wrong: "int ans = 0;",
      ask: "乘积从几开始？",
      yes: "1。",
      no: "从 0 开始，乘什么都变 0。"
    },
    {
      at: "bool over = false;",
      right: "bool over = false;",
      wrong: "bool over = true;",
      ask: "红旗一开始是立着还是倒着？",
      yes: "倒着（还没超）。",
      no: "一开始就立着，样例会输出 >1000000。"
    },
    {
      at: "ans = ans * x;",
      right: "ans = ans * x;",
      wrong: "ans = ans + x;",
      ask: "「乘起来」是乘还是加？",
      yes: "乘。",
      no: "写成加，3 和 5 会输出 8（正确 15）。"
    },
    {
      at: "if (ans > 1000000 / x) {",
      right: "if (ans > 1000000 / x) {",
      wrong: "if (ans >= 1000000 / x) {",
      ask: "正好乘到 1000000 算不算超过？",
      yes: "题目说「超过」才印提示，正好相等不算。",
      no: "写成 >= 会把正好 1000000 的情况也当成超了。"
    },
    {
      at: "if (over) cout << \">1000000\" << endl;",
      right: "if (over) cout << \">1000000\" << endl;",
      wrong: "if (!over) cout << \">1000000\" << endl;",
      ask: "什么时候印「>1000000」？",
      yes: "红旗立起来（真的超了）的时候。",
      no: "条件写反，样例没超也会印这句。"
    }
  ],

  /* ---------------- N028 日字矩阵 ---------------- */
  'N028': [
    {
      at: "if (j == 0 || j == n - 1) cout << '|';",
      right: "if (j == 0 || j == n - 1) cout << '|';",
      wrong: "if (i == 0 || i == n - 1) cout << '|';",
      ask: "两条竖线是按列号判还是按行号判？",
      yes: "列号（j == 0 或 j == n−1）。",
      no: "按行号判，竖线就跑到上下两行去了。"
    },
    {
      at: "if (j == 0 || j == n - 1) cout << '|';",
      right: "if (j == 0 || j == n - 1) cout << '|';",
      wrong: "if (j == 0) cout << '|';",
      ask: "最右边那一列也要竖线",
      yes: "两个条件都要。",
      no: "只判左边，右边没边框。"
    },
    {
      at: "else if (i == 0 || i == n - 1 || i == (n - 1) / 2) cout << '-';",
      right: "else if (i == 0 || i == n - 1 || i == (n - 1) / 2) cout << '-';",
      wrong: "else if (i == 0 || i == n - 1) cout << '-';",
      ask: "「日」字中间还要有一条横线",
      yes: "三行横线：第 0 行、第 n−1 行、正中间那行。",
      no: "少了中间那行，画出来就是个口字。"
    },
    {
      at: "else cout << 'x';",
      right: "else cout << 'x';",
      wrong: "else cout << '-';",
      ask: "既不在边列、也不在横线上的格子打什么？",
      yes: "打 x。",
      no: "都打减号，整个框就成了一片横线。"
    },
    {
      at: "cout << endl;",
      right: "cout << endl;",
      wrong: "cout << ' ';",
      ask: "一行画完要做什么？",
      yes: "换行。",
      no: "换成空格，全挤在一行。"
    }
  ],

  /* ---------------- N029 攒钱坐木马 ---------------- */
  'N029': [
    {
      at: "int money = 0;",
      right: "int money = 0;",
      wrong: "int money = 1;",
      ask: "钱袋一开始有几元？",
      yes: "0（第 0 天）。",
      no: "从 1 起，第一次去就多 1 元。"
    },
    {
      at: "money += a - last;",
      right: "money += a - last;",
      wrong: "money += a;",
      ask: "这几天的零花钱是「这次日期减上次日期」",
      yes: "a − last 天，就是这么多钱。",
      no: "写成加 a 会把日期本身当钱，越攒越多。"
    },
    {
      at: "if (money > 50) money = 50;",
      right: "if (money > 50) money = 50;",
      wrong: "if (money > 50) money = 0;",
      ask: "钱超过 50 元时怎么办？",
      yes: "按 50 算（钱袋最多攒 50）。",
      no: "清零就把攒的钱丢了。"
    },
    {
      at: "rides += money / 8;",
      right: "rides += money / 8;",
      wrong: "rides += money % 8;",
      ask: "8 元一张票，能换几张？",
      yes: "钱除以 8（商）。",
      no: "取余是剩下的零钱，不是票数。"
    },
    {
      at: "money %= 8;",
      right: "money %= 8;",
      wrong: "money = 0;",
      ask: "换完票剩下的零钱怎么办？",
      yes: "留下来下次用（对 8 取余）。",
      no: "清零就把零钱扔了，后面会少坐几次。"
    }
  ],

  /* ---------------- N030 空心方框 ---------------- */
  'N030': [
    {
      at: "if (i == 0 || i == n - 1 || j == 0 || j == n - 1) cout << '*';",
      right: "if (i == 0 || i == n - 1 || j == 0 || j == n - 1) cout << '*';",
      wrong: "if (i == 0 || i == n - 1) cout << '*';",
      ask: "除了上下两行，左右两列也要打星",
      yes: "四个条件都要：i 的两个、j 的两个。",
      no: "只判 i，左右两条边就没了。"
    },
    {
      at: "if (i == 0 || i == n - 1 || j == 0 || j == n - 1) cout << '*';",
      right: "if (i == 0 || i == n - 1 || j == 0 || j == n - 1) cout << '*';",
      wrong: "if (j == 0 || j == n - 1) cout << '*';",
      ask: "上下两行也是边框",
      yes: "i 的两个条件也要。",
      no: "只判 j，上下两条边就没了。"
    },
    {
      at: "else cout << ' ';",
      right: "else cout << ' ';",
      wrong: "else cout << '*';",
      ask: "框里面填什么？",
      yes: "填空格（空心）。",
      no: "都打星就变成实心方框了。"
    },
    {
      at: "cout << endl;",
      right: "cout << endl;",
      wrong: "cout << ' ';",
      ask: "一行打满后要做什么？",
      yes: "换行。",
      no: "换成空格，全挤在一行。"
    },
    {
      at: "for (int j = 0; j < n; j++) {",
      right: "for (int j = 0; j < n; j++) {",
      wrong: "for (int j = 0; j <= n; j++) {",
      ask: "每行几格？",
      yes: "n 格（0 到 n−1）。",
      no: "写成 <= n 每行多一格。"
    }
  ]

});
