/* ============================================================
   手写的「代码填空」练习 —— 第 45 批（J233–J237）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J233 Giants ---------------- */
  'J233': [
    {
      at: "e = A + B;",
      right: "e = A + B;",
      wrong: "e = A - B;",
      ask: "type 为 0 时能量怎么算？",
      yes: "A + B（不扣抗性）。",
      no: "写成减；3 4 会输出 −1（正确 7）。"
    },
    {
      at: "if (type == 1) e = p + q;",
      right: "if (type == 1) e = p + q;",
      wrong: "if (type == 0) e = p + q;",
      ask: "哪种 type 才用「两个差相加」的公式？",
      yes: "type == 1。",
      no: "条件写反，type 0 的样例会输出 3（正确 7）。"
    },
    {
      at: "p = A - C;",
      right: "p = A - C;",
      wrong: "p = A + C;",
      ask: "攻击力要减掉什么？",
      yes: "减物理抗性 C。",
      no: "写成加，type 1 的能量就偏大。"
    },
    {
      at: "q = B - D;",
      right: "q = B - D;",
      wrong: "q = B + D;",
      ask: "魔法强度要减掉什么？",
      yes: "减魔法抗性 D。",
      no: "写成加，type 1 的能量就偏大。"
    },
    {
      at: "cin >> type >> A >> B >> C >> D;",
      right: "cin >> type >> A >> B >> C >> D;",
      wrong: "cin >> type >> A >> C >> B >> D;",
      ask: "顺序是「类型、攻击、强度、物抗、魔抗」",
      yes: "按题目顺序读五个。",
      no: "B 和 C 换位，抗性和强度就串了。"
    }
  ],

  /* ---------------- J234 温度转换 ---------------- */
  'J234': [
    {
      at: "C = K - 273.15;",
      right: "C = K - 273.15;",
      wrong: "C = K + 273.15;",
      ask: "摄氏温度 = 开尔文 − 273.15",
      yes: "减 273.15。",
      no: "写成加，温度就完全不对了。"
    },
    {
      at: "F = C * 1.8 + 32;",
      right: "F = C * 1.8 + 32;",
      wrong: "F = C * 1.8;",
      ask: "华氏 = 摄氏 × 1.8 再加 32",
      yes: "别漏了加 32。",
      no: "漏掉 +32，412 开尔文算出来不会超过 212，会输出数字而不是提示。"
    },
    {
      at: "F = C * 1.8 + 32;",
      right: "F = C * 1.8 + 32;",
      wrong: "F = C + 32;",
      ask: "摄氏到华氏要先乘 1.8",
      yes: "C * 1.8 + 32。",
      no: "不乘 1.8，换算就错了。"
    },
    {
      at: "if (F > 212) cout << \"Temperature is too high!\" << endl;",
      right: "if (F > 212) cout << \"Temperature is too high!\" << endl;",
      wrong: "if (F >= 212) cout << \"Temperature is too high!\" << endl;",
      ask: "「高于 212」正好 212 算不算？",
      yes: "高于才是严格大于。",
      no: "写成 >=，正好 212 也会报太高。"
    },
    {
      at: "else printf(\"%.2f %.2f\\n\", C, F);",
      right: "else printf(\"%.2f %.2f\\n\", C, F);",
      wrong: "else printf(\"%.2f %.2f\\n\", F, C);",
      ask: "先输出摄氏还是华氏？",
      yes: "先 C 后 F。",
      no: "顺序反了。"
    }
  ],

  /* ---------------- J235 奇数和偶数 ---------------- */
  'J235': [
    {
      at: "int n, i, a, odd = 0, even = 0;",
      right: "int n, i, a, odd = 0, even = 0;",
      wrong: "int n, i, a, odd, even;",
      ask: "两个计数器一开始都是几？",
      yes: "都是 0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "if (a % 2 != 0) odd++;",
      right: "if (a % 2 != 0) odd++;",
      wrong: "if (a % 2 == 0) odd++;",
      ask: "什么样的数是奇数？",
      yes: "除以 2 有余数（a % 2 != 0）。",
      no: "条件写反，奇偶全反了。"
    },
    {
      at: "else even++;",
      right: "else even++;",
      wrong: "else odd++;",
      ask: "不是奇数的那一支，该给谁加一？",
      yes: "给偶数计数器 even。",
      no: "两个都加奇数，偶数永远是 0。"
    },
    {
      at: "cout << odd << \" \" << even << endl;",
      right: "cout << odd << \" \" << even << endl;",
      wrong: "cout << even << \" \" << odd << endl;",
      ask: "先输出奇数还是偶数？",
      yes: "先奇数，再偶数。",
      no: "顺序反了。"
    },
    {
      at: "for (i = 0; i < n; i++) {",
      right: "for (i = 0; i < n; i++) {",
      wrong: "for (i = 0; i <= n; i++) {",
      ask: "一共 n 个数，循环几圈？",
      yes: "n 圈（0 到 n−1）。",
      no: "写成 <= n 会多读一个数，计数就不准了。"
    }
  ],

  /* ---------------- J236 数位和 ---------------- */
  'J236': [
    {
      at: "long long x, best = 0, s, t;",
      right: "long long x, best = 0, s, t;",
      wrong: "int x, best = 0, s, t;",
      ask: "每个数不超过 10¹²，用哪种盒子？",
      yes: "long long。",
      no: "int 装不下 10¹²。"
    },
    {
      at: "s = 0;",
      right: "s = 0;",
      wrong: "s = 1;",
      ask: "每个数的数位和都要从 0 重新加",
      yes: "每轮清零。",
      no: "从 1 开始，每个数位和都多 1。"
    },
    {
      at: "t = x;",
      right: "t = x;",
      wrong: "t = 0;",
      ask: "拆位之前要不要把 x 抄一份？",
      yes: "抄进 t，原数 x 留着备用。",
      no: "t = 0 的话循环一次都不进，数位和全是 0。"
    },
    {
      at: "s = s + t % 10;",
      right: "s = s + t % 10;",
      wrong: "s = s + t / 10;",
      ask: "数位和加的是末位数字",
      yes: "t % 10。",
      no: "加商就不是数位和了。"
    },
    {
      at: "if (s > best) best = s;",
      right: "if (s > best) best = s;",
      wrong: "if (s < best) best = s;",
      ask: "要最大值，什么时候换？",
      yes: "比当前最大的还大才换。",
      no: "条件写反，最后 best 会是 0。"
    }
  ],

  /* ---------------- J237 打印数字 ---------------- */
  'J237': [
    {
      at: "d[cnt] = n % 10;",
      right: "d[cnt] = n % 10;",
      wrong: "d[cnt] = n / 10;",
      ask: "每位数字怎么取？",
      yes: "末位 n % 10。",
      no: "取商就不是一位数字了。"
    },
    {
      at: "while (n > 0) {",
      right: "while (n > 0) {",
      wrong: "while (n > 1) {",
      ask: "什么时候停止取位？",
      yes: "n 变成 0 才停（每一位都要取到）。",
      no: "写成 n > 1，最高位是 1 的时候会漏掉。"
    },
    {
      at: "else if (d[i] == 2) cout << \".****\";",
      right: "else if (d[i] == 2) cout << \".****\";",
      wrong: "else if (d[i] == 2) cout << \"****.\";",
      ask: "数字 2 的第 4 行，星靠哪边？",
      yes: "靠右：.****",
      no: "写成 ****. 就和 3 一样了。"
    },
    {
      at: "else if (d[i] == 1) cout << \"****.\";",
      right: "else if (d[i] == 1) cout << \"****.\";",
      wrong: "else if (d[i] == 1) cout << \".....\";",
      ask: "数字 1 在中间这几行是什么样？",
      yes: "满条 ****.。",
      no: "写成全点，1 就画不出来了。"
    },
    {
      at: "if (n == 0) {",
      right: "if (n == 0) {",
      wrong: "if (n == 1) {",
      ask: "输入就是 0 的时候要特殊处理",
      yes: "n == 0 时手动塞一个 0 进去。",
      no: "写成 1，输入 0 会一位都取不到，五行都是空的。"
    }
  ]

});
