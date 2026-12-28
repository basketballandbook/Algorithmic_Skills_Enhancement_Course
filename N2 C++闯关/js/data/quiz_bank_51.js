/* ============================================================
   手写的「代码填空」练习 —— 第 51 批（J264–J269，N2 收官）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J264 烤秋刀鱼 ---------------- */
  'J264': [
    {
      at: "int s = (m - k) / (2 * k);",
      right: "int s = (m - k) / (2 * k);",
      wrong: "int s = (m - k) / k;",
      ask: "两面各烤 k×s 分钟，一共是 2k×s",
      yes: "除以 2k。",
      no: "只除以 k，3 9 会算出 2（正确 1）。"
    },
    {
      at: "int s = (m - k) / (2 * k);",
      right: "int s = (m - k) / (2 * k);",
      wrong: "int s = m / (2 * k);",
      ask: "烤完还要等 k 分钟，这段时间要先扣掉",
      yes: "先 (m − k) 再除以 2k。",
      no: "不扣等待时间，算出来偏大。"
    },
    {
      at: "int s = (m - k) / (2 * k);",
      right: "int s = (m - k) / (2 * k);",
      wrong: "int s = (m + k) / (2 * k);",
      ask: "等待时间是加还是减？",
      yes: "从总时间里减掉（m − k）。",
      no: "写成加，3 9 会算出 2。"
    },
    {
      at: "int s = (m - k) / (2 * k);",
      right: "int s = (m - k) / (2 * k);",
      wrong: "int s = (m - 2 * k) / (2 * k);",
      ask: "只等一次 k 分钟，不是两次",
      yes: "扣 (m − k)。",
      no: "扣两次会把时间扣多，3 9 会算出 0。"
    },
    {
      at: "cin >> k >> m;",
      right: "cin >> k >> m;",
      wrong: "cin >> m >> k;",
      ask: "先给难度还是总时间？",
      yes: "先 k（难度），再 m（总时间）。",
      no: "读反了，3 9 会变成 k=9、m=3，算出 0。"
    }
  ],

  /* ---------------- J265 校园跑 ---------------- */
  'J265': [
    {
      at: "cout << n - a - b - c - d << endl;",
      right: "cout << n - a - b - c - d << endl;",
      wrong: "cout << n - a - b - c << endl;",
      ask: "四圈都要扣掉吧？",
      yes: "a、b、c、d 四圈都减。",
      no: "漏了 d，答案会变成 7。"
    },
    {
      at: "cout << n - a - b - c - d << endl;",
      right: "cout << n - a - b - c - d << endl;",
      wrong: "cout << a + b + c + d - n << endl;",
      ask: "是限时减掉四圈，还是四圈减限时？",
      yes: "n − 四圈总和。",
      no: "反着减是负数。"
    },
    {
      at: "cout << n - a - b - c - d << endl;",
      right: "cout << n - a - b - c - d << endl;",
      wrong: "cout << n - (a + b + c) << endl;",
      ask: "第五圈的时间要把前四圈全扣掉",
      yes: "四圈一个不落。",
      no: "少扣 d，答案会偏大。"
    },
    {
      at: "cout << n - a - b - c - d << endl;",
      right: "cout << n - a - b - c - d << endl;",
      wrong: "cout << n + a + b + c + d << endl;",
      ask: "是减还是加？",
      yes: "减（剩下多少时间）。",
      no: "写成加就变成 38 了。"
    },
    {
      at: "cin >> n >> a >> b >> c >> d;",
      right: "cin >> n >> a >> b >> c >> d;",
      wrong: "cin >> a >> n >> b >> c >> d;",
      ask: "第一个数是限时 n",
      yes: "先读 n。",
      no: "顺序错了，限时和第一圈互换。"
    }
  ],

  /* ---------------- J266 分糖果 ---------------- */
  'J266': [
    {
      at: "if (n < m * k) {",
      right: "if (n < m * k) {",
      wrong: "if (n > m * k) {",
      ask: "什么时候糖果不够分？",
      yes: "糖果数比需要的少（n < m × k）。",
      no: "条件写反，9 3 2 3 会输出 −1（正确 9）。"
    },
    {
      at: "if (n < m * k) {",
      right: "if (n < m * k) {",
      wrong: "if (n <= m * k) {",
      ask: "正好分完算「不够」吗？",
      yes: "正好分完是可以的，剩 0 颗、美味值之和 0。",
      no: "写成 <=，正好分完会输出 −1（正确 0）。"
    },
    {
      at: "cout << (n - m * k) * x << endl;",
      right: "cout << (n - m * k) * x << endl;",
      wrong: "cout << n - m * k << endl;",
      ask: "剩下糖果的美味值之和 = 剩下颗数 × 每颗美味值",
      yes: "要乘 x。",
      no: "不乘 x，样例会输出 3（正确 9）。"
    },
    {
      at: "cout << (n - m * k) * x << endl;",
      right: "cout << (n - m * k) * x << endl;",
      wrong: "cout << (n - m * k) + x << endl;",
      ask: "是乘还是加？",
      yes: "乘。",
      no: "写成加，样例会输出 6。"
    },
    {
      at: "cin >> n >> x >> m >> k;",
      right: "cin >> n >> x >> m >> k;",
      wrong: "cin >> n >> x >> k >> m;",
      ask: "后两个是「人数、每人几个」",
      yes: "先 m（人数）再 k（每人几个）。",
      no: "两个换位，需要的糖果数就算错了。"
    }
  ],

  /* ---------------- J267 节奏时长 ---------------- */
  'J267': [
    {
      at: "int d = 60000 / n;",
      right: "int d = 60000 / n;",
      wrong: "int d = 1000 / n;",
      ask: "一分钟是多少毫秒？",
      yes: "60 秒 × 1000 = 60000 毫秒。",
      no: "写成 1000 就少算了 60 倍。"
    },
    {
      at: "int d = 60000 / n;",
      right: "int d = 60000 / n;",
      wrong: "int d = 60 / n;",
      ask: "单位是毫秒，不是秒",
      yes: "60000 / n。",
      no: "用 60 会算出 0。"
    },
    {
      at: "int h = d / 2;",
      right: "int h = d / 2;",
      wrong: "int h = d * 2;",
      ask: "短音符是普通音符的一半",
      yes: "除以 2。",
      no: "写成乘 2，短音符反而更长。"
    },
    {
      at: "cout << d << \" \" << d << \" \" << h << \" \" << h << \" \" << d << endl;",
      right: "cout << d << \" \" << d << \" \" << h << \" \" << h << \" \" << d << endl;",
      wrong: "cout << d << \" \" << h << \" \" << d << \" \" << h << \" \" << d << endl;",
      ask: "节奏是「长 长 短 短 长」",
      yes: "前两个都是 d，中间两个 h。",
      no: "顺序错了，时长就配错了音符。"
    },
    {
      at: "int d = 60000 / n;",
      right: "int d = 60000 / n;",
      wrong: "int d = 60000 * n;",
      ask: "n 是每分钟几个，时长要除",
      yes: "60000 / n。",
      no: "写成乘，150 会算出 9000000。"
    }
  ],

  /* ---------------- J268 汽车 ---------------- */
  'J268': [
    {
      at: "int fuel = k + 2 * b;",
      right: "int fuel = k + 2 * b;",
      wrong: "int fuel = k + b;",
      ask: "每多一名乘客多几升油？",
      yes: "多 2 升，所以 2 * b。",
      no: "写成 b 就少算了。"
    },
    {
      at: "int fuel = k + 2 * b;",
      right: "int fuel = k + 2 * b;",
      wrong: "int fuel = k * 2 + b;",
      ask: "基准油耗 k 只算一次，乘客按每人 2 升",
      yes: "k + 2 * b。",
      no: "写成 k*2 + b 就反了。"
    },
    {
      at: "int fuel = k + 2 * b;",
      right: "int fuel = k + 2 * b;",
      wrong: "int fuel = 2 * k + b;",
      ask: "谁是基准、谁是每人增量？",
      yes: "基准 k，每人 2 升。",
      no: "写反了，结果变成 17。"
    },
    {
      at: "int fuel = k + 2 * b;",
      right: "int fuel = k + 2 * b;",
      wrong: "int fuel = k - 2 * b;",
      ask: "乘客的油耗是加还是减？",
      yes: "加。",
      no: "写成减，结果变成 6。"
    },
    {
      at: "cin >> m >> b >> k;",
      right: "cin >> m >> b >> k;",
      wrong: "cin >> b >> m >> k;",
      ask: "三个数是「重量、乘客数、基准油耗」",
      yes: "先 m、b，再 k。",
      no: "m 和 b 换位，乘客数就错了。"
    }
  ],

  /* ---------------- J269 早餐结账 ---------------- */
  'J269': [
    {
      at: "int total = a * p + b * q;",
      right: "int total = a * p + b * q;",
      wrong: "int total = a * q + b * p;",
      ask: "面包价配面包数，牛奶价配牛奶数",
      yes: "a * p + b * q。",
      no: "配错了，样例会算出 22（正确 23）。"
    },
    {
      at: "int total = a * p + b * q;",
      right: "int total = a * p + b * q;",
      wrong: "int total = a + b + p + q;",
      ask: "要乘数量，不能只加",
      yes: "数量乘单价再相加。",
      no: "只加数字，14 不是总价。"
    },
    {
      at: "int total = a * p + b * q;",
      right: "int total = a * p + b * q;",
      wrong: "int total = a * p - b * q;",
      ask: "两笔钱是加还是减？",
      yes: "加。",
      no: "写成减，样例会算出 7。"
    },
    {
      at: "cout << total << endl << m - total << endl;",
      right: "cout << total << endl << m - total << endl;",
      wrong: "cout << total << endl << total - m << endl;",
      ask: "找零 = 付的钱 − 总价",
      yes: "m − total。",
      no: "反着减是负数。"
    },
    {
      at: "cout << total << endl << m - total << endl;",
      right: "cout << total << endl << m - total << endl;",
      wrong: "cout << m - total << endl << total << endl;",
      ask: "第一行是总价还是找零？",
      yes: "先总价，后找零。",
      no: "顺序反了。"
    }
  ]

});
