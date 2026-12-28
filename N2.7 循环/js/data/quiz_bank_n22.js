/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 22 批（N106–N110）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N106 超级整数 ---------------- */
  'N106': [
    {
      at: "bool ok = true;",
      right: "bool ok = true;",
      wrong: "bool ok = false;",
      ask: "先假定它合格还是不合格？",
      yes: "true，发现问题再翻成 false。",
      no: "一开始就 false，最后永远输出 No（4005 也是 No，但 500 也会错成 No）。"
    },
    {
      at: "while (n >= 10) {",
      right: "while (n >= 10) {",
      wrong: "while (n > 0) {",
      ask: "剥到只剩最高位就停，条件怎么写？",
      yes: "n >= 10。",
      no: "写成 n > 0，最高位也会被当成「其他位」检查；500 会输出 No。"
    },
    {
      at: "if (n % 10 != 0) ok = false;",
      right: "if (n % 10 != 0) ok = false;",
      wrong: "if (n % 10 == 0) ok = false;",
      ask: "哪一位「不是 0」才不合格？",
      yes: "!= 0 时翻 false。",
      no: "条件写反，4005 反而输出 Yes。"
    },
    {
      at: "if (ok) cout << \"Yes\" << endl;",
      right: "if (ok) cout << \"Yes\" << endl;",
      wrong: "if (!ok) cout << \"Yes\" << endl;",
      ask: "什么时候输出 Yes？",
      yes: "ok 还是 true 的时候。",
      no: "条件写反，结论全反。"
    },
    {
      at: "if (ok) cout << \"Yes\" << endl;",
      right: "if (ok) cout << \"Yes\" << endl;",
      wrong: "if (ok) cout << \"yes\" << endl;",
      ask: "题目要输出什么词？",
      yes: "Yes（首字母大写）。",
      no: "小写 yes 不对。"
    }
  ],

  /* ---------------- N107 配对序列 ---------------- */
  'N107': [
    {
      at: "bool ok = true;",
      right: "bool ok = true;",
      wrong: "bool ok = false;",
      ask: "先假定它是配对序列",
      yes: "true，发现不等再翻 false。",
      no: "一开始就 false，永远输出 No。"
    },
    {
      at: "for (int i = 0; i < n; i += 2) {",
      right: "for (int i = 0; i < n; i += 2) {",
      wrong: "for (int i = 0; i < n; i++) {",
      ask: "每两个一组，下标一次跨几格？",
      yes: "跨 2 格（i += 2）。",
      no: "写成 i++ 就把每一对错开比了，结果乱。"
    },
    {
      at: "if (a[i] != a[i + 1]) ok = false;",
      right: "if (a[i] != a[i + 1]) ok = false;",
      wrong: "if (a[i] == a[i + 1]) ok = false;",
      ask: "同组两个数「不等」才不合格",
      yes: "!= 时翻 false。",
      no: "条件写反，2 和 3 那组反而不算错，输出 Yes。"
    },
    {
      at: "if (ok) cout << \"Yes\" << endl;",
      right: "if (ok) cout << \"Yes\" << endl;",
      wrong: "if (!ok) cout << \"Yes\" << endl;",
      ask: "什么时候输出 Yes？",
      yes: "ok 还是 true 的时候。",
      no: "条件写反，结论全反。"
    },
    {
      at: "if (ok) cout << \"Yes\" << endl;",
      right: "if (ok) cout << \"Yes\" << endl;",
      wrong: "if (ok) cout << \"YES\" << endl;",
      ask: "题目要输出什么词？",
      yes: "Yes（首字母大写）。",
      no: "全大写 YES 不对。"
    }
  ],

  /* ---------------- N108 上下行变换 ---------------- */
  'N108': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "变换次数从几起？",
      yes: "0。",
      no: "从 1 起就多算一次（样例会输出 3）。"
    },
    {
      at: "for (int i = 0; i + 1 < n; i++) {",
      right: "for (int i = 0; i + 1 < n; i++) {",
      wrong: "for (int i = 0; i < n; i++) {",
      ask: "要比的是「相邻两个」，最后一个没有下一个",
      yes: "i + 1 < n。",
      no: "写成 i < n 会读越界，把那格当成 0（偶数）多算一次（样例会输出 3）。"
    },
    {
      at: "if (a[i] % 2 != a[i + 1] % 2) ans++;",
      right: "if (a[i] % 2 != a[i + 1] % 2) ans++;",
      wrong: "if (a[i] % 2 == 0 && a[i + 1] % 2 == 0) ans++;",
      ask: "什么时候算一次变换？",
      yes: "一个奇一个偶（奇偶性不同）。",
      no: "写成「两个都偶」就不是变换了。"
    },
    {
      at: "if (a[i] % 2 != a[i + 1] % 2) ans++;",
      right: "if (a[i] % 2 != a[i + 1] % 2) ans++;",
      wrong: "if (a[i] % 2 != a[i + 1] % 2) ans += 2;",
      ask: "变一次记几次？",
      yes: "1 次。",
      no: "记 2 次，样例会输出 4。"
    },
    {
      at: "cout << ans << endl;",
      right: "cout << ans << endl;",
      wrong: "cout << n << endl;",
      ask: "最后输出什么？",
      yes: "变换次数 ans。",
      no: "输出 n 是车次号的个数。"
    }
  ],

  /* ---------------- N109 画一个方框 ---------------- */
  'N109': [
    {
      at: "if (i == 1 || i == n || j == 1 || j == m) {",
      right: "if (i == 1 || i == n || j == 1 || j == m) {",
      wrong: "if (i == 1 || i == n) {",
      ask: "除了上下两行，左右两列也是边框",
      yes: "四个条件都要。",
      no: "只判行，左右两条边就没了。"
    },
    {
      at: "if (i == 1 || i == n || j == 1 || j == m) {",
      right: "if (i == 1 || i == n || j == 1 || j == m) {",
      wrong: "if (j == 1 || j == m) {",
      ask: "上下两条边也是边框",
      yes: "i 的两个条件也要。",
      no: "只判列，上下两条边就没了。"
    },
    {
      at: "cout << 'x';",
      right: "cout << 'x';",
      wrong: "cout << '.';",
      ask: "边上的格子画什么？",
      yes: "x。",
      no: "写成点，边框就看不见了。"
    },
    {
      at: "cout << '.';",
      right: "cout << '.';",
      wrong: "cout << 'x';",
      ask: "框里面画什么？",
      yes: "点 .",
      no: "都画 x 就变成实心方块了。"
    },
    {
      at: "cout << endl;",
      right: "cout << endl;",
      wrong: "cout << ' ';",
      ask: "一行画完要做什么？",
      yes: "换行。",
      no: "换成空格，全挤在一行。"
    }
  ],

  /* ---------------- N110 比赛晋级 ---------------- */
  'N110': [
    {
      at: "int base = a[k];",
      right: "int base = a[k];",
      wrong: "int base = a[k - 1];",
      ask: "拿第 k 名的分数当基准（下标就是名次）",
      yes: "a[k]。",
      no: "写成 a[k−1] 就拿成第 k−1 名了。"
    },
    {
      at: "int base = a[k];",
      right: "int base = a[k];",
      wrong: "int base = a[1];",
      ask: "基准是第 k 名，不是第一名",
      yes: "a[k]。",
      no: "写成 a[1] 就变成只有第一名能晋级（样例会输出 1）。"
    },
    {
      at: "if (a[i] >= base && a[i] > 0) {",
      right: "if (a[i] >= base && a[i] > 0) {",
      wrong: "if (a[i] > base && a[i] > 0) {",
      ask: "分数「不低于」基准，等于算不算？",
      yes: "算，要带等号。",
      no: "写成 > 会把正好等于基准的都漏掉（样例会输出 3）。"
    },
    {
      at: "ans++;",
      right: "ans++;",
      wrong: "ans += 2;",
      ask: "一个人晋级加几？",
      yes: "加 1。",
      no: "加 2，样例会输出 12。"
    },
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "晋级人数从几起？",
      yes: "0。",
      no: "从 1 起就多一个（样例会输出 7）。"
    }
  ]

});
