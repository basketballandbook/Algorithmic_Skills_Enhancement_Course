/* 第 48 课 · 画几条你说了算 —— 珊瑚海豹 */
window.LESSON_48 = {
  id: 'L48',
  no: '第 48 课',
  title: '画几条你说了算',
  desc: '输入决定循环几次',
  animal: 'coralseal',

  teach: {
    pages: [
      {
        t: '画几条，你说了算',
        p: [
          '前面画正多边形，次数是写死的：<code>range(3)</code>、<code>range(4)</code>。',
          '能不能<b>让用户自己说画几条</b>？',
          '能。而且这一次要用到<b>两个盒子</b> —— 这是本课最容易搞混的地方。'
        ],
        demo: `<svg viewBox="0 0 320 114">
      <rect x="60" y="24" width="90" height="44" rx="8" fill="#fff6cf" stroke="#e8a600" stroke-width="2.5"/>
      <text x="76" y="44" font-size="10.5" font-weight="700" fill="#b37f00">n 目标</text>
      <text x="88" y="62" font-size="14" font-weight="900" fill="#b37f00">4</text>
      <rect x="180" y="24" width="90" height="44" rx="8" fill="#eef6e9" stroke="#a9d68f" stroke-width="2.5"/>
      <text x="196" y="44" font-size="10.5" font-weight="700" fill="#3f8a2f">i 进度</text>
      <text x="208" y="62" font-size="14" font-weight="900" fill="#3f8a2f">0 → 4</text>
      <text x="60" y="94" font-size="10.5" font-weight="700" fill="#78907c">i 一直追，追到 n 就停</text>
    </svg>`,
        note: 'n 是目标，i 是进度，i 追到 n 就停'
      },
      {
        t: '两个盒子，分工不同',
        p: [
          '<b><code>n = int(input("画几条："))</code></b> —— 用户的<b>目标</b>，问一次就不再变。',
          '<b><code>i = 0</code></b> —— <b>进度</b>，从 0 开始，每画一条加一。',
          '<b>它们的名字一定要区分开</b>，混着用就全乱了。'
        ],
        tip: 'n 是「要几个」，i 是「已经几个」。'
      },
      {
        t: '写法：while i < n:',
        p: [
          '<code>while i &lt; n:</code> 读作「<b>进度还没到目标，就继续做</b>」。',
          '每轮最后 <code>i = i + 1</code>，让进度往前走一格。',
          '当 i 追上 n（i 等于 n）时，<code>i &lt; n</code> 不成立，循环停。'
        ],
        tip: '这是「计数器循环」的标准写法，while 版和 for 版都能写。'
      },
      {
        t: '为什么不能用 n 当计数器',
        p: [
          '如果你写 <code>n = n + 1</code>，把用户的目标改掉了：',
          '<code>while n &lt; n</code> 永远不成立 —— <b>循环一次都不执行</b>。',
          '所以必须有<b>另一个变量</b>当进度，目标那个不能动。',
          '<b>这就是为什么需要两个盒子。</b>'
        ],
        tip: '目标只读不写，进度只写不用来当上限。'
      },
      {
        t: '同一个程序，输入不同就画不同的图形',
        p: [
          '输入 <b>3</b> → 三角形（但角度还是 90 度，所以会变成开口的）',
          '输入 <b>4</b> → 正方形',
          '输入 <b>6</b> → 六边形（同样角度不对，会交叉）',
          '注意：<b>边数变了，角度也该跟着变</b>。这一课只改次数不改角度，所以只有 4 条时才是完美的正方形。'
        ],
        tip: '想画完美的各种多边形，角度得跟着算：360 ÷ 边数。'
      },
      {
        t: '这是「游戏化」的第一步',
        p: [
          '从这一课开始，程序变得<b>「能玩」</b>了 —— 因为它开始听你的。',
          '后面所有的游戏都是同一个思路：<b>输入决定参数，参数决定画面</b>。',
          '猜数字的「猜几次」、博饼的「几轮」，都是这个套路。'
        ],
        tip: '输入 + 循环 = 可控的重复，这是游戏的基本骨架。'
      }
    ]
  },

  walk: {
    lead: '这段程序八行：问你要画几条，然后用 while 一条一条画出来。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = int(input("画几条："))\ni = 0\nwhile i < n:\n    turtle.fd(50)\n    turtle.rt(90)\n    i = i + 1\nturtle.done()',
        note: '注意有<b>两个盒子</b>：<code>n</code>（目标）和 <code>i</code>（进度）。'
      },
      {
        t: '第 2 行：问目标',
        code: 'n = int(input("画几条："))',
        note: '要拿它比较大小，所以<b>套 int</b>。网页里预填 4 —— 填 4 画正方形，填 3 画三角形（开口的）。'
      },
      {
        t: '第 3、4 行：进度从 0 开始',
        code: 'i = 0\nwhile i < n:',
        note: '<code>i</code> 从 0 开始，代表「还没画」。<code>0 &lt; 4</code> 成立 → 进循环。'
      },
      {
        t: '第 5~8 行：画一条、前进一格，收尾',
        code: '    turtle.fd(50)\n    turtle.rt(90)\n    i = i + 1',
        note: '画一条边、转 90 度、<b>进度加一</b>。四轮之后 i 变成 4，<code>4 &lt; 4</code> 不成立，循环停。<b>漏了 i = i + 1 就是死循环。</b>'
      }
    ]
  },

  tf: [
    { q: '<code>n</code> 是你输入的目标，<code>i</code> 是进度。', a: true,
      why: '一个记目标，一个记做到哪了。' },
    { q: '<code>i</code> 从 0 开始数。', a: true,
      why: '进度从零起步。' },
    { q: '<code>n</code> 和 <code>i</code> 其实是同一个盒子。', a: false,
      why: '两个盒子，分工不同。' },
    { q: '循环里的 <code>i = i + 1</code> 不能漏，不然会死循环。', a: true,
      why: 'i 不前进就永远到不了 n。' },
    { q: '输入 6，就画 6 段。', a: true,
      why: 'i 从 0 数到 5，共 6 次。' },
    { q: '<code>while i &lt; n</code> 里，i 到了 n 就停。', a: true,
      why: '不成立就停。' },
    { q: '输入的数不能直接当循环次数，要先转成别的。', a: false,
      why: '套了 int 就是数字，能直接用。' },
    { q: '<code>i</code> 这个名字是规定死的，不能改。', a: false,
      why: '随便叫什么，k 也行。' },
    { q: '输入 0，会画一段。', a: false,
      why: '零段。0 < 0 不成立，一次都不做。' },
    { q: '用 input 决定循环几次，每次运行结果可能不同。', a: true,
      why: '输入不同，画出来的就不同。' }
  ],

  mc: [
    { q: '<code>n</code> 和 <code>i</code> 分别是什么？',
      opts: ['n 是目标，i 是进度', '两个都是目标'], a: 0,
      why: '分工不同。' },
    { q: '<code>i</code> 从几开始？',
      opts: ['0', '1'], a: 0,
      why: '从 0 开始。' },
    { q: '循环里漏了 <code>i = i + 1</code> 会怎么样？',
      opts: ['死循环', '正常停'], a: 0,
      why: '进度不前进。' },
    { q: '输入 6 会画几段？',
      opts: ['5 段', '6 段'], a: 1,
      why: '0 到 5，共 6 次。' },
    { q: '<code>while i &lt; n</code> 什么时候停？',
      opts: ['i 到 0', 'i 到了 n'], a: 1,
      why: '不成立就停。' },
    { q: '输入的数要套 int 吗？',
      opts: ['不要', '要'], a: 1,
      why: '要，不然是文字。' },
    { q: '输入 0 会画几段？',
      opts: ['一段', '零段'], a: 1,
      why: '0 < 0 不成立。' },
    { q: '<code>i</code> 能换个名字吗？',
      opts: ['不能', '能'], a: 1,
      why: '随便叫。' },
    { q: '每次运行结果一定一样吗？',
      opts: ['一定一样', '可能不同'], a: 1,
      why: '看你输入多少。' },
    { q: '为什么需要两个盒子？',
      opts: ['一个记目标，一个记进度', '只是好看'], a: 0,
      why: '分工明确。' }
  ],

  fill: [
    { ask: '输入画几段',
      code: 'import turtle\nn = int(input("画几段："))\ni = 0\nwhile i < ____:\n    turtle.fd(40)\n    i = i + 1\nturtle.done()',
      answers: ['n'], hint: '和谁比，写那个盒子' },
    { ask: '每画一段加一',
      code: 'import turtle\nn = int(input("画几段："))\ni = 0\nwhile i < n:\n    turtle.fd(40)\n    i = i + ____\nturtle.done()',
      answers: ['1'], hint: '每次加多少' },
    { ask: '输入从多长开始',
      code: 'import turtle\nn = int(input("从多长开始："))\nwhile n < 100:\n    turtle.fd(n)\n    n = n + ____\nturtle.done()',
      answers: ['20'], hint: '每次加多少' },
    { ask: '输入从多大开始',
      code: 'import turtle\nr = int(input("从多大开始："))\nwhile r < 100:\n    turtle.circle(r)\n    r = r + ____\nturtle.done()',
      answers: ['20'], hint: '每次加多少' },
    { ask: '输入数到几',
      code: 'n = int(input("数到几："))\ni = 1\nwhile i <= n:\n    print(____)\n    i = i + 1',
      answers: ['i'], hint: '显示进度那个盒子' },
    { ask: '条数和长度都输入',
      code: 'import turtle\nn = int(input("画几条："))\nl = int(input("每条多长："))\ni = 0\nwhile i < n:\n    turtle.fd(____)\n    i = i + 1\nturtle.done()',
      answers: ['l'], hint: '长度装在哪个盒子' },
    { ask: '圆的个数输入，间隔 60',
      code: 'import turtle\nn = int(input("画几个圆："))\ni = 0\nwhile i < n:\n    turtle.circle(20)\n    turtle.pu()\n    turtle.fd(____)\n    turtle.pd()\n    i = i + 1\nturtle.done()',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '输入到多长停',
      code: 'import turtle\nn = int(input("到多长："))\ni = 20\nwhile i ____ n:\n    turtle.fd(i)\n    turtle.rt(90)\n    i = i + 20\nturtle.done()',
      answers: ['<'], hint: '一个符号：小于号' },
    { ask: '输入到多大停',
      code: 'import turtle\nn = int(input("到多大："))\nr = 10\nwhile r < n:\n    turtle.circle(r)\n    r = r + ____\nturtle.done()',
      answers: ['10'], hint: '每次加多少' },
    { ask: '两个都输入',
      code: 'n = int(input("从几开始："))\nm = int(input("到几停："))\nwhile n < m:\n    print(____)\n    n = n + 1',
      answers: ['n'], hint: '显示从哪个数开始的那个盒子' }
  ],

  program: {
    title: '问你要画几条，就画几条',
    note: '看重点：点执行会问“画几条”（预填 4）。填 4 画出正方形，填 8 画出八边形，填 3 画出三角形 —— 同一段程序，你输入多少它画多少。注意 i 和 n 是两个盒子。',
    inputs: ['4'],
    code: 'import turtle\nn = int(input("画几条："))\ni = 0\nwhile i < n:\n    turtle.fd(50)\n    turtle.rt(90)\n    i = i + 1\nturtle.done()'
  }
};
