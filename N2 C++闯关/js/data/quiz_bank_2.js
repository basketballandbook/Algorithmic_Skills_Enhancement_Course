/* ============================================================
   手写的「代码填空」练习 —— 第 2 批（J021–J026）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J021 输出保留 3 位小数的浮点数 ---------------- */
  'J021': [
    {
      at: "float x;",
      right: "float x;",
      wrong: "int x;",
      ask: "输入是 12.34521 这样的小数，该用哪种盒子装？",
      yes: "小数要用 float（或 double），整数部分和小数部分都保得住。",
      no: "int 只保整数部分，12.34521 变成 12，最后补成 12.000。"
    },
    {
      at: "cout << fixed << setprecision(3) << x << endl;",
      right: "cout << fixed << setprecision(3) << x << endl;",
      wrong: "cout << setprecision(3) << x << endl;",
      ask: "要「小数点后 3 位」，得先打开哪个开关？",
      yes: "fixed 让 setprecision 按「小数点后几位」算。",
      no: "没有 fixed，3 是「有效数字」位数，12.34521 只留 3 位有效数字，输出 12.3。"
    },
    {
      at: "cout << fixed << setprecision(3) << x << endl;",
      right: "cout << fixed << setprecision(3) << x << endl;",
      wrong: "cout << fixed << setprecision(6) << x << endl;",
      ask: "题目要保留几位小数？",
      yes: "题目说 3 位，就写 3。",
      no: "写成 6 会多打三位，12.345210。"
    },
    {
      at: "cout << fixed << setprecision(3) << x << endl;",
      right: "cout << fixed << setprecision(3) << x << endl;",
      wrong: "cout << x << endl;",
      ask: "不设精度直接输出，会得到什么？",
      yes: "题目要求保留 3 位，一定要用 fixed + setprecision(3)。",
      no: "直接输出是默认的 6 位有效数字，得到 12.3452，不是 12.345。"
    }
  ],

  /* ---------------- J022 输出保留 12 位小数的浮点数 ---------------- */
  'J022': [
    {
      at: "double x;",
      right: "double x;",
      wrong: "float x;",
      ask: "要保留 12 位小数，用哪种盒子装这个数？",
      yes: "double 有 15～16 位有效数字，撑得到小数点后 12 位。",
      no: "float 只有 7 位左右有效数字，后面的位是乱的，会输出 3.141592741013 这种。"
    },
    {
      at: "double x;",
      right: "double x;",
      wrong: "int x;",
      ask: "这个数是 3.1415926535798932，用 int 接会怎样？",
      yes: "小数要用 double，整数部分和小数部分都要保住。",
      no: "int 只留 3，最后输出 3.000000000000。"
    },
    {
      at: "cout << fixed << setprecision(12) << x << endl;",
      right: "cout << fixed << setprecision(12) << x << endl;",
      wrong: "cout << setprecision(12) << x << endl;",
      ask: "要「小数点后 12 位」，得先打开哪个开关？",
      yes: "fixed 让 setprecision 按小数位数算。",
      no: "没有 fixed，12 是有效数字位数，只输出 3.14159265358，末尾少一个 0。"
    },
    {
      at: "cout << fixed << setprecision(12) << x << endl;",
      right: "cout << fixed << setprecision(12) << x << endl;",
      wrong: "cout << fixed << setprecision(6) << x << endl;",
      ask: "题目要保留几位小数？",
      yes: "题目说 12 位，就写 12。",
      no: "写成 6 只留 6 位（3.141593），不够 12 位。"
    },
    {
      at: "cout << fixed << setprecision(12) << x << endl;",
      right: "cout << fixed << setprecision(12) << x << endl;",
      wrong: "cout << x << endl;",
      ask: "不设精度直接输出，会得到什么？",
      yes: "必须 fixed + setprecision(12) 才是题目要的。",
      no: "默认只输出 6 位有效数字（3.14159），差得远。"
    }
  ],

  /* ---------------- J023 空格分隔输出 ---------------- */
  'J023': [
    {
      at: "char c;",
      right: "char c;",
      wrong: "int c;",
      ask: "第一行输入是一个字符（样例是 a），该用哪种盒子接？",
      yes: "字符用 char 接。",
      no: "用 int 接，cin 会当成数字去解析，a 读不进去，后面的读入全都跟着乱。"
    },
    {
      at: "int n;",
      right: "int n;",
      wrong: "char n;",
      ask: "第二行输入是整数 12，该用哪种盒子接？",
      yes: "整数用 int 接。",
      no: "用 char 接只会读走第一个字符 '1'，输出就变成 1。"
    },
    {
      at: "float f;",
      right: "float f;",
      wrong: "int f;",
      ask: "第三行是单精度小数 2.3，用 int 接会怎样？",
      yes: "float 才装得住小数。",
      no: "int 只留 2，输出成 2.000000。"
    },
    {
      at: "cin >> c >> n >> f >> d;",
      right: "cin >> c >> n >> f >> d;",
      wrong: "cin >> c >> n >> d >> f;",
      ask: "第三行是单精度、第四行是双精度，读的顺序能换吗？",
      yes: "cin 按你写的顺序读，盒子要跟题目顺序一一对上。",
      no: "换过来就把 2.3 读进 double、3.2 读进 float，输出变成 3.200000 2.300000。"
    },
    {
      at: "cout << c << \" \" << n << \" \" << fixed << setprecision(6) << f << \" \" << d << endl;",
      right: "cout << c << \" \" << n << \" \" << fixed << setprecision(6) << f << \" \" << d << endl;",
      wrong: "cout << c << n << fixed << setprecision(6) << f << d << endl;",
      ask: "题目要求四个东西之间怎么隔开？",
      yes: "每两个之间插一个空格 \" \"。",
      no: "没有空格，会连成 a122.3000003.200000 一串。"
    },
    {
      at: "cout << c << \" \" << n << \" \" << fixed << setprecision(6) << f << \" \" << d << endl;",
      right: "cout << c << \" \" << n << \" \" << fixed << setprecision(6) << f << \" \" << d << endl;",
      wrong: "cout << c << \" \" << n << \" \" << fixed << setprecision(6) << f << \" \" << f << endl;",
      ask: "最后那个数该输出哪个盒子？",
      yes: "第四个数是双精度盒子 d。",
      no: "又输出一次 f，最后两个数会一模一样（3.200000 位置变成 2.300000）。"
    },
    {
      at: "cout << c << \" \" << n << \" \" << fixed << setprecision(6) << f << \" \" << d << endl;",
      right: "cout << c << \" \" << n << \" \" << fixed << setprecision(6) << f << \" \" << d << endl;",
      wrong: "cout << c << \" \" << n << \" \" << setprecision(6) << f << \" \" << d << endl;",
      ask: "要把小数留 6 位，只写 setprecision(6) 行不行？",
      yes: "fixed + setprecision(6) 才是「小数点后 6 位」。",
      no: "没有 fixed，6 是有效数字位数，2.3 会输出成 2.3，不是 2.300000。"
    }
  ],

  /* ---------------- J024 输出浮点数 ---------------- */
  'J024': [
    {
      at: "double x;",
      right: "double x;",
      wrong: "int x;",
      ask: "输入是 12.3456789，用哪种盒子装？",
      yes: "double 才装得住小数。",
      no: "int 只留 12，第一行就变成 12.000000，和样例对不上。"
    },
    {
      at: "printf(\"%f\\n%.5f\\n\", x, x);",
      right: "printf(\"%f\\n%.5f\\n\", x, x);",
      wrong: "printf(\"%f\\n%f\\n\", x, x);",
      ask: "第二行要保留 5 位小数，格式串里怎么写？",
      yes: "%.5f 才是「小数点后 5 位」。",
      no: "两个都用 %f，第二行还是 6 位小数（12.345679）。"
    },
    {
      at: "printf(\"%f\\n%.5f\\n\", x, x);",
      right: "printf(\"%f\\n%.5f\\n\", x, x);",
      wrong: "printf(\"%.5f\\n%f\\n\", x, x);",
      ask: "这两行谁在前面？",
      yes: "第一行 %f（6 位），第二行 %.5f（5 位）。",
      no: "顺序反了：第一行变成 5 位、第二行 6 位。"
    },
    {
      at: "printf(\"%e\\n\", x);",
      right: "printf(\"%e\\n\", x);",
      wrong: "printf(\"%f\\n\", x);",
      ask: "第三行要什么写法？",
      yes: "题目第三行要 %e（指数形式）。",
      no: "写成 %f 又回到小数形式，第三行和第二行一样了。"
    },
    {
      at: "printf(\"%e\\n\", x);",
      right: "printf(\"%e\\n\", x);",
      wrong: "printf(\"%g\\n\", x);",
      ask: "第三行到底要哪一种？",
      yes: "第三行是指数形式 %e，第四行才是 %g。",
      no: "写成 %g 会输出 12.3457，和第四行一样，第三行应该是 1.234568e+01。"
    },
    {
      at: "cout << x << endl;",
      right: "cout << x << endl;",
      wrong: "cout << (int)x << endl;",
      ask: "第四行要输出什么？",
      yes: "cout 默认就是 %g 那种写法，直接输出 x。",
      no: "转成 int 只输出 12，题目要的是 12.3457。"
    }
  ],

  /* ---------------- J025 输出字符菱形 ---------------- */
  'J025': [
    {
      at: "cout << \"  *\" << endl << \" ***\" << endl;",
      right: "cout << \"  *\" << endl << \" ***\" << endl;",
      wrong: "cout << \"*\" << endl << \" ***\" << endl;",
      ask: "最上面那个尖角，前面要不要空格？",
      yes: "菱形是斜着摆的，尖角前面要空两格。",
      no: "尖角顶到最左边，整个菱形就歪了。"
    },
    {
      at: "cout << \"  *\" << endl << \" ***\" << endl;",
      right: "cout << \"  *\" << endl << \" ***\" << endl;",
      wrong: "cout << \" ***\" << endl << \"  *\" << endl;",
      ask: "这两行谁在上面？",
      yes: "先尖角（一个星），再三个星，一层比一层宽。",
      no: "两行倒过来，菱形上面就会先宽后窄。"
    },
    {
      at: "cout << \"  *\" << endl << \" ***\" << endl;",
      right: "cout << \"  *\" << endl << \" ***\" << endl;",
      wrong: "cout << \"  *\" << endl << \"  ***\" << endl;",
      ask: "第二行三个星前面空几格？",
      yes: "每一行比上一行各往左、往右各长一格，所以第二行空 1 格。",
      no: "空 2 格就和第一行对齐了，看不出菱形。"
    },
    {
      at: "cout << \"*****\" << endl;",
      right: "cout << \"*****\" << endl;",
      wrong: "cout << \" *****\" << endl;",
      ask: "最宽那一行怎么写？",
      yes: "最宽一行五个星从最左边顶格写。",
      no: "前面多一个空格，最宽那行就偏右了。"
    },
    {
      at: "cout << \"*****\" << endl;",
      right: "cout << \"*****\" << endl;",
      wrong: "cout << \"****\" << endl;",
      ask: "最宽一行应该有几个星？",
      yes: "对角线长 5 个字符，最宽就是 5 个星。",
      no: "少一个星，菱形中间就缺一块。"
    },
    {
      at: "cout << \" ***\" << endl << \"  *\" << endl;",
      right: "cout << \" ***\" << endl << \"  *\" << endl;",
      wrong: "cout << \" ***\" << endl << \" *\" << endl;",
      ask: "最后一行那个星前面空几格？",
      yes: "最后一行和第一行一样，空两格。",
      no: "只空一格，收尾的尖角就偏左了。"
    },
    {
      at: "cout << \" ***\" << endl << \"  *\" << endl;",
      right: "cout << \" ***\" << endl << \"  *\" << endl;",
      wrong: "cout << \" ***\" << endl << \"  *\";",
      ask: "最后一行后面还要不要 endl？",
      yes: "每行都要 endl 收尾，输出才一行一行分开。",
      no: "少了最后的 endl，这一行和下一行会接在一起（终端上看不出来，严格判题会错）。"
    }
  ],

  /* ---------------- J026 计算浮点数相除的余 ---------------- */
  'J026': [
    {
      at: "double a, b;",
      right: "double a, b;",
      wrong: "int a, b;",
      ask: "输入是 73.263 和 0.9973，用哪种盒子装？",
      yes: "两个数都是小数，要用 double。",
      no: "int 只留下 73 和 0，除数是 0，算出来是 nan。"
    },
    {
      at: "cin >> a >> b;",
      right: "cin >> a >> b;",
      wrong: "cin >> b >> a;",
      ask: "题目给的两个数，谁先谁后？",
      yes: "先 a（被除数）再 b（除数）。",
      no: "读反了，a 拿到 0.9973、b 拿到 73.263，余数完全不对。"
    },
    {
      at: "cout << fmod(a, b) << endl;",
      right: "cout << fmod(a, b) << endl;",
      wrong: "cout << fmod(b, a) << endl;",
      ask: "「a 除以 b 的余数」，fmod 的两个参数怎么放？",
      yes: "fmod(被除数, 除数)，也就是 fmod(a, b)。",
      no: "参数反了就变成 b 除以 a 的余数，输出 0.9973，不是 0.4601。"
    },
    {
      at: "cout << fmod(a, b) << endl;",
      right: "cout << fmod(a, b) << endl;",
      wrong: "cout << (int)fmod(a, b) << endl;",
      ask: "余数要输出成什么样？",
      yes: "余数 0.4601 是小数，直接输出。",
      no: "转成 int 只剩 0，小数部分全丢了。"
    }
  ]

});
