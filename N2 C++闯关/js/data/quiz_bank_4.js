/* ============================================================
   手写的「代码填空」练习 —— 第 4 批（J031–J036）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J031 计算三角形面积 ---------------- */
  'J031': [
    {
      at: "double x1, y1, x2, y2, x3, y3;",
      right: "double x1, y1, x2, y2, x3, y3;",
      wrong: "int x1, y1, x2, y2, x3, y3;",
      ask: "坐标可能带一位小数（题目特别提醒了），用哪种盒子装？",
      yes: "用 double，小数点后面的那一位才留得住。",
      no: "用 int 会把小数部分直接砍掉；比如顶点是 (1.5, 2.5)，存进去就变成 (1, 2)，面积就偏了。"
    },
    {
      at: "cin >> x1 >> y1 >> x2 >> y2 >> x3 >> y3;",
      right: "cin >> x1 >> y1 >> x2 >> y2 >> x3 >> y3;",
      wrong: "cin >> x1 >> x2 >> x3 >> y1 >> y2 >> y3;",
      ask: "输入是 x1 y1 x2 y2 x3 y3 这样一对一对给的，读的顺序怎么写？",
      yes: "按题目顺序：先 x1 y1，再 x2 y2，最后 x3 y3。",
      no: "按 x 一排、y 一排读，坐标就全错位了；样例会算出 0.00。"
    },
    {
      at: "double s = (x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1);",
      right: "double s = (x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1);",
      wrong: "double s = (x2 - x1) * (y3 - y1);",
      ask: "叉积是两个乘积相减，能只写一个吗？",
      yes: "要把两个交叉相乘的结果相减，才是两倍面积。",
      no: "只留第一项，就不是叉积了，样例会输出 12.00（正确是 6.00）。"
    },
    {
      at: "printf(\"%.2f\\n\", fabs(s) / 2);",
      right: "printf(\"%.2f\\n\", fabs(s) / 2);",
      wrong: "printf(\"%.2f\\n\", fabs(s));",
      ask: "叉积算出来的是面积还是两倍面积？",
      yes: "叉积是平行四边形的面积，要除以 2 才是三角形。",
      no: "不除以 2 会把面积算大一倍，样例输出 12.00。"
    },
    {
      at: "printf(\"%.2f\\n\", fabs(s) / 2);",
      right: "printf(\"%.2f\\n\", fabs(s) / 2);",
      wrong: "printf(\"%.1f\\n\", fabs(s) / 2);",
      ask: "题目要保留几位小数？",
      yes: "题目说精确到小数点后两位，所以是 %.2f。",
      no: "%.1f 只留一位，输出 6.0，不是 6.00。"
    }
  ],

  /* ---------------- J032 等差数列末项计算 ---------------- */
  'J032': [
    {
      at: "int d = a2 - a1;",
      right: "int d = a2 - a1;",
      wrong: "int d = a1 - a2;",
      ask: "公差是「后一项减前一项」，还是反过来？",
      yes: "后项减前项：d = a2 - a1。",
      no: "减反了符号就反了，每走一步都是往回退；样例会输出 -296。"
    },
    {
      at: "cout << a1 + (n - 1) * d << endl;",
      right: "cout << a1 + (n - 1) * d << endl;",
      wrong: "cout << a1 + n * d << endl;",
      ask: "从第 1 项走到第 n 项，要走几步？",
      yes: "第 1 项已经在那里了，再走 n−1 步就到第 n 项。",
      no: "走 n 步就多走了一步，输入 1 4 100 会输出 301（正确是 298）。"
    },
    {
      at: "cout << a1 + (n - 1) * d << endl;",
      right: "cout << a1 + (n - 1) * d << endl;",
      wrong: "cout << (a1 + n - 1) * d << endl;",
      ask: "第 n 项 = 第一项 + (走的步数 × 每步多少)，括号该括在哪？",
      yes: "(n - 1) 先算出来，再乘 d，最后才加 a1。",
      no: "括号括成 (a1 + n - 1) * d 就全乘起来了，输出 300。"
    },
    {
      at: "cin >> a1 >> a2 >> n;",
      right: "cin >> a1 >> a2 >> n;",
      wrong: "cin >> n >> a1 >> a2;",
      ask: "题目给的顺序是什么？",
      yes: "先 a1，再 a2，最后才是 n。",
      no: "顺序换了，n 变成 1，答案变成 4。"
    }
  ],

  /* ---------------- J033 A*B 问题 ---------------- */
  'J033': [
    {
      at: "long long A, B;",
      right: "long long A, B;",
      wrong: "int A, B;",
      ask: "两个数各到 5 万，乘起来最大 25 亿，用哪种盒子？",
      yes: "long long 装得下（int 最多到 21 亿左右）。",
      no: "int 会溢出：50000 × 50000 会输出 −1794967296，看着像负数。"
    },
    {
      at: "cout << A * B << endl;",
      right: "cout << A * B << endl;",
      wrong: "cout << A + B << endl;",
      ask: "题目要的是两个数的什么？",
      yes: "A × B，乘起来。",
      no: "写成加号算的是和：3 和 4 会输出 7，不是 12。"
    },
    {
      at: "cout << A * B << endl;",
      right: "cout << A * B << endl;",
      wrong: "cout << A / B << endl;",
      ask: "乘还是除？",
      yes: "题目是 A 乘 B。",
      no: "除出来是 0（整数除法），完全不对。"
    },
    {
      at: "cin >> A >> B;",
      right: "cin >> A >> B;",
      wrong: "cin >> A >> A;",
      ask: "两个数要分别装进哪两个盒子？",
      yes: "A 和 B 各装一个。",
      no: "两次都读进 A，B 一直没赋值，乘出来是乱数。"
    }
  ],

  /* ---------------- J034 计算 2 的幂 ---------------- */
  'J034': [
    {
      at: "long long ans = 1;",
      right: "long long ans = 1;",
      wrong: "long long ans = 0;",
      ask: "要连乘 2，答案盒子该从几开始？",
      yes: "乘法从 1 开始：乘几次 2 就是 2 的几次方。",
      no: "从 0 开始，怎么乘都是 0。"
    },
    {
      at: "for (int i = 0; i < n; i++) ans *= 2;",
      right: "for (int i = 0; i < n; i++) ans *= 2;",
      wrong: "for (int i = 0; i < n; i++) ans += 2;",
      ask: "每一圈是「翻一倍」还是「加 2」？",
      yes: "2 的 n 次方是每一圈乘 2。",
      no: "每圈加 2 得到的是 2n；输入 3 会输出 6，不是 8。"
    },
    {
      at: "for (int i = 0; i < n; i++) ans *= 2;",
      right: "for (int i = 0; i < n; i++) ans *= 2;",
      wrong: "for (int i = 0; i <= n; i++) ans *= 2;",
      ask: "要乘几次 2？",
      yes: "乘 n 次，循环从 0 跑到 n−1，正好 n 圈。",
      no: "跑 n+1 圈就多乘了一次，输入 3 会输出 16。"
    },
    {
      at: "for (int i = 0; i < n; i++) ans *= 2;",
      right: "for (int i = 0; i < n; i++) ans *= 2;",
      wrong: "for (int i = 0; i < n; i += 2) ans *= 2;",
      ask: "每圈往前走几格？",
      yes: "i++ 每圈走一格，正好乘 n 次。",
      no: "i += 2 每圈跳两格，只乘了大约一半的次数；输入 3 会输出 4。"
    },
    {
      at: "for (int i = 0; i < n; i++) ans *= 2;",
      right: "for (int i = 0; i < n; i++) ans *= 2;",
      wrong: "for (int i = 0; i < n; i++) ans = 2;",
      ask: "每一圈要在原来的结果上做什么？",
      yes: "在原来的结果上乘 2（ans *= 2），才会越乘越大。",
      no: "每圈都重新赋值成 2，最后只剩 2。"
    }
  ],

  /* ---------------- J035 判断数正负 ---------------- */
  'J035': [
    {
      at: "if (n > 0) cout << \"positive\" << endl;",
      right: "if (n > 0) cout << \"positive\" << endl;",
      wrong: "if (n > 0) cout << \"Positive\" << endl;",
      ask: "题目要求输出什么单词？",
      yes: "全是小写：positive。",
      no: "大小写也算错：输出 Positive 和样例对不上。"
    },
    {
      at: "if (n > 0) cout << \"positive\" << endl;",
      right: "if (n > 0) cout << \"positive\" << endl;",
      wrong: "if (n > 0) cout << \"positve\" << endl;",
      ask: "这个单词怎么拼？",
      yes: "positive：p-o-s-i-t-i-v-e。",
      no: "少了一个 i，屏幕上就是 positve，判题会算错。"
    },
    {
      at: "if (n > 0) cout << \"positive\" << endl;",
      right: "if (n > 0) cout << \"positive\" << endl;",
      wrong: "if (n >= 0) cout << \"positive\" << endl;",
      ask: "0 该输出哪个词？",
      yes: "0 既不是正数也不是负数，要输出 zero。",
      no: "写成 >= 0，输入 0 时会先输出 positive，再输出 zero，多了一行。"
    },
    {
      at: "if (n < 0) cout << \"negative\" << endl;",
      right: "if (n < 0) cout << \"negative\" << endl;",
      wrong: "if (n > 0) cout << \"negative\" << endl;",
      ask: "什么时候该说 negative？",
      yes: "比 0 小的时候（n < 0）。",
      no: "条件写成 n > 0，输入 95 会输出 negative。"
    },
    {
      at: "if (n == 0) cout << \"zero\" << endl;",
      right: "if (n == 0) cout << \"zero\" << endl;",
      wrong: "if (n = 0) cout << \"zero\" << endl;",
      ask: "判断「等于 0」该用哪个符号？",
      yes: "两个等号才是比较：n == 0。",
      no: "一个等号是赋值，条件永远是假，输入 0 也不会输出 zero。"
    }
  ],

  /* ---------------- J036 输出绝对值 ---------------- */
  'J036': [
    {
      at: "if (n < 0) n = -n;",
      right: "if (n < 0) n = -n;",
      wrong: "if (n > 0) n = -n;",
      ask: "什么时候才需要把符号翻过来？",
      yes: "只有负数才翻（n < 0）。",
      no: "条件写反：负数不翻、正数反而被翻成负数，−3.14 还是输出 −3.14。"
    },
    {
      at: "if (n < 0) n = -n;",
      right: "if (n < 0) n = -n;",
      wrong: "if (n < 0) n = -1;",
      ask: "「翻个面」是把 n 变成什么？",
      yes: "变成它的相反数 −n，大小不变、只换符号。",
      no: "赋成 −1 就把原来的数丢了，输出 −1.00。"
    },
    {
      at: "double n;",
      right: "double n;",
      wrong: "int n;",
      ask: "输入是 −3.14 这样的小数，用哪种盒子？",
      yes: "double 才留得住小数部分。",
      no: "int 只留 −3，翻过来是 3，最后输出 3.00，不是 3.14。"
    },
    {
      at: "cout << fixed << setprecision(2) << n << endl;",
      right: "cout << fixed << setprecision(2) << n << endl;",
      wrong: "cout << setprecision(2) << n << endl;",
      ask: "要「保留两位小数」，只写 setprecision(2) 行不行？",
      yes: "fixed + setprecision(2) 才是小数点后 2 位。",
      no: "没有 fixed，2 是有效数字位数，3.14 会被输出成 3.1。"
    },
    {
      at: "cout << fixed << setprecision(2) << n << endl;",
      right: "cout << fixed << setprecision(2) << n << endl;",
      wrong: "cout << fixed << setprecision(4) << n << endl;",
      ask: "题目要保留几位小数？",
      yes: "两位。",
      no: "写 4 会输出 3.1400，多了两位。"
    }
  ]

});
