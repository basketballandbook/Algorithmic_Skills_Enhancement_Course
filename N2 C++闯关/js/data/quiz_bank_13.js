/* ============================================================
   手写的「代码填空」练习 —— 第 13 批（J072–J076）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J072 分苹果 ---------------- */
  'J072': [
    {
      at: "int s = 0;",
      right: "int s = 0;",
      wrong: "int s = 1;",
      ask: "苹果总数一开始算多少？",
      yes: "从 0 开始加。",
      no: "从 1 开始就凭空多了一个苹果，答案 36 会变成 37。"
    },
    {
      at: "s = s + i;",
      right: "s = s + i;",
      wrong: "s = s + 1;",
      ask: "第 i 个人拿几个苹果？",
      yes: "要「每人不一样」，第 i 个人就拿 i 个。",
      no: "每人只加 1，8 个人就只算 8 个苹果。"
    },
    {
      at: "s = s + i;",
      right: "s = s + i;",
      wrong: "s = i;",
      ask: "每加一个人，总数怎么变？",
      yes: "在原来的总数上累加。",
      no: "用 = 会覆盖，最后只剩最后一个人拿的 n 个。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "n 个小朋友都要分到，循环转几圈？",
      yes: "从 1 到 n，一共 n 圈。",
      no: "少转一圈就漏了第 n 个人拿的 n 个；输入 8 会得出 28。"
    },
    {
      at: "cout << s << endl;",
      right: "cout << s << endl;",
      wrong: "cout << n << endl;",
      ask: "最后输出什么？",
      yes: "输出苹果总数 s。",
      no: "输出 n 就是小朋友人数，输入 8 会输出 8。"
    }
  ],

  /* ---------------- J073 求小数的某一位 ---------------- */
  'J073': [
    {
      at: "int r = a % b;",
      right: "int r = a % b;",
      wrong: "int r = a / b;",
      ask: "竖式除法第一步留的是商还是余数？",
      yes: "留余数：a % b。",
      no: "留商的话 1 / 2 得 0，后面每一位都是 0。"
    },
    {
      at: "r = r * 10;",
      right: "r = r * 10;",
      wrong: "r = r + 10;",
      ask: "竖式里下一步是「余数后面添个 0」，怎么添？",
      yes: "乘 10 就是添个 0。",
      no: "写成加 10 就不是添 0 了，算出来的位不对。"
    },
    {
      at: "d = r / b;",
      right: "d = r / b;",
      wrong: "d = r % b;",
      ask: "这一位的数字是除出来的商还是余数？",
      yes: "商才是这一位（0～9）。",
      no: "写成余数，输出就不是小数位上的数字了。"
    },
    {
      at: "r = r % b;",
      right: "r = r % b;",
      wrong: "r = r / b;",
      ask: "算完一位以后，留给下一圈的是什么？",
      yes: "新的余数 r % b。",
      no: "写成商，下一圈的余数就错了，后面每位都不对。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "要算到第 n 位，循环转几圈？",
      yes: "n 圈，第 n 圈算出来的就是第 n 位。",
      no: "只转 n−1 圈；输入 1 2 1 会输出 0（正确 5）。"
    },
    {
      at: "cout << d << endl;",
      right: "cout << d << endl;",
      wrong: "cout << r << endl;",
      ask: "最后输出的是什么？",
      yes: "输出这一位数字 d。",
      no: "输出 r 是余数，不是那一位数字。"
    }
  ],

  /* ---------------- J074 计算星期几 ---------------- */
  'J074': [
    {
      at: "int r = 1;",
      right: "int r = 1;",
      wrong: "int r = 0;",
      ask: "「乘一次取一次余」，r 从几开始？",
      yes: "从 1 开始，乘 b 次才是 a 的 b 次方。",
      no: "从 0 开始，怎么乘都是 0，最后永远报 Sunday。"
    },
    {
      at: "for (int i = 1; i <= b; i++) r = r * a % 7;",
      right: "for (int i = 1; i <= b; i++) r = r * a % 7;",
      wrong: "for (int i = 1; i <= b; i++) r = r * a;",
      ask: "a 的 b 次方可能是天文数字，怎么办？",
      yes: "每乘一次马上对 7 取余，数就一直很小。",
      no: "不取余，3 的 2000 次方会把 int 撑爆，结果是乱的。"
    },
    {
      at: "for (int i = 1; i <= b; i++) r = r * a % 7;",
      right: "for (int i = 1; i <= b; i++) r = r * a % 7;",
      wrong: "for (int i = 1; i <= b; i++) r = r + a % 7;",
      ask: "这里是「乘方」还是「连加」？",
      yes: "乘方要乘（r * a）。",
      no: "写成加就是 b 个 a 相加，天数完全不对。"
    },
    {
      at: "for (int i = 1; i <= b; i++) r = r * a % 7;",
      right: "for (int i = 1; i <= b; i++) r = r * a % 7;",
      wrong: "for (int i = 1; i < b; i++) r = r * a % 7;",
      ask: "a 的 b 次方要乘几次 a？",
      yes: "b 次。",
      no: "只乘了 b−1 次，余数就不对了。"
    },
    {
      at: "else if (r == 2) cout << \"Tuesday\" << endl;",
      right: "else if (r == 2) cout << \"Tuesday\" << endl;",
      wrong: "else if (r == 2) cout << \"Monday\" << endl;",
      ask: "余数是 2 应该报哪一天？",
      yes: "余 1 是星期一，余 2 是星期二。",
      no: "写成 Monday 就错位了；样例 3 2000 余 2，应该输出 Tuesday。"
    },
    {
      at: "cin >> a >> b;",
      right: "cin >> a >> b;",
      wrong: "cin >> b >> a;",
      ask: "输入是先底数还是先次数？",
      yes: "先 a（底数），再 b（次数）。",
      no: "读反了变成 2000 的 3 次方，余数是 6，输出 Saturday。"
    }
  ],

  /* ---------------- J075 幂的末尾 ---------------- */
  'J075': [
    {
      at: "int ans = 1;",
      right: "int ans = 1;",
      wrong: "int ans = 0;",
      ask: "累乘器从几开始？",
      yes: "从 1 开始。",
      no: "从 0 开始怎么乘都是 0，末尾变成 000。"
    },
    {
      at: "ans = ans * a % 1000;",
      right: "ans = ans * a % 1000;",
      wrong: "ans = ans * a;",
      ask: "只看末三位，怎么防止数字爆掉？",
      yes: "每乘一次就对 1000 取余。",
      no: "不取余，a 的 10000 次方会把 int 撑爆，结果没意义。"
    },
    {
      at: "ans = ans * a % 1000;",
      right: "ans = ans * a % 1000;",
      wrong: "ans = ans + a;",
      ask: "这里是乘方还是连加？",
      yes: "乘方要乘。",
      no: "写成加就是 b 个 a 相加；2 3 会输出 006。"
    },
    {
      at: "for (int i = 1; i <= b; i++) {",
      right: "for (int i = 1; i <= b; i++) {",
      wrong: "for (int i = 1; i < b; i++) {",
      ask: "a 的 b 次方要乘几次？",
      yes: "b 次。",
      no: "少乘一次；2 3 会输出 004（正确 008）。"
    },
    {
      at: "if (ans < 10) cout << \"00\" << ans << endl;",
      right: "if (ans < 10) cout << \"00\" << ans << endl;",
      wrong: "if (ans < 10) cout << \"0\" << ans << endl;",
      ask: "答案只有一位时，前面要补几个 0？",
      yes: "题目要三位，所以补两个 0。",
      no: "只补一个就变成 08，不是 008。"
    }
  ],

  /* ---------------- J076 球弹跳高度的计算 ---------------- */
  'J076': [
    {
      at: "double s = 0;",
      right: "double s = 0;",
      wrong: "int s = 0;",
      ask: "总路程会有小数，用哪种盒子？",
      yes: "double。",
      no: "用 int 每次加都把小数截掉，答案会偏小很多。"
    },
    {
      at: "double d = h;",
      right: "double d = h;",
      wrong: "double d = h / 2;",
      ask: "第一趟是从多高落下？",
      yes: "从初始高度 h 落下。",
      no: "一开始就除以 2，第一次下落的高度就少了一半。"
    },
    {
      at: "d = d / 2;",
      right: "d = d / 2;",
      wrong: "d = d - 2;",
      ask: "每次落地后弹起多高？",
      yes: "弹回原来高度的一半，所以要除以 2。",
      no: "写成减 2，弹跳高度很快就变成负数。"
    },
    {
      at: "s = s + d;",
      right: "s = s + d;",
      wrong: "s = s + d / 2;",
      ask: "这一段下落的路程是多少？",
      yes: "整段 d 都要算进去。",
      no: "只算一半，总路程就少了一半。"
    },
    {
      at: "if (i < 10) s = s + d;",
      right: "if (i < 10) s = s + d;",
      wrong: "if (i <= 10) s = s + d;",
      ask: "第 10 次落地以后还要不要算弹起那一段？",
      yes: "题目只算到第 10 次落地，最后一次弹起不算进路程。",
      no: "写成 <= 10 就多算了一段，答案会偏大。"
    },
    {
      at: "for (int i = 1; i <= 10; i++) {",
      right: "for (int i = 1; i <= 10; i++) {",
      wrong: "for (int i = 1; i < 10; i++) {",
      ask: "题目问「第 10 次落地」，要落几次？",
      yes: "10 次。",
      no: "只落 9 次，路程和最后高度都不对。"
    }
  ]

});
