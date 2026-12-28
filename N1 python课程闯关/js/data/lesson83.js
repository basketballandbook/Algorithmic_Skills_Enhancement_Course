/* 游戏篇 第 23 课 · 点一下换颜色 —— 全局第 83 课 */
window.LESSON_83 = {
  id: 'L83',
  g: 83,
  no: '游戏篇 第 23 课',
  title: '点一下换颜色',
  desc: '点击 + 计数换色',
  animal: 'monkey',

  teach: {
    pages: [
      {
        t: '按键换色，搬到点击上',
        p: [
          '第 73 课做过「按空格换颜色」：计数器 + if 挑色 + 归零。',
          '现在把它搬到点击上 —— <b>函数体几乎原封不动</b>。',
          '而且点击版还有一个好处：<b>能知道点在哪。</b>'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <g>
        <circle cx="70" cy="44" r="12" fill="#e5322d"/>
        <circle cx="140" cy="44" r="12" fill="#1e6fd9"/>
        <circle cx="210" cy="44" r="12" fill="#3ea62d"/>
        <circle cx="272" cy="44" r="12" fill="#e5322d"/>
      </g>
      <text x="52" y="86" font-size="10" font-weight="700" fill="#78907c">点1</text>
      <text x="122" y="86" font-size="10" font-weight="700" fill="#78907c">点2</text>
      <text x="192" y="86" font-size="10" font-weight="700" fill="#78907c">点3</text>
      <text x="254" y="86" font-size="10" font-weight="700" fill="#78907c">点4</text>
      <text x="16" y="104" font-size="10" font-weight="800" fill="#3f8a2f">红 → 蓝 → 绿 → 又回红</text>
    </svg>`,
        note: '点一次换一色，颜色循环'
      },
      {
        t: '函数体：完全照搬',
        p: [
          '<code>global n</code> → <code>n = n + 1</code>',
          '<code>if n == 1: red</code> / <code>elif n == 2: blue</code> / <code>else: green + n = 0</code>',
          '这一段和第 73 课<b>一模一样</b>，连归零那一句都不变。',
          '<b>「计数器 + 查表 + 归零」这个套路，和触发方式无关。</b>'
        ],
        tip: '套路是套路，绑定是绑定 —— 两件事分开学。'
      },
      {
        t: '这次 x、y 派上用场了',
        p: [
          '上一课（变小）用不到 x、y。这一课<b>用得上</b>：',
          '<code>turtle.pu()</code> → <code>turtle.goto(x, y)</code> → <code>turtle.pd()</code>',
          '于是「<b>点哪儿就在哪儿画点</b>」，颜色由点击次数决定。',
          '<b>位置由鼠标定，颜色由计数器定</b> —— 两套信息各管一件事。'
        ],
        tip: '这就是点击比按键强的地方：能带位置信息。'
      },
      {
        t: '顺序：先跳过去，再定颜色',
        p: [
          '函数里的顺序建议是：',
          '<b>① 计数器加一 → ② 跳过去 → ③ 挑颜色 → ④ 画点</b>',
          '其实「跳过去」和「挑颜色」的先后无所谓（跳过去不影响颜色）。',
          '但<b>挑颜色必须在画点之前</b> —— 否则点的还是上一次的颜色。',
          '<b>「设置在前、动作在后」这条规律一直有效。</b>'
        ],
        tip: 'color 一定在 dot 前面。'
      },
      {
        t: '归零那一句藏在 else 里',
        p: [
          '注意 <code>n = 0</code> 是写在 <code>else</code> 里面的：',
          '<code>else:</code> → <code>color("green")</code> → <code>n = 0</code>',
          '所以只有「第三次」才会归零，前两次不归零。',
          '如果把它写在外面（比如函数最后），<b>每次都归零，就永远只有红色</b>了。',
          '<b>位置差一层缩进，效果完全不同。</b>'
        ],
        tip: '归零必须只在第三种情况发生 —— 所以要放进 else。'
      },
      {
        t: '这个模式能用在哪儿',
        p: [
          '<b>点一下换颜色</b>（这一课）',
          '<b>点一下换大小</b>（把颜色换成 shapesize）',
          '<b>点一下换形状</b>（点一下画圆、点一下画方）',
          '只要是「<b>按顺序轮流用几种东西</b>」，都是「计数器 + 查表 + 归零」。',
          '<b>一个套路，能变出很多游戏。</b>'
        ],
        tip: '「轮流使用」的需求，都可以用这个模式。'
      }
    ]
  },

  walk: {
    lead: '这段程序十七行：点一下跳过去画个点，颜色按点击次数循环。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 0\ndef change(x, y):\n    global n\n    n = n + 1\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    if n == 1:\n        turtle.color("red")\n    elif n == 2:\n        turtle.color("blue")\n    else:\n        turtle.color("green")\n        n = 0\n    turtle.dot(24)\nturtle.onscreenclick(change)\nturtle.done()',
        note: '四段：<b>计数 → 跳过去 → 挑色 → 画点</b>。'
      },
      {
        t: '第 2~5 行：计数器加一',
        code: 'n = 0\ndef change(x, y):\n    global n\n    n = n + 1',
        note: '<code>x, y</code> 这次用得上。<code>global n</code> 让函数能改外面的计数。'
      },
      {
        t: '第 6~8 行：跳到点击的位置',
        code: '    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()',
        note: '<b>抬笔 → 跳到 (x,y) → 落笔</b>，就是第 80 课那三行。'
      },
      {
        t: '剩下九行：挑颜色、画点、绑点击',
        code: '    if n == 1:\n        turtle.color("red")\n    elif n == 2:\n        turtle.color("blue")',
        note: 'n 是 1 红、2 蓝、其他（3）绿并<b>归零</b>。最后 <code>dot(24)</code> 画点。之后连点画布：红、蓝、绿、红……'
      }
    ]
  },

  tf: [
    { q: '点一下换色，用 <code>onscreenclick</code> 绑函数。', a: true,
      why: '点击绑定。' },
    { q: '换色函数里要 <code>global n</code>。', a: true,
      why: '要改外面的 n。' },
    { q: '<code>n = n + 1</code> 是每点一次加一。', a: true,
      why: '记点了几次。' },
    { q: '换到第三种颜色后把 n 归零，颜色就再也变不了了。', a: false,
      why: '归零正是为了回到开头，接着循环。' },
    { q: '点击函数只需要一个参数。', a: false,
      why: '要 x、y 两个。' },
    { q: '点击的位置可以用来决定画在哪。', a: true,
      why: 'goto(x, y) 就用上了。' },
    { q: '换色和画点不能写在同一个函数里。', a: false,
      why: '同一个函数里都能写。' },
    { q: '这样点下去，颜色是红、蓝、绿循环。', a: true,
      why: 'if/elif/else 三档。' },
    { q: '点击换色要写 <code>listen()</code>。', a: false,
      why: '点击不用 listen。' },
    { q: '和按键换色比，只换了绑定那一句。', a: true,
      why: '函数体没变。' }
  ],

  mc: [
    { q: '点一下换色绑什么？',
      opts: ['<code>onscreenclick</code>', '<code>onkey</code>'], a: 0,
      why: '点击用 onscreenclick。' },
    { q: '换色函数里要写什么？',
      opts: ['<code>global n</code>', '<code>import n</code>'], a: 0,
      why: '改外面的 n。' },
    { q: '每点一次 n 怎么变？',
      opts: ['减一', '加一'], a: 1,
      why: '计数往上加。' },
    { q: '换到第三种颜色后要怎样？',
      opts: ['归零', '继续加'], a: 0,
      why: '归零才能循环。' },
    { q: '点击函数要几个参数？',
      opts: ['一个', '两个'], a: 1,
      why: 'x 和 y。' },
    { q: '点击的位置能用来干什么？',
      opts: ['决定画在哪', '没用'], a: 0,
      why: 'goto(x, y)。' },
    { q: '点击换色要 <code>listen</code> 吗？',
      opts: ['要', '不要'], a: 1,
      why: '不要。' },
    { q: '这样点下去颜色怎么变？',
      opts: ['一直是红的', '红→蓝→绿→红…'], a: 1,
      why: '三档循环。' },
    { q: '换色和画点能写在同一个函数里吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '和按键换色比，变了什么？',
      opts: ['只换了绑定那一句', '全部重写'], a: 0,
      why: '函数体没变。' }
  ],

  fill: [
    { ask: '让函数能改外面的 n',
      code: 'import turtle\nn = 0\ndef change(x, y):\n    ____ n\n    n = n + 1\nturtle.onscreenclick(change)\nturtle.done()',
      answers: ['global'], hint: '六个字母' },
    { ask: '每点一次 n 加一（补上符号）',
      code: 'import turtle\nn = 0\ndef change(x, y):\n    global n\n    n = n ____ 1\nturtle.onscreenclick(change)\nturtle.done()',
      answers: ['+'], hint: '一个符号：加号' },
    { ask: 'n 是 1 时用红色',
      code: 'import turtle\nn = 0\ndef change(x, y):\n    global n\n    n = n + 1\n    if n == ____:\n        turtle.color("red")\nturtle.onscreenclick(change)\nturtle.done()',
      answers: ['1'], hint: '第一次是几' },
    { ask: '换到绿色后从头再来',
      code: 'import turtle\nn = 0\ndef change(x, y):\n    global n\n    n = n + 1\n    if n == 1:\n        turtle.color("red")\n    elif n == 2:\n        turtle.color("blue")\n    else:\n        turtle.color("green")\n        n = ____\nturtle.onscreenclick(change)\nturtle.done()',
      answers: ['0'], hint: '归零写几' },
    { ask: '点击时执行 change',
      code: 'import turtle\nn = 0\ndef change(x, y):\n    global n\n    n = n + 1\nturtle.____(change)\nturtle.done()',
      answers: ['onscreenclick'], hint: '十三个字母' },
    { ask: '用 x 当横坐标',
      code: 'import turtle\ndef change(x, y):\n    turtle.pu()\n    turtle.goto(____, y)\n    turtle.pd()\nturtle.onscreenclick(change)\nturtle.done()',
      answers: ['x'], hint: '第一个参数' },
    { ask: '点一个大小 20 的点',
      code: 'import turtle\ndef change(x, y):\n    turtle.goto(x, y)\n    turtle.dot(____)\nturtle.onscreenclick(change)\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: 'n 是 2 时用蓝色',
      code: 'import turtle\nn = 0\ndef change(x, y):\n    global n\n    n = n + 1\n    if n == 1:\n        turtle.color("red")\n    elif n == ____:\n        turtle.color("blue")\nturtle.onscreenclick(change)\nturtle.done()',
      answers: ['2'], hint: '第二次是几' },
    { ask: '跳之前先抬笔',
      code: 'import turtle\ndef change(x, y):\n    turtle.____()\n    turtle.goto(x, y)\n    turtle.pd()\nturtle.onscreenclick(change)\nturtle.done()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '第一种颜色是红',
      code: 'import turtle\nn = 0\ndef change(x, y):\n    global n\n    n = n + 1\n    if n == 1:\n        turtle.color("____")\nturtle.onscreenclick(change)\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' }
  ],

  program: {
    title: '点一下换个颜色，点哪儿画哪儿',
    note: '执行后在画布上连点 —— 点出红、蓝、绿三种颜色的点，然后又是红。颜色由点击次数 n 决定，位置由你点的位置决定。',
    code: 'import turtle\nn = 0\ndef change(x, y):\n    global n\n    n = n + 1\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    if n == 1:\n        turtle.color("red")\n    elif n == 2:\n        turtle.color("blue")\n    else:\n        turtle.color("green")\n        n = 0\n    turtle.dot(24)\nturtle.onscreenclick(change)\nturtle.done()'
  }
};
