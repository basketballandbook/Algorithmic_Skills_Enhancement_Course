/* 进阶篇 第 20 课 · 状元：大奖杯 —— 全局第 140 课 */
window.LESSON_140 = {
  id: 'L140',
  g: 140,
  no: '进阶篇 第 20 课',
  title: '状元：大奖杯',
  desc: '奖杯 + 一排星星',
  animal: 'mintowl',
  teach: {
  pages: [
      {
        t: '状元！最高档',
        p: [
          '状元是博饼最高档 —— 当然要最隆重。',
          '所以画面是：<b>中间一个大奖杯 + 上面一排五颗星。</b>',
          '这一课没有新知识，<b>就是把前几课的零件拼起来。</b>'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <g fill="#ffd84d" stroke="#e8a600" stroke-width="2.6" stroke-linejoin="round">
        <g transform="translate(60,22) scale(0.34)"><path d="M0 -42 L12 -13 L43 -12 L19 7 L27 37 L0 19 L-27 37 L-19 7 L-43 -12 L-12 -13 Z"/></g>
        <g transform="translate(110,22) scale(0.34)"><path d="M0 -42 L12 -13 L43 -12 L19 7 L27 37 L0 19 L-27 37 L-19 7 L-43 -12 L-12 -13 Z"/></g>
        <g transform="translate(160,22) scale(0.34)"><path d="M0 -42 L12 -13 L43 -12 L19 7 L27 37 L0 19 L-27 37 L-19 7 L-43 -12 L-12 -13 Z"/></g>
        <g transform="translate(210,22) scale(0.34)"><path d="M0 -42 L12 -13 L43 -12 L19 7 L27 37 L0 19 L-27 37 L-19 7 L-43 -12 L-12 -13 Z"/></g>
        <g transform="translate(260,22) scale(0.34)"><path d="M0 -42 L12 -13 L43 -12 L19 7 L27 37 L0 19 L-27 37 L-19 7 L-43 -12 L-12 -13 Z"/></g>
      </g>
      <g transform="translate(160,76) scale(0.72)">
        <path d="M-40 -34 H40 V-4 C40 24 20 42 0 42 C-20 42 -40 24 -40 -4 Z" fill="#ffd84d" stroke="#e8a600" stroke-width="5" stroke-linejoin="round"/>
        <path d="M-40 -28 C-62 -28 -62 8 -36 8" fill="none" stroke="#e8a600" stroke-width="5"/>
        <path d="M40 -28 C62 -28 62 8 36 8" fill="none" stroke="#e8a600" stroke-width="5"/>
      </g>
    </svg>`,
        note: '大奖杯 + 五颗星'
      },
      {
        t: '奖杯怎么画：goto 连点',
        p: [
          '<b><code>begin_fill()</code></b> 开始填色',
          '然后跳到四个角、再回到起点：',
          '<b><code>goto(-40, 60)</code></b> 左上　<b><code>goto(40, 60)</code></b> 右上',
          '<b><code>goto(20, -20)</code></b> 右下　<b><code>goto(-20, -20)</code></b> 左下',
          '最后 <b><code>goto(-40, 60)</code></b> 回到起点闭合，<b><code>end_fill()</code></b>。'
        ],
        tip: '下窄上宽 —— 这就是杯子的形状。'
      },
      {
        t: '为什么要回到起点',
        p: [
          '填色的时候，程序会把<b>「路线围出来的区域」涂满</b>。',
          '如果最后没回到起点，<b>路线是开口的</b> —— 填色会乱掉或者填不上。',
          '所以必须 <code>goto</code> 回起点，<b>把形状闭合</b>。',
          '<b>「画封闭图形才填得了色」——这是填色的前提。</b>'
        ],
        tip: '第 12 课讲过的道理，这里用 goto 版本。'
      },
      {
        t: '星星用现成的 show_stars',
        p: [
          '<code>show_stars(x, n)</code> 是上一课写好的 —— <b>一个字都不用改</b>。',
          '只是摆的位置变成了 <b>y = 120</b>（画布上方）。',
          '调用：<b><code>show_stars(-160, 5)</code></b> —— 从 -160 开始，五颗。',
          '<b>为什么 -160？</b>五颗 × 80 间距 = 400，从 -160 开始正好排满。'
        ],
        tip: '上一课的函数直接拿来用 —— 这就是「函数能复用」。'
      },
      {
        t: '间距改小了：80',
        p: [
          '注意这一课星星的间距是 <b>80</b>，不是 100。',
          '因为<b>五颗星要排满一整排</b>，间距太大就超出画布了。',
          '而且星星尺寸也变小了：<code>star(20)</code> 而不是 40。',
          '<b>「颗数多 → 星星小、间距紧」，这是排版的基本考虑。</b>'
        ],
        tip: '东西多了就要缩小、挤紧，不然放不下。'
      },
      {
        t: '主程序只剩两句话',
        p: [
          '<b><code>trophy()</code></b> —— 画奖杯',
          '<b><code>show_stars(-160, 5)</code></b> —— 画五颗星',
          '两个函数各管一件东西，<b>主程序读起来像一张清单。</b>',
          '<b>这就是第 60 课「小花园」那个思路：把大画面拆成几件东西。</b>',
          '从第 60 课到第 140 课，方法一直没变。'
        ],
        tip: '复杂画面 = 几个函数 + 一句句调用。'
      }
    ]
  },

  walk: {
    lead: '这段程序三十二行：star 画星、trophy 画杯子、show_stars 排星，最后两句拼起来。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef star(size):\n    turtle.color("gold")\n    turtle.width(2)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)\ndef trophy():\n    turtle.clear()\n    turtle.color("gold")\n    turtle.begin_fill()\n    turtle.pu()\n    turtle.goto(-40, 60)\n    turtle.pd()\n    turtle.goto(40, 60)\n    turtle.goto(20, -20)\n    turtle.goto(-20, -20)\n    turtle.goto(-40, 60)\n    turtle.end_fill()\ndef show_stars(x, n):\n    turtle.pu()\n    turtle.goto(x, 120)\n    turtle.pd()\n    for i in range(n):\n        star(20)\n        turtle.pu()\n        turtle.fd(80)\n        turtle.pd()\ntrophy()\nshow_stars(-160, 5)\nturtle.done()',
        note: '<b>三个函数 + 两句调用</b>，主程序只有两行。'
      },
      {
        t: '第 2~7 行：画一颗星（细一点）',
        code: 'def star(size):\n    turtle.color("gold")\n    turtle.width(2)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)',
        note: '<b>width(2)</b> 比前几课细 —— 因为星星变小了，太粗会糊成一团。'
      },
      {
        t: '第 8~22 行：画奖杯',
        code: 'def trophy():\n    turtle.clear()\n    turtle.color("gold")\n    turtle.begin_fill()\n    turtle.pu()\n    turtle.goto(-40, 60)\n    turtle.pd()',
        note: '<b>清屏 → 金色 → 开始填 → 跳到左上角</b>，准备围形状。'
      },
      {
        t: '这一段：围形状 + 排星星 ／ 两句调用',
        code: '    turtle.goto(40, 60)\n    turtle.goto(20, -20)\n    turtle.goto(-20, -20)\n    turtle.goto(-40, 60)\n    turtle.end_fill()\ndef show_stars(x, n):\n    turtle.pu()\n    turtle.goto(x, 120)\n    turtle.pd()\n    for i in range(n):\n        star(20)\n        turtle.pu()\n        turtle.fd(80)\n        turtle.pd()\ntrophy()\nshow_stars(-160, 5)\nturtle.done()',
        note: '<b>四个 goto 围一圈，最后回到起点闭合，然后结束填。</b>形状下窄上宽，像个杯子。<br><br><b>先奖杯，再五颗星</b>（星星在 y=120 的上方，不会和杯子打架）。<b>两句就画完整个状元画面。</b>'
      }
    ]
  },

  tf: [
    { q: '状元画大奖杯加一排星。', a: true, why: '最高档的排面。' },
    { q: '奖杯从 (-40, 60) 开始画。', a: true, why: '杯口左上角。' },
    { q: '填色要用 <code>begin_fill</code> 和 <code>end_fill</code>。', a: true, why: '成对使用。' },
    { q: '星星要循环五次（五角星本身）。', a: true, why: '五个角。' },
    { q: '小星星用 20 的边长。', a: true, why: '大了会挤。' },
    { q: '不写 <code>end_fill</code> 也能填色。', a: false, why: '填不上。' },
    { q: '奖杯只能用 <code>circle</code> 画。', a: false, why: '用 goto 连点画轮廓。' },
    { q: '星星摆在 y = 150 最合适。', a: false, why: '太高会跑出画布，摆 120 更稳。' },
    { q: '状元只需要画奖杯，不用星星。', a: false, why: '奖杯加星星才算状元。' },
    { q: '每颗星之间不用挪，叠在一起也好看。', a: false, why: '要挪开，不然挤成一团。' }
  ],

  mc: [
    { q: '状元画什么？',
      opts: ['大奖杯 + 一排星', '只有一颗星'], a: 0, why: '最高档。' },
    { q: '奖杯从哪开始？',
      opts: ['<code>(-40, 60)</code>', '<code>(0, 0)</code>'], a: 0, why: '杯口左上。' },
    { q: '填色用哪一对？',
      opts: ['<code>begin_fill</code> / <code>end_fill</code>', '<code>color</code> / <code>width</code>'], a: 0, why: '成对填色。' },
    { q: '星星循环几次（五角星）？',
      opts: ['<code>4</code>', '<code>5</code>'], a: 1, why: '五个角。' },
    { q: '小星星多大？',
      opts: ['<code>20</code>', '<code>100</code>'], a: 0, why: '20 刚好。' },
    { q: '不写 <code>end_fill</code> 会怎样？',
      opts: ['填不上色', '正常'], a: 0, why: '填不上。' },
    { q: '奖杯只能用 <code>circle</code> 吗？',
      opts: ['是', '不是'], a: 1, why: 'goto 连点就行。' },
    { q: '状元只画奖杯不画星吗？',
      opts: ['是', '不是'], a: 1, why: '两个都要。' },
    { q: '每颗星之间要挪吗？',
      opts: ['不要', '要'], a: 1, why: '不挪会叠一起。' },
    { q: '星星排在画布上方还是下方？',
      opts: ['下方', '上方'], a: 1, why: '上方。' }
  ],

  fill: [
    { ask: '从 (-40, 60) 开始',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, 60)\nturtle.pd()',
      answers: ['-40'], hint: '负数，带减号' },
    { ask: '画到 (40, 60)',
      code: 'import turtle\nturtle.goto(-40, 60)\nturtle.goto(____, 60)',
      answers: ['40'], hint: '正数' },
    { ask: '填上金色（开始填色）',
      code: 'import turtle\nturtle.color("gold")\nturtle.____()\nturtle.end_fill()',
      answers: ['begin_fill'], hint: '十个字母' },
    { ask: '别忘了这一句',
      code: 'import turtle\nturtle.begin_fill()\nturtle.fd(50)\nturtle.____()',
      answers: ['end_fill'], hint: '八个字母' },
    { ask: '从 (20, -20) 往左画到杯底左端（左端横坐标）',
      code: 'import turtle\nturtle.goto(20, -20)\nturtle.goto(____, -20)',
      answers: ['-40'], hint: '杯底左端' },
    { ask: '循环五次',
      code: 'import turtle\nfor i in range(____):\n    turtle.fd(20)\n    turtle.rt(144)',
      answers: ['5'], hint: '几个角' },
    { ask: '小星星 20',
      code: 'import turtle\nfor i in range(5):\n    turtle.fd(____)\n    turtle.rt(144)',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '从 -200 开始（五颗星）',
      code: 'import turtle\ndef show_stars(x, n):\n    turtle.goto(x, 120)\nshow_stars(____, 5)\nturtle.done()',
      answers: ['-200'], hint: '负数，带减号' },
    { ask: '星星摆在 120（纵坐标）',
      code: 'import turtle\nturtle.pu()\nturtle.goto(-160, ____)\nturtle.pd()',
      answers: ['120'], hint: '题目里写的 120' },
    { ask: '每颗之间 80',
      code: 'import turtle\ndef show_stars(x, n):\n    for i in range(n):\n        turtle.fd(____)\nturtle.done()',
      answers: ['80'], hint: '题目里写的 80' }
  ],

  program: {
    title: '状元！大奖杯加五颗星',
    note: '点执行：先清屏，画一个金色大奖杯，再在画布上方排五颗小金星。\n五颗星从 -160 开始、每颗隔 80 —— 这样正好排满一整排又不跑出画布。',
    code: 'import turtle\ndef star(size):\n    turtle.color("gold")\n    turtle.width(2)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)\ndef trophy():\n    turtle.clear()\n    turtle.color("gold")\n    turtle.begin_fill()\n    turtle.pu()\n    turtle.goto(-40, 60)\n    turtle.pd()\n    turtle.goto(40, 60)\n    turtle.goto(20, -20)\n    turtle.goto(-20, -20)\n    turtle.goto(-40, 60)\n    turtle.end_fill()\ndef show_stars(x, n):\n    turtle.pu()\n    turtle.goto(x, 120)\n    turtle.pd()\n    for i in range(n):\n        star(20)\n        turtle.pu()\n        turtle.fd(80)\n        turtle.pd()\ntrophy()\nshow_stars(-160, 5)\nturtle.done()'
  }
};
