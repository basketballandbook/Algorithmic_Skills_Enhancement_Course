/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 20 批（N096–N100）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N096 谁通过得最多 ---------------- */
  'N096': [
    {
      at: "int cnt[105] = {};",
      right: "int cnt[105] = {};",
      wrong: "int cnt[105];",
      ask: "每队的通过次数要先清零",
      yes: "要（= {}）。",
      no: "没清零，里面是随机数，结果全乱。"
    },
    {
      at: "if (st == 1) cnt[id]++;",
      right: "if (st == 1) cnt[id]++;",
      wrong: "if (st == 1) cnt[st]++;",
      ask: "加到哪个下标上？",
      yes: "队伍编号 id。",
      no: "加到结果 st 上（0 或 1），跟队伍就无关了；样例会输出 1 5。"
    },
    {
      at: "if (st == 1) cnt[id]++;",
      right: "if (st == 1) cnt[id]++;",
      wrong: "if (st == 0) cnt[id]++;",
      ask: "题目数的是「通过」还是「没通过」？",
      yes: "st == 1 是通过。",
      no: "条件写反，数成了没通过的次数。"
    },
    {
      at: "int bestId = 1;",
      right: "int bestId = 1;",
      wrong: "int bestId = 0;",
      ask: "擂主先定哪个队？",
      yes: "1 号队。",
      no: "0 号队不存在，会输出 0 0。"
    },
    {
      at: "cout << bestId << ' ' << cnt[bestId] << endl;",
      right: "cout << bestId << ' ' << cnt[bestId] << endl;",
      wrong: "cout << cnt[bestId] << ' ' << bestId << endl;",
      ask: "先印编号还是先印次数？",
      yes: "先编号，再次数。",
      no: "顺序反了，样例会输出 3 1。"
    }
  ],

  /* ---------------- N097 猜拳 ---------------- */
  'N097': [
    {
      at: "int winA = 0, winB = 0;",
      right: "int winA = 0, winB = 0;",
      wrong: "int winA = 1, winB = 0;",
      ask: "两人的胜场都从 0 起",
      yes: "0。",
      no: "从 1 起就多算一局（样例会输出 2 1）。"
    },
    {
      at: "if (a == b) continue;",
      right: "if (a == b) continue;",
      wrong: "if (a != b) continue;",
      ask: "平局这一局该怎么处理？",
      yes: "跳过（a == b 时 continue），谁都不加分。",
      no: "条件写反，平局反而往下判、非平局全跳过。"
    },
    {
      at: "if (a == 1 && b == 2) winA++;",
      right: "if (a == 1 && b == 2) winA++;",
      wrong: "if (a == 1 && b == 3) winA++;",
      ask: "石头（1）赢什么？",
      yes: "赢剪刀（2）。",
      no: "写成 3 就变成石头赢布了。"
    },
    {
      at: "else winB++;",
      right: "else winB++;",
      wrong: "else winA++;",
      ask: "A 没赢的局归谁？",
      yes: "归 B。",
      no: "都算 A 赢，B 永远是 0。"
    },
    {
      at: "cout << winA << ' ' << winB << endl;",
      right: "cout << winA << ' ' << winB << endl;",
      wrong: "cout << winB << ' ' << winA << endl;",
      ask: "先印谁的胜场？",
      yes: "先 A，后 B。",
      no: "顺序反了。"
    }
  ],

  /* ---------------- N098 格式转换器 ---------------- */
  'N098': [
    {
      at: "if (i > 0) cout << ',';",
      right: "if (i > 0) cout << ',';",
      wrong: "cout << ',';",
      ask: "第一个数前面要不要逗号？",
      yes: "不要，从第二个起才补。",
      no: "每格都补，行首多一个逗号。"
    },
    {
      at: "cout << a[i];",
      right: "cout << a[i];",
      wrong: "cout << i;",
      ask: "要印的是数本身还是下标？",
      yes: "a[i]（数本身）。",
      no: "印 i 就变成 0,1,2 了。"
    },
    {
      at: "for (int i = 0; i < n; i++) {",
      right: "for (int i = 0; i < n; i++) {",
      wrong: "for (int i = 0; i <= n; i++) {",
      ask: "一共 n 个数，循环几圈？",
      yes: "n 圈。",
      no: "写成 <= n 会多读一个（0）。"
    },
    {
      at: "cout << endl;",
      right: "cout << endl;",
      wrong: "cout << ',';",
      ask: "最后要补逗号吗？",
      yes: "不要，只换行。",
      no: "末尾多一个逗号，和题目要求不符。"
    },
    {
      at: "if (i > 0) cout << ',';",
      right: "if (i > 0) cout << ',';",
      wrong: "if (i > 1) cout << ',';",
      ask: "第二个数前面就要有逗号",
      yes: "i > 0 就行。",
      no: "写成 i > 1 会漏掉第一个逗号。"
    }
  ],

  /* ---------------- N099 到 n 有几个质数 ---------------- */
  'N099': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt = 1;",
      ask: "质数个数从几起？",
      yes: "0。",
      no: "从 1 起就多一个（样例会输出 5）。"
    },
    {
      at: "bool ok = true;",
      right: "bool ok = true;",
      wrong: "bool ok = false;",
      ask: "每个数先假定是质数",
      yes: "true，找到因子再翻成 false。",
      no: "一开始就 false，一个质数都数不到。"
    },
    {
      at: "for (int j = 2; j * j <= i; j++) {",
      right: "for (int j = 2; j * j <= i; j++) {",
      wrong: "for (int j = 2; j <= i; j++) {",
      ask: "试除到根号 i 就够了",
      yes: "j * j <= i。",
      no: "试到 i 的话 i 自己会把牌子翻倒，一个质数都数不到。"
    },
    {
      at: "ok = false;",
      right: "ok = false;",
      wrong: "ok = true;",
      ask: "除得尽时牌子怎么变？",
      yes: "翻成 false（不是质数）。",
      no: "写成 true 等于没翻，2~10 会全算质数（9 个）。"
    },
    {
      at: "for (int i = 2; i <= n; i++) {",
      right: "for (int i = 2; i <= n; i++) {",
      wrong: "for (int i = 1; i <= n; i++) {",
      ask: "1 不算质数，从几开始试？",
      yes: "从 2 开始。",
      no: "从 1 开始，1 会被算成质数（多 1 个）。"
    }
  ],

  /* ---------------- N100 数字倒过来 ---------------- */
  'N100': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans = 1;",
      ask: "新数从几开始拼？",
      yes: "0。",
      no: "从 1 起，答案会多出个位上的 1（4322）。"
    },
    {
      at: "ans = ans * 10 + n % 10;",
      right: "ans = ans * 10 + n % 10;",
      wrong: "ans = ans + n % 10;",
      ask: "每接一位，先把 ans 往左挪一格",
      yes: "ans * 10 + n % 10。",
      no: "只加末位，拼不出倒过来的数。"
    },
    {
      at: "ans = ans * 10 + n % 10;",
      right: "ans = ans * 10 + n % 10;",
      wrong: "ans = ans * 10 + n / 10;",
      ask: "接上去的是「末位数字」",
      yes: "n % 10。",
      no: "接商就不是一位数字了。"
    },
    {
      at: "n /= 10;",
      right: "n /= 10;",
      wrong: "n /= 100;",
      ask: "每轮搬走几位？",
      yes: "一位。",
      no: "除以 100 会漏掉一半的数字。"
    },
    {
      at: "while (n > 0) {",
      right: "while (n > 0) {",
      wrong: "while (n > 1) {",
      ask: "最高位是 1 时也要搬过来",
      yes: "n > 0 才停。",
      no: "写成 > 1，1234 会输出 432（少了 1）。"
    }
  ]

});
