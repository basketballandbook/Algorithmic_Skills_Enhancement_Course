/* ============================================================
   手写的「代码填空」练习 —— 第 21 批（J112–J116）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J112 不可以，总司令 ---------------- */
  'J112': [
    {
      at: "if (x > y) cout << \"NO\" << endl;",
      right: "if (x > y) cout << \"NO\" << endl;",
      wrong: "if (x > y) cout << \"no\" << endl;",
      ask: "题目有没有规定 YES/NO 的大小写？",
      yes: "这两个词大小写不敏感，写 NO 没问题。",
      no: "这一处题目说大小写不敏感，但只影响这一支；换个方向照样是错的。"
    },
    {
      at: "if (x > y) cout << \"NO\" << endl;",
      right: "if (x > y) cout << \"NO\" << endl;",
      wrong: "if (x >= y) cout << \"NO\" << endl;",
      ask: "两边概率一样高时该输出什么？",
      yes: "一样高要输出 equal probability，所以这里只能严格大于。",
      no: "写成 >=，50 50 会输出 NO，正确是 equal probability。"
    },
    {
      at: "else if (y > x) cout << \"YES\" << endl;",
      right: "else if (y > x) cout << \"YES\" << endl;",
      wrong: "else if (y >= x) cout << \"YES\" << endl;",
      ask: "这一支也该严格比较吗？",
      yes: "相等的情况留给最后的 equal probability。",
      no: "写成 >=，相等时会输出 YES。"
    },
    {
      at: "else cout << \"equal probability\" << endl;",
      right: "else cout << \"equal probability\" << endl;",
      wrong: "else cout << \"equal\" << endl;",
      ask: "一样高要输出的整句是什么？",
      yes: "equal probability，两个词都要。",
      no: "只写 equal 就和题目要求的不一样。"
    },
    {
      at: "else cout << \"equal probability\" << endl;",
      right: "else cout << \"equal probability\" << endl;",
      wrong: "else cout << \"Equal probability\" << endl;",
      ask: "这句话的大小写有要求吗？",
      yes: "题目说这句必须严格全小写。",
      no: "首字母大写就错了。"
    }
  ],

  /* ---------------- J113 计算 ---------------- */
  'J113': [
    {
      at: "int a = n / 100, b = n / 10 % 10, c = n % 10;",
      right: "int a = n / 100, b = n / 10 % 10, c = n % 10;",
      wrong: "int a = n % 100, b = n / 10 % 10, c = n % 10;",
      ask: "百位怎么取？",
      yes: "除以 100 的商（n / 100）。",
      no: "% 100 拿到的是后两位（817 → 17），百位就错了。"
    },
    {
      at: "int a = n / 100, b = n / 10 % 10, c = n % 10;",
      right: "int a = n / 100, b = n / 10 % 10, c = n % 10;",
      wrong: "int a = n / 100, b = n / 10, c = n % 10;",
      ask: "十位怎么取？",
      yes: "除以 10 再去掉个位：n / 10 % 10。",
      no: "少了 % 10，b 就是 81 这么大的数，加起来全错。"
    },
    {
      at: "int s = a + b + c;",
      right: "int s = a + b + c;",
      wrong: "int s = a * b * c;",
      ask: "题目第一行要的是「各位数字之和」",
      yes: "三个数字相加（a + b + c）。",
      no: "写成相乘，817 会算出 8×1×7 = 56，不是 16。"
    },
    {
      at: "cout << s * s << endl;",
      right: "cout << s * s << endl;",
      wrong: "cout << s + s << endl;",
      ask: "第二行要的是和的平方",
      yes: "平方就是自己乘自己（s * s）。",
      no: "写成两倍，16 会输出 32，正确是 256。"
    },
    {
      at: "cout << s * s * s << endl;",
      right: "cout << s * s * s << endl;",
      wrong: "cout << s * s << endl;",
      ask: "第三行要的是立方",
      yes: "三个 s 相乘（s * s * s）。",
      no: "写成平方，16 会输出 256，正确是 4096。"
    }
  ],

  /* ---------------- J114 三角洲 ---------------- */
  'J114': [
    {
      at: "long long ab = x;",
      right: "long long ab = x;",
      wrong: "long long ab = y;",
      ask: "A 到 B 先按哪条路算？",
      yes: "先按直路 x。",
      no: "拿 y（B–C 的路）当起始值就不是 A→B 了。"
    },
    {
      at: "if (y + z < ab) ab = y + z;",
      right: "if (y + z < ab) ab = y + z;",
      wrong: "if (y + z > ab) ab = y + z;",
      ask: "绕路什么时候替换直路？",
      yes: "绕路更短（小于）才替换。",
      no: "写成大于，就把长的路当最短了。"
    },
    {
      at: "long long ac = z;",
      right: "long long ac = z;",
      wrong: "long long ac = x;",
      ask: "A 到 C 先按哪条路算？",
      yes: "先按直路 z。",
      no: "拿 x 当起始值，样例会输出 1（正确 3）。"
    },
    {
      at: "if (x + y < ac) ac = x + y;",
      right: "if (x + y < ac) ac = x + y;",
      wrong: "if (x + y > ac) ac = x + y;",
      ask: "A→C 绕 B 是要比谁大还是谁小？",
      yes: "绕路更短才替换（小于）。",
      no: "写成大于；样例会输出 5（正确 3）。"
    },
    {
      at: "if (x + z < bc) bc = x + z;",
      right: "if (x + z < bc) bc = x + z;",
      wrong: "if (x + y < bc) bc = x + y;",
      ask: "B→C 绕 A 走的是哪两段？",
      yes: "B–A（x）加 A–C（z），也就是 x + z。",
      no: "用 x + y 绕的不是 A 了。"
    }
  ],

  /* ---------------- J115 数字口袋 ---------------- */
  'J115': [
    {
      at: "int sum = 0, i = 1;",
      right: "int sum = 0, i = 1;",
      wrong: "int sum = 0, i = 0;",
      ask: "口袋从哪个数开始装？",
      yes: "题目说从 1 开始。",
      no: "从 0 开始就会先把 0 装进去，输出多一行 0。"
    },
    {
      at: "while (sum + i <= n) {",
      right: "while (sum + i <= n) {",
      wrong: "while (sum + i < n) {",
      ask: "和正好等于 n 的时候还能装吗？",
      yes: "不超过 n 就能装，所以是 <= n。",
      no: "写成 <，正好装满的情况少装一个数：15 只会输出到 4。"
    },
    {
      at: "sum = sum + i;",
      right: "sum = sum + i;",
      wrong: "sum = i;",
      ask: "装进去以后和怎么变？",
      yes: "累加（sum = sum + i）。",
      no: "用 = 覆盖，和永远等于最后装的那个数，会一直装下去。"
    },
    {
      at: "i++;",
      right: "i++;",
      wrong: "i += 2;",
      ask: "下一个该装几？",
      yes: "按 1、2、3… 一个一个来（i++）。",
      no: "跳着走就不是题目说的「从小到大一个个装」了。"
    },
    {
      at: "cout << i << endl;",
      right: "cout << i << endl;",
      wrong: "cout << sum << endl;",
      ask: "每一行输出什么？",
      yes: "输出装进去的那个数 i。",
      no: "输出 sum 是当前的总和，越往后越大，不是装进去的数。"
    }
  ],

  /* ---------------- J116 Hello, 2023 ---------------- */
  'J116': [
    {
      at: "int r = x % 2023;",
      right: "int r = x % 2023;",
      wrong: "int r = x / 2023;",
      ask: "求的是余数还是商？",
      yes: "余数（%）。",
      no: "求商就没意义了：2022 会输出 0。"
    },
    {
      at: "if (r < 0) r += 2023;",
      right: "if (r < 0) r += 2023;",
      wrong: "if (r < 0) r -= 2023;",
      ask: "C++ 对负数取余得到负数，怎么补成非负？",
      yes: "加上一整轮 2023。",
      no: "写成减，负数只会更负。"
    },
    {
      at: "if (r < 0) r += 2023;",
      right: "if (r < 0) r += 2023;",
      wrong: "if (r <= 0) r += 2023;",
      ask: "余数正好是 0 时要补吗？",
      yes: "0 已经是非负的了，不用补。",
      no: "写成 <= 0，x = 2023 这种会输出 2023（正确 0）。"
    },
    {
      at: "if (r < 0) r += 2023;",
      right: "if (r < 0) r += 2023;",
      wrong: "if (r < 0) r = 2023;",
      ask: "补的是「加一轮」还是「直接改成 2023」？",
      yes: "要加上 2023，保留原来的量。",
      no: "直接赋 2023，−2 也会输出 2023（正确 2021）。"
    },
    {
      at: "int r = x % 2023;",
      right: "int r = x % 2023;",
      wrong: "int r = x % 2023 + 2023;",
      ask: "是不是每个数都要先补一轮？",
      yes: "先求余数，只有负数才补。",
      no: "全都补的话，2022 会输出 4045。"
    }
  ]

});
