/* 第 40 课 · range 的三种写法 —— 小玫瑰狐 */
window.LESSON_40 = {
  id: 'L40',
  no: '第 40 课',
  title: 'range 的三种写法',
  desc: 'range 的含头不含尾',
  animal: 'rosefox',

  teach: {
    pages: [
      {
        t: 'range 有三种写法',
        p: [
          '上一课用的是 <code>range(3)</code>，其实 <code>range</code> 一共能写三种。',
          '它们都是「产生一串数字」，只是范围和控制方式不同。',
          '这一课把三种都过一遍，最后用它们画个正方形。'
        ],
        demo: `<svg viewBox="0 0 320 122">
      <rect x="16" y="10" width="288" height="104" rx="8" fill="#24302a"/>
      <text x="26" y="32" font-size="11" font-family="Consolas,monospace" fill="#9ad863">range(5)       → 0 1 2 3 4</text>
      <text x="26" y="56" font-size="11" font-family="Consolas,monospace" fill="#8fd6ff">range(1, 6)    → 1 2 3 4 5</text>
      <text x="26" y="80" font-size="11" font-family="Consolas,monospace" fill="#ffe066">range(0,10,3)  → 0 3 6 9</text>
      <text x="26" y="104" font-size="10.5" font-weight="700" fill="#7fa07f">都是「含头不含尾」</text>
    </svg>`,
        note: '三种写法，结果都是「含头不含尾」'
      },
      {
        t: '第一种：range(n)',
        p: [
          '<code>range(5)</code> 产生 <b>0、1、2、3、4</b> —— 一共 5 个数。',
          '<b>从 0 开始，到 n-1 结束。</b>',
          '这是最常用的写法：<b>range 里的数字就是「重复几次」</b>。'
        ],
        tip: 'range(5) 是五次，不是到 5。'
      },
      {
        t: '第二种：range(a, b)',
        p: [
          '<code>range(1, 6)</code> 产生 <b>1、2、3、4、5</b>。',
          '<b>从 a 开始，到 b-1 结束 —— 不包括 b。</b>这叫「含头不含尾」。',
          '所以想让 i 从 1 数到 6，要写 <code>range(1, 7)</code>，很容易错。'
        ],
        tip: '含头不含尾是 range 最容易记错的地方。'
      },
      {
        t: '第三种：range(a, b, 步长)',
        p: [
          '第三个数字是<b>每次加多少</b>：',
          '<code>range(0, 10, 3)</code> → <b>0、3、6、9</b>（每次 +3，9+3=12 超过了，停）',
          '<code>range(2, 11, 2)</code> → 2、4、6、8、10（所有偶数）',
          '步长不写默认是 1。'
        ],
        tip: '步长 2 就是隔一个取一个，步长 3 就是隔两个。'
      },
      {
        t: '含头不含尾，记牢',
        p: [
          '这是 range 最坑的一点：',
          '<b>range(1, 6)</b> 得到 1、2、3、4、5 —— <b>没有 6</b>。',
          '<b>range(10)</b> 得到 0~9 —— <b>没有 10</b>。',
          '记法：<b>「走到最后一个之前就停」</b>，像赛跑到了终点线前一米停住。'
        ],
        tip: '想要 1 到 10，写 range(1, 11)。'
      },
      {
        t: '负步长可以倒着数',
        p: [
          '步长写 <code>-1</code> 就是每次减 1：',
          '<code>range(5, 0, -1)</code> → <b>5、4、3、2、1</b>',
          '注意这时<b>起点要比终点大</b>，逻辑上才对。',
          '倒着数在「倒数」「从大到小」这类需求里很有用。'
        ],
        tip: '倒着数时，起点写大的、终点写小的、步长写负的。'
      }
    ]
  },

  walk: {
    lead: '这段程序十一行：前两段用 print 演示 range 怎么数，第三段用它画个正方形。',
    steps: [
      {
        t: '先看整段程序',
        code: 'for i in range(1, 6):\n    print(i)\nprint("---")\nfor i in range(0, 10, 3):\n    print(i)\nimport turtle\nfor i in range(4):\n    turtle.fd(50)\n    turtle.rt(90)\nturtle.done()',
        note: '三段循环，三种 range 写法。<b>先看数字，再看画图。</b>'
      },
      {
        t: '第一段：range(1, 6) 数到 5',
        code: 'for i in range(1, 6):\n    print(i)',
        note: '屏幕上依次出现 <b>1 2 3 4 5</b> —— 注意<b>没有 6</b>。这就是「含头不含尾」。',
        tip: '把 6 改成 7 才会数到 6。'
      },
      {
        t: '第二段：带步长的 range',
        code: 'for i in range(0, 10, 3):\n    print(i)',
        note: '每次加 3，所以是 <b>0 3 6 9</b>。再加 3 就到 12，超过 10 了，自动停。中间那个「---」是分隔线，方便你看清两段输出。'
      },
      {
        t: '第三段：用循环画正方形，收尾',
        code: 'for i in range(4):\n    turtle.fd(50)\n    turtle.rt(90)',
        note: '<code>range(4)</code> 重复四次，每次走 50 转 90 度 —— 正好一个正方形。<b>同一个 for，换 range 就是换次数。</b>'
      }
    ]
  },

  tf: [
    { q: '<code>range(5)</code> 得到的是 0、1、2、3、4。', a: true,
      why: '从 0 数到 4。' },
    { q: '<code>range(1, 6)</code> 得到的是 1、2、3、4、5。', a: true,
      why: '含头不含尾。' },
    { q: '<code>range(1, 6)</code> 里包括 6。', a: false,
      why: '不含尾，没有 6。' },
    { q: '<code>range(a, b)</code> 是“含头不含尾”。', a: true,
      why: '这是最容易忘的一条。' },
    { q: '<code>range(0, 10, 3)</code> 得到 0、3、6、9。', a: true,
      why: '每次加 3。' },
    { q: '<code>range(5, 0, -1)</code> 得到 5、4、3、2、1。', a: true,
      why: '步长 -1 是倒着数。' },
    { q: '<code>range(1, 10)</code> 会执行 10 次。', a: false,
      why: '是 9 次（1 到 9）。' },
    { q: '步长写 -1 就是倒着数。', a: true,
      why: '每次减 1。' },
    { q: '<code>range(3, 6)</code> 是 3、4、5、6。', a: false,
      why: '不含尾，是 3、4、5。' },
    { q: '<code>range(a, b, s)</code> 里的 s 必须写。', a: false,
      why: '可以不写，默认每次加 1。' }
  ],

  mc: [
    { q: '<code>range(5)</code> 是从几数到几？',
      opts: ['0 到 4', '1 到 5'], a: 0,
      why: '从 0 数起。' },
    { q: '<code>range(1, 6)</code> 最后一个是几？',
      opts: ['5', '6'], a: 0,
      why: '含头不含尾。' },
    { q: '<code>range(a, b)</code> 含不含 b？',
      opts: ['含', '不含'], a: 1,
      why: '不含尾。' },
    { q: '<code>range(0, 10, 3)</code> 第二个数是几？',
      opts: ['1', '3'], a: 1,
      why: '从 0 开始，每次加 3。' },
    { q: '<code>range(5, 0, -1)</code> 是往上数还是往下数？',
      opts: ['往下', '往上'], a: 0,
      why: '步长 -1 是倒着数。' },
    { q: '<code>range(1, 10)</code> 执行几次？',
      opts: ['10 次', '9 次'], a: 1,
      why: '1 到 9，共 9 次。' },
    { q: '倒着数，步长写什么？',
      opts: ['<code>-1</code>', '<code>1</code>'], a: 0,
      why: '写 -1。' },
    { q: '第三个数字不写时默认是几？',
      opts: ['0', '1'], a: 1,
      why: '默认每次加 1。' },
    { q: '<code>range(3, 6)</code> 得到什么？',
      opts: ['3、4、5', '3、4、5、6'], a: 0,
      why: '不含 6。' },
    { q: '<code>range(0, 10, 2)</code> 得到什么？',
      opts: ['0、2、4、6、8、10', '0、2、4、6、8'], a: 1,
      why: '不含 10。' }
  ],

  fill: [
    { ask: '屏幕出现 0 1 2 3 4',
      code: 'for i in range(5):\n    print(____)',
      answers: ['i'], hint: '计数器叫什么' },
    { ask: '屏幕出现 1 2 3 4 5',
      code: 'for i in range(1, ____):\n    print(i)',
      answers: ['6'], hint: '要数到 5，range 里写几' },
    { ask: '屏幕出现 1 到 10',
      code: 'for i in range(____, 11):\n    print(i)',
      answers: ['1'], hint: '从头几个数开始' },
    { ask: '屏幕出现 0 5 10 15',
      code: 'for i in range(0, 20, ____):\n    print(i)',
      answers: ['5'], hint: '每次加几' },
    { ask: '屏幕出现 5 4 3 2 1',
      code: 'for i in range(5, 0, ____):\n    print(i)',
      answers: ['-1'], hint: '倒着数的步长' },
    { ask: '五段一样长的线',
      code: 'import turtle\nfor i in range(____):\n    turtle.fd(50)\nturtle.done()',
      answers: ['5'], hint: '画几段' },
    { ask: '画三段',
      code: 'import turtle\nfor i in range(3, ____):\n    turtle.fd(40)\nturtle.done()',
      answers: ['6'], hint: '从 3 数到几才有三段' },
    { ask: '一共 5 个点',
      code: 'import turtle\nfor i in range(1, ____):\n    turtle.dot(10)\n    turtle.pu()\n    turtle.fd(30)\n    turtle.pd()\nturtle.done()',
      answers: ['6'], hint: '从 1 数到几才有五个' },
    { ask: '画三个圆，隔 50 步',
      code: 'import turtle\nfor i in range(2, 8, ____):\n    turtle.circle(20)\n    turtle.pu()\n    turtle.fd(50)\n    turtle.pd()\nturtle.done()',
      answers: ['2'], hint: '每隔几取一个' },
    { ask: '屏幕出现 2 4 6',
      code: 'for i in range(1, 4):\n    print(i * ____)',
      answers: ['2'], hint: '乘几能得 2、4、6' }
  ],

  program: {
    title: '三种 range 都用一遍，最后画个正方形',
    note: '看重点：第一段 range(1, 6) 打出 1 到 5（不含 6）；第二段 range(0, 10, 3) 打出 0、3、6、9；第三段 range(4) 循环四次画出正方形。同一种写法，换个数字就是另一种数法。',
    code: 'for i in range(1, 6):\n    print(i)\nprint("---")\nfor i in range(0, 10, 3):\n    print(i)\nimport turtle\nfor i in range(4):\n    turtle.fd(50)\n    turtle.rt(90)\nturtle.done()'
  }
};
