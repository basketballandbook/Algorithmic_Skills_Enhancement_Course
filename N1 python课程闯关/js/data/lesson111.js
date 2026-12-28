/* 游戏篇 第 51 课 · 把重复的代码装进函数 —— 全局第 111 课 */
window.LESSON_111 = {
  id: 'L111',
  g: 111,
  no: '游戏篇 第 51 课',
  title: '把重复的代码装进函数',
  desc: 'def / 调用',
  animal: 'lavowl',

  teach: {
  pages: [
      {
        t: '同一段画要反复用',
        p: [
          '按键游戏里，你可能按一下就要画一串东西。',
          '如果每次都把那串代码抄一遍，<b>程序会长得没法看</b>。',
          '办法是画图篇学过的：<b>把重复的代码装进函数。</b>'
        ],
        demo: `<svg viewBox="0 0 320 110">
      <rect x="16" y="14" width="130" height="60" rx="8" fill="#24302a"/>
      <text x="28" y="36" font-size="10" font-family="Consolas,monospace" fill="#8fd6ff">def square():</text>
      <text x="38" y="56" font-size="10" font-family="Consolas,monospace" fill="#ffe066">····画四条边</text>
      <rect x="164" y="14" width="140" height="60" rx="8" fill="#eef6e9" stroke="#a9d68f" stroke-width="2.5"/>
      <text x="176" y="36" font-size="10" font-family="Consolas,monospace" fill="#3f8a2f">def go():</text>
      <text x="186" y="56" font-size="10" font-family="Consolas,monospace" fill="#2f5d24">····square()</text>
      <text x="16" y="96" font-size="10" font-weight="700" fill="#78907c">go() 里喊 square()，函数里喊函数</text>
    </svg>`,
        note: '一个函数装一种画法，另一个函数把它们串起来'
      },
      {
        t: '第一步：把画法装进函数',
        p: [
          '<b><code>def square():</code></b> 里面画正方形（四次走转 90）',
          '<b><code>def triangle():</code></b> 里面画三角形（三次走转 120）',
          '这就是第 55 课学的 def，<b>一个字都不变</b>。',
          '<b>一个函数 = 一种图形，名字要起得看得懂。</b>'
        ],
        tip: 'square 是方、triangle 是三角 —— 英文名比 a、b 好。'
      },
      {
        t: '第二步：写一个 go() 把她们串起来',
        p: [
          '<b><code>def go():</code></b> 里面：',
          '<b><code>square()</code></b> 画方 → 挪一段 → <b><code>triangle()</code></b> 画三角',
          '<b>函数里可以喊别的函数</b> —— 这是第 58 课学过的「组合」。',
          '于是一层层搭：<b>go 管流程，square/triangle 管细节。</b>'
        ],
        tip: '这就是「搭积木」：小的拼成大的。'
      },
      {
        t: '第三步：把 go 绑到按键上',
        p: [
          '<b><code>turtle.onkey(go, "space")</code></b>',
          '然后 <code>turtle.listen()</code> 开始听键盘。',
          '<b>注意 onkey 里写的是 go（不加括号）</b> —— 登记这个口令，不是现在执行。',
          '之后每按一次空格，go 就跑一遍，方块和三角都出来了。'
        ],
        tip: '按键函数可以是「一大串动作」，全塞进 go 里。'
      },
      {
        t: '关键：定义要在使用之前',
        p: [
          '顺序必须是：<b>先 def square、def triangle，再 def go，最后 onkey。</b>',
          '如果 go 写在 square 前面，<b>go 被调用时会找不到 square</b>，会报错。',
          '因为 Python 从上往下执行，<b>走到 go 那行时，square 还没定义。</b>',
          '<b>规律：被喊的写前面，喊的写后面。</b>'
        ],
        tip: '第 58 课强调过一次，这里再验证一遍。'
      },
      {
        t: '这样写有什么好处',
        p: [
          '<b>① 短</b>：主流程只有五行，一眼看懂。',
          '<b>② 好改</b>：想让正方形变大，只改 square 里的 60，不用找十处。',
          '<b>③ 能复用</b>：想再画一个正方形？再喊一次 square() 就行。',
          '<b>这就是为什么「重复三次以上，就该包成函数」。</b>',
          '（第 55 课那句话，在游戏篇里同样管用。）'
        ],
        tip: '函数是「把复杂藏起来」的工具。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十一行：两个画法各装一个函数，go() 把它们串起来，绑到空格上。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef square():\n    for i in range(4):\n        turtle.fd(60)\n        turtle.rt(90)\ndef triangle():\n    for i in range(3):\n        turtle.fd(60)\n        turtle.rt(120)\ndef go():\n    square()\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\n    triangle()\nturtle.onkey(go, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>三个函数 + 绑定</b>。go 是「总指挥」。'
      },
      {
        t: '第 2~5 行：画正方形的工具',
        code: 'def square():\n    for i in range(4):\n        turtle.fd(60)\n        turtle.rt(90)',
        note: '四次「走 60、转 90」= 边长 60 的正方形。<b>就是第 41 课那个。</b>'
      },
      {
        t: '第 6~9 行：画三角形的工具',
        code: 'def triangle():\n    for i in range(3):\n        turtle.fd(60)\n        turtle.rt(120)',
        note: '三次「走 60、转 120」= 正三角形。<b>3 × 120 = 360。</b>'
      },
      {
        t: '这一段：总指挥 go() ／ 绑空格，开听',
        code: 'def go():\n    square()\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\n    triangle()\nturtle.onkey(go, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>喊 square() → 抬笔挪 80 → 喊 triangle()。</b>函数里喊函数，一层层搭。<br><br><b>go 不加括号</b>（登记口令）。之后每按一次空格，方块和三角都画出来。'
      }
    ]
  },

  tf: [
    { q: '函数名必须叫 <code>square</code>，自己起的名字会报错。', a: false,
      why: '函数名可以自己起，square 只是习惯叫法，看得懂就行。' },
    { q: '画正方形要循环四次。', a: true,
      why: '四条边。' },
    { q: '三角形每次转 90 度。', a: false,
      why: '三角形每次转 120 度（3 × 120 = 360）；转 90 度是正方形。' },
    { q: '三角形每次转 120 度。', a: true,
      why: '3 × 120 = 360。' },
    { q: '写 <code>square()</code> 才是调用。', a: true,
      why: '括号不能省。' },
    { q: '函数里不能喊别的函数。', a: false,
      why: '能，这就是组合。' },
    { q: '绑按键时要写函数名（不加括号）。', a: true,
      why: 'onkey(go, "space")。' },
    { q: '按空格要写 <code>listen()</code>。', a: true,
      why: '不写按了没反应。' },
    { q: '用了函数就不用再写循环。', a: false,
      why: '函数里面还是要用循环画边。' },
    { q: '把重复代码装进函数，改起来更方便。', a: true,
      why: '改一处全生效。' }
  ],

  mc: [
    { q: '画正方形用几次循环？',
      opts: ['<code>4</code>', '<code>3</code>'], a: 0,
      why: '四条边。' },
    { q: '正方形每次转多少度？',
      opts: ['<code>90</code>', '<code>120</code>'], a: 0,
      why: '直角。' },
    { q: '三角形每次转多少度？',
      opts: ['<code>90</code>', '<code>120</code>'], a: 1,
      why: '3 × 120 = 360。' },
    { q: '怎么调用函数？',
      opts: ['写 <code>square</code>', '写 <code>square()</code>'], a: 1,
      why: '括号才是喊。' },
    { q: '函数里能喊别的函数吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '绑按键时函数名要加括号吗？',
      opts: ['要', '不要'], a: 1,
      why: '不加。' },
    { q: '按空格要写 <code>listen()</code> 吗？',
      opts: ['不要', '要'], a: 1,
      why: '要。' },
    { q: '用了函数就不用循环了吗？',
      opts: ['是', '不是'], a: 1,
      why: '函数里还要循环。' },
    { q: '把重复代码装进函数有什么好处？',
      opts: ['改一处全生效', '程序变慢'], a: 0,
      why: '好维护。' },
    { q: '定义和调用谁在前？',
      opts: ['定义在前', '调用在前'], a: 0,
      why: '先定义。' }
  ],

  fill: [
    { ask: '函数名叫 square',
      code: 'import turtle\ndef ____():\n    for i in range(4):\n        turtle.fd(60)\n        turtle.rt(90)',
      answers: ['square'], hint: '六个字母' },
    { ask: '正方形四次',
      code: 'import turtle\ndef square():\n    for i in range(____):\n        turtle.fd(60)\n        turtle.rt(90)',
      answers: ['4'], hint: '几条边' },
    { ask: '每次转 90 度',
      code: 'import turtle\ndef square():\n    for i in range(4):\n        turtle.fd(60)\n        turtle.rt(____)',
      answers: ['90'], hint: '直角' },
    { ask: '每条边 60',
      code: 'import turtle\ndef square():\n    for i in range(4):\n        turtle.fd(____)\n        turtle.rt(90)',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '写出调用的那句话',
      code: 'import turtle\ndef square():\n    for i in range(4):\n        turtle.fd(60)\n        turtle.rt(90)\n____',
      answers: ['square()'], hint: '连括号一起写' },
    { ask: '绑到空格',
      code: 'import turtle\ndef go():\n    print("hi")\nturtle.onkey(go, "____")\nturtle.listen()\nturtle.done()',
      answers: ['space'], hint: '空格的英文' },
    { ask: '空格绑到 square',
      code: 'import turtle\ndef square():\n    turtle.fd(60)\nturtle.onkey(____, "space")\nturtle.listen()\nturtle.done()',
      answers: ['square'], hint: '函数叫什么' },
    { ask: '键盘管用',
      code: 'import turtle\ndef square():\n    turtle.fd(60)\nturtle.onkey(square, "space")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '三角形三次',
      code: 'import turtle\ndef triangle():\n    for i in range(____):\n        turtle.fd(60)\n        turtle.rt(120)',
      answers: ['3'], hint: '几条边' },
    { ask: '每次转 120 度',
      code: 'import turtle\ndef triangle():\n    for i in range(3):\n        turtle.fd(60)\n        turtle.rt(____)',
      answers: ['120'], hint: '3 乘多少是 360' }
  ],

  program: {
    title: '按一下空格，正方形和三角形都出来',
    note: '点执行后出现「空格」按钮 —— 每按一次，go() 就喊 square() 画个正方形，挪一段，再喊 triangle() 画个三角形。\n函数里喊函数，就是一层层搭积木。',
    code: 'import turtle\ndef square():\n    for i in range(4):\n        turtle.fd(60)\n        turtle.rt(90)\ndef triangle():\n    for i in range(3):\n        turtle.fd(60)\n        turtle.rt(120)\ndef go():\n    square()\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\n    triangle()\nturtle.onkey(go, "space")\nturtle.listen()\nturtle.done()'
  }
};
