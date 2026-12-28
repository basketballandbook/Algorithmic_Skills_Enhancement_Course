/* 第 44 课 · 画一排圆 —— 小沙海豹 */
window.LESSON_44 = {
  id: 'L44',
  no: '第 44 课',
  title: '画一排圆',
  desc: '循环里画圆',
  animal: 'sandseal',

  teach: {
    pages: [
      {
        t: '方块能排一排，圆也能',
        p: [
          '上一课画了一排方块。圆同样能排 —— 套路几乎一样。',
          '<code>circle(半径)</code> → <code>pu()</code> → <code>fd(间隔)</code> → <code>pd()</code>',
          '只有一处不同，而且是个好消息。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <circle cx="60" cy="52" r="22" fill="none" stroke="#3f8a2f" stroke-width="4"/>
      <circle cx="150" cy="52" r="22" fill="none" stroke="#3f8a2f" stroke-width="4"/>
      <circle cx="240" cy="52" r="22" fill="none" stroke="#3f8a2f" stroke-width="4"/>
      <text x="30" y="98" font-size="10.5" font-weight="700" fill="#78907c">circle → pu → fd → pd</text>
    </svg>`,
        note: '一排圆，中间靠抬笔跳过去'
      },
      {
        t: '好消息：圆画完会回到原地',
        p: [
          '这是圆和方块最大的不同：',
          '<b><code>circle</code> 画完，海龟回到开始画的地方，方向也不变。</b>',
          '所以画完圆直接 <code>fd</code> 就行，<b>不用管它现在朝哪</b> —— 一定还是朝右。',
          '方块也刚好会回到起点，但方向是靠「转满 360 度」转回来的；圆是天生就回来。'
        ],
        tip: 'circle 是「绕一圈回到原位」，很省心。'
      },
      {
        t: '套路：circle → pu → fd → pd',
        p: [
          '四句话，缩进在循环里：',
          '<b>① <code>circle(半径)</code></b> 画一个',
          '<b>② <code>pu()</code></b> 抬笔',
          '<b>③ <code>fd(间隔)</code></b> 挪到下一个位置',
          '<b>④ <code>pd()</code></b> 落笔',
          '和方块那课的三行一模一样，只是前面换成 circle。'
        ],
        tip: '「画 → 抬笔 → 挪 → 落笔」是画一排的固定节奏。'
      },
      {
        t: '更进一步：用 i 控制半径',
        p: [
          '循环变量 <code>i</code> 也能拿来用：<b><code>circle(i * 15)</code></b>',
          '这样每轮的半径都不一样：15、30、45、60……',
          '<b>一圈比一圈大</b>，效果比一排同样大小的圆更有趣。'
        ],
        tip: 'i 每轮变一次，正好用来做「渐大」「渐小」的效果。'
      },
      {
        t: '为什么用 range(1, 5) 而不是 range(4)',
        p: [
          '<code>range(4)</code> 的 i 是 <b>0、1、2、3</b> —— 第一轮半径就成 0 了（<code>0 * 15 = 0</code>），画不出圆。',
          '<code>range(1, 5)</code> 的 i 是 <b>1、2、3、4</b> —— 半径 15、30、45、60，正好四个。',
          '<b>要用 i 做乘法时，记得让它从 1 开始。</b>'
        ],
        tip: '这是 i 从 0 开始的第一个「副作用」，很常见。'
      },
      {
        t: '挪的距离也要跟着变',
        p: [
          '如果每个圆都挪 40，大圆就会和小圆挤在一起、甚至重叠。',
          '所以挪的距离也写成 <code>i * 15 + 40</code>：<b>圆的半径 + 固定的空隙</b>。',
          '这样大圆挪得多、小圆挪得少，<b>圆之间始终保持差不多的空隙</b>。'
        ],
        tip: '「间隔 = 半径 + 空隙」是个常用技巧。'
      }
    ]
  },

  walk: {
    lead: '这段程序七行：画四个越来越大的圆，中间自动跳过去。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nfor i in range(1, 5):\n    turtle.circle(i * 15)\n    turtle.pu()\n    turtle.fd(i * 15 + 40)\n    turtle.pd()\nturtle.done()',
        note: '<b>只有四行缩进</b>：画圆、抬笔、挪、落笔。整个图案就是它重复四次。'
      },
      {
        t: '第 2 行：i 从 1 数到 4',
        code: 'for i in range(1, 5):',
        note: '<code>range(1, 5)</code> 给的是 <b>1、2、3、4</b>（含头不含尾）。从 1 开始是为了让半径不为 0。'
      },
      {
        t: '第 3 行：半径跟着 i 变大',
        code: '    turtle.circle(i * 15)',
        note: '第一轮半径 15，第二轮 30，第三轮 45，第四轮 60。<b>i 就是「第几个」，直接拿来做倍数。</b>'
      },
      {
        t: '第 4~6 行：抬笔挪到下一位，收尾',
        code: '    turtle.pu()\n    turtle.fd(i * 15 + 40)\n    turtle.pd()',
        note: '挪的距离是「半径 + 40」，所以大圆挪得远、小圆挪得近，<b>圆的边缘之间始终保持 40 的空隙</b>。<code>pd()</code> 千万别忘。'
      }
    ]
  },

  tf: [
    { q: '<code>circle(半径)</code> 画完，海龟会回到起笔的地方。', a: true,
      why: '绕一圈回到原处。' },
    { q: '画完一个圆要抬笔再挪，不然会多一条线。', a: true,
      why: '不抬笔就拖线。' },
    { q: '<code>range(4)</code> 会画出四个圆。', a: true,
      why: '重复四次。' },
    { q: '圆画完后，海龟会停在圆的另一边。', a: false,
      why: '会回到起笔的地方。' },
    { q: '<code>i * 20</code> 可以让每个圆的半径都不一样。', a: true,
      why: 'i 每轮在变。' },
    { q: '<code>circle(20)</code> 里的 20 是直径。', a: false,
      why: '是半径。' },
    { q: '挪完要记得落笔。', a: true,
      why: '不落笔画不出来。' },
    { q: '圆和圆之间的间隔靠 circle 里的数控制。', a: false,
      why: '靠 pu 之后那个 fd 控制。' },
    { q: '循环里画圆，每个圆大小一定一样。', a: false,
      why: '用 i 就能让它们不一样。' },
    { q: '<code>circle()</code> 里可以放 <code>i</code> 这样的变量。', a: true,
      why: '什么数都能放。' }
  ],

  mc: [
    { q: '画完一个圆，海龟在哪里？',
      opts: ['回到原处', '圆的另一边'], a: 0,
      why: '会回到起笔的地方。' },
    { q: '<code>circle(20)</code> 里的 20 是什么？',
      opts: ['直径', '半径'], a: 1,
      why: '是半径。' },
    { q: '画完圆要挪，先做什么？',
      opts: ['抬笔', '直接挪'], a: 0,
      why: '不抬笔会拖线。' },
    { q: '圆之间的间隔靠哪个指令控制？',
      opts: ['<code>circle</code>', '<code>fd</code>'], a: 1,
      why: '靠抬笔之后那个 fd。' },
    { q: '<code>i * 20</code> 能干什么？',
      opts: ['让半径每轮不同', '让圆转起来'], a: 0,
      why: 'i 每轮在变。' },
    { q: '挪完要做什么？',
      opts: ['抬笔', '落笔'], a: 1,
      why: '不落笔画不出来。' },
    { q: '想让每个圆一样大，circle 里写什么？',
      opts: ['固定数字', '<code>i</code>'], a: 0,
      why: '写固定数字就不变。' },
    { q: '循环里画圆，大小一定一样吗？',
      opts: ['一定一样', '不一定'], a: 1,
      why: '用 i 就能变。' },
    { q: '<code>circle()</code> 里能放变量吗？',
      opts: ['不能', '能'], a: 1,
      why: '能放。' },
    { q: '忘了抬笔会怎么样？',
      opts: ['多一条线', '没事'], a: 0,
      why: '走过去就画出来。' }
  ],

  fill: [
    { ask: '半径 20 的一排圆',
      code: 'import turtle\nfor i in range(4):\n    turtle.circle(____)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '圆和圆之间隔 60 步',
      code: 'import turtle\nfor i in range(4):\n    turtle.circle(20)\n    turtle.pu()\n    turtle.fd(____)\n    turtle.pd()\nturtle.done()',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '画四个圆',
      code: 'import turtle\nfor i in range(____):\n    turtle.circle(20)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['4'], hint: '画几个' },
    { ask: '圆之间不要多余的线',
      code: 'import turtle\nfor i in range(4):\n    turtle.circle(20)\n    turtle.____()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '输入画几个圆',
      code: 'import turtle\nn = int(input("画几个："))\nfor i in range(____):\n    turtle.circle(20)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '红色的圆',
      code: 'import turtle\nturtle.color("____")\nfor i in range(4):\n    turtle.circle(20)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '3 号粗',
      code: 'import turtle\nturtle.width(____)\nfor i in range(4):\n    turtle.circle(20)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['3'], hint: '题目里写的 3' },
    { ask: '半径 10 20 30 40',
      code: 'import turtle\nfor i in range(1, 5):\n    turtle.circle(i * ____)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['10'], hint: 'i 乘多少能得 10、20、30、40' },
    { ask: '间隔 20 步',
      code: 'import turtle\nfor i in range(4):\n    turtle.circle(20)\n    turtle.pu()\n    turtle.fd(____)\n    turtle.pd()\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '每画完一个圆点一个小点',
      code: 'import turtle\nfor i in range(4):\n    turtle.circle(20)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\n    turtle.dot(____)\nturtle.done()',
      answers: ['10'], hint: '题目里写的 10' }
  ],

  program: {
    title: '一圈比一圈大的三个圆',
    note: '看重点：用的是 range(1, 5) 不是 range(4) —— 因为这里要 i 从 1 开始，半径才是 15、30、45、60。挪的距离也跟着 i 变大，所以圆之间不会挤在一起。',
    code: 'import turtle\nfor i in range(1, 5):\n    turtle.circle(i * 15)\n    turtle.pu()\n    turtle.fd(i * 15 + 40)\n    turtle.pd()\nturtle.done()'
  }
};
