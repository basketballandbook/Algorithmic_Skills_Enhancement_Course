/* ============================================================
   手写的「代码填空」练习 —— 第 20 批（J107–J111）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J107 应急食品 ---------------- */
  'J107': [
    {
      at: "char c;",
      right: "char c;",
      wrong: "int c;",
      ask: "输入是一个字母（A 或 B），用哪种盒子接？",
      yes: "字符用 char。",
      no: "用 int 接，cin 当成数字解析，A 读不进去，最后永远输出 paimeng。"
    },
    {
      at: "if (c == 'A') cout << \"food\" << endl;",
      right: "if (c == 'A') cout << \"food\" << endl;",
      wrong: "if (c == 'a') cout << \"food\" << endl;",
      ask: "题目给的选项字母是大写还是小写？",
      yes: "是大写 A。",
      no: "写成小写 'a' 永远不成立，输入 A 会输出 paimeng。"
    },
    {
      at: "if (c == 'A') cout << \"food\" << endl;",
      right: "if (c == 'A') cout << \"food\" << endl;",
      wrong: "if (c != 'A') cout << \"food\" << endl;",
      ask: "什么时候输出 food？",
      yes: "选的就是 A（c == 'A'）的时候。",
      no: "条件写反，输入 A 会输出 paimeng。"
    },
    {
      at: "if (c == 'A') cout << \"food\" << endl;",
      right: "if (c == 'A') cout << \"food\" << endl;",
      wrong: "if (c == 'A') cout << \"Food\" << endl;",
      ask: "题目要输出什么词？",
      yes: "全是小写：food。",
      no: "首字母大写不对。"
    },
    {
      at: "else cout << \"paimeng\" << endl;",
      right: "else cout << \"paimeng\" << endl;",
      wrong: "else cout << \"paimon\" << endl;",
      ask: "另一个词怎么拼？",
      yes: "题目给的拼法是 paimeng。",
      no: "少了个 g，和题目对不上。"
    }
  ],

  /* ---------------- J108 购物节 ---------------- */
  'J108': [
    {
      at: "x = x - 1;",
      right: "x = x - 1;",
      wrong: "x = x + 1;",
      ask: "活动期间单本装的价格怎么变？",
      yes: "每种都便宜 1 元，所以 x = x - 1。",
      no: "写成加就是涨价了。"
    },
    {
      at: "y = y - 1;",
      right: "y = y - 1;",
      wrong: "y = y + 1;",
      ask: "十本装的价格怎么变？",
      yes: "也便宜 1 元：y = y - 1。",
      no: "写成加，十本装变贵；样例会输出 81（正确 79）。"
    },
    {
      at: "long long k = n / 10;",
      right: "long long k = n / 10;",
      wrong: "long long k = n % 10;",
      ask: "最多能凑几套十本装？",
      yes: "n 除以 10 的商（n / 10）。",
      no: "写成余数就不是套数了；10 本会算成 0 套，答案变 90。"
    },
    {
      at: "long long ans = n * x;",
      right: "long long ans = n * x;",
      wrong: "long long ans = n * y;",
      ask: "先拿哪种方案当「目前最便宜」？",
      yes: "先算全部买单本：n 乘单本价 x。",
      no: "全买十本装不一定凑得整，样例会算错。"
    },
    {
      at: "if (k * y + (n - 10 * k) * x < ans)",
      right: "if (k * y + (n - 10 * k) * x < ans)",
      wrong: "if (k * y + (n - 10 * k) * x > ans)",
      ask: "什么时候换成十本装方案？",
      yes: "算出来更便宜（小于 ans）才换。",
      no: "条件写反，贵的时候才换；样例会输出 90（正确 79）。"
    },
    {
      at: "cout << ans << endl;",
      right: "cout << ans << endl;",
      wrong: "cout << n << endl;",
      ask: "最后输出的是钱还是本数？",
      yes: "输出最少花多少钱 ans。",
      no: "输出 n 就是本子数（10）。"
    }
  ],

  /* ---------------- J109 玉桂狗 ---------------- */
  'J109': [
    {
      at: "int ans = 0;",
      right: "int ans = 0;",
      wrong: "int ans;",
      ask: "「最可爱的那个」盒子一开头放几？",
      yes: "放 0，后面谁更可爱就换谁。",
      no: "没给初值，里面是随机数，比较就乱了。"
    },
    {
      at: "if (p <= R && k > ans) ans = k;",
      right: "if (p <= R && k > ans) ans = k;",
      wrong: "if (p <= R || k > ans) ans = k;",
      ask: "要「买得起」而且「更可爱」才换，两个条件怎么连？",
      yes: "两个都要满足，用 &&。",
      no: "用 || 的话，买不起但可爱度高的也会被选上。"
    },
    {
      at: "if (p <= R && k > ans) ans = k;",
      right: "if (p <= R && k > ans) ans = k;",
      wrong: "if (p <= R) ans = k;",
      ask: "是每一只买得起的都换吗？",
      yes: "要跟当前的答案比，更可爱才换。",
      no: "不比较就换，最后留下的是最后一只买得起的。"
    },
    {
      at: "if (p <= R && k > ans) ans = k;",
      right: "if (p <= R && k > ans) ans = k;",
      wrong: "if (p < R && k > ans) ans = k;",
      ask: "「手里有 R 元」，正好 R 元买得起吗？",
      yes: "买得起，所以是 p <= R。",
      no: "写成 < 就把正好花完的那只漏掉了；样例里 80 元/可爱度 10 的那只恰好 10 元。"
    },
    {
      at: "cin >> k >> p;",
      right: "cin >> k >> p;",
      wrong: "cin >> p >> k;",
      ask: "每行先给可爱度还是先给价格？",
      yes: "先 k（可爱度）再 p（价格）。",
      no: "读反了，价格被当成可爱度，答案全错。"
    },
    {
      at: "cout << ans << endl;",
      right: "cout << ans << endl;",
      wrong: "cout << n << endl;",
      ask: "最后输出什么？",
      yes: "输出最大可爱度 ans。",
      no: "输出 n 就是只数。"
    }
  ],

  /* ---------------- J110 Winner ---------------- */
  'J110': [
    {
      at: "if (k > 2) cout << \"Survivor\" << endl;",
      right: "if (k > 2) cout << \"Survivor\" << endl;",
      wrong: "if (k >= 2) cout << \"Survivor\" << endl;",
      ask: "跑掉几个才算求生者赢？",
      yes: "超过 2 个（k > 2）。",
      no: "写成 >= 2，正好 2 个（平局）也被算成 Survivor。"
    },
    {
      at: "if (k > 2) cout << \"Survivor\" << endl;",
      right: "if (k > 2) cout << \"Survivor\" << endl;",
      wrong: "if (k < 2) cout << \"Survivor\" << endl;",
      ask: "人数多的时候谁赢？",
      yes: "k > 2 时求生者赢。",
      no: "写成 k < 2 正好反了：输入 2 会输出 Hunter。"
    },
    {
      at: "else if (k == 2) cout << \"Tie\" << endl;",
      right: "else if (k == 2) cout << \"Tie\" << endl;",
      wrong: "else if (k == 2) cout << \"tie\" << endl;",
      ask: "题目要输出什么？",
      yes: "首字母大写：Tie。",
      no: "小写 tie 不对。"
    },
    {
      at: "else if (k == 2) cout << \"Tie\" << endl;",
      right: "else if (k == 2) cout << \"Tie\" << endl;",
      wrong: "else if (k = 2) cout << \"Tie\" << endl;",
      ask: "判断「正好 2 个」用哪个符号？",
      yes: "两个等号才是比较。",
      no: "一个等号是赋值，条件永远成立，所有情况都输出 Tie。"
    },
    {
      at: "else cout << \"Hunter\" << endl;",
      right: "else cout << \"Hunter\" << endl;",
      wrong: "else cout << \"Hunter\" << \"Tie\" << endl;",
      ask: "最后这一支只输出一个词",
      yes: "只输出 Hunter。",
      no: "多打一个 Tie，和题目要求的格式不符。"
    }
  ],

  /* ---------------- J111 Fear ---------------- */
  'J111': [
    {
      at: "else if (y0 < 0 && t % 2 == 1) cout << \"YES\" << endl;",
      right: "else if (y0 < 0 && t % 2 == 1) cout << \"YES\" << endl;",
      wrong: "else if (y0 < 0) cout << \"YES\" << endl;",
      ask: "负数的方次什么时候还是负数？",
      yes: "负数的奇数次方才是负，所以要加 t % 2 == 1。",
      no: "不看奇偶的话，−2 的 2 次方（正数 4）也会被说成负数。"
    },
    {
      at: "else if (y0 < 0 && t % 2 == 1) cout << \"YES\" << endl;",
      right: "else if (y0 < 0 && t % 2 == 1) cout << \"YES\" << endl;",
      wrong: "else if (y0 < 0 && t % 2 == 0) cout << \"YES\" << endl;",
      ask: "负数乘几次会变正？",
      yes: "奇数次还是负；偶数次变正，所以是 t % 2 == 1。",
      no: "写成偶数次，正好判反。"
    },
    {
      at: "else cout << \"NO\" << endl;",
      right: "else cout << \"NO\" << endl;",
      wrong: "else cout << \"YES\" << endl;",
      ask: "第一行的其它情况该答什么？",
      yes: "不是负数就答 NO。",
      no: "写成 YES，样例 3 3 第一行会输出 YES（正确 NO）。"
    },
    {
      at: "else if (y0 % 2 != 0) cout << \"YES\" << endl;",
      right: "else if (y0 % 2 != 0) cout << \"YES\" << endl;",
      wrong: "else if (y0 % 2 == 0) cout << \"YES\" << endl;",
      ask: "什么时候恐慌值是奇数？",
      yes: "y0 是奇数的时候（y0 % 2 != 0）。",
      no: "条件写反，3 3 第二行会输出 NO（正确 YES）。"
    },
    {
      at: "if (t == 0) cout << \"YES\" << endl;",
      right: "if (t == 0) cout << \"YES\" << endl;",
      wrong: "if (t == 0) cout << \"NO\" << endl;",
      ask: "0 秒时恐慌值是多少？它是奇数吗？",
      yes: "0 次方是 1，1 是奇数，第二行要答 YES。",
      no: "写成 NO 就把 t = 0 的情况答错了。"
    }
  ]

});
