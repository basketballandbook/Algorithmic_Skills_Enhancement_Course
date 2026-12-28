/* ============================================================
   手写的「代码填空」练习 —— 第 30 批（J158–J162）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J158 小粉兔的元素反应 ---------------- */
  'J158': [
    {
      at: "for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++)",
      right: "for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++)",
      wrong: "for (int i = 0; i < n; i++) for (int j = 0; j < n; j++)",
      ask: "两种元素要「不同」，j 从几开始？",
      yes: "j 从 i + 1 开始，就不会和自己配、也不会重复配。",
      no: "j 从 0 开始，自己和自己也能配，结果会错。"
    },
    {
      at: "if ((a[i] % 154) * (a[j] % 154) % 154 == 0) can = 1;",
      right: "if ((a[i] % 154) * (a[j] % 154) % 154 == 0) can = 1;",
      wrong: "if (a[i] * a[j] % 154 == 0) can = 1;",
      ask: "a 最大到 10⁹，直接相乘会不会溢出？",
      yes: "先各自对 154 取余，再相乘，数就很小了。",
      no: "直接相乘可能溢出，判断结果就不可信了。"
    },
    {
      at: "if (can == 1 || sum >= k) cout << \"Yes\" << endl;",
      right: "if (can == 1 || sum >= k) cout << \"Yes\" << endl;",
      wrong: "if (can == 1 && sum >= k) cout << \"Yes\" << endl;",
      ask: "「能反应」或者「总和已经够 k」都算赢，两个条件怎么连？",
      yes: "有一个成立就够，用 ||。",
      no: "用 && 要求两个同时成立；样例能反应但总和 754 < 1395，会输出 No。"
    },
    {
      at: "if (can == 1 || sum >= k) cout << \"Yes\" << endl;",
      right: "if (can == 1 || sum >= k) cout << \"Yes\" << endl;",
      wrong: "if (can == 1 || sum > k) cout << \"Yes\" << endl;",
      ask: "总和正好等于 k，够不够？",
      yes: "「能不能 ≥ k」，等于也算够。",
      no: "写成 > 就把正好够的情况漏掉了。"
    },
    {
      at: "if (can == 1 || sum >= k) cout << \"Yes\" << endl;",
      right: "if (can == 1 || sum >= k) cout << \"Yes\" << endl;",
      wrong: "if (can == 1 || sum >= k) cout << \"YES\" << endl;",
      ask: "题目要输出什么词？",
      yes: "Yes（首字母大写）。",
      no: "全大写 YES 不对。"
    }
  ],

  /* ---------------- J159 GDP ---------------- */
  'J159': [
    {
      at: "double gdp = C + I + G + X - M;",
      right: "double gdp = C + I + G + X - M;",
      wrong: "double gdp = C + I + G - X + M;",
      ask: "净出口是「出口减进口」，符号别弄反",
      yes: "加上出口 X，减去进口 M。",
      no: "写成减 X 加 M，净出口的符号就反了。"
    },
    {
      at: "double gdp = C + I + G + X - M;",
      right: "double gdp = C + I + G + X - M;",
      wrong: "double gdp = C + I + G + X + M;",
      ask: "进口要加还是减？",
      yes: "进口要减掉。",
      no: "写成加，GDP 会偏大（200.00）。"
    },
    {
      at: "double gdp = C + I + G + X - M;",
      right: "double gdp = C + I + G + X - M;",
      wrong: "double gdp = C + I + G;",
      ask: "净出口要不要算进 GDP？",
      yes: "要，支出法包含净出口。",
      no: "漏了净出口，会输出 100.00（正确 120.00）。"
    },
    {
      at: "cin >> C >> I >> G >> M >> X;",
      right: "cin >> C >> I >> G >> M >> X;",
      wrong: "cin >> C >> I >> G >> X >> M;",
      ask: "输入顺序是 C I G M X，能换吗？",
      yes: "按题目顺序：先 M（进口）再 X（出口）。",
      no: "M 和 X 换位，净出口就算错的。"
    },
    {
      at: "cout << fixed << setprecision(2) << gdp << endl;",
      right: "cout << fixed << setprecision(2) << gdp << endl;",
      wrong: "cout << setprecision(2) << gdp << endl;",
      ask: "要保留两位小数，只写 setprecision(2) 行不行？",
      yes: "要 fixed + setprecision(2)。",
      no: "没有 fixed，2 是有效数字，120 会输出 1.2e+02。"
    },
    {
      at: "cout << fixed << setprecision(2) << gdp << endl;",
      right: "cout << fixed << setprecision(2) << gdp << endl;",
      wrong: "cout << fixed << setprecision(1) << gdp << endl;",
      ask: "题目要保留几位小数？",
      yes: "两位。",
      no: "一位会输出 120.0。"
    }
  ],

  /* ---------------- J160 拉面馆 ---------------- */
  'J160': [
    {
      at: "long long profit = (b - a) * k * (r - c);",
      right: "long long profit = (b - a) * k * (r - c);",
      wrong: "long long profit = (a - b) * k * (r - c);",
      ask: "营业时长是关门时间减开门时间",
      yes: "b − a 才是时长。",
      no: "写成 a − b 得到负数，净利润也变负。"
    },
    {
      at: "long long profit = (b - a) * k * (r - c);",
      right: "long long profit = (b - a) * k * (r - c);",
      wrong: "long long profit = (b - a) * k * (r + c);",
      ask: "每斤赚多少？",
      yes: "售价减成本（r − c）。",
      no: "写成加就把成本当成赚的了。"
    },
    {
      at: "long long profit = (b - a) * k * (r - c);",
      right: "long long profit = (b - a) * k * (r - c);",
      wrong: "long long profit = (b - a) * (r - c);",
      ask: "每小时用多少斤面粉？这个要不要乘？",
      yes: "要乘 k（每小时 k 斤）。",
      no: "漏了 k，样例会输出 60（正确 300）。"
    },
    {
      at: "long long a, b, k, r, c;",
      right: "long long a, b, k, r, c;",
      wrong: "int a, b, k, r, c;",
      ask: "三个数相乘可能很大，用哪种盒子？",
      yes: "long long 保险。",
      no: "int 可能溢出。"
    },
    {
      at: "cout << profit << endl;",
      right: "cout << profit << endl;",
      wrong: "cout << b - a << endl;",
      ask: "最后输出什么？",
      yes: "输出净利润 profit。",
      no: "输出 b − a 是营业时长。"
    }
  ],

  /* ---------------- J161 台式烤香肠 ---------------- */
  'J161': [
    {
      at: "long long t1 = (k / b) * a * c;",
      right: "long long t1 = (k / b) * a * c;",
      wrong: "long long t1 = (k * b) * a * c;",
      ask: "钱能买几包？",
      yes: "钱除以每包价（k / b）。",
      no: "写成乘，包数就变成天文数字了。"
    },
    {
      at: "long long t1 = (k / b) * a * c;",
      right: "long long t1 = (k / b) * a * c;",
      wrong: "long long t1 = (k / a) * b * c;",
      ask: "「包数」是钱除每包价，还是除每包根数？",
      yes: "钱 ÷ 每包价 = 包数。",
      no: "除以根数就完全不对了。"
    },
    {
      at: "long long t1 = (k / b) * a * c;",
      right: "long long t1 = (k / b) * a * c;",
      wrong: "long long t1 = (k / b) * a;",
      ask: "每根的美味程度要不要乘？",
      yes: "包数 × 每包根数 × 每根美味。",
      no: "漏了 c，美味总分就不对。"
    },
    {
      at: "if (t1 > t2) cout << t1 << endl;",
      right: "if (t1 > t2) cout << t1 << endl;",
      wrong: "if (t1 < t2) cout << t1 << endl;",
      ask: "要美味程度之和最大，该输出哪个？",
      yes: "谁大输出谁。",
      no: "条件写反，样例会输出 240（正确 600）。"
    },
    {
      at: "cin >> d >> e >> f;",
      right: "cin >> d >> e >> f;",
      wrong: "cin >> e >> d >> f;",
      ask: "B 牌三样是「每包根数、每包价、每根美味」，顺序能换吗？",
      yes: "d、e、f 一一对应。",
      no: "换成 e、d 就把价钱当根数了。"
    }
  ],

  /* ---------------- J162 降雨量 ---------------- */
  'J162': [
    {
      at: "if (h == 1) {",
      right: "if (h == 1) {",
      wrong: "if (h == 24) {",
      ask: "什么时候才输出第二行（短时强降雨的判断）？",
      yes: "只有 h == 1（1 小时）才判断。",
      no: "写成 24 正好反了；样例 h = 24 会多输出一行。"
    },
    {
      at: "if (x < 10) cout << \"Drizzle\" << endl;",
      right: "if (x < 10) cout << \"Drizzle\" << endl;",
      wrong: "if (x <= 10) cout << \"Drizzle\" << endl;",
      ask: "正好 10 毫米算小雨还是中雨？",
      yes: "题目说「小于 10」是小雨，10 算中雨。",
      no: "写成 <= 10，10 毫米会输出 Drizzle。"
    },
    {
      at: "else if (x < 25) cout << \"Moderate Rain\" << endl;",
      right: "else if (x < 25) cout << \"Moderate Rain\" << endl;",
      wrong: "else if (x <= 25) cout << \"Moderate Rain\" << endl;",
      ask: "正好 25 毫米算中雨还是大雨？",
      yes: "25 算大雨（「大于等于 25」）。",
      no: "写成 <= 25，25 毫米会输出 Moderate Rain。"
    },
    {
      at: "if (x >= 20) cout << \"YES\" << endl;",
      right: "if (x >= 20) cout << \"YES\" << endl;",
      wrong: "if (x > 20) cout << \"YES\" << endl;",
      ask: "「1 小时降雨量大于等于 20」正好 20 算不算？",
      yes: "题目说大于等于 20，带等号。",
      no: "写成 > 20，正好 20 毫米会输出 NO。"
    },
    {
      at: "else cout << \"Torrential Rain\" << endl;",
      right: "else cout << \"Torrential Rain\" << endl;",
      wrong: "else cout << \"Torrential rain\" << endl;",
      ask: "暴雨的英文怎么写？",
      yes: "Torrential Rain，两个词首字母都大写。",
      no: "rain 小写和题目不符。"
    }
  ]

});
