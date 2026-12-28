/* ============================================================
   手写的「代码填空」练习 —— 第 28 批（J148–J152）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J148 年金现值系数表 ---------------- */
  'J148': [
    {
      at: "for (int j = 1; j <= m; j++) printf(\"\\t%d%%\", j);",
      right: "for (int j = 1; j <= m; j++) printf(\"\\t%d%%\", j);",
      wrong: "for (int j = 1; j <= m; j++) printf(\"%d%%\\t\", j);",
      ask: "表头里 Tab 放在每个利率的前面还是后面？",
      yes: "每个格子都是「先 Tab 再内容」。",
      no: "Tab 放在后面，行末会多一个 Tab，格式就不对了。"
    },
    {
      at: "for (int j = 1; j <= m; j++) printf(\"\\t%d%%\", j);",
      right: "for (int j = 1; j <= m; j++) printf(\"\\t%d%%\", j);",
      wrong: "for (int j = 1; j <= m; j++) printf(\"\\t%d\", j);",
      ask: "表头里数字后面要不要百分号？",
      yes: "要：1%、2%…所以格式串里写 %%。",
      no: "少了 %% 就只剩数字了。"
    },
    {
      at: "printf(\"%d\", k);",
      right: "printf(\"%d\", k);",
      wrong: "printf(\"%d\\t\", k);",
      ask: "行首那个行号后面要不要 Tab？",
      yes: "行号后不补 Tab，因为每格自己开头会打一个 Tab。",
      no: "这里多一个 Tab，整行就错一格。"
    },
    {
      at: "double r = j / 100.0;",
      right: "double r = j / 100.0;",
      wrong: "double r = j / 100;",
      ask: "列号换成利率，为什么要用 100.0？",
      yes: "除以 100.0 才是小数；写 100 就是整除，1/100 得 0。",
      no: "r 变成 0，后面公式会除以 0。"
    },
    {
      at: "printf(\"\\t%.4f\", (1 - pow(1 + r, -k)) / r);",
      right: "printf(\"\\t%.4f\", (1 - pow(1 + r, -k)) / r);",
      wrong: "printf(\"\\t%.4f\", (1 - pow(1 + r, -k)) * r);",
      ask: "公式最后是除以利率还是乘利率？",
      yes: "除以 i，也就是这里的 r。",
      no: "写成乘，数值完全不对。"
    },
    {
      at: "printf(\"\\t%.4f\", (1 - pow(1 + r, -k)) / r);",
      right: "printf(\"\\t%.4f\", (1 - pow(1 + r, -k)) / r);",
      wrong: "printf(\"\\t%.4f\", (1 - pow(1 + r, k)) / r);",
      ask: "公式里是 (1+i) 的「负 n 次方」",
      yes: "指数要带负号：pow(1 + r, -k)。",
      no: "忘了负号，数值会变成负数。"
    },
    {
      at: "printf(\"\\t%.4f\", (1 - pow(1 + r, -k)) / r);",
      right: "printf(\"\\t%.4f\", (1 - pow(1 + r, -k)) / r);",
      wrong: "printf(\"\\t%.2f\", (1 - pow(1 + r, -k)) / r);",
      ask: "每格保留几位小数？",
      yes: "四位。",
      no: "两位会和样例对不上。"
    }
  ],

  /* ---------------- J149 数字判断 ---------------- */
  'J149': [
    {
      at: "bool ok = (a + b + c <= 100) && (b % 5 == 0) && (c % 7 == 0) && (a - b > b - c);",
      right: "bool ok = (a + b + c <= 100) && (b % 5 == 0) && (c % 7 == 0) && (a - b > b - c);",
      wrong: "bool ok = (a + b + c >= 100) && (b % 5 == 0) && (c % 7 == 0) && (a - b > b - c);",
      ask: "第一条是「三个数加起来不超过 100」",
      yes: "是 a + b + c <= 100。",
      no: "写成 >= 100，50 10 7（和 67）会被判成 No。"
    },
    {
      at: "bool ok = (a + b + c <= 100) && (b % 5 == 0) && (c % 7 == 0) && (a - b > b - c);",
      right: "bool ok = (a + b + c <= 100) && (b % 5 == 0) && (c % 7 == 0) && (a - b > b - c);",
      wrong: "bool ok = (a + b + c <= 100) && (b % 5 == 5) && (c % 7 == 0) && (a - b > b - c);",
      ask: "「b 是 5 的倍数」该怎么判断？",
      yes: "b % 5 == 0（余数 0）。",
      no: "写成余 5，b % 5 永远不可能是 5。"
    },
    {
      at: "bool ok = (a + b + c <= 100) && (b % 5 == 0) && (c % 7 == 0) && (a - b > b - c);",
      right: "bool ok = (a + b + c <= 100) && (b % 5 == 0) && (c % 7 == 0) && (a - b > b - c);",
      wrong: "bool ok = (a + b + c <= 100) && (b % 5 == 0) && (c % 7 != 0) && (a - b > b - c);",
      ask: "「c 是 7 的倍数」是 == 还是 !=？",
      yes: "c % 7 == 0。",
      no: "写成 != 正好反了，50 10 7 会输出 No。"
    },
    {
      at: "bool ok = (a + b + c <= 100) && (b % 5 == 0) && (c % 7 == 0) && (a - b > b - c);",
      right: "bool ok = (a + b + c <= 100) && (b % 5 == 0) && (c % 7 == 0) && (a - b > b - c);",
      wrong: "bool ok = (a + b + c <= 100) && (b % 5 == 0) && (c % 7 == 0) && (a - b < b - c);",
      ask: "第四条是 a − b 和 b − c 谁大？",
      yes: "a − b > b − c。",
      no: "写成小于号就反了。"
    },
    {
      at: "if (ok) cout << \"Yes\" << endl;",
      right: "if (ok) cout << \"Yes\" << endl;",
      wrong: "if (ok) cout << \"yes\" << endl;",
      ask: "题目要输出什么词？",
      yes: "首字母大写 Yes。",
      no: "小写 yes 不对。"
    }
  ],

  /* ---------------- J150 团伙首领 ---------------- */
  'J150': [
    {
      at: "int n, s, cnt = 0;",
      right: "int n, s, cnt = 0;",
      wrong: "int n, s, cnt;",
      ask: "数团伙的计数器从几开始？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "if (s == i) cnt++;",
      right: "if (s == i) cnt++;",
      wrong: "if (s != i) cnt++;",
      ask: "什么样的人才算一个团伙的首领？",
      yes: "指认的人就是自己（s == i）。",
      no: "写成不等就数成「指别人的」，样例会输出 2。"
    },
    {
      at: "if (s == i) cnt++;",
      right: "if (s == i) cnt++;",
      wrong: "cnt++;",
      ask: "每个人都算一个团伙吗？",
      yes: "只有首领才数。",
      no: "全都数，输出 5（正确 3）。"
    },
    {
      at: "if (s == i) cnt++;",
      right: "if (s == i) cnt++;",
      wrong: "if (s = i) cnt++;",
      ask: "判断「指自己」用哪个符号？",
      yes: "两个等号是比较。",
      no: "一个等号是赋值，条件永远成立，每人都算一个。"
    },
    {
      at: "cout << cnt << endl;",
      right: "cout << cnt << endl;",
      wrong: "cout << n << endl;",
      ask: "最后输出什么？",
      yes: "团伙个数 cnt。",
      no: "输出 n 就是总人数。"
    }
  ],

  /* ---------------- J151 枚举结构 ---------------- */
  'J151': [
    {
      at: "if (x >= 'a' && x <= 'z' && z >= 'a' && z <= 'z' && x == z) {",
      right: "if (x >= 'a' && x <= 'z' && z >= 'a' && z <= 'z' && x == z) {",
      wrong: "if (x >= 'a' && x <= 'z' && z >= 'a' && z <= 'z' && x != z) {",
      ask: "两个变量名要「相同」才合法吧？",
      yes: "要 x == z。",
      no: "写成不等，i 1 i 100 这种会被判成 Invalid。"
    },
    {
      at: "if (x >= 'a' && x <= 'z' && z >= 'a' && z <= 'z' && x == z) {",
      right: "if (x >= 'a' && x <= 'z' && z >= 'a' && z <= 'z' && x == z) {",
      wrong: "if (x >= 'A' && x <= 'Z' && z >= 'A' && z <= 'Z' && x == z) {",
      ask: "要求的变量名是小写字母还是大写？",
      yes: "小写：'a' 到 'z'。",
      no: "写成大写判断，样例的小写 i 会被判成 Invalid。"
    },
    {
      at: "if (y <= w) cout << (w - y + 1) << endl;",
      right: "if (y <= w) cout << (w - y + 1) << endl;",
      wrong: "if (y <= w) cout << (w - y) << endl;",
      ask: "从 Y 数到 W（两头都算），一共几次？",
      yes: "W − Y + 1，要加 1。",
      no: "少加 1，1 到 100 会输出 99（正确 100）。"
    },
    {
      at: "else cout << (y - w + 1) << endl;",
      right: "else cout << (y - w + 1) << endl;",
      wrong: "else cout << (y - w) << endl;",
      ask: "倒着数一样要两头都算",
      yes: "Y − W + 1。",
      no: "少了 +1 就少数一次。"
    },
    {
      at: "cout << \"valid\" << endl;",
      right: "cout << \"valid\" << endl;",
      wrong: "cout << \"Valid\" << endl;",
      ask: "合法时输出的词是什么？",
      yes: "全小写 valid。",
      no: "首字母大写不对。"
    }
  ],

  /* ---------------- J152 塔台超频 ---------------- */
  'J152': [
    {
      at: "int pa, pb, a, b, ans = 0;",
      right: "int pa, pb, a, b, ans = 0;",
      wrong: "int pa, pb, a, b, ans;",
      ask: "最小电压一开始是几？",
      yes: "0。",
      no: "没给初值，里面是随机数。"
    },
    {
      at: "cin >> pa >> pb;",
      right: "cin >> pa >> pb;",
      wrong: "cin >> pb >> pa;",
      ask: "每行是「位置 半径」，读的顺序怎么写？",
      yes: "先位置 pa，再半径 pb。",
      no: "读反了，位置和半径互换，缺口全算错。"
    },
    {
      at: "if (a - pa - pb > ans) ans = a - pa - pb;",
      right: "if (a - pa - pb > ans) ans = a - pa - pb;",
      wrong: "if (a - pa > ans) ans = a - pa;",
      ask: "前一座的信号能传多远？",
      yes: "能传到 pa + pb，所以缺口是 a − pa − pb。",
      no: "没减半径，缺口算大了；样例会输出 9（正确 8）。"
    },
    {
      at: "pa = a;",
      right: "pa = a;",
      wrong: "pa = pa;",
      ask: "处理完这一座，前一座该换成谁？",
      yes: "换成眼前这座（pa = a）。",
      no: "不更新，下一段就还在跟第一座比。"
    },
    {
      at: "pb = b;",
      right: "pb = b;",
      wrong: "pb = pb;",
      ask: "半径也要跟着换过去吧？",
      yes: "pb = b。",
      no: "半径不更新，缺口算错。"
    },
    {
      at: "cout << ans << endl;",
      right: "cout << ans << endl;",
      wrong: "cout << n << endl;",
      ask: "最后输出什么？",
      yes: "需要的最小电压 ans。",
      no: "输出 n 就是塔台总数。"
    }
  ]

});
