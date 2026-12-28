/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 7 批（N031–N035）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N031 小明的幸运数字 ---------------- */
  'N031': [
    {
      at: "int sum = 0;",
      right: "int sum = 0;",
      wrong: "int sum = 1;",
      ask: "和从几开始？",
      yes: "0。",
      no: "从 1 起，答案会多 1（133）。"
    },
    {
      at: "if (x % 10 == 3 || x % 3 == 0) continue;",
      right: "if (x % 10 == 3 || x % 3 == 0) continue;",
      wrong: "if (x % 10 == 3 && x % 3 == 0) continue;",
      ask: "「个位是 3」或者「能被 3 整除」都要扔，怎么连？",
      yes: "中一条就扔，用 ||。",
      no: "用 && 要求同时满足，23 就扔不掉了；样例会输出 155。"
    },
    {
      at: "if (x % 10 == 3 || x % 3 == 0) continue;",
      right: "if (x % 10 == 3 || x % 3 == 0) continue;",
      wrong: "if (x % 10 != 3 || x % 3 == 0) continue;",
      ask: "个位是 3 的数才要扔",
      yes: "x % 10 == 3。",
      no: "写成 != 3，个位不是 3 的反而被扔了。"
    },
    {
      at: "sum += x;",
      right: "sum += x;",
      wrong: "sum = x;",
      ask: "留下的数怎么进和？",
      yes: "累加（sum += x）。",
      no: "用 = 覆盖，最后只剩最后一个数。"
    },
    {
      at: "cnt++;",
      right: "cnt++;",
      wrong: "cnt += 2;",
      ask: "留下一个数，个数加几？",
      yes: "加 1。",
      no: "加 2，样例会输出 6。"
    }
  ],

  /* ---------------- N032 星星金字塔 ---------------- */
  'N032': [
    {
      at: "for (int j = 0; j < n - 1 - i; j++) cout << ' ';",
      right: "for (int j = 0; j < n - 1 - i; j++) cout << ' ';",
      wrong: "for (int j = 0; j < n - i; j++) cout << ' ';",
      ask: "第 1 行（i = 0）前面要空几格？",
      yes: "n − 1 格。",
      no: "写成 n − i，第 1 行会多空一格，星星就偏了。"
    },
    {
      at: "for (int j = 0; j < n - 1 - i; j++) cout << ' ';",
      right: "for (int j = 0; j < n - 1 - i; j++) cout << ' ';",
      wrong: "for (int j = 0; j < i; j++) cout << ' ';",
      ask: "越往下空格越多还是越少？",
      yes: "越往下越少（n − 1 − i）。",
      no: "写成 i 就反了，上面反而挤在左边。"
    },
    {
      at: "for (int j = 0; j < 2 * i + 1; j++) cout << '*';",
      right: "for (int j = 0; j < 2 * i + 1; j++) cout << '*';",
      wrong: "for (int j = 0; j < i + 1; j++) cout << '*';",
      ask: "第 i 层要有几颗星？",
      yes: "2i + 1 颗（1、3、5…）。",
      no: "写成 i+1 就是 1、2、3 颗，形状不对。"
    },
    {
      at: "for (int j = 0; j < 2 * i + 1; j++) cout << '*';",
      right: "for (int j = 0; j < 2 * i + 1; j++) cout << '*';",
      wrong: "for (int j = 0; j < 2 * i; j++) cout << '*';",
      ask: "最上面一层要有 1 颗星",
      yes: "2i + 1（i = 0 时是 1）。",
      no: "写成 2i，最上层一颗星都没有。"
    },
    {
      at: "cout << endl;",
      right: "cout << endl;",
      wrong: "cout << ' ';",
      ask: "一层画完要做什么？",
      yes: "换行。",
      no: "换成空格，全挤在一行。"
    }
  ],

  /* ---------------- N033 两个平方数加起来 ---------------- */
  'N033': [
    {
      at: "bool ok = false;",
      right: "bool ok = false;",
      wrong: "bool ok = true;",
      ask: "每行进门先当「凑不出来」",
      yes: "false。",
      no: "一开始就是 true，4 也会输出 Yes。"
    },
    {
      at: "if (x * x + y * y == a) {",
      right: "if (x * x + y * y == a) {",
      wrong: "if (x * x + y * y > a) {",
      ask: "什么时候算凑出来了？",
      yes: "两个平方之和正好等于 a。",
      no: "写成大于，4 会输出 Yes（正确 No）。"
    },
    {
      at: "if (ok) {",
      right: "if (ok) {",
      wrong: "if (!ok) {",
      ask: "什么时候输出 Yes？",
      yes: "ok 为真（凑出来了）的时候。",
      no: "条件写反，5 会输出 No。"
    },
    {
      at: "cout << \"Yes\" << endl;",
      right: "cout << \"Yes\" << endl;",
      wrong: "cout << \"YES\" << endl;",
      ask: "题目要输出什么词？",
      yes: "Yes（首字母大写）。",
      no: "全大写 YES 不对。"
    },
    {
      at: "for (int x = 1; x * x <= a; x++) {",
      right: "for (int x = 1; x * x <= a; x++) {",
      wrong: "for (int x = 1; x < a; x++) {",
      ask: "x² 超过 a 就没必要再试了",
      yes: "试到 x * x <= a 就够。",
      no: "试到 a 浪费时间，而且会多算很多无效组合。"
    }
  ],

  /* ---------------- N034 哪家饭店最吸引人 ---------------- */
  'N034': [
    {
      at: "int best = 0, bestA = 1, bestB = 0;",
      right: "int best = 0, bestA = 1, bestB = 0;",
      wrong: "int best = 0, bestA = 0, bestB = 0;",
      ask: "空擂台的「距离」不能是 0（否则交叉相乘全是 0）",
      yes: "bestA 先给 1。",
      no: "给 0 的话第一次比较永远不成立，会输出 0。"
    },
    {
      at: "if (b * bestA > bestB * a) {",
      right: "if (b * bestA > bestB * a) {",
      wrong: "if (b * a > bestB * bestA) {",
      ask: "比 b/a 和 bestB/bestA 谁大，要交叉相乘",
      yes: "b × bestA 和 bestB × a 比。",
      no: "写成 b×a 比的是两个积，不是两个比值。"
    },
    {
      at: "if (b * bestA > bestB * a) {",
      right: "if (b * bestA > bestB * a) {",
      wrong: "if (b * bestA < bestB * a) {",
      ask: "要吸引力「最大」的那家",
      yes: "新的更大才换。",
      no: "条件写反，留下的是最小的。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "n 家饭店都要看",
      yes: "i 到 n 为止。",
      no: "写成 < n 漏了最后一家；样例会输出 2（正确 3）。"
    },
    {
      at: "} else if (b * bestA == bestB * a && a < bestA) {",
      right: "} else if (b * bestA == bestB * a && a < bestA) {",
      wrong: "} else if (b * bestA == bestB * a && a > bestA) {",
      ask: "吸引力一样大时，选距离更近的",
      yes: "a < bestA。",
      no: "写成 > 就选了更远的那家。"
    }
  ],

  /* ---------------- N035 这条规则合不合民意 ---------------- */
  'N035': [
    {
      at: "int days = 0;",
      right: "int days = 0;",
      wrong: "int days = 1;",
      ask: "合民意的天数从几起？",
      yes: "0。",
      no: "从 1 起就多算一天。"
    },
    {
      at: "if (v == k) {",
      right: "if (v == k) {",
      wrong: "if (v != k) {",
      ask: "要数的是「守规则 k」的人",
      yes: "v == k 才算。",
      no: "写成 != k 数的是不守的人。"
    },
    {
      at: "if (c * 2 >= n) {",
      right: "if (c * 2 >= n) {",
      wrong: "if (c >= n) {",
      ask: "人数「不少于一半」怎么判？",
      yes: "c × 2 ≥ n（避免除法丢精度）。",
      no: "写成 c >= n 要求全员都守，条件太严；样例会输出 NO。"
    },
    {
      at: "if (days * 2 >= m) {",
      right: "if (days * 2 >= m) {",
      wrong: "if (days >= m) {",
      ask: "合民意的天数「不少于一半」怎么判？",
      yes: "days × 2 ≥ m。",
      no: "写成 days >= m 要求天天都合民意；样例会输出 NO。"
    },
    {
      at: "days++;",
      right: "days++;",
      wrong: "days += 2;",
      ask: "合民意的一天，天数加几？",
      yes: "加 1。",
      no: "加 2 会让天数虚高。"
    }
  ]

});
