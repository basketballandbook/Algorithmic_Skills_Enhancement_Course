/* 游戏篇 第 16 课 · 按空格画个点 —— 全局第 76 课 */
window.LESSON_76 = {
  id: 'L76',
  g: 76,
  no: '游戏篇 第 16 课',
  title: '按空格画个点',
  desc: 'dot / 画完再挪',
  animal: 'seal',

  teach: {
    pages: [
      {
        t: '按一下，留一个点',
        p: [
          '这一课做一件很简单的事：<b>每按一次空格，画布上就多一个点。</b>',
          '用第 9 课学过的 <code>dot</code>。',
          '但有个细节要注意 —— <b>dot 不会移动海龟</b>，所以点会叠在一起。',
          '还得自己解决「让点排开」的问题。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <g fill="#3f8a2f">
        <circle cx="60" cy="54" r="8"/><circle cx="130" cy="54" r="14"/>
        <circle cx="210" cy="54" r="20"/><circle cx="280" cy="54" r="6"/>
      </g>
      <text x="46" y="94" font-size="10" font-weight="700" fill="#78907c">n=15</text>
      <text x="114" y="94" font-size="10" font-weight="700" fill="#78907c">n=25</text>
      <text x="192" y="94" font-size="10" font-weight="700" fill="#78907c">n=35</text>
      <text x="258" y="94" font-size="10" font-weight="700" fill="#78907c">n=45</text>
    </svg>`,
        note: '每按一次，多一个点，而且一个比一个大'
      },
      {
        t: 'dot(n)：画点，但不移动',
        p: [
          '<code>turtle.dot(n)</code> —— <b>画一个直径是 n 的点</b>。',
          '<b>它不会移动海龟</b>，位置、方向都不变。',
          '所以如果只写 dot，按十次也只会看到一个点（十个叠在一起）。',
          '<b>「不移动」是 dot 和 fd 最大的区别。</b>'
        ],
        tip: 'dot 是「盖个章」，盖完人还在原地。'
      },
      {
        t: '想画一串，就自己挪',
        p: [
          '要让点排成一行，得在<b>画完之后自己挪一段</b>：',
          '<b><code>turtle.pu()</code></b> 抬笔　<b><code>turtle.fd(40)</code></b> 挪 40　<b><code>turtle.pd()</code></b> 落笔',
          '这三行就是第 43 课「画一排」的老套路。',
          '<b>点排开的秘密，就在这三行。</b>'
        ],
        tip: '不抬笔直接挪，点之间会连出一条线。'
      },
      {
        t: '进阶：点一次比一次大',
        p: [
          '加一个计数器 <code>n</code>：<b><code>n = n + 10</code></b>，然后 <code>dot(n)</code>。',
          '于是点的直径一次次变大：15、25、35……',
          '函数里改 n，所以要 <code>global n</code> —— 这个套路你已经很熟了。',
          '<b>随机/累加 + dot = 大小渐变的点阵。</b>'
        ],
        tip: '把 n 的加数改小（比如 +2），点的大小变化就更细腻。'
      },
      {
        t: '抬笔之后 dot 照样能画',
        p: [
          '这一点很多人会疑惑：<b>抬笔了，还能画点吗？</b>',
          '<b>能。</b><code>dot</code> 是「盖章」，和笔尖是否接触纸面无关 —— 它只看当前位置。',
          '所以「抬笔画点」完全没问题，而且是最常见的用法（因为要挪位置）。',
          '（画线才需要落笔，画点不需要。）'
        ],
        tip: '点不用落笔，线才要。'
      },
      {
        t: '复习：dot 和 circle 的区别',
        p: [
          '<b><code>dot(n)</code></b>：原地盖一个<b>实心</b>点，n 是<b>直径</b>，海龟不动。',
          '<b><code>circle(r)</code></b>：绕着走一圈画<b>空心</b>圆，r 是<b>半径</b>，海龟会移动。',
          '一句话：<b>dot 是印章，circle 是走一圈。</b>',
          '游戏里画点、记分点、骰子点数，全都是 dot。'
        ],
        tip: 'dot 填直径，circle 填半径 —— 这一对最容易混。'
      }
    ]
  },

  walk: {
    lead: '这段程序十一行：每按一次空格，画一个越来越大的点，然后挪开一段。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 5\ndef draw():\n    global n\n    n = n + 10\n    turtle.dot(n)\n    turtle.pu()\n    turtle.fd(40)\n    turtle.pd()\nturtle.onkey(draw, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>计数器 + 画点 + 挪位</b>，三件事。'
      },
      {
        t: '第 2~5 行：点的大小加 10',
        code: 'n = 5\ndef draw():\n    global n\n    n = n + 10',
        note: 'n 从 5 开始，每次加 10：15、25、35……<b>所以第一个点直径 15</b>（因为先加再画）。'
      },
      {
        t: '第 6~9 行：画点，然后挪开',
        code: '    turtle.dot(n)\n    turtle.pu()\n    turtle.fd(40)\n    turtle.pd()',
        note: '<b><code>dot(n)</code> 在原地盖点</b>，然后抬笔走 40、落笔。<b>这三行让点排成一行而不重叠。</b>',
        tip: '把 pu/pd 这两行删掉试试：点之间会被一条线连起来。'
      },
      {
        t: '最后三行：绑空格，开听',
        code: 'turtle.onkey(draw, "space")\nturtle.listen()\nturtle.done()',
        note: '之后连点空格 —— 一个个点排成一行，<b>而且一个比一个大</b>。'
      }
    ]
  },

  tf: [
    { q: '<code>dot(n)</code> 画一个直径是 n 的点。', a: true,
      why: 'n 是直径。' },
    { q: '<code>dot</code> 会让海龟往前挪一点。', a: false,
      why: '不会挪，只留一个点。' },
    { q: '想画一串点，要画完再挪一段。', a: true,
      why: '不挪就都叠在一起。' },
    { q: '<code>dot</code> 会自动往前挪。', a: false,
      why: '要自己写 fd。' },
    { q: '点的大小可以用变量控制。', a: true,
      why: 'dot(n) 就行。' },
    { q: '每按一次加 10，点就越来越大。', a: true,
      why: 'n 在长。' },
    { q: '抬笔之后 <code>dot</code> 就画不出来了。', a: false,
      why: '抬笔只影响画线，不影响点。' },
    { q: '<code>dot</code> 必须写数字，不能写变量。', a: false,
      why: '写变量也行。' },
    { q: '点可以换颜色：先 <code>color</code> 再 <code>dot</code>。', a: true,
      why: '颜色是画笔的属性。' },
    { q: '按空格画点，也要写 <code>listen()</code>。', a: true,
      why: '不写按了没反应。' }
  ],

  mc: [
    { q: '画点用哪个指令？',
      opts: ['<code>dot</code>', '<code>circle</code>'], a: 0,
      why: 'dot 是画实心点。' },
    { q: '<code>dot(n)</code> 里的 n 是什么？',
      opts: ['直径', '半径'], a: 0,
      why: '是直径，circle 才是半径。' },
    { q: '<code>dot</code> 会移动海龟吗？',
      opts: ['会', '不会'], a: 1,
      why: '只留点不动。' },
    { q: '想画一串点要怎么做？',
      opts: ['画完再挪一段', '一直按 dot 就行'], a: 0,
      why: '得自己挪。' },
    { q: '点的大小能用变量吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '每按一次加 10，点会怎么样？',
      opts: ['一样大', '越来越大'], a: 1,
      why: 'n 在长。' },
    { q: '抬笔之后还能 <code>dot</code> 吗？',
      opts: ['能', '不能'], a: 0,
      why: '能。' },
    { q: '换点的颜色怎么做？',
      opts: ['先 <code>color</code> 再 <code>dot</code>', '在 dot 里写颜色名'], a: 0,
      why: '颜色是画笔属性。' },
    { q: '画点要写 <code>listen</code> 吗？',
      opts: ['不要', '要'], a: 1,
      why: '要。' },
    { q: '<code>dot</code> 必须写数字吗？',
      opts: ['必须', '可以写变量'], a: 1,
      why: '变量也行。' }
  ],

  fill: [
    { ask: '点一个大小 20 的点',
      code: 'import turtle\ndef draw():\n    turtle.dot(____)\nturtle.onkey(draw, "space")\nturtle.listen()\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '按空格画点',
      code: 'import turtle\ndef draw():\n    turtle.dot(20)\nturtle.onkey(draw, "____")\nturtle.listen()\nturtle.done()',
      answers: ['space'], hint: '空格的英文' },
    { ask: '键盘管用',
      code: 'import turtle\ndef draw():\n    turtle.dot(20)\nturtle.onkey(draw, "space")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '画一个点',
      code: 'import turtle\ndef draw():\n    turtle.____(20)\nturtle.onkey(draw, "space")\nturtle.listen()\nturtle.done()',
      answers: ['dot'], hint: '三个字母' },
    { ask: '空格绑到 draw 上',
      code: 'import turtle\ndef draw():\n    turtle.dot(20)\nturtle.onkey(____, "space")\nturtle.listen()\nturtle.done()',
      answers: ['draw'], hint: '函数叫什么' },
    { ask: '按 n 的大小画点',
      code: 'import turtle\nn = 5\ndef draw():\n    global n\n    n = n + 10\n    turtle.dot(____)\nturtle.onkey(draw, "space")\nturtle.listen()\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '函数里改外面的 n',
      code: 'import turtle\nn = 5\ndef draw():\n    ____ n\n    n = n + 10\n    turtle.dot(n)\nturtle.onkey(draw, "space")\nturtle.listen()\nturtle.done()',
      answers: ['global'], hint: '六个字母' },
    { ask: '每按一次加 10',
      code: 'import turtle\nn = 5\ndef draw():\n    global n\n    n = n + ____\n    turtle.dot(n)\nturtle.onkey(draw, "space")\nturtle.listen()\nturtle.done()',
      answers: ['10'], hint: '加多少' },
    { ask: '点用红色',
      code: 'import turtle\ndef draw():\n    turtle.color("____")\n    turtle.dot(20)\nturtle.onkey(draw, "space")\nturtle.listen()\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '屏幕出现 点的大小 几',
      code: 'import turtle\nn = 5\ndef draw():\n    global n\n    n = n + 10\n    turtle.dot(n)\n    print("点的大小", ____)\nturtle.onkey(draw, "space")\nturtle.listen()\nturtle.done()',
      answers: ['n'], hint: '显示哪个盒子' }
  ],

  program: {
    title: '每按一次空格，画一个点再挪一段',
    note: '执行后连点「空格」按钮 —— 一个个点排成一行，而且一个比一个大（n 从 5 开始，每次加 10）。点之所以能排开，是因为每画完都抬笔挪了 40 步。',
    code: 'import turtle\nn = 5\ndef draw():\n    global n\n    n = n + 10\n    turtle.dot(n)\n    turtle.pu()\n    turtle.fd(40)\n    turtle.pd()\nturtle.onkey(draw, "space")\nturtle.listen()\nturtle.done()'
  }
};
