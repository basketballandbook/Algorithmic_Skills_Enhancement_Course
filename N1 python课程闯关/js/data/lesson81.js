/* 游戏篇 第 21 课 · 点一下变大 —— 全局第 81 课 */
window.LESSON_81 = {
  id: 'L81',
  g: 81,
  no: '游戏篇 第 21 课',
  title: '点一下变大',
  desc: '点击 + global',
  animal: 'tiger',

  teach: {
    pages: [
      {
        t: '把「按空格变大」换成「点一下变大」',
        p: [
          '第 71 课做过「按空格变大」：计数器 + <code>global size</code> + <code>shapesize</code>。',
          '现在想改成<b>点一下变大</b>。',
          '<b>只换一个地方</b> —— 绑定的那一句。'
        ],
        demo: `<svg viewBox="0 0 320 114">
      <rect x="24" y="14" width="272" height="82" rx="8" fill="#24302a"/>
      <text x="34" y="36" font-size="10.5" font-family="Consolas,monospace" fill="#ffb3ae">onkey(bigger, "space")　← 以前</text>
      <text x="34" y="60" font-size="10.5" font-family="Consolas,monospace" fill="#9ad863">onscreenclick(bigger)　← 现在</text>
      <text x="34" y="84" font-size="9.5" font-weight="700" fill="#7fa07f">函数体一个字都不用改</text>
    </svg>`,
        note: '只换绑定那一句，函数体照旧'
      },
      {
        t: '唯一要改的：绑定那一句',
        p: [
          '把 <b><code>turtle.onkey(bigger, "space")</code></b>',
          '换成 <b><code>turtle.onscreenclick(bigger)</code></b>。',
          '就这一处。函数体、计数器、global、shapesize <b>全部不动</b>。',
          '<b>这就是「事件来源」和「事件处理」分开写的好处。</b>'
        ],
        tip: '触发方式换了，做的事没变 —— 这叫「解耦」。'
      },
      {
        t: '但函数签名要改：加上 x, y',
        p: [
          '按键函数是 <code>def bigger():</code>；',
          '点击函数必须是 <b><code>def bigger(x, y):</code></b>。',
          '<b>为什么？</b>因为点击时程序要交给你坐标，所以必须有地方接住它。',
          '<b>用不到也得写</b> —— 不写就会报「参数个数不对」。'
        ],
        tip: '这两个参数可以不用，但不能不写。'
      },
      {
        t: '坑：不写 x, y 会报错',
        p: [
          '如果你只改了 onscreenclick，忘了改函数的括号，会报类似这样的错：',
          '<b>TypeError: bigger() takes 0 positional arguments but 2 were given</b>',
          '意思是「这个函数不要参数，可你给了两个」。',
          '看到这种错，<b>就去给函数括号里加上 <code>x, y</code></b>。'
        ],
        tip: 'TypeError 里出现 arguments，八成是参数个数不对。'
      },
      {
        t: '用不到参数，可以不接吗',
        p: [
          '不能省略，但可以「接了不用」：',
          '<code>def bigger(x, y):</code> 里<b>根本不用 x 和 y</b> —— 完全没问题。',
          '也可以写成 <code>def bigger(_x, _y):</code> 表示「我知道有，但不用」。',
          '<b>参数是「接口」，必须有；用不用是另一回事。</b>'
        ],
        tip: '接口要配对，内容随你。'
      },
      {
        t: '鼠标和键盘能同时用吗',
        p: [
          '能！<code>onkey</code> 和 <code>onscreenclick</code> 可以在<b>同一个程序里共存</b>。',
          '比如「按空格变大、点一下变小」—— 写两个函数、两种绑定就行。',
          '但注意：<b>onkey 要配 listen，onscreenclick 不用。</b>',
          '<b>两种输入可以混着用，这是做复杂游戏的基础。</b>'
        ],
        tip: '第 59 课「小画板」就是键盘和点击一起用的。'
      }
    ]
  },

  walk: {
    lead: '这段程序十一行：和第 71 课几乎一样，只把 onkey 换成了 onscreenclick、函数加了 x, y。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nsize = 2\nturtle.shape("turtle")\nturtle.shapesize(size)\ndef bigger(x, y):\n    global size\n    size = size + 1\n    turtle.shapesize(size)\n    print("现在大小", size)\nturtle.onscreenclick(bigger)\nturtle.done()',
        note: '<b>和按键版的区别只有两处</b>：函数括号里的 <code>x, y</code>，和最后一行的绑定方式。'
      },
      {
        t: '第 2~4 行：准备大小和造型',
        code: 'size = 2\nturtle.shape("turtle")\nturtle.shapesize(size)',
        note: '从 2 倍大开始（和按键版一样）。<b>换造型、应用大小，三行都是老东西。</b>'
      },
      {
        t: '第 5~7 行：计数器加一',
        code: 'def bigger(x, y):\n    global size\n    size = size + 1',
        note: '<b>括号里是 <code>x, y</code></b>（点击必有的两个参数），<code>global size</code> 照样不能少。'
      },
      {
        t: '最后四行：应用、报数、绑点击',
        code: '    turtle.shapesize(size)\n    print("现在大小", size)\nturtle.onscreenclick(bigger)\nturtle.done()',
        note: '应用新大小、报数，然后 <b><code>onscreenclick(bigger)</code></b> 登记。之后在画布上连点几下，绿圆点一次比一次大。'
      }
    ]
  },

  tf: [
    { q: '点一下变大，用 <code>onscreenclick</code> 绑函数。', a: true,
      why: '点击绑函数。' },
    { q: '点击函数要收 x、y 两个参数。', a: true,
      why: '不写会报错。' },
    { q: '改外面的 <code>size</code> 要写 <code>global</code>。', a: true,
      why: '不然改的是另一个盒子。' },
    { q: '点击函数不用参数。', a: false,
      why: '必须有 x、y 两个。' },
    { q: '<code>shapesize</code> 用来应用大小。', a: true,
      why: '把 size 应用上去。' },
    { q: '每点一次加一，点几次就大几次。', a: true,
      why: 'size 一直在加。' },
    { q: '点到的位置会影响变多大。', a: false,
      why: '这一课里位置没用上。' },
    { q: '点击函数里可以同时改颜色。', a: true,
      why: '都在同一个函数里。' },
    { q: '<code>size</code> 会越加越小。', a: false,
      why: '是加一，越加越大。' },
    { q: '一个程序里只能选一种：要么按键，要么点击。', a: false,
      why: '两种能同时用。' }
  ],

  mc: [
    { q: '点一下变大绑什么？',
      opts: ['<code>onscreenclick</code>', '<code>onkey</code>'], a: 0,
      why: '点击用 onscreenclick。' },
    { q: '点击函数要几个参数？',
      opts: ['零个', '两个'], a: 1,
      why: 'x 和 y。' },
    { q: '改外面的 <code>size</code> 要写什么？',
      opts: ['<code>global</code>', '<code>import</code>'], a: 0,
      why: 'global 声明。' },
    { q: '点击位置在“变大”这一课里有什么用？',
      opts: ['没用上，只是必须写在参数里', '决定变多大'], a: 0,
      why: '这课没用它。' },
    { q: '初始 2，点三次变几？',
      opts: ['<code>3</code>', '<code>5</code>'], a: 1,
      why: '2 + 3 = 5。' },
    { q: '按键和点击能同时用吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '<code>shapesize</code> 管什么？',
      opts: ['笔的粗细', '海龟大小'], a: 1,
      why: '管海龟大小。' },
    { q: '点击函数里能改颜色吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '<code>size</code> 是越加越小吗？',
      opts: ['是', '不是'], a: 1,
      why: '是越加越大。' },
    { q: '忘了 <code>global</code> 会怎么样？',
      opts: ['外面的 size 不变', '报错'], a: 0,
      why: '改的是局部。' }
  ],

  fill: [
    { ask: '点一下海龟变大',
      code: 'import turtle\nsize = 2\nturtle.shape("turtle")\nturtle.shapesize(size)\ndef bigger(x, y):\n    global size\n    size = size + 1\n    turtle.____(size)\nturtle.onscreenclick(bigger)\nturtle.done()',
      answers: ['shapesize'], hint: '九个字母' },
    { ask: '让函数能改外面的 size',
      code: 'import turtle\nsize = 2\ndef bigger(x, y):\n    ____ size\n    size = size + 1\n    turtle.shapesize(size)\nturtle.onscreenclick(bigger)\nturtle.done()',
      answers: ['global'], hint: '六个字母' },
    { ask: '每点一次加一',
      code: 'import turtle\nsize = 2\ndef bigger(x, y):\n    global size\n    size = size + ____\n    turtle.shapesize(size)\nturtle.onscreenclick(bigger)\nturtle.done()',
      answers: ['1'], hint: '加多少' },
    { ask: '第一个参数叫 x',
      code: 'import turtle\nsize = 2\ndef bigger(____, y):\n    global size\n    size = size + 1\n    turtle.shapesize(size)\nturtle.onscreenclick(bigger)\nturtle.done()',
      answers: ['x'], hint: '横坐标那个字母' },
    { ask: '点击时执行 bigger',
      code: 'import turtle\nsize = 2\ndef bigger(x, y):\n    global size\n    size = size + 1\nturtle.____(bigger)\nturtle.done()',
      answers: ['onscreenclick'], hint: '十三个字母' },
    { ask: '每点一次加 2',
      code: 'import turtle\nsize = 2\ndef bigger(x, y):\n    global size\n    size = size + ____\n    turtle.shapesize(size)\nturtle.onscreenclick(bigger)\nturtle.done()',
      answers: ['2'], hint: '加多少' },
    { ask: '初始大小是 2',
      code: 'import turtle\nsize = ____\nturtle.shapesize(size)\ndef bigger(x, y):\n    global size\n    size = size + 1\n    turtle.shapesize(size)\nturtle.onscreenclick(bigger)\nturtle.done()',
      answers: ['2'], hint: '一开始多大' },
    { ask: '变大同时变成红色',
      code: 'import turtle\nsize = 2\ndef bigger(x, y):\n    global size\n    size = size + 1\n    turtle.color("____")\n    turtle.shapesize(size)\nturtle.onscreenclick(bigger)\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '屏幕出现 现在大小 几',
      code: 'import turtle\nsize = 2\ndef bigger(x, y):\n    global size\n    size = size + 1\n    print("现在大小", ____)\nturtle.onscreenclick(bigger)\nturtle.done()',
      answers: ['size'], hint: '显示哪个盒子' },
    { ask: '每次点一个大小 10 的点',
      code: 'import turtle\nsize = 2\ndef bigger(x, y):\n    global size\n    size = size + 1\n    turtle.shapesize(size)\n    turtle.dot(____)\nturtle.onscreenclick(bigger)\nturtle.done()',
      answers: ['10'], hint: '题目里写的 10' }
  ],

  program: {
    title: '在画布上点一下，海龟就大一点',
    note: '执行后用鼠标在画布上连点几下 —— 中间的绿圆点一次比一次大，控制台显示“现在大小 3、4、5…”。和按键版比，只换了绑定那一句。',
    code: 'import turtle\nsize = 2\nturtle.shape("turtle")\nturtle.shapesize(size)\ndef bigger(x, y):\n    global size\n    size = size + 1\n    turtle.shapesize(size)\n    print("现在大小", size)\nturtle.onscreenclick(bigger)\nturtle.done()'
  }
};
