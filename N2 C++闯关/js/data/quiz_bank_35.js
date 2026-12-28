/* ============================================================
   手写的「代码填空」练习 —— 第 35 批（J183–J187）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J183 小明的幸运数 ---------------- */
  'J183': [
    {
      at: "int sum = 0;",
      right: "int sum = 0;",
      wrong: "int sum;",
      ask: "幸运数之和从几开始？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "if (i % k == 0 || i % 10 == k) sum = sum + i;",
      right: "if (i % k == 0 || i % 10 == k) sum = sum + i;",
      wrong: "if (i % k == 0 || i % 10 != k) sum = sum + i;",
      ask: "个位数「等于 k」才算幸运数",
      yes: "i % 10 == k。",
      no: "写成 != 就把个位不是 k 的全加进去了。"
    },
    {
      at: "if (i % k == 0 || i % 10 == k) sum = sum + i;",
      right: "if (i % k == 0 || i % 10 == k) sum = sum + i;",
      wrong: "if (i % k == 0 || i % 10 == k) sum = sum + 1;",
      ask: "题目要「幸运数的和」还是「幸运数的个数」？",
      yes: "把这个数本身加进去。",
      no: "加 1 就变成数个数了。"
    },
    {
      at: "if (i % k == 0 || i % 10 == k) sum = sum + i;",
      right: "if (i % k == 0 || i % 10 == k) sum = sum + i;",
      wrong: "if (i % k == 0 && i % 10 == k) sum = sum + i;",
      ask: "「是 k 的倍数」或者「个位是 k」，两个条件怎么连？",
      yes: "有一个成立就算，用 ||。",
      no: "用 && 要求同时满足，会漏掉很多幸运数。"
    },
    {
      at: "for (int i = L; i <= R; i++)",
      right: "for (int i = L; i <= R; i++)",
      wrong: "for (int i = L; i < R; i++)",
      ask: "题目说「包括 L 和 R」，R 算不算？",
      yes: "算，所以是 i <= R。",
      no: "写成 < 就把 R 漏掉了。"
    }
  ],

  /* ---------------- J184 小杨的 X 字矩阵 ---------------- */
  'J184': [
    {
      at: "if (i == j || i + j == n - 1) cout << '+';",
      right: "if (i == j || i + j == n - 1) cout << '+';",
      wrong: "if (i == j && i + j == n - 1) cout << '+';",
      ask: "两条对角线上的格子都要打加号，两个条件怎么连？",
      yes: "在任一条上就打，用 ||。",
      no: "用 && 只剩正中心一个格子，画出来不是 X。"
    },
    {
      at: "if (i == j || i + j == n - 1) cout << '+';",
      right: "if (i == j || i + j == n - 1) cout << '+';",
      wrong: "if (i == j || i + j == n) cout << '+';",
      ask: "另一条对角线的坐标关系是什么？",
      yes: "i + j == n − 1。",
      no: "写成 n 就错了一格。"
    },
    {
      at: "if (i == j || i + j == n - 1) cout << '+';",
      right: "if (i == j || i + j == n - 1) cout << '+';",
      wrong: "if (i == j || i + j == n - 1) cout << '-';",
      ask: "斜线上打加号还是减号？",
      yes: "打 +。",
      no: "打成减号，整个矩阵全是减号了。"
    },
    {
      at: "else cout << '-';",
      right: "else cout << '-';",
      wrong: "else cout << '+';",
      ask: "不在斜线上的格子打什么？",
      yes: "打减号 -。",
      no: "都打 +，就变成一片加号了。"
    },
    {
      at: "cout << endl;",
      right: "cout << endl;",
      wrong: "cout << \" \" << endl;",
      ask: "每行结尾要不要多余空格？",
      yes: "不要，直接换行。",
      no: "多一个空格，每行就不止 n 个字符了。"
    }
  ],

  /* ---------------- J185 小杨的储蓄 ---------------- */
  'J185': [
    {
      at: "int a[1005] = {};",
      right: "int a[1005] = {};",
      wrong: "int a[1005];",
      ask: "N 个空罐子一开始要全清零吧？",
      yes: "要，没存过钱的罐子是 0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "a[p] += i;",
      right: "a[p] += i;",
      wrong: "a[p] = i;",
      ask: "往罐子里存钱是累加还是覆盖？",
      yes: "累加（第 1 天 1 元、第 3 天 3 元，要加在一起）。",
      no: "用 = 覆盖，最后只剩最后一天存的。"
    },
    {
      at: "a[p] += i;",
      right: "a[p] += i;",
      wrong: "a[i] += i;",
      ask: "钱存进哪个罐子？",
      yes: "存进第 p 号罐子（a[p]）。",
      no: "存进 a[i] 就不是今天挑中的那个罐子了。"
    },
    {
      at: "for (int i = 1; i <= d; i++) {",
      right: "for (int i = 1; i <= d; i++) {",
      wrong: "for (int i = 1; i < d; i++) {",
      ask: "一共 D 天，循环转几圈？",
      yes: "D 圈。",
      no: "少一天，最后一个罐子的钱就少了。"
    },
    {
      at: "cout << a[i];",
      right: "cout << a[i];",
      wrong: "cout << i << endl;",
      ask: "要报的是罐号还是罐子里的钱？",
      yes: "报钱数 a[i]。",
      no: "报 i 就是罐号。"
    }
  ],

  /* ---------------- J186 食堂 ---------------- */
  'J186': [
    {
      at: "int rice = b * R + a * 2 * 2 * R;",
      right: "int rice = b * R + a * 2 * 2 * R;",
      wrong: "int rice = b * R + a * 2 * R;",
      ask: "老师一餐吃 2R，而且一天吃两餐",
      yes: "a × 2（两餐）× 2R。",
      no: "少一个 2，老师的米饭就少算一半。"
    },
    {
      at: "int rice = b * R + a * 2 * 2 * R;",
      right: "int rice = b * R + a * 2 * 2 * R;",
      wrong: "int rice = a * R + a * 2 * 2 * R;",
      ask: "学生那一份用的是学生人数 b 吧？",
      yes: "b * R。",
      no: "写成 a * R 就按老师人数算学生的量了。"
    },
    {
      at: "int veg = b * V + a * 2 * 3 * V;",
      right: "int veg = b * V + a * 2 * 3 * V;",
      wrong: "int veg = b * V + a * 2 * V;",
      ask: "老师的蔬菜是一份的几倍？",
      yes: "3 倍（3V）。",
      no: "少乘 3，老师的蔬菜算少了。"
    },
    {
      at: "int meat = b * M + a * 2 * 3 * M;",
      right: "int meat = b * M + a * 2 * 3 * M;",
      wrong: "int meat = b * M + a * 2 * M;",
      ask: "老师的肉是一份的几倍？",
      yes: "3 倍（3M）。",
      no: "少乘 3，肉就算少了。"
    },
    {
      at: "cout << rice << \" \" << veg << \" \" << meat << endl;",
      right: "cout << rice << \" \" << veg << \" \" << meat << endl;",
      wrong: "cout << rice << \" \" << meat << \" \" << veg << endl;",
      ask: "三个数按什么顺序输出？",
      yes: "米饭、蔬菜、肉。",
      no: "蔬菜和肉换位了。"
    }
  ],

  /* ---------------- J187 数学选择题 ---------------- */
  'J187': [
    {
      at: "int s = c * 5;",
      right: "int s = c * 5;",
      wrong: "int s = a * 5;",
      ask: "简单题得分 = 做对的题数 × 5",
      yes: "是 c（做对的）乘 5。",
      no: "写成 a（总题数）就把做错的也算分了。"
    },
    {
      at: "int s = c * 5;",
      right: "int s = c * 5;",
      wrong: "int s = d * 5;",
      ask: "简单题部分用哪两个数？",
      yes: "做对的简单题 c。",
      no: "用 d（做对的困难题）就串了。"
    },
    {
      at: "if (s <= M) ans = s - 20 * (b - d);",
      right: "if (s <= M) ans = s - 20 * (b - d);",
      wrong: "if (s < M) ans = s - 20 * (b - d);",
      ask: "简单题总分正好等于 M，算「不超过」吗？",
      yes: "算，所以是 <= M。",
      no: "写成 < 就把正好相等的情况分错了档。"
    },
    {
      at: "else ans = s + 20 * d - 20 * (b - d);",
      right: "else ans = s + 20 * d - 20 * (b - d);",
      wrong: "else ans = s + 20 * d;",
      ask: "困难题答错要倒扣吧？",
      yes: "答错的 b − d 道每题扣 20。",
      no: "只加不扣，样例会输出 115（正确 95）。"
    },
    {
      at: "else ans = s + 20 * d - 20 * (b - d);",
      right: "else ans = s + 20 * d - 20 * (b - d);",
      wrong: "else ans = s + 20 * d + 20 * (b - d);",
      ask: "答错的题是加 20 还是扣 20？",
      yes: "答错倒扣 20。",
      no: "写成加就变成答错也得分了。"
    },
    {
      at: "if (ans < 0) ans = 0;",
      right: "if (ans < 0) ans = 0;",
      wrong: "if (ans > 0) ans = 0;",
      ask: "什么时候要把分数抬回 0？",
      yes: "总分小于 0 的时候。",
      no: "条件写反，正分反而被清零。"
    }
  ]

});
