/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 1 批（N001–N005）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N001 级数求和 ---------------- */
  'N001': [
    {
      at: "int n = 0;",
      right: "int n = 0;",
      wrong: "int n = 1;",
      ask: "还没开始加，项数是几？",
      yes: "0，每加一项才加 1。",
      no: "从 1 起就凭空多算了一项，k = 1 会输出 4（正确 2）。"
    },
    {
      at: "double s = 0;",
      right: "double s = 0;",
      wrong: "double s = 1;",
      ask: "和一开始是几？",
      yes: "0。",
      no: "从 1 起，k = 1 时第一项就超了，会输出 1（正确 2）。"
    },
    {
      at: "while (s <= k) {",
      right: "while (s <= k) {",
      wrong: "while (s < k) {",
      ask: "和正好等于 k 时还要继续加吗？",
      yes: "题目说「超过 k」才停，等于还要继续。",
      no: "写成 < 会提前停，k = 1 会输出 1（正确 2）。"
    },
    {
      at: "n++;",
      right: "n++;",
      wrong: "n += 2;",
      ask: "每加一项，项数加几？",
      yes: "加 1。",
      no: "加 2 项数就翻倍了。"
    },
    {
      at: "s += 1.0 / n;",
      right: "s += 1.0 / n;",
      wrong: "s += 2.0 / n;",
      ask: "这一项是 1/n 还是 2/n？",
      yes: "1.0 / n。",
      no: "写成 2.0/n，和涨得太快，k = 1 会输出 1（正确 2）。"
    }
  ],

  /* ---------------- N002 派几条船最赚 ---------------- */
  'N002': [
    {
      at: "int best = -1000000;",
      right: "int best = -1000000;",
      wrong: "int best = 0;",
      ask: "擂台的初值要比所有可能的净赚都小",
      yes: "放一个很小的数，保证第一次一定换。",
      no: "从 0 开始，如果每种派法都亏本，就会错误地取 0。"
    },
    {
      at: "if (v - j * k > best) best = v - j * k;",
      right: "if (v - j * k > best) best = v - j * k;",
      wrong: "if (v - k > best) best = v - k;",
      ask: "派 j 条船的油钱是多少？",
      yes: "j × k，所以要减 j * k。",
      no: "只减一条船的钱；样例会输出 25（正确 16）。"
    },
    {
      at: "if (v - j * k > best) best = v - j * k;",
      right: "if (v - j * k > best) best = v - j * k;",
      wrong: "if (v + j * k > best) best = v + j * k;",
      ask: "净赚是收入减油钱",
      yes: "用减。",
      no: "写成加就把油钱当成赚的了。"
    },
    {
      at: "ans += best;",
      right: "ans += best;",
      wrong: "ans = best;",
      ask: "每个任务的净赚怎么累计？",
      yes: "在总数上累加。",
      no: "用 = 覆盖，最后只剩最后一个任务的钱。"
    },
    {
      at: "for (int j = 1; j <= m; j++) {",
      right: "for (int j = 1; j <= m; j++) {",
      wrong: "for (int j = 1; j < m; j++) {",
      ask: "派法从 1 条到 m 条，要试几档？",
      yes: "m 档，j 到 m 为止。",
      no: "写成 < m 就漏了派 m 条这一档。"
    }
  ],

  /* ---------------- N003 吃苹果 ---------------- */
  'N003': [
    {
      at: "mn = mx;",
      right: "mn = mx;",
      wrong: "mn = 0;",
      ask: "最小擂台一开始站谁？",
      yes: "和最大擂台一样，先站第一只。",
      no: "站 0 的话最小值永远是 0，样例会输出 6（正确 7）。"
    },
    {
      at: "for (int i = 1; i < n; i++) {",
      right: "for (int i = 1; i < n; i++) {",
      wrong: "for (int i = 1; i <= n; i++) {",
      ask: "第一只已经读过了，还剩几只？",
      yes: "n − 1 只，i 从 1 到 n−1。",
      no: "写成 <= n 会多读一只（读到没有的数）。"
    },
    {
      at: "if (a > mx) mx = a;",
      right: "if (a > mx) mx = a;",
      wrong: "if (a < mx) mx = a;",
      ask: "最大擂台什么时候换人？",
      yes: "更大才换（a > mx）。",
      no: "条件写反，找的成了最小值。"
    },
    {
      at: "if (a < mn) mn = a;",
      right: "if (a < mn) mn = a;",
      wrong: "if (a > mn) mn = a;",
      ask: "最小擂台什么时候换人？",
      yes: "更小才换（a < mn）。",
      no: "条件写反，找的成了最大值。"
    },
    {
      at: "cout << mx + mn << endl;",
      right: "cout << mx + mn << endl;",
      wrong: "cout << mx - mn << endl;",
      ask: "题目要的是「最大 + 最小」",
      yes: "相加。",
      no: "写成减，样例会输出 5（正确 7）。"
    }
  ],

  /* ---------------- N004 二进制短除 ---------------- */
  'N004': [
    {
      at: "while (n > 0) {",
      right: "while (n > 0) {",
      wrong: "while (n > 1) {",
      ask: "商变成 0 的那一行也要写出来吗？",
      yes: "要，所以 n > 0 就继续（n 变成 0 之前那一轮还要跑）。",
      no: "写成 n > 1，9 会少输出最后一行 0 1。"
    },
    {
      at: "int q = n / 2, r = n % 2;",
      right: "int q = n / 2, r = n % 2;",
      wrong: "int q = n / 2, r = n / 2;",
      ask: "余数是「n 除以 2 剩多少」，不是商",
      yes: "q = n / 2、r = n % 2。",
      no: "两个都写成商，9 会输出 4 4、2 2、1 1、0 0（正确 4 1、2 0、1 0、0 1）。"
    },
    {
      at: "cout << q << ' ' << r << endl;",
      right: "cout << q << ' ' << r << endl;",
      wrong: "cout << r << ' ' << q << endl;",
      ask: "一行里先写商还是先写余数？",
      yes: "先商后余数。",
      no: "顺序反了。"
    },
    {
      at: "n = q;",
      right: "n = q;",
      wrong: "n = q - 1;",
      ask: "下一轮拿商当新的 n，不用再多减",
      yes: "n = q。",
      no: "写成 q − 1，9 只会输出两行 4 1、1 1 就停了。"
    },
    {
      at: "int q = n / 2, r = n % 2;",
      right: "int q = n / 2, r = n % 2;",
      wrong: "int q = n / 3, r = n % 3;",
      ask: "二进制是除以几？",
      yes: "除以 2。",
      no: "除以 3 就不是二进制了。"
    }
  ],

  /* ---------------- N005 天然气阶梯计价 ---------------- */
  'N005': [
    {
      at: "int cum = 0;",
      right: "int cum = 0;",
      wrong: "int cum = 1;",
      ask: "全年累计用量一开始是几？",
      yes: "0。",
      no: "从 1 起，第一个月就少了一方便宜气。"
    },
    {
      at: "if (cum + x <= 100) {",
      right: "if (cum + x <= 100) {",
      wrong: "if (cum <= 100) {",
      ask: "要把「这个月的量」也算进去再判顶不顶线",
      yes: "用 cum + x 和 100 比。",
      no: "只看 cum 会判错；样例会输出 120（正确 140）。"
    },
    {
      at: "int lo = 100 - cum;",
      right: "int lo = 100 - cum;",
      wrong: "int lo = 100 - cum - x;",
      ask: "便宜档还剩几方？",
      yes: "100 − cum（本月还没算进去）。",
      no: "多减了 x，剩下的额度就错了。"
    },
    {
      at: "c = lo * 2 + (x - lo) * 3;",
      right: "c = lo * 2 + (x - lo) * 3;",
      wrong: "c = lo * 3 + (x - lo) * 2;",
      ask: "100 方以内 2 元、超出 3 元",
      yes: "lo 按 2 元，超出部分按 3 元。",
      no: "两个单价弄反，样例会输出 110（正确 140）。"
    },
    {
      at: "cum += x;",
      right: "cum += x;",
      wrong: "cum = x;",
      ask: "累计用量要跨月带着走",
      yes: "累加（cum += x）。",
      no: "用 = 覆盖，每个月都当新一年算。"
    },
    {
      at: "if (lo < 0) lo = 0;",
      right: "if (lo < 0) lo = 0;",
      wrong: "if (lo < 0) lo = -lo;",
      ask: "便宜额度用完了，还剩多少？",
      yes: "剩 0 方，不是负数。",
      no: "写成 -lo 会变成正数，多算便宜气。"
    }
  ]

});
