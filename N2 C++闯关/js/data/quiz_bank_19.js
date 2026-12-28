/* ============================================================
   手写的「代码填空」练习 —— 第 19 批（J102–J106）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J102 数组调整 ---------------- */
  'J102': [
    {
      at: "for (int i = 1; i <= n; i++) cin >> a[i];",
      right: "for (int i = 1; i <= n; i++) cin >> a[i];",
      wrong: "for (int i = 1; i < n; i++) cin >> a[i];",
      ask: "一共 n 个数，要读几格？",
      yes: "1 到 n，正好 n 个。",
      no: "少读最后一个，那格还是 0，总和会偏小。"
    },
    {
      at: "a[k] = -a[k];",
      right: "a[k] = -a[k];",
      wrong: "a[k] = a[k];",
      ask: "「改成相反数」怎么改？",
      yes: "取负再存回去：a[k] = -a[k]。",
      no: "写回原值等于没改，总和还是 55。"
    },
    {
      at: "a[k] = -a[k];",
      right: "a[k] = -a[k];",
      wrong: "a[n] = -a[n];",
      ask: "题目说要改第几个数？",
      yes: "第 k 个（a[k]）。",
      no: "改成最后一个就改错位置了。"
    },
    {
      at: "long long sum = 0;",
      right: "long long sum = 0;",
      wrong: "int sum = 0;",
      ask: "n 到 10⁶、每个数到 10⁹，总和有多大？",
      yes: "能到 10¹⁵，必须用 long long。",
      no: "int 最多 21 亿，加着加着就溢出成负数。"
    },
    {
      at: "for (int i = 1; i <= n; i++) sum += a[i];",
      right: "for (int i = 1; i <= n; i++) sum += a[i];",
      wrong: "for (int i = 1; i < n; i++) sum += a[i];",
      ask: "求和要把 n 个数都加上吗？",
      yes: "1 到 n 一个不落。",
      no: "少加最后一个，总和不对。"
    },
    {
      at: "cin >> n >> k;",
      right: "cin >> n >> k;",
      wrong: "cin >> k >> n;",
      ask: "第一行先给 n 还是 k？",
      yes: "先 n（长度），再 k（改第几个）。",
      no: "读反了，长度和位置都错了。"
    }
  ],

  /* ---------------- J103 公园门票 ---------------- */
  'J103': [
    {
      at: "if (x < y) {",
      right: "if (x < y) {",
      wrong: "if (x > y) {",
      ask: "套票按「人少的那一种」来配，先看谁少",
      yes: "小孩比大人少（x < y）时，先配 x 套。",
      no: "条件写反就配错了套数：2 个大人 1 个小孩时，正确 150 元，会算成 140 元。"
    },
    {
      at: "ans = x * 90 + (y - x) * 40;",
      right: "ans = x * 90 + (y - x) * 40;",
      wrong: "ans = x * 90 + (y - x) * 60;",
      ask: "套票配完以后，多出来的小孩买什么票？",
      yes: "儿童票 40 元。",
      no: "写成 60 就是按成人价买了；1 个大人 3 个小孩时，正确 170，会算成 210。"
    },
    {
      at: "ans = y * 90 + (x - y) * 60;",
      right: "ans = y * 90 + (x - y) * 60;",
      wrong: "ans = y * 90 + x * 60;",
      ask: "套票里已经含了一个大人，剩下的大人还有几个？",
      yes: "剩下 x − y 个。",
      no: "写 x 就是把套票里那个大人又算了一次；1 个大人 1 个小孩会输出 150。"
    },
    {
      at: "cin >> x >> y;",
      right: "cin >> x >> y;",
      wrong: "cin >> y >> x;",
      ask: "输入是先成人还是先儿童？",
      yes: "先 x（成人），再 y（儿童）。",
      no: "读反了，1 个大人 3 个小孩会被当成 3 个大人 1 个小孩，钱算错。"
    },
    {
      at: "cout << ans << endl;",
      right: "cout << ans << endl;",
      wrong: "cout << x << endl;",
      ask: "最后要输出什么？",
      yes: "输出算出来的钱 ans。",
      no: "输出 x 就是成人人数，完全不是答案。"
    }
  ],

  /* ---------------- J104 口算练习 ---------------- */
  'J104': [
    {
      at: "int q = x / y;",
      right: "int q = x / y;",
      wrong: "int q = x % y;",
      ask: "要算的是商还是余数？",
      yes: "⌊x/y⌋ 是除法的结果（商）。",
      no: "写成 % 算的是余数；2 1 会输出 0。"
    },
    {
      at: "int q = x / y;",
      right: "int q = x / y;",
      wrong: "int q = y / x;",
      ask: "谁除以谁？",
      yes: "x 除以 y。",
      no: "写反了，2 1 会输出 0。"
    },
    {
      at: "cin >> x >> y;",
      right: "cin >> x >> y;",
      wrong: "cin >> y >> x;",
      ask: "输入是先 x 后 y，顺序能换吗？",
      yes: "先 x 再 y。",
      no: "读反了，2 1 会变成 1 ÷ 2，输出 0。"
    },
    {
      at: "if (x % y != 0 && (x < 0) != (y < 0)) q--;",
      right: "if (x % y != 0 && (x < 0) != (y < 0)) q--;",
      wrong: "if (x % y != 0 && (x < 0) != (y < 0)) q++;",
      ask: "C++ 的向零取整比数学上的地板除大了还是小了？",
      yes: "异号且除不尽时，C++ 的商会比地板除大 1，所以要减 1。",
      no: "写成加 1 就更偏了：−3/2 会输出 0（正确 −2）。"
    },
    {
      at: "if (x % y != 0 && (x < 0) != (y < 0)) q--;",
      right: "if (x % y != 0 && (x < 0) != (y < 0)) q--;",
      wrong: "if (x % y == 0 && (x < 0) != (y < 0)) q--;",
      ask: "什么时候才需要调整这 1？",
      yes: "除不尽（x % y != 0）且异号的时候。",
      no: "写成能整除时才减，就会把能整除的算错：−4/2 会输出 −3（正确 −2）。"
    }
  ],

  /* ---------------- J105 课程QQ群 ---------------- */
  'J105': [
    {
      at: "int n, k, a, cnt = 0;",
      right: "int n, k, a, cnt = 0;",
      wrong: "int n, k, a, cnt;",
      ask: "数「填对了几个人」的计数器一开头是几？",
      yes: "从 0 开始。",
      no: "没清零，里面是随机数，最后人数是乱的。"
    },
    {
      at: "cin >> n >> k;",
      right: "cin >> n >> k;",
      wrong: "cin >> k >> n;",
      ask: "第一行先给人数还是真码？",
      yes: "先 n（人数），再 k（真码）。",
      no: "读反了，4 7 会被当成 7 个人、真码 4，全错。"
    },
    {
      at: "if (a == k) cnt++;",
      right: "if (a == k) cnt++;",
      wrong: "if (a != k) cnt++;",
      ask: "填对了才记一笔吧？",
      yes: "a == k 的时候加一。",
      no: "写成不等就变成数「填错的」，样例会输出 1。"
    },
    {
      at: "if (a == k) cnt++;",
      right: "if (a == k) cnt++;",
      wrong: "cnt++;",
      ask: "每个人都记一笔吗？",
      yes: "只有填对才记。",
      no: "全都记，输出的是人数 4。"
    },
    {
      at: "for (int i = 0; i < n; i++) {",
      right: "for (int i = 0; i < n; i++) {",
      wrong: "for (int i = 0; i < n - 1; i++) {",
      ask: "一共有 n 个人，循环转几圈？",
      yes: "n 圈。",
      no: "少看一个人，如果最后那个人填对了就漏数。"
    },
    {
      at: "cout << cnt << endl;",
      right: "cout << cnt << endl;",
      wrong: "cout << n << endl;",
      ask: "最后输出的是什么？",
      yes: "填对的人数 cnt。",
      no: "输出 n 就是总人数，不是通过的人数。"
    }
  ],

  /* ---------------- J106 集卡 ---------------- */
  'J106': [
    {
      at: "if (x == 0) found = true;",
      right: "if (x == 0) found = true;",
      wrong: "if (x == 0) found = false;",
      ask: "翻到编号 0 的卡，标记该改成什么？",
      yes: "标成「抽到了」：found = true。",
      no: "写成 false 等于没记，抽到了也会输出 no。"
    },
    {
      at: "if (found) cout << \"yes\" << endl;",
      right: "if (found) cout << \"yes\" << endl;",
      wrong: "if (found) cout << \"no\" << endl;",
      ask: "抽到隐藏款时输出什么？",
      yes: "yes。",
      no: "正好反了：抽到反而输出 no。"
    },
    {
      at: "if (found) cout << \"yes\" << endl;",
      right: "if (found) cout << \"yes\" << endl;",
      wrong: "if (found) cout << \"Yes\" << endl;",
      ask: "题目要输出什么词？",
      yes: "全是小写：yes。",
      no: "大写 Y 不对。"
    },
    {
      at: "for (int j = 1; j <= n; j++) {",
      right: "for (int j = 1; j <= n; j++) {",
      wrong: "for (int j = 1; j < n; j++) {",
      ask: "这一批有 n 张卡，要翻几张？",
      yes: "n 张都要翻。",
      no: "少翻最后一张；样例最后一张正好是 0，会输出 no。"
    },
    {
      at: "for (int i = 1; i <= T; i++) {",
      right: "for (int i = 1; i <= T; i++) {",
      wrong: "for (int i = 1; i < T; i++) {",
      ask: "一共买了 T 次，外层转几圈？",
      yes: "T 圈，一批一圈。",
      no: "少一批就不输出了；样例 T = 1 会一行都不输出。"
    }
  ]

});
