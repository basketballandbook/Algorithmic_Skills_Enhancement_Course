/* ============================================================
   手写的「代码填空」练习 —— 第 5 批（J037–J040）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J037 奇偶数判断 ---------------- */
  'J037': [
    {
      at: "if (n % 2 != 0) cout << \"odd\" << endl;",
      right: "if (n % 2 != 0) cout << \"odd\" << endl;",
      wrong: "if (n % 2 == 0) cout << \"odd\" << endl;",
      ask: "什么样的数是奇数？",
      yes: "除以 2 有余数（n % 2 != 0）才是奇数。",
      no: "条件写反了：除得尽的（偶数）反而被说成 odd，输入 5 会输出 even。"
    },
    {
      at: "if (n % 2 != 0) cout << \"odd\" << endl;",
      right: "if (n % 2 != 0) cout << \"odd\" << endl;",
      wrong: "if (n % 2 == 1) cout << \"odd\" << endl;",
      ask: "题目里 n 可以是负数（−100 ≤ n ≤ 100），判奇偶用哪个写法更稳？",
      yes: "用 n % 2 != 0：正数负数都成立。",
      no: "负的奇数求余是 −1（比如 −5 % 2 是 −1），不等于 1，−5 会被说成 even。"
    },
    {
      at: "else cout << \"even\" << endl;",
      right: "else cout << \"even\" << endl;",
      wrong: "else cout << \"odd\" << endl;",
      ask: "不是奇数的时候该说什么？",
      yes: "剩下的就是偶数，说 even。",
      no: "两个分支都说 odd，输入 4 也会输出 odd。"
    },
    {
      at: "if (n % 2 != 0) cout << \"odd\" << endl;",
      right: "if (n % 2 != 0) cout << \"odd\" << endl;",
      wrong: "if (n % 2 != 0) cout << \"Odd\" << endl;",
      ask: "题目要求输出什么？",
      yes: "全是小写：odd。",
      no: "写成 Odd，大小写不对，判题会算错。"
    }
  ],

  /* ---------------- J038 奇偶 ASCII 值判断 ---------------- */
  'J038': [
    {
      at: "if (x % 2 == 1) cout << \"YES\" << endl;",
      right: "if (x % 2 == 1) cout << \"YES\" << endl;",
      wrong: "if (x % 2 == 0) cout << \"YES\" << endl;",
      ask: "什么时候输出 YES？",
      yes: "ASCII 值是奇数（% 2 == 1）的时候。",
      no: "条件写反：65 是奇数，却因为 65 % 2 == 0 不成立而输出 NO。"
    },
    {
      at: "if (x % 2 == 1) cout << \"YES\" << endl;",
      right: "if (x % 2 == 1) cout << \"YES\" << endl;",
      wrong: "if (x / 2 == 1) cout << \"YES\" << endl;",
      ask: "判「奇偶」看的是余数还是商？",
      yes: "看除以 2 的余数（% 2）。",
      no: "看商没有意义：65 / 2 = 32，不等于 1，样例 A 会输出 NO。"
    },
    {
      at: "int x = c;",
      right: "int x = c;",
      wrong: "int x = 'c';",
      ask: "这一行要把「读进来的那个字符」变成编号，右边该写什么？",
      yes: "c 是变量，交给 int 就是它的 ASCII 码。",
      no: "单引号里的 c 是字母 c（99），永远输出 YES，跟输入什么无关。"
    },
    {
      at: "char c;",
      right: "char c;",
      wrong: "int c;",
      ask: "输入是一个字符，该用哪种盒子接？",
      yes: "字符用 char 接。",
      no: "用 int 接，cin 当成数字解析，A 读不进去，后面的编号就是乱数。"
    },
    {
      at: "if (x % 2 == 1) cout << \"YES\" << endl;",
      right: "if (x % 2 == 1) cout << \"YES\" << endl;",
      wrong: "if (x % 2 == 1) cout << \"Yes\" << endl;",
      ask: "题目要输出哪个词？",
      yes: "全大写：YES。",
      no: "写成 Yes，大小写不对。"
    }
  ],

  /* ---------------- J039 整数大小比较 ---------------- */
  'J039': [
    {
      at: "long long x, y;",
      right: "long long x, y;",
      wrong: "int x, y;",
      ask: "题目说 x 可以到 0 ≤ x < 2³²，用哪种盒子？",
      yes: "2³² 超过了 int 的范围，得用 long long。",
      no: "int 最多装到 21 亿左右，x = 4000000000 这种会溢出成负数，比较就反了。"
    },
    {
      at: "if (x > y) cout << '>' << endl;",
      right: "if (x > y) cout << '>' << endl;",
      wrong: "if (x < y) cout << '>' << endl;",
      ask: "什么时候输出「>」？",
      yes: "x 比 y 大的时候。",
      no: "条件写反，1000 100 会输出 <。"
    },
    {
      at: "if (x > y) cout << '>' << endl;",
      right: "if (x > y) cout << '>' << endl;",
      wrong: "if (x >= y) cout << '>' << endl;",
      ask: "两数相等的时候，应该只输出「=」吧？",
      yes: "相等只归「=」那一条，所以这里是 x > y，不带等号。",
      no: "写成 >=，两数一样大时会先输出 > 再输出 =，两行。"
    },
    {
      at: "if (x == y) cout << '=' << endl;",
      right: "if (x == y) cout << '=' << endl;",
      wrong: "if (x = y) cout << '=' << endl;",
      ask: "判断「一样大」用哪个符号？",
      yes: "两个等号才是比较。",
      no: "一个等号是赋值：x 被改成 y，只要 y 不是 0 条件就成立，样例会多输出一行 =。"
    },
    {
      at: "cin >> x >> y;",
      right: "cin >> x >> y;",
      wrong: "cin >> y >> x;",
      ask: "输入是先 x 后 y，读的顺序能换吗？",
      yes: "按题目顺序：先 x 再 y。",
      no: "读反了，1000 100 会变成 x=100、y=1000，输出 <. "
    }
  ],

  /* ---------------- J040 判断是否为两位数 ---------------- */
  'J040': [
    {
      at: "if (n >= 10 && n <= 99) cout << 1 << endl;",
      right: "if (n >= 10 && n <= 99) cout << 1 << endl;",
      wrong: "if (n >= 10 || n <= 99) cout << 1 << endl;",
      ask: "「是两位数」要两个条件怎么连？",
      yes: "既要 ≥ 10 又要 ≤ 99，用「并且」&&。",
      no: "用「或者」几乎什么数都成立，输入 5 也会输出 1。"
    },
    {
      at: "if (n >= 10 && n <= 99) cout << 1 << endl;",
      right: "if (n >= 10 && n <= 99) cout << 1 << endl;",
      wrong: "if (n > 10 && n < 99) cout << 1 << endl;",
      ask: "10 和 99 算不算两位数？",
      yes: "10 和 99 都是两位数，要带等号。",
      no: "不带等号，输入 10 或 99 会被判成「不是两位数」。"
    },
    {
      at: "if (n >= 10 && n <= 99) cout << 1 << endl;",
      right: "if (n >= 10 && n <= 99) cout << 1 << endl;",
      wrong: "if (n >= 10 && n >= 99) cout << 1 << endl;",
      ask: "两个条件一个管下界、一个管上界，能都写成 ≥ 吗？",
      yes: "下界用 ≥ 10，上界用 ≤ 99。",
      no: "两个都写 ≥，条件几乎永远不成立，输入 54 会输出 0。"
    },
    {
      at: "if (n >= 10 && n <= 99) cout << 1 << endl;",
      right: "if (n >= 10 && n <= 99) cout << 1 << endl;",
      wrong: "if (n <= 10 && n <= 99) cout << 1 << endl;",
      ask: "下界该用哪个符号？",
      yes: "要比 10 大或等于，所以是 n >= 10。",
      no: "写成 n <= 10，54 不满足，输出 0。"
    },
    {
      at: "if (n >= 10 && n <= 99) cout << 1 << endl;",
      right: "if (n >= 10 && n <= 99) cout << 1 << endl;",
      wrong: "if (n >= 10 && n <= 99) cout << n << endl;",
      ask: "是两位数的时候输出什么？",
      yes: "题目只要求输出 1（表示「是」）。",
      no: "输出 n 就把 54 打出来了，应该输出 1。"
    }
  ]

});
