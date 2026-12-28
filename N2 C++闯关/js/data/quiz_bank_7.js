/* ============================================================
   手写的「代码填空」练习 —— 第 7 批（J045–J048）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J045 晶晶赴约会 ---------------- */
  'J045': [
    {
      at: "if (d == 1 || d == 3 || d == 5) cout << \"NO\" << endl;",
      right: "if (d == 1 || d == 3 || d == 5) cout << \"NO\" << endl;",
      wrong: "if (d == 1 && d == 3 && d == 5) cout << \"NO\" << endl;",
      ask: "「1 或 3 或 5 有课」，三个条件怎么连？",
      yes: "有一天对上有课就算，用「或者」||。",
      no: "用 && 就是要求同一天既是 1 又是 3 又是 5，永远不成立，答案永远是 YES。"
    },
    {
      at: "if (d == 1 || d == 3 || d == 5) cout << \"NO\" << endl;",
      right: "if (d == 1 || d == 3 || d == 5) cout << \"NO\" << endl;",
      wrong: "if (d % 2 == 1) cout << \"NO\" << endl;",
      ask: "有课的日子是 1、3、5，能不能偷懒写成「奇数天」？",
      yes: "只有 1、3、5 三天有课，要一个个列出来。",
      no: "奇数还包括 7（星期日）；输入 7 时明明能去，却输出 NO。"
    },
    {
      at: "if (d == 1 || d == 3 || d == 5) cout << \"NO\" << endl;",
      right: "if (d == 1 || d == 3 || d == 5) cout << \"NO\" << endl;",
      wrong: "if (d == 1 || d == 3) cout << \"NO\" << endl;",
      ask: "晶晶哪天有课？",
      yes: "星期一、三、五，三天都要列。",
      no: "漏了星期五：输入 5 会被判成能去。"
    },
    {
      at: "else cout << \"YES\" << endl;",
      right: "else cout << \"YES\" << endl;",
      wrong: "else cout << \"yes\" << endl;",
      ask: "能去的时候输出什么？",
      yes: "题目要求全大写：YES。",
      no: "写成小写 yes，判题算错。"
    }
  ],

  /* ---------------- J046 骑车与走路 ---------------- */
  'J046': [
    {
      at: "double bike = 50 + d / 3.0;",
      right: "double bike = 50 + d / 3.0;",
      wrong: "double bike = d / 3.0;",
      ask: "骑车的时间只有路上那段吗？",
      yes: "还要加上找车开锁 27 秒、停车锁车 23 秒，一共 50 秒。",
      no: "少了 50 秒，骑车看着特别快；输入 1 会输出 Bike，正确是 Walk。"
    },
    {
      at: "double bike = 50 + d / 3.0;",
      right: "double bike = 50 + d / 3.0;",
      wrong: "double bike = 27 + d / 3.0;",
      ask: "找车开锁 27 秒、停车锁车 23 秒，一共要加多少？",
      yes: "27 + 23 = 50 秒，两段都要算。",
      no: "只加了 27 秒，少算 23 秒，输入 1 会输出 Bike。"
    },
    {
      at: "if (bike < walk) cout << \"Bike\" << endl;",
      right: "if (bike < walk) cout << \"Bike\" << endl;",
      wrong: "if (bike > walk) cout << \"Bike\" << endl;",
      ask: "什么时候说「骑车快」？",
      yes: "骑车花的时间更少（bike < walk）的时候。",
      no: "条件写反：骑车慢的时候反而输出 Bike。"
    },
    {
      at: "else if (walk < bike) cout << \"Walk\" << endl;",
      right: "else if (walk < bike) cout << \"Walk\" << endl;",
      wrong: "else if (walk > bike) cout << \"Walk\" << endl;",
      ask: "什么时候说「走路快」？",
      yes: "走路花的时间更少（walk < bike）。",
      no: "条件写反，和上一条撞车；输入 1 会走到 All，正确是 Walk。"
    }
  ],

  /* ---------------- J047 分段函数 ---------------- */
  'J047': [
    {
      at: "if (x < 5) y = -x + 2.5;",
      right: "if (x < 5) y = -x + 2.5;",
      wrong: "if (x < 5) y = x + 2.5;",
      ask: "第一段公式是 y = −x + 2.5，符号别弄反",
      yes: "是负的 −x，x = 1 时 y = 1.5。",
      no: "写成 +x，x = 1 会算出 3.500，正确是 1.500。"
    },
    {
      at: "if (x < 5) y = -x + 2.5;",
      right: "if (x < 5) y = -x + 2.5;",
      wrong: "if (x <= 5) y = -x + 2.5;",
      ask: "x 正好等于 5 的时候走哪一段？",
      yes: "5 ≤ x < 10 是第二段，所以第一段是 x < 5。",
      no: "写成 <= 5，x = 5 会用错公式。"
    },
    {
      at: "else if (x < 10) y = 2 - 1.5 * (x - 3) * (x - 3);",
      right: "else if (x < 10) y = 2 - 1.5 * (x - 3) * (x - 3);",
      wrong: "else if (x < 10) y = 2 - 1.5 * (x - 3);",
      ask: "第二段里 (x−3) 要乘几次？",
      yes: "公式是 (x−3)(x−3)，平方，要乘两次。",
      no: "只乘一次就不是平方了，x = 6 时答案会差很多。"
    },
    {
      at: "else y = x / 2 - 1.5;",
      right: "else y = x / 2 - 1.5;",
      wrong: "else y = x / 2 + 1.5;",
      ask: "第三段公式是 y = x/2 − 1.5，加减号别错",
      yes: "是减 1.5。",
      no: "写成加 1.5，x = 12 时会多出 3。"
    },
    {
      at: "cout << fixed << setprecision(3) << y << endl;",
      right: "cout << fixed << setprecision(3) << y << endl;",
      wrong: "cout << setprecision(3) << y << endl;",
      ask: "要保留 3 位小数，只写 setprecision(3) 行不行？",
      yes: "要 fixed + setprecision(3)。",
      no: "没有 fixed，3 是有效数字位数，1.5 会输出成 1.5，不是 1.500。"
    },
    {
      at: "cout << fixed << setprecision(3) << y << endl;",
      right: "cout << fixed << setprecision(3) << y << endl;",
      wrong: "cout << fixed << setprecision(2) << y << endl;",
      ask: "题目要保留几位小数？",
      yes: "三位。",
      no: "写 2 会输出 1.50，少一位。"
    }
  ],

  /* ---------------- J048 计算邮资 ---------------- */
  'J048': [
    {
      at: "int x, fee = 8;",
      right: "int x, fee = 8;",
      wrong: "int x, fee = 0;",
      ask: "1000 克以内（含）要收多少基本费？",
      yes: "基本费 8 元，所以从 8 开始加。",
      no: "从 0 开始就漏了基本费；输入 1200 y 会输出 9，正确是 17。"
    },
    {
      at: "if (x > 1000) fee = fee + ((x - 1000 + 499) / 500) * 4;",
      right: "if (x > 1000) fee = fee + ((x - 1000 + 499) / 500) * 4;",
      wrong: "if (x > 1000) fee = fee + ((x - 1000) / 500) * 4;",
      ask: "超出的部分不足 500 克，怎么算？",
      yes: "不足 500 克也按一份算，所以先加 499 再除以 500。",
      no: "不加 499 就把零头丢了：超出 200 克会被算成 0 份，1200 克只收 13 元。"
    },
    {
      at: "if (x > 1000) fee = fee + ((x - 1000 + 499) / 500) * 4;",
      right: "if (x > 1000) fee = fee + ((x - 1000 + 499) / 500) * 4;",
      wrong: "if (x > 1000) fee = fee + ((x - 1000 + 499) / 500) * 8;",
      ask: "每 500 克加收多少？",
      yes: "每 500 克 4 元。",
      no: "写成 8 就翻倍了；输入 1200 y 会输出 21。"
    },
    {
      at: "if (c == 'y') fee = fee + 5;",
      right: "if (c == 'y') fee = fee + 5;",
      wrong: "if (c == 'Y') fee = fee + 5;",
      ask: "题目里的加急标记是大写还是小写？",
      yes: "是小写 y（n 表示不加急）。",
      no: "写成大写 'Y' 永远不成立；输入 1200 y 会输出 12，正确是 17。"
    },
    {
      at: "if (c == 'y') fee = fee + 5;",
      right: "if (c == 'y') fee = fee + 5;",
      wrong: "if (c == 'y') fee = 5;",
      ask: "加急费是「在原来的基础上加 5」还是「变成 5」？",
      yes: "加急是额外多收 5 元，要累加。",
      no: "写成 = 5 会把原来的邮费全冲掉，只剩 5 元。"
    },
    {
      at: "cin >> x >> c;",
      right: "cin >> x >> c;",
      wrong: "cin >> c >> x;",
      ask: "输入是先重量、后字母，读的顺序怎么写？",
      yes: "先读重量 x，再读字母 c。",
      no: "读反了：字母位置拿到的是数字，后面全乱。"
    }
  ]

});
