/* 第 46 课 · 只要还成立就一直做（while） —— 梅子鸮 */
window.LESSON_46 = {
  id: 'L46',
  no: '第 46 课',
  title: '只要还成立就一直做',
  desc: 'while / 死循环',
  animal: 'plumowl',

  teach: {
    pages: [
      {
        t: 'for 和 while 的区别',
        p: [
          '<code>for</code> 是「<b>做几次</b>」—— 次数你在写的时候就定了。',
          '<code>while</code> 是「<b>只要还成立，就一直做</b>」—— 做几次取决于条件什么时候变假。',
          '比如「只要还没猜对，就一直猜」—— 猜几次不知道，所以用 while。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="16" y="10" width="288" height="92" rx="8" fill="#24302a"/>
      <text x="26" y="34" font-size="11.5" font-family="Consolas,monospace" fill="#8fd6ff">n = 0</text>
      <text x="26" y="58" font-size="11.5" font-family="Consolas,monospace" fill="#b9e6a0">while n &lt; 4:</text>
      <text x="38" y="80" font-size="11.5" font-family="Consolas,monospace" fill="#ffe066">····画一条边　n = n + 1</text>
      <text x="26" y="98" font-size="10.5" font-weight="700" fill="#7fa07f">每轮都重新判断 n &lt; 4</text>
    </svg>`,
        note: '每转一圈都会重新检查一次条件'
      },
      {
        t: '写法：while 条件:',
        p: [
          '<code>while 条件:</code> —— 和 if、for 一样，<b>末尾有冒号，下面缩进</b>。',
          '区别在于：<b>if 只判断一次</b>，<b>while 每转一圈都重新判断一次</b>。',
          '成立 → 再来一圈；不成立 → 跳出循环，继续往下走。'
        ],
        tip: 'while 就是「反复地问：还行吗？还行吗？」'
      },
      {
        t: '每轮重新判断',
        p: [
          '程序跑起来是这样的：',
          '<b>判断 n &lt; 4 → 成立 → 执行循环体 → 回头再判断 → ……</b>',
          '所以循环体里的每一行，<b>每一轮都会执行一遍</b>。',
          '这也是为什么循环变量必须写在循环体里改 —— 不然判断结果永远一样。'
        ],
        tip: 'while 的节奏：判断、做、判断、做……'
      },
      {
        t: '必须有让条件变假的一行',
        p: [
          '这是 while 最要紧的一条：<b>循环里一定要有让条件变成假的动作。</b>',
          '常见写法：<code>n = n + 1</code>（每次加一，迟早会到 4）。',
          '<b>没有这一行，条件永远成立，程序就卡死了。</b>'
        ],
        tip: '写 while 时先想：靠什么让它停下来？'
      },
      {
        t: '死循环是什么样',
        p: [
          '如果 while 里的条件永远成立（比如忘了 <code>n = n + 1</code>）：',
          '程序会<b>一直转圈</b>，屏幕没反应、窗口卡住，只能强行关掉。',
          '这叫「<b>死循环</b>」。',
          '<b>忘了改条件 = 死循环，这是学 while 必踩的坑。</b>本网页里会拦住它并提示你。'
        ],
        tip: '看到程序「卡住不动」，第一个怀疑对象就是 while。'
      },
      {
        t: '什么时候用 for，什么时候用 while',
        p: [
          '<b>次数已知</b> → 用 for：画四条边、重复十次、画一排五个。',
          '<b>次数不知道，只知道什么时候停</b> → 用 while：猜到对为止、走到边为止。',
          '简单判断：<b>你能说出「做几次」吗？</b>能 → for；不能 → while。'
        ],
        tip: '大多数画图的场合都是 for，while 更多用在游戏循环里。'
      }
    ]
  },

  walk: {
    lead: '这段程序七行：用 while 数四次，画出和 for 版一模一样的正方形。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 0\nwhile n < 4:\n    turtle.fd(50)\n    turtle.rt(90)\n    n = n + 1\nturtle.done()',
        note: '效果和第 41 课（for 版正方形）一模一样，<b>但控制方式完全不同</b>：这里靠 n 数到 4。'
      },
      {
        t: '第 2、3 行：准备计数器，开始判断',
        code: 'n = 0\nwhile n < 4:',
        note: 'n 从 0 开始。<code>0 &lt; 4</code> 成立 → 进循环。<b>注意冒号。</b>'
      },
      {
        t: '第 4、5 行：每轮做的事',
        code: '    turtle.fd(50)\n    turtle.rt(90)',
        note: '走 50、转 90 度 —— 和 for 版完全一样。<b>这部分是「动作」，while 只管「做不做」。</b>'
      },
      {
        t: '第 6 行：让条件迟早变假的那一行',
        code: '    n = n + 1',
        note: '每轮把 n 加一：0→1→2→3→4。<b>n 变成 4 时，<code>4 &lt; 4</code> 不成立，循环自动停。</b>',
        tip: '把这行删掉试试：n 永远是 0，条件永远成立 → 死循环。网页会拦住并提示。'
      }
    ]
  },

  tf: [
    { q: '<code>while</code> 是“只要还成立就一直做”。', a: true,
      why: '看条件，成立就继续。' },
    { q: 'while 后面也要写冒号。', a: true,
      why: '和 for、if 一样。' },
    { q: 'while 下面要做的事要缩进。', a: true,
      why: '缩进才归循环管。' },
    { q: '<code>while n &lt; 3</code> 里忘了写 <code>n = n + 1</code>，就会一直做下去。', a: true,
      why: '条件永远成立，就是死循环。' },
    { q: 'while 和 for 完全一样，只是名字不同。', a: false,
      why: 'while 看条件，for 数次数。' },
    { q: 'while 每转一圈都会重新判断一次条件。', a: true,
      why: '不成立才停。' },
    { q: '<code>while n &lt; 3</code> 循环至少会执行一次，就算一开始就不成立。', a: false,
      why: '一开始就不成立，一次都不做。' },
    { q: '条件变假了，循环就停下来。', a: true,
      why: '这就是 while 停下来的方式。' },
    { q: 'while 里不能画图。', a: false,
      why: '画图、打印、算数都能写。' },
    { q: '死循环其实没关系，电脑会自己停下来。', a: false,
      why: '会卡住不动，得手动关掉。' }
  ],

  mc: [
    { q: '<code>while</code> 是什么意思？',
      opts: ['只要还成立就一直做', '重复固定的次数'], a: 0,
      why: '看条件。' },
    { q: 'while 后面要写什么符号？',
      opts: ['分号', '冒号'], a: 1,
      why: '要冒号。' },
    { q: '忘了写 <code>n = n + 1</code> 会怎么样？',
      opts: ['死循环', '正常结束'], a: 0,
      why: '条件永远成立。' },
    { q: 'while 每转一圈会做什么？',
      opts: ['重新判断条件', '不再判断'], a: 0,
      why: '每圈都判断。' },
    { q: '条件一开始就不成立，循环执行几次？',
      opts: ['零次', '一次'], a: 0,
      why: '一次都不做。' },
    { q: '条件变假了会怎么样？',
      opts: ['继续转', '停下来'], a: 1,
      why: '条件不成立就停。' },
    { q: 'while 和 for 最大的区别是什么？',
      opts: ['完全一样', 'while 看条件，for 数次数'], a: 1,
      why: '判断方式不同。' },
    { q: 'while 里能画图吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '死循环会怎么样？',
      opts: ['程序卡住', '自己停'], a: 0,
      why: '会卡住。' },
    { q: 'while 下面的内容要缩进吗？',
      opts: ['不要', '要'], a: 1,
      why: '要缩进。' }
  ],

  fill: [
    { ask: '屏幕出现 0 1 2',
      code: 'n = 0\n____ n < 3:\n    print(n)\n    n = n + 1',
      answers: ['while'], hint: '五个字母' },
    { ask: '屏幕出现 0 1 2',
      code: 'n = 0\nwhile n ____ 3:\n    print(n)\n    n = n + 1',
      answers: ['<'], hint: '一个符号：小于号' },
    { ask: '屏幕出现 0 1 2（补上那个符号）',
      code: 'n = 0\nwhile n < 3____\n    print(n)\n    n = n + 1',
      answers: [':'], hint: '一个符号：冒号' },
    { ask: '屏幕出现 0 1 2',
      code: 'n = 0\nwhile n < 3:\n    print(n)\n    n = n + ____',
      answers: ['1'], hint: '每次加多少' },
    { ask: '屏幕出现 0 1 2',
      code: 'n = 0\nwhile n < 3:\n    print(____)\n    n = n + 1',
      answers: ['n'], hint: '显示谁的数' },
    { ask: '画四段线，转成正方形',
      code: 'import turtle\nn = 0\nwhile n < 4:\n    turtle.fd(50)\n    turtle.rt(90)\n    n = n + ____\nturtle.done()',
      answers: ['1'], hint: '每次加多少' },
    { ask: '一排三个圆',
      code: 'import turtle\nn = 0\nwhile n < 3:\n    turtle.circle(____)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\n    n = n + 1\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '画五段线',
      code: 'import turtle\nn = 0\nwhile n < ____:\n    turtle.fd(40)\n    n = n + 1\nturtle.done()',
      answers: ['5'], hint: '画几段' },
    { ask: '三个大小 15 的点',
      code: 'import turtle\nn = 0\nwhile n < 3:\n    turtle.dot(____)\n    turtle.pu()\n    turtle.fd(40)\n    turtle.pd()\n    n = n + 1\nturtle.done()',
      answers: ['15'], hint: '题目里写的 15' },
    { ask: '屏幕出现 10 9 8 …… 1',
      code: 'n = 10\nwhile n > 0:\n    print(____)\n    n = n - 1',
      answers: ['n'], hint: '显示谁的数' }
  ],

  program: {
    title: 'while 数四次，画出正方形',
    note: '看重点：和用 for 画正方形效果一模一样，但写法不同 —— 这里靠 n 从 0 数到 4 来控制。注意最后那行 n = n + 1 不能漏，漏了就是死循环。',
    code: 'import turtle\nn = 0\nwhile n < 4:\n    turtle.fd(50)\n    turtle.rt(90)\n    n = n + 1\nturtle.done()'
  }
};
