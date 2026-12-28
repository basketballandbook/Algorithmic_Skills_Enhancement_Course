/* ============================================================
   手写的「代码填空」练习 —— 第 11 批（J062–J066）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J062 乘方计算 ---------------- */
  'J062': [
    {
      at: "long long s = 1;",
      right: "long long s = 1;",
      wrong: "long long s = 0;",
      ask: "累乘器一开始放几？",
      yes: "乘法要从 1 开始，乘几次就是几次方。",
      no: "从 0 开始，怎么乘都是 0。"
    },
    {
      at: "for (int i = 1; i <= n; i++) s *= a;",
      right: "for (int i = 1; i <= n; i++) s *= a;",
      wrong: "for (int i = 1; i < n; i++) s *= a;",
      ask: "求 a 的 n 次方，要乘几次 a？",
      yes: "乘 n 次。",
      no: "只乘了 n−1 次；输入 2 3 会输出 4（正确是 8）。"
    },
    {
      at: "for (int i = 1; i <= n; i++) s *= a;",
      right: "for (int i = 1; i <= n; i++) s *= a;",
      wrong: "for (int i = 1; i <= n; i++) s += a;",
      ask: "乘方是「累乘」还是「累加」？",
      yes: "每一圈乘一个 a（s *= a）。",
      no: "改成加就是 n 个 a 相加；输入 2 3 会输出 6。"
    },
    {
      at: "cin >> a >> n;",
      right: "cin >> a >> n;",
      wrong: "cin >> n >> a;",
      ask: "题目先给底数还是先给次数？",
      yes: "先 a（底数），再 n（次数）。",
      no: "读反了，2 3 会变成 a=3、n=2，输出 9。"
    },
    {
      at: "cout << s << endl;",
      right: "cout << s << endl;",
      wrong: "cout << a << endl;",
      ask: "最后输出哪个盒子？",
      yes: "输出累乘器 s。",
      no: "输出 a 就是底数本身，输入 2 3 会输出 2。"
    }
  ],

  /* ---------------- J063 人口增长问题 ---------------- */
  'J063': [
    {
      at: "double x;",
      right: "double x;",
      wrong: "int x;",
      ask: "每年乘 1.001 以后人口会变成小数，用哪种盒子？",
      yes: "double 才留得住小数部分。",
      no: "用 int 每年都会把小数截掉，13 乘 1.001 还是 13，十年后还是 13。"
    },
    {
      at: "for (int i = 1; i <= n; i++) x = x * 1.001;",
      right: "for (int i = 1; i <= n; i++) x = x * 1.001;",
      wrong: "for (int i = 1; i <= n; i++) x = x + 0.001;",
      ask: "每年增长 0.1%，是「乘」还是「加」？",
      yes: "增长 0.1% 就是乘 1.001。",
      no: "每年只加 0.001 亿，十年才多 0.01，和答案差很远。"
    },
    {
      at: "for (int i = 1; i <= n; i++) x = x * 1.001;",
      right: "for (int i = 1; i <= n; i++) x = x * 1.001;",
      wrong: "for (int i = 1; i <= n; i++) x = x * 1.01;",
      ask: "0.1% 化成小数是多少？",
      yes: "0.1% = 0.001，所以乘 1.001。",
      no: "1.01 是涨 1%，大了十倍。"
    },
    {
      at: "for (int i = 1; i <= n; i++) x = x * 1.001;",
      right: "for (int i = 1; i <= n; i++) x = x * 1.001;",
      wrong: "for (int i = 1; i <= n; i++) x * 1.001;",
      ask: "每一年算完，结果要不要存回 x？",
      yes: "要写 x = x * 1.001，下一年才是在新数上乘。",
      no: "只写 x * 1.001 算完就丢了，每年都在同一个 x 上乘，等于什么都没涨。"
    },
    {
      at: "for (int i = 1; i <= n; i++) x = x * 1.001;",
      right: "for (int i = 1; i <= n; i++) x = x * 1.001;",
      wrong: "for (int i = 1; i < n; i++) x = x * 1.001;",
      ask: "n 年要乘几次？",
      yes: "n 年乘 n 次。",
      no: "少乘一年，输入 13 10 会算出 13.1 多一点，正确是 13.1306。"
    },
    {
      at: "cout << fixed << setprecision(4) << x << endl;",
      right: "cout << fixed << setprecision(4) << x << endl;",
      wrong: "cout << setprecision(4) << x << endl;",
      ask: "要保留 4 位小数，只写 setprecision(4) 行不行？",
      yes: "要 fixed + setprecision(4)。",
      no: "没有 fixed，4 是有效数字位数，会输出 13.13。"
    }
  ],

  /* ---------------- J064 斐波那契数列 ---------------- */
  'J064': [
    {
      at: "int f1 = 1, f2 = 1, f = 1;",
      right: "int f1 = 1, f2 = 1, f = 1;",
      wrong: "int f1 = 0, f2 = 1, f = 1;",
      ask: "斐波那契的前两项是几？",
      yes: "第 1 项和第 2 项都是 1。",
      no: "把第一项写成 0，后面全跟着错；问第 5 项会输出 3。"
    },
    {
      at: "int f1 = 1, f2 = 1, f = 1;",
      right: "int f1 = 1, f2 = 1, f = 1;",
      wrong: "int f1 = 1, f2 = 2, f = 1;",
      ask: "第二项是几？",
      yes: "第二项也是 1。",
      no: "写成 2 就变成另一串数（1, 2, 3, 5, 8），第 5 项会输出 8。"
    },
    {
      at: "f = f1 + f2;",
      right: "f = f1 + f2;",
      wrong: "f = f1 * f2;",
      ask: "新的一项怎么来？",
      yes: "前面两项相加。",
      no: "相乘就不是斐波那契了。"
    },
    {
      at: "f2 = f;",
      right: "f2 = f;",
      wrong: "f2 = f1;",
      ask: "算出新的一项以后，后一项该换成谁？",
      yes: "换成刚算出来的 f。",
      no: "写回 f1 等于新项没进去，数就卡住不涨了。"
    },
    {
      at: "for (int i = 3; i <= a; i++) {",
      right: "for (int i = 3; i <= a; i++) {",
      wrong: "for (int i = 3; i < a; i++) {",
      ask: "要推到第 a 项，循环条件怎么写？",
      yes: "推到 a 为止，所以是 i <= a。",
      no: "写成 i < a 只推到第 a−1 项；问第 5 项会输出 3。"
    },
    {
      at: "cout << f << endl;",
      right: "cout << f << endl;",
      wrong: "cout << a << endl;",
      ask: "这一行输出什么？",
      yes: "输出算出来的第 a 项 f。",
      no: "输出 a 就是输入的项号，不是那一项的值。"
    }
  ],

  /* ---------------- J065 鸡尾酒疗法 ---------------- */
  'J065': [
    {
      at: "double base = b * 1.0 / a;",
      right: "double base = b * 1.0 / a;",
      wrong: "double base = b / a;",
      ask: "有效率的基数是小数，怎么算？",
      yes: "先乘 1.0 变成小数再除。",
      no: "两个整数相除只留整数：99 / 125 得 0，后面全判错。"
    },
    {
      at: "double r = d * 1.0 / c;",
      right: "double r = d * 1.0 / c;",
      wrong: "double r = d / c;",
      ask: "每一组的有效率怎么算？",
      yes: "先乘 1.0 再除，才留得住小数。",
      no: "直接整除，89 / 112 得 0，和基准比就乱套了。"
    },
    {
      at: "for (int i = 2; i <= n; i++) {",
      right: "for (int i = 2; i <= n; i++) {",
      wrong: "for (int i = 1; i <= n; i++) {",
      ask: "第一组数据是什么？要不要输出？",
      yes: "第一组是鸡尾酒疗法本身（基准），只判第 2 组起。",
      no: "从第 1 组开始判，会多输出一行（第一组跟自己比是 same）。"
    },
    {
      at: "if (r - base > 0.05) cout << \"better\" << endl;",
      right: "if (r - base > 0.05) cout << \"better\" << endl;",
      wrong: "if (r - base > 0.5) cout << \"better\" << endl;",
      ask: "「高出 5%」是 0.05 还是 0.5？",
      yes: "5% = 0.05。",
      no: "写成 0.5 就是高出 50% 才算好，样例里 better 的那组会变成 same。"
    },
    {
      at: "else if (base - r > 0.05) cout << \"worse\" << endl;",
      right: "else if (base - r > 0.05) cout << \"worse\" << endl;",
      wrong: "else if (r - base > 0.05) cout << \"worse\" << endl;",
      ask: "「比基准差」该怎么比？",
      yes: "基准减去它大于 0.05，说明它更低。",
      no: "写成 r - base 就和上一条一样了，差的永远判不出来。"
    },
    {
      at: "if (r - base > 0.05) cout << \"better\" << endl;",
      right: "if (r - base > 0.05) cout << \"better\" << endl;",
      wrong: "if (r - base > 0.05) cout << \"Better\" << endl;",
      ask: "题目要输出什么？",
      yes: "全是小写：better / worse / same。",
      no: "首字母大写，判题算错。"
    }
  ],

  /* ---------------- J066 救援 ---------------- */
  'J066': [
    {
      at: "double total = 0;",
      right: "double total = 0;",
      wrong: "int total = 0;",
      ask: "总时间里会有 0.5 分钟这样的数，用哪种盒子？",
      yes: "double 才留得住小数。",
      no: "用 int 每次加都把小数截掉，最后时间会偏小。"
    },
    {
      at: "double d = sqrt(x * x + y * y);",
      right: "double d = sqrt(x * x + y * y);",
      wrong: "double d = sqrt(x + y);",
      ask: "屋顶离大本营多远，用勾股定理怎么算？",
      yes: "两条直角边先各自平方再相加，最后开方。",
      no: "没平方，30 40 会算出 sqrt(70)，距离就不对了。"
    },
    {
      at: "total = total + d / 50 * 2 + p * 1 + p * 0.5;",
      right: "total = total + d / 50 * 2 + p * 1 + p * 0.5;",
      wrong: "total = total + d / 50 + p * 1 + p * 0.5;",
      ask: "船是「去一趟就回来」，路程算几趟？",
      yes: "去和回两趟，所以乘 2。",
      no: "只算去程，少了一半路程时间；样例会算出 6 而不是 7。"
    },
    {
      at: "total = total + d / 50 * 2 + p * 1 + p * 0.5;",
      right: "total = total + d / 50 * 2 + p * 1 + p * 0.5;",
      wrong: "total = total + d / 50 * 2 + p * 1;",
      ask: "人上船、下船各要多久？",
      yes: "上船每人 1 分钟，下船每人 0.5 分钟，两笔都要算。",
      no: "漏了下船的 0.5 分钟，样例会少 1.5 分钟。"
    },
    {
      at: "total = total + d / 50 * 2 + p * 1 + p * 0.5;",
      right: "total = total + d / 50 * 2 + p * 1 + p * 0.5;",
      wrong: "total = total + d / 5 * 2 + p * 1 + p * 0.5;",
      ask: "船速是多少？",
      yes: "50 米/分钟。",
      no: "除以 5 就是快十倍，时间算少了。"
    },
    {
      at: "int ans = ceil(total);",
      right: "int ans = ceil(total);",
      wrong: "int ans = total;",
      ask: "题目要「精确到分钟（向上取整）」",
      yes: "用 ceil 往上抬成整分钟。",
      no: "直接转 int 是往下截断，6.5 分钟会变成 6 分钟。"
    }
  ]

});
