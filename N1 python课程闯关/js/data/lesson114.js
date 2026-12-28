/* 游戏篇 第 54 课 · 函数里放循环 —— 全局第 114 课 */
window.LESSON_114 = {
  id: 'L114',
  g: 114,
  no: '游戏篇 第 54 课',
  title: '函数里放循环',
  desc: '函数 + for 批量画',
  animal: 'rosefox',

  teach: {
    pages: [
      {
        t: '按一下，画出一整排',
        p: [
          '前面按一下画一个。这一课按一下画<b>一整排</b>。',
          '办法：<b>把「画一排」装进函数，函数里用循环。</b>',
          '于是「函数管一整套动作，循环管重复几遍」。'
        ],
        demo: `<svg viewBox="0 0 320 96">
      <g fill="#3f8a2f">
        <circle cx="46" cy="40" r="8"/><circle cx="96" cy="40" r="8"/><circle cx="146" cy="40" r="8"/>
        <circle cx="196" cy="40" r="8"/><circle cx="246" cy="40" r="8"/>
      </g>
      <text x="24" y="82" font-size="10.5" font-weight="700" fill="#78907c">按一下，五个点排成一行</text>
    </svg>`,
        note: '函数里放循环，一次画一排'
      },
      {
        t: '函数里放循环：两个层次',
        p: [
          '<b><code>def flowers():</code></b> —— 函数负责「画一排」这件事',
          '<b>里面 <code>for i in range(5):</code></b> —— 循环负责「画几个」',
          '<b>层次很清楚：函数是最外层，循环在函数里面。</b>',
          '缩进也要分两层：<code>for</code> 缩进 4 格，循环体缩进 8 格。'
        ],
        tip: '函数套循环，缩进就是两层台阶。'
      },
      {
        t: '循环体：画一个，挪一步',
        p: [
          '<b><code>turtle.dot(20)</code></b> 画一个点',
          '<b><code>turtle.pu()</code></b> 抬笔',
          '<b><code>turtle.fd(50)</code></b> 挪 50',
          '<b><code>turtle.pd()</code></b> 落笔',
          '<b>这四行就是第 43 课「画一排」的老套路</b>，一字不改。'
        ],
        tip: '不抬笔就会拖出一条线，点就连起来了。'
      },
      {
        t: '绑到键上：按一次画一片',
        p: [
          '<b><code>turtle.onkey(flowers, "space")</code></b>',
          '然后 <code>turtle.listen()</code>。',
          '之后<b>每按一次空格，就执行一次 flowers()，画出一整排。</b>',
          '按三次就是三排（叠在一起，因为位置没变）—— 想错开就得每次挪一下。'
        ],
        tip: '按多次会叠在一起，要错开就在函数最后加一句挪动。'
      },
      {
        t: '改数字就能改效果',
        p: [
          '<b><code>range(5)</code> → <code>range(8)</code></b>：点变多',
          '<b><code>fd(50)</code> → <code>fd(30)</code></b>：排得更密',
          '<b><code>dot(20)</code> → <code>dot(30)</code></b>：点变大',
          '三个数字各管一件事：<b>几个、多远、多大。</b>',
          '<b>这就是「参数化」的思路 —— 效果藏在数字里。</b>'
        ],
        tip: '想改效果，先想「是哪个数字负责的」。'
      },
      {
        t: '能不能把「几个」也做成参数',
        p: [
          '可以！把函数写成 <b><code>def flowers(n):</code></b>，里面 <code>range(n)</code>。',
          '然后调用时给值：<code>flowers(5)</code>、<code>flowers(8)</code>。',
          '这是上一课（第 112 课）学的参数，<b>用在这里正好</b>。',
          '<b>「函数 + 循环 + 参数」三样合起来，就是一个可调的工具。</b>'
        ],
        tip: '这三样是后面所有复杂程序的基本零件。'
      }
    ]
  },

  walk: {
    lead: '这段程序十行：函数里放循环，按一次空格画一排五个点。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef flowers():\n    for i in range(5):\n        turtle.dot(20)\n        turtle.pu()\n        turtle.fd(50)\n        turtle.pd()\nturtle.onkey(flowers, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>函数套循环 + 绑定按键</b>，结构很简单。'
      },
      {
        t: '第 2、3 行：函数和循环的头',
        code: 'def flowers():\n    for i in range(5):',
        note: '函数第一行缩进 4 格，<b>循环体还要再缩进 4 格（就是 8 格）</b>。'
      },
      {
        t: '第 4~7 行：循环体四行',
        code: '        turtle.dot(20)\n        turtle.pu()\n        turtle.fd(50)\n        turtle.pd()',
        note: '<b>画点 → 抬笔 → 挪 50 → 落笔</b>，重复五次。这就是「画一排」的套路。'
      },
      {
        t: '最后三行：绑空格，开听',
        code: 'turtle.onkey(flowers, "space")\nturtle.listen()\nturtle.done()',
        note: '按一次空格，<b>flowers() 执行一次，出来五个点</b>。把 range(5) 改成 range(8)，点就变八个。'
      }
    ]
  },

  tf: [
    { q: '函数里不能放循环，只能放一条画图指令。', a: false,
      why: '函数里爱写什么都行，循环、判断都可以。' },
    { q: '画五个点就写 <code>range(5)</code>。', a: true,
      why: '五就是次数。' },
    { q: '点的大小用 <code>fd(20)</code> 控制。', a: false,
      why: 'dot 控制点的大小（里面是直径），fd 是往前走。' },
    { q: '点之间要挪一段，否则会叠在一起。', a: true,
      why: '挪开才看得见。' },
    { q: '挪之前要抬笔。', a: true,
      why: '不抬笔会拖线。' },
    { q: '挪完不用落笔。', a: false,
      why: '不落笔后面画不出来。' },
    { q: '绑到空格要写 <code>onkey(flowers, "space")</code>。', a: true,
      why: '函数名不加括号。' },
    { q: '函数里放循环，按一次就能画一排。', a: true,
      why: '这就是批量。' },
    { q: '间距 50 是写在哪里的？写在 dot 里。', a: false,
      why: '写在 fd(50) 里。' },
    { q: '按空格要写 <code>listen()</code>。', a: true,
      why: '不写没反应。' }
  ],

  mc: [
    { q: '画五个点写哪个？',
      opts: ['<code>range(5)</code>', '<code>range(20)</code>'], a: 0,
      why: '五次。' },
    { q: '点的大小写在哪？',
      opts: ['<code>dot(20)</code>', '<code>fd(20)</code>'], a: 0,
      why: 'dot 管大小。' },
    { q: '点之间的间距写在哪？',
      opts: ['<code>dot()</code> 里', '<code>fd()</code> 里'], a: 1,
      why: '挪多远隔多远。' },
    { q: '挪之前要做什么？',
      opts: ['抬笔', '落笔'], a: 0,
      why: '不抬笔会拖线。' },
    { q: '挪完要做什么？',
      opts: ['抬笔', '落笔'], a: 1,
      why: '落笔画得出来。' },
    { q: '绑到空格用哪个键名？',
      opts: ['<code>space</code>', '<code>Space</code>'], a: 0,
      why: '小写。' },
    { q: '不抬笔会怎么样？',
      opts: ['拖出一条线', '没事'], a: 0,
      why: '会留线。' },
    { q: '不落笔会怎么样？',
      opts: ['后面画不出来', '没事'], a: 0,
      why: '笔一直抬着。' },
    { q: '函数里能同时有循环和画图吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '<code>onkey</code> 里的函数名要加括号吗？',
      opts: ['要', '不要'], a: 1,
      why: '不加。' }
  ],

  fill: [
    { ask: '画五个点',
      code: 'import turtle\ndef flowers():\n    for i in range(____):\n        turtle.dot(20)\n        turtle.fd(50)',
      answers: ['5'], hint: '画几个' },
    { ask: '点大小 20',
      code: 'import turtle\ndef flowers():\n    for i in range(5):\n        turtle.dot(____)\n        turtle.fd(50)',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '每个点之间 50',
      code: 'import turtle\ndef flowers():\n    for i in range(5):\n        turtle.dot(20)\n        turtle.fd(____)',
      answers: ['50'], hint: '题目里写的 50' },
    { ask: '挪之前抬笔',
      code: 'import turtle\ndef flowers():\n    for i in range(5):\n        turtle.dot(20)\n        turtle.____()\n        turtle.fd(50)\n        turtle.pd()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '挪完落笔',
      code: 'import turtle\ndef flowers():\n    for i in range(5):\n        turtle.dot(20)\n        turtle.pu()\n        turtle.fd(50)\n        turtle.____()',
      answers: ['pd'], hint: '落笔的两个字母' },
    { ask: '绑到空格',
      code: 'import turtle\ndef flowers():\n    turtle.dot(20)\nturtle.onkey(flowers, "____")\nturtle.listen()\nturtle.done()',
      answers: ['space'], hint: '空格的英文' },
    { ask: '空格绑到 flowers',
      code: 'import turtle\ndef flowers():\n    turtle.dot(20)\nturtle.onkey(____, "space")\nturtle.listen()\nturtle.done()',
      answers: ['flowers'], hint: '函数叫什么' },
    { ask: '键盘管用',
      code: 'import turtle\ndef flowers():\n    turtle.dot(20)\nturtle.onkey(flowers, "space")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '七个点',
      code: 'import turtle\ndef flowers():\n    for i in range(____):\n        turtle.dot(20)\n        turtle.fd(50)',
      answers: ['7'], hint: '画几个' },
    { ask: '间距 80',
      code: 'import turtle\ndef flowers():\n    for i in range(5):\n        turtle.dot(20)\n        turtle.fd(____)',
      answers: ['80'], hint: '题目里写的 80' }
  ],

  program: {
    title: '按一下空格，画一排小点',
    note: '执行后点「空格」按钮 —— 函数里的循环一次画出五个点，每隔 50 一个。\n把 range(5) 改成 range(8) 再按一次，点就变多了。',
    code: 'import turtle\ndef flowers():\n    for i in range(5):\n        turtle.dot(20)\n        turtle.pu()\n        turtle.fd(50)\n        turtle.pd()\nturtle.onkey(flowers, "space")\nturtle.listen()\nturtle.done()'
  }
};
