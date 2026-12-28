/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 5 批（N021–N025）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N021 中秋竹灯 ---------------- */
  'N021': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "总段数从几开始加？",
      yes: "0。",
      no: "从 1 起就多一段，样例会输出 12。"
    },
    {
      at: "ans += len / z;",
      right: "ans += len / z;",
      wrong: "ans += len % z;",
      ask: "一根竹子能切几段？",
      yes: "长度除以段长（len / z），零头不要。",
      no: "取余是剩下的零头长度，不是段数。"
    },
    {
      at: "ans += len / z;",
      right: "ans += len / z;",
      wrong: "ans += len;",
      ask: "加的是「段数」还是「长度」？",
      yes: "段数（len / z）。",
      no: "直接加长度，样例会输出 25。"
    },
    {
      at: "for (int len = x; len <= y; len++) {",
      right: "for (int len = x; len <= y; len++) {",
      wrong: "for (int len = x; len < y; len++) {",
      ask: "最长的 y 那根也算",
      yes: "len <= y。",
      no: "写成 < y 就漏了最后一根。"
    },
    {
      at: "for (int len = x; len <= y; len++) {",
      right: "for (int len = x; len <= y; len++) {",
      wrong: "for (int len = x; len <= y; len += 2) {",
      ask: "每根竹子都要切，不能跳",
      yes: "一根一根走（len++）。",
      no: "写成 += 2 就隔一根漏一根。"
    }
  ],

  /* ---------------- N022 比赛 ---------------- */
  'N022': [
    {
      at: "else if (A == 2) line = l2;",
      right: "else if (A == 2) line = l2;",
      wrong: "else if (A == 2) line = l1;",
      ask: "A 是 2 时比哪条线？",
      yes: "二等奖线 l2。",
      no: "写成 l1 比的是最低的线；样例会输出 3（正确 2）。"
    },
    {
      at: "if (A == 1) line = l1;",
      right: "if (A == 1) line = l1;",
      wrong: "if (A == 1) line = l2;",
      ask: "A 是 1 时比哪条线？",
      yes: "一等奖线 l1。",
      no: "写成 l2 就比错档了。"
    },
    {
      at: "if (a[i] >= line) cnt++;",
      right: "if (a[i] >= line) cnt++;",
      wrong: "if (a[i] > line) cnt++;",
      ask: "压线算不算进复赛？",
      yes: "「不低于」就包括相等，要带等号。",
      no: "写成 >，正好等于分数线的人会漏掉；样例会输出 1。"
    },
    {
      at: "if (a[i] >= line) cnt++;",
      right: "if (a[i] >= line) cnt++;",
      wrong: "if (a[i] >= line) cnt += 2;",
      ask: "达线一个人加几？",
      yes: "加 1。",
      no: "加 2，样例会输出 4。"
    },
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt = 1;",
      ask: "达线人数从几开始数？",
      yes: "0。",
      no: "从 1 起就多算一个。"
    }
  ],

  /* ---------------- N023 专注度换学习值 ---------------- */
  'N023': [
    {
      at: "int S = 0, ans = 0;",
      right: "int S = 0, ans = 0;",
      wrong: "int S = 1, ans = 0;",
      ask: "专注度一开始是几？",
      yes: "0，一天一天往上攒。",
      no: "从 1 起就凭空有了一点专注度。"
    },
    {
      at: "ans += a * 2;",
      right: "ans += a * 2;",
      wrong: "ans += a / 2;",
      ask: "够线那天拿到多少学习值？",
      yes: "两倍（a * 2）。",
      no: "写成一半就少了很多。"
    },
    {
      at: "S /= 2;",
      right: "S /= 2;",
      wrong: "S *= 2;",
      ask: "够线那天专注度怎么变？",
      yes: "除以 2（消耗掉一半）。",
      no: "写成乘 2 越攒越多。"
    },
    {
      at: "ans += a / 2;",
      right: "ans += a / 2;",
      wrong: "ans += a * 2;",
      ask: "不够线那天拿到多少？",
      yes: "一半（a / 2，取整）。",
      no: "写成两倍就不是「换不到」了。"
    },
    {
      at: "S += a;",
      right: "S += a;",
      wrong: "S = a;",
      ask: "不够线那天专注度怎么变？",
      yes: "累加今天的 a（S += a）。",
      no: "用 = 覆盖，前面攒的专注度就丢了。"
    }
  ],

  /* ---------------- N024 分配工资 ---------------- */
  'N024': [
    {
      at: "sum += b;",
      right: "sum += b;",
      wrong: "sum += a;",
      ask: "总权重加的是每道题的权重 b",
      yes: "加 b。",
      no: "加 a（出题人标记）就完全错了；样例会输出 333.333。"
    },
    {
      at: "if (a == 1) mine += b;",
      right: "if (a == 1) mine += b;",
      wrong: "mine += b;",
      ask: "只有卷王做的题才算进 mine",
      yes: "要判 a == 1。",
      no: "全都算，mine 就等于总权重，会输出 1000.000。"
    },
    {
      at: "if (a == 1) mine += b;",
      right: "if (a == 1) mine += b;",
      wrong: "if (a == 2) mine += b;",
      ask: "a 等于几表示卷王做的题？",
      yes: "a == 1。",
      no: "写成 2 就数成别人的题了；样例会输出 300.000。"
    },
    {
      at: "double ans = 1.0 * m * mine / sum;",
      right: "double ans = 1.0 * m * mine / sum;",
      wrong: "double ans = 1.0 * m * sum / mine;",
      ask: "按权重比例分钱：总钱数 × 我的权重 ÷ 总权重",
      yes: "m * mine / sum。",
      no: "分子分母颠倒，会算成 1428.571。"
    },
    {
      at: "cout << fixed << setprecision(3) << ans << endl;",
      right: "cout << fixed << setprecision(3) << ans << endl;",
      wrong: "cout << fixed << setprecision(1) << ans << endl;",
      ask: "题目要保留几位小数？",
      yes: "三位。",
      no: "一位会输出 700.0。"
    }
  ],

  /* ---------------- N025 三位数 ---------------- */
  'N025': [
    {
      at: "int a = x / 100;",
      right: "int a = x / 100;",
      wrong: "int a = x % 100;",
      ask: "百位怎么取？",
      yes: "除以 100。",
      no: "取余拿到的是后两位。"
    },
    {
      at: "int b = x / 10 % 10;",
      right: "int b = x / 10 % 10;",
      wrong: "int b = x / 100 % 10;",
      ask: "十位怎么取？",
      yes: "除以 10 再取末位。",
      no: "除以 100 拿到的是百位。"
    },
    {
      at: "if ((a * 10 + b) % k == 0 && (b * 10 + c) % k == 0 && x % k == 0) {",
      right: "if ((a * 10 + b) % k == 0 && (b * 10 + c) % k == 0 && x % k == 0) {",
      wrong: "if ((a * 10 + b) % k == 0 || (b * 10 + c) % k == 0 || x % k == 0) {",
      ask: "ab、bc、x 三个都要能被 k 整除",
      yes: "三个都要满足，用 &&。",
      no: "用 || 只要一个满足就算，会多印很多数。"
    },
    {
      at: "cout << x << endl;",
      right: "cout << x << endl;",
      wrong: "cout << a << endl;",
      ask: "要印出的是整个三位数",
      yes: "输出 x。",
      no: "输出 a 只有百位（3、6、9）。"
    },
    {
      at: "if (!any) cout << \"None!\" << endl;",
      right: "if (!any) cout << \"None!\" << endl;",
      wrong: "if (any) cout << \"None!\" << endl;",
      ask: "什么时候打 None!？",
      yes: "一个都没找到（any 还是 false）。",
      no: "条件写反，样例找到三个数还会多打一行 None!。"
    }
  ]

});
