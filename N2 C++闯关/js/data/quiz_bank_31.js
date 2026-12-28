/* ============================================================
   手写的「代码填空」练习 —— 第 31 批（J163–J167）
   全部是「理解 / 逻辑」错法：改一行，能编译，但答案不对。
   ============================================================ */
window.QUIZ_BANK = Object.assign(window.QUIZ_BANK || {}, {

  /* ---------------- J163 音乐播放器 ---------------- */
  'J163': [
    {
      at: "int n, ans = 0;",
      right: "int n, ans = 0;",
      wrong: "int n, ans;",
      ask: "总秒数从几开始加？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "if (b == 1) ans = ans + a;",
      right: "if (b == 1) ans = ans + a;",
      wrong: "if (b == 1) ans = ans + 10;",
      ask: "喜欢的歌怎么算时间？",
      yes: "整首听完，加 a 秒。",
      no: "写成 10 秒就和不喜欢的一样了。"
    },
    {
      at: "else ans = ans + 10;",
      right: "else ans = ans + 10;",
      wrong: "else ans = ans + a;",
      ask: "不喜欢的歌只放几秒？",
      yes: "只放 10 秒。",
      no: "写成整首长度，样例会输出 900（正确 380）。"
    },
    {
      at: "if (b == 1) ans = ans + a;",
      right: "if (b == 1) ans = ans + a;",
      wrong: "if (b == 0) ans = ans + a;",
      ask: "b 是 1 表示喜欢还是不喜欢？",
      yes: "b = 1 是喜欢。",
      no: "条件写反，喜欢和不喜欢就调了个个儿。"
    },
    {
      at: "for (int i = 1; i <= n; i++) {",
      right: "for (int i = 1; i <= n; i++) {",
      wrong: "for (int i = 1; i < n; i++) {",
      ask: "一共 n 首歌，循环几圈？",
      yes: "n 圈。",
      no: "少算一首，总秒数偏小。"
    },
    {
      at: "cout << ans << endl;",
      right: "cout << ans << endl;",
      wrong: "cout << n << endl;",
      ask: "最后输出什么？",
      yes: "总秒数 ans。",
      no: "输出 n 就是歌曲数量。"
    }
  ],

  /* ---------------- J164 优秀正整数 ---------------- */
  'J164': [
    {
      at: "long long ans = 1, found = 0;",
      right: "long long ans = 1, found = 0;",
      wrong: "long long ans = 0, found = 0;",
      ask: "乘积从几开始乘？",
      yes: "从 1 开始。",
      no: "从 0 开始，乘什么都变成 0。"
    },
    {
      at: "for (long long v = 1; v * v <= R; v++) {",
      right: "for (long long v = 1; v * v <= R; v++) {",
      wrong: "for (long long v = 1; v * v < R; v++) {",
      ask: "R 本身就是完全平方数时要不要算？",
      yes: "要，所以是 v * v <= R。",
      no: "写成 < 会漏掉那个平方数。"
    },
    {
      at: "if (x < L) continue;",
      right: "if (x < L) continue;",
      wrong: "if (x > L) continue;",
      ask: "什么时候该跳过这个平方数？",
      yes: "比左端点 L 还小的时候。",
      no: "条件写反，几乎全跳过，最后输出 0。"
    },
    {
      at: "s += t % 10;",
      right: "s += t % 10;",
      wrong: "s += t / 10;",
      ask: "各位数字之和加的是末位数字还是商？",
      yes: "末位数字（t % 10）。",
      no: "加商就不是各位数字之和了。"
    },
    {
      at: "for (int d = 2; d * d <= s; d++) if (s % d == 0) isp = 0;",
      right: "for (int d = 2; d * d <= s; d++) if (s % d == 0) isp = 0;",
      wrong: "for (int d = 2; d <= s; d++) if (s % d == 0) isp = 0;",
      ask: "试除到什么时候就够？",
      yes: "试到 d × d 超过 s 就够，不要试到 s。",
      no: "试到 s 的话，s 自己也会被当成除数，所有质数都判成合数。"
    }
  ],

  /* ---------------- J165 长方形面积 ---------------- */
  'J165': [
    {
      at: "int c = 0;",
      right: "int c = 0;",
      wrong: "int c;",
      ask: "数种数的本子从几开始？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "if (A % i == 0 && i <= A / i) c++;",
      right: "if (A % i == 0 && i <= A / i) c++;",
      wrong: "if (A % i != 0 && i <= A / i) c++;",
      ask: "什么样的宽能和面积凑成长方形？",
      yes: "能整除（A % i == 0）。",
      no: "写成不能整除，正好反了。"
    },
    {
      at: "if (A % i == 0 && i <= A / i) c++;",
      right: "if (A % i == 0 && i <= A / i) c++;",
      wrong: "if (A % i == 0) c++;",
      ask: "长宽交换算同一种，怎么避免重复？",
      yes: "只数宽不超过长的情况（i <= A / i）。",
      no: "不限制宽比长小，1×4 和 4×1 会被数两次；4 会输出 3（正确 2）。"
    },
    {
      at: "if (A % i == 0 && i <= A / i) c++;",
      right: "if (A % i == 0 && i <= A / i) c++;",
      wrong: "if (A % i == 0 || i <= A / i) c++;",
      ask: "两个条件要同时满足，用哪个？",
      yes: "用 &&。",
      no: "用 || 会把不能整除的也算上。"
    },
    {
      at: "cout << c << endl;",
      right: "cout << c << endl;",
      wrong: "cout << A << endl;",
      ask: "最后输出什么？",
      yes: "种数 c。",
      no: "输出 A 就是面积本身。"
    }
  ],

  /* ---------------- J166 每月天数 ---------------- */
  'J166': [
    {
      at: "if (m == 2) {",
      right: "if (m == 2) {",
      wrong: "if (m == 1) {",
      ask: "哪个月的天数要看闰年？",
      yes: "2 月。",
      no: "写成 1 月，闰年判断就用在错的地方了。"
    },
    {
      at: "if (y % 400 == 0 || (y % 4 == 0 && y % 100 != 0))",
      right: "if (y % 400 == 0 || (y % 4 == 0 && y % 100 != 0))",
      wrong: "if (y % 4 == 0 || y % 100 != 0)",
      ask: "闰年的规则里，「能被 4 整除」和「不能被 100 整除」是并列还是并且？",
      yes: "要同时满足，用 &&；400 那条单独或。",
      no: "全写或，1900 这种也会被当成闰年。"
    },
    {
      at: "if (y % 400 == 0 || (y % 4 == 0 && y % 100 != 0))",
      right: "if (y % 400 == 0 || (y % 4 == 0 && y % 100 != 0))",
      wrong: "if (y % 4 == 0 && y % 100 != 0)",
      ask: "2000 年这种整百年份要不要算闰年？",
      yes: "能被 400 整除就是闰年，所以要有 || y % 400 == 0。",
      no: "少了这条，2000 年 2 月会输出 28（正确 29）。"
    },
    {
      at: "else if (m == 4 || m == 6 || m == 9 || m == 11)",
      right: "else if (m == 4 || m == 6 || m == 9 || m == 11)",
      wrong: "else if (m == 4 || m == 6 || m == 9)",
      ask: "小月一共有几个？",
      yes: "4、6、9、11 四个。",
      no: "漏了 11 月，11 月会输出 31（正确 30）。"
    },
    {
      at: "cout << 29 << endl;",
      right: "cout << 29 << endl;",
      wrong: "cout << 28 << endl;",
      ask: "闰年的 2 月有几天？",
      yes: "29 天。",
      no: "写成 28，2020 2 会输出 28。"
    }
  ],

  /* ---------------- J167 百鸡问题 ---------------- */
  'J167': [
    {
      at: "int cnt = 0;",
      right: "int cnt = 0;",
      wrong: "int cnt;",
      ask: "记方案的本子从几开始？",
      yes: "0。",
      no: "没清零，里面是随机数。"
    },
    {
      at: "int c = m - a - b;",
      right: "int c = m - a - b;",
      wrong: "int c = n - a - b;",
      ask: "小鸡的只数由总额还是总只数决定？",
      yes: "总只数 m 减去公鸡和母鸡。",
      no: "拿钱数去减就得不出只数了。"
    },
    {
      at: "if (c % z != 0) continue;",
      right: "if (c % z != 0) continue;",
      wrong: "if (c % z == 0) continue;",
      ask: "小鸡是「每 z 只一份」，凑不成整份怎么办？",
      yes: "有零头就跳过（c % z != 0）。",
      no: "条件写反，正好凑整的反而被跳过。"
    },
    {
      at: "if (c % z != 0) continue;",
      right: "if (c % z != 0) continue;",
      wrong: "if (c % z != 0) break;",
      ask: "凑不成整份时，是跳过这一种还是整个停下？",
      yes: "只跳过这一种搭配（continue）。",
      no: "用 break 会把后面所有搭配都丢掉。"
    },
    {
      at: "if (x * a + y * b + c / z == n) cnt++;",
      right: "if (x * a + y * b + c / z == n) cnt++;",
      wrong: "if (x * a + y * b + c == n) cnt++;",
      ask: "小鸡是按组卖还是按只卖？",
      yes: "每 z 只 1 元，所以是 c / z。",
      no: "写成 c 就是把每只都按 1 元算了。"
    },
    {
      at: "if (x * a + y * b + c / z == n) cnt++;",
      right: "if (x * a + y * b + c / z == n) cnt++;",
      wrong: "if (x * a + y * b + c / z <= n) cnt++;",
      ask: "题目要「正好花 n 元」还是「不超过 n 元」？",
      yes: "正好花完 100 元，所以是 == n。",
      no: "写成 <= 就把钱没花完的方案也数进去了。"
    }
  ]

});
