/* 游戏篇 第 11 课 · 按空格变大 —— 全局第 71 课 */
window.LESSON_71 = {
  id: 'L71',
  g: 71,
  no: '游戏篇 第 11 课',
  title: '按空格变大',
  desc: 'shapesize / global',
  animal: 'pig',

  teach: {
    pages: [
      {
        t: '让海龟一次比一次大',
        p: [
          '想让海龟按一下变大一点 —— 听起来简单，其实有个坎。',
          '因为程序得<b>记住「现在多大」</b>，每次按键在原来的基础上加一。',
          '这就需要一个变量，而且要<b>在函数里改它</b> —— 这正好用到一个新词：<code>global</code>。'
        ],
        tip: '这一课的新知识是 global，其他都是老东西。',
        demo: `<svg viewBox="0 0 320 104">
      <circle cx="70" cy="52" r="11" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <circle cx="150" cy="52" r="18" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <circle cx="248" cy="52" r="27" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <text x="56" y="94" font-size="9.5" font-weight="800" fill="#78907c">size 1</text>
      <text x="134" y="94" font-size="9.5" font-weight="800" fill="#78907c">size 2</text>
      <text x="230" y="94" font-size="9.5" font-weight="800" fill="#78907c">size 3</text>
      <text x="18" y="24" font-size="10" font-weight="800" fill="#3f8a2f">每按一次加一 →</text>
    </svg>`
      },
      {
        t: '第一步：准备大小和造型',
        p: [
          '<code>size = 1</code> —— 用一个盒子记住当前大小，一开始是 1。',
          '<code>turtle.shape("turtle")</code> —— 把海龟的样子换成「小海龟」。',
          '<code>turtle.shapesize(size)</code> —— 按 size 应用大小。',
          '<b>先换成海龟的样子，不然默认是个小箭头，看不出变大。</b>'
        ],
        tip: 'shape("turtle") 换成海龟，也可以换 arrow、circle。'
      },
      {
        t: '第二步：按键时加一',
        p: [
          '函数里三行：',
          '<b><code>size = size + 1</code></b> 大小加一',
          '<b><code>turtle.shapesize(size)</code></b> 应用新大小',
          '<b><code>print(...)</code></b> 报一下现在多大',
          '这样每按一次，就大一圈。'
        ],
        tip: '这就是第 18 课学的「盒子 = 盒子 + 1」。'
      },
      {
        t: '关键：global，让函数能改外面的盒子',
        p: [
          '如果函数里直接写 <code>size = size + 1</code>，<b>会出错</b>（或者外面那个 size 根本不改变）。',
          '因为 Python 默认认为：<b>函数里赋值的名字，是函数自己的局部变量。</b>',
          '所以要声明一句 <b><code>global size</code></b>，意思是：',
          '<b>「这个 size 是外面那个，别新建一个。」</b>'
        ],
        tip: '要改外面的盒子，第一行写 global 盒子名。'
      },
      {
        t: 'global 的规则',
        p: [
          '<b>① 写在函数里，而且写在最前面</b>（在用它之前）。',
          '<b>② 只对「赋值」有必要</b> —— 只是读取外面变量不用 global。',
          '<b>③ 可以一次声明多个</b>：<code>global score, size</code>。',
          '记住这句：<b>读不用声明，改写要声明。</b>'
        ],
        tip: '忘了 global，外面的 size 永远是 1，海龟永远不变大。'
      },
      {
        t: '为什么这一课特别重要',
        p: [
          '后面所有的游戏都要记分：<code>score = score + 1</code>。',
          '而计分几乎都发生在函数里（按键函数、点击函数）。',
          '所以 <b><code>global score</code> 会出现在几十个游戏程序里</b> ——',
          '<b>这一课学明白，后面计分就都不会错了。</b>'
        ],
        tip: 'global + 变量自增 = 所有计分器的骨架。'
      }
    ]
  },

  walk: {
    lead: '这段程序十二行：用 global 让函数能改外面的 size，按空格就变大一圈。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nsize = 1\nturtle.shape("turtle")\nturtle.shapesize(size)\ndef bigger():\n    global size\n    size = size + 1\n    turtle.shapesize(size)\n    print("现在大小", size)\nturtle.onkey(bigger, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>前四行做准备，后面是按键函数。</b>新东西只有 <code>global size</code> 这一行。'
      },
      {
        t: '第 2~4 行：准备大小和造型',
        code: 'size = 1\nturtle.shape("turtle")\nturtle.shapesize(size)',
        note: '盒子 <code>size</code> 从 1 开始；<b>换成海龟造型</b>；然后按 size 应用一次（现在是 1 倍大）。'
      },
      {
        t: '第 5~9 行：按键时变大一圈',
        code: 'def bigger():\n    global size\n    size = size + 1\n    turtle.shapesize(size)\n    print("现在大小", size)',
        note: '<b>第一行就是 <code>global size</code></b> —— 声明「我要改外面那个 size」。之后加一、应用、报数。',
        tip: '把 global 那行删掉试试：外面的 size 永远是 1，海龟永远不变大。'
      },
      {
        t: '最后三行：绑空格，开听，等待',
        code: 'turtle.onkey(bigger, "space")\nturtle.listen()\nturtle.done()',
        note: '<code>"space"</code> 小写。之后每按一次空格，海龟就大一圈。<b>网页里用一个绿圆点代表它的大小。</b>'
      }
    ]
  },

  tf: [
    { q: '<code>shapesize</code> 让海龟变大变小。', a: true,
      why: '改的是海龟的大小。' },
    { q: '函数里改外面的盒子，要写 <code>global</code>。', a: true,
      why: '不写就会新建一个局部变量。' },
    { q: '<code>size = size + 1</code> 是每按一次加一。', a: true,
      why: '在原来基础上加。' },
    { q: '<code>shape("turtle")</code> 是把笔变粗。', a: false,
      why: 'shape 是换海龟的样子（默认是个箭头），改粗细要用 width。' },
    { q: '空格键的名字是 <code>"space"</code>。', a: true,
      why: '全小写。' },
    { q: '<code>global</code> 可以省略，不写也一样。', a: false,
      why: '不写外面的 size 不会变。' },
    { q: '忘了写 <code>global</code>，按空格可能一点变化都没有。', a: true,
      why: '函数里改的是另一个盒子。' },
    { q: '初始 <code>size = 2</code>，第一次按完就变成 2。', a: false,
      why: '变成 3。' },
    { q: '变大之后还能换成红色。', a: true,
      why: '同一函数里可以同时做。' },
    { q: '<code>shapesize</code> 只能写一次，之后不能再改。', a: false,
      why: '每按一次都能改。' }
  ],

  mc: [
    { q: '让海龟变大用哪个？',
      opts: ['<code>shapesize</code>', '<code>width</code>'], a: 0,
      why: 'width 改的是笔的粗细。' },
    { q: '函数里改外面的盒子要写什么？',
      opts: ['<code>global</code>', '<code>import</code>'], a: 0,
      why: 'global 声明是外面那个。' },
    { q: '每按一次加一，写哪句？',
      opts: ['<code>size = size + 1</code>', '<code>size = 1</code>'], a: 0,
      why: '要在原来基础上加。' },
    { q: '把海龟换成龟的样子写哪句？',
      opts: ['<code>shape("turtle")</code>', '<code>shapesize(1)</code>'], a: 0,
      why: 'shape 才是换样子。' },
    { q: '空格键的名字是什么？',
      opts: ['<code>space</code>', '<code>Space</code>'], a: 0,
      why: '全小写。' },
    { q: '<code>global</code> 能省略吗？',
      opts: ['能', '不能'], a: 1,
      why: '省略外面的盒子不会变。' },
    { q: '忘了写 <code>global</code> 会怎么样？',
      opts: ['按了没变化', '报错'], a: 0,
      why: '改的是另一个盒子。' },
    { q: '初始 <code>size = 2</code>，按一次后是几？',
      opts: ['2', '3'], a: 1,
      why: '2 + 1 = 3。' },
    { q: '<code>shapesize</code> 只能写一次吗？',
      opts: ['是', '不是'], a: 1,
      why: '每按一次都能改。' },
    { q: '变大和换颜色能同时做吗？',
      opts: ['不能', '能'], a: 1,
      why: '同一个函数里都行。' }
  ],

  fill: [
    { ask: '按空格让海龟变大',
      code: 'import turtle\nsize = 1\nturtle.shape("turtle")\nturtle.shapesize(size)\ndef bigger():\n    global size\n    size = size + 1\n    turtle.____(size)\nturtle.onkey(bigger, "space")\nturtle.listen()\nturtle.done()',
      answers: ['shapesize'], hint: '九个字母，应用大小' },
    { ask: '让函数能改外面的盒子',
      code: 'import turtle\nsize = 1\ndef bigger():\n    ____ size\n    size = size + 1\n    turtle.shapesize(size)\nturtle.onkey(bigger, "space")\nturtle.listen()\nturtle.done()',
      answers: ['global'], hint: '六个字母' },
    { ask: '每按一次加一',
      code: 'import turtle\nsize = 1\ndef bigger():\n    global size\n    size = size + ____\n    turtle.shapesize(size)\nturtle.onkey(bigger, "space")\nturtle.listen()\nturtle.done()',
      answers: ['1'], hint: '加多少' },
    { ask: '把海龟换成小乌龟',
      code: 'import turtle\nsize = 1\nturtle.____("turtle")\nturtle.shapesize(size)\ndef bigger():\n    global size\n    size = size + 1\n    turtle.shapesize(size)\nturtle.onkey(bigger, "space")\nturtle.listen()\nturtle.done()',
      answers: ['shape'], hint: '五个字母' },
    { ask: '按空格',
      code: 'import turtle\nsize = 1\ndef bigger():\n    global size\n    size = size + 1\nturtle.onkey(bigger, "____")\nturtle.listen()\nturtle.done()',
      answers: ['space'], hint: '空格的英文' },
    { ask: '每按一次加 2',
      code: 'import turtle\nsize = 1\ndef bigger():\n    global size\n    size = size + ____\n    turtle.shapesize(size)\nturtle.onkey(bigger, "space")\nturtle.listen()\nturtle.done()',
      answers: ['2'], hint: '加多少' },
    { ask: '初始大小是 2',
      code: 'import turtle\nsize = ____\nturtle.shapesize(size)\ndef bigger():\n    global size\n    size = size + 1\n    turtle.shapesize(size)\nturtle.onkey(bigger, "space")\nturtle.listen()\nturtle.done()',
      answers: ['2'], hint: '一开始多大' },
    { ask: '屏幕出现 现在大小 几',
      code: 'import turtle\nsize = 1\ndef bigger():\n    global size\n    size = size + 1\n    print("现在大小", ____)\nturtle.onkey(bigger, "space")\nturtle.listen()\nturtle.done()',
      answers: ['size'], hint: '显示哪个盒子' },
    { ask: '变大同时换成红色',
      code: 'import turtle\nsize = 1\ndef bigger():\n    global size\n    size = size + 1\n    turtle.color("____")\n    turtle.shapesize(size)\nturtle.onkey(bigger, "space")\nturtle.listen()\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '每次点一个大小 10 的点',
      code: 'import turtle\nsize = 1\ndef bigger():\n    global size\n    size = size + 1\n    turtle.shapesize(size)\n    turtle.dot(____)\nturtle.onkey(bigger, "space")\nturtle.listen()\nturtle.done()',
      answers: ['10'], hint: '题目里写的 10' }
  ],

  program: {
    title: '按空格，海龟一次比一次大',
    note: '执行后点「空格」按钮 —— 中间那个绿圆点一次比一次大，下面还会显示“现在大小 2、3、4…”。\n网页里不画海龟造型，所以用这个圆点代表它的大小（真正的 Python 里是海龟本体变大）。',
    code: 'import turtle\nsize = 1\nturtle.shape("turtle")\nturtle.shapesize(size)\ndef bigger():\n    global size\n    size = size + 1\n    turtle.shapesize(size)\n    print("现在大小", size)\nturtle.onkey(bigger, "space")\nturtle.listen()\nturtle.done()'
  }
};
