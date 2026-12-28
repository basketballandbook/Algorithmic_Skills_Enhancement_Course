/* 游戏篇 第 12 课 · 按空格变小 —— 全局第 72 课 */
window.LESSON_72 = {
  id: 'L72',
  g: 72,
  no: '游戏篇 第 12 课',
  title: '按空格变小',
  desc: 'size = size - 1',
  animal: 'owl',

  teach: {
    pages: [
      {
        t: '会长大了，变小呢',
        p: [
          '上一课按空格让海龟变大：<code>size = size + 1</code>。',
          '那变小呢？<b>结构几乎一模一样，只差一个符号。</b>',
          '把加号换成减号：<code>size = size - 1</code>。'
        ],
        demo: `<svg viewBox="0 0 320 110">
      <rect x="70" y="16" width="180" height="34" rx="7" fill="#24302a"/>
      <text x="84" y="39" font-size="12" font-family="Consolas,monospace" fill="#9ad863">size = size + 1　← 变大</text>
      <rect x="70" y="58" width="180" height="34" rx="7" fill="#24302a"/>
      <text x="84" y="81" font-size="12" font-family="Consolas,monospace" fill="#ffb3ae">size = size - 1　← 变小</text>
    </svg>`,
        note: '只差中间那个符号'
      },
      {
        t: '只差一个符号',
        p: [
          '<b><code>size = size + 1</code></b> —— 每按一次加一，越来越大',
          '<b><code>size = size - 1</code></b> —— 每按一次减一，越来越小',
          '函数里其他三行（global、shapesize、print）<b>一个字都不用改</b>。',
          '<b>这就是「加减是一对」的好处：思路通用。</b>'
        ],
        tip: '会写加法，减法就自动会了。'
      },
      {
        t: 'global 照样不能少',
        p: [
          '虽然只换了个符号，<b><code>global size</code> 这一行还是必须写</b>。',
          '因为函数还是在「<b>改外面的盒子</b>」——',
          '不管是加还是减，只要在函数里给外面的变量赋值，就得声明 global。',
          '<b>规则不因为加减而变。</b>'
        ],
        tip: '忘了 global，加不变、减也不变。'
      },
      {
        t: '坑：别减过头',
        p: [
          '这一课把初始大小设成 <b>6</b>，就是为了能减几次。',
          '如果从 1 开始减：0、-1、-2……',
          '<b>0 倍大小的海龟是看不见的</b>（等于没画），负数在真正的 Python 里还会报错。',
          '所以「变小」这类程序，<b>起点要留够余量</b>。'
        ],
        tip: '想从 1 开始减，就得先加一个「不能小于 1」的判断。'
      },
      {
        t: '怎么防止减过头',
        p: [
          '办法是加一个判断（第 31 课学过的 if）：',
          '<code>if size &gt; 1:</code> 才允许减。',
          '代码大致是：<code>global size</code> → <code>if size &gt; 1: size = size - 1</code> → 应用。',
          '这样减到 1 就停住了，不会消失。',
          '<b>「边界保护」是写游戏必学的一招。</b>'
        ],
        tip: '凡是「一直减」的东西，都要想「减到几该停」。'
      },
      {
        t: '变大有上限吗',
        p: [
          '变大的时候其实也有问题 —— <b>太大就会超出画布</b>，只剩一个角。',
          '所以「变大」也该有上限：<code>if size &lt; 10:</code>。',
          '<b>凡是「一直加」或「一直减」的，都该有一个边界。</b>',
          '这一课的程序没加边界，是故意留给你试的 —— 减到看不见就懂为什么需要它了。'
        ],
        tip: '有变量的地方就有边界，有边界就该判断。'
      }
    ]
  },

  walk: {
    lead: '这段程序十二行：和上一课几乎一样，只把加号换成了减号。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nsize = 6\nturtle.shape("turtle")\nturtle.shapesize(size)\ndef smaller():\n    global size\n    size = size - 1\n    turtle.shapesize(size)\n    print("现在大小", size)\nturtle.onkey(smaller, "space")\nturtle.listen()\nturtle.done()',
        note: '对比上一课，改动只有两处：<b>初始值 6</b>（而不是 1）、<b>减号</b>（而不是加号）。'
      },
      {
        t: '第 2~4 行：从 6 开始',
        code: 'size = 6\nturtle.shape("turtle")\nturtle.shapesize(size)',
        note: '起点是 6，<b>留了余量</b>，能连减几次。换造型、应用大小，和上一课一样。'
      },
      {
        t: '第 5~10 行：按键就减一',
        code: 'def smaller():\n    global size\n    size = size - 1\n    turtle.shapesize(size)\n    print("现在大小", size)',
        note: '<code>global size</code> 还是必须的。<b><code>size = size - 1</code> 是唯一的变化</b> —— 减完立刻应用、报数。'
      },
      {
        t: '最后三行：绑空格，开听',
        code: 'turtle.onkey(smaller, "space")\nturtle.listen()\nturtle.done()',
        note: '之后每按一次空格，海龟就小一圈。连点五次试试 —— <b>减到 1 之后再减就看不见了</b>，这就是为什么需要边界保护。'
      }
    ]
  },

  tf: [
    { q: '变小就是把 size 减一。', a: true,
      why: 'size = size - 1。' },
    { q: '<code>size = size - 1</code> 是每按一次减一。', a: true,
      why: '在原来基础上减。' },
    { q: '变小就不用写 <code>global</code> 了。', a: false,
      why: '一样要写。' },
    { q: '<code>shapesize</code> 变大变小都用它。', a: true,
      why: '只是传进去的数不同。' },
    { q: '初始大小设为 6，按两次就变成 4。', a: true,
      why: '6 - 1 - 1 = 4。' },
    { q: 'size 减到 0 以下，海龟会反过来朝着后面走。', a: false,
      why: '不会反过来，是变小到看不见。' },
    { q: '加一是 <code>+</code>，减一是 <code>-</code>。', a: true,
      why: '就是普通的加减。' },
    { q: '变小的时候不能同时换颜色。', a: false,
      why: '同一函数里两件事都能做。' },
    { q: '<code>global size</code> 写在函数里最开头最清楚。', a: true,
      why: '先声明再改。' },
    { q: '变小和变大的程序结构完全不同。', a: false,
      why: '几乎一样，只差一个符号。' }
  ],

  mc: [
    { q: '变小怎么写？',
      opts: ['<code>size = size - 1</code>', '<code>size = size + 1</code>'], a: 0,
      why: '减号才是变小。' },
    { q: '变小要写 <code>global</code> 吗？',
      opts: ['不要', '要'], a: 1,
      why: '一样要写。' },
    { q: '初始 6，按两次变几？',
      opts: ['5', '4'], a: 1,
      why: '6 - 2 = 4。' },
    { q: '<code>shapesize</code> 管什么？',
      opts: ['海龟的大小', '笔的粗细'], a: 0,
      why: '管海龟大小。' },
    { q: '<code>size</code> 减到 0 会怎么样？',
      opts: ['程序报错', '变得巨大'], a: 0,
      why: 'shapesize 不允许 0，会直接报错。' },
    { q: '减一用什么符号？',
      opts: ['<code>-</code>', '<code>+</code>'], a: 0,
      why: '减号。' },
    { q: '变小的时候能同时换颜色吗？',
      opts: ['不能', '能'], a: 1,
      why: '都能做。' },
    { q: '<code>global</code> 一般写在哪？',
      opts: ['函数里第一行', '程序最后'], a: 0,
      why: '先声明。' },
    { q: '变小和变大的结构像吗？',
      opts: ['完全不同', '几乎一样'], a: 1,
      why: '几乎一样。' },
    { q: '忘了 <code>global</code> 会怎么样？',
      opts: ['报错', '外面的 size 不会变'], a: 1,
      why: '改的是另一个盒子。' }
  ],

  fill: [
    { ask: '按空格让海龟变小',
      code: 'import turtle\nsize = 6\nturtle.shape("turtle")\nturtle.shapesize(size)\ndef smaller():\n    global size\n    size = size - 1\n    turtle.____(size)\nturtle.onkey(smaller, "space")\nturtle.listen()\nturtle.done()',
      answers: ['shapesize'], hint: '九个字母，应用大小' },
    { ask: '让函数能改外面的盒子',
      code: 'import turtle\nsize = 6\ndef smaller():\n    ____ size\n    size = size - 1\n    turtle.shapesize(size)\nturtle.onkey(smaller, "space")\nturtle.listen()\nturtle.done()',
      answers: ['global'], hint: '六个字母' },
    { ask: '每按一次减一',
      code: 'import turtle\nsize = 6\ndef smaller():\n    global size\n    size = size ____ 1\n    turtle.shapesize(size)\nturtle.onkey(smaller, "space")\nturtle.listen()\nturtle.done()',
      answers: ['-'], hint: '一个符号：减号' },
    { ask: '把海龟换成小乌龟',
      code: 'import turtle\nsize = 6\nturtle.____("turtle")\nturtle.shapesize(size)\ndef smaller():\n    global size\n    size = size - 1\n    turtle.shapesize(size)\nturtle.onkey(smaller, "space")\nturtle.listen()\nturtle.done()',
      answers: ['shape'], hint: '五个字母' },
    { ask: '按空格',
      code: 'import turtle\nsize = 6\ndef smaller():\n    global size\n    size = size - 1\nturtle.onkey(smaller, "____")\nturtle.listen()\nturtle.done()',
      answers: ['space'], hint: '空格的英文' },
    { ask: '每按一次减 2',
      code: 'import turtle\nsize = 10\ndef smaller():\n    global size\n    size = size - ____\n    turtle.shapesize(size)\nturtle.onkey(smaller, "space")\nturtle.listen()\nturtle.done()',
      answers: ['2'], hint: '减多少' },
    { ask: '初始大小是 6',
      code: 'import turtle\nsize = ____\nturtle.shapesize(size)\ndef smaller():\n    global size\n    size = size - 1\n    turtle.shapesize(size)\nturtle.onkey(smaller, "space")\nturtle.listen()\nturtle.done()',
      answers: ['6'], hint: '一开始多大' },
    { ask: '屏幕出现 现在大小 几',
      code: 'import turtle\nsize = 6\ndef smaller():\n    global size\n    size = size - 1\n    print("现在大小", ____)\nturtle.onkey(smaller, "space")\nturtle.listen()\nturtle.done()',
      answers: ['size'], hint: '显示哪个盒子' },
    { ask: '变小同时换成蓝色',
      code: 'import turtle\nsize = 6\ndef smaller():\n    global size\n    size = size - 1\n    turtle.color("____")\n    turtle.shapesize(size)\nturtle.onkey(smaller, "space")\nturtle.listen()\nturtle.done()',
      answers: ['blue'], hint: '只要引号里的字' },
    { ask: '每次点一个大小 10 的点',
      code: 'import turtle\nsize = 6\ndef smaller():\n    global size\n    size = size - 1\n    turtle.shapesize(size)\n    turtle.dot(____)\nturtle.onkey(smaller, "space")\nturtle.listen()\nturtle.done()',
      answers: ['10'], hint: '题目里写的 10' }
  ],

  program: {
    title: '按空格，海龟一次比一次小',
    note: '执行后连点「空格」按钮 —— 绿圆点一次比一次小，下面显示“现在大小 5、4、3…”。和上一课比一比，只有一行不一样。',
    code: 'import turtle\nsize = 6\nturtle.shape("turtle")\nturtle.shapesize(size)\ndef smaller():\n    global size\n    size = size - 1\n    turtle.shapesize(size)\n    print("现在大小", size)\nturtle.onkey(smaller, "space")\nturtle.listen()\nturtle.done()'
  }
};
