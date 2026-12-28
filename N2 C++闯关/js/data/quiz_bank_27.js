/* ============================================================
   手写的「代码填空」练习 —— 第 27 批（J143–J147）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J143 年龄问题 ---------------- */
  'J143': [
    {
      at: "int son = a - b;",
      right: "int son = a - b;",
      wrong: "int son = a + b;",
      ask: "爸爸比小 A 大 b 岁，小 A 几岁？",
      yes: "爸爸年龄减去 b（a − b）。",
      no: "写成加，小 A 就比爸爸还大了。"
    },
    {
      at: "int son = a - b;",
      right: "int son = a - b;",
      wrong: "int son = b - a;",
      ask: "谁减谁是正数？",
      yes: "爸爸（a）减掉差 b。",
      no: "反过来就是负数了。"
    },
    {
      at: "cout << son << \" \" << a + c << endl;",
      right: "cout << son << \" \" << a + c << endl;",
      wrong: "cout << son << \" \" << a - c << endl;",
      ask: "爸爸比奶奶年轻 c 岁，奶奶几岁？",
      yes: "爸爸加 c（a + c）。",
      no: "写成减，奶奶反而比爸爸还小；45 30 25 会输出 15 20。"
    },
    {
      at: "cout << son << \" \" << a + c << endl;",
      right: "cout << son << \" \" << a + c << endl;",
      wrong: "cout << a + c << \" \" << son << endl;",
      ask: "先输出小 A 还是先输出奶奶？",
      yes: "题目要「小 A 和他的奶奶」，先小 A。",
      no: "顺序反了。"
    },
    {
      at: "cin >> a >> b >> c;",
      right: "cin >> a >> b >> c;",
      wrong: "cin >> b >> a >> c;",
      ask: "输入是先爸爸、再差 b、再差 c，顺序能换吗？",
      yes: "按题目顺序读。",
      no: "读反了，爸爸年龄和 b 互换，答案就错了。"
    }
  ],

  /* ---------------- J144 自动取款机 ---------------- */
  'J144': [
    {
      at: "long long a, b;",
      right: "long long a, b;",
      wrong: "int a, b;",
      ask: "价格和现金可能很大，用哪种盒子？",
      yes: "long long 保险。",
      no: "范围大了 int 会溢出。"
    },
    {
      at: "long long need = a - b;",
      right: "long long need = a - b;",
      wrong: "long long need = a + b;",
      ask: "还差多少钱怎么算？",
      yes: "价格减手里的钱（a − b）。",
      no: "写成加就不是差额了。"
    },
    {
      at: "long long need = a - b;",
      right: "long long need = a - b;",
      wrong: "long long need = b - a;",
      ask: "谁减谁？",
      yes: "价钱减现金。",
      no: "反过来就是负数，取的张数也算错。"
    },
    {
      at: "cout << (need + 99) / 100 << endl;",
      right: "cout << (need + 99) / 100 << endl;",
      wrong: "cout << need / 100 << endl;",
      ask: "差的钱不是整百，零头怎么办？",
      yes: "零头也得再取一张：先加 99 再除以 100。",
      no: "直接除会少取一张；888 − 123 = 765 会算出 7 张（正确 8 张）。"
    },
    {
      at: "cin >> a >> b;",
      right: "cin >> a >> b;",
      wrong: "cin >> b >> a;",
      ask: "先给价钱还是先给现金？",
      yes: "先 a（价钱），再 b（现金）。",
      no: "读反了，123 888 会算出负数张。"
    }
  ],

  /* ---------------- J145 图形 ---------------- */
  'J145': [
    {
      at: "const double PI = 3.1415926535;",
      right: "const double PI = 3.1415926535;",
      wrong: "const double PI = 3.14;",
      ask: "题目给的 π 是多少？",
      yes: "3.1415926535，题目写死了这个值。",
      no: "用 3.14 精度不够，末几位会对不上。"
    },
    {
      at: "double s = (a + c) * (b + c) - c * c * (1 - PI / 4);",
      right: "double s = (a + c) * (b + c) - c * c * (1 - PI / 4);",
      wrong: "double s = (a + c) * (b + c) - c * c * (PI / 4);",
      ask: "挖掉的是「正方形去掉四分之一圆」，剩的是哪一块？",
      yes: "剩下的是正方形减四分之一圆：c²(1 − π/4)。",
      no: "写成 π/4 就变成只减去四分之一圆那块了。"
    },
    {
      at: "double s = (a + c) * (b + c) - c * c * (1 - PI / 4);",
      right: "double s = (a + c) * (b + c) - c * c * (1 - PI / 4);",
      wrong: "double s = (a + c) * (b + c) + c * c * (1 - PI / 4);",
      ask: "右上角那一块是加上还是减掉？",
      yes: "是挖掉的，要减。",
      no: "写成加，面积反而变大了。"
    },
    {
      at: "cout << fixed << setprecision(3) << s / 10000 << endl;",
      right: "cout << fixed << setprecision(3) << s / 10000 << endl;",
      wrong: "cout << fixed << setprecision(3) << s / 100 << endl;",
      ask: "输入是厘米，输出要平方米，差多少倍？",
      yes: "1 平方米 = 10000 平方厘米，所以除以 10000。",
      no: "除以 100 差了 100 倍。"
    },
    {
      at: "cout << fixed << setprecision(3) << s / 10000 << endl;",
      right: "cout << fixed << setprecision(3) << s / 10000 << endl;",
      wrong: "cout << fixed << setprecision(2) << s / 10000 << endl;",
      ask: "题目要保留几位小数？",
      yes: "三位。",
      no: "两位会输出 0.67，正确是 0.666。"
    }
  ],

  /* ---------------- J146 成绩 ---------------- */
  'J146': [
    {
      at: "int low = 0;",
      right: "int low = 0;",
      wrong: "int low;",
      ask: "数「有几门不及格」的计数器从几开始？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "if (low <= 1) cout << \"PASS\" << endl;",
      right: "if (low <= 1) cout << \"PASS\" << endl;",
      wrong: "if (low <= 1) cout << \"fail\" << endl;",
      ask: "传统型及格要输出什么？",
      yes: "全大写 PASS。",
      no: "写成小写 fail 就全错了。"
    },
    {
      at: "if (low <= 1) cout << \"PASS\" << endl;",
      right: "if (low <= 1) cout << \"PASS\" << endl;",
      wrong: "if (low == 0) cout << \"PASS\" << endl;",
      ask: "挂一门还算不算及格？",
      yes: "「不超过一门」，所以挂一门也 PASS。",
      no: "写成 == 0 就要求一门都不能挂；样例挂了一门会输出 FAIL。"
    },
    {
      at: "if (low <= 1) cout << \"PASS\" << endl;",
      right: "if (low <= 1) cout << \"PASS\" << endl;",
      wrong: "if (low <= 2) cout << \"PASS\" << endl;",
      ask: "挂两门还能及格吗？",
      yes: "不能，最多只能挂一门。",
      no: "写成 <= 2 就把挂两门的也算及格了。"
    },
    {
      at: "double s = (a * d + b * e + c * f) * 1.0 / (d + e + f);",
      right: "double s = (a * d + b * e + c * f) * 1.0 / (d + e + f);",
      wrong: "double s = (a + b + c) * 1.0 / (d + e + f);",
      ask: "加权平均分是「分数乘权重」还是「分数直接相加」？",
      yes: "每科分数乘各自权重，再加起来。",
      no: "不乘权重就不是加权平均了。"
    },
    {
      at: "double s = (a * d + b * e + c * f) * 1.0 / (d + e + f);",
      right: "double s = (a * d + b * e + c * f) * 1.0 / (d + e + f);",
      wrong: "double s = (a * d + b * e + c * f) * 1.0 / (d * e * f);",
      ask: "分母是权重之和还是权重之积？",
      yes: "除以权重的和（d + e + f）。",
      no: "除权重的积就完全不对了。"
    }
  ],

  /* ---------------- J147 百货商场 ---------------- */
  'J147': [
    {
      at: "int total = 0;",
      right: "int total = 0;",
      wrong: "int total;",
      ask: "买到的总价从几开始？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "if (p <= m) {",
      right: "if (p <= m) {",
      wrong: "if (p < m) {",
      ask: "钱正好够买，买不买？",
      yes: "够就买，所以要带等号。",
      no: "写成 < 会把正好花完的那件跳过；样例会输出 8（正确 12）。"
    },
    {
      at: "m = m - p;",
      right: "m = m - p;",
      wrong: "m = m + p;",
      ask: "买了东西以后钱怎么变？",
      yes: "付出去就要扣掉（m − p）。",
      no: "写成加，钱越花越多。"
    },
    {
      at: "total = total + p;",
      right: "total = total + p;",
      wrong: "total = p;",
      ask: "买到的总价怎么累计？",
      yes: "在原来基础上加（total + p）。",
      no: "用 = 覆盖，最后只剩最后一件的价钱。"
    },
    {
      at: "int pay = total * 88 / 100;",
      right: "int pay = total * 88 / 100;",
      wrong: "int pay = total * 100 / 88;",
      ask: "八八折是乘 88 还是乘 100/88？",
      yes: "八八折就是原价 × 88 / 100。",
      no: "写成乘 100 除 88 反而变贵了。"
    },
    {
      at: "cout << total - pay << endl;",
      right: "cout << total - pay << endl;",
      wrong: "cout << pay << endl;",
      ask: "题目问的是「拿回多少差价」",
      yes: "总价减实付（total − pay）。",
      no: "输出 pay 是实付的钱，不是退回来的差价。"
    }
  ]

});
