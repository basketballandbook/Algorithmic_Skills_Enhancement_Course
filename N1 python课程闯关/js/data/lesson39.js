/* 第 39 课 · 让画笔重复干活 —— 天蓝熊 */
window.LESSON_39 = {
  id: 'L39',
  no: '第 39 课',
  title: '让画笔重复干活',
  desc: 'for / range / 缩进',
  animal: 'skybear',

  teach: {
    pages: [
      {
        t: '画四条边要写四遍吗',
        p: [
          '正方形四条边，每边都是「走 + 转 90 度」。',
          '笨办法是写四遍 —— 长、重复、改起来麻烦。',
          '好办法是<b>让它自己重复</b>：<code>for</code> 循环。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="16" y="12" width="288" height="88" rx="8" fill="#24302a"/>
      <text x="28" y="36" font-size="11.5" font-family="Consolas,monospace" fill="#8fd6ff">for i in range(3):</text>
      <text x="40" y="58" font-size="11.5" font-family="Consolas,monospace" fill="#ffe066">····turtle.fd(n)</text>
      <text x="40" y="80" font-size="11.5" font-family="Consolas,monospace" fill="#ffe066">····turtle.rt(120)</text>
      <text x="16" y="116" font-size="10.5" font-weight="700" fill="#78907c">两行缩进，重复三次</text>
    </svg>`,
        note: '两行缩进的代码，会重复执行三次'
      },
      {
        t: '写法：for i in range(次数):',
        p: [
          '<code>for i in range(3):</code> —— 注意<b>末尾有冒号</b>。',
          '下面缩进的内容，会被<b>重复执行 3 次</b>。',
          '和 if 一样，<b>冒号 + 缩进</b>两样都不能少。'
        ],
        tip: 'for 那一行只写「重复几次」，具体做什么在缩进里。'
      },
      {
        t: 'i 是什么？从 0 开始数',
        p: [
          '<code>i</code> 是<b>计数器</b>，每轮自动变一次：',
          '<code>range(3)</code> → i 依次是 <b>0、1、2</b>（三个数，但最大只到 2）。',
          '<b>从 0 开始，不是从 1 开始</b> —— 这是最容易记错的。',
          '现在用不到 i 也没关系，它就是顺便记着「这是第几轮」。'
        ],
        tip: 'range(3) 给三轮，i = 0/1/2。'
      },
      {
        t: '缩进的归循环管',
        p: [
          '和 if 的缩进规则一模一样：',
          '<b>缩进的几行 → 重复执行</b>',
          '<b>没缩进的行 → 只执行一次</b>',
          '所以「走 + 转」缩进在 for 里就能画四条边；如果把 <code>fd</code> 写到 for 外面，就只画一条。'
        ],
        tip: '想让什么重复，就把它缩进到 for 里面。'
      },
      {
        t: '循环能省多少代码',
        p: [
          '画正方形：手写 8 行 → 循环 <b>4 行</b>。',
          '画 100 条边：手写 200 行 → 循环 <b>4 行</b>。',
          '<b>次数越多，循环的优势越大。</b>',
          '而且改起来只改一处：想画六边形？把 <code>range(4)</code> 改成 <code>range(6)</code>、角度改成 60。'
        ],
        tip: '重复三次以上，就该考虑用循环。'
      },
      {
        t: '循环里的角度决定形状',
        p: [
          '<code>range(3)</code> + <code>rt(120)</code> → 三角形',
          '<code>range(4)</code> + <code>rt(90)</code> → 正方形',
          '<code>range(6)</code> + <code>rt(60)</code> → 六边形',
          '规律是：<b>转角 = 360 ÷ 边数</b>。下一课会专门练这个。'
        ],
        tip: '边数一变，角度也得跟着变，不然围不起来。'
      }
    ]
  },

  walk: {
    lead: '这段程序六行：两行缩进重复三次，画出一个三角形。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 60\nfor i in range(3):\n    turtle.fd(n)\n    turtle.rt(120)\nturtle.done()',
        note: '代码里只有两个画图指令，但它们<b>缩进在 for 里</b>，所以重复了三遍。'
      },
      {
        t: '第 2、3 行：设边长，说重复三次',
        code: 'n = 60\nfor i in range(3):',
        note: '边长 60，重复 3 次。<b>注意冒号</b> —— 和 if 一样不能漏。'
      },
      {
        t: '第 4、5 行：重复的两行',
        code: '    turtle.fd(n)\n    turtle.rt(120)',
        note: '这两行<b>前面空四格</b>，所以被重复执行 3 次：走 60、转 120 度、走 60、转 120 度、走 60、转 120 度。<b>3 × 120 = 360 度</b>，正好围成三角形。',
        tip: '把 range(3) 改成 range(4) 试试 —— 会变成一个开口的四边形（因为转角 120 还是对的，但转不满一圈）。'
      },
      {
        t: '第 6 行：收尾',
        code: 'turtle.done()',
        note: '这句<b>没缩进</b>，所以只执行一次。如果把它缩进到 for 里，就会执行三次（虽然看不出区别，但那是错的）。'
      }
    ]
  },

  tf: [
    { q: '<code>for i in range(3):</code> 会让下面缩进的内容重复三次。', a: true,
      why: '三次就是 range(3)。' },
    { q: '<code>i</code> 是从 1 开始数的。', a: false,
      why: '从 0 开始数。' },
    { q: 'for 这一行末尾要写冒号。', a: true,
      why: '和 if 一样要冒号。' },
    { q: 'for 下面要做的事要缩进。', a: true,
      why: '缩进才归循环管。' },
    { q: '<code>range(5)</code> 会让循环执行 5 次。', a: true,
      why: '5 就是次数。' },
    { q: '循环里写一次 <code>fd(60)</code>，<code>range(5)</code> 时就会画出 5 段一样长的线。', a: true,
      why: '一次代码重复五次。' },
    { q: '不缩进的行也会跟着重复。', a: false,
      why: '没缩进的不归循环管。' },
    { q: '<code>for i in range(3):</code> 里，i 依次是 0、1、2。', a: true,
      why: '从 0 数到 2。' },
    { q: '循环只能重复画图，不能重复打印。', a: false,
      why: '打印、画图、算数都能重复。' },
    { q: '<code>range(0)</code> 会让循环执行一次。', a: false,
      why: '执行零次，一次都不做。' }
  ],

  mc: [
    { q: '<code>for i in range(3):</code> 会重复几次？',
      opts: ['3 次', '4 次'], a: 0,
      why: 'range(3) 就是三次。' },
    { q: '<code>i</code> 的第一个值是几？',
      opts: ['0', '1'], a: 0,
      why: '从 0 开始。' },
    { q: 'for 那一行末尾要写什么？',
      opts: ['分号', '冒号'], a: 1,
      why: '写冒号。' },
    { q: 'for 下面要做的事要怎么排？',
      opts: ['缩进', '顶格'], a: 0,
      why: '缩进才归循环管。' },
    { q: '不缩进的行会重复吗？',
      opts: ['会', '不会'], a: 1,
      why: '不归循环管。' },
    { q: '<code>range(5)</code> 会执行几次？',
      opts: ['5 次', '4 次'], a: 0,
      why: '5 就是次数。' },
    { q: '循环最大的好处是什么？',
      opts: ['画得更快', '省掉重复代码'], a: 1,
      why: '一行代码顶好多行。' },
    { q: '<code>range(3)</code> 里 i 依次是什么？',
      opts: ['1、2、3', '0、1、2'], a: 1,
      why: '从 0 开始。' },
    { q: '<code>range(0)</code> 会执行几次？',
      opts: ['一次', '零次'], a: 1,
      why: '一次都不做。' },
    { q: '循环里能写 <code>rt()</code> 吗？',
      opts: ['不能', '能'], a: 1,
      why: '能，画正方形就要用。' }
  ],

  fill: [
    { ask: '屏幕出现三行“加油”',
      code: 'for i in range(____):\n    print("加油")',
      answers: ['3'], hint: '重复几次' },
    { ask: '屏幕出现三行“加油”',
      code: 'for i in range(3):\n    print(____)',
      answers: ['"加油"'], hint: '连引号一起写' },
    { ask: '重复四次',
      code: '____ i in range(4):\n    print("第", i + 1, "次")',
      answers: ['for'], hint: '三个字母' },
    { ask: '重复三次（补上那个符号）',
      code: 'for i in range(3)____\n    print("你好")',
      answers: [':'], hint: '一个符号：冒号' },
    { ask: '屏幕出现 0 1 2 3 4',
      code: 'for i in range(____):\n    print(i)',
      answers: ['5'], hint: '要数到 4，range 里写几' },
    { ask: '三段一样长',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(____)\nturtle.done()',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '四边一样，每次转 90 度',
      code: 'import turtle\nfor i in range(4):\n    turtle.fd(100)\n    turtle.rt(____)\nturtle.done()',
      answers: ['90'], hint: '正方形的角是多少度' },
    { ask: '画正方形',
      code: 'import turtle\nfor i in range(____):\n    turtle.fd(80)\n    turtle.rt(90)\nturtle.done()',
      answers: ['4'], hint: '正方形几条边' },
    { ask: '三边一样，每次转 120 度',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(100)\n    turtle.rt(____)\nturtle.done()',
      answers: ['120'], hint: '三角形的外角是多少度' },
    { ask: '屏幕出现 0 1 2 3',
      code: 'for i in range(4):\n    print(____)',
      answers: ['i'], hint: '计数器叫什么' }
  ],

  program: {
    title: '两行缩进重复三次，画出一个三角形',
    note: '看重点：代码里只有两个画图指令，但它们缩进在 for 里面，所以重复了三遍 —— 三边一样长、每次转 120 度，正好围成三角形。把 range(3) 改成 range(4) 就变成正方形（角度也要改）。',
    code: 'import turtle\nn = 60\nfor i in range(3):\n    turtle.fd(n)\n    turtle.rt(120)\nturtle.done()'
  }
};
