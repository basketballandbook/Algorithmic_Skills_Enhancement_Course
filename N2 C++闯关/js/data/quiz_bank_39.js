/* ============================================================
   手写的「代码填空」练习 —— 第 39 批（J203–J207）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J203 分饼干 I ---------------- */
  'J203': [
    {
      at: "int s = a + b + c;",
      right: "int s = a + b + c;",
      wrong: "int s = a * b * c;",
      ask: "三盒饼干一共多少块？",
      yes: "三盒加起来。",
      no: "写成相乘就不是总块数了。"
    },
    {
      at: "if (c > m) m = c;",
      right: "if (c > m) m = c;",
      wrong: "if (c < m) m = c;",
      ask: "第三盒要跟擂主怎么比？",
      yes: "比擂主大才换（c > m）。",
      no: "写成小于号，擂主就变成最小的那盒；3 1 5 会输出 8 1。"
    },
    {
      at: "if (m * 2 >= s) cout << m << \" \" << s - m << endl;",
      right: "if (m * 2 >= s) cout << m << \" \" << s - m << endl;",
      wrong: "if (m * 2 >= s) cout << s - m << \" \" << m << endl;",
      ask: "够一半的时候，Z 拿哪一盒？",
      yes: "Z 拿最满那盒 m，yz 拿剩下的 s − m。",
      no: "输出顺序反了，样例会输出 4 5。"
    },
    {
      at: "if (m * 2 >= s) cout << m << \" \" << s - m << endl;",
      right: "if (m * 2 >= s) cout << m << \" \" << s - m << endl;",
      wrong: "if (m * 2 > s) cout << m << \" \" << s - m << endl;",
      ask: "最满那盒正好是一半的时候算不算「不少于」？",
      yes: "算，要带等号。",
      no: "写成 > 就把正好一半的情况分错了。"
    },
    {
      at: "int m = a;",
      right: "int m = a;",
      wrong: "int m = 0;",
      ask: "找最大那盒，擂主一开始站谁？",
      yes: "先让第一盒 a 当擂主。",
      no: "从 0 开始虽然也能比出最大值，但一旦三盒都是 0 就错了（题目保证 ≥ 1，还是写 a 更稳）。"
    }
  ],

  /* ---------------- J204 跳房子 ---------------- */
  'J204': [
    {
      at: "int pos = 1, cnt = 0;",
      right: "int pos = 1, cnt = 0;",
      wrong: "int pos = 0, cnt = 0;",
      ask: "玩家一开始站在几号格？",
      yes: "1 号格，所以 pos = 1。",
      no: "从 0 开始就站到格子外面了。"
    },
    {
      at: "while (pos < n) {",
      right: "while (pos < n) {",
      wrong: "while (pos <= n) {",
      ask: "什么时候就不再跳了？",
      yes: "跳到 n 号（或越过）就停，所以继续的条件是 pos < n。",
      no: "写成 <= 到 n 号还会再跳一次；样例会输出 No 4。"
    },
    {
      at: "pos = pos + a[pos];",
      right: "pos = pos + a[pos];",
      wrong: "pos = pos + 1;",
      ask: "每次往前跳几格？",
      yes: "跳脚下这格写的数 a[pos]。",
      no: "写成固定跳 1 格，规则就变了。"
    },
    {
      at: "cnt++;",
      right: "cnt++;",
      wrong: "cnt += a[pos];",
      ask: "跳一次，次数怎么变？",
      yes: "加 1。",
      no: "加上格子里的数就变成算别的了。"
    },
    {
      at: "cout << cnt << endl;",
      right: "cout << cnt << endl;",
      wrong: "cout << pos << endl;",
      ask: "第二行要输出什么？",
      yes: "总跳跃次数 cnt。",
      no: "输出 pos 是最后落的位置。"
    }
  ],

  /* ---------------- J205 区间函数最大值 ---------------- */
  'J205': [
    {
      at: "long long A, B, C, D, E, F, G, P, best = 0;",
      right: "long long A, B, C, D, E, F, G, P, best = 0;",
      wrong: "long long A, B, C, D, E, F, G, P, best = 1;",
      ask: "存最大值的盒子一开始放几？",
      yes: "0，后面更大就换。",
      no: "放 1，万一所有结果都是 0 就会输出 1。"
    },
    {
      at: "for (int x = X1; x <= X2; x++) {",
      right: "for (int x = X1; x <= X2; x++) {",
      wrong: "for (int x = X1; x < X2; x++) {",
      ask: "x 要从下界走到上界，上界算不算？",
      yes: "算，x <= X2。",
      no: "写成 < 就漏了 x = X2 这一列。"
    },
    {
      at: "for (int y = Y1; y <= Y2; y++) {",
      right: "for (int y = Y1; y <= Y2; y++) {",
      wrong: "for (int y = Y1; y < Y2; y++) {",
      ask: "y 也是两头都算吧？",
      yes: "y <= Y2。",
      no: "写成 < 就漏了 y = Y2 那一行。"
    },
    {
      at: "if (v > best) best = v;",
      right: "if (v > best) best = v;",
      wrong: "if (v < best) best = v;",
      ask: "要最大值，什么时候换？",
      yes: "比手里的大才换（v > best）。",
      no: "条件写反，最后留下的是最小的；样例会输出 0。"
    },
    {
      at: "cout << best << endl;",
      right: "cout << best << endl;",
      wrong: "cout << P << endl;",
      ask: "最后输出什么？",
      yes: "算出来的最大值 best。",
      no: "输出 P 就是那个除数。"
    }
  ],

  /* ---------------- J206 二进制与一 ---------------- */
  'J206': [
    {
      at: "long long p = 1, x = 0;",
      right: "long long p = 1, x = 0;",
      wrong: "long long p = 1, x = 1;",
      ask: "每回的补数 x 一开始是几？",
      yes: "0（这一位已经是 1 就不用补）。",
      no: "从 1 开始就多补了。"
    },
    {
      at: "for (int j = 1; j < k; j++) p = p * 2;",
      right: "for (int j = 1; j < k; j++) p = p * 2;",
      wrong: "for (int j = 1; j <= k; j++) p = p * 2;",
      ask: "第 k 位的份量是 2 的几次方？",
      yes: "2^(k−1)，乘 k−1 次。",
      no: "写成 <= k 就多乘一次，位号整体高一位。"
    },
    {
      at: "if ((n / p) % 2 == 0) x = p - n % p;",
      right: "if ((n / p) % 2 == 0) x = p - n % p;",
      wrong: "if ((n / p) % 2 == 1) x = p - n % p;",
      ask: "什么时候才需要补数？",
      yes: "这一位是 0（(n/p)%2 == 0）的时候。",
      no: "条件写反，本来是 1 的位反而去补。"
    },
    {
      at: "if ((n / p) % 2 == 0) x = p - n % p;",
      right: "if ((n / p) % 2 == 0) x = p - n % p;",
      wrong: "if ((n / p) % 2 == 0) x = p - n / p;",
      ask: "要补到这一位变 1，补的是 p 减去 n 的低位部分",
      yes: "x = p − n % p。",
      no: "写成 n / p 就不是低位部分了。"
    },
    {
      at: "sum += x;",
      right: "sum += x;",
      wrong: "sum = x;",
      ask: "每次的补数怎么累计？",
      yes: "累加（sum += x）。",
      no: "用 = 覆盖，最后只剩最后一次的补数。"
    }
  ],

  /* ---------------- J207 小杨的考试 ---------------- */
  'J207': [
    {
      at: "int ans = (X - 1 + N) % 7;",
      right: "int ans = (X - 1 + N) % 7;",
      wrong: "int ans = (X + N) % 7;",
      ask: "先把星期几换成 0~6 再往后数，要减 1",
      yes: "(X − 1 + N) % 7。",
      no: "不减 1 就整体错一位；1 加 6 天会输出 1（正确 7）。"
    },
    {
      at: "int ans = (X - 1 + N) % 7;",
      right: "int ans = (X - 1 + N) % 7;",
      wrong: "int ans = (X - 1 - N) % 7;",
      ask: "「还有 N 天」是往后数还是往前数？",
      yes: "往后数，加 N。",
      no: "写成减就往前推了。"
    },
    {
      at: "cout << ans + 1 << endl;",
      right: "cout << ans + 1 << endl;",
      wrong: "cout << ans << endl;",
      ask: "算出来的 0~6 要换回 1~7",
      yes: "最后加 1。",
      no: "不加 1，样例会输出 6（正确 7）。"
    },
    {
      at: "cin >> X >> N;",
      right: "cin >> X >> N;",
      wrong: "cin >> N >> X;",
      ask: "第一行是星期几，第二行是天数",
      yes: "先 X 再 N。",
      no: "读反了，1 和 6 会互换。"
    },
    {
      at: "int ans = (X - 1 + N) % 7;",
      right: "int ans = (X - 1 + N) % 7;",
      wrong: "int ans = (X - 1 + N);",
      ask: "星期几只有 1~7，数够了要绕回来吧？",
      yes: "要 % 7。",
      no: "不取余，6 天后会输出 7 以外的数（比如 7 直接是 7，没问题，但 12 天就超了）。"
    }
  ]

});
