/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 23 批（N111–N115）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N111 两组数的平均差 ---------------- */
  'N111': [
    {
      at: "long long sum = 0;",
      right: "long long sum = 0;",
      wrong: "long long sum = 1;",
      ask: "差平方的总和从几起？",
      yes: "0。",
      no: "从 1 起，结果会偏一点。"
    },
    {
      at: "long long e = a[i] - b[i];",
      right: "long long e = a[i] - b[i];",
      wrong: "long long e = a[i] + b[i];",
      ask: "两组的「差」是减还是加？",
      yes: "a[i] − b[i]。",
      no: "写成加，算的就不是差了。"
    },
    {
      at: "sum += e * e;",
      right: "sum += e * e;",
      wrong: "sum += e;",
      ask: "题目要求把差「平方」再相加",
      yes: "e * e。",
      no: "不平方，负数会抵消，结果差很多。"
    },
    {
      at: "double M = 1.0 * sum / n;",
      right: "double M = 1.0 * sum / n;",
      wrong: "double M = 1.0 * sum;",
      ask: "先除以 n 求平均值",
      yes: "sum / n。",
      no: "不除，样例会输出 5.00（正确 2.50）。"
    },
    {
      at: "double ans = sqrt(M);",
      right: "double ans = sqrt(M);",
      wrong: "double ans = M;",
      ask: "最后还要开平方",
      yes: "sqrt(M)。",
      no: "不开方，样例会输出 6.25。"
    }
  ],

  /* ---------------- N112 给客人找一间房 ---------------- */
  'N112': [
    {
      at: "if (a[k] == 0) {",
      right: "if (a[k] == 0) {",
      wrong: "if (a[k] == 1) {",
      ask: "k 号房「空着」是什么值？",
      yes: "a[k] == 0 是空着。",
      no: "条件写反，有人的房间反而直接给他了。"
    },
    {
      at: "cout << k << endl;",
      right: "cout << k << endl;",
      wrong: "cout << 1 << endl;",
      ask: "k 号房空着时住哪？",
      yes: "就住 k 号。",
      no: "写成 1，客人被安排到 1 号房。"
    },
    {
      at: "if (a[k] == 0) {",
      right: "if (a[k] == 0) {",
      wrong: "if (a[1] == 0) {",
      ask: "要看的是「客人点名的 k 号房」空不空",
      yes: "a[k]。",
      no: "写成 a[1]，看的是 1 号房；样例会输出 2（正确 4）。"
    },
    {
      at: "if (a[i] == 0) {",
      right: "if (a[i] == 0) {",
      wrong: "if (a[i] == 1) {",
      ask: "往里扫的时候找的是空房",
      yes: "a[i] == 0。",
      no: "找成有人的房间，客人就没地方住了。"
    },
    {
      at: "cout << i << endl;",
      right: "cout << i << endl;",
      wrong: "cout << k << endl;",
      ask: "找到的是第 i 间空房",
      yes: "输出 i。",
      no: "输出 k 就还是那间被占的房。"
    }
  ],

  /* ---------------- N113 一排小蛋糕 ---------------- */
  'N113': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "吃到的草莓数从几起？",
      yes: "0。",
      no: "从 1 起就多一颗（样例会输出 8）。"
    },
    {
      at: "int pos = 0;",
      right: "int pos = 0;",
      wrong: "int pos = 1;",
      ask: "第 1 块蛋糕的下标是几？",
      yes: "0。",
      no: "从 1 起就漏吃了第一块。"
    },
    {
      at: "for (int k = 0; k < d && pos < n; k++) {",
      right: "for (int k = 0; k < d && pos < n; k++) {",
      wrong: "for (int k = 0; k <= d && pos < n; k++) {",
      ask: "一轮最多吃 d 块",
      yes: "k < d。",
      no: "写成 <= d 会多吃一块，结果不对。"
    },
    {
      at: "ans += a[pos];",
      right: "ans += a[pos];",
      wrong: "ans += 1;",
      ask: "这一块有没有草莓要看 a[pos]",
      yes: "ans += a[pos]。",
      no: "写成 +1 每块都算一颗，0 的位置也算进去了。"
    },
    {
      at: "pos++;",
      right: "pos++;",
      wrong: "pos += 2;",
      ask: "吃完一块往后挪几块？",
      yes: "挪 1 块。",
      no: "挪 2 块会漏吃一半。"
    }
  ],

  /* ---------------- N114 偶数后面切一刀 ---------------- */
  'N114': [
    {
      at: "int start = 0;",
      right: "int start = 0;",
      wrong: "int start = 1;",
      ask: "第 1 段从哪个下标开始？",
      yes: "0。",
      no: "从 1 起，第一段的头就变成第二个数字了（样例会输出 2451）。"
    },
    {
      at: "if (a[i] % 2 == 0) {",
      right: "if (a[i] % 2 == 0) {",
      wrong: "if (a[i] % 2 == 1) {",
      ask: "遇到什么样的数字才切？",
      yes: "偶数（% 2 == 0）。",
      no: "写成奇数就全切错位置了。"
    },
    {
      at: "cout << a[start];",
      right: "cout << a[start];",
      wrong: "cout << a[i];",
      ask: "要打的是「这一段的第一个数字」",
      yes: "a[start]。",
      no: "打成 a[i] 就变成偶数本身了（样例会输出 2461）。"
    },
    {
      at: "start = i + 1;",
      right: "start = i + 1;",
      wrong: "start = i;",
      ask: "下一段从切口的后面开始",
      yes: "i + 1。",
      no: "写成 i 会把切的那个偶数也算进下一段（样例会输出 3246）。"
    },
    {
      at: "if (start < n) cout << a[start];",
      right: "if (start < n) cout << a[start];",
      wrong: "if (start > n) cout << a[start];",
      ask: "最后一段的头也要补上（start 还小于 n 时）",
      yes: "start < n 就补。",
      no: "条件写反，最后一段永远补不上（样例会输出 345）。"
    }
  ],

  /* ---------------- N115 一段里刚好 d 种颜色 ---------------- */
  'N115': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "最长的一段先记几？",
      yes: "0。",
      no: "先记 1 也不算错，但没法表示「一段都没有」。"
    },
    {
      at: "if (cnt[a[r]] == 0) {",
      right: "if (cnt[a[r]] == 0) {",
      wrong: "if (cnt[a[r]] == 1) {",
      ask: "什么情况下才把颜色种数加一？",
      yes: "这种颜色第一次出现（桶里是 0）。",
      no: "写成 == 1 永远进不去，kinds 一直是 0。"
    },
    {
      at: "kinds++;",
      right: "kinds++;",
      wrong: "kinds += 2;",
      ask: "多一种颜色，种数加几？",
      yes: "加 1。",
      no: "加 2 会让种数涨太快。"
    },
    {
      at: "if (kinds == d && r - l + 1 > ans) ans = r - l + 1;",
      right: "if (kinds == d && r - l + 1 > ans) ans = r - l + 1;",
      wrong: "if (kinds == d && r - l + 1 > ans) ans = r - l;",
      ask: "段长是 r − l 再加 1（两头都算）",
      yes: "r − l + 1。",
      no: "少加 1，样例会输出 2（正确 3）。"
    },
    {
      at: "if (kinds > d) break;",
      right: "if (kinds > d) break;",
      wrong: "if (kinds == d) break;",
      ask: "什么时候该停？",
      yes: "颜色多于 d 种（再往后只会更多）。",
      no: "写成 == d 就提前停了，最长段找不到。"
    }
  ]

});
