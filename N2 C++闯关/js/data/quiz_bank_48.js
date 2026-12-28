/* ============================================================
   手写的「代码填空」练习 —— 第 48 批（J248–J252）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J248 蛋挞烤制 ---------------- */
  'J248': [
    {
      at: "long long V = Vegg * e + Vmilk * m;",
      right: "long long V = Vegg * e + Vmilk * m;",
      wrong: "long long V = Vegg * m + Vmilk * e;",
      ask: "鸡蛋那部分用哪个数量？",
      yes: "鸡蛋体积 × 鸡蛋个数（Vegg * e）。",
      no: "乘错个数，体积就不对了。"
    },
    {
      at: "long long V = Vegg * e + Vmilk * m;",
      right: "long long V = Vegg * e + Vmilk * m;",
      wrong: "long long V = Vegg + Vmilk;",
      ask: "要乘个数，不能只加体积",
      yes: "体积乘个数再相加。",
      no: "只加体积，10 个鸡蛋也算成 1 个。"
    },
    {
      at: "long long tart = (V + Vtart - 1) / Vtart;",
      right: "long long tart = (V + Vtart - 1) / Vtart;",
      wrong: "long long tart = V / Vtart;",
      ask: "剩下的液不够一皮也算一个，怎么算？",
      yes: "先加 Vtart−1 再除以 Vtart（向上取整）。",
      no: "直接除会少算最后一个蛋挞。"
    },
    {
      at: "cout << (tart + t - 1) / t << endl;",
      right: "cout << (tart + t - 1) / t << endl;",
      wrong: "cout << tart / t << endl;",
      ask: "最后一批不满也算一批",
      yes: "向上取整：(tart + t − 1) / t。",
      no: "直接除，11 个蛋挞、每批 5 个会算成 2 批（正确 3 批）。"
    },
    {
      at: "cin >> Vegg >> Vmilk >> Vtart >> e >> m >> t;",
      right: "cin >> Vegg >> Vmilk >> Vtart >> e >> m >> t;",
      wrong: "cin >> Vegg >> Vmilk >> Vtart >> m >> e >> t;",
      ask: "第二行是「鸡蛋个数、牛奶瓶数、每批几个」",
      yes: "按顺序读 e、m、t。",
      no: "e 和 m 换位，数量就串了。"
    }
  ],

  /* ---------------- J249 地铁环线 ---------------- */
  'J249': [
    {
      at: "long long cw = (y - x + n) % n;",
      right: "long long cw = (y - x + n) % n;",
      wrong: "long long cw = (x - y + n) % n;",
      ask: "从 x 顺时针走到 y，差是谁减谁？",
      yes: "y − x。",
      no: "反着减算的是逆时针；样例会输出 Counter-clockwise Loop。"
    },
    {
      at: "long long cw = (y - x + n) % n;",
      right: "long long cw = (y - x + n) % n;",
      wrong: "long long cw = (y - x) % n;",
      ask: "y 比 x 小时差是负数，为什么要先加 n？",
      yes: "先加 n 再取余，保证结果在 0~n−1。",
      no: "不加 n 会得到负数，比较就错了。"
    },
    {
      at: "long long ccw = n - cw;",
      right: "long long ccw = n - cw;",
      wrong: "long long ccw = n + cw;",
      ask: "逆时针的站数怎么算？",
      yes: "一整圈减顺时针（n − cw）。",
      no: "写成加就超过一圈了。"
    },
    {
      at: "if (cw < ccw) cout << \"Clockwise Loop\" << endl;",
      right: "if (cw < ccw) cout << \"Clockwise Loop\" << endl;",
      wrong: "if (cw > ccw) cout << \"Clockwise Loop\" << endl;",
      ask: "什么时候走内环（顺时针）？",
      yes: "顺时针站数更少的时候。",
      no: "条件写反，样例会输出 Counter-clockwise Loop。"
    },
    {
      at: "else cout << \"\\\"Wonderful\\\"\" << endl;",
      right: "else cout << \"\\\"Wonderful\\\"\" << endl;",
      wrong: "else cout << \"Wonderful\" << endl;",
      ask: "题目要求连双引号一起输出",
      yes: "要输出 \"Wonderful\"（含引号）。",
      no: "少了引号就和题目要求不符。"
    }
  ],

  /* ---------------- J250 瓶盖换现金券 ---------------- */
  'J250': [
    {
      at: "int cnt = n / a;",
      right: "int cnt = n / a;",
      wrong: "int cnt = n % a;",
      ask: "能换几张券，用除还是取余？",
      yes: "每 a 个换一张，整除得张数。",
      no: "取余是剩下的瓶盖数。"
    },
    {
      at: "int cnt = n / a;",
      right: "int cnt = n / a;",
      wrong: "int cnt = n * a;",
      ask: "瓶盖数和每张用量是除还是乘？",
      yes: "除（能分几份）。",
      no: "写成乘，张数就大得离谱。"
    },
    {
      at: "cout << cnt * 5 << \" \" << n % a << endl;",
      right: "cout << cnt * 5 << \" \" << n % a << endl;",
      wrong: "cout << cnt << \" \" << n % a << endl;",
      ask: "一张券值几元？",
      yes: "5 元，所以要乘 5。",
      no: "不乘 5，会输出 3 1（正确 15 1）。"
    },
    {
      at: "cout << cnt * 5 << \" \" << n % a << endl;",
      right: "cout << cnt * 5 << \" \" << n % a << endl;",
      wrong: "cout << cnt * 5 << \" \" << n / a << endl;",
      ask: "第二项是剩余瓶盖数",
      yes: "n % a。",
      no: "写成 n / a 是张数，不是剩下的。"
    },
    {
      at: "cout << cnt * 5 << \" \" << n % a << endl;",
      right: "cout << cnt * 5 << \" \" << n % a << endl;",
      wrong: "cout << n % a << \" \" << cnt * 5 << endl;",
      ask: "先报钱还是先报剩余瓶盖？",
      yes: "题目要「钱 剩下」，钱在前。",
      no: "顺序反了。"
    }
  ],

  /* ---------------- J251 长方形 ---------------- */
  'J251': [
    {
      at: "int b = S / a;",
      right: "int b = S / a;",
      wrong: "int b = S % a;",
      ask: "已知面积和长，宽怎么求？",
      yes: "面积除以长（S / a）。",
      no: "取余是另一回事；4 24 会得 0，周长变 8。"
    },
    {
      at: "int b = S / a;",
      right: "int b = S / a;",
      wrong: "int b = a / S;",
      ask: "谁除谁？",
      yes: "面积除以长。",
      no: "反着除，4 / 24 得 0。"
    },
    {
      at: "cout << 2 * (a + b) << endl;",
      right: "cout << 2 * (a + b) << endl;",
      wrong: "cout << a + b << endl;",
      ask: "周长公式是 2 × (长 + 宽)",
      yes: "要乘 2。",
      no: "不乘 2 就是半周长。"
    },
    {
      at: "cout << 2 * (a + b) << endl;",
      right: "cout << 2 * (a + b) << endl;",
      wrong: "cout << 2 * a + b << endl;",
      ask: "括号不能省",
      yes: "2 * (a + b)。",
      no: "少了括号只把长乘了 2；样例会输出 12（正确 20）。"
    },
    {
      at: "cout << 2 * (a + b) << endl;",
      right: "cout << 2 * (a + b) << endl;",
      wrong: "cout << 2 * (a * b) << endl;",
      ask: "周长里是「长加宽」还是「长乘宽」？",
      yes: "是加。",
      no: "写成乘就变成 2 倍面积了。"
    }
  ],

  /* ---------------- J252 图书馆里的老鼠 ---------------- */
  'J252': [
    {
      at: "int eaten = (y + x - 1) / x;",
      right: "int eaten = (y + x - 1) / x;",
      wrong: "int eaten = y / x;",
      ask: "啃了一半的那本也算被毁掉",
      yes: "向上取整：(y + x − 1) / x。",
      no: "直接除会少算；10 本、2 小时一本、3 小时会输出 9（正确 8）。"
    },
    {
      at: "int eaten = (y + x - 1) / x;",
      right: "int eaten = (y + x - 1) / x;",
      wrong: "int eaten = (y + x) / x;",
      ask: "正好整除时会多算一本",
      yes: "加 x−1 而不是 x。",
      no: "加 x 会让正好啃完的情况多算一本。"
    },
    {
      at: "int eaten = (y + x - 1) / x;",
      right: "int eaten = (y + x - 1) / x;",
      wrong: "int eaten = y * x;",
      ask: "时间除以每本的时间，不是乘",
      yes: "除。",
      no: "写成乘，3 小时 2 小时一本会算成 6 本。"
    },
    {
      at: "cout << n - eaten << endl;",
      right: "cout << n - eaten << endl;",
      wrong: "cout << n + eaten << endl;",
      ask: "剩下的书 = 总数 − 被毁的",
      yes: "n − eaten。",
      no: "写成加，书反而变多了。"
    },
    {
      at: "cout << n - eaten << endl;",
      right: "cout << n - eaten << endl;",
      wrong: "cout << n - 1 << endl;",
      ask: "要被减掉的是「被毁的几本」",
      yes: "减 eaten。",
      no: "固定减 1 就只当毁了一本。"
    }
  ]

});
