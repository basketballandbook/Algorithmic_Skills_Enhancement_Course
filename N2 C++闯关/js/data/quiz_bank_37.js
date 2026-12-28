/* ============================================================
   手写的「代码填空」练习 —— 第 37 批（J193–J197）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J193 CPU ---------------- */
  'J193': [
    {
      at: "int p = t - c;",
      right: "int p = t - c;",
      wrong: "int p = c - t;",
      ask: "线程比核心多出来的部分，是谁贡献的？",
      yes: "P 核每个多贡献 1 个线程，所以 P = t − c。",
      no: "反着减就是负数了。"
    },
    {
      at: "int p = t - c;",
      right: "int p = t - c;",
      wrong: "int p = t / c;",
      ask: "P 核数是差还是商？",
      yes: "是线程数减核心数。",
      no: "写成除法就不是核数了。"
    },
    {
      at: "int e = c - p;",
      right: "int e = c - p;",
      wrong: "int e = c + p;",
      ask: "E 核数 = 核心总数 − P 核数",
      yes: "c − p。",
      no: "写成加，E 核就比总核心数还多了。"
    },
    {
      at: "if (p >= 1 && e >= 0) cout << p << \" \" << e << endl;",
      right: "if (p >= 1 && e >= 0) cout << p << \" \" << e << endl;",
      wrong: "if (p >= 1 && e >= 0) cout << e << \" \" << p << endl;",
      ask: "先输出 P 核数还是 E 核数？",
      yes: "题目要 p e，P 在前。",
      no: "顺序反了，样例会输出 8 6。"
    },
    {
      at: "if (p >= 1 && e >= 0) cout << p << \" \" << e << endl;",
      right: "if (p >= 1 && e >= 0) cout << p << \" \" << e << endl;",
      wrong: "if (p >= 1 && e > 0) cout << p << \" \" << e << endl;",
      ask: "E 核可以没有吗？",
      yes: "题目说「E 核可以没有」，所以 e >= 0。",
      no: "写成 e > 0 就把只有 P 核的 CPU 判成 Error 了。"
    }
  ],

  /* ---------------- J194 搬砖 ---------------- */
  'J194': [
    {
      at: "long long h = n / 2;",
      right: "long long h = n / 2;",
      wrong: "long long h = n;",
      ask: "砖要平分成两份，一份是几块？",
      yes: "n / 2。",
      no: "不除以 2 就按总数算了。"
    },
    {
      at: "long long hand = h * a;",
      right: "long long hand = h * a;",
      wrong: "long long hand = h + a;",
      ask: "全手搬要花多少体力？",
      yes: "块数乘每块的体力（h * a）。",
      no: "写成加就没有单价的意思了。"
    },
    {
      at: "long long mix = h / k * b + h % k * a;",
      right: "long long mix = h / k * b + h % k * a;",
      wrong: "long long mix = h / k * a + h % k * b;",
      ask: "装车那部分按哪个单价？零头手搬按哪个？",
      yes: "整趟按推车价 b，零头按手搬价 a。",
      no: "两个单价弄反了，混着搬的钱就算错。"
    },
    {
      at: "long long ans = 2 * best;",
      right: "long long ans = 2 * best;",
      wrong: "long long ans = best;",
      ask: "best 是一份的体力，题目要几份？",
      yes: "两份，所以要乘 2。",
      no: "只算一份，样例会输出 6（正确 12）。"
    },
    {
      at: "if (n % 2 == 1) ans = -1;",
      right: "if (n % 2 == 1) ans = -1;",
      wrong: "if (n % 2 == 0) ans = -1;",
      ask: "什么时候分不均？",
      yes: "n 是奇数的时候。",
      no: "条件写反，样例会输出 −1。"
    }
  ],

  /* ---------------- J195 放生鱼豆腐 ---------------- */
  'J195': [
    {
      at: "long long total = 0;",
      right: "long long total = 0;",
      wrong: "long long total;",
      ask: "总罚金从几开始攒？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "else if (x <= 100) total = total + 10 * a + (x - 10) * b;",
      right: "else if (x <= 100) total = total + 10 * a + (x - 10) * b;",
      wrong: "else if (x <= 100) total = total + 10 * a + (x - 10) * a;",
      ask: "超过 10 千克的那部分按哪个价？",
      yes: "按第二档 b。",
      no: "写成 a 就全都按最便宜的价了。"
    },
    {
      at: "else if (x <= 100) total = total + 10 * a + (x - 10) * b;",
      right: "else if (x <= 100) total = total + 10 * a + (x - 10) * b;",
      wrong: "else if (x <= 100) total = total + 10 * b + (x - 10) * b;",
      ask: "头 10 千克按哪个价？",
      yes: "第一档 a。",
      no: "写成 b 就把第一档的价搞错了。"
    },
    {
      at: "else total = total + 10 * a + 90 * b + (x - 100) * c;",
      right: "else total = total + 10 * a + 90 * b + (x - 100) * c;",
      wrong: "else total = total + 10 * a + 100 * b + (x - 100) * c;",
      ask: "10 到 100 千克这一段有多长？",
      yes: "90 千克（100 − 10）。",
      no: "写成 100 就多算了 10 千克。"
    },
    {
      at: "else total = total + 10 * a + 90 * b + (x - 100) * c;",
      right: "else total = total + 10 * a + 90 * b + (x - 100) * c;",
      wrong: "else total = total + 10 * a + 90 * b + (x - 100) * b;",
      ask: "超过 100 千克的那部分按哪个价？",
      yes: "第三档 c。",
      no: "写成 b 就少收了。"
    }
  ],

  /* ---------------- J196 彩灯装饰 ---------------- */
  'J196': [
    {
      at: "for (int s = 1; s <= n - i; s++) cout << \" \";",
      right: "for (int s = 1; s <= n - i; s++) cout << \" \";",
      wrong: "for (int s = 1; s <= n; s++) cout << \" \";",
      ask: "第 i 行左边空几格？",
      yes: "n − i 格（越往下越靠左）。",
      no: "写成 n，每行都空同样多，三角形就歪了。"
    },
    {
      at: "int sq = 1, root = 1;",
      right: "int sq = 1, root = 1;",
      wrong: "int sq = 0, root = 1;",
      ask: "每行第一个平方位置是几？",
      yes: "1（1 = 1²）。",
      no: "写成 0 就永远撞不上，全是 #。"
    },
    {
      at: "if (j == sq) {",
      right: "if (j == sq) {",
      wrong: "if (j != sq) {",
      ask: "什么时候把 # 换成 !？",
      yes: "位置正好是平方数（j == sq）。",
      no: "条件写反，变成除了平方位全是感叹号。"
    },
    {
      at: "sq = root * root;",
      right: "sq = root * root;",
      wrong: "sq = root * 2;",
      ask: "下一个平方位置怎么算？",
      yes: "根的平方（root * root）。",
      no: "写成两倍就不是平方数了。"
    },
    {
      at: "for (int j = 1; j <= 2 * i - 1; j++) {",
      right: "for (int j = 1; j <= 2 * i - 1; j++) {",
      wrong: "for (int j = 1; j <= 2 * i; j++) {",
      ask: "第 i 行有几个 #？",
      yes: "2i − 1 个。",
      no: "写成 2i 每行多一个，就不是等腰三角形了。"
    },
    {
      at: "else cout << \"#\";",
      right: "else cout << \"#\";",
      wrong: "else cout << \"!\";",
      ask: "不是平方位的地方打什么？",
      yes: "打井号 #。",
      no: "打感叹号就全变了。"
    }
  ],

  /* ---------------- J197 灵活控分 ---------------- */
  'J197': [
    {
      at: "double s = a / 10.0;",
      right: "double s = a / 10.0;",
      wrong: "double s = a / 10;",
      ask: "a 除以 10 要留小数吗？",
      yes: "要除以 10.0，才是小数除法。",
      no: "除以 10 是整除；a = 65 时 6.5 会变成 6，答案就小了。"
    },
    {
      at: "int ans = ceil(s * s);",
      right: "int ans = ceil(s * s);",
      wrong: "int ans = ceil(s);",
      ask: "要把 (a/10) 怎么样才对？",
      yes: "平方以后再向上取整。",
      no: "写成只取一次整，60 分会算出 6。"
    },
    {
      at: "int ans = ceil(s * s);",
      right: "int ans = ceil(s * s);",
      wrong: "int ans = ceil(s * 10);",
      ask: "该平方的是 s，不是乘 10",
      yes: "s * s 再 ceil。",
      no: "写成 s * 10，60 分会算出 60。"
    },
    {
      at: "int ans = ceil(s * s);",
      right: "int ans = ceil(s * s);",
      wrong: "int ans = floor(s * s);",
      ask: "题目里是向下取整还是向上取整？",
      yes: "要保证 ⌊10√x⌋ ≥ a，倒推时要用 ceil 往上凑。",
      no: "用 floor 会在不是整平方时少 1 分。"
    },
    {
      at: "cout << ans << endl;",
      right: "cout << ans << endl;",
      wrong: "cout << a << endl;",
      ask: "最后输出什么？",
      yes: "最少要考的卷面分 ans。",
      no: "输出 a 就是要求达到的分数。"
    }
  ]

});
