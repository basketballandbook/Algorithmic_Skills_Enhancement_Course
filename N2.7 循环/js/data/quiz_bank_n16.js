/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 16 批（N076–N080）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N076 余 r 的最大质数 ---------------- */
  'N076': [
    {
      at: "int ans = -1;",
      right: "int ans = -1;",
      wrong: "int ans = 0;",
      ask: "找不到时该输出什么？",
      yes: "−1，所以答案先用 −1 打底。",
      no: "用 0 打底，找不到时会输出 0。"
    },
    {
      at: "if (x % m != r) continue;",
      right: "if (x % m != r) continue;",
      wrong: "if (x % m == r) continue;",
      ask: "余数「不等于 r」的要跳过",
      yes: "x % m != r 时跳过。",
      no: "条件写反，留下的全是余数不对的。"
    },
    {
      at: "if (x < 2) continue;",
      right: "if (x < 2) continue;",
      wrong: "if (x < 1) continue;",
      ask: "1 算不算质数？",
      yes: "不算，x < 2 就要跳过。",
      no: "写成 x < 1，1 会被当成质数。"
    },
    {
      at: "prime = false;",
      right: "prime = false;",
      wrong: "prime = true;",
      ask: "除得尽时 prime 该改成真还是假？",
      yes: "改成 false（不是质数）。",
      no: "写成 true 等于没翻牌，20 会被当成质数（正确 17）。"
    },
    {
      at: "break;",
      right: "break;",
      wrong: "continue;",
      ask: "找到最大的质数以后要马上收工",
      yes: "break（跳出外层循环）。",
      no: "用 continue 会继续往下找，最后留下最小的（2）。"
    }
  ],

  /* ---------------- N077 有几个数含数字 3 ---------------- */
  'N077': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt = 1;",
      ask: "个数从几起？",
      yes: "0。",
      no: "从 1 起就多一个（样例会输出 3）。"
    },
    {
      at: "int x = i;",
      right: "int x = i;",
      wrong: "int x = 0;",
      ask: "拆位之前要抄一份 i",
      yes: "x = i。",
      no: "x = 0 一位都拆不出来，答案是 0。"
    },
    {
      at: "if (x % 10 == d) {",
      right: "if (x % 10 == d) {",
      wrong: "if (x / 10 == d) {",
      ask: "比的是「末位数字」等于 d",
      yes: "x % 10 == d。",
      no: "拿商去比就不是一位数字了。"
    },
    {
      at: "cnt++;",
      right: "cnt++;",
      wrong: "cnt += 2;",
      ask: "一个数含 d 只算一次，加几？",
      yes: "加 1。",
      no: "加 2，样例会输出 4。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "题目要数 1 到 n，n 算不算？",
      yes: "算，i <= n。",
      no: "写成 < n 就漏看了 n 本身（如果 n 含 d 就少数）。"
    }
  ],

  /* ---------------- N078 有几个颜色偏红 ---------------- */
  'N078': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt = 1;",
      ask: "偏红个数从几起？",
      yes: "0。",
      no: "从 1 起就多一个（样例会输出 3）。"
    },
    {
      at: "int big = g;",
      right: "int big = g;",
      wrong: "int big = r;",
      ask: "要跟 g、b 里大的那个比",
      yes: "先拿 g 当大的。",
      no: "拿 r 当基准，r >= r + k 永远不成立（答案 0）。"
    },
    {
      at: "if (b > big) big = b;",
      right: "if (b > big) big = b;",
      wrong: "if (b < big) big = b;",
      ask: "什么时候把 big 换成 b？",
      yes: "b 更大才换。",
      no: "条件写反，big 变成较小的那个。"
    },
    {
      at: "if (r >= big + k) cnt++;",
      right: "if (r >= big + k) cnt++;",
      wrong: "if (r >= big) cnt++;",
      ask: "r 要比另一色「大至少 k」才算偏红",
      yes: "r >= big + k。",
      no: "少了 +k，40 35 30 也会算偏红（样例会输出 3）。"
    },
    {
      at: "if (r >= big + k) cnt++;",
      right: "if (r >= big + k) cnt++;",
      wrong: "if (r > big + k) cnt++;",
      ask: "正好大 k 算不算「大至少 k」？",
      yes: "算，要带等号。",
      no: "写成 > 会漏掉正好差 k 的颜色。"
    }
  ],

  /* ---------------- N079 把各位加起来做 n 次 ---------------- */
  'N079': [
    {
      at: "int s = 0;",
      right: "int s = 0;",
      wrong: "int s = 1;",
      ask: "每一圈的各位和从几起？",
      yes: "0（每圈都要重新归零）。",
      no: "从 1 起每次的和都多 1。"
    },
    {
      at: "s += x % 10;",
      right: "s += x % 10;",
      wrong: "s += x / 10;",
      ask: "各位和加的是末位数字",
      yes: "x % 10。",
      no: "加商就不是各位和了。"
    },
    {
      at: "x /= 10;",
      right: "x /= 10;",
      wrong: "x /= 100;",
      ask: "每轮砍掉几位？",
      yes: "一位。",
      no: "除以 100 会漏掉一半的数字。"
    },
    {
      at: "x = s;",
      right: "x = s;",
      wrong: "x = s * 2;",
      ask: "这一圈的和要送回 x",
      yes: "x = s。",
      no: "写成两倍就错了。"
    },
    {
      at: "for (int i = 0; i < n; i++) {",
      right: "for (int i = 0; i < n; i++) {",
      wrong: "for (int i = 0; i <= n; i++) {",
      ask: "一共做 n 次，循环几圈？",
      yes: "n 圈。",
      no: "写成 <= n 多做一次，9 会变成 9 的和再算一遍。"
    }
  ],

  /* ---------------- N080 有多少个幂和数 ---------------- */
  'N080': [
    {
      at: "int seen[10005] = {};",
      right: "int seen[10005] = {};",
      wrong: "int seen[10005];",
      ask: "标记数组要先全清零",
      yes: "要（= {}）。",
      no: "没清零，里面是随机数，答案会乱。"
    },
    {
      at: "int s = x + y;",
      right: "int s = x + y;",
      wrong: "int s = x * y;",
      ask: "幂和数是两个幂「加起来」",
      yes: "x + y。",
      no: "写成乘，2 到 8 里会数出别的。"
    },
    {
      at: "if (s >= l && s <= r) seen[s] = 1;",
      right: "if (s >= l && s <= r) seen[s] = 1;",
      wrong: "if (s >= l && s <= r) seen[s] = 2;",
      ask: "打勾用几来表示？",
      yes: "1（后面按 == 1 数）。",
      no: "写 2 的话后面 seen[i] == 1 就一个都数不到。"
    },
    {
      at: "if (s >= l && s <= r) seen[s] = 1;",
      right: "if (s >= l && s <= r) seen[s] = 1;",
      wrong: "if (s > l && s <= r) seen[s] = 1;",
      ask: "区间两头都算，左端 l 也算",
      yes: "s >= l。",
      no: "写成 > 会漏掉正好等于 l 的那个。"
    },
    {
      at: "if (seen[i] == 1) cnt++;",
      right: "if (seen[i] == 1) cnt++;",
      wrong: "if (seen[i] == 1) cnt += 2;",
      ask: "亮一格数一个",
      yes: "加 1。",
      no: "加 2 就翻倍了。"
    }
  ]

});
