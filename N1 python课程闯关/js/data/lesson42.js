/* 第 42 课 · 用循环画三角形 —— 可可熊 */
window.LESSON_42 = {
  id: 'L42',
  no: '第 42 课',
  title: '用循环画三角形',
  desc: '循环 + 120 度',
  animal: 'cocoabear',

  teach: {
    pages: [
      {
        t: '正方形是 4 次 90 度，三角形呢',
        p: [
          '上一课画了正方形：<code>range(4)</code> 配 <code>rt(90)</code>。',
          '三角形只有三条边，那是不是 <code>range(3)</code>？对。',
          '但角度不是 90 —— 三角形要拐 <b>120 度</b>。'
        ],
        demo: `<svg viewBox="0 0 320 116">
      <g fill="none" stroke="#3f8a2f" stroke-width="4" stroke-linejoin="round">
        <path d="M90 24 L90 84 L154 54 Z" transform="rotate(-90 90 54)"/>
      </g>
      <text x="180" y="46" font-size="11.5" font-family="Consolas,monospace" fill="#3f8a2f">range(3)</text>
      <text x="180" y="68" font-size="11.5" font-family="Consolas,monospace" fill="#3f8a2f">rt(120)</text>
      <text x="180" y="90" font-size="11" font-weight="800" fill="#b37f00">3 × 120 = 360</text>
    </svg>`,
        note: '三次、每次转 120 度，正好转满一圈'
      },
      {
        t: '为什么是 120 度',
        p: [
          '和正方形一样的道理：<b>三次转完，方向要回到原来那样</b>。',
          '所以 <b>3 × 120 = 360 度</b>。',
          '如果写 <code>rt(90)</code>，三次只转了 270 度，图形就闭合不了，会留一个大缺口。'
        ],
        tip: '转的角度不够 360，图形就「合不上」。'
      },
      {
        t: '通用公式：次数 × 转角 = 360',
        p: [
          '这一条能用在所有正多边形上：',
          '<b>三角形</b>：3 × 120　　<b>正方形</b>：4 × 90',
          '<b>五边形</b>：5 × 72　　<b>六边形</b>：6 × 60',
          '所以 <b>角度 = 360 ÷ 边数</b>。记住这个除法，什么图形都会画。'
        ],
        tip: '写循环画图形前，先算 360 ÷ 边数。'
      },
      {
        t: '边数越多，转角越小',
        p: [
          '从三角形到六边形，转角一路变小：120 → 90 → 72 → 60。',
          '边数一直加上去，角度越来越小，画出来的图形<b>越来越接近一个圆</b>。',
          '这也是为什么 <code>circle</code> 其实可以用很多很多短边「拼」出来 —— 原理一样。'
        ],
        tip: '圆就是「边数无限多」的正多边形。'
      },
      {
        t: '改大小只改一处',
        p: [
          '想画大一点的三角形？把 <code>fd(120)</code> 改成 <code>fd(200)</code>。',
          '<b>角度不用改</b> —— 角度只决定「形状」，边长只决定「大小」。',
          '这是两个独立的旋钮：<b>边长管大小，角度管形状。</b>'
        ],
        tip: '大小和形状是两回事，分别调两个数。'
      },
      {
        t: '换个图形只要改两个数',
        p: [
          '从正方形到三角形，只改了两个地方：',
          '<code>range(4)</code> → <code>range(3)</code>　　<code>rt(90)</code> → <code>rt(120)</code>',
          '其他一行都没动。',
          '<b>这就是循环的威力：形状藏在两个数字里。</b>'
        ],
        tip: '记住这两处，你就能画任何正多边形。'
      }
    ]
  },

  walk: {
    lead: '这段程序五行：和上一课几乎一样，只改了两个数。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nfor i in range(3):\n    turtle.fd(120)\n    turtle.rt(120)\nturtle.done()',
        note: '<b>只有五行</b>，却画出了一个完整的正三角形。'
      },
      {
        t: '第 2 行：重复三次',
        code: 'for i in range(3):',
        note: '<code>range(3)</code> 就是三次 —— 三条边。如果是 <code>range(4)</code> 就变四边形。'
      },
      {
        t: '第 3、4 行：走一步、转 120 度',
        code: '    turtle.fd(120)\n    turtle.rt(120)',
        note: '每轮走 120 步、右转 120 度。<b>3 × 120 = 360</b>，三次转完正好回到出发朝向，所以三条边首尾相接。',
        tip: '把 rt(120) 改成 rt(90) 试试：三次只转 270 度，会留一个 90 度的缺口。'
      },
      {
        t: '第 5 行：收尾',
        code: 'turtle.done()',
        note: '停住窗口。对比上一课：<b>range 和 rt 各改一个数，正方形就变成了三角形。</b>'
      }
    ]
  },

  tf: [
    { q: '画正三角形用 <code>range(3)</code>，因为三角形有三条边。', a: true,
      why: '三条边重复三次。' },
    { q: '正三角形每次转 120 度。', a: true,
      why: '3 × 120 = 360。' },
    { q: '3 次 × 120 度 = 360 度。', a: true,
      why: '正好转一圈。' },
    { q: '可以用“次数 × 转角 = 360”来检查。', a: true,
      why: '这是通用公式。' },
    { q: '<code>rt(120)</code> 改成 <code>rt(90)</code>，画出来还是正三角形。', a: false,
      why: '3 × 90 = 270，围不起来。' },
    { q: '<code>range(6)</code> 配 <code>rt(60)</code> 能画出正六边形。', a: true,
      why: '6 × 60 = 360。' },
    { q: '边数越多，转角越大。', a: false,
      why: '反了。边数越多转角越小。' },
    { q: '正三角形每次转 90 度。', a: false,
      why: '是 120 度。' },
    { q: '循环画正三角形时，三条边长度一样。', a: true,
      why: '循环里用的是同一个 fd。' },
    { q: '转角加起来不必是 360 度。', a: false,
      why: '必须加起来是 360 度，才能转回原方向。' }
  ],

  mc: [
    { q: '画正三角形，range 里写几？',
      opts: ['<code>3</code>', '<code>4</code>'], a: 0,
      why: '三条边。' },
    { q: '正三角形每次转多少度？',
      opts: ['<code>120</code>', '<code>90</code>'], a: 0,
      why: '3 × 120 = 360。' },
    { q: '3 次 × 120 度等于多少？',
      opts: ['360', '180'], a: 0,
      why: '正好一圈。' },
    { q: '检查循环画图对不对，用什么公式？',
      opts: ['次数 + 转角 = 360', '次数 × 转角 = 360'], a: 1,
      why: '是乘法。' },
    { q: '<code>rt(120)</code> 改成 <code>rt(90)</code>，画出来是什么？',
      opts: ['不再是正三角形', '还是正三角形'], a: 0,
      why: '270 度围不起来。' },
    { q: '边数越多，转角会怎样？',
      opts: ['越大', '越小'], a: 1,
      why: '因为乘积要等于 360。' },
    { q: '<code>range(6)</code> 配 <code>rt(60)</code> 画出什么？',
      opts: ['三角形', '正六边形'], a: 1,
      why: '六条边。' },
    { q: '正三角形每次转 90 度，对不对？',
      opts: ['对', '不对'], a: 1,
      why: '应该是 120 度。' },
    { q: '转角加起来必须是多少度？',
      opts: ['360 度', '180 度'], a: 0,
      why: '转一圈。' },
    { q: '循环画正三角形时，三条边长度一样吗？',
      opts: ['不一样', '一样'], a: 1,
      why: '用的是同一个 fd。' }
  ],

  fill: [
    { ask: '画边长 100 的正三角形',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(____)\n    turtle.rt(120)\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '画正三角形',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(100)\n    turtle.rt(____)\nturtle.done()',
      answers: ['120'], hint: '3 乘多少是 360' },
    { ask: '画正三角形',
      code: 'import turtle\nfor i in range(____):\n    turtle.fd(100)\n    turtle.rt(120)\nturtle.done()',
      answers: ['3'], hint: '三角形几条边' },
    { ask: '画边长 80 的正三角形',
      code: 'import turtle\nn = 80\nfor i in range(3):\n    turtle.fd(____)\n    turtle.rt(120)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '输入边长',
      code: 'import turtle\nn = int(input("边长："))\nfor i in range(3):\n    turtle.fd(____)\n    turtle.rt(120)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '红色的三角形',
      code: 'import turtle\nturtle.color("____")\nfor i in range(3):\n    turtle.fd(100)\n    turtle.rt(120)\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '5 号粗的三角形',
      code: 'import turtle\nturtle.width(____)\nfor i in range(3):\n    turtle.fd(100)\n    turtle.rt(120)\nturtle.done()',
      answers: ['5'], hint: '题目里写的 5' },
    { ask: '反方向（逆时针）画',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(100)\n    turtle.____(120)\nturtle.done()',
      answers: ['lt'], hint: '左转的缩写' },
    { ask: '每个角点一个大小 8 的点',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(100)\n    turtle.rt(120)\n    turtle.dot(____)\nturtle.done()',
      answers: ['8'], hint: '题目里写的 8' },
    { ask: '输入边长，要变成数字',
      code: 'import turtle\nn = ____(input("边长："))\nfor i in range(3):\n    turtle.fd(n)\n    turtle.rt(120)\nturtle.done()',
      answers: ['int'], hint: '变成整数的那个词' }
  ],

  program: {
    title: '三条边、每次 120 度 —— 一个正三角形',
    note: '看重点：和上一课一模一样的三行，只是把 4 改成 3、90 改成 120，就变出三角形。想让三角形大一点，改 fd 里的数；想画六边形，改成 range(6) + rt(60)。',
    code: 'import turtle\nfor i in range(3):\n    turtle.fd(120)\n    turtle.rt(120)\nturtle.done()'
  }
};
