/* ============================================================
   手写的「代码填空」练习 —— 第 16 批（J087–J091）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J087 与指定数字相同的数的个数 ---------------- */
  'J087': [
    {
      at: "int n, m, cnt = 0;",
      right: "int n, m, cnt = 0;",
      wrong: "int n, m, cnt;",
      ask: "数「有几个和 m 一样」的计数器，一开头怎么处理？",
      yes: "从 0 开始数。",
      no: "没清零，里面是随机数，数出来是乱的。"
    },
    {
      at: "for (int i = 0; i < n; i++) cin >> a[i];",
      right: "for (int i = 0; i < n; i++) cin >> a[i];",
      wrong: "for (int i = 0; i <= n; i++) cin >> a[i];",
      ask: "一共 n 个数，要读几格？",
      yes: "读 n 格：0 到 n−1。",
      no: "多读一格就越界了，那个格子里的数不确定，后面还会被算进去。"
    },
    {
      at: "for (int i = 0; i < n; i++) if (a[i] == m) cnt++;",
      right: "for (int i = 0; i < n; i++) if (a[i] == m) cnt++;",
      wrong: "for (int i = 0; i < n; i++) if (a[i] == i) cnt++;",
      ask: "每个数和谁比？",
      yes: "和要找的那个数 m 比。",
      no: "跟下标 i 比就不是题目的意思了，样例会输出 0。"
    },
    {
      at: "for (int i = 0; i < n; i++) if (a[i] == m) cnt++;",
      right: "for (int i = 0; i < n; i++) if (a[i] == m) cnt++;",
      wrong: "for (int i = 0; i < n; i++) cnt++;",
      ask: "是每个数都记一次吗？",
      yes: "只有等于 m 才记。",
      no: "全都记，数出来的是 n（3），正确是 2。"
    },
    {
      at: "for (int i = 0; i < n; i++) if (a[i] == m) cnt++;",
      right: "for (int i = 0; i < n; i++) if (a[i] == m) cnt++;",
      wrong: "for (int i = 0; i < n; i++) if (a[i] = m) cnt++;",
      ask: "判断「相等」用哪个符号？",
      yes: "两个等号才是比较。",
      no: "一个等号是赋值，条件永远成立，每个数都被记一次，输出 3。"
    },
    {
      at: "cin >> m;",
      right: "cin >> m;",
      wrong: "cin >> n >> m;",
      ask: "m 是最后一行才读的，能提前读吗？",
      yes: "先把 n 个数读完，最后再读 m。",
      no: "提前读 m 会把数组的第一个数抢走，后面的数全错位。"
    }
  ],

  /* ---------------- J088 计算书费 ---------------- */
  'J088': [
    {
      at: "double sum = 0;",
      right: "double sum = 0;",
      wrong: "int sum = 0;",
      ask: "书费带小数（比如 2140.2），总价用哪种盒子？",
      yes: "double。",
      no: "用 int 每次加都把小数截掉，最后只剩 2140。"
    },
    {
      at: "sum += p[i] * a[i];",
      right: "sum += p[i] * a[i];",
      wrong: "sum = p[i] * a[i];",
      ask: "每种书的钱怎么处理？",
      yes: "一路累加进总价。",
      no: "用 = 会覆盖，最后只剩最后一种书的钱。"
    },
    {
      at: "sum += p[i] * a[i];",
      right: "sum += p[i] * a[i];",
      wrong: "sum += p[i] + a[i];",
      ask: "这一种书花多少钱？",
      yes: "单价乘本数（p[i] * a[i]）。",
      no: "写成加就是单价加本数，不是总价。"
    },
    {
      at: "cout << fixed << setprecision(1) << sum << endl;",
      right: "cout << fixed << setprecision(1) << sum << endl;",
      wrong: "cout << setprecision(1) << sum << endl;",
      ask: "题目要「精确到小数点后一位」",
      yes: "fixed + setprecision(1)。",
      no: "没有 fixed，1 是有效数字，2140.2 会输出成 2e+03。"
    },
    {
      at: "cout << fixed << setprecision(1) << sum << endl;",
      right: "cout << fixed << setprecision(1) << sum << endl;",
      wrong: "cout << fixed << setprecision(2) << sum << endl;",
      ask: "题目要保留几位小数？",
      yes: "一位。",
      no: "两位会输出 2140.20。"
    },
    {
      at: "cin >> a[i];",
      right: "cin >> a[i];",
      wrong: "cin >> a[i + 1];",
      ask: "第 i 种书的本数放哪一格？",
      yes: "放第 i 格（a[i]）。",
      no: "放到 i+1 格就整体错位了，最后一种书会写到格子外面。"
    }
  ],

  /* ---------------- J089 向量点积计算 ---------------- */
  'J089': [
    {
      at: "int s = 0;",
      right: "int s = 0;",
      wrong: "int s = 1;",
      ask: "点积的和从几开始攒？",
      yes: "从 0 开始加。",
      no: "从 1 开始就凭空多了一个 1。"
    },
    {
      at: "s += a[i] * b[i];",
      right: "s += a[i] * b[i];",
      wrong: "s += a[i] + b[i];",
      ask: "同一位置的两个数怎么算？",
      yes: "相乘（a[i] * b[i]）。",
      no: "写成加就不是点积了；样例会输出 20（正确 36）。"
    },
    {
      at: "s += a[i] * b[i];",
      right: "s += a[i] * b[i];",
      wrong: "s *= a[i] * b[i];",
      ask: "每一项怎么进总和？",
      yes: "加法累加（s += …）。",
      no: "用 *= 会越乘越大，完全不是点积。"
    },
    {
      at: "for (int i = 0; i < n; i++) cin >> b[i];",
      right: "for (int i = 0; i < n; i++) cin >> b[i];",
      wrong: "for (int i = 0; i < n; i++) cin >> a[i];",
      ask: "第二排数该读进哪一排格子？",
      yes: "读进 b 数组。",
      no: "读进 a 就把第一排覆盖了，两排变成一样。"
    },
    {
      at: "for (int i = 0; i < n; i++) {",
      right: "for (int i = 0; i < n; i++) {",
      wrong: "for (int i = 0; i <= n; i++) {",
      ask: "n 维向量一共几对？",
      yes: "n 对，下标 0 到 n−1。",
      no: "多算一对就用到 a[n]、b[n]，那是格子外面的数。"
    },
    {
      at: "s += a[i] * b[i];",
      right: "s += a[i] * b[i];",
      wrong: "s += a[0] * b[i];",
      ask: "每次乘的是哪一对？",
      yes: "同一位置的一对：a[i] 和 b[i]。",
      no: "每次都拿 a[0]，就不是点积了。"
    }
  ],

  /* ---------------- J090 简单算术表达式求值 ---------------- */
  'J090': [
    {
      at: "cin >> a >> op >> b;",
      right: "cin >> a >> op >> b;",
      wrong: "cin >> a >> b >> op;",
      ask: "输入的格式是「数 符号 数」，读的顺序怎么写？",
      yes: "先第一个数，再符号，再第二个数。",
      no: "把符号放到最后读，32+64 会被读成 a=32、b=64、op 读不到，结果全错。"
    },
    {
      at: "if (op == '+') cout << a + b << endl;",
      right: "if (op == '+') cout << a + b << endl;",
      wrong: "if (op == '+') cout << a - b << endl;",
      ask: "认到加号算什么？",
      yes: "a + b。",
      no: "写成减，32+64 会输出 −32。"
    },
    {
      at: "else if (op == '-') cout << a - b << endl;",
      right: "else if (op == '-') cout << a - b << endl;",
      wrong: "else if (op == '-') cout << a + b << endl;",
      ask: "认到减号算什么？",
      yes: "a − b。",
      no: "写成加，5−3 会输出 8。"
    },
    {
      at: "else if (op == '*') cout << a * b << endl;",
      right: "else if (op == '*') cout << a * b << endl;",
      wrong: "else if (op == '*') cout << a + b << endl;",
      ask: "认到乘号算什么？",
      yes: "a × b。",
      no: "写成加，2*3 会输出 5。"
    },
    {
      at: "else if (op == '/') cout << a / b << endl;",
      right: "else if (op == '/') cout << a / b << endl;",
      wrong: "else if (op == '/') cout << a % b << endl;",
      ask: "除号这一支要商还是余数？",
      yes: "整除要商（a / b）。",
      no: "写成 % 算的是余数，7/2 会输出 1。"
    }
  ],

  /* ---------------- J091 求三角形面积 ---------------- */
  'J091': [
    {
      at: "if (a + b > c && a + c > b && b + c > a) {",
      right: "if (a + b > c && a + c > b && b + c > a) {",
      wrong: "if (a + b > c && a + c > b) {",
      ask: "「任意两边之和大于第三边」要查几组？",
      yes: "三组都要查。",
      no: "少了 b+c>a，输入 3 1 1 这种会被判成能围成。"
    },
    {
      at: "printf(\"%.2f\\n\", sqrt(s * (s - a) * (s - b) * (s - c)));",
      right: "printf(\"%.2f\\n\", sqrt(s * (s - a) * (s - b) * (s - c)));",
      wrong: "printf(\"%.2f\\n\", s * (s - a) * (s - b) * (s - c));",
      ask: "海伦公式最后还要做什么？",
      yes: "把整个乘积开根号（sqrt）。",
      no: "不开方得到的是面积的平方；3 4 5 会输出 36.00，正确是 6.00。"
    },
    {
      at: "printf(\"%.2f\\n\", sqrt(s * (s - a) * (s - b) * (s - c)));",
      right: "printf(\"%.2f\\n\", sqrt(s * (s - a) * (s - b) * (s - c)));",
      wrong: "printf(\"%.2f\\n\", sqrt(s * (s - a) * (s - b)));",
      ask: "海伦公式里有几个 (s − 边)？",
      yes: "三条边各一个，一共三个：s−a、s−b、s−c。",
      no: "少一个因子，面积就算小了。"
    },
    {
      at: "printf(\"%.2f\\n\", sqrt(s * (s - a) * (s - b) * (s - c)));",
      right: "printf(\"%.2f\\n\", sqrt(s * (s - a) * (s - b) * (s - c)));",
      wrong: "printf(\"%.1f\\n\", sqrt(s * (s - a) * (s - b) * (s - c)));",
      ask: "题目要保留几位小数？",
      yes: "两位。",
      no: "一位会输出 6.0。"
    },
    {
      at: "cout << \"No solution.\" << endl;",
      right: "cout << \"No solution.\" << endl;",
      wrong: "cout << \"No solution\" << endl;",
      ask: "题目要求输出的那句话，末尾有没有句号？",
      yes: "有句号：No solution.",
      no: "少了句号，判题算错。"
    }
  ]

});
