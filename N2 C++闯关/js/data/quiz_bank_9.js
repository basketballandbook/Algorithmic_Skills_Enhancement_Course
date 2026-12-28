/* ============================================================
   手写的「代码填空」练习 —— 第 9 批（J053–J056）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J053 求一元二次方程 ---------------- */
  'J053': [
    {
      at: "double d = b * b - 4 * a * c;",
      right: "double d = b * b - 4 * a * c;",
      wrong: "double d = b * 2 - 4 * a * c;",
      ask: "判别式里的 b² 该怎么写？",
      yes: "b 乘自己：b * b。",
      no: "b * 2 只是 b 的两倍，判别式算错，根全都不对。"
    },
    {
      at: "double d = b * b - 4 * a * c;",
      right: "double d = b * b - 4 * a * c;",
      wrong: "double d = b * b - 4 * a + c;",
      ask: "4ac 是乘还是加？",
      yes: "是 4 × a × c。",
      no: "写成 4 * a + c 就不是 4ac 了。"
    },
    {
      at: "double x1 = (-b - s) / (2 * a);",
      right: "double x1 = (-b - s) / (2 * a);",
      wrong: "double x1 = (-b - s) / 2 * a;",
      ask: "分母是整个 2a，括号该括在哪？",
      yes: "要先算出 2 * a 再除，所以分母写 (2 * a)。",
      no: "先除以 2 再乘 a，等于除以 2 又乘回去，数就错了。"
    },
    {
      at: "double x1 = (-b - s) / (2 * a);",
      right: "double x1 = (-b - s) / (2 * a);",
      wrong: "double x1 = (-b + s) / (2 * a);",
      ask: "两个根一个是 −b−√d，一个是 −b+√d，别写成一样的",
      yes: "x1 用减号，x2 用加号。",
      no: "两个根都写成加号，输出会变成两根相同。"
    },
    {
      at: "if (d < 0) cout << \"No answer!\" << endl;",
      right: "if (d < 0) cout << \"No answer!\" << endl;",
      wrong: "if (d <= 0) cout << \"No answer!\" << endl;",
      ask: "d 正好等于 0 的时候，是有根还是没根？",
      yes: "d = 0 有两个相同的实根，要往下算。",
      no: "写成 <= 0，重根的情况会被当成没答案。"
    },
    {
      at: "if (x1 > x2) {",
      right: "if (x1 > x2) {",
      wrong: "if (x1 < x2) {",
      ask: "题目要求小根在前，什么时候要交换？",
      yes: "x1 比 x2 大的时候换一下，小的就到前面了。",
      no: "条件写反就不换了；样例会输出 x1=1.68075;x2=-0.44781，大的在前面。"
    },
    {
      at: "cout << fixed << setprecision(5);",
      right: "cout << fixed << setprecision(5);",
      wrong: "cout << setprecision(5);",
      ask: "题目要「精确到小数点后 5 位」",
      yes: "fixed + setprecision(5) 才是小数后 5 位。",
      no: "没有 fixed，5 是有效数字，1.68075 会输出成 1.6808。"
    },
    {
      at: "cout << \"x1=\" << x1 << \";x2=\" << x2 << endl;",
      right: "cout << \"x1=\" << x1 << \";x2=\" << x2 << endl;",
      wrong: "cout << \"x1=\" << x1 << \",x2=\" << x2 << endl;",
      ask: "两个根之间用什么符号隔开？",
      yes: "题目规定用分号：x1=…;x2=…。",
      no: "写成逗号，格式和题目对不上。"
    }
  ],

  /* ---------------- J054 求平均年龄 ---------------- */
  'J054': [
    {
      at: "int sum = 0;",
      right: "int sum = 0;",
      wrong: "int sum;",
      ask: "用来累加年龄总和的盒子，一开头怎么处理？",
      yes: "必须从 0 开始，加多少就是多少。",
      no: "没给初值，盒子里是随机的旧数，总和是乱的。"
    },
    {
      at: "sum += x;",
      right: "sum += x;",
      wrong: "sum = x;",
      ask: "每读到一个年龄，总和要怎么变？",
      yes: "在原来的总和上再加（sum += x）。",
      no: "每次都用新的覆盖，最后只剩最后一个年龄；输入 18 17 会输出 8.50。"
    },
    {
      at: "sum += x;",
      right: "sum += x;",
      wrong: "sum = sum - x;",
      ask: "累加是加还是减？",
      yes: "求总和要把每个年龄加进去。",
      no: "写成减号，总和会越减越小。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "班上有 n 个人，循环要转几圈？",
      yes: "n 个人就是 n 圈，1 到 n 都要转到。",
      no: "写成 i < n 只转了 n−1 圈；输入 2 个年龄会漏掉最后一个，输出 9.00。"
    },
    {
      at: "printf(\"%.2f\\n\", sum * 1.0 / n);",
      right: "printf(\"%.2f\\n\", sum * 1.0 / n);",
      wrong: "printf(\"%.2f\\n\", sum / n);",
      ask: "sum 和 n 都是整数，直接相除会怎样？",
      yes: "先乘 1.0 变成小数再除，才留得住小数部分。",
      no: "两个整数相除只留整数部分；18+17=35，35/2 得 17，输出 17.00，正确是 17.50。"
    },
    {
      at: "printf(\"%.2f\\n\", sum * 1.0 / n);",
      right: "printf(\"%.2f\\n\", sum * 1.0 / n);",
      wrong: "printf(\"%.2f\\n\", sum / n * 1.0);",
      ask: "先除后乘 1.0 行不行？",
      yes: "要先变成小数再除。",
      no: "先除就已经把小数丢了，再乘 1.0 也救不回来，输出 17.00。"
    },
    {
      at: "printf(\"%.2f\\n\", sum * 1.0 / n);",
      right: "printf(\"%.2f\\n\", sum * 1.0 / n);",
      wrong: "printf(\"%f\\n\", sum * 1.0 / n);",
      ask: "题目要求保留几位小数？",
      yes: "题目虽然没写死，但样例是两位：%.2f。",
      no: "%f 会输出 17.500000 六位，和样例对不上。"
    }
  ],

  /* ---------------- J055 均值 ---------------- */
  'J055': [
    {
      at: "double sum = 0;",
      right: "double sum = 0;",
      wrong: "int sum = 0;",
      ask: "样本是 1.0、3.0 这样的小数，求和器该用哪种类型？",
      yes: "用 double，小数部分才留得住。",
      no: "用 int 会把每个小数截成整数；输入 1.5 2.5 会输出 2.0000（正确是 2.0000 但 1.5 3.5 就错）。"
    },
    {
      at: "double sum = 0;",
      right: "double sum = 0;",
      wrong: "double sum;",
      ask: "求和器一开头要不要给初值？",
      yes: "从 0 开始，加多少就是多少。",
      no: "没给初值，里面是随机的旧数。"
    },
    {
      at: "sum += x;",
      right: "sum += x;",
      wrong: "sum = x;",
      ask: "每读一个样本，总和怎么变？",
      yes: "在原来的基础上加（sum += x）。",
      no: "每次覆盖，最后只剩最后一个样本；输入 1.0 3.0 会输出 1.5000。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "一共 n 个样本，循环转几圈？",
      yes: "n 圈，1 到 n 都要转。",
      no: "只转 n−1 圈，最后一个样本没加进去；输入 2 个会输出 0.5000。"
    },
    {
      at: "printf(\"%.4f\\n\", sum / n);",
      right: "printf(\"%.4f\\n\", sum / n);",
      wrong: "printf(\"%.2f\\n\", sum / n);",
      ask: "样例输出保留了几位小数？",
      yes: "四位：2.0000。",
      no: "写成 %.2f 会输出 2.00，少两位。"
    }
  ],

  /* ---------------- J056 求整数的和与均值 ---------------- */
  'J056': [
    {
      at: "int sum = 0;",
      right: "int sum = 0;",
      wrong: "int sum;",
      ask: "求和器一开头怎么处理？",
      yes: "从 0 开始加。",
      no: "没给初值，总和是乱数。"
    },
    {
      at: "sum += x;",
      right: "sum += x;",
      wrong: "sum = x;",
      ask: "每读一个数，总和怎么变？",
      yes: "累加：sum += x。",
      no: "每次覆盖，最后只剩最后一个数；样例会输出 222 55.50000。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "n 个数要读几轮？",
      yes: "n 轮，1 到 n。",
      no: "少读一个，和与均值都不对（样例会输出 909 303.00000）。"
    },
    {
      at: "printf(\"%d %.5f\\n\", sum, sum * 1.0 / n);",
      right: "printf(\"%d %.5f\\n\", sum, sum * 1.0 / n);",
      wrong: "printf(\"%d %.5f\\n\", sum, sum / n);",
      ask: "均值怎么算才对？",
      yes: "先乘 1.0 变成小数再除，才留得住小数。",
      no: "两个整数相除只留整数部分：1131/4 得 282，输出 282.00000，正确是 282.75000。"
    },
    {
      at: "printf(\"%d %.5f\\n\", sum, sum * 1.0 / n);",
      right: "printf(\"%d %.5f\\n\", sum, sum * 1.0 / n);",
      wrong: "printf(\"%d%.5f\\n\", sum, sum * 1.0 / n);",
      ask: "和与均值之间要不要空格？",
      yes: "题目要求两个数之间用一个空格隔开。",
      no: "少了空格会输出 1131282.75000，粘成一串。"
    },
    {
      at: "printf(\"%d %.5f\\n\", sum, sum * 1.0 / n);",
      right: "printf(\"%d %.5f\\n\", sum, sum * 1.0 / n);",
      wrong: "printf(\"%.5f\\n\", sum * 1.0 / n);",
      ask: "题目要先输出什么、再输出什么？",
      yes: "先输出和，再输出均值。",
      no: "只输出均值，把「和」漏掉了。"
    }
  ]

});
