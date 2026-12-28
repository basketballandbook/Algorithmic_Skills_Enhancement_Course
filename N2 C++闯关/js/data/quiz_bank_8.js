/* ============================================================
   手写的「代码填空」练习 —— 第 8 批（J049–J052）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J049 最大数输出 ---------------- */
  'J049': [
    {
      at: "if (b > m) m = b;",
      right: "if (b > m) m = b;",
      wrong: "if (b < m) m = b;",
      ask: "b 要跟擂主比，什么时候换人？",
      yes: "b 比擂主大才换（b > m）。",
      no: "写反了：变成「谁小谁上台」，输入 10 20 56 会输出 10。"
    },
    {
      at: "cout << m << endl;",
      right: "cout << m << endl;",
      wrong: "cout << a << endl;",
      ask: "最后要输出哪个盒子？",
      yes: "输出擂主 m，它是比完以后的最大数。",
      no: "输出 a 就是第一个数，输入 10 20 56 会输出 10。"
    },
    {
      at: "cout << m << endl;",
      right: "cout << m << endl;",
      wrong: "cout << b << endl;",
      ask: "最后要输出哪个盒子？",
      yes: "输出擂主 m。",
      no: "输出 b 就是第二个数，输入 10 20 56 会输出 20。"
    },
    {
      at: "int m = a;",
      right: "int m = a;",
      wrong: "int m = 0;",
      ask: "擂主一开始让谁站上去？",
      yes: "先让第一个数 a 当擂主，后面两个来挑战。",
      no: "从 0 开始的话，如果三个数都是负数（比如 −5 −3 −1），最后会输出 0，其实最大是 −1。"
    },
    {
      at: "if (c > m) m = c;",
      right: "if (c > m) m = c;",
      wrong: "if (c > a) m = c;",
      ask: "c 要跟谁比？",
      yes: "跟现在的擂主 m 比（m 可能已经被 b 换过了）。",
      no: "跟 a 比就没把 b 算进去：输入 10 20 15 时，c=15 > a=10 会把擂主换成 15，而正确答案是 20。"
    }
  ],

  /* ---------------- J050 三角形判断 ---------------- */
  'J050': [
    {
      at: "if (a + b > c && a + c > b && b + c > a) cout << 1 << endl;",
      right: "if (a + b > c && a + c > b && b + c > a) cout << 1 << endl;",
      wrong: "if (a + b > c && a + c > b) cout << 1 << endl;",
      ask: "「任意两边之和大于第三边」要查几组？",
      yes: "三组都要查：a+b>c、a+c>b、b+c>a。",
      no: "少了 b+c>a 这一组：输入 3 1 1 时前两组都成立，会被判成能围成（其实围不成）。"
    },
    {
      at: "if (a + b > c && a + c > b && b + c > a) cout << 1 << endl;",
      right: "if (a + b > c && a + c > b && b + c > a) cout << 1 << endl;",
      wrong: "if (a + b > c || a + c > b || b + c > a) cout << 1 << endl;",
      ask: "三组条件之间用「并且」还是「或者」？",
      yes: "三组都必须成立，用 &&。",
      no: "用 || 只要一组成立就算能围：输入 1 1 3 会输出 1。"
    },
    {
      at: "if (a + b > c && a + c > b && b + c > a) cout << 1 << endl;",
      right: "if (a + b > c && a + c > b && b + c > a) cout << 1 << endl;",
      wrong: "if (a + b >= c && a + c >= b && b + c >= a) cout << 1 << endl;",
      ask: "两边之和正好等于第三边，能围成三角形吗？",
      yes: "要「大于」，等于的时候三条边压成一条直线，围不成。",
      no: "写成 >=，输入 1 1 2 会被判成能围成。"
    },
    {
      at: "if (a + b > c && a + c > b && b + c > a) cout << 1 << endl;",
      right: "if (a + b > c && a + c > b && b + c > a) cout << 1 << endl;",
      wrong: "if (a + b > c && a + c > b && b + c > a) cout << 0 << endl;",
      ask: "能围成的时候输出几？",
      yes: "能围成输出 1。",
      no: "写成输出 0，两个分支都是 0，答案永远是 0。"
    }
  ],

  /* ---------------- J051 点和正方形的关系 ---------------- */
  'J051': [
    {
      at: "if (x >= -1 && x <= 1 && y >= -1 && y <= 1)",
      right: "if (x >= -1 && x <= 1 && y >= -1 && y <= 1)",
      wrong: "if (x > -1 && x < 1 && y > -1 && y < 1)",
      ask: "题目说「包括正方形的边界」，边界上的点算不算在内？",
      yes: "算，所以要用 >= 和 <=。",
      no: "用 > 和 < 就把边界丢了：输入 1 1 明明在角上，却输出 no。"
    },
    {
      at: "if (x >= -1 && x <= 1 && y >= -1 && y <= 1)",
      right: "if (x >= -1 && x <= 1 && y >= -1 && y <= 1)",
      wrong: "if (x >= -1 && x <= 1 && y > -1 && y < 1)",
      ask: "四个条件里，y 的两个边界能不能不带等号？",
      yes: "四个条件都要带等号。",
      no: "y 不带等号，输入 1 1 会被判成在框外。"
    },
    {
      at: "if (x >= -1 && x <= 1 && y >= -1 && y <= 1)",
      right: "if (x >= -1 && x <= 1 && y >= -1 && y <= 1)",
      wrong: "if (x >= -1 && x <= 1 && y >= -1)",
      ask: "点在框里要横竖都满足，y 的上界要不要查？",
      yes: "y 也要在 −1 到 1 之间，两个边界都要写。",
      no: "漏了 y <= 1 这个上界，输入 0 5 会被判成在框里。"
    },
    {
      at: "cout << \"yes\" << endl;",
      right: "cout << \"yes\" << endl;",
      wrong: "cout << \"Yes\" << endl;",
      ask: "题目要输出哪个词？",
      yes: "全是小写：yes。",
      no: "写成 Yes，大小写不对，判题算错。"
    }
  ],

  /* ---------------- J052 简单计算器 ---------------- */
  'J052': [
    {
      at: "cin >> a >> b >> op;",
      right: "cin >> a >> b >> op;",
      wrong: "cin >> op >> a >> b;",
      ask: "输入是「两个数 + 一个符号」，读的顺序怎么写？",
      yes: "先读两个数，最后读符号。",
      no: "先读符号就把数字读进了字符盒子，1 2 + 会变成 Invalid operator!。"
    },
    {
      at: "if (op == '+') cout << a + b << endl;",
      right: "if (op == '+') cout << a + b << endl;",
      wrong: "if (op == '+') cout << a - b << endl;",
      ask: "认到加号要算什么？",
      yes: "加号就算加法。",
      no: "写成减号，输入 1 2 + 会输出 −1。"
    },
    {
      at: "if (op == '+') cout << a + b << endl;",
      right: "if (op == '+') cout << a + b << endl;",
      wrong: "if (op == '+') cout << a * b << endl;",
      ask: "加号这一支输出什么？",
      yes: "a + b。",
      no: "写成乘法，输入 1 2 + 会输出 2。"
    },
    {
      at: "else if (op == '-') cout << a - b << endl;",
      right: "else if (op == '-') cout << a - b << endl;",
      wrong: "else if (op == '-') cout << a + b << endl;",
      ask: "认到减号要算什么？",
      yes: "减号就算减法 a − b。",
      no: "写成加法，输入 5 3 − 会输出 8（正确是 2）。"
    },
    {
      at: "else cout << a / b << endl;",
      right: "else cout << a / b << endl;",
      wrong: "else cout << a % b << endl;",
      ask: "除号这一支要算的是商还是余数？",
      yes: "题目是除法，要商（整除）。",
      no: "写成 % 算的是余数，输入 7 2 / 会输出 1（正确是 3）。"
    }
  ]

});
