/* ============================================================
   手写的「代码填空」练习 —— 第 43 批（J223–J227）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J223 true ---------------- */
  'J223': [
    {
      at: "x = a / 10;",
      right: "x = a / 10;",
      wrong: "x = a * 10;",
      ask: "第一个属性被放大了 10 倍，真实值怎么求？",
      yes: "除以 10 还原。",
      no: "写成乘 10 就更大了。"
    },
    {
      at: "y = b * 10;",
      right: "y = b * 10;",
      wrong: "y = b / 10;",
      ask: "第二个属性被缩小了 10 倍，真实值怎么求？",
      yes: "乘 10 还原。",
      no: "写成除以 10 就更小了。"
    },
    {
      at: "z = 10000 - x - y;",
      right: "z = 10000 - x - y;",
      wrong: "z = 10000 - x + y;",
      ask: "三个属性加起来正好 10000，第三个怎么算？",
      yes: "10000 减前两个（都减）。",
      no: "写成加 y 就不是剩下的那部分了。"
    },
    {
      at: "z = 10000 - x - y;",
      right: "z = 10000 - x - y;",
      wrong: "z = x + y;",
      ask: "第三个属性是「剩下的」，不是前两个的和",
      yes: "10000 − x − y。",
      no: "写成 x + y 就错了。"
    },
    {
      at: "cout << x << \" \" << y << \" \" << z << endl;",
      right: "cout << x << \" \" << y << \" \" << z << endl;",
      wrong: "cout << x << \" \" << z << \" \" << y << endl;",
      ask: "三个属性按什么顺序输出？",
      yes: "第一个、第二个、第三个。",
      no: "二和三换位了。"
    }
  ],

  /* ---------------- J224 value ---------------- */
  'J224': [
    {
      at: "int c = -1;",
      right: "int c = -1;",
      wrong: "int c = 0;",
      ask: "先占位表示「找不到」，用几？",
      yes: "−1（题目要求找不到时输出 −1）。",
      no: "写成 0，找不到时会输出 0。"
    },
    {
      at: "if (x == z * t && y == w * t) {",
      right: "if (x == z * t && y == w * t) {",
      wrong: "if (x == z * t || y == w * t) {",
      ask: "两半都要成同一个比例，怎么连？",
      yes: "两个都要成立，用 &&。",
      no: "用 || 只要一半对上就算，会找错 c。"
    },
    {
      at: "if (x == z * t && y == w * t) {",
      right: "if (x == z * t && y == w * t) {",
      wrong: "if (x == z + t && y == w + t) {",
      ask: "「成比例」是乘还是加？",
      yes: "x = z × c，是乘。",
      no: "写成加就不是倍数关系了。"
    },
    {
      at: "c = t;",
      right: "c = t;",
      wrong: "c = 1;",
      ask: "找到倍数时记下什么？",
      yes: "记下这个 t。",
      no: "写死 1 就永远输出 1。"
    },
    {
      at: "cin >> x >> y >> z >> w;",
      right: "cin >> x >> y >> z >> w;",
      wrong: "cin >> x >> z >> y >> w;",
      ask: "四个数是 x、y、z、w，按顺序读",
      yes: "按题目顺序读。",
      no: "顺序打乱，配对就错了。"
    }
  ],

  /* ---------------- J225 相识于 2016 ---------------- */
  'J225': [
    {
      at: "ans = (x - 2016) * 12 + (y - 8) + 1;",
      right: "ans = (x - 2016) * 12 + (y - 8) + 1;",
      wrong: "ans = (x - 2016) * 12 + (y - 8);",
      ask: "2016 年 8 月是第几个月？",
      yes: "第 1 个月，所以要 +1。",
      no: "不加 1，2016 年 8 月会输出 0。"
    },
    {
      at: "ans = (x - 2016) * 12 + (y - 8) + 1;",
      right: "ans = (x - 2016) * 12 + (y - 8) + 1;",
      wrong: "ans = (x - 2016) + (y - 8) * 12 + 1;",
      ask: "年差要换成月，乘 12 的是哪一项？",
      yes: "年差乘 12（(x−2016)×12）。",
      no: "乘错项就完全不对了。"
    },
    {
      at: "ans = (x - 2016) * 12 + (y - 8) + 1;",
      right: "ans = (x - 2016) * 12 + (y - 8) + 1;",
      wrong: "ans = (x - 2016) * 12 - (y - 8) + 1;",
      ask: "月份差是加还是减？",
      yes: "往后数，加月差。",
      no: "写成减，后面的月份会算成负数。"
    },
    {
      at: "cin >> x >> y;",
      right: "cin >> x >> y;",
      wrong: "cin >> y >> x;",
      ask: "先给年份还是月份？",
      yes: "先 x（年），再 y（月）。",
      no: "读反了，年份和月份互换。"
    },
    {
      at: "cout << ans << endl;",
      right: "cout << ans << endl;",
      wrong: "cout << x << endl;",
      ask: "最后输出什么？",
      yes: "第几个月 ans。",
      no: "输出 x 是年份。"
    }
  ],

  /* ---------------- J226 游戏与共同语言 ---------------- */
  'J226': [
    {
      at: "if (wa > wb) cout << \"A\" << endl;",
      right: "if (wa > wb) cout << \"A\" << endl;",
      wrong: "if (wa >= wb) cout << \"A\" << endl;",
      ask: "胜局数一样时，还能直接判 A 赢吗？",
      yes: "不能，要往下比净胜；所以这里是严格大于。",
      no: "写成 >=，10 对 10 直接报 A（正确 B）。"
    },
    {
      at: "else if (ca > cb) cout << \"A\" << endl;",
      right: "else if (ca > cb) cout << \"A\" << endl;",
      wrong: "else if (ca < cb) cout << \"A\" << endl;",
      ask: "净胜数高的那队靠前，是 A 还是 B？",
      yes: "ca > cb 说明 A 的净胜高，报 A。",
      no: "条件写反，样例会报 A（正确 B）。"
    },
    {
      at: "else if (ca < cb) cout << \"B\" << endl;",
      right: "else if (ca < cb) cout << \"B\" << endl;",
      wrong: "else if (ca < cb) cout << \"A\" << endl;",
      ask: "A 的净胜更低时报谁？",
      yes: "报 B。",
      no: "报 A 就和上一条矛盾了。"
    },
    {
      at: "else if (ta < tb) cout << \"A\" << endl;",
      right: "else if (ta < tb) cout << \"A\" << endl;",
      wrong: "else if (ta > tb) cout << \"A\" << endl;",
      ask: "平局记录「低」的靠前",
      yes: "ta < tb 说明 A 平局少，报 A。",
      no: "写成 > 正好反了。"
    },
    {
      at: "cin >> wb >> cb >> tb;",
      right: "cin >> wb >> cb >> tb;",
      wrong: "cin >> cb >> wb >> tb;",
      ask: "第二行是 B 队的胜局、净胜、平局",
      yes: "按顺序读。",
      no: "胜局和净胜换位，比较就全乱了。"
    }
  ],

  /* ---------------- J227 灵感 ---------------- */
  'J227': [
    {
      at: "int am = a + b;",
      right: "int am = a + b;",
      wrong: "int am = a - b;",
      ask: "上午两篇的字数之和怎么算？",
      yes: "a + b。",
      no: "写成减就不是和了。"
    },
    {
      at: "int pm = c + d;",
      right: "int pm = c + d;",
      wrong: "int pm = c - d;",
      ask: "下午两篇的字数之和怎么算？",
      yes: "c + d。",
      no: "写成减就不是和了。"
    },
    {
      at: "if (pm > am) cout << \"Yes\" << endl;",
      right: "if (pm > am) cout << \"Yes\" << endl;",
      wrong: "if (pm >= am) cout << \"Yes\" << endl;",
      ask: "题目说「严格大于」，相等算不算？",
      yes: "不算，所以要严格大于。",
      no: "写成 >=，3 3 4 2（上下午都是 6）会输出 Yes。"
    },
    {
      at: "if (pm > am) cout << \"Yes\" << endl;",
      right: "if (pm > am) cout << \"Yes\" << endl;",
      wrong: "if (am > pm) cout << \"Yes\" << endl;",
      ask: "谁比谁大才输出 Yes？",
      yes: "下午比上午大。",
      no: "写反了，3 2 4 5 会输出 No。"
    },
    {
      at: "if (pm > am) cout << \"Yes\" << endl;",
      right: "if (pm > am) cout << \"Yes\" << endl;",
      wrong: "if (pm > am) cout << \"YES\" << endl;",
      ask: "题目要输出什么词？",
      yes: "Yes（首字母大写）。",
      no: "全大写 YES 不对。"
    }
  ]

});
