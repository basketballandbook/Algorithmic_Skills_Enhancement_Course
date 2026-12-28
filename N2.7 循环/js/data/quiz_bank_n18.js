/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 18 批（N086–N090）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N086 凑出总和 ---------------- */
  'N086': [
    {
      at: "int base = s / n;",
      right: "int base = s / n;",
      wrong: "int base = n / s;",
      ask: "每个位置的基数 = 总和 ÷ 长度",
      yes: "s / n。",
      no: "反着除得到 0，数列加起来就不等于 s 了。"
    },
    {
      at: "int base = s / n;",
      right: "int base = s / n;",
      wrong: "int base = s % n;",
      ask: "基数是整除还是取余？",
      yes: "整除（s / n）。",
      no: "取余是零头的个数，不是基数。"
    },
    {
      at: "int rem = s % n;",
      right: "int rem = s % n;",
      wrong: "int rem = s / n;",
      ask: "零头（前几个位置各多 1）怎么算？",
      yes: "s % n。",
      no: "写成整除就不是零头了。"
    },
    {
      at: "if (i <= rem) v++;",
      right: "if (i <= rem) v++;",
      wrong: "if (i < rem) v++;",
      ask: "前 rem 个位置各多 1，第 rem 个算不算？",
      yes: "算，i <= rem。",
      no: "写成 < rem 会少加 1，总和就少了 1。"
    },
    {
      at: "if (i > 1) cout << ' ';",
      right: "if (i > 1) cout << ' ';",
      wrong: "cout << ' ';",
      ask: "第一个数前面要不要空格？",
      yes: "不要，从第二个起才补。",
      no: "每格都补，行首多一个空格。"
    }
  ],

  /* ---------------- N087 数一数有几对 ---------------- */
  'N087': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt = 1;",
      ask: "配对数从几起？",
      yes: "0。",
      no: "从 1 起就多一对（样例会输出 4）。"
    },
    {
      at: "int s = a + b;",
      right: "int s = a + b;",
      wrong: "int s = a * b;",
      ask: "题目看的是「两个数的和」",
      yes: "a + b。",
      no: "写成乘，判断的就不是和了。"
    },
    {
      at: "if (s % k == 0) cnt++;",
      right: "if (s % k == 0) cnt++;",
      wrong: "if (s % k == 1) cnt++;",
      ask: "「能被 k 整除」余数该是几？",
      yes: "0。",
      no: "写成 1，样例会数错。"
    },
    {
      at: "if (s % k == 0) cnt++;",
      right: "if (s % k == 0) cnt++;",
      wrong: "if (s % k == 0) cnt += 2;",
      ask: "配成一对加几？",
      yes: "加 1。",
      no: "加 2，样例会输出 6。"
    },
    {
      at: "for (int b = 1; b <= Y; b++) {",
      right: "for (int b = 1; b <= Y; b++) {",
      wrong: "for (int b = 1; b <= X; b++) {",
      ask: "右盘的上限是 Y，不是 X",
      yes: "b <= Y。",
      no: "写成 X，X 和 Y 不一样大时就错了。"
    }
  ],

  /* ---------------- N088 最高分减最低分 ---------------- */
  'N088': [
    {
      at: "int mx = a[0], mn = a[0];",
      right: "int mx = a[0], mn = a[0];",
      wrong: "int mx = a[0], mn = 0;",
      ask: "最低分也从第一个成绩起",
      yes: "mn = a[0]。",
      no: "从 0 起，最低分永远是 0（样例会输出 85）。"
    },
    {
      at: "int mx = a[0], mn = a[0];",
      right: "int mx = a[0], mn = a[0];",
      wrong: "int mx = 0, mn = a[0];",
      ask: "最高分也从第一个成绩起",
      yes: "mx = a[0]。",
      no: "从 0 起也能取到最大，但万一成绩全是 0 就不对了。"
    },
    {
      at: "if (a[i] > mx) mx = a[i];",
      right: "if (a[i] > mx) mx = a[i];",
      wrong: "if (a[i] < mx) mx = a[i];",
      ask: "找最高分，什么时候换？",
      yes: "更高才换（>）。",
      no: "条件写反，mx 变成最小值。"
    },
    {
      at: "if (a[i] < mn) mn = a[i];",
      right: "if (a[i] < mn) mn = a[i];",
      wrong: "if (a[i] > mn) mn = a[i];",
      ask: "找最低分，什么时候换？",
      yes: "更低才换（<）。",
      no: "条件写反，mn 变成最大值。"
    },
    {
      at: "cout << mx - mn << endl;",
      right: "cout << mx - mn << endl;",
      wrong: "cout << mx + mn << endl;",
      ask: "题目要「最高分比最低分多多少」",
      yes: "mx − mn。",
      no: "写成加，样例会输出 142。"
    }
  ],

  /* ---------------- N089 传送密码 ---------------- */
  'N089': [
    {
      at: "int maxX = x1;",
      right: "int maxX = x1;",
      wrong: "int maxX = 0;",
      ask: "要算到三个位置里最远的那个",
      yes: "先假定 x1，再和 x2、x3 比。",
      no: "写 0 循环一次都不跑，密码变成 000。"
    },
    {
      at: "rem *= 10;",
      right: "rem *= 10;",
      wrong: "rem += 10;",
      ask: "算下一位：余数后面补个 0",
      yes: "rem * 10。",
      no: "写成加 10 就不是竖式除法了。"
    },
    {
      at: "d[i] = rem / b;",
      right: "d[i] = rem / b;",
      wrong: "d[i] = rem % b;",
      ask: "这一位小数是除出来的商",
      yes: "rem / b。",
      no: "取余是新的余数，不是这一位数字。"
    },
    {
      at: "rem %= b;",
      right: "rem %= b;",
      wrong: "rem = b;",
      ask: "新余数怎么算？",
      yes: "rem % b。",
      no: "直接赋 b 就丢了原来的余数。"
    },
    {
      at: "cout << d[x1] << d[x2] << d[x3] << endl;",
      right: "cout << d[x1] << d[x2] << d[x3] << endl;",
      wrong: "cout << d[x1] << ' ' << d[x2] << ' ' << d[x3] << endl;",
      ask: "密码是连着写的，中间要不要空格？",
      yes: "不要空格。",
      no: "加了空格就和样例格式不符。"
    }
  ],

  /* ---------------- N090 蛇形读方阵 ---------------- */
  'N090': [
    {
      at: "int idx = i * n + j;",
      right: "int idx = i * n + j;",
      wrong: "int idx = i * n - j;",
      ask: "第 i 行第 j 列的门牌号怎么算？",
      yes: "i × n + j。",
      no: "写成减号会取到别的行/越界。"
    },
    {
      at: "if (i % 2 == 1) idx = i * n + n - 1 - j;",
      right: "if (i % 2 == 1) idx = i * n + n - 1 - j;",
      wrong: "if (i % 2 == 1) idx = i * n + n - j;",
      ask: "偶数行要倒着读，最后一列的下标是 n−1",
      yes: "i × n + n − 1 − j。",
      no: "少减 1 会取到下一行的第一个数。"
    },
    {
      at: "if (i % 2 == 1) idx = i * n + n - 1 - j;",
      right: "if (i % 2 == 1) idx = i * n + n - 1 - j;",
      wrong: "if (i % 2 == 0) idx = i * n + n - 1 - j;",
      ask: "哪几行要倒着读？",
      yes: "第 2、4… 行（i 是奇数，因为从 0 数）。",
      no: "条件写反，第 1 行反而被倒着读。"
    },
    {
      at: "if (j > 0) cout << ' ';",
      right: "if (j > 0) cout << ' ';",
      wrong: "cout << ' ';",
      ask: "每行第一个数前面要不要空格？",
      yes: "不要。",
      no: "每格都补，行首多一个空格。"
    },
    {
      at: "cout << endl;",
      right: "cout << endl;",
      wrong: "cout << ' ';",
      ask: "一行读完要做什么？",
      yes: "换行。",
      no: "换成空格，全挤在一行。"
    }
  ]

});
