/* 游戏篇 第 52 课 · 函数带参数 —— 全局第 112 课 */
window.LESSON_112 = {
  id: 'L112',
  g: 112,
  no: '游戏篇 第 52 课',
  title: '函数带参数',
  desc: 'size / 大小随你给',
  animal: 'coralfox',

  teach: {
    pages: [
      {
        t: '正方形永远是 60，能改吗',
        p: [
          '上一课的 <code>square()</code> 里写死了 <code>fd(60)</code>。',
          '想画一个 40 的小方块、再画一个 80 的大方块，怎么办？',
          '<b>难道写两个函数？</b>太笨了。给函数<b>加一个参数</b>就行。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="40" y="46" width="32" height="32" fill="none" stroke="#3f8a2f" stroke-width="3"/>
      <text x="36" y="94" font-size="10" font-weight="700" fill="#78907c">square(40)</text>
      <rect x="130" y="30" width="64" height="64" fill="none" stroke="#2f78a8" stroke-width="3"/>
      <text x="140" y="108" font-size="10" font-weight="700" fill="#78907c">square(80)</text>
      <rect x="240" y="14" width="48" height="48" rx="8" fill="#fff6cf" stroke="#e8a600" stroke-width="2"/>
      <text x="248" y="36" font-size="9.5" font-weight="800" fill="#b37f00">一个函数</text>
      <text x="248" y="52" font-size="9.5" font-weight="800" fill="#b37f00">大小随你给</text>
    </svg>`,
        note: '同一个函数，给不同的值画不同大小'
      },
      {
        t: '写法：def square(size):',
        p: [
          '<b><code>def square(size):</code></b> —— 括号里多了一个 <code>size</code>。',
          '它就是<b>参数</b>：函数内部的一个空位，等调用时填。',
          '然后函数里<b>所有原来写 60 的地方，都换成 <code>size</code></b>：',
          '<code>turtle.fd(size)</code>'
        ],
        tip: '参数名自己起，叫 size、n、边长都行，看得懂就好。'
      },
      {
        t: '调用时把值放进去',
        p: [
          '<b><code>square(40)</code></b> → size 就是 40，画 40 的方块',
          '<b><code>square(80)</code></b> → size 就是 80，画 80 的方块',
          '<b>同一个函数，大小随你给。</b>',
          '这就是参数最大的价值：<b>一次编写，多种用法。</b>'
        ],
        tip: '给不同的值，就是不同的结果，代码一行不用改。'
      },
      {
        t: '两个参数也行',
        p: [
          '想画长方形，就要两个尺寸：<b><code>def rect(w, h)</code></b>',
          '里面：走 w、转 90、走 h、转 90…… 重复两次。',
          '调用：<b><code>rect(100, 50)</code></b> → 宽 100、高 50。',
          '<b>有几个参数，调用时就传几个值，顺序要对。</b>'
        ],
        tip: '参数按位置对应：第一个值给 w，第二个给 h。'
      },
      {
        t: '坑：参数个数必须对上',
        p: [
          '<code>def square(size)</code> 只能接收一个值：',
          '<b><code>square(40)</code></b> ✅',
          '<b><code>square()</code></b> ❌ 少了一个',
          '<b><code>square(40, 80)</code></b> ❌ 多了一个',
          '报的错都是「参数个数不对」（<code>TypeError</code>）。<b>看到 TypeError 先数一下括号里的值。</b>'
        ],
        tip: '参数像座位：几个座位坐几个人，多了少了都不行。'
      },
      {
        t: '为什么游戏里特别需要参数',
        p: [
          '游戏里同一个东西往往有好几种大小：',
          '<b>障碍物有大有小</b>　<b>子弹有长有短</b>　<b>砖块按等级不同</b>',
          '如果每个尺寸写一个函数，会有十几个几乎一样的函数。',
          '<b>有参数就只要一个：<code>square(40)</code>、<code>square(80)</code>、<code>square(120)</code>。</b>',
          '这就是「参数化」—— 让一份代码适应多种情况。'
        ],
        tip: '凡是「同一个东西不同尺寸」，都该用参数。'
      }
    ]
  },

  walk: {
    lead: '这段程序十六行：正方形函数多了一个 size 参数，go() 里画一小一大。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef square(size):\n    for i in range(4):\n        turtle.fd(size)\n        turtle.rt(90)\ndef go():\n    square(40)\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\n    square(80)\nturtle.onkey(go, "space")\nturtle.listen()\nturtle.done()',
        note: '和上一课比，<b>square 多了参数、fd 里换成了 size</b>，其他一样。'
      },
      {
        t: '第 2~5 行：带参数的正方形',
        code: 'def square(size):\n    for i in range(4):\n        turtle.fd(size)\n        turtle.rt(90)',
        note: '括号里的 <code>size</code> 是空位，<code>fd(size)</code> 用这个空位里的数。<b>不再写死 60。</b>'
      },
      {
        t: '第 6~12 行：画一小一大',
        code: 'def go():\n    square(40)\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\n    square(80)',
        note: '<b><code>square(40)</code> 画小的 → 抬笔挪 80 → <code>square(80)</code> 画大的。</b>同一个函数，两个值。'
      },
      {
        t: '最后三行：绑空格，开听',
        code: 'turtle.onkey(go, "space")\nturtle.listen()\nturtle.done()',
        note: '按一次空格，go 就跑一遍：小方块 + 大方块。'
      }
    ]
  },

  tf: [
    { q: '参数只能在函数里面定义，调用的时候不能给值。', a: false,
      why: '参数正是调用时“顺便给的数”，不给值就画不出对应的大小。' },
    { q: '<code>def square(size):</code> 接收一个尺寸。', a: true,
      why: 'size 就是参数。' },
    { q: '函数里要写字的地方换成 <code>size</code>。', a: true,
      why: '用参数画。' },
    { q: '调用 <code>square(40)</code> 画 40 的正方形。', a: true,
      why: '传 40 进去。' },
    { q: '同一个函数只能画一个大小。', a: false,
      why: '给不同的值就画不同大小。' },
    { q: '有几个参数就要传几个值。', a: true,
      why: '一个对上一个。' },
    { q: '参数名必须叫 size。', a: false,
      why: '随便起，对上位置就行。' },
    { q: '<code>rect(w, h)</code> 要先传宽再传高（按定义顺序）。', a: true,
      why: '顺序要对。' },
    { q: '绑按键可以绑带参数的函数。', a: false,
      why: '按键函数不能带参数，要在里面调用带参数的函数。' },
    { q: '参数让函数更灵活。', a: true,
      why: '一个函数多种用法。' }
  ],

  mc: [
    { q: '<code>def square(size):</code> 里的 size 是什么？',
      opts: ['参数', '函数名'], a: 0,
      why: '括号里的就是参数。' },
    { q: '函数里画线用哪个？',
      opts: ['写死数字', '用参数 <code>size</code>'], a: 1,
      why: '用参数才灵活。' },
    { q: '画 40 的正方形怎么调用？',
      opts: ['<code>square(40)</code>', '<code>square()</code>'], a: 0,
      why: '把 40 传进去。' },
    { q: '画 120 的正方形怎么调用？',
      opts: ['<code>square(40)</code>', '<code>square(120)</code>'], a: 1,
      why: '传 120。' },
    { q: '同一个函数能画不同大小吗？',
      opts: ['能', '不能'], a: 0,
      why: '参数不同就行。' },
    { q: '参数名必须叫 size 吗？',
      opts: ['必须', '随便起'], a: 1,
      why: '对上位置就行。' },
    { q: '有几个参数要传几个值？',
      opts: ['一个就够', '有几个传几个'], a: 1,
      why: '一个对一个。' },
    { q: '<code>rect(w, h)</code> 调用时顺序重要吗？',
      opts: ['重要', '不重要'], a: 0,
      why: '顺序错了结果就错。' },
    { q: '按键函数能带参数吗？',
      opts: ['不能', '能'], a: 0,
      why: '按键函数不带参数。' },
    { q: '参数的作用是什么？',
      opts: ['让函数更灵活', '让函数变慢'], a: 0,
      why: '一个函数多种用法。' }
  ],

  fill: [
    { ask: '函数接收一个尺寸',
      code: 'import turtle\ndef square(____):\n    turtle.fd(size)\n    turtle.rt(90)',
      answers: ['size'], hint: '里面用到的那个词' },
    { ask: '走 size 步',
      code: 'import turtle\ndef square(size):\n    turtle.fd(____)\n    turtle.rt(90)',
      answers: ['size'], hint: '写参数名' },
    { ask: '画 40 的正方形',
      code: 'import turtle\ndef square(size):\n    turtle.fd(size)\nsquare(____)',
      answers: ['40'], hint: '题目里写的 40' },
    { ask: '画 120 的正方形',
      code: 'import turtle\ndef square(size):\n    turtle.fd(size)\nsquare(____)',
      answers: ['120'], hint: '题目里写的 120' },
    { ask: '先画 40 再画 80（第二个）',
      code: 'import turtle\ndef square(size):\n    turtle.fd(size)\nsquare(40)\nsquare(____)',
      answers: ['80'], hint: '第二个多大' },
    { ask: '接收宽和高',
      code: 'import turtle\ndef rect(w, ____):\n    turtle.fd(w)\n    turtle.rt(90)\n    turtle.fd(h)',
      answers: ['h'], hint: '高的字母' },
    { ask: '长边用 w',
      code: 'import turtle\ndef rect(w, h):\n    turtle.fd(____)\n    turtle.rt(90)\n    turtle.fd(h)',
      answers: ['w'], hint: '长边的字母' },
    { ask: '短边用 h',
      code: 'import turtle\ndef rect(w, h):\n    turtle.fd(w)\n    turtle.rt(90)\n    turtle.fd(____)',
      answers: ['h'], hint: '短边的字母' },
    { ask: '宽 100 高 50',
      code: 'import turtle\ndef rect(w, h):\n    turtle.fd(w)\n    turtle.rt(90)\n    turtle.fd(h)\nrect(____, 50)',
      answers: ['100'], hint: '宽是多少' },
    { ask: '宽 80 高 40',
      code: 'import turtle\ndef rect(w, h):\n    turtle.fd(w)\n    turtle.rt(90)\n    turtle.fd(h)\nrect(80, ____)',
      answers: ['40'], hint: '高是多少' }
  ],

  program: {
    title: '同一个函数，一次画小的、一次画大的',
    note: '执行后点「空格」按钮 —— 先画出 40 的小正方形，挪一段，再画出 80 的大正方形。\n函数只写了一遍，大小靠参数给。',
    code: 'import turtle\ndef square(size):\n    for i in range(4):\n        turtle.fd(size)\n        turtle.rt(90)\ndef go():\n    square(40)\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\n    square(80)\nturtle.onkey(go, "space")\nturtle.listen()\nturtle.done()'
  }
};
