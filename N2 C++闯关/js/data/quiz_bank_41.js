/* ============================================================
   手写的「代码填空」练习 —— 第 41 批（J213–J217）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J213 小杨买书 ---------------- */
  'J213': [
    {
      at: "int num = m / 13;",
      right: "int num = m / 13;",
      wrong: "int num = m % 13;",
      ask: "能买几本，用除还是取余？",
      yes: "一本书 13 元，整除得本数。",
      no: "取余得到的是剩下的钱，不是本数。"
    },
    {
      at: "int num = m / 13;",
      right: "int num = m / 13;",
      wrong: "int num = m / 10;",
      ask: "一本书多少钱？",
      yes: "13 元，除的是 13。",
      no: "除 10 就不是这本书的价了。"
    },
    {
      at: "int rest = m % 13;",
      right: "int rest = m % 13;",
      wrong: "int rest = m / 13;",
      ask: "剩下多少钱，用除还是取余？",
      yes: "取余（m % 13）。",
      no: "整除得到的是本数。"
    },
    {
      at: "cout << num << endl;",
      right: "cout << num << endl;",
      wrong: "cout << rest << endl;",
      ask: "第一行报本数还是剩下的钱？",
      yes: "第一行报本数 num。",
      no: "顺序反了。"
    },
    {
      at: "int num = m / 13;",
      right: "int num = m / 13;",
      wrong: "int num = m * 13;",
      ask: "钱和单价是乘还是除？",
      yes: "除（能分出几份）。",
      no: "写成乘，本数就大得离谱了。"
    }
  ],

  /* ---------------- J214 找因数 ---------------- */
  'J214': [
    {
      at: "for (int i = 1; i <= a; i++) {",
      right: "for (int i = 1; i <= a; i++) {",
      wrong: "for (int i = 1; i < a; i++) {",
      ask: "a 自己也是 a 的因数吧？",
      yes: "是，所以试到 a 为止（i <= a）。",
      no: "写成 < a 会漏掉 a 本身；输入 1 会一行都不输出。"
    },
    {
      at: "if (a % i == 0) cout << i << endl;",
      right: "if (a % i == 0) cout << i << endl;",
      wrong: "if (a % i != 0) cout << i << endl;",
      ask: "什么时候 i 是因数？",
      yes: "a 能被 i 除尽（a % i == 0）。",
      no: "条件写反，输出的是非因数。"
    },
    {
      at: "if (a % i == 0) cout << i << endl;",
      right: "if (a % i == 0) cout << i << endl;",
      wrong: "if (a / i == 0) cout << i << endl;",
      ask: "判断因数看商还是看余数？",
      yes: "看余数是不是 0。",
      no: "看商等于 0 是另一回事，只有 i > a 才成立。"
    },
    {
      at: "if (a % i == 0) cout << i << endl;",
      right: "if (a % i == 0) cout << i << endl;",
      wrong: "if (a % i == 0) cout << a << endl;",
      ask: "要输出的是因数 i",
      yes: "输出 i。",
      no: "每次都输出 a，就重复了。"
    },
    {
      at: "for (int i = 1; i <= a; i++) {",
      right: "for (int i = 1; i <= a; i++) {",
      wrong: "for (int i = 1; i <= a / 2; i++) {",
      ask: "试到 a/2 会不会漏东西？",
      yes: "会漏掉 a 本身（除非 a = 1）。",
      no: "所以还是老老实实试到 a。"
    }
  ],

  /* ---------------- J215 疯狂大减价 ---------------- */
  'J215': [
    {
      at: "if (n >= 200) n -= 50;",
      right: "if (n >= 200) n -= 50;",
      wrong: "if (n >= 200) n -= 20;",
      ask: "满 200 的券能减多少？",
      yes: "减 50。",
      no: "写成 20 就少减了。"
    },
    {
      at: "if (n >= 200) n -= 50;",
      right: "if (n >= 200) n -= 50;",
      wrong: "if (n > 200) n -= 50;",
      ask: "正好 200 元能用这张券吗？",
      yes: "「满 200」就包括 200。",
      no: "写成 > 200，正好 200 元就用不了券了。"
    },
    {
      at: "if (n >= 100) n -= 20;",
      right: "if (n >= 100) n -= 20;",
      wrong: "if (n >= 100) n -= 50;",
      ask: "满 100 的券减多少？",
      yes: "减 20。",
      no: "写成 50 就把两张券搞混了。"
    },
    {
      at: "if (n >= 200) n -= 50;",
      right: "if (n >= 200) n -= 50;",
      wrong: "if (n >= 100) n -= 20;",
      ask: "两张券先用哪张更划算？",
      yes: "先减 50 再减 20（顺序很重要）。",
      no: "先减 20 可能让金额跌破 200，用不了大额券；370 会算出 330。"
    },
    {
      at: "if (n >= 100) n -= 20;",
      right: "if (n >= 100) n -= 20;",
      wrong: "if (n >= 100) n += 20;",
      ask: "用券是减钱还是加钱？",
      yes: "减（n -= 20）。",
      no: "写成加，越买越贵。"
    }
  ],

  /* ---------------- J216 数字取模 ---------------- */
  'J216': [
    {
      at: "int qian = x / 1000;",
      right: "int qian = x / 1000;",
      wrong: "int qian = x % 1000;",
      ask: "千位怎么取？",
      yes: "除以 1000。",
      no: "% 1000 拿到的是后三位。"
    },
    {
      at: "int bai = x / 100 % 10;",
      right: "int bai = x / 100 % 10;",
      wrong: "int bai = x / 10 % 10;",
      ask: "百位怎么取？",
      yes: "除以 100 再取末位。",
      no: "除以 10 拿到的是十位。"
    },
    {
      at: "int shi = x / 10 % 10;",
      right: "int shi = x / 10 % 10;",
      wrong: "int shi = x / 100 % 10;",
      ask: "十位怎么取？",
      yes: "除以 10 再取末位。",
      no: "除以 100 拿到的是百位。"
    },
    {
      at: "int ge = x % 10;",
      right: "int ge = x % 10;",
      wrong: "int ge = x / 10;",
      ask: "个位怎么取？",
      yes: "直接 % 10。",
      no: "除以 10 是去掉个位。"
    },
    {
      at: "int ans = qian % k * 1000 + bai % k * 100 + shi % k * 10 + ge % k;",
      right: "int ans = qian % k * 1000 + bai % k * 100 + shi % k * 10 + ge % k;",
      wrong: "int ans = qian % k * 1 + bai % k * 1 + shi % k * 1 + ge % k;",
      ask: "取余以后要按原来的位权拼回去",
      yes: "千位乘 1000、百位乘 100、十位乘 10。",
      no: "都乘 1 就变成四个数相加了。"
    }
  ],

  /* ---------------- J217 闰年 ---------------- */
  'J217': [
    {
      at: "if (y % 4 != 0) cout << \"No\" << endl;",
      right: "if (y % 4 != 0) cout << \"No\" << endl;",
      wrong: "if (y % 4 == 0) cout << \"No\" << endl;",
      ask: "什么时候肯定不是真闰年？",
      yes: "不是 4 的倍数的时候（y % 4 != 0）。",
      no: "条件写反，2024 会输出 No。"
    },
    {
      at: "if (y % 4 != 0) cout << \"No\" << endl;",
      right: "if (y % 4 != 0) cout << \"No\" << endl;",
      wrong: "if (y % 3 != 0) cout << \"No\" << endl;",
      ask: "第一条规则看的是几的倍数？",
      yes: "4 的倍数。",
      no: "写成 3，2024 会被判成 No。"
    },
    {
      at: "else if (y % 100 != 0) cout << \"Yes\" << endl;",
      right: "else if (y % 100 != 0) cout << \"Yes\" << endl;",
      wrong: "else if (y % 100 == 0) cout << \"Yes\" << endl;",
      ask: "能除尽 4 以后，什么情况才是真闰年？",
      yes: "不是 100 的倍数（y % 100 != 0）。",
      no: "条件写反，2024 会往后掉到 No。"
    },
    {
      at: "else if (y % 400 != 0) cout << \"No\" << endl;",
      right: "else if (y % 400 != 0) cout << \"No\" << endl;",
      wrong: "else if (y % 400 == 0) cout << \"No\" << endl;",
      ask: "整百年份里，什么时候不是真闰年？",
      yes: "不是 400 的倍数（y % 400 != 0）。",
      no: "条件写反，1900 会被判成真闰年。"
    },
    {
      at: "else cout << \"Yes\" << endl;",
      right: "else cout << \"Yes\" << endl;",
      wrong: "else cout << \"YES\" << endl;",
      ask: "题目要输出什么词？",
      yes: "Yes（首字母大写）。",
      no: "全大写 YES 不对。"
    }
  ]

});
