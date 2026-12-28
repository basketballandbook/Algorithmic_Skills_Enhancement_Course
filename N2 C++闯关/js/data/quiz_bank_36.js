/* ============================================================
   手写的「代码填空」练习 —— 第 36 批（J188–J192）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J188 风球 ---------------- */
  'J188': [
    {
      at: "int c3 = 0, c8 = 0, c10 = 0;",
      right: "int c3 = 0, c8 = 0, c10 = 0;",
      wrong: "int c3, c8, c10;",
      ask: "三个计数器一开头都是几？",
      yes: "都是 0。",
      no: "没清零，里面是随机数，档位会判错。"
    },
    {
      at: "if (w[i] >= 118) c10++;",
      right: "if (w[i] >= 118) c10++;",
      wrong: "if (w[i] > 118) c10++;",
      ask: "「达到 118」正好 118 算不算？",
      yes: "达到就带等号。",
      no: "写成 > 118，正好 118 的站就不算了。"
    },
    {
      at: "if (w[i] >= 41) c3++;",
      right: "if (w[i] >= 41) c3++;",
      wrong: "if (w[i] > 41) c3++;",
      ask: "「达到 41」正好 41 算不算？",
      yes: "算，用 >=。",
      no: "写成 > 41，正好 41 的站会被漏掉。"
    },
    {
      at: "if (c10 >= 1) cout << 10 << endl;",
      right: "if (c10 >= 1) cout << 10 << endl;",
      wrong: "if (c10 >= 4) cout << 10 << endl;",
      ask: "10 号风球要几个站达到 118？",
      yes: "只要 1 个就发 10 号。",
      no: "写成 4 个，样例会输出 8（正确 10）。"
    },
    {
      at: "else if (c8 >= 4) cout << 8 << endl;",
      right: "else if (c8 >= 4) cout << 8 << endl;",
      wrong: "else if (c8 >= 1) cout << 8 << endl;",
      ask: "8 号风球要几个站达到 63？",
      yes: "要 4 个站。",
      no: "写成 1 个，只有一站达到 63 也会发 8 号。"
    }
  ],

  /* ---------------- J189 画图练习 ---------------- */
  'J189': [
    {
      at: "char c = 'A' + i - 1;",
      right: "char c = 'A' + i - 1;",
      wrong: "char c = 'A' + i;",
      ask: "第 1 行要用哪个字母开头？",
      yes: "第 1 行是 A，所以是 'A' + i - 1。",
      no: "写成 + i，第 1 行就从 B 开始了。"
    },
    {
      at: "int need = i * i;",
      right: "int need = i * i;",
      wrong: "int need = i * 2;",
      ask: "第 i 行要放几个非空格字符？",
      yes: "i² 个。",
      no: "写成 2i 就少放了很多。"
    },
    {
      at: "int x = col + c, isp = 1;",
      right: "int x = col + c, isp = 1;",
      wrong: "int x = col + i, isp = 1;",
      ask: "规则里要把「当前列数」加上什么？",
      yes: "加上这个字母的 ASCII 码（c）。",
      no: "加上行号 i 就不是题目说的判据了。"
    },
    {
      at: "for (int d = 2; d * d <= x; d++) if (x % d == 0) isp = 0;",
      right: "for (int d = 2; d * d <= x; d++) if (x % d == 0) isp = 0;",
      wrong: "for (int d = 2; d <= x; d++) if (x % d == 0) isp = 0;",
      ask: "判素数试除到哪就够了？",
      yes: "试到 √x，d * d <= x。",
      no: "试到 x 的话，x 自己会把它判成合数，一个字母都放不下。"
    },
    {
      at: "else cout << ' ';",
      right: "else cout << ' ';",
      wrong: "else cout << c;",
      ask: "这一列不是素数时怎么办？",
      yes: "补一个空格跳过。",
      no: "照样放字母，行里的字符数就超了。"
    }
  ],

  /* ---------------- J190 式神考核 ---------------- */
  'J190': [
    {
      at: "int a = n - m;",
      right: "int a = n - m;",
      wrong: "int a = n + m;",
      ask: "满分题数怎么算？",
      yes: "总题数减没满分的（n − m）。",
      no: "写成加就不是满分题数了。"
    },
    {
      at: "long long tot = base * (2 * a + c) / (2 * n);",
      right: "long long tot = base * (2 * a + c) / (2 * n);",
      wrong: "long long tot = base * (a + c) / n;",
      ask: "一半分那一档相当于半份，通分以后是 2a + c",
      yes: "通分到 2n 的底，分子是 2a + c。",
      no: "写成 (a + c) / n 就把满分的量算小了。"
    },
    {
      at: "long long tot = base * (2 * a + c) / (2 * n);",
      right: "long long tot = base * (2 * a + c) / (2 * n);",
      wrong: "long long tot = base * (2 * a + c) / n;",
      ask: "分母是 2n 还是 n？",
      yes: "分子通分过，分母就要 2n。",
      no: "分母少乘 2，总分直接翻倍。"
    },
    {
      at: "int b = s - tot;",
      right: "int b = s - tot;",
      wrong: "int b = tot - s;",
      ask: "附加分 = 总分 − 基础分",
      yes: "b = s − tot。",
      no: "反着减就是负数了。"
    },
    {
      at: "cout << \"p\" << a << \"(+\" << b << \") f\" << c << \" l\" << (m - c) << endl;",
      right: "cout << \"p\" << a << \"(+\" << b << \") f\" << c << \" l\" << (m - c) << endl;",
      wrong: "cout << \"p\" << a << \"(+\" << b << \") f\" << c << \" l\" << (m + c) << endl;",
      ask: "0 分题数 D 怎么算？",
      yes: "没满分的 m 道里，除去半分的 c 道，剩下就是 m − c。",
      no: "写成加就把两份数量加起来了。"
    }
  ],

  /* ---------------- J191 一键三连 ---------------- */
  'J191': [
    {
      at: "int ans = x + 2 * y;",
      right: "int ans = x + 2 * y;",
      wrong: "int ans = x + y;",
      ask: "原创视频投几个币？",
      yes: "原创默认 2 个，所以要 2 * y。",
      no: "写成 y 就是每个只投 1 个了。"
    },
    {
      at: "int ans = x + 2 * y;",
      right: "int ans = x + 2 * y;",
      wrong: "int ans = 2 * x + y;",
      ask: "搬运视频投几个币？",
      yes: "搬运最多 1 个，不乘 2。",
      no: "写成 2 * x 就把搬运也算成 2 个了。"
    },
    {
      at: "int ans = x + 2 * y;",
      right: "int ans = x + 2 * y;",
      wrong: "int ans = 2 * x + 2 * y;",
      ask: "搬运是不是也翻倍？",
      yes: "只有原创翻倍。",
      no: "两个都翻倍就多算了。"
    },
    {
      at: "cin >> x >> y;",
      right: "cin >> x >> y;",
      wrong: "cin >> y >> x;",
      ask: "先给搬运数还是原创数？",
      yes: "先 x（搬运）再 y（原创）。",
      no: "读反了，3 4 会算成 4 + 2×3 = 10。"
    },
    {
      at: "cout << ans << endl;",
      right: "cout << ans << endl;",
      wrong: "cout << x << endl;",
      ask: "最后输出什么？",
      yes: "总币数 ans。",
      no: "输出 x 只是搬运视频个数。"
    }
  ],

  /* ---------------- J192 开车旅行 ---------------- */
  'J192': [
    {
      at: "double s = a * b + c * d;",
      right: "double s = a * b + c * d;",
      wrong: "double s = a + b + c + d;",
      ask: "总路程怎么算？",
      yes: "两段都是速度乘时间再相加。",
      no: "把四个数直接相加不是路程。"
    },
    {
      at: "double s = a * b + c * d;",
      right: "double s = a * b + c * d;",
      wrong: "double s = a * b - c * d;",
      ask: "两段路是加还是减？",
      yes: "两段都要走，是加。",
      no: "写成减，样例会输出 90.0（正确 150.0）。"
    },
    {
      at: "double v = s / (b + d);",
      right: "double v = s / (b + d);",
      wrong: "double v = s / (a + c);",
      ask: "平均速度 = 总路程 ÷ 什么？",
      yes: "除以总时间（b + d）。",
      no: "除以速度没有意义。"
    },
    {
      at: "double v = s / (b + d);",
      right: "double v = s / (b + d);",
      wrong: "double v = (a + c) / 2;",
      ask: "能不能直接把两个速度平均？",
      yes: "两段走的时间不一样，要用总路程除总时间。",
      no: "直接平均得到 45.0（正确 50.0）。"
    },
    {
      at: "printf(\"%.1f\\n\", s);",
      right: "printf(\"%.1f\\n\", s);",
      wrong: "printf(\"%.2f\\n\", s);",
      ask: "题目要保留几位小数？",
      yes: "一位。",
      no: "两位会输出 150.00。"
    },
    {
      at: "cin >> a >> b >> c >> d;",
      right: "cin >> a >> b >> c >> d;",
      wrong: "cin >> a >> c >> b >> d;",
      ask: "四个数是「速度、时间、速度、时间」，顺序能换吗？",
      yes: "按题目顺序读。",
      no: "b 和 c 换位，速度和时间的配对照样变了。"
    }
  ]

});
