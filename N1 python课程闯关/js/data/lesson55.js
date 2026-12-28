/* 第 55 课 · 把一段画装进盒子（定义函数） —— 小太阳熊 */
window.LESSON_55 = {
  id: 'L55',
  no: '第 55 课',
  title: '把一段画装进盒子',
  desc: 'def 定义 / 调用',
  animal: 'sunbear',

  teach: {
    pages: [
      {
        t: '一段画要重复用，怎么办',
        p: [
          '画一个正方形的四行代码，你已经会了。',
          '可要是想画三个正方形呢？<b>抄三遍？</b>又长又容易抄错。',
          '更好的办法：<b>把这段画装进一个名字</b>，以后喊名字就行。'
        ],
        demo: `<svg viewBox="0 0 320 114">
      <rect x="20" y="18" width="120" height="66" rx="9" fill="#24302a"/>
      <text x="34" y="40" font-size="10.5" font-family="Consolas,monospace" fill="#8fd6ff">def box():</text>
      <text x="44" y="58" font-size="10.5" font-family="Consolas,monospace" fill="#ffe066">····画四条边</text>
      <text x="34" y="76" font-size="10" font-weight="700" fill="#7fa07f">造好了，但还没画</text>
      <text x="152" y="52" font-size="15" font-weight="900" fill="#c03a34">→</text>
      <rect x="182" y="18" width="118" height="66" rx="9" fill="#eef6e9" stroke="#a9d68f" stroke-width="2.5"/>
      <text x="196" y="40" font-size="10.5" font-family="Consolas,monospace" fill="#3f8a2f">box()</text>
      <text x="196" y="62" font-size="10" font-weight="700" fill="#3f8a2f">喊一声，才真的画</text>
    </svg>`,
        note: 'def 是「造」，box() 是「喊」'
      },
      {
        t: '写法：def 名字():',
        p: [
          '<code>def box():</code> —— <b>def</b> 是 define（定义）的缩写。',
          '下面<b>缩进</b>写要做的事，和 if、for 的缩进规则一样。',
          '<code>box</code> 这个名字随便起，看得懂就行（叫 square、huafang 都可以）。',
          '<b>注意：def 那一行末位有冒号。</b>'
        ],
        tip: 'def 后面跟名字，名字后面跟括号，括号后面跟冒号。'
      },
      {
        t: '最要紧：不喊不执行',
        p: [
          '写完 <code>def box():</code> 这一整段，程序<b>什么都不会画</b>。',
          '因为 def 只是「<b>造好了一个工具</b>」，还没用它。',
          '必须再写一句 <code>box()</code> —— <b>这才是「喊」它干活</b>。',
          '<b>造了不用，等于没造。</b>'
        ],
        tip: 'def 是说明书，box() 才是真的动手。'
      },
      {
        t: '坑：喊的时候括号不能省',
        p: [
          '<code>box()</code> ✅ <b>这是「喊」，会真的执行。</b>',
          '<code>box</code> ❌ 这只是「提到这个名字」，什么都不会发生。',
          '这是初学者最常犯的错：<b>以为写了名字就算调用了。</b>',
          '<b>括号 = 真的去做；没有括号 = 只是说起它。</b>'
        ],
        tip: '调用函数，括号永远不能少。'
      },
      {
        t: '喊几次就画几个',
        p: [
          '函数的价值就在这：<b>造一次，用无数次。</b>',
          '写两次 <code>box()</code> 就画两个正方形；写十次就画十个。',
          '而且<b>要改正方形的画法，只改 def 那一处</b>，十次调用自动全变。',
          '<b>这就是函数最大的好处：一处修改，处处生效。</b>'
        ],
        tip: '重复三次以上的代码，就该包成函数。'
      },
      {
        t: '函数里可以有循环',
        p: [
          '这一课的 <code>box()</code> 里面就是一个 <code>for</code> 循环。',
          '所以结构是「<b>函数里套循环</b>」：函数负责「画一个正方形」，循环负责「四条边」。',
          '层次很清楚：<b>外层是「画几个」，内层是「怎么画一个」。</b>',
          '后面还会学到「循环里调函数」「函数里调函数」，都是一层层搭起来的。'
        ],
        tip: '函数和循环可以互相嵌套，别怕。'
      }
    ]
  },

  walk: {
    lead: '这段程序十三行：把正方形装进 box()，然后喊两次画出两个。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef box():\n    for i in range(4):\n        turtle.fd(50)\n        turtle.rt(90)\nbox()\nturtle.pu()\nturtle.fd(80)\nturtle.pd()\nbox()\nturtle.done()',
        note: '分成三块：<b>def 定义</b>（第 2~5 行）、<b>两次调用</b>（box() 各一次）、<b>中间的挪位置</b>。'
      },
      {
        t: '第 2~5 行：造一个叫 box 的工具',
        code: 'def box():\n    for i in range(4):\n        turtle.fd(50)\n        turtle.rt(90)',
        note: '整个正方形都装进去了。<b>这一段执行时什么都不会画</b> —— 它只是「造工具」。',
        tip: '注意缩进有两层：for 那行四格，fd/rt 那行八格。'
      },
      {
        t: '第 6 行：第一次喊',
        code: 'box()',
        note: '括号一出现，工具就开始干活 —— 画出第一个边长 50 的正方形。'
      },
      {
        t: '这一段：挪到旁边 ／ 第 10、11 行：第二次喊，收尾',
        code: 'turtle.pu()\nturtle.fd(80)\nturtle.pd()\nbox()\nturtle.done()',
        note: '抬笔走 80 步、落笔，准备画第二个。<b>不挪的话两个正方形会重叠。</b><br><br>再喊一次，画出第二个正方形。<b>看：同样的四行画，只写了一遍，却用了两次。</b>最后 done() 收尾。'
      }
    ]
  },

  tf: [
    { q: '<code>def</code> 是造一个口令（函数）。', a: true,
      why: '给一段画起个名字。' },
    { q: '造好之后要写 <code>box()</code> 才会执行。', a: true,
      why: '喊一声才动。' },
    { q: '只写 <code>def box():</code> 不喊，图形也会出来。', a: false,
      why: 'def 只是造，不执行。' },
    { q: '调用的时候必须写括号。', a: true,
      why: '括号才是“喊”。' },
    { q: '<code>def</code> 那一行末尾要写冒号。', a: true,
      why: '和 if、for 一样。' },
    { q: '函数体要缩进。', a: true,
      why: '缩进才归函数管。' },
    { q: '函数造好之后只能喊一次。', a: false,
      why: '想喊几次喊几次。' },
    { q: '喊 <code>box</code> 不加括号，也算调用。', a: false,
      why: '不加括号不算调用。' },
    { q: '函数里不能放循环，只能放一条指令。', a: false,
      why: '循环、判断都能放。' },
    { q: '同一个函数喊两次，画出来的东西一样大。', a: true,
      why: '这课的函数没有参数，所以一样。' }
  ],

  mc: [
    { q: '造一个函数用哪个词？',
      opts: ['<code>def</code>', '<code>func</code>'], a: 0,
      why: 'def 是 define 的缩写。' },
    { q: '造好之后怎么执行？',
      opts: ['写 <code>box()</code>', '写 <code>box</code>'], a: 0,
      why: '括号不能省。' },
    { q: '只写 def 不调用会怎么样？',
      opts: ['什么都不画', '自动画'], a: 0,
      why: '不喊不执行。' },
    { q: 'def 那一行末尾要写什么？',
      opts: ['分号', '冒号'], a: 1,
      why: '写冒号。' },
    { q: '函数体要缩进吗？',
      opts: ['不要', '要'], a: 1,
      why: '要缩进。' },
    { q: '一个函数能喊几次？',
      opts: ['只能一次', '想几次都行'], a: 1,
      why: '这就是函数的好处。' },
    { q: '函数里能放循环吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '喊 <code>box</code> 不加括号算调用吗？',
      opts: ['算', '不算'], a: 1,
      why: '不算，只是提到它。' },
    { q: '<code>def box():</code> 的意思是？',
      opts: ['定义，还没执行', '立刻执行'], a: 0,
      why: '定义不等于执行。' },
    { q: '函数的作用是什么？',
      opts: ['让程序变慢', '把一段画装进一个名字里'], a: 1,
      why: '省得重复抄。' }
  ],

  fill: [
    { ask: '定义一个叫 box 的口令',
      code: 'import turtle\n____ box():\n    turtle.fd(50)\n    turtle.rt(90)\n    turtle.fd(50)\n    turtle.rt(90)\n    turtle.fd(50)\n    turtle.rt(90)\n    turtle.fd(50)\n    turtle.rt(90)\nbox()\nturtle.done()',
      answers: ['def'], hint: '三个字母' },
    { ask: '函数定义要有冒号',
      code: 'import turtle\ndef box()____\n    turtle.fd(50)\n    turtle.rt(90)\n    turtle.fd(50)\n    turtle.rt(90)\n    turtle.fd(50)\n    turtle.rt(90)\n    turtle.fd(50)\n    turtle.rt(90)\nbox()\nturtle.done()',
      answers: [':'], hint: '一个符号：冒号' },
    { ask: '造好了要用',
      code: 'import turtle\ndef box():\n    turtle.fd(50)\n    turtle.rt(90)\n    turtle.fd(50)\n    turtle.rt(90)\n    turtle.fd(50)\n    turtle.rt(90)\n    turtle.fd(50)\n    turtle.rt(90)\n____\nturtle.done()',
      answers: ['box()'], hint: '连括号一起写' },
    { ask: '喊一声就画一个半径 30 的圆',
      code: 'import turtle\ndef box():\n    turtle.circle(____)\nbox()\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '喊一声就说“你好”',
      code: 'def hello():\n    print("你好")\n____',
      answers: ['hello()'], hint: '连括号一起写' },
    { ask: '循环里喊三声',
      code: 'import turtle\ndef box():\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\nfor i in range(3):\n    ____\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['box()'], hint: '连括号一起写' },
    { ask: '四个小圆排一排',
      code: 'import turtle\ndef ball():\n    turtle.circle(____)\nfor i in range(4):\n    ball()\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '循环四次',
      code: 'import turtle\ndef box():\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\n    turtle.fd(40)\n    turtle.rt(90)\nfor i in range(____):\n    box()\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['4'], hint: '画几个' },
    { ask: '喊一声点一个大点',
      code: 'import turtle\ndef dot_big():\n    turtle.dot(____)\ndot_big()\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '喊一声画一面旗',
      code: 'import turtle\ndef flag():\n    turtle.fd(60)\n    turtle.rt(90)\n    turtle.fd(30)\n____\nturtle.done()',
      answers: ['flag()'], hint: '连括号一起写' }
  ],

  program: {
    title: '把正方形装进 box()，喊两次',
    note: '看重点：def 那一段只是“造”，真正的画是 box() 那两句喊出来的。中间的 pu → fd(80) → pd 是为了换到旁边再画第二个。',
    code: 'import turtle\ndef box():\n    for i in range(4):\n        turtle.fd(50)\n        turtle.rt(90)\nbox()\nturtle.pu()\nturtle.fd(80)\nturtle.pd()\nbox()\nturtle.done()'
  }
};
