/* ============================================================
   手写的「代码填空」练习 —— N2.7 第 11 批（N051–N055）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- N051 火车票价 ---------------- */
  'N051': [
    {
      at: "s = 20 * d;",
      right: "s = 20 * d;",
      wrong: "s = 20 + d;",
      ask: "10 公里以内每公里 20 元，怎么算？",
      yes: "20 × d。",
      no: "写成加，3 公里会算成 23 元（正确 60 元）。"
    },
    {
      at: "s = 200 + 80 * ((d - 10 + 4) / 5);",
      right: "s = 200 + 80 * ((d - 10 + 4) / 5);",
      wrong: "s = 200 + 80 * ((d - 10) / 5);",
      ask: "10~50 公里每 5 公里 80 元，不满一份也按一份收",
      yes: "先加 4 再除以 5（向上取整）。",
      no: "不加 4 会少算一份，11 公里只按 1 份收费。"
    },
    {
      at: "s = 200 + 640 + 120 * ((d - 50 + 9) / 10);",
      right: "s = 200 + 640 + 120 * ((d - 50 + 9) / 10);",
      wrong: "s = 200 + 640 + 120 * (d - 50);",
      ask: "超过 50 公里是「每 10 公里 120 元」",
      yes: "先算有几份（除以 10 向上取整）再乘 120。",
      no: "直接乘公里数，55 公里会算出 1440 元（正确 960）。"
    },
    {
      at: "s = 200 + 640 + 120 * ((d - 50 + 9) / 10);",
      right: "s = 200 + 640 + 120 * ((d - 50 + 9) / 10);",
      wrong: "s = 200 + 640 + 120 * ((d - 50) / 10);",
      ask: "不满 10 公里的零头也按一份收",
      yes: "先加 9 再除以 10。",
      no: "不加 9，55 公里只剩 840 元（少了 120）。"
    },
    {
      at: "total += s;",
      right: "total += s;",
      wrong: "total = s;",
      ask: "每张票的钱怎么累计？",
      yes: "累加（total += s）。",
      no: "用 = 覆盖，最后只剩最后一张票的钱（60）。"
    }
  ],

  /* ---------------- N052 抽奖机积分 ---------------- */
  'N052': [
    {
      at: "int cur = x;",
      right: "int cur = x;",
      wrong: "int cur = 0;",
      ask: "一开始手里有多少积分？",
      yes: "x。",
      no: "从 0 起，第一台就玩不了，输出 0。"
    },
    {
      at: "if (cur < a) break;",
      right: "if (cur < a) break;",
      wrong: "if (cur <= a) break;",
      ask: "积分正好够扣，能玩吗？",
      yes: "够就玩，所以是 cur < a 才停。",
      no: "写成 <=，正好够的那台也玩不了；样例会输出 7（正确 4）。"
    },
    {
      at: "cur = cur - a + b;",
      right: "cur = cur - a + b;",
      wrong: "cur = cur + a - b;",
      ask: "玩一台是「先扣 a 再送 b」",
      yes: "cur − a + b。",
      no: "写成加 a 减 b，积分越玩越多。"
    },
    {
      at: "if (cur >= y) break;",
      right: "if (cur >= y) break;",
      wrong: "if (cur > y) break;",
      ask: "积分正好到 y 就停下",
      yes: ">= y。",
      no: "写成 >，到 y 还会继续玩下一台。"
    },
    {
      at: "for (int i = 0; i < n; i++) {",
      right: "for (int i = 0; i < n; i++) {",
      wrong: "for (int i = 0; i <= n; i++) {",
      ask: "一共 n 台机器，循环几圈？",
      yes: "n 圈。",
      no: "写成 <= n 会多读一台（读不到，数据错位）。"
    }
  ],

  /* ---------------- N053 行李托运 ---------------- */
  'N053': [
    {
      at: "int total = 0;",
      right: "int total = 0;",
      wrong: "int total = 1;",
      ask: "之前的总件数从几起？",
      yes: "0。",
      no: "从 1 起就多算一件（样例会输出 3）。"
    },
    {
      at: "if (p == 1) break;",
      right: "if (p == 1) break;",
      wrong: "if (p == 0) break;",
      ask: "读到哪一件要停下来？",
      yes: "扶苏的那件（1）。",
      no: "写成 0，第一件普通行李就停了。"
    },
    {
      at: "total++;",
      right: "total++;",
      wrong: "total += 2;",
      ask: "前面多一件，总数加几？",
      yes: "加 1。",
      no: "加 2，样例会输出 4。"
    },
    {
      at: "if (p == 0) normal++;",
      right: "if (p == 0) normal++;",
      wrong: "if (p == 0) normal += 2;",
      ask: "一件普通行李算几件？",
      yes: "一件。",
      no: "算两件，样例会输出 2 2。"
    },
    {
      at: "cout << total << ' ' << normal << '\\n';",
      right: "cout << total << ' ' << normal << '\\n';",
      wrong: "cout << normal << ' ' << total << '\\n';",
      ask: "先输出总件数还是普通件数？",
      yes: "先总件数，再普通件数。",
      no: "顺序反了。"
    }
  ],

  /* ---------------- N054 跳出格子 ---------------- */
  'N054': [
    {
      at: "int pos = 1;",
      right: "int pos = 1;",
      wrong: "int pos = 0;",
      ask: "从第几格出发？",
      yes: "1 号格。",
      no: "从 0 起就站在格子外面，一步都不用跳。"
    },
    {
      at: "pos += a[pos];",
      right: "pos += a[pos];",
      wrong: "pos += 1;",
      ask: "每次往前跳几格？",
      yes: "跳脚下这格写的数。",
      no: "固定跳 1 格，负数的格子就没意义了。"
    },
    {
      at: "steps++;",
      right: "steps++;",
      wrong: "steps += 2;",
      ask: "跳一次记几步？",
      yes: "一步。",
      no: "记两步，样例会输出 6。"
    },
    {
      at: "if (steps > n)",
      right: "if (steps > n)",
      wrong: "if (steps >= n)",
      ask: "跳的次数比格子数还多，说明在绕圈",
      yes: "steps > n 才算绕圈。",
      no: "写成 >= 会把正好 n 步的情况误判成绕圈。"
    },
    {
      at: "while (pos >= 1 && pos <= n)",
      right: "while (pos >= 1 && pos <= n)",
      wrong: "while (pos <= n)",
      ask: "跳出 1 到 n 的范围才停，左边也要卡住",
      yes: "pos >= 1 也要。",
      no: "少了左边界，跳到 0 还会继续（样例会输出 −1）。"
    }
  ],

  /* ---------------- N055 训练记录 ---------------- */
  'N055': [
    {
      at: "int happy = 0;",
      right: "int happy = 0;",
      wrong: "int happy = 1;",
      ask: "分数从几开始？",
      yes: "0。",
      no: "从 1 起，每天的输出都多 1。"
    },
    {
      at: "if (a == 0) happy += 100;",
      right: "if (a == 0) happy += 100;",
      wrong: "if (a == 0) happy -= 100;",
      ask: "休息日加还是减？",
      yes: "加 100 分。",
      no: "写成减，第一天就是 −100。"
    },
    {
      at: "cnt++;",
      right: "cnt++;",
      wrong: "cnt += 2;",
      ask: "多一场模拟赛，场次加几？",
      yes: "加 1。",
      no: "加 2 会把奇偶场搞乱，加减全错。"
    },
    {
      at: "if (cnt % 2 == 1) happy += 50;",
      right: "if (cnt % 2 == 1) happy += 50;",
      wrong: "if (cnt % 2 == 0) happy += 50;",
      ask: "奇数场加 50 还是偶数场？",
      yes: "奇数场加 50。",
      no: "条件写反，第一场就减分了。"
    },
    {
      at: "else happy -= 30;",
      right: "else happy -= 30;",
      wrong: "else happy += 30;",
      ask: "偶数场怎么算？",
      yes: "减 30。",
      no: "写成加，样例会输出 210。"
    }
  ]

});
