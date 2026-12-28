/* 游戏篇 第 27 课 · 随机数是什么 —— 全局第 87 课 */
window.LESSON_87 = {
  id: 'L87',
  g: 87,
  no: '游戏篇 第 27 课',
  title: '随机数是什么',
  desc: 'random.randint',
  animal: 'redpanda',

  teach: {
    pages: [
      {
        t: '游戏要有「说不准」的东西',
        p: [
          '到现在所有程序都是<b>你写什么，它就做什么</b> —— 每次都一样。',
          '可游戏要是每次都一样，玩两遍就腻了。',
          '所以需要一样东西：<b>让程序自己「说不准」。</b>这就是随机数。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <rect x="26" y="16" width="152" height="38" rx="8" fill="#fff6cf" stroke="#e8a600" stroke-width="2.5"/>
      <text x="38" y="41" font-size="11" font-family="Consolas,monospace" fill="#b37f00">randint(1, 10)</text>
      <path d="M186 35 H226" stroke="#a8b8a6" stroke-width="3" marker-end="url(#a87)"/>
      <defs><marker id="a87" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
        <path d="M0 0 L8 4 L0 8 Z" fill="#a8b8a6"/></marker></defs>
      <text x="238" y="41" font-size="13" font-weight="900" fill="#3f8a2f">7</text>
      <text x="26" y="82" font-size="10.5" font-weight="700" fill="#78907c">这一次是 7，下一次可能是 1、3、10……</text>
    </svg>`,
        note: '同一个程序，每次抽到的数可能不同'
      },
      {
        t: '两步：先 import，再 randint',
        p: [
          '<b>① <code>import random</code></b> —— 打开随机工具箱。',
          '<b>② <code>random.randint(a, b)</code></b> —— 从 a 到 b 里取一个整数。',
          '<code>import random</code> 和 <code>import turtle</code> 一样，<b>写在最前面，各占一行</b>。',
          '不 import 就用不了 randint —— 和第 1 课那个道理一样。'
        ],
        tip: 'random 后面有一个点，别忘了。'
      },
      {
        t: '重点：两头都包含',
        p: [
          '<b><code>randint(1, 10)</code> 能取到 1，也能取到 10</b> —— 一共 10 种可能。',
          '这和 <code>range</code> 正好相反：',
          '<b><code>range(1, 10)</code> 只到 9</b>（含头不含尾）',
          '所以「取 1 到 10 的随机数」写 <code>randint(1, 10)</code>，<b>不是</b> <code>randint(1, 9)</code>。'
        ],
        tip: 'randint 两头都算，range 不含尾 —— 这一对最容易混。'
      },
      {
        t: '每次运行结果都可能不同',
        p: [
          '同一个程序，<b>跑两遍抽到的数可能不一样</b>。',
          '这就叫「随机」—— 我们没法提前知道结果。',
          '所以画面上出来的东西也每次不同：这次的圆是 5 个，下次可能是 3 个。',
          '<b>这就是「游戏有变化」的来源。</b>'
        ],
        tip: '多按几次「再执行一次」，看看变化。'
      },
      {
        t: '抽到的数能干什么',
        p: [
          '<b>打印出来</b>：<code>print(n)</code>',
          '<b>当循环次数</b>：<code>for i in range(n)</code> —— 抽几个就画几个',
          '<b>当长度/半径</b>：<code>fd(n)</code>、<code>circle(n)</code>',
          '<b>拿去加、比大小</b>：<code>a + b</code>、<code>if a &gt; b</code>',
          '<b>它就是个数，能放哪就放哪。</b>'
        ],
        tip: '随机数不是特殊东西，就是「一个不知道是几的数」。'
      },
      {
        t: '为什么随机要在「画图之前」',
        p: [
          '程序是从上往下跑的。',
          '所以<b>先抽数、再用这个数</b> —— 顺序不能反。',
          '如果你先写了 <code>for i in range(n)</code>，再写 <code>n = random.randint(...)</code>，<b>那时 n 还不存在</b>，会报错。',
          '<b>「先用后定义」是新手最常见的错。</b>'
        ],
        tip: '顺序：先准备数字，再使用它。'
      }
    ]
  },

  walk: {
    lead: '这段程序九行：抽一个 3~8 的数，用它决定画几个圆。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nn = random.randint(3, 8)\nprint("抽到了", n)\nfor i in range(n):\n    turtle.circle(15)\n    turtle.pu()\n    turtle.fd(45)\n    turtle.pd()\nturtle.done()',
        note: '<b>抽一个数 → 用它当循环次数 → 画</b>，这就是随机数最典型的用法。'
      },
      {
        t: '第 3、4 行：抽一个数',
        code: 'n = random.randint(3, 8)\nprint("抽到了", n)',
        note: '<b>抽 3~8（两头都包含）</b>，装进 n，然后印出来让你看见抽到了几。',
        tip: 'print 这一句很重要 —— 不然你不知道抽到了几，也就不知道程序对不对。'
      },
      {
        t: '第 5 行：用随机数当循环次数',
        code: 'for i in range(n):',
        note: '<b><code>range(n)</code> 里的 n 就是刚抽到的数。</b>抽到 5 就循环五次，抽到 8 就八次 —— <b>这正是「每次画的不一样」的原因。</b>'
      },
      {
        t: '第 6~9 行：画圆的四行',
        code: '    turtle.circle(15)\n    turtle.pu()\n    turtle.fd(45)\n    turtle.pd()',
        note: '画一个半径 15 的圆、抬笔挪 45、落笔。这是第 44 课学的「画一排圆」的套路，只是次数变成了随机的。'
      }
    ]
  },

  tf: [
    { q: '<code>import random</code> 是打开随机工具箱。', a: true,
      why: '不打开就用不了。' },
    { q: '<code>random.randint(a, b)</code> 从 a 到 b 取整数，两头都包含。', a: true,
      why: '像掷骰子。' },
    { q: '<code>randint(1, 10)</code> 取不到 10。', a: false,
      why: '两头都包含，能取到 10。' },
    { q: '每次运行，抽到的数可能不同。', a: true,
      why: '这就是随机。' },
    { q: '<code>randint(1, 10)</code> 能取到 5.5。', a: false,
      why: '只给整数。' },
    { q: '两个随机数可以相加。', a: true,
      why: 'random.randint(1,6) + random.randint(1,6)。' },
    { q: '随机数可以当循环的次数。', a: true,
      why: 'for i in range(n) 就行。' },
    { q: '<code>randint</code> 的结果每次运行都一样。', a: false,
      why: '每次可能不同。' },
    { q: '<code>randint(10, 20)</code> 的含义是取 10 到 20 之间的整数。', a: true,
      why: '从小数到大数。' },
    { q: '随机数不能用来画图。', a: false,
      why: '能，随机长度、随机位置都行。' }
  ],

  mc: [
    { q: '打开随机工具箱写什么？',
      opts: ['<code>import random</code>', '<code>import turtle</code>'], a: 0,
      why: 'random 是随机。' },
    { q: '<code>randint(1, 10)</code> 包含 10 吗？',
      opts: ['包含', '不包含'], a: 0,
      why: '两头都包含。' },
    { q: '结果可能是 5.5 吗？',
      opts: ['会', '不会'], a: 1,
      why: '只给整数。' },
    { q: '每次运行结果一样吗？',
      opts: ['一样', '可能不同'], a: 1,
      why: '随机的。' },
    { q: '<code>randint(10, 20)</code> 是从几到几？',
      opts: ['10 到 20', '0 到 20'], a: 0,
      why: '从 10 开始。' },
    { q: '随机数能当循环次数吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '两个随机数能相加吗？',
      opts: ['能', '不能'], a: 0,
      why: '能。' },
    { q: '随机数能用来画图吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '<code>randint</code> 大概是什么意思？',
      opts: ['取一个随机整数', '取最大值'], a: 0,
      why: 'random integer。' },
    { q: '<code>print(random.randint(1, 10))</code> 会怎么样？',
      opts: ['直接打印一个随机数', '报错'], a: 0,
      why: '可以在括号里直接调用。' }
  ],

  fill: [
    { ask: '用 randint 抽',
      code: 'import random\nn = random.____(1, 10)\nprint(n)',
      answers: ['randint'], hint: '七个字母' },
    { ask: '导入随机工具箱',
      code: '____ random\nn = random.randint(1, 10)\nprint(n)',
      answers: ['import'], hint: '六个字母' },
    { ask: '1 到 10',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['10'], hint: '到几为止' },
    { ask: '1 到 100',
      code: 'import random\nn = random.randint(____, 100)\nprint(n)',
      answers: ['1'], hint: '从几开始' },
    { ask: '把抽到的数印出来',
      code: 'import random\nn = random.randint(1, 10)\nprint(____)',
      answers: ['n'], hint: '写盒子名' },
    { ask: '抽两个数并一起打印',
      code: 'import random\na = random.randint(1, 10)\nb = random.randint(1, 10)\nprint(a, ____)',
      answers: ['b'], hint: '第二个在哪个盒子' },
    { ask: '在 print 里直接抽',
      code: 'import random\nprint(random.____(1, 10))',
      answers: ['randint'], hint: '七个字母' },
    { ask: '抽 10 到 20 之间的数',
      code: 'import random\nn = random.randint(10, ____)\nprint(n)',
      answers: ['20'], hint: '到几为止' },
    { ask: '循环抽五次',
      code: 'import random\nfor i in range(____):\n    print(random.randint(1, 10))',
      answers: ['5'], hint: '抽几次' },
    { ask: '两个随机数相加',
      code: 'import random\na = random.randint(1, 6)\nb = random.randint(1, 6)\nprint(a ____ b)',
      answers: ['+'], hint: '一个符号：加号' }
  ],

  program: {
    title: '抽一个数，决定画几个圆',
    note: '点执行会抽一个 3 到 8 之间的数，然后画那么多个圆 —— 所以每次点「再跑一次」，圆的个数都可能不同。这就是随机数在游戏里的基本用法：它来决定“做什么、做多少”。',
    code: 'import random\nimport turtle\nn = random.randint(3, 8)\nprint("抽到了", n)\nfor i in range(n):\n    turtle.circle(15)\n    turtle.pu()\n    turtle.fd(45)\n    turtle.pd()\nturtle.done()'
  }
};
