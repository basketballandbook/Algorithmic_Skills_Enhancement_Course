/* ============================================================
   手写的「代码填空」练习 —— 第 18 批（J097–J101）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J097 短信计费 ---------------- */
  'J097': [
    {
      at: "long long cnt = 0;",
      right: "long long cnt = 0;",
      wrong: "long long cnt;",
      ask: "数「一共几百条短信」的盒子一开头是几？",
      yes: "从 0 开始数。",
      no: "没清零，里面是随机数，算出来的钱是乱的。"
    },
    {
      at: "cnt += (len + 69) / 70;",
      right: "cnt += (len + 69) / 70;",
      wrong: "cnt += len / 70;",
      ask: "超过 70 字的零头怎么算？",
      yes: "零头也要占一条，所以先加 69 再除 70。",
      no: "不加 69 就把零头丢了：147 字算成 2 条（其实要 3 条）。"
    },
    {
      at: "cnt += (len + 69) / 70;",
      right: "cnt += (len + 69) / 70;",
      wrong: "cnt += len / 70 + 1;",
      ask: "正好 70 个字算几条？",
      yes: "70 个字正好一条，不能多加。",
      no: "写成 +1，70 字会被算成 2 条，正好 70 的人多收钱。"
    },
    {
      at: "cnt += (len + 69) / 70;",
      right: "cnt += (len + 69) / 70;",
      wrong: "cnt += len;",
      ask: "这里累加的是「条数」还是「字数」？",
      yes: "累加条数（先算出这一条拆成几条）。",
      no: "把字数直接加进去，最后算出来是天价。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "发了 n 次短信，循环转几圈？",
      yes: "n 圈。",
      no: "少算最后一条，样例会输出 1.2 元（正确 1.3 元）。"
    },
    {
      at: "cout << fixed << setprecision(1) << cnt * 0.1 << endl;",
      right: "cout << fixed << setprecision(1) << cnt * 0.1 << endl;",
      wrong: "cout << fixed << setprecision(1) << cnt << endl;",
      ask: "算出来的是钱还是条数？",
      yes: "一条 0.1 元，要乘 0.1 才是钱。",
      no: "直接输出条数，13 条会输出 13.0 元。"
    },
    {
      at: "cout << fixed << setprecision(1) << cnt * 0.1 << endl;",
      right: "cout << fixed << setprecision(1) << cnt * 0.1 << endl;",
      wrong: "cout << fixed << setprecision(1) << cnt / 10 << endl;",
      ask: "条数怎么变成钱？",
      yes: "乘 0.1（整数除 10 会把小数丢掉）。",
      no: "cnt / 10 是整数除法，13 条会输出 1.0 元（正确 1.3 元）。"
    }
  ],

  /* ---------------- J098 T1 三角形面积 ---------------- */
  'J098': [
    {
      at: "double a = sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));",
      right: "double a = sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));",
      wrong: "double a = sqrt((x2 - x1) + (y2 - y1));",
      ask: "两点距离公式里，两个差要不要先平方？",
      yes: "要：差的平方相加再开方。",
      no: "不平方，差可能是负的，加起来还是错的，边长全错。"
    },
    {
      at: "double p = (a + b + c) / 2;",
      right: "double p = (a + b + c) / 2;",
      wrong: "double p = (a + b + c);",
      ask: "海伦公式里的 p 是什么？",
      yes: "半周长：(a+b+c)/2。",
      no: "不除以 2 就是整个周长，套公式面积会差很多。"
    },
    {
      at: "printf(\"%.0f\\n\", sqrt(p * (p - a) * (p - b) * (p - c)));",
      right: "printf(\"%.0f\\n\", sqrt(p * (p - a) * (p - b) * (p - c)));",
      wrong: "printf(\"%.0f\\n\", p * (p - a) * (p - b) * (p - c));",
      ask: "海伦公式最后一步是什么？",
      yes: "把四个因子乘起来再开方。",
      no: "不开方得到的是面积的平方。"
    },
    {
      at: "printf(\"%.0f\\n\", sqrt(p * (p - a) * (p - b) * (p - c)));",
      right: "printf(\"%.0f\\n\", sqrt(p * (p - a) * (p - b) * (p - c)));",
      wrong: "printf(\"%.0f\\n\", sqrt(p * (p - a) * (p - b)));",
      ask: "海伦公式里有几个 (p − 边)？",
      yes: "三条边各一个，共三个。",
      no: "少一个因子，面积就算小了。"
    },
    {
      at: "printf(\"%.0f\\n\", sqrt(p * (p - a) * (p - b) * (p - c)));",
      right: "printf(\"%.0f\\n\", sqrt(p * (p - a) * (p - b) * (p - c)));",
      wrong: "printf(\"%.1f\\n\", sqrt(p * (p - a) * (p - b) * (p - c)));",
      ask: "题目要输出整数还是带小数？",
      yes: "答案是整数，用 %.0f。",
      no: "%.1f 会输出 100.0，不是 100。"
    },
    {
      at: "cin >> x1 >> y1 >> x2 >> y2 >> x3 >> y3;",
      right: "cin >> x1 >> y1 >> x2 >> y2 >> x3 >> y3;",
      wrong: "cin >> x1 >> x2 >> x3 >> y1 >> y2 >> y3;",
      ask: "输入是三行「x y」，读的顺序怎么写？",
      yes: "一点一对：x1 y1、x2 y2、x3 y3。",
      no: "按 x 一排、y 一排读，点的坐标就全错位了。"
    }
  ],

  /* ---------------- J099 你几岁了 ---------------- */
  'J099': [
    {
      at: "cout << \"I am \" << x << \" years old.\" << endl;",
      right: "cout << \"I am \" << x << \" years old.\" << endl;",
      wrong: "cout << \"I am \" << x << \" year old.\" << endl;",
      ask: "英文句子里 year 要不要加 s？",
      yes: "题目样例是 years old.，要加 s。",
      no: "少了个 s，和样例对不上。"
    },
    {
      at: "cout << \"I am \" << x << \" years old.\" << endl;",
      right: "cout << \"I am \" << x << \" years old.\" << endl;",
      wrong: "cout << \"i am \" << x << \" years old.\" << endl;",
      ask: "句首的 I 是大写还是小写？",
      yes: "要大写 I。",
      no: "小写 i 和样例不一样。"
    },
    {
      at: "cout << \"I am \" << x << \" years old.\" << endl;",
      right: "cout << \"I am \" << x << \" years old.\" << endl;",
      wrong: "cout << \"I am\" << x << \" years old.\" << endl;",
      ask: "am 和年龄之间要不要空格？",
      yes: "要空格：I am 2 years old.",
      no: "少了空格会输出 I am2 years old.。"
    },
    {
      at: "cout << \"I am \" << x << \" years old.\" << endl;",
      right: "cout << \"I am \" << x << \" years old.\" << endl;",
      wrong: "cout << \"I am \" << x << \" years old\" << endl;",
      ask: "句子末尾有没有句号？",
      yes: "有：years old.",
      no: "少了句号，判题算错。"
    },
    {
      at: "cout << \"I am \" << x << \" years old.\" << endl;",
      right: "cout << \"I am \" << x << \" years old.\" << endl;",
      wrong: "cout << \"I am \" << \"x\" << \" years old.\" << endl;",
      ask: "中间要输出的是年龄还是字母 x？",
      yes: "输出变量 x 的值。",
      no: "加了引号就输出字母 x，不是年龄。"
    }
  ],

  /* ---------------- J100 大小比较 ---------------- */
  'J100': [
    {
      at: "if (a <= b) cout << \"YE5\" << endl;",
      right: "if (a <= b) cout << \"YE5\" << endl;",
      wrong: "if (a <= b) cout << \"YES\" << endl;",
      ask: "题目特意说了 YE5 的 5 是什么？",
      yes: "是阿拉伯数字 5，不是字母 S。",
      no: "写成 YES 就错了；样例 3 5 应输出 YE5。"
    },
    {
      at: "if (a <= b) cout << \"YE5\" << endl;",
      right: "if (a <= b) cout << \"YE5\" << endl;",
      wrong: "if (a >= b) cout << \"YE5\" << endl;",
      ask: "什么时候输出 YE5？",
      yes: "a 不大于 b（a <= b）的时候。",
      no: "条件写反，3 5 会输出 N0。"
    },
    {
      at: "if (a <= b) cout << \"YE5\" << endl;",
      right: "if (a <= b) cout << \"YE5\" << endl;",
      wrong: "if (a < b) cout << \"YE5\" << endl;",
      ask: "a 和 b 一样大的时候算哪一种？",
      yes: "题目说「a ≤ b」就输出 YE5，相等也算。",
      no: "写成 < 就把相等的情况漏了，会输出 N0。"
    },
    {
      at: "cin >> a >> b;",
      right: "cin >> a >> b;",
      wrong: "cin >> b >> a;",
      ask: "题目先给 a 还是 b？",
      yes: "先 a 后 b。",
      no: "读反了，3 5 变成 a=5、b=3，会输出 N0。"
    },
    {
      at: "else cout << \"N0\" << endl;",
      right: "else cout << \"N0\" << endl;",
      wrong: "else cout << \"NO\" << endl;",
      ask: "另一个要输出的词里，0 是数字还是字母？",
      yes: "题目说是阿拉伯数字零：N0。",
      no: "写成字母 O 就错了。"
    }
  ],

  /* ---------------- J101 求和 ---------------- */
  'J101': [
    {
      at: "long long sum = 0;",
      right: "long long sum = 0;",
      wrong: "int sum = 0;",
      ask: "n 最大 10⁷，1 加到 10⁷ 大约是 5×10¹³，用哪种盒子装？",
      yes: "long long，int 装不下。",
      no: "int 最多 21 亿，加着加着就溢出成负数了。"
    },
    {
      at: "long long sum = 0;",
      right: "long long sum = 0;",
      wrong: "long long sum = 1;",
      ask: "和一开始是几？",
      yes: "从 0 开始加。",
      no: "从 1 开始，第一行就会输出 2（正确是 1）。"
    },
    {
      at: "sum += i;",
      right: "sum += i;",
      wrong: "sum = i;",
      ask: "每加一个数，和怎么变？",
      yes: "累加（sum += i）。",
      no: "用 = 覆盖，第 i 行输出的就是 i 本身。"
    },
    {
      at: "sum += i;",
      right: "sum += i;",
      wrong: "sum = sum + 1;",
      ask: "这一圈要加的是 i 还是 1？",
      yes: "加当前的 i（1+2+…+i）。",
      no: "每次只加 1，第 i 行会输出 i。"
    },
    {
      at: "cout << sum << \"\\n\";",
      right: "cout << sum << \"\\n\";",
      wrong: "cout << i << \"\\n\";",
      ask: "每一行输出了什么？",
      yes: "输出加到 i 为止的和 sum。",
      no: "输出 i 就是行号，不是和。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "要输出 n 行，循环转几圈？",
      yes: "n 圈。",
      no: "少一行；输入 2 只会输出 1 这一行。"
    }
  ]

});
