/* ============================================================
   手写的「代码填空」练习 —— 第 46 批（J238–J242）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J238 小明的照片 ---------------- */
  'J238': [
    {
      at: "cout << n - (x + y + z) << endl;",
      right: "cout << n - (x + y + z) << endl;",
      wrong: "cout << n - x - y + z << endl;",
      ask: "三处照片要一起减，括号能省吗？",
      yes: "要括起来：n 减去 (x + y + z)。",
      no: "省掉括号变成减 x 减 y 加 z，样例会输出 30。"
    },
    {
      at: "cout << n - (x + y + z) << endl;",
      right: "cout << n - (x + y + z) << endl;",
      wrong: "cout << x + y + z << endl;",
      ask: "题目问的是「还差几张」",
      yes: "要用 n 减去现有的。",
      no: "只输出现有的总数，没减。"
    },
    {
      at: "cout << n - (x + y + z) << endl;",
      right: "cout << n - (x + y + z) << endl;",
      wrong: "cout << n - x << endl;",
      ask: "三处的照片都要算进去",
      yes: "减 (x + y + z)。",
      no: "只减手机里的，y、z 就漏了。"
    },
    {
      at: "cout << n - (x + y + z) << endl;",
      right: "cout << n - (x + y + z) << endl;",
      wrong: "cout << n + (x + y + z) << endl;",
      ask: "现有的照片是加还是减？",
      yes: "要减（还差多少）。",
      no: "写成加，答案反而更大。"
    },
    {
      at: "cin >> n >> x >> y >> z;",
      right: "cin >> n >> x >> y >> z;",
      wrong: "cin >> n >> y >> x >> z;",
      ask: "顺序是「要几张、手机、平板、相机」",
      yes: "按题目顺序读。",
      no: "x 和 y 换位，虽然加起来一样，但读的顺序就错了。"
    }
  ],

  /* ---------------- J239 聪明猪猪大赛 ---------------- */
  'J239': [
    {
      at: "if (x >= a) ans += b;",
      right: "if (x >= a) ans += b;",
      wrong: "if (x <= a) ans += b;",
      ask: "x 年 ICPC 办不办？",
      yes: "x 到 a 年（含）以后都办，x >= a。",
      no: "写成 <=，样例会输出 4（正确 6）。"
    },
    {
      at: "if (x >= a) ans += b;",
      right: "if (x >= a) ans += b;",
      wrong: "if (x >= a) ans += a;",
      ask: "ICPC 每年办几场？",
      yes: "b 场。",
      no: "写成加 a 就把开赛年份当成场次了。"
    },
    {
      at: "if (x >= a) ans += b;",
      right: "if (x >= a) ans += b;",
      wrong: "if (x > a) ans += b;",
      ask: "a 年当年办不办？",
      yes: "题目说「a 年当年就办」，要带等号。",
      no: "写成 > a，正好 a 年就少算一场。"
    },
    {
      at: "if (x >= c) ans += d;",
      right: "if (x >= c) ans += d;",
      wrong: "if (x >= c) ans += c;",
      ask: "CCPC 每年办几场？",
      yes: "d 场。",
      no: "写成加 c 就把开赛年份当场次了。"
    },
    {
      at: "long long ans = 0;",
      right: "long long ans = 0;",
      wrong: "int ans = 0;",
      ask: "场次最多到 10⁹ 这个量级，用哪种盒子更稳？",
      yes: "long long。",
      no: "int 在极端数据上可能溢出。"
    }
  ],

  /* ---------------- J240 旗鼓相当的对手 ---------------- */
  'J240': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "对数盒子一开始是几？",
      yes: "0。",
      no: "从 1 开始就凭空多一对。"
    },
    {
      at: "if ((r1[i] - r1[j]) * (r2[i] - r2[j]) < 0) ans++;",
      right: "if ((r1[i] - r1[j]) * (r2[i] - r2[j]) < 0) ans++;",
      wrong: "if ((r1[i] - r1[j]) * (r2[i] - r2[j]) > 0) ans++;",
      ask: "两场顺序「反了」才叫旗鼓相当",
      yes: "两个差一正一负，乘积小于 0。",
      no: "写成大于 0 数的是顺序一致的对。"
    },
    {
      at: "if ((r1[i] - r1[j]) * (r2[i] - r2[j]) < 0) ans++;",
      right: "if ((r1[i] - r1[j]) * (r2[i] - r2[j]) < 0) ans++;",
      wrong: "if ((r1[i] - r1[j]) * (r2[i] - r2[j]) == 0) ans++;",
      ask: "乘积等于 0 说明什么？",
      yes: "说明两场名次有一样的，不是「一前一后」。",
      no: "写成 == 0 数的是名次相同的情况。"
    },
    {
      at: "for (int j = i + 1; j < 4; j++)",
      right: "for (int j = i + 1; j < 4; j++)",
      wrong: "for (int j = 0; j < 4; j++)",
      ask: "(x, y) 和 (y, x) 算同一对，j 从几开始？",
      yes: "从 i + 1 开始，不重复数同一对。",
      no: "从 0 开始，每对会被数两次（还有自己和自己）。"
    },
    {
      at: "for (int i = 0; i < 4; i++) cin >> r2[i];",
      right: "for (int i = 0; i < 4; i++) cin >> r2[i];",
      wrong: "for (int i = 0; i < 4; i++) cin >> r1[i];",
      ask: "第二行要读进哪一排格子？",
      yes: "r2（第二场的名次）。",
      no: "读进 r1 就把第一场覆盖了。"
    }
  ],

  /* ---------------- J241 铅笔 2 ---------------- */
  'J241': [
    {
      at: "cout << A / 5 << endl;",
      right: "cout << A / 5 << endl;",
      wrong: "cout << A % 5 << endl;",
      ask: "能买几根，用除还是取余？",
      yes: "5 元一根，整除得根数。",
      no: "取余是剩下的钱。"
    },
    {
      at: "cout << A / 5 << endl;",
      right: "cout << A / 5 << endl;",
      wrong: "cout << A * 5 << endl;",
      ask: "钱和单价是除还是乘？",
      yes: "除（能分出几份）。",
      no: "写成乘，9 元会输出 45 根。"
    },
    {
      at: "cout << A / 5 << endl;",
      right: "cout << A / 5 << endl;",
      wrong: "cout << A / 3 << endl;",
      ask: "一根铅笔多少钱？",
      yes: "5 元。",
      no: "除以 3 就不是这根笔的价了。"
    },
    {
      at: "cout << A / 5 << endl;",
      right: "cout << A / 5 << endl;",
      wrong: "cout << (A + 5) / 5 << endl;",
      ask: "钱不够一根就买不了，不能往上凑",
      yes: "只有完整的 5 元才买一根。",
      no: "加 5 再除会多算一根；9 元会输出 2。"
    },
    {
      at: "cout << A / 5 << endl;",
      right: "cout << A / 5 << endl;",
      wrong: "cout << A / 5 + 1 << endl;",
      ask: "能买几根就是几根",
      yes: "不要额外加 1。",
      no: "多加 1，9 元会输出 2 根。"
    }
  ],

  /* ---------------- J242 徒步竞走 ---------------- */
  'J242': [
    {
      at: "cout << T * V << endl;",
      right: "cout << T * V << endl;",
      wrong: "cout << T + V << endl;",
      ask: "路程怎么算？",
      yes: "速度乘时间。",
      no: "写成加，5 秒 3 米/秒会输出 8。"
    },
    {
      at: "cout << T * V << endl;",
      right: "cout << T * V << endl;",
      wrong: "cout << T / V << endl;",
      ask: "是乘还是除？",
      yes: "乘。",
      no: "写成除，样例会输出 1。"
    },
    {
      at: "cout << T * V << endl;",
      right: "cout << T * V << endl;",
      wrong: "cout << V / T << endl;",
      ask: "谁乘谁？",
      yes: "时间 × 速度。",
      no: "写成速度除以时间就不对了。"
    },
    {
      at: "cout << T * V << endl;",
      right: "cout << T * V << endl;",
      wrong: "cout << T * 2 << endl;",
      ask: "乘的应该是速度 V",
      yes: "T * V。",
      no: "写成乘 2，速度就没用上。"
    },
    {
      at: "cin >> T >> V;",
      right: "cin >> T >> V;",
      wrong: "cin >> V >> T;",
      ask: "第一行是时间，第二行是速度",
      yes: "先 T 再 V。",
      no: "读反了；5 和 3 互换乘起来一样，但换成别的数就错了。"
    }
  ]

});
