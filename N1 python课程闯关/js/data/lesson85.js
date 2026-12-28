/* 游戏篇 第 25 课 · 点一下画个圆 —— 全局第 85 课 */
window.LESSON_85 = {
  id: 'L85',
  g: 85,
  no: '游戏篇 第 25 课',
  title: '点一下画个圆',
  desc: 'circle + begin_fill',
  animal: 'bee',

  teach: {
    pages: [
      {
        t: '点一下，画个圆',
        p: [
          '前面点一下是画「点」。这一课换成画<b>圆</b> —— 而且能是实心的。',
          '骨架还是那四步，<b>只换最后一步</b>。',
          '顺便学一个新东西：<b>怎么把圆涂满颜色。</b>'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <circle cx="90" cy="50" r="24" fill="none" stroke="#e5322d" stroke-width="4"/>
      <text x="62" y="96" font-size="10" font-weight="700" fill="#78907c">circle(20) 空心</text>
      <circle cx="230" cy="50" r="24" fill="#e5322d" stroke="#e5322d" stroke-width="4"/>
      <text x="192" y="96" font-size="10" font-weight="700" fill="#78907c">加 fill 就实心</text>
    </svg>`,
        note: 'begin_fill 和 end_fill 夹住 circle，就变成实心'
      },
      {
        t: '骨架四步，最后一步换成 circle',
        p: [
          '<b>① <code>pu()</code></b> 抬笔　　<b>② <code>goto(x, y)</code></b> 跳过去',
          '<b>③ <code>pd()</code></b> 落笔　　<b>④ <code>circle(20)</code></b> 画圆',
          '前三步和第 80 课完全一样，<b>只有第四步从 dot 换成了 circle</b>。',
          '所以「点一下画圆」你其实已经会了。'
        ],
        tip: '「点一下画 XX」永远是这个骨架。'
      },
      {
        t: '要实心：begin_fill 和 end_fill',
        p: [
          '<b><code>begin_fill()</code></b> → <b><code>circle(20)</code></b> → <b><code>end_fill()</code></b>',
          '两句像括号一样，把 circle「夹」在中间 —— <b>中间围起来的区域就被涂满颜色</b>。',
          '颜色用 <code>color("red")</code> 提前设好（填充色和线色是同一个）。',
          '这就是第 12 课学过的 fill，用在圆上。'
        ],
        tip: '两句必须成对，缺一句就填不上色。'
      },
      {
        t: '重点：circle 里是半径',
        p: [
          '<b><code>circle(20)</code></b> 画的是<b>半径 20</b> 的圆，直径是 40。',
          '<b><code>dot(20)</code></b> 画的是<b>直径 20</b> 的点。',
          '<b>同样的数字 20，画出来大小差一倍！</b>',
          '这是最容易混的一对：<b>dot 填直径，circle 填半径。</b>'
        ],
        tip: '判断题最爱考这个 —— circle 是半径，dot 是直径。'
      },
      {
        t: '顺序：颜色要在 begin_fill 之前',
        p: [
          '正确的顺序：',
          '<b><code>color("red")</code></b> → <code>begin_fill()</code> → <code>circle(20)</code> → <code>end_fill()</code>',
          '如果颜色设晚了（比如写在 end_fill 之后），<b>填出来是上一次的颜色或者黑色</b>。',
          '这和「color 要写在 fd 前面」是同一条规律：<b>设置在前，动作在后。</b>'
        ],
        tip: '颜色、粗细、填充 —— 都是「先设后用」。'
      },
      {
        t: '想画别的形状也行',
        p: [
          '把 <code>circle(20)</code> 换成画方形的循环，就是「点一下画个方块」。',
          '换成 <code>write("★")</code> 就是「点一下盖个星星」。',
          '<b>骨架一直不变，只换第四步。</b>',
          '后面第 59 课那个「小画板」，就是把这些换着花样用。'
        ],
        tip: '一个骨架，无限种画法。'
      }
    ]
  },

  walk: {
    lead: '这段程序十二行：点一下，就在那儿画一个实心红圆。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef ball(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.color("red")\n    turtle.begin_fill()\n    turtle.circle(20)\n    turtle.end_fill()\nturtle.onscreenclick(ball)\nturtle.done()',
        note: '<b>四步骨架 + 三句填充</b>。'
      },
      {
        t: '第 2~5 行：跳过去',
        code: 'def ball(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()',
        note: '抬笔 → 跳到点击点 → 落笔。<b>和第 80 课一模一样。</b>'
      },
      {
        t: '第 6~9 行：画一个实心圆',
        code: '    turtle.color("red")\n    turtle.begin_fill()\n    turtle.circle(20)\n    turtle.end_fill()',
        note: '<b>先设颜色 → 开始填 → 画半径 20 的圆 → 结束填。</b>四句话形成一个「涂满的圆」。',
        tip: '把 begin_fill 和 end_fill 删掉试试：变成空心圆。'
      },
      {
        t: '最后两行：绑点击',
        code: 'turtle.onscreenclick(ball)\nturtle.done()',
        note: '登记点击。之后点画布 —— <b>点一个地方就长出一个实心红圆。</b>'
      }
    ]
  },

  tf: [
    { q: '点一下画圆，用 <code>circle(半径)</code>。', a: true,
      why: 'circle 画圆。' },
    { q: '<code>circle</code> 里的数是直径。', a: false,
      why: '是半径。直径要写 diameter 两倍，dot 那个才是直径。' },
    { q: '画实心圆要 <code>begin_fill()</code> 和 <code>end_fill()</code> 夹住。', a: true,
      why: '中间的部分会被填满。' },
    { q: '<code>dot</code> 里的数也是半径。', a: false,
      why: 'dot 是直径。' },
    { q: '填充的颜色由 <code>color()</code> 决定。', a: true,
      why: '先 color 再 fill。' },
    { q: '点击函数要收 x、y 两个参数。', a: true,
      why: '不写会报错。' },
    { q: '画圆之前不用抬笔，反正圆是圆的。', a: false,
      why: '不抬笔会拖出一条线。' },
    { q: '每点一次就在点击的位置画一个圆。', a: true,
      why: 'goto(x, y) 定位。' },
    { q: '<code>begin_fill</code> 和 <code>end_fill</code> 可以不配对。', a: false,
      why: '必须配对，否则没效果或出错。' },
    { q: '点一下系列里，画圆和画点只差最后一句。', a: true,
      why: '前四步完全一样。' }
  ],

  mc: [
    { q: '画圆用哪个？',
      opts: ['<code>circle</code>', '<code>dot</code>'], a: 0,
      why: 'circle 画圆环。' },
    { q: '<code>circle(n)</code> 里的 n 是什么？',
      opts: ['直径', '半径'], a: 1,
      why: '是半径。' },
    { q: '画实心圆要哪两句？',
      opts: ['<code>begin_fill</code> + <code>end_fill</code>', '<code>pu</code> + <code>pd</code>'], a: 0,
      why: '填充用 fill。' },
    { q: '<code>dot(n)</code> 里的 n 是什么？',
      opts: ['半径', '直径'], a: 1,
      why: 'dot 是直径。' },
    { q: '填充颜色由哪个决定？',
      opts: ['<code>color</code>', '<code>width</code>'], a: 0,
      why: 'color 定颜色。' },
    { q: '画圆之前要做什么？',
      opts: ['直接画', '抬笔再 goto'], a: 1,
      why: '不抬笔会拖线。' },
    { q: '点击函数要几个参数？',
      opts: ['一个', '两个'], a: 1,
      why: 'x 和 y。' },
    { q: '<code>begin_fill</code> 和 <code>end_fill</code> 能不配对吗？',
      opts: ['能', '不能'], a: 1,
      why: '必须配对。' },
    { q: '点一下画圆和画点，前几步一样吗？',
      opts: ['完全一样', '完全不同'], a: 0,
      why: '只差最后画什么。' },
    { q: '想画半径 30 的圆，写什么？',
      opts: ['<code>circle(60)</code>', '<code>circle(30)</code>'], a: 1,
      why: '30 就是半径。' }
  ],

  fill: [
    { ask: '画半径 20 的圆',
      code: 'import turtle\ndef ball(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.circle(____)\nturtle.onscreenclick(ball)\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '画半径 40 的圆',
      code: 'import turtle\ndef ball(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.circle(____)\nturtle.onscreenclick(ball)\nturtle.done()',
      answers: ['40'], hint: '题目里写的 40' },
    { ask: '用 x 当横坐标',
      code: 'import turtle\ndef ball(x, y):\n    turtle.pu()\n    turtle.goto(____, y)\n    turtle.pd()\nturtle.onscreenclick(ball)\nturtle.done()',
      answers: ['x'], hint: '第一个参数' },
    { ask: '用 y 当纵坐标',
      code: 'import turtle\ndef ball(x, y):\n    turtle.pu()\n    turtle.goto(x, ____)\n    turtle.pd()\nturtle.onscreenclick(ball)\nturtle.done()',
      answers: ['y'], hint: '第二个参数' },
    { ask: '点击时执行 ball',
      code: 'import turtle\ndef ball(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.circle(20)\nturtle.____(ball)\nturtle.done()',
      answers: ['onscreenclick'], hint: '十三个字母' },
    { ask: '开始填充',
      code: 'import turtle\ndef ball(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.____()\n    turtle.circle(20)\n    turtle.end_fill()\nturtle.onscreenclick(ball)\nturtle.done()',
      answers: ['begin_fill'], hint: '十个字母，下划线连接' },
    { ask: '结束填充',
      code: 'import turtle\ndef ball(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.begin_fill()\n    turtle.circle(20)\n    turtle.____()\nturtle.onscreenclick(ball)\nturtle.done()',
      answers: ['end_fill'], hint: '八个字母' },
    { ask: '用红色',
      code: 'import turtle\ndef ball(x, y):\n    turtle.color("____")\n    turtle.begin_fill()\n    turtle.circle(20)\n    turtle.end_fill()\nturtle.onscreenclick(ball)\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '用蓝色填充',
      code: 'import turtle\ndef ball(x, y):\n    turtle.color("____")\n    turtle.begin_fill()\n    turtle.circle(20)\n    turtle.end_fill()\nturtle.onscreenclick(ball)\nturtle.done()',
      answers: ['blue'], hint: '只要引号里的字' },
    { ask: '半径 30',
      code: 'import turtle\ndef ball(x, y):\n    turtle.begin_fill()\n    turtle.circle(____)\n    turtle.end_fill()\nturtle.onscreenclick(ball)\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' }
  ],

  program: {
    title: '点一下，在那儿画个实心圆',
    note: '执行后点画布 —— 点一个地方就长出一个实心圆。begin_fill 和 end_fill 把 circle 夹在中间，中间的部分就被填满颜色了。',
    code: 'import turtle\ndef ball(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.color("red")\n    turtle.begin_fill()\n    turtle.circle(20)\n    turtle.end_fill()\nturtle.onscreenclick(ball)\nturtle.done()'
  }
};
