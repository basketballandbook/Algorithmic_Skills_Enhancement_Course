/* ============================================================
   手写的「代码填空」练习 —— 第 26 批（J138–J142）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J138 教学楼 ---------------- */
  'J138': [
    {
      at: "if (n <= 3) {",
      right: "if (n <= 3) {",
      wrong: "if (n <= 5) {",
      ask: "几层以下，三栋楼都够高？",
      yes: "图书馆只有 3 层，所以 n <= 3 时三栋都能选。",
      no: "写成 5，4、5 层也会去跟三栋比；样例 n = 4 会输出 library。"
    },
    {
      at: "if (a < b && a < c) cout << \"library\" << endl;",
      right: "if (a < b && a < c) cout << \"library\" << endl;",
      wrong: "if (a < b || a < c) cout << \"library\" << endl;",
      ask: "要选人流量最小的那栋，要同时比另外两个都小吧？",
      yes: "两个都要小，用 &&。",
      no: "用 || 只要比其中一个少就选中，会选错。"
    },
    {
      at: "if (b < c) cout << \"comprehensive\" << endl;",
      right: "if (b < c) cout << \"comprehensive\" << endl;",
      wrong: "if (b > c) cout << \"comprehensive\" << endl;",
      ask: "只剩综合楼和艺术楼时，选人流量小的那栋",
      yes: "b 比 c 小就选综合楼。",
      no: "条件写反，样例 n = 4 会输出 art。"
    },
    {
      at: "} else if (n <= 5) {",
      right: "} else if (n <= 5) {",
      wrong: "} else if (n <= 4) {",
      ask: "4 层和 5 层是不是都只有两栋候选？",
      yes: "是，所以是 n <= 5。",
      no: "写成 <= 4，5 层会掉到最后一支，直接输出 art。"
    },
    {
      at: "if (b < c) cout << \"comprehensive\" << endl;",
      right: "if (b < c) cout << \"comprehensive\" << endl;",
      wrong: "if (b < c) cout << \"comprehensiv\" << endl;",
      ask: "这栋楼的英文怎么拼？",
      yes: "comprehensive，末尾有 e。",
      no: "少了 e，字符串和题目对不上。"
    }
  ],

  /* ---------------- J139 课桌 ---------------- */
  'J139': [
    {
      at: "long long s = 0;",
      right: "long long s = 0;",
      wrong: "long long s;",
      ask: "总体力从几开始攒？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "s = s + x + a;",
      right: "s = s + x + a;",
      wrong: "s = s + a;",
      ask: "换一次座位，花掉的体力是什么？",
      yes: "双方书数之和（x + a）。",
      no: "只加对方的书，漏了自己那摞。"
    },
    {
      at: "s = s + x + a;",
      right: "s = s + x + a;",
      wrong: "s = s + x;",
      ask: "自己那摞算不算？对方那摞算不算？",
      yes: "两边都要算。",
      no: "只加自己的书，对方的漏了。"
    },
    {
      at: "s = s + x + a;",
      right: "s = s + x + a;",
      wrong: "s = x + a;",
      ask: "每换一次，体力要累加吧？",
      yes: "要累加（s = s + …）。",
      no: "用 = 会覆盖，最后只剩最后一次的体力。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "要和 n 个同学换座位，循环转几圈？",
      yes: "n 圈。",
      no: "少换一次，样例会输出 15（正确 22）。"
    },
    {
      at: "cout << s << endl;",
      right: "cout << s << endl;",
      wrong: "cout << x << endl;",
      ask: "最后输出什么？",
      yes: "输出总体力 s。",
      no: "输出 x 就是自己原来的书数。"
    }
  ],

  /* ---------------- J140 教室 ---------------- */
  'J140': [
    {
      at: "int n, m, a, b, c, total = 0;",
      right: "int n, m, a, b, c, total = 0;",
      wrong: "int n, m, a, b, c, total;",
      ask: "总人数一开始要是几？",
      yes: "0，后面一柜一柜往上加。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "total = total + a * b * c;",
      right: "total = total + a * b * c;",
      wrong: "total = total + a + b + c;",
      ask: "第 i 个柜子有几个同学？",
      yes: "三样连乘：a × b × c。",
      no: "写成加就完全不是人数了。"
    },
    {
      at: "int rows = total / m;",
      right: "int rows = total / m;",
      wrong: "int rows = total % m;",
      ask: "能装满几排，用除还是取余？",
      yes: "整除（total / m）。",
      no: "取余得到的是剩下的几张，不是排数。"
    },
    {
      at: "int rest = total % m;",
      right: "int rest = total % m;",
      wrong: "int rest = total / m;",
      ask: "最后一排有几张，用除还是取余？",
      yes: "取余（total % m）。",
      no: "整除得到的是排数。"
    },
    {
      at: "else rows++;",
      right: "else rows++;",
      wrong: "else rows = rows;",
      ask: "有剩的几张，排数要不要加一？",
      yes: "剩下的另成一排，所以 rows++。",
      no: "不加就少算一排；样例会输出 6 2（正确 7 2）。"
    },
    {
      at: "cout << rows << \" \" << rest << endl;",
      right: "cout << rows << \" \" << rest << endl;",
      wrong: "cout << rest << \" \" << rows << endl;",
      ask: "先输出排数还是末排张数？",
      yes: "先排数，再末排张数。",
      no: "顺序反了，样例会输出 2 7。"
    }
  ],

  /* ---------------- J141 信 ---------------- */
  'J141': [
    {
      at: "long long cur = 0, best = 0;",
      right: "long long cur = 0, best = 0;",
      wrong: "long long cur = 0, best;",
      ask: "「最高惊喜值」一开始是几？",
      yes: "0。",
      no: "没给初值，里面是随机数，比出来的最高值是乱的。"
    },
    {
      at: "if (gift > 0) {",
      right: "if (gift > 0) {",
      wrong: "if (gift >= 0) {",
      ask: "什么算「有礼物」？",
      yes: "整封重量比信封加信纸重，也就是 gift > 0。",
      no: "写成 >= 0，没礼物（刚好相等）的信也会被算成有礼物。"
    },
    {
      at: "cg++;",
      right: "cg++;",
      wrong: "cg = 1;",
      ask: "又拆到一封有礼物的，连着几封怎么记？",
      yes: "在原来基础上加 1。",
      no: "每次赋 1，永远数不到 2 封以上。"
    },
    {
      at: "cn = 0;",
      right: "cn = 0;",
      wrong: "cn++;",
      ask: "拆到有礼物的信时，「连着没礼物」的计数怎么办？",
      yes: "断了，要清零。",
      no: "写成加一，连击就接不上了。"
    },
    {
      at: "if (cn >= b) cur = cur / 2;",
      right: "if (cn >= b) cur = cur / 2;",
      wrong: "if (cn >= b) cur = cur * 2;",
      ask: "连着很多封没礼物，惊喜值该减半还是翻倍？",
      yes: "每拆一封没礼物的，惊喜值减半（除以 2）。",
      no: "写成乘 2 正好反了。"
    },
    {
      at: "if (cur > best) best = cur;",
      right: "if (cur > best) best = cur;",
      wrong: "best = cur;",
      ask: "「出现过的最高值」怎么记？",
      yes: "比当前最高还高才更新。",
      no: "每次都覆盖，最后 best 就变成最终值了。"
    }
  ],

  /* ---------------- J142 幸运数字 ---------------- */
  'J142': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt;",
      ask: "个数从几开始数？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "int t = x, s1 = 0, s2 = 0;",
      right: "int t = x, s1 = 0, s2 = 0;",
      wrong: "int t = x, s1 = 0, s2 = 1;",
      ask: "两个和一开始都是几？",
      yes: "都是 0，一位一位往上加。",
      no: "s2 从 1 开始，两堆永远对不上。"
    },
    {
      at: "s1 = s1 + t % 10;",
      right: "s1 = s1 + t % 10;",
      wrong: "s1 = s1 + t / 10;",
      ask: "这一位是「末位数字」还是「去掉末位后的数」？",
      yes: "末位数字：t % 10。",
      no: "取商就不是一位数字了。"
    },
    {
      at: "s2 = s2 + t % 10;",
      right: "s2 = s2 + t % 10;",
      wrong: "s1 = s1 + t % 10;",
      ask: "隔一位的那位该加进哪个和？",
      yes: "加进第二个和 s2。",
      no: "又加进 s1，等于奇数位被算了两次。"
    },
    {
      at: "if (s1 == s2) cnt++;",
      right: "if (s1 == s2) cnt++;",
      wrong: "if (s1 != s2) cnt++;",
      ask: "什么才叫幸运数字？",
      yes: "两堆和相同（s1 == s2）。",
      no: "写成不等就反了。"
    },
    {
      at: "cout << cnt << endl;",
      right: "cout << cnt << endl;",
      wrong: "cout << b << endl;",
      ask: "最后输出什么？",
      yes: "区间里幸运数字的个数 cnt。",
      no: "输出 b 就是区间右端点。"
    }
  ]

});
