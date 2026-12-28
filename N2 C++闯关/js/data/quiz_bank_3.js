/* ============================================================
   手写的「代码填空」练习 —— 第 3 批（J027–J030）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J027 计算球的体积 ---------------- */
  'J027': [
    {
      at: "cout << fixed << setprecision(5) << 4.0 / 3 * 3.14 * r * r * r << endl;",
      right: "cout << fixed << setprecision(5) << 4.0 / 3 * 3.14 * r * r * r << endl;",
      wrong: "cout << fixed << setprecision(5) << 4 / 3 * 3.14 * r * r * r << endl;",
      ask: "公式里的 4/3 是分数，直接写 4 / 3 行不行？",
      yes: "写成 4.0 / 3，才是小数除法，得到 1.333…",
      no: "两个整数相除只留整数部分，4 / 3 变成 1，体积只剩正确的四分之一（130.83333）。"
    },
    {
      at: "cout << fixed << setprecision(5) << 4.0 / 3 * 3.14 * r * r * r << endl;",
      right: "cout << fixed << setprecision(5) << 4.0 / 3 * 3.14 * r * r * r << endl;",
      wrong: "cout << fixed << setprecision(5) << 4.0 / 3 * 3.14 * r * r << endl;",
      ask: "球的体积公式里，r 要乘几次？",
      yes: "V = 4/3 · π · r³，r 要乘三次。",
      no: "只乘了两次，等于用面积去算体积，结果差一个 r 倍（20.93333）。"
    },
    {
      at: "cout << fixed << setprecision(5) << 4.0 / 3 * 3.14 * r * r * r << endl;",
      right: "cout << fixed << setprecision(5) << 4.0 / 3 * 3.14 * r * r * r << endl;",
      wrong: "cout << fixed << setprecision(5) << 4.0 / 3 * 3.14159 * r * r * r << endl;",
      ask: "题目里的 π 取多少？",
      yes: "题目说取 π = 3.14，就写 3.14。",
      no: "用 3.14159 虽然更精确，但和题目要求的答案对不上（523.59878 ≠ 523.33333）。"
    },
    {
      at: "cout << fixed << setprecision(5) << 4.0 / 3 * 3.14 * r * r * r << endl;",
      right: "cout << fixed << setprecision(5) << 4.0 / 3 * 3.14 * r * r * r << endl;",
      wrong: "cout << setprecision(5) << 4.0 / 3 * 3.14 * r * r * r << endl;",
      ask: "要「小数点后 5 位」，只写 setprecision(5) 行不行？",
      yes: "fixed + setprecision(5) 才是 5 位小数。",
      no: "没有 fixed，5 是有效数字位数，输出 523.33，少了两位。"
    },
    {
      at: "cout << fixed << setprecision(5) << 4.0 / 3 * 3.14 * r * r * r << endl;",
      right: "cout << fixed << setprecision(5) << 4.0 / 3 * 3.14 * r * r * r << endl;",
      wrong: "cout << fixed << setprecision(2) << 4.0 / 3 * 3.14 * r * r * r << endl;",
      ask: "题目要保留几位小数？",
      yes: "题目说保留小数点后 5 位。",
      no: "写成 2 只留两位（523.33），不够。"
    }
  ],

  /* ---------------- J028 反向输出一个三位数 ---------------- */
  'J028': [
    {
      at: "cout << n % 10 << n / 10 % 10 << n / 100 << endl;",
      right: "cout << n % 10 << n / 10 % 10 << n / 100 << endl;",
      wrong: "cout << n / 100 << n / 10 % 10 << n % 10 << endl;",
      ask: "要「反向」输出，先输出哪一位？",
      yes: "先个位（n % 10），再十位，最后百位。",
      no: "这样是从百位开始，输出的是原来的 358，没反过来。"
    },
    {
      at: "cout << n % 10 << n / 10 % 10 << n / 100 << endl;",
      right: "cout << n % 10 << n / 10 % 10 << n / 100 << endl;",
      wrong: "cout << n % 10 << n / 100 << n / 10 % 10 << endl;",
      ask: "三个数的输出顺序是什么？",
      yes: "个位 → 十位 → 百位，才是倒过来。",
      no: "这样是 个位 → 百位 → 十位，358 会输出成 835。"
    },
    {
      at: "cout << n % 10 << n / 10 % 10 << n / 100 << endl;",
      right: "cout << n % 10 << n / 10 % 10 << n / 100 << endl;",
      wrong: "cout << n % 10 << n / 10 % 10 << n / 1000 << endl;",
      ask: "百位怎么算出来？",
      yes: "三位数的百位是 n / 100。",
      no: "除以 1000 得 0，358 会输出成 850。"
    },
    {
      at: "cout << n % 10 << n / 10 % 10 << n / 100 << endl;",
      right: "cout << n % 10 << n / 10 % 10 << n / 100 << endl;",
      wrong: "cout << n % 100 << n / 100 << endl;",
      ask: "个位、十位、百位要一个一个输出，能不能两位两位来？",
      yes: "三位分开输出，前导 0 才会保留。",
      no: "n % 100 一下子输出两位（58），顺序就不对了。"
    },
    {
      at: "cout << n % 10 << n / 10 % 10 << n / 100 << endl;",
      right: "cout << n % 10 << n / 10 % 10 << n / 100 << endl;",
      wrong: "cout << n % 10 * 100 + n / 10 % 10 * 10 + n / 100 << endl;",
      ask: "能不能算出「倒过来的数」再输出？",
      yes: "要一位一位输出，输入 100 才会输出 001。",
      no: "拼成一个整数后，开头的 0 就没了：输入 100 会输出 1，不是 001。"
    },
    {
      at: "cout << n % 10 << n / 10 % 10 << n / 100 << endl;",
      right: "cout << n % 10 << n / 10 % 10 << n / 100 << endl;",
      wrong: "cout << n % 10 + n / 10 % 10 + n / 100 << endl;",
      ask: "这一行要输出三位，还是它们的和？",
      yes: "题目要的是把三个数字按倒序打出来。",
      no: "这样算出的是三个数字加起来（3+5+8=16），不是倒过来的数。"
    }
  ],

  /* ---------------- J029 大象喝水 ---------------- */
  'J029': [
    {
      at: "cout << ceil(20000 / (3.14 * r * r * h)) << endl;",
      right: "cout << ceil(20000 / (3.14 * r * r * h)) << endl;",
      wrong: "cout << 20000 / (3.14 * r * r * h) << endl;",
      ask: "一桶装 6419.9 立方厘米，20000 立方厘米要几桶？",
      yes: "3.1 桶也要喝 4 桶才够，所以要用 ceil 向上取整。",
      no: "不取整会输出 3.11456…，题目要的是整数桶数。"
    },
    {
      at: "cout << ceil(20000 / (3.14 * r * r * h)) << endl;",
      right: "cout << ceil(20000 / (3.14 * r * r * h)) << endl;",
      wrong: "cout << floor(20000 / (3.14 * r * r * h)) << endl;",
      ask: "「至少要喝几桶」——比 3 多一点的时候，该往上还是往下？",
      yes: "不够就得再喝一桶，所以是向上取整 ceil。",
      no: "floor 往下取整，3.1 桶会变成 3 桶，可 3 桶其实不够。"
    },
    {
      at: "cout << ceil(20000 / (3.14 * r * r * h)) << endl;",
      right: "cout << ceil(20000 / (3.14 * r * r * h)) << endl;",
      wrong: "cout << ceil(20 / (3.14 * r * r * h)) << endl;",
      ask: "20 升要换成多少立方厘米？",
      yes: "1 升 = 1000 立方厘米，20 升 = 20000 立方厘米。",
      no: "直接用 20 就少算了 1000 倍，一桶就够，答案变成 1。"
    },
    {
      at: "cout << ceil(20000 / (3.14 * r * r * h)) << endl;",
      right: "cout << ceil(20000 / (3.14 * r * r * h)) << endl;",
      wrong: "cout << ceil(20000 / (3.14 * r * h)) << endl;",
      ask: "圆柱形水桶的体积怎么算？",
      yes: "底面积 πr² 再乘高 h，r 要乘两次。",
      no: "少乘一个 r，桶的容量算小了，桶数就会算多。"
    },
    {
      at: "cin >> h >> r;",
      right: "cin >> h >> r;",
      wrong: "cin >> r >> h;",
      ask: "题目先给哪个数？",
      yes: "先给深 h，再给底面半径 r。",
      no: "读反了，h 拿到半径、r 拿到深，算出来的桶数不对（样例会输出 2，正确是 3）。"
    }
  ],

  /* ---------------- J030 计算线段长度 ---------------- */
  'J030': [
    {
      at: "cout << fixed << setprecision(3) << sqrt((xa - xb) * (xa - xb) + (ya - yb) * (ya - yb)) << endl;",
      right: "cout << fixed << setprecision(3) << sqrt((xa - xb) * (xa - xb) + (ya - yb) * (ya - yb)) << endl;",
      wrong: "cout << fixed << setprecision(3) << (xa - xb) * (xa - xb) + (ya - yb) * (ya - yb) << endl;",
      ask: "两个差的平方加起来以后，还要做什么？",
      yes: "勾股定理最后要开根号。",
      no: "不开方得到的是平方和（2.000），不是长度（1.414）。"
    },
    {
      at: "cout << fixed << setprecision(3) << sqrt((xa - xb) * (xa - xb) + (ya - yb) * (ya - yb)) << endl;",
      right: "cout << fixed << setprecision(3) << sqrt((xa - xb) * (xa - xb) + (ya - yb) * (ya - yb)) << endl;",
      wrong: "cout << fixed << setprecision(3) << sqrt((xa - xb) + (ya - yb)) << endl;",
      ask: "两个坐标差要先平方再相加，为什么？",
      yes: "先平方，负数也会变正，才是勾股定理。",
      no: "没平方，1−2 和 1−2 加起来是 −2，开根号得到 nan。"
    },
    {
      at: "cout << fixed << setprecision(3) << sqrt((xa - xb) * (xa - xb) + (ya - yb) * (ya - yb)) << endl;",
      right: "cout << fixed << setprecision(3) << sqrt((xa - xb) * (xa - xb) + (ya - yb) * (ya - yb)) << endl;",
      wrong: "cout << fixed << setprecision(3) << sqrt((xa - xb) * (xa - xb) - (ya - yb) * (ya - yb)) << endl;",
      ask: "两个平方之间是加还是减？",
      yes: "勾股定理是「两条直角边的平方和」。",
      no: "写成减号，1−2 和 1−2 时得到 0，长度变成 0.000。"
    },
    {
      at: "cin >> xa >> ya >> xb >> yb;",
      right: "cin >> xa >> ya >> xb >> yb;",
      wrong: "cin >> xa >> xb >> ya >> yb;",
      ask: "输入是两行：第一行 A 的 x、y，第二行 B 的 x、y。读的顺序怎么排？",
      yes: "按题目顺序：xa、ya、xb、yb。",
      no: "中途换了顺序，1 1 / 2 2 会变成 xa=1、xb=1、ya=2、yb=2，算出来长度是 0。"
    },
    {
      at: "cout << fixed << setprecision(3) << sqrt((xa - xb) * (xa - xb) + (ya - yb) * (ya - yb)) << endl;",
      right: "cout << fixed << setprecision(3) << sqrt((xa - xb) * (xa - xb) + (ya - yb) * (ya - yb)) << endl;",
      wrong: "cout << setprecision(3) << sqrt((xa - xb) * (xa - xb) + (ya - yb) * (ya - yb)) << endl;",
      ask: "要保留 3 位小数，要不要 fixed？",
      yes: "fixed + setprecision(3) 才是小数点后 3 位。",
      no: "没有 fixed，3 是有效数字位数，输出 1.41，少了第三位。"
    }
  ]

});
