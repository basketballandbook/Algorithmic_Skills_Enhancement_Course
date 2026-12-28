/* 第 20 课 · 盒子做乘法除法 —— 小老虎 */
window.LESSON_20 = {
  id: 'L20',
  no: '第 20 课',
  title: '盒子做乘法除法',
  desc: '乘号 * / 除号 /',
  animal: 'tiger',

  teach: {
    pages: [
      {
        t: '翻倍、分成几份',
        p: [
          '加减是「多几个、少几个」。要「<b>几倍</b>」或者「<b>分成几份</b>」，得用乘法除法。',
          '乘号在 Python 里<b>不是数学书上的 ×</b>，而是星号 <code>*</code>。',
          '除号是斜杠 <code>/</code>。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <rect x="16" y="16" width="288" height="72" rx="8" fill="#24302a"/>
      <text x="32" y="46" font-size="13" font-family="Consolas,monospace" fill="#9ad863">a * b　← 乘（星号）</text>
      <text x="32" y="74" font-size="13" font-family="Consolas,monospace" fill="#8fd6ff">a / b　← 除（斜杠）</text>
    </svg>`,
        note: '乘是星号 *，除是斜杠 /'
      },
      {
        t: '乘号为什么是星号',
        p: [
          '计算机键盘上找不到「×」，所以用星号 <code>*</code> 表示乘法。',
          '所以 <code>3 * 4</code> 就是 12。',
          '<b>千万别写 <code>3 × 4</code></b> —— 中文的 × 符号电脑不认识，会报错。'
        ],
        tip: '键盘上 shift + 8 就是星号。'
      },
      {
        t: '除号是斜杠 /',
        p: [
          '<code>a / b</code> 是除法。<code>100 / 4</code> 得到 25 —— 但其实是 <b>25.0</b>。',
          '这一点很关键，下一课专门讲。',
          '写出「÷」也是不行的，必须用 <code>/</code>。'
        ],
        tip: '乘是 *，除是 /，都在键盘右边。'
      },
      {
        t: '坑：除法结果一定带小数点',
        p: [
          '在 Python 里，<b>只要用了 <code>/</code>，结果就一定是小数</b>，哪怕除得尽。',
          '<code>100 / 4</code> → <code>25.0</code>　　<code>10 / 2</code> → <code>5.0</code>',
          '乘法不会这样：<code>3 * 4</code> 就是 <code>12</code>，干干净净的整数。'
        ],
        tip: '看到 .0 别以为是错的，那是除法的正常结果。'
      },
      {
        t: '乘法在画图里很好用',
        p: [
          '只写一个 <code>n = 40</code>，边长就能靠乘法变出来：',
          '<code>fd(n * 3)</code> 走 120　　<code>fd(n * 2)</code> 走 80',
          '<b>想整体换尺寸，只改 n 一句</b> —— 所有边按比例一起变。',
          '这比写死 120、80 灵活得多。'
        ],
        tip: 'n * 3 就是「n 的三倍」，读起来和数学一样。'
      },
      {
        t: '乘法除法的其他用处',
        p: [
          '<code>n * n</code> —— 平方（正方形面积）。',
          '<code>总数 / 份数</code> —— 每份多少（比如总分除以 5 题算平均分）。',
          '<code>n * 2</code> —— 翻倍，比 <code>n + n</code> 简洁。',
          '后面博饼算概率、除法游戏出题，都靠这两个符号。'
        ],
        tip: '乘法是「几份一样的加一起」，除法是「平均分」。'
      }
    ]
  },

  walk: {
    lead: '这段程序六行：只给了一个 n = 40，边长全靠乘法算出来。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 40\nturtle.fd(n * 3)\nturtle.rt(90)\nturtle.fd(n * 2)\nprint("长", n * 3, "宽", n * 2)\nturtle.done()',
        note: '程序里只有 <code>40</code> 一个数字，<b>120 和 80 都是乘出来的</b>。'
      },
      {
        t: '第 2 行：一个基准数',
        code: 'n = 40',
        note: '把 40 当作「一个单位」。后面所有边长都以它为基准。'
      },
      {
        t: '第 3~5 行：乘出来的边长',
        code: 'turtle.fd(n * 3)\nturtle.rt(90)\nturtle.fd(n * 2)',
        note: '<code>n * 3</code> = 120，走 120 步；转 90 度后 <code>n * 2</code> = 80，走 80 步。<b>想整体放大一倍，把 n 改成 80 就行。</b>',
        tip: '把 n 改成 100 跑一次：长边 300、短边 200，你只改了一个数。'
      },
      {
        t: '最后两行：印出算式结果，收尾',
        code: 'print("长", n * 3, "宽", n * 2)\nturtle.done()',
        note: 'print 里写算式，显示的是算好的数（120 和 80）。<b>注意乘法给的是整数，没有 .0。</b>最后 done() 收尾。'
      }
    ]
  },

  tf: [
    { q: 'Python 里的乘号写成星号 <code>*</code>。', a: true,
      why: '就是键盘上那个星号。' },
    { q: '乘号也可以写成 <code>×</code>。', a: false,
      why: '不行。Python 只认星号 *。' },
    { q: '除号写成斜杠 <code>/</code>。', a: true,
      why: '就是键盘上那个斜杠。' },
    { q: '<code>a / b</code> 的结果一定是个整数。', a: false,
      why: '除法结果带小数点，100 / 4 得到 25.0。' },
    { q: '<code>n * 3</code> 是 n 里面的数乘 3。', a: true,
      why: '变量参与运算，就被换成了它的数。' },
    { q: '翻倍用乘号，分成几份用除号。', a: true,
      why: '想变大用 *，想变小用 /。' },
    { q: '<code>100 / 4</code> 的结果是 25.0，带一个小数点。', a: true,
      why: 'Python 的除法总是给出小数。' },
    { q: '<code>20 * 3</code> 的结果是 23。', a: false,
      why: '是 60。乘法不是把两个数拼在一起。' },
    { q: '算出来的结果可以直接给 <code>turtle.fd()</code> 用。', a: true,
      why: 'turtle.fd(n * 3) 完全可以。' },
    { q: '乘除法不能和盒子的加减写在一起。', a: false,
      why: '可以混着写，先乘除后加减。' }
  ],

  mc: [
    { q: '乘号用哪个符号？',
      opts: ['<code>*</code>', '<code>×</code>'], a: 0,
      why: '要用星号。' },
    { q: '除号用哪个符号？',
      opts: ['<code>/</code>', '<code>÷</code>'], a: 0,
      why: '要用斜杠。' },
    { q: '<code>a / b</code> 的结果是什么类型？',
      opts: ['整数', '小数'], a: 1,
      why: '除法结果带小数点。' },
    { q: 'a = 12，想显示 24，写哪句？',
      opts: ['<code>print(a + 2)</code>', '<code>print(a * 2)</code>'], a: 1,
      why: '12 乘 2 才是 24。' },
    { q: '<code>100 / 4</code> 显示什么？',
      opts: ['25.0', '25'], a: 0,
      why: '除法会给小数。' },
    { q: 'n = 40，想走 120 步，写哪句？',
      opts: ['<code>turtle.fd(n + 3)</code>', '<code>turtle.fd(n * 3)</code>'], a: 1,
      why: '40 乘 3 是 120。' },
    { q: '想让数翻几倍，用哪个符号？',
      opts: ['<code>/</code>', '<code>*</code>'], a: 1,
      why: '翻倍用乘号。' },
    { q: 'n = 200，想走 50 步，写哪句？',
      opts: ['<code>turtle.fd(n / 4)</code>', '<code>turtle.fd(n * 4)</code>'], a: 0,
      why: '200 除以 4 是 50。' },
    { q: '<code>20 * 3</code> 是多少？',
      opts: ['23', '60'], a: 1,
      why: '20 乘 3 是 60。' },
    { q: 'r = 100，想显示 50，写哪句？',
      opts: ['<code>print(r * 2)</code>', '<code>print(r / 2)</code>'], a: 1,
      why: '100 除以 2 是 50。' }
  ],

  fill: [
    { ask: '显示 30（a 是 5）',
      code: 'a = 5\nb = 6\nprint(a * ____)',
      answers: ['b'], hint: '乘上哪个盒子' },
    { ask: '显示 24（a 是 12）',
      code: 'a = 12\nprint(a * ____)',
      answers: ['2'], hint: '12 乘多少是 24' },
    { ask: '走 120 步（n 是 40）',
      code: 'import turtle\nn = 40\nturtle.fd(n * ____)\nturtle.done()',
      answers: ['3'], hint: '40 乘多少是 120' },
    { ask: '先把结果装进 c，再显示',
      code: 'a = 5\nb = 8\nc = a * b\nprint(____)',
      answers: ['c'], hint: '结果装在哪个盒子里' },
    { ask: '显示 60（r 是 20）',
      code: 'r = 20\nprint(r * ____)',
      answers: ['3'], hint: '20 乘多少是 60' },
    { ask: '显示 25（a 是 100，b 是 4）',
      code: 'a = 100\nb = 4\nprint(a ____ b)',
      answers: ['/'], hint: '一个符号：斜杠' },
    { ask: '显示 30（total 是 90）',
      code: 'total = 90\nn = 3\nprint(total / ____)',
      answers: ['n'], hint: '除以哪个盒子' },
    { ask: '走 50 步（n 是 200）',
      code: 'import turtle\nn = 200\nturtle.fd(n / ____)\nturtle.done()',
      answers: ['4'], hint: '200 除以多少是 50' },
    { ask: '先把结果装进 c，再显示',
      code: 'a = 60\nb = 3\nc = a / b\nprint(____)',
      answers: ['c'], hint: '结果装在哪个盒子里' },
    { ask: '显示 50（r 是 100）',
      code: 'r = 100\nprint(r / ____)',
      answers: ['2'], hint: '100 除以多少是 50' }
  ],

  program: {
    title: 'n = 40，一条边乘 3、一条边乘 2',
    note: '看重点：n * 3 是 120，n * 2 是 80。你只写了一个 40，边长全靠乘法算出来 —— 想换大小只要改 n 一句。',
    code: 'import turtle\nn = 40\nturtle.fd(n * 3)\nturtle.rt(90)\nturtle.fd(n * 2)\nprint("长", n * 3, "宽", n * 2)\nturtle.done()'
  }
};
