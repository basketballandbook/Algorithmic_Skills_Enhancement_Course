/* ============================================================
   手写的「代码填空」练习 —— 第 49 批（J253–J257）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J253 rectangle ---------------- */
  'J253': [
    {
      at: "cout << 2 * (a + b) << \" \";",
      right: "cout << 2 * (a + b) << \" \";",
      wrong: "cout << a + b << \" \";",
      ask: "周长公式是 2 × (长 + 宽)",
      yes: "要乘 2。",
      no: "不乘 2 就是半周长；5 3 会输出 8。"
    },
    {
      at: "cout << 2 * (a + b) << \" \";",
      right: "cout << 2 * (a + b) << \" \";",
      wrong: "cout << 2 * a + b << \" \";",
      ask: "括号不能省",
      yes: "2 * (a + b)。",
      no: "少了括号只把长乘 2；样例会输出 13（正确 16）。"
    },
    {
      at: "cout << a * b << endl;",
      right: "cout << a * b << endl;",
      wrong: "cout << a + b << endl;",
      ask: "面积怎么算？",
      yes: "长乘宽（a * b）。",
      no: "写成加就是半周长，不是面积。"
    },
    {
      at: "cout << 2 * (a + b) << \" \";",
      right: "cout << 2 * (a + b) << \" \";",
      wrong: "cout << 2 * (a + b);",
      ask: "周长和面积之间要有一个空格",
      yes: "这里末尾必须补一个空格。",
      no: "少了空格，输出会粘成 1615。"
    },
    {
      at: "cin >> a >> b;",
      right: "cin >> a >> b;",
      wrong: "cin >> b >> a;",
      ask: "先给长还是先给宽？",
      yes: "先长 a，再宽 b。",
      no: "读反了；5 3 碰巧结果一样，但换个数就错了。"
    }
  ],

  /* ---------------- J254 特殊运算符 ---------------- */
  'J254': [
    {
      at: "cout << N - N / 10 << endl;",
      right: "cout << N - N / 10 << endl;",
      wrong: "cout << N / 10 << endl;",
      ask: "题目要的是 N − (>>> N)，不是只算 >>> N",
      yes: "要减掉。",
      no: "只输出 25（正确 232）。"
    },
    {
      at: "cout << N - N / 10 << endl;",
      right: "cout << N - N / 10 << endl;",
      wrong: "cout << N - N % 10 << endl;",
      ask: "「>>> N」是去掉个位，也就是 N / 10",
      yes: "减 N / 10。",
      no: "减 N % 10 是减掉个位数字，得到 250。"
    },
    {
      at: "cout << N - N / 10 << endl;",
      right: "cout << N - N / 10 << endl;",
      wrong: "cout << N % 10 << endl;",
      ask: "最后要输出的是差值",
      yes: "N − N / 10。",
      no: "输出个位数字（7）不是答案。"
    },
    {
      at: "cout << N - N / 10 << endl;",
      right: "cout << N - N / 10 << endl;",
      wrong: "cout << N + N / 10 << endl;",
      ask: "是减还是加？",
      yes: "减。",
      no: "写成加，结果变成 282。"
    },
    {
      at: "cout << N - N / 10 << endl;",
      right: "cout << N - N / 10 << endl;",
      wrong: "cout << N - N / 100 << endl;",
      ask: "去掉的是个位，除以几？",
      yes: "除以 10（去掉一位）。",
      no: "除以 100 去掉两位，结果变成 255。"
    }
  ],

  /* ---------------- J255 炸鸡奶茶 ---------------- */
  'J255': [
    {
      at: "int once = 2 * f + m;",
      right: "int once = 2 * f + m;",
      wrong: "int once = f + m;",
      ask: "一次要买几份炸鸡？",
      yes: "两份，所以 2 * f。",
      no: "写成一份就少算一份炸鸡钱。"
    },
    {
      at: "int once = 2 * f + m;",
      right: "int once = 2 * f + m;",
      wrong: "int once = 2 * (f + m);",
      ask: "奶茶只有一杯，不用乘 2",
      yes: "2 * f + m。",
      no: "写成 2*(f+m) 就把奶茶也翻倍了。"
    },
    {
      at: "cout << n / 7 * once << endl;",
      right: "cout << n / 7 * once << endl;",
      wrong: "cout << n * once << endl;",
      ask: "每周只有一天（周四）买，n 天里有几个周四？",
      yes: "n / 7 个。",
      no: "写成 n，每天都买就多算了。"
    },
    {
      at: "cout << n / 7 * once << endl;",
      right: "cout << n / 7 * once << endl;",
      wrong: "cout << n % 7 * once << endl;",
      ask: "有几个周四，用除还是取余？",
      yes: "整除（n / 7）。",
      no: "取余是剩下的天数，不是次数。"
    },
    {
      at: "cin >> f >> m >> n;",
      right: "cin >> f >> m >> n;",
      wrong: "cin >> m >> f >> n;",
      ask: "顺序是炸鸡价、奶茶价、天数",
      yes: "按顺序读。",
      no: "f 和 m 换位，价钱串了。"
    }
  ],

  /* ---------------- J256 翻书 ---------------- */
  'J256': [
    {
      at: "cout << p / 2 << endl;",
      right: "cout << p / 2 << endl;",
      wrong: "cout << p % 2 << endl;",
      ask: "第 p 页在翻开的第几张纸上？",
      yes: "两张纸一个循环，p / 2 就是前面有几张。",
      no: "取余只有 0 和 1，不对。"
    },
    {
      at: "cout << p / 2 << endl;",
      right: "cout << p / 2 << endl;",
      wrong: "cout << p * 2 << endl;",
      ask: "是折半还是翻倍？",
      yes: "折半（p / 2）。",
      no: "翻倍越翻越大。"
    },
    {
      at: "cout << p / 2 << endl;",
      right: "cout << p / 2 << endl;",
      wrong: "cout << (p + 1) / 2 << endl;",
      ask: "第 1 页不用翻，正好在第 0 张之后",
      yes: "p / 2，第 1 页得到 0。",
      no: "加 1 再除，第 1 页会输出 1。"
    },
    {
      at: "cout << p / 2 << endl;",
      right: "cout << p / 2 << endl;",
      wrong: "cout << p / 2 + 1 << endl;",
      ask: "第 1 页不需要翻纸",
      yes: "p / 2 就是答案。",
      no: "多加 1，样例会输出 1（正确 0）。"
    },
    {
      at: "long long p;",
      right: "long long p;",
      wrong: "int p;",
      ask: "页码可能很大，用哪种盒子更稳？",
      yes: "long long。",
      no: "int 在很大的页码上可能溢出。"
    }
  ],

  /* ---------------- J257 车站时钟 ---------------- */
  'J257': [
    {
      at: "int h = x / 60;",
      right: "int h = x / 60;",
      wrong: "int h = x % 60;",
      ask: "整份的小时数怎么算？",
      yes: "分钟数除以 60。",
      no: "取余得到的是分钟，不是小时。"
    },
    {
      at: "int mi = x % 60;",
      right: "int mi = x % 60;",
      wrong: "int mi = x / 60;",
      ask: "零头的分钟数怎么算？",
      yes: "对 60 取余。",
      no: "写成除，分钟就变成小时数了；60 会输出 01:01。"
    },
    {
      at: "cout << \"|\" << h / 10 << \"|\" << h % 10 << \"|:|\" << mi / 10 << \"|\" << mi % 10 << \"|\" << endl;",
      right: "cout << \"|\" << h / 10 << \"|\" << h % 10 << \"|:|\" << mi / 10 << \"|\" << mi % 10 << \"|\" << endl;",
      wrong: "cout << \"|\" << h % 10 << \"|\" << h / 10 << \"|:|\" << mi / 10 << \"|\" << mi % 10 << \"|\" << endl;",
      ask: "小时的第一格是十位还是个位？",
      yes: "先十位（h / 10），再个位（h % 10）。",
      no: "两位写反，01 会显示成 10。"
    },
    {
      at: "cout << \"|\" << h / 10 << \"|\" << h % 10 << \"|:|\" << mi / 10 << \"|\" << mi % 10 << \"|\" << endl;",
      right: "cout << \"|\" << h / 10 << \"|\" << h % 10 << \"|:|\" << mi / 10 << \"|\" << mi % 10 << \"|\" << endl;",
      wrong: "cout << \"|\" << h / 10 << \"|\" << h % 10 << \"|\" << mi / 10 << \"|\" << mi % 10 << \"|\" << endl;",
      ask: "小时和分钟之间有什么？",
      yes: "冒号，而且要夹在竖线中间：|:|",
      no: "少了冒号，格式就不对了。"
    },
    {
      at: "cout << \"|\" << h / 10 << \"|\" << h % 10 << \"|:|\" << mi / 10 << \"|\" << mi % 10 << \"|\" << endl;",
      right: "cout << \"|\" << h / 10 << \"|\" << h % 10 << \"|:|\" << mi / 10 << \"|\" << mi % 10 << \"|\" << endl;",
      wrong: "cout << \"|\" << h / 10 << \"|\" << h % 10 << \"|:|\" << mi % 10 << \"|\" << mi / 10 << \"|\" << endl;",
      ask: "分钟的两位也要十位在前",
      yes: "mi / 10 在前，mi % 10 在后。",
      no: "写反了，分钟两位会颠倒。"
    }
  ]

});
