/* 第 35 课 · 两个条件都要满足（and） —— 小珊瑚狐 */
window.LESSON_35 = {
  id: 'L35',
  no: '第 35 课',
  title: '两个条件都要满足',
  desc: 'and',
  animal: 'coralfox',

  teach: {
    pages: [
      {
        t: '要同时满足两个条件',
        p: [
          '「大于 50」是一个条件，「小于 100」是另一个条件。',
          '如果想说「<b>又大于 50、又小于 100</b>」，一个条件写不下来。',
          '用 <code>and</code> 把它们连起来：<code>n &gt; 50 and n &lt; 100</code>。'
        ],
        demo: `<svg viewBox="0 0 320 110">
      <rect x="40" y="42" width="240" height="26" rx="6" fill="#f2f2f2" stroke="#d6d6d6" stroke-width="1.5"/>
      <rect x="120" y="42" width="100" height="26" rx="6" fill="#9ad863" stroke="#5fb84a" stroke-width="2"/>
      <text x="42" y="34" font-size="10" font-weight="700" fill="#8a8a8a">50</text>
      <text x="262" y="34" font-size="10" font-weight="700" fill="#8a8a8a">100</text>
      <text x="128" y="90" font-size="11" font-weight="800" fill="#3f8a2f">只有这一段两个条件都成立</text>
    </svg>`,
        note: '落在绿色这段里，才算「又大于 50 又小于 100」'
      },
      {
        t: '写法：条件1 and 条件2',
        p: [
          '<code>n &gt; 50 and n &lt; 100</code>',
          '读作「n 大于 50 <b>而且</b> n 小于 100」。',
          '<code>and</code> 是英文单词，<b>两边各留一个空格</b>，不加引号。'
        ],
        tip: 'and 就是「而且」「并且」的意思。'
      },
      {
        t: '规则：两个都真才真',
        p: [
          '<b>两个都成立 → 整体成立（True）</b>',
          '<b>只要有一个不成立 → 整体不成立（False）</b>',
          '所以 n = 80 成立（80&gt;50 且 80&lt;100）；n = 120 不成立（120&lt;100 是假）。',
          '<b>一个坏，全盘皆输。</b>'
        ],
        tip: 'and 是最严格的：全中才行。'
      },
      {
        t: '坑：两边都要写完整的条件',
        p: [
          '<code>n &gt; 50 and n &lt; 100</code> ✅',
          '<code>n &gt; 50 and &lt; 100</code> ❌ —— 右边缺了 n，电脑不知道拿谁和 100 比。',
          '很多人会想省一个 n，但<b>不行</b>：and 两边必须是两个完整、能独立成立的判断。'
        ],
        tip: '写法上记住：每个条件都长得像「谁 符号 谁」。'
      },
      {
        t: '判断「在范围里」的标准写法',
        p: [
          '「x 在 0 到 100 之间」永远是：',
          '<code>x &gt; 0 and x &lt; 100</code>',
          '不能写成 <code>0 &lt; x &lt; 100</code>（那是数学写法，Python 里意思不一样，容易出错）。',
          '<b>老老实实用 and 连两个条件，最稳。</b>'
        ],
        tip: '范围判断一律拆成两个不等式 + and。'
      },
      {
        t: '什么时候用 and',
        p: [
          '凡是要「同时满足」的场合：',
          '<b>在范围里</b>（又大于下限、又小于上限）',
          '<b>两个都答对</b>才通过',
          '<b>既按了键、又还没结束</b>',
          '下一课的 <code>or</code> 正好相反，是「满足一个就行」。'
        ],
        tip: 'and = 而且（全部都要），or = 或者（有一个就行）。'
      }
    ]
  },

  walk: {
    lead: '这段程序十行：n 在 50 到 100 之间才画绿线，否则画红线。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 80\nif n > 50 and n < 100:\n    turtle.color("green")\n    turtle.fd(n)\n    print(n, "在 50 到 100 之间")\nelse:\n    turtle.color("red")\n    turtle.fd(50)\nturtle.done()',
        note: '核心就是第 3 行那个 <code>and</code> —— <b>两个条件都要成立</b>才走 if。'
      },
      {
        t: '第 2、3 行：两个条件',
        code: 'n = 80\nif n > 50 and n < 100:',
        note: 'n 是 80。<code>80 &gt; 50</code> 成立，<code>80 &lt; 100</code> 也成立，两个都真 → 整体真，走 if。'
      },
      {
        t: '第 4~6 行：成立时做的事',
        code: '    turtle.color("green")\n    turtle.fd(n)\n    print(n, "在 50 到 100 之间")',
        note: '三行都缩进，归 if 管：换绿笔、走 80 步、印一句话。'
      },
      {
        t: '最后四行：不成立的那条路，收尾',
        code: 'else:\n    turtle.color("red")\n    turtle.fd(50)\nturtle.done()',
        note: '走 else 时换红笔、只走 50 步（表示「不算数」）。<b>把 n 改成 120 试试</b>：120&lt;100 不成立，整体变假，立刻走 else。'
      }
    ]
  },

  tf: [
    { q: '<code>and</code> 是“而且”，两个条件都要成立。', a: true,
      why: 'and 就是“与”。' },
    { q: '<code>True and True</code> 的结果是 True。', a: true,
      why: '两个都真才真。' },
    { q: '<code>True and False</code> 的结果是 True。', a: false,
      why: '有一个假，整体就是 False。' },
    { q: '<code>x &gt; 0 and x &lt; 100</code> 表示“在 0 到 100 之间”。', a: true,
      why: '同时满足两个条件。' },
    { q: '<code>and</code> 连接的两个条件，只要一个成立就算成立。', a: false,
      why: '那是 or 的规则。and 要两个都成立。' },
    { q: '<code>and</code> 两边都要各写一个完整的条件。', a: true,
      why: '不能只写半边。' },
    { q: '<code>n &gt; 5 and n &lt; 20</code>，n = 10 时成立。', a: true,
      why: '10 同时大于 5、小于 20。' },
    { q: '<code>and</code> 可以用逗号代替。', a: false,
      why: '必须写 and。' },
    { q: '<code>1 &gt; 0 and 2 &gt; 1</code> 的结果是 False。', a: false,
      why: '两个都成立，结果是 True。' },
    { q: '只要有一个条件不成立，整体就不成立。', a: true,
      why: '这是 and 的规矩。' }
  ],

  mc: [
    { q: '“而且”用哪个词？',
      opts: ['<code>and</code>', '<code>or</code>'], a: 0,
      why: 'and 是而且。' },
    { q: '<code>True and True</code> 的结果是什么？',
      opts: ['True', 'False'], a: 0,
      why: '两个都真。' },
    { q: '<code>True and False</code> 的结果是什么？',
      opts: ['True', 'False'], a: 1,
      why: '有一个假。' },
    { q: '<code>and</code> 两边要几个条件成立？',
      opts: ['一个就行', '两个都要'], a: 1,
      why: '两个都要。' },
    { q: '<code>x &gt; 0 and x &lt; 100</code> 表示什么？',
      opts: ['在 0 到 100 之间', '大于 100'], a: 0,
      why: '同时满足。' },
    { q: '<code>and</code> 能用逗号代替吗？',
      opts: ['能', '不能'], a: 1,
      why: '必须写 and。' },
    { q: '一个条件不成立，整体会怎样？',
      opts: ['照样成立', '不成立'], a: 1,
      why: '一个假就整体假。' },
    { q: '<code>and</code> 右边第二个条件要不要写完整？',
      opts: ['要，写完整', '不用'], a: 0,
      why: '两边各一个完整条件。' },
    { q: '<code>n &gt; 5 and n &lt; 20</code>，n = 25 时成立吗？',
      opts: ['成立', '不成立'], a: 1,
      why: '25 不满足小于 20。' },
    { q: '<code>and</code> 读作什么？',
      opts: ['或者', '而且'], a: 1,
      why: '读作“而且”。' }
  ],

  fill: [
    { ask: '屏幕出现 True',
      code: 'print(True ____ True)',
      answers: ['and'], hint: '三个字母，而且' },
    { ask: '屏幕出现 False（一个真一个假）',
      code: 'print(True ____ False)',
      answers: ['and'], hint: '三个字母，而且' },
    { ask: '50 在 0 到 100 之间',
      code: 'x = 50\nif x > 0 and x ____ 100:\n    print("在中间")',
      answers: ['<'], hint: '一个符号：小于号' },
    { ask: '10 比 5 大，而且比 20 小',
      code: 'n = 10\nif n > 5 ____ n < 20:\n    print("在范围里")',
      answers: ['and'], hint: '三个字母，而且' },
    { ask: '两个都够才能玩',
      code: 'age = 10\nheight = 140\nif age >= 8 ____ height >= 130:\n    print("可以玩")',
      answers: ['and'], hint: '三个字母，而且' },
    { ask: '90 分以上而且不超过 100',
      code: 'score = 95\nif score >= 90 ____ score <= 100:\n    print("很棒")',
      answers: ['and'], hint: '三个字母，而且' },
    { ask: '50 到 100 之间才画',
      code: 'import turtle\nn = 80\nif n > 50 and n < 100:\n    turtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: 'a 和 b 都大于 0',
      code: 'a = 5\nb = 8\nif a > 0 and b > 0:\n    print("____")',
      answers: ['都是正数'], hint: '四个汉字' },
    { ask: '6 在 3 到 10 之间',
      code: 'w = 6\nif w > 3 ____ w < 10:\n    print("粗细正好")',
      answers: ['and'], hint: '三个字母，而且' },
    { ask: '7 又大又是奇数',
      code: 'n = 7\nif n % 2 == 1 and n > 5:\n    print("____")',
      answers: ['又大又是奇数'], hint: '六个汉字' }
  ],

  program: {
    title: '在 50 到 100 之间才画绿线',
    note: '看重点：n = 80 同时满足“大于 50”和“小于 100”，所以走 if 画绿线。把 n 改成 120 再执行，两个条件里坏了一个，整体就不成立，改走 else。',
    code: 'import turtle\nn = 80\nif n > 50 and n < 100:\n    turtle.color("green")\n    turtle.fd(n)\n    print(n, "在 50 到 100 之间")\nelse:\n    turtle.color("red")\n    turtle.fd(50)\nturtle.done()'
  }
};
