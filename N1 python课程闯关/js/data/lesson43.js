/* 第 43 课 · 画一排小方块 —— 冰雪羊 */
window.LESSON_43 = {
  id: 'L43',
  no: '第 43 课',
  title: '画一排小方块',
  desc: '循环里画一整个图形',
  animal: 'icesheep',

  teach: {
    pages: [
      {
        t: '要画一排方块',
        p: [
          '会画一个方块了。现在想画<b>一排三个方块</b>，怎么办？',
          '最笨的办法是抄三遍（长、累）。',
          '好办法是：<b>把整个方块塞进循环里。</b>'
        ],
        tip: '循环里不是只能放一行，可以放一整个图形。',
        demo: `<svg viewBox="0 0 320 104">
      <g fill="none" stroke="#3f8a2f" stroke-width="3.5">
        <rect x="26" y="22" width="42" height="42"/><rect x="118" y="22" width="42" height="42"/><rect x="210" y="22" width="42" height="42"/>
      </g>
      <g stroke="#c03a34" stroke-width="2" fill="none" stroke-dasharray="5 4" marker-end="url(#a43)">
        <path d="M70 43 H112"/><path d="M162 43 H204"/>
      </g>
      <defs><marker id="a43" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
        <path d="M0 0 L7 3.5 L0 7 Z" fill="#c03a34"/></marker></defs>
      <text x="72" y="34" font-size="8.5" font-weight="800" fill="#c03a34">pu·fd·pd</text>
      <text x="164" y="34" font-size="8.5" font-weight="800" fill="#c03a34">pu·fd·pd</text>
      <text x="26" y="90" font-size="10" font-weight="700" fill="#78907c">画一个、抬笔挪一段、再画下一个</text>
    </svg>`
      },
      {
        t: '循环里可以放一整个图形',
        p: [
          '画一个方块要八行（四条边，每边两步）。',
          '把这<b>八行全部缩进</b>到 <code>for</code> 里 —— 它就会画三个方块。',
          '所以循环体可以很长，<b>只要缩进对齐，它就整块重复</b>。'
        ],
        tip: '缩进对齐是「整块」的关键，错一格就散架。'
      },
      {
        t: '画完要抬笔挪一段',
        p: [
          '画完一个方块，海龟停在方块的角上。',
          '想画下一个，得<b>先挪到右边</b>：<code>pu()</code> → <code>fd(60)</code> → <code>pd()</code>。',
          '这三行也放在循环里（缩进），所以每画完一个就自动挪一次。'
        ],
        tip: '不挪的话，三个方块会画在同一个地方，看起来只有一个。'
      },
      {
        t: '坑：抬笔后忘了落笔',
        p: [
          '这是最容易犯的错：写了 <code>pu()</code> 挪过去，<b>却忘了 <code>pd()</code></b>。',
          '结果第二轮开始，笔一直抬着 —— <b>后面两个方块一个都画不出来</b>。',
          '程序不报错，只是画面上只有一个方块。<b>这种「不报错的错」最难查。</b>'
        ],
        tip: '画不出东西时第一件事：检查 pu 后面有没有 pd。'
      },
      {
        t: '循环里的十一行，其实分两段',
        p: [
          '看清楚结构就不怕长了：',
          '<b>前八行</b> = 画一个方块（重复的动作）',
          '<b>后三行</b> = pu / fd / pd（挪位置）',
          '两段都是「每一轮要做的事」，所以都缩进。',
          '<b>看懂分段，长的循环也不可怕。</b>'
        ],
        tip: '读长循环：先找「画」的部分，再找「挪」的部分。'
      },
      {
        t: '这是「画一排」的第一个版本',
        p: [
          '你现在已经会画「一排方块」了。',
          '下一课换成圆，再下一课换成三角形 —— <b>套路完全一样</b>。',
          '所以这一课的重点不是方块，而是这三行：<b><code>pu()</code> → <code>fd(间隔)</code> → <code>pd()</code></b>。'
        ],
        tip: '记住这三行，后面「画一排任何东西」都能套。'
      }
    ]
  },

  walk: {
    lead: '这段程序十四行：循环里前八行画一个方块，后三行抬笔挪到下一个位置。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
        note: '一个 <code>for</code> 底下有 <b>11 行缩进</b>内容，分两段：画方块（8 行）+ 挪位置（3 行）。'
      },
      {
        t: '第 2 行：重复三次',
        code: 'for i in range(3):',
        note: '画三个方块。改成 <code>range(5)</code> 就是五个。'
      },
      {
        t: '第 3~10 行：画一个方块',
        code: '    turtle.fd(40)\n    turtle.rt(90)',
        note: '「走 40、转 90」重复四遍 = 一个方块，边长 40。<b>这八行就是第 41 课学的那个正方形。</b>',
        tip: '画完海龟会回到起点的正下方（因为转了四圈 90 度，方向也回来了）。'
      },
      {
        t: '这一段：挪到下一个位置 ／ 收尾',
        code: '    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
        note: '<b>抬笔 → 走 60 → 落笔</b>。这三行每轮都执行，所以画完一个就往右挪 60，接着画下一个。<br><br>没缩进，所以只执行一次。三个方块画完，窗口停住。',
        tip: '删掉 pu() 试试：三个方块之间会被横线连起来。'
      }
    ]
  },

  tf: [
    { q: '循环里可以画一整个图形，中间有很多行。', a: true,
      why: '缩进几行都行。' },
    { q: '画完一个方块要抬笔再挪，不然会多出一条线。', a: true,
      why: '不抬笔就拖线。' },
    { q: '挪完要记得落笔。', a: true,
      why: '不然下一个方块画不出来。' },
    { q: '循环里只能放一行代码。', a: false,
      why: '想放几行放几行。' },
    { q: '抬笔之后不落笔，后面的方块就画不出来。', a: true,
      why: '笔一直抬着，走多远都是空白。' },
    { q: '每挪一次的距离，就是两个方块之间的间隔。', a: true,
      why: '挪多远隔多远。' },
    { q: '方块是用三次 fd 加 120 度画出来的。', a: false,
      why: '方块是四次 fd 加 90 度。' },
    { q: '循环里画的四个方块，大小会不一样。', a: false,
      why: '用的是同一段代码，大小一样。' },
    { q: '<code>pu()</code> 和 <code>pd()</code> 要配对使用。', a: true,
      why: '抬了就要落。' },
    { q: '想画五个方块，range 里写 4。', a: false,
      why: '写 5。' }
  ],

  mc: [
    { q: '循环里能放几行代码？',
      opts: ['只能一行', '想放几行放几行'], a: 1,
      why: '缩进几行都行。' },
    { q: '画完一个方块，要做什么才能挪？',
      opts: ['抬笔', '直接挪'], a: 0,
      why: '不抬笔会拖线。' },
    { q: '挪完要记得做什么？',
      opts: ['落笔', '抬笔'], a: 0,
      why: '不落笔画不出来。' },
    { q: '忘了抬笔会怎么样？',
      opts: ['没事', '多出一条线'], a: 1,
      why: '走过去就会画出来。' },
    { q: '抬笔后忘了落笔会怎么样？',
      opts: ['后面画不出来', '没事'], a: 0,
      why: '笔一直抬着。' },
    { q: '想画五个方块，range 里写几？',
      opts: ['4', '5'], a: 1,
      why: '五个就写 5。' },
    { q: '方块之间的间隔靠什么控制？',
      opts: ['挪的距离', '方块大小'], a: 0,
      why: '挪多远隔多远。' },
    { q: '四个方块，一共画了几条边？',
      opts: ['4 条', '16 条'], a: 1,
      why: '每个方块四条边。' },
    { q: '循环里画的方块，大小会不一样吗？',
      opts: ['会', '不会'], a: 1,
      why: '同一段代码，一样大。' },
    { q: '<code>pu()</code> 和 <code>pd()</code> 要配对吗？',
      opts: ['要', '不要'], a: 0,
      why: '抬了就要落。' }
  ],

  fill: [
    { ask: '三个小方块',
      code: 'import turtle\nfor i in range(____):\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['3'], hint: '画几个方块' },
    { ask: '方块边长 60',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(____)\n    turtle.rt(90)\n    turtle.fd(60)\n    turtle.rt(90)\n    turtle.fd(60)\n    turtle.rt(90)\n    turtle.fd(60)\n    turtle.rt(90)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['60'], hint: '和另外三条边一样长' },
    { ask: '每两个方块之间隔 100 步',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.pu()\n    turtle.fd(____)\n    turtle.pd()\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '方块要方（第一次转角）',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(____)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['90'], hint: '直角是多少度' },
    { ask: '五个方块',
      code: 'import turtle\nfor i in range(____):\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['5'], hint: '画几个方块' },
    { ask: '方块之间不要多余的线',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.____()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '挪完继续画',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.____()\nturtle.done()',
      answers: ['pd'], hint: '落笔的两个字母' },
    { ask: '四个方块',
      code: 'import turtle\nfor i in range(____):\n    turtle.fd(30)\n    turtle.rt(90)\n    turtle.fd(30)\n    turtle.rt(90)\n    turtle.fd(30)\n    turtle.rt(90)\n    turtle.fd(30)\n    turtle.rt(90)\n    turtle.pu()\n    turtle.fd(50)\n    turtle.pd()\nturtle.done()',
      answers: ['4'], hint: '画几个方块' },
    { ask: '每两个方块之间隔 80 步',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.pu()\n    turtle.fd(____)\n    turtle.pd()\nturtle.done()',
      answers: ['80'], hint: '题目里写的 80' },
    { ask: '挪完落笔',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.____()\nturtle.done()',
      answers: ['pd'], hint: '落笔的两个字母' }
  ],

  program: {
    title: '三个小方块，中间抬笔跳过去',
    note: '看重点：循环里一共十行，前八行画一个方块，后三行抬笔、挪 60 步、落笔。要是漏了 pu()，三个方块之间就会多出两条横线。',
    code: 'import turtle\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()'
  }
};
