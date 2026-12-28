/* ============================================================
   手写的「代码填空」练习 —— 第 29 批（J153–J157）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J153 Three-View Projection ---------------- */
  'J153': [
    {
      at: "int a[40005] = {}, front[205] = {}, left[205] = {};",
      right: "int a[40005] = {}, front[205] = {}, left[205] = {};",
      wrong: "int a[40005], front[205], left[205];",
      ask: "两张小表一开始要不要全填 0？",
      yes: "要，没放方块的位置得是 0。",
      no: "没清零，里面是随机数，三视图全是乱的。"
    },
    {
      at: "cin >> a[(x - 1) * m + y - 1];",
      right: "cin >> a[(x - 1) * m + y - 1];",
      wrong: "cin >> a[(x - 1) * n + y - 1];",
      ask: "每行有 m 个格子，编号该乘 m 还是乘 n？",
      yes: "第 x 行的开头是 (x−1)×m，行宽是 m。",
      no: "乘 n 就把行宽当成 n 了，读进来的位置全乱。"
    },
    {
      at: "front[x] = 1;",
      right: "front[x] = 1;",
      wrong: "front[y] = 1;",
      ask: "正视图是按行还是按列记的？",
      yes: "正视图是从前往后看，一条竖条对应一行 x。",
      no: "记到 y 上就把行和列搞混了。"
    },
    {
      at: "left[y] = 1;",
      right: "left[y] = 1;",
      wrong: "left[x] = 1;",
      ask: "左视图是按行还是按列记的？",
      yes: "左视图从左往右看，一条横排对应一列 y。",
      no: "记到 x 上就串行了。"
    },
    {
      at: "for (int y = m; y >= 1; y--) {",
      right: "for (int y = m; y >= 1; y--) {",
      wrong: "for (int y = 1; y <= m; y++) {",
      ask: "左视图要「自后至前」，从哪一头说起？",
      yes: "从最后一条横排（y = m）往回数。",
      no: "从 y = 1 开始就是正着念了，顺序反了。"
    },
    {
      at: "cout << a[(x - 1) * m + y - 1];",
      right: "cout << a[(x - 1) * m + y - 1];",
      wrong: "cout << a[(y - 1) * n + x - 1];",
      ask: "俯视图要按原表的位置取数，编号还是 (x−1)×m + y−1",
      yes: "行宽是 m，所以还是乘 m。",
      no: "写成乘 n 就取错格子了。"
    }
  ],

  /* ---------------- J154 四个人的排名 ---------------- */
  'J154': [
    {
      at: "int s = a + b + c + d;",
      right: "int s = a + b + c + d;",
      wrong: "int s = a + b + c;",
      ask: "四个人，四个人人都要加吗？",
      yes: "a、b、c、d 四个都加。",
      no: "漏了 d，和就偏小。"
    },
    {
      at: "int s = a + b + c + d;",
      right: "int s = a + b + c + d;",
      wrong: "int s = a * b * c * d;",
      ask: "题目说的是「排名加起来」",
      yes: "是相加，不是相乘。",
      no: "相乘会得到一个很大的数，一定判成 lose。"
    },
    {
      at: "if (s < 51) cout << \"Rabbit wins\" << endl;",
      right: "if (s < 51) cout << \"Rabbit wins\" << endl;",
      wrong: "if (s > 51) cout << \"Rabbit wins\" << endl;",
      ask: "什么情况是 Rabbit wins？",
      yes: "四个排名之和小于 51。",
      no: "条件写反，1 2 3 4 会输出 Rabbit lose。"
    },
    {
      at: "if (s < 51) cout << \"Rabbit wins\" << endl;",
      right: "if (s < 51) cout << \"Rabbit wins\" << endl;",
      wrong: "if (s < 51) cout << \"Rabbit lose\" << endl;",
      ask: "小于 51 该说哪句？",
      yes: "Rabbit wins。",
      no: "两句说反了。"
    },
    {
      at: "else cout << \"Rabbit lose\" << endl;",
      right: "else cout << \"Rabbit lose\" << endl;",
      wrong: "else cout << \"Rabbit wins\" << endl;",
      ask: "和不小于 51 时输出什么？",
      yes: "Rabbit lose。",
      no: "两句都写 wins，那永远是 wins。"
    }
  ],

  /* ---------------- J155 小粉兔喜欢下象棋吗 ---------------- */
  'J155': [
    {
      at: "int dy[8] = {1, -1, 2, -2, 2, -2, 1, -1};",
      right: "int dy[8] = {1, -1, 2, -2, 2, -2, 1, -1};",
      wrong: "int dy[8] = {-1, 1, -2, 2, -2, 2, -1, 1};",
      ask: "马走日的八个竖方向，符号弄反了会怎样？",
      yes: "八个方向里正负都要有，但必须和 dx 配成日字。",
      no: "符号整体反过来，落点就全错位了。"
    },
    {
      at: "if (x < 1 || x > 10 || y < 1 || y > 9) continue;",
      right: "if (x < 1 || x > 10 || y < 1 || y > 9) continue;",
      wrong: "if (x < 1 || x > 9 || y < 1 || y > 9) continue;",
      ask: "棋盘是几行几列？",
      yes: "10 行 9 列，行的上界是 10。",
      no: "写成 9 就把第 10 行当成出界了。"
    },
    {
      at: "if (x < 1 || x > 10 || y < 1 || y > 9) continue;",
      right: "if (x < 1 || x > 10 || y < 1 || y > 9) continue;",
      wrong: "if (x < 1 || x > 10 || y < 1 || y > 10) continue;",
      ask: "列只有 9 列，上界是多少？",
      yes: "列的上界是 9。",
      no: "写成 10 就把棋盘外面的格子当成能走了。"
    },
    {
      at: "if (a * a + b * b == 5 && c * c + d * d == 5) ok = true;",
      right: "if (a * a + b * b == 5 && c * c + d * d == 5) ok = true;",
      wrong: "if (a * a + b * b == 5 || c * c + d * d == 5) ok = true;",
      ask: "要同时攻击到帅和车，两个条件怎么连？",
      yes: "两个都要满足，用 &&。",
      no: "用 || 只要威胁到其中一个就算，判错了。"
    },
    {
      at: "if (a * a + b * b == 5 && c * c + d * d == 5) ok = true;",
      right: "if (a * a + b * b == 5 && c * c + d * d == 5) ok = true;",
      wrong: "if (a * a + b * b == 4 && c * c + d * d == 4) ok = true;",
      ask: "马能攻击到的格子，平方和是多少？",
      yes: "1² + 2² = 5。",
      no: "写成 4 就不是马步了。"
    },
    {
      at: "if (ok) cout << \"Yes\" << endl;",
      right: "if (ok) cout << \"Yes\" << endl;",
      wrong: "if (ok) cout << \"yes\" << endl;",
      ask: "题目要输出什么？",
      yes: "首字母大写 Yes。",
      no: "小写 yes 不对。"
    }
  ],

  /* ---------------- J156 小粉兔做麻辣兔头 ---------------- */
  'J156': [
    {
      at: "int n, p, sum = 0;",
      right: "int n, p, sum = 0;",
      wrong: "int n, p, sum;",
      ask: "总辣度从几开始加？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "int o = p + 1;",
      right: "int o = p + 1;",
      wrong: "int o = p - 1;",
      ask: "1 的对面是 2，那奇数面的对面怎么算？",
      yes: "奇数面（1、3、5）对面是 p + 1。",
      no: "写成 p − 1，1 的对面就变成 0 了。"
    },
    {
      at: "if (p % 2 == 0) o = p - 1;",
      right: "if (p % 2 == 0) o = p - 1;",
      wrong: "if (p % 2 == 0) o = p + 1;",
      ask: "偶数面（2、4、6）的对面怎么算？",
      yes: "偶数面对应是 p − 1。",
      no: "写成加，2 的对面就变成 3 了。"
    },
    {
      at: "sum = sum + 21 - p - o;",
      right: "sum = sum + 21 - p - o;",
      wrong: "sum = sum + 21 + p + o;",
      ask: "每颗骰子只暴露四个侧面，怎么算？",
      yes: "六个面总共 21，减掉上面和下面两面。",
      no: "写成加就把上下两面也加进去了。"
    },
    {
      at: "cout << sum + p << endl;",
      right: "cout << sum + p << endl;",
      wrong: "cout << sum << endl;",
      ask: "骰子塔最顶上那一面也要算，用谁的 p？",
      yes: "循环结束后 p 就是最上面那颗的顶面，要加上。",
      no: "忘了加塔尖，样例会输出 84（正确 90）。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "一共 n 颗骰子，循环几圈？",
      yes: "n 圈。",
      no: "少算一颗，而且最后的 p 也不是塔尖那颗了。"
    }
  ],

  /* ---------------- J157 小粉兔的挂科与压力 ---------------- */
  'J157': [
    {
      at: "long long bestT = c * n, bestK = 0, m = 0;",
      right: "long long bestT = c * n, bestK = 0, m = 0;",
      wrong: "long long bestT = 0, bestK = 0, m = 0;",
      ask: "k = 0（一科都不准备）时压力是多少？",
      yes: "最大值算 0，压力 = c × n。",
      no: "从 0 开始就没有比它更小的了，永远不更新。"
    },
    {
      at: "if (x > m) m = x;",
      right: "if (x > m) m = x;",
      wrong: "if (x < m) m = x;",
      ask: "要的是前 k 科的最大值，怎么更新？",
      yes: "碰到更大的才换（x > m）。",
      no: "写成小于号，m 永远是 0，压力算错（样例输出 3 0）。"
    },
    {
      at: "long long t = m + c * (n - k);",
      right: "long long t = m + c * (n - k);",
      wrong: "long long t = m + c * k;",
      ask: "压力公式里欠的是「剩下没准备」的科数吧？",
      yes: "是 n − k 科。",
      no: "写成 k 正好反了。"
    },
    {
      at: "if (t < bestT) {",
      right: "if (t < bestT) {",
      wrong: "if (t <= bestT) {",
      ask: "两个 k 压力一样小时，要保留哪个？",
      yes: "保留小的 k，所以只有严格更小才换。",
      no: "写成 <=，一样大也会换成更大的 k；样例会输出 3 5（正确 2 5）。"
    },
    {
      at: "bestK = k;",
      right: "bestK = k;",
      wrong: "bestK = bestK;",
      ask: "找到更小的压力时，k 要不要一起记下来？",
      yes: "要记：bestK = k。",
      no: "不记的话 bestK 一直是 0，输出 0 5。"
    },
    {
      at: "cout << bestK << \" \" << bestT << endl;",
      right: "cout << bestK << \" \" << bestT << endl;",
      wrong: "cout << bestT << \" \" << bestK << endl;",
      ask: "先输出 k 还是先输出压力？",
      yes: "题目要「k 和最小的压力值」，k 在前。",
      no: "顺序反了。"
    }
  ]

});
