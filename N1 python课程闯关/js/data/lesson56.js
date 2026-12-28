/* 第 56 课 · 函数也能收东西（参数） —— 珊瑚兔 */
window.LESSON_56 = {
  id: 'L56',
  no: '第 56 课',
  title: '函数也能收东西',
  desc: '参数 / 传值',
  animal: 'coralrabbit',

  teach: {
    pages: [
      {
        t: '函数能不能听指挥',
        p: [
          '上一课的 <code>box()</code> 只能画边长 50 的正方形 —— 大小是写死的。',
          '想画 40 的、70 的怎么办？<b>难道写三个函数？</b>太笨了。',
          '办法：给函数<b>加一个参数</b>，大小由调用的人来定。'
        ],
        demo: `<svg viewBox="0 0 320 116">
      <rect x="16" y="16" width="150" height="40" rx="8" fill="#24302a"/>
      <text x="28" y="42" font-size="11" font-family="Consolas,monospace" fill="#8fd6ff">def box(n):</text>
      <text x="196" y="26" font-size="10.5" font-weight="700" fill="#3f8a2f">box(40) → 小</text>
      <text x="196" y="48" font-size="10.5" font-weight="700" fill="#2f78a8">box(70) → 大</text>
      <rect x="34" y="72" width="34" height="34" fill="none" stroke="#3f8a2f" stroke-width="3"/>
      <rect x="110" y="62" width="58" height="54" fill="none" stroke="#2f78a8" stroke-width="3"/>
      <text x="196" y="90" font-size="10" font-weight="700" fill="#78907c">n 换一个值，大小就变</text>
    </svg>`,
        note: '同一个函数，给不同的值画不同大小'
      },
      {
        t: '写法：def 名字(参数):',
        p: [
          '<code>def box(n):</code> —— 括号里多了一个 <code>n</code>。',
          '这个 n 叫<b>参数</b>，意思是「<b>喊我的时候，记得给我一个数</b>」。',
          '函数里凡是要用这个数的地方，就写 <code>n</code>：<code>turtle.fd(n)</code>。'
        ],
        tip: '参数就是「函数内部的一个空位，等调用时填」。'
      },
      {
        t: '调用时把值放进去',
        p: [
          '<code>box(40)</code> → n 就是 40，画边长 40 的正方形',
          '<code>box(70)</code> → n 就是 70，画边长 70 的正方形',
          '<b>同一个函数，大小随你给。</b>',
          '这就是参数最大的价值 —— <b>一次编写，多种用法</b>。'
        ],
        tip: '给不同的值，就是不同的结果，代码一行不用改。'
      },
      {
        t: '两条规则',
        p: [
          '<b>① 有几个参数就传几个值</b>：<code>def box(n)</code> 只能 <code>box(40)</code>，不能 <code>box()</code> 或 <code>box(40, 70)</code>。',
          '<b>② 顺序要对</b>：如果有两个参数 <code>def rect(w, h)</code>，那 <code>rect(100, 50)</code> 是宽 100 高 50，反过来就错了。',
          '<b>参数名不用和外面一样</b>，对上位置就行。'
        ],
        tip: '参数像座位：几个座位坐几个人，按顺序坐。'
      },
      {
        t: '坑：函数里的 n 和外面的 n 没关系',
        p: [
          '函数里的 <code>n</code> 只在函数<b>内部</b>有效，是调用时临时生成的。',
          '外面如果有另一个 <code>n</code>，<b>两者互不干扰</b>。',
          '所以参数名可以随便起（叫 size、a、x 都行），<b>只要函数里前后一致</b>。',
          '<b>这叫「局部变量」—— 下一课会细讲。'
        ],
        tip: '函数里的名字是「局部」的，出了函数就没了。'
      },
      {
        t: '函数 + 参数 = 真正的积木',
        p: [
          '有了参数，函数就变成<b>可调节的积木</b>：',
          '<code>box(40)</code> 小的　<code>box(70)</code> 大的　<code>box(120)</code> 更大的',
          '后面几课你会看到「函数把结果交出来」「函数里放循环」，都是在这个基础上加东西。',
          '<b>参数是函数的第一个超能力。</b>'
        ],
        tip: '参数让「同一件事」能适应「不同的情况」。'
      }
    ]
  },

  walk: {
    lead: '这段程序十四行：函数只写了一遍，喊了两次、给了两个不同的值。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef box(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(90)\nbox(40)\nturtle.pu()\nturtle.fd(80)\nturtle.pd()\nbox(70)\nturtle.done()',
        note: '和上一课几乎一样，<b>只是 def 多了个 n，fd 里写成了 n</b>。'
      },
      {
        t: '第 2~5 行：定义时留一个空位',
        code: 'def box(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(90)',
        note: '括号里的 <code>n</code> 是个<b>空位</b>，等调用时填。<code>fd(n)</code> 就是用这个空位里的数。',
        tip: '把 n 改成 size 也行，只要函数里前后都写 size。'
      },
      {
        t: '第 6 行：第一次喊，给 40',
        code: 'box(40)',
        note: 'n 被填成 40，所以这个正方形边长 40。<b>括号里的 40 就是「填进空位的值」。</b>'
      },
      {
        t: '这一段：挪开一段 ／ 第 10、11 行：第二次喊，给 70',
        code: 'turtle.pu()\nturtle.fd(80)\nturtle.pd()\nbox(70)',
        note: '抬笔走 80、落笔。<b>80 比 40 大</b>，所以两个正方形不会重叠。<br><br>这次 n 填成 70，画出大一号的正方形。<b>一模一样的那四行代码，只因为传的值不同，就画出了不同大小。</b>'
      }
    ]
  },

  tf: [
    { q: '参数就是“喊的时候顺便给的数”。', a: true,
      why: '把外面的数带进函数。' },
    { q: '<code>def box(n):</code> 里的 n 是参数。', a: true,
      why: '括号里的就是参数。' },
    { q: '有几个参数就要传几个值。', a: true,
      why: '少了不行。' },
    { q: '参数的名字必须和传进去的值一模一样。', a: false,
      why: '名字随你起，对上位置就行。' },
    { q: '传值的时候顺序要对。', a: true,
      why: '第一个值给第一个参数。' },
    { q: '<code>box(40)</code> 和 <code>box(70)</code> 画出来大小不同。', a: true,
      why: '传的值不同。' },
    { q: '函数里用到参数的地方，直接写参数名。', a: true,
      why: 'turtle.fd(n) 就是这样。' },
    { q: '函数没参数就什么都画不了。', a: false,
      why: '没参数也能画，只是不能变。' },
    { q: '参数只能在 def 那一行用，函数里面不能用。', a: false,
      why: '函数里正是靠参数干活。' },
    { q: '一个函数最多只能有一个参数。', a: false,
      why: '想几个都行。' }
  ],

  mc: [
    { q: '参数是什么？',
      opts: ['喊的时候顺便给的数', '函数的名字'], a: 0,
      why: '把外面的数带进来。' },
    { q: '<code>def box(n):</code> 里的 n 是什么？',
      opts: ['参数', '函数名'], a: 0,
      why: '括号里的就是参数。' },
    { q: '有几个参数要传几个值？',
      opts: ['一个就够', '有几个传几个'], a: 1,
      why: '一个对上一个。' },
    { q: '参数名必须和传的值一样吗？',
      opts: ['必须', '不用'], a: 1,
      why: '对上位置就行。' },
    { q: '传值的顺序要对吗？',
      opts: ['要', '不要'], a: 0,
      why: '顺序错了结果就错。' },
    { q: '<code>box(40)</code> 和 <code>box(70)</code> 画出来一样大吗？',
      opts: ['一样', '不一样'], a: 1,
      why: '传的值不同。' },
    { q: '函数里用参数，写什么？',
      opts: ['直接写参数名', '写数字'], a: 0,
      why: '写参数名才会变。' },
    { q: '函数能没有参数吗？',
      opts: ['不能', '能'], a: 1,
      why: '能，上一课就是。' },
    { q: '一个函数最多只能有一个参数吗？',
      opts: ['是', '不是'], a: 1,
      why: '想几个都行。' },
    { q: '参数在函数里的作用是什么？',
      opts: ['把外面的数带进来', '让函数变慢'], a: 0,
      why: '让函数能听指挥。' }
  ],

  fill: [
    { ask: '函数里用 n 表示大小',
      code: 'import turtle\ndef box(____):\n    turtle.fd(n)\n    turtle.rt(90)\n    turtle.fd(n)\n    turtle.rt(90)\n    turtle.fd(n)\n    turtle.rt(90)\n    turtle.fd(n)\n    turtle.rt(90)\nbox(50)\nturtle.done()',
      answers: ['n'], hint: '函数里用的那个字母' },
    { ask: '画半径 30 的圆',
      code: 'import turtle\ndef ball(r):\n    turtle.circle(r)\nball(____)\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '传 80 进去',
      code: 'import turtle\ndef box(n):\n    turtle.fd(n)\n    turtle.rt(90)\n    turtle.fd(n)\n    turtle.rt(90)\n    turtle.fd(n)\n    turtle.rt(90)\n    turtle.fd(n)\n    turtle.rt(90)\n____(80)\nturtle.done()',
      answers: ['box'], hint: '函数叫什么' },
    { ask: '宽 80，高 40',
      code: 'import turtle\ndef rect(a, b):\n    turtle.fd(a)\n    turtle.rt(90)\n    turtle.fd(b)\n    turtle.rt(90)\n    turtle.fd(a)\n    turtle.rt(90)\n    turtle.fd(b)\n    turtle.rt(90)\nrect(80, ____)\nturtle.done()',
      answers: ['40'], hint: '高是多少' },
    { ask: '两段一样长',
      code: 'import turtle\ndef two(n):\n    turtle.fd(n)\n    turtle.rt(90)\n    turtle.fd(____)\ntwo(60)\nturtle.done()',
      answers: ['n'], hint: '第二段用参数' },
    { ask: '先画 40 的，再画 80 的',
      code: 'import turtle\ndef box(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(90)\nbox(40)\nturtle.pu()\nturtle.fd(80)\nturtle.pd()\nbox(____)\nturtle.done()',
      answers: ['80'], hint: '第二个方块多大' },
    { ask: '画 20 40 60 三个方块',
      code: 'import turtle\ndef box(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(90)\nfor i in range(1, 4):\n    box(i * ____)\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\nturtle.done()',
      answers: ['20'], hint: 'i 乘多少能得 20、40、60' },
    { ask: '画半径跟着参数走',
      code: 'import turtle\ndef ball(r):\n    turtle.circle(____)\nfor i in range(3):\n    ball(20 + i * 10)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['r'], hint: '参数叫什么' },
    { ask: '传 60 和 30',
      code: 'import turtle\ndef two(a, b):\n    turtle.fd(a)\n    turtle.rt(90)\n    turtle.fd(b)\n____(60, 30)\nturtle.done()',
      answers: ['two'], hint: '函数叫什么' },
    { ask: '参数控制点多大',
      code: 'import turtle\ndef dot_at(s):\n    turtle.dot(____)\ndot_at(25)\nturtle.done()',
      answers: ['s'], hint: '参数叫什么' }
  ],

  program: {
    title: '同一个 box()，一次 40、一次 70',
    note: '看重点：函数只写了一遍，但喊了两次、给了两个不同的值，所以画出两个大小不同的正方形。这就是参数的好处 —— 同样一段画，大小随你给。',
    code: 'import turtle\ndef box(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(90)\nbox(40)\nturtle.pu()\nturtle.fd(80)\nturtle.pd()\nbox(70)\nturtle.done()'
  }
};
