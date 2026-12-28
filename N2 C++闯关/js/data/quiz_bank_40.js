/* ============================================================
   手写的「代码填空」练习 —— 第 40 批（J208–J212）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J208 小杨报数 ---------------- */
  'J208': [
    {
      at: "if (i % m != 0) cout << i << endl;",
      right: "if (i % m != 0) cout << i << endl;",
      wrong: "if (i % m == 0) cout << i << endl;",
      ask: "要跳过 M 的倍数，那报出来的是不是倍数？",
      yes: "报的不是倍数（i % m != 0）。",
      no: "条件写反，变成只报倍数了；5 2 会输出 2、4。"
    },
    {
      at: "if (i % m != 0) cout << i << endl;",
      right: "if (i % m != 0) cout << i << endl;",
      wrong: "cout << i << endl;",
      ask: "能不能不加判断全报出来？",
      yes: "要判断，倍数是不能报的。",
      no: "全报，5 2 会输出 1 到 5 全部。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "要报到 N，N 算不算？",
      yes: "算，i <= n。",
      no: "少报最后一个；5 2 会漏掉 5。"
    },
    {
      at: "if (i % m != 0) cout << i << endl;",
      right: "if (i % m != 0) cout << i << endl;",
      wrong: "if (i % m != 0) cout << i << \" \";",
      ask: "题目要每个数占几行？",
      yes: "一个数一行。",
      no: "用空格连起来就和题目要求不符。"
    },
    {
      at: "cin >> n >> m;",
      right: "cin >> n >> m;",
      wrong: "cin >> m >> n;",
      ask: "先给报到几，还是先给跳过谁？",
      yes: "先 N（报到几），再 M（跳过谁）。",
      no: "读反了，5 2 会被当成报到 2、跳过 5。"
    }
  ],

  /* ---------------- J209 射箭 ---------------- */
  'J209': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "一次都还没数，本子上是几？",
      yes: "0。",
      no: "从 1 开始就凭空多算了一次；7 4 2 会输出 2。"
    },
    {
      at: "if (x > y + z) ans = ans + 1;",
      right: "if (x > y + z) ans = ans + 1;",
      wrong: "if (x > y - z) ans = ans + 1;",
      ask: "「大于另外两个人之和」，应该是加还是减？",
      yes: "另外两人加起来（y + z）。",
      no: "写成减就成了跟一个人比。"
    },
    {
      at: "if (x > y + z) ans = ans + 1;",
      right: "if (x > y + z) ans = ans + 1;",
      wrong: "if (x >= y + z) ans = ans + 1;",
      ask: "题目说「大于」，正好相等算不算？",
      yes: "要严格大于。",
      no: "写成 >= 就把相等的情况也算进去了。"
    },
    {
      at: "if (y > x + z) ans = ans + 1;",
      right: "if (y > x + z) ans = ans + 1;",
      wrong: "if (y >= x + z) ans = ans + 1;",
      ask: "B 这一句也要严格大于吧？",
      yes: "是，> 不带等号。",
      no: "写成 >= 会多算。"
    },
    {
      at: "cout << ans << endl;",
      right: "cout << ans << endl;",
      wrong: "cout << x << endl;",
      ask: "最后输出什么？",
      yes: "发生了几次（ans）。",
      no: "输出 x 是 A 的环数。"
    }
  ],

  /* ---------------- J210 酒 ---------------- */
  'J210': [
    {
      at: "double p1 = a * x + b * y;",
      right: "double p1 = a * x + b * y;",
      wrong: "double p1 = a * y + b * x;",
      ask: "1 号喝的是 a 小桶加 b 大桶",
      yes: "a * x 是小桶，b * y 是大桶。",
      no: "两个桶搞反了，1 号就只剩 40 升。"
    },
    {
      at: "double p2 = c * y;",
      right: "double p2 = c * y;",
      wrong: "double p2 = c * x;",
      ask: "2 号喝的是大桶还是小桶？",
      yes: "大桶 y。",
      no: "写成小桶 x，2 号就只剩 30 升。"
    },
    {
      at: "double p3 = d * y + e;",
      right: "double p3 = d * y + e;",
      wrong: "double p3 = d * x + e;",
      ask: "3 号喝的是 d 大桶再加 e 升",
      yes: "d * y + e。",
      no: "写成小桶 x，3 号就变成 45 升，排名全乱。"
    },
    {
      at: "cout << who << \" \" << fixed << setprecision(2) << best << endl;",
      right: "cout << who << \" \" << fixed << setprecision(2) << best << endl;",
      wrong: "cout << best << \" \" << fixed << setprecision(2) << who << endl;",
      ask: "先输出编号还是先输出酒量？",
      yes: "题目要「编号 + 酒量」，编号在前。",
      no: "顺序反了。"
    },
    {
      at: "cout << who << \" \" << fixed << setprecision(2) << best << endl;",
      right: "cout << who << \" \" << fixed << setprecision(2) << best << endl;",
      wrong: "cout << who << \" \" << fixed << setprecision(1) << best << endl;",
      ask: "酒量要保留几位小数？",
      yes: "两位。",
      no: "一位会输出 85.0。"
    },
    {
      at: "int who = 1;",
      right: "int who = 1;",
      wrong: "int who = 0;",
      ask: "先假定谁是第一？",
      yes: "1 号。",
      no: "从 0 开始，编号就不对了。"
    }
  ],

  /* ---------------- J211 Qiu ---------------- */
  'J211': [
    {
      at: "int need = q * k - p * n;",
      right: "int need = q * k - p * n;",
      wrong: "int need = p * n - q * k;",
      ask: "交叉相乘是看「橙球多了多少」",
      yes: "q*k − p*n，正的才超标。",
      no: "反着减永远是负的，会输出 0。"
    },
    {
      at: "int need = q * k - p * n;",
      right: "int need = q * k - p * n;",
      wrong: "int need = q * n - p * k;",
      ask: "交叉相乘该怎么配？",
      yes: "分母 q 乘橙球 k，分子 p 乘总数 n。",
      no: "配错了交叉相乘就不成立。"
    },
    {
      at: "if (need > 0) t = (need + p - 1) / p;",
      right: "if (need > 0) t = (need + p - 1) / p;",
      wrong: "if (need > 0) t = need / p;",
      ask: "多出来的份数要向上取整",
      yes: "先加 p−1 再除以 p。",
      no: "直接除会往下截断；样例 3/5 会得 0（正确 1）。"
    },
    {
      at: "if (need > 0) t = (need + p - 1) / p;",
      right: "if (need > 0) t = (need + p - 1) / p;",
      wrong: "if (need >= 0) t = (need + p - 1) / p;",
      ask: "need 正好等于 0 时还要加绿球吗？",
      yes: "不用，按 set（包括相等）就算满足。",
      no: "写成 >= 0，need = 0 时会多算。"
    },
    {
      at: "cout << t << endl;",
      right: "cout << t << endl;",
      wrong: "cout << need << endl;",
      ask: "最后输出什么？",
      yes: "最少要加的绿球个数 t。",
      no: "输出 need 是交叉相乘的差，不是球数。"
    }
  ],

  /* ---------------- J212 雀？雀！ ---------------- */
  'J212': [
    {
      at: "long long d = y - x;",
      right: "long long d = y - x;",
      wrong: "long long d = y + x;",
      ask: "差多少点怎么算？",
      yes: "第一名减她（y − x）。",
      no: "写成加，分数差就翻了几倍；样例会输出 13。"
    },
    {
      at: "long long t = (d + 1) / 2;",
      right: "long long t = (d + 1) / 2;",
      wrong: "long long t = d / 2;",
      ask: "她拿到一半分差就够了，单数时怎么办？",
      yes: "加 1 再除以 2，往上进一格。",
      no: "差是单数时少算一格，可能少一番。"
    },
    {
      at: "if (t <= 12000) cout << 5 << endl;",
      right: "if (t <= 12000) cout << 5 << endl;",
      wrong: "if (t <= 1200) cout << 5 << endl;",
      ask: "满贯是多少点？",
      yes: "12000 点。",
      no: "写成 1200，样例 4000 会掉到 6 番。"
    },
    {
      at: "else if (t <= 18000) cout << 6 << endl;",
      right: "else if (t <= 18000) cout << 6 << endl;",
      wrong: "else if (t <= 24000) cout << 6 << endl;",
      ask: "跳满（6 番）是多少点？",
      yes: "18000（满贯的 1.5 倍）。",
      no: "写成 24000，18001~24000 会少报番数。"
    },
    {
      at: "else cout << 13 * ((t + 47999) / 48000) << endl;",
      right: "else cout << 13 * ((t + 47999) / 48000) << endl;",
      wrong: "else cout << 13 * ((t + 48000) / 48000) << endl;",
      ask: "正好 48000 的倍数时要多算一档吗？",
      yes: "不用，加 47999 就够了（向上取整）。",
      no: "加 48000 会在正好整除时多算一档。"
    }
  ]

});
