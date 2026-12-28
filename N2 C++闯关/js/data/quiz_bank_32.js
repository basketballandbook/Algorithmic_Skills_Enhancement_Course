/* ============================================================
   手写的「代码填空」练习 —— 第 32 批（J168–J172）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J168 画三角形 ---------------- */
  'J168': [
    {
      at: "char c = 'A';",
      right: "char c = 'A';",
      wrong: "char c = 'a';",
      ask: "题目要用大写字母还是小写？",
      yes: "大写 A 到 Z。",
      no: "从 'a' 开始就全是小写了。"
    },
    {
      at: "for (int j = 1; j <= i; j++) {",
      right: "for (int j = 1; j <= i; j++) {",
      wrong: "for (int j = 1; j <= n; j++) {",
      ask: "第 i 行要写几个字母？",
      yes: "第 i 行写 i 个。",
      no: "写成 n，每行都一样长，就不是三角形了。"
    },
    {
      at: "c++;",
      right: "c++;",
      wrong: "c += 2;",
      ask: "写完一个字母，笔尖往前挪几格？",
      yes: "挪一格（c++），A 后面是 B。",
      no: "挪两格就变成 A、C、E…"
    },
    {
      at: "if (c > 'Z') c = 'A';",
      right: "if (c > 'Z') c = 'A';",
      wrong: "if (c > 'Z') c = 'a';",
      ask: "用完 Z 以后从哪重新开始？",
      yes: "回到大写 A。",
      no: "写成 'a' 就变成小写了。"
    },
    {
      at: "cout << endl;",
      right: "cout << endl;",
      wrong: "cout << \" \" << endl;",
      ask: "题目要求行末有没有多余空格？",
      yes: "行末不加空格，直接换行。",
      no: "多打一个空格，判题就不对了。"
    }
  ],

  /* ---------------- J169 时间规划 ---------------- */
  'J169': [
    {
      at: "int diff = h2 * 60 + m2 - (h1 * 60 + m1);",
      right: "int diff = h2 * 60 + m2 - (h1 * 60 + m1);",
      wrong: "int diff = h2 * 60 + m2 - h1 * 60 + m1;",
      ask: "开始时刻整体要减掉，括号能不能省？",
      yes: "要括起来：减的是 (h1*60 + m1) 整体。",
      no: "省掉括号就变成减 h1*60 再加 m1，结果错。"
    },
    {
      at: "int diff = h2 * 60 + m2 - (h1 * 60 + m1);",
      right: "int diff = h2 * 60 + m2 - (h1 * 60 + m1);",
      wrong: "int diff = h1 * 60 + m1 - (h2 * 60 + m2);",
      ask: "谁减谁？",
      yes: "结束时刻减开始时刻。",
      no: "反了就是负数。"
    },
    {
      at: "int diff = h2 * 60 + m2 - (h1 * 60 + m1);",
      right: "int diff = h2 * 60 + m2 - (h1 * 60 + m1);",
      wrong: "int diff = (h2 - h1) * 60 + m2 + m1;",
      ask: "分钟部分也要相减吧？",
      yes: "分钟是 m2 − m1，不是 m2 + m1。",
      no: "写成加，9:05 到 9:06 会算出 71 分钟。"
    },
    {
      at: "cin >> h1 >> m1 >> h2 >> m2;",
      right: "cin >> h1 >> m1 >> h2 >> m2;",
      wrong: "cin >> h1 >> h2 >> m1 >> m2;",
      ask: "四行依次是「开始时 开始分 结束时 结束分」",
      yes: "按题目顺序读四个。",
      no: "顺序打乱，时刻就拼错了。"
    },
    {
      at: "cout << diff << endl;",
      right: "cout << diff << endl;",
      wrong: "cout << diff / 60 << endl;",
      ask: "题目要的是分钟数还是小时数？",
      yes: "分钟数（diff）。",
      no: "除以 60 就变成小时了，9:05 到 9:06 会输出 0。"
    }
  ],

  /* ---------------- J170 累计相加 ---------------- */
  'J170': [
    {
      at: "int sum = 0;",
      right: "int sum = 0;",
      wrong: "int sum;",
      ask: "唯一的和从几开始？",
      yes: "0，而且中途不清零。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "for (int j = 1; j <= i; j++) {",
      right: "for (int j = 1; j <= i; j++) {",
      wrong: "for (int j = 1; j <= n; j++) {",
      ask: "第 i 个括号是从 1 加到几？",
      yes: "加到 i，所以 j <= i。",
      no: "都加到 n，每个括号就都一样长了。"
    },
    {
      at: "sum += j;",
      right: "sum += j;",
      wrong: "sum += i;",
      ask: "括号里加的是当前的 j 还是 i？",
      yes: "1 + 2 + … + i，加的是 j。",
      no: "写成 i 就变成 i 个 i 相加了。"
    },
    {
      at: "sum += j;",
      right: "sum += j;",
      wrong: "sum = j;",
      ask: "是一路累加还是覆盖？",
      yes: "累加（sum += j）。",
      no: "用 = 覆盖，最后只剩最后一个数。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "一共 n 个括号，外层转几圈？",
      yes: "n 圈。",
      no: "少一圈，最后一个括号没加。"
    },
    {
      at: "cout << sum << endl;",
      right: "cout << sum << endl;",
      wrong: "cout << n << endl;",
      ask: "最后输出什么？",
      yes: "累计相加的和 sum。",
      no: "输出 n 就是输入的那个数。"
    }
  ],

  /* ---------------- J171 找素数 ---------------- */
  'J171': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt;",
      ask: "数素数的盒子从几开始？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "int ok = 1;",
      right: "int ok = 1;",
      wrong: "int ok = 0;",
      ask: "每换一个数，先当它是素数还是不是？",
      yes: "先当素数（1），找到因子再翻成 0。",
      no: "一开始就是 0，永远数不到素数。"
    },
    {
      at: "for (int d = 2; d * d <= i; d++) {",
      right: "for (int d = 2; d * d <= i; d++) {",
      wrong: "for (int d = 2; d <= i; d++) {",
      ask: "试除到什么时候就够了？",
      yes: "试到 d × d 超过 i 就够。",
      no: "试到 i 的话，i 自己也会把牌子翻倒，所有数都判成非素数。"
    },
    {
      at: "if (i % d == 0) {",
      right: "if (i % d == 0) {",
      wrong: "if (i % d != 0) {",
      ask: "什么时候说明它不是素数？",
      yes: "能被 d 除尽（i % d == 0）。",
      no: "写成不能除尽，正好反了。"
    },
    {
      at: "if (ok == 1) cnt++;",
      right: "if (ok == 1) cnt++;",
      wrong: "cnt++;",
      ask: "每个数都算一个素数吗？",
      yes: "牌子没倒才数。",
      no: "全都数，2 到 10 会输出 9（正确 4）。"
    }
  ],

  /* ---------------- J172 自幂数判断 ---------------- */
  'J172': [
    {
      at: "len++;",
      right: "len++;",
      wrong: "len += 2;",
      ask: "数位数时，每砍一位应该加几？",
      yes: "加 1（len++）。",
      no: "加 2 位数就翻倍了；153 会被判成 F。"
    },
    {
      at: "for (int k = 0; k < len; k++) p = p * d;",
      right: "for (int k = 0; k < len; k++) p = p * d;",
      wrong: "for (int k = 0; k < len - 1; k++) p = p * d;",
      ask: "每位数字要乘几次自己？",
      yes: "乘 len 次（len 位数）。",
      no: "少乘一次就是 len−1 次方，153 会算错。"
    },
    {
      at: "sum += p;",
      right: "sum += p;",
      wrong: "sum = p;",
      ask: "每一位的方幂怎么进总和？",
      yes: "累加（sum += p）。",
      no: "用 = 覆盖，最后只剩最后一位的方幂。"
    },
    {
      at: "y = x;",
      right: "y = x;",
      wrong: "y = sum;",
      ask: "拆位之前，y 要装回什么？",
      yes: "装回原来的数 x。",
      no: "装 sum（此时是 0）就一位都拆不出来。"
    },
    {
      at: "int d = y % 10, p = 1;",
      right: "int d = y % 10, p = 1;",
      wrong: "int d = y / 10, p = 1;",
      ask: "要取的是末位数字还是砍掉末位后的数？",
      yes: "末位数字：y % 10。",
      no: "取商就不是一位数字了。"
    }
  ]

});
