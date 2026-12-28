/* 第 25 课 · 你说画多长就多长 —— 小浣熊 */
window.LESSON_25 = {
  id: 'L25',
  no: '第 25 课',
  title: '你说画多长就多长',
  desc: '输入的 n 参与运算',
  animal: 'redpanda',

  teach: {
    pages: [
      {
        t: '输入不同，画出来的就不一样',
        p: [
          '这是编程里特别有成就感的一件事：<b>同一段程序，你输多少，它就画多长。</b>',
          '不用改代码，只要换一个输入，结果就全变了。',
          '这一课就用一个输入的数字 <code>n</code>，变出好几种长度。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <text x="20" y="26" font-size="11" font-weight="800" fill="#78907c">输入 70 →</text>
      <path d="M20 44 H90" stroke="#3f8a2f" stroke-width="5" stroke-linecap="round"/>
      <path d="M20 60 H160" stroke="#2f78a8" stroke-width="5" stroke-linecap="round"/>
      <path d="M20 76 H55" stroke="#b37f00" stroke-width="5" stroke-linecap="round"/>
      <text x="172" y="48" font-size="10.5" font-weight="700" fill="#3f8a2f">n</text>
      <text x="172" y="64" font-size="10.5" font-weight="700" fill="#2f78a8">n * 2</text>
      <text x="172" y="80" font-size="10.5" font-weight="700" fill="#b37f00">n / 2</text>
    </svg>`,
        note: '只输入一次，却能画出三种长度'
      },
      {
        t: '固定三句模板',
        p: [
          '凡是「让人输入长度」的程序，都是这个模板：',
          '<b>① <code>n = int(input("多长？"))</code></b> —— 问到一个数字',
          '<b>② <code>turtle.fd(n)</code></b> —— 用它走',
          '<b>③ <code>turtle.done()</code></b> —— 收尾',
          '以后遇到类似需求，照这三句抄就行。'
        ],
        tip: '记住模板，比记住每个字更重要。'
      },
      {
        t: '在 n 上做文章',
        p: [
          '真正的花样，是在「怎么用 n」上：',
          '<b><code>n</code></b> 原样走　　<b><code>n * 2</code></b> 两倍长',
          '<b><code>n / 2</code></b> 一半　　<b><code>n + 50</code></b> 多五十',
          '同一个 n，不同算法，走出来就是不同长度的线。'
        ],
        tip: '输入决定「基准」，算式决定「变化」。'
      },
      {
        t: '一次输入，多次使用',
        p: [
          '输入只要一次，但这个 n 可以在程序里用很多次。',
          '比如三条边分别用 n、n*2、n/2 —— 用户只填了一次，图上出现了三种长度。',
          '<b>这就是变量的价值：问一次，用很多次。</b>'
        ],
        tip: '别让用户为同一件事输入好几遍。'
      },
      {
        t: '这就是「参数化」',
        p: [
          '程序里写死 120，那就永远只能画 120。',
          '改成「问来一个 n」，同一段程序就能画出任意长度 —— 这叫<b>参数化</b>。',
          '你以后写的每个游戏，都是靠参数化变得「能玩」的：题目、得分、难度，全是参数。'
        ],
        tip: '写死的数字是「一次性」，问来的数字才是「通用」。'
      },
      {
        t: '顺序：先输入，再用',
        p: [
          '<code>fd(n)</code> 一定要写在 <code>n = int(input(...))</code> <b>之后</b>。',
          '写在前面的话，n 还没装东西，程序会报「名字没定义」。',
          '<b>凡是「用到盒子」，都要先「装好盒子」。</b>'
        ],
        tip: '顺序错乱是新手最常见的 bug，看报错行号往往就在这一句。'
      }
    ]
  },

  walk: {
    lead: '这段程序八行：只问一次长度，然后画出三段不一样长的线。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = int(input("多长？"))\nturtle.fd(n)\nturtle.rt(90)\nturtle.fd(n * 2)\nturtle.rt(90)\nturtle.fd(n / 2)\nprint("三段", n, n * 2, n / 2)\nturtle.done()',
        note: '<b>只输入了一次</b>，但用了三种算法。这是本课的核心：一次输入，多处使用。'
      },
      {
        t: '第 2 行：问一次',
        code: 'n = int(input("多长？"))',
        note: '程序停在这里等你填（网页预填 70），填完 n 就有了一个真正的数字。'
      },
      {
        t: '第 3~7 行：同一个 n，三种用法',
        code: 'turtle.fd(n)\nturtle.rt(90)\nturtle.fd(n * 2)',
        note: '第一段原样走 n（70），第二段走 n*2（140）。<b>注意：每一段之间都有 rt(90)，所以它们是互相垂直的三段。</b>',
        tip: '把 n*2 改成 n*3 试试，第二段立刻变长，其他什么都不用动。'
      },
      {
        t: '最后三行：第三段一半，报数收尾',
        code: 'turtle.fd(n / 2)\nprint("三段", n, n * 2, n / 2)\nturtle.done()',
        note: '第三段走 n/2（35）。print 里把三个算式都印出来 —— <b>显示的是算好的结果</b>（70 140 35.0）。注意 n/2 会变成小数。'
      }
    ]
  },

  tf: [
    { q: '<code>n = int(input("多长？"))</code> 之后，<code>turtle.fd(n)</code> 会按输入的长度走。', a: true,
      why: '输入多少走多少。' },
    { q: '<code>n * 2</code> 是输入长度的两倍。', a: true,
      why: '乘 2 就是翻倍。' },
    { q: '<code>n / 2</code> 得到的是小数，但照样能交给 fd 用。', a: true,
      why: 'fd 收小数没问题。' },
    { q: '输入的长度只能原样用，不能加减乘除。', a: false,
      why: '它是数字，能算。' },
    { q: '<code>turtle.fd(n + 50)</code> 是输入长度再多走 50。', a: true,
      why: '加 50 就是多一截。' },
    { q: '一个程序里可以输入两次，分别装进两个盒子。', a: true,
      why: '想问几次问几次。' },
    { q: '<code>int</code> 忘了写，也能用 fd 画出来。', a: false,
      why: '不写 int 收到的是文字，fd 用不了。' },
    { q: '输入 100 时，<code>n / 2</code> 是 50.0。', a: true,
      why: '除法给小数。' },
    { q: '<code>turtle.fd(n)</code> 里的 n 要加引号。', a: false,
      why: '加了引号就变成文字 n 了。' },
    { q: '把输入的数乘起来，画出来的线一定比输入短。', a: false,
      why: '乘起来是变长，不是变短。' }
  ],

  mc: [
    { q: '<code>n = int(input("多长？"))</code> 之后想让走 n 步，写哪句？',
      opts: ['<code>turtle.fd(n)</code>', '<code>turtle.fd("n")</code>'], a: 0,
      why: '写盒子名，不要引号。' },
    { q: '输入 40，想走 80，写哪句？',
      opts: ['<code>turtle.fd(n + 2)</code>', '<code>turtle.fd(n * 2)</code>'], a: 1,
      why: '40 乘 2 是 80。' },
    { q: '输入 100，想走 50，写哪句？',
      opts: ['<code>turtle.fd(n / 2)</code>', '<code>turtle.fd(n * 2)</code>'], a: 0,
      why: '100 除以 2 是 50。' },
    { q: '输入 60，想走 110，写哪句？',
      opts: ['<code>turtle.fd(n - 50)</code>', '<code>turtle.fd(n + 50)</code>'], a: 1,
      why: '60 加 50 是 110。' },
    { q: '输入的长度能不能参与运算？',
      opts: ['不能', '能'], a: 1,
      why: '是数字，当然能算。' },
    { q: '<code>int</code> 忘了写会怎么样？',
      opts: ['报错，文字不能当步数', '照样能走'], a: 0,
      why: 'fd 不认文字。' },
    { q: '想输入两段长度，要用几次 input？',
      opts: ['一次', '两次'], a: 1,
      why: '一次问一段。' },
    { q: '<code>n / 2</code> 得到 50.0，能直接给 fd 吗？',
      opts: ['能', '不能'], a: 0,
      why: 'fd 收小数没问题。' },
    { q: '<code>turtle.fd(n)</code> 里的 n 要加引号吗？',
      opts: ['要', '不要'], a: 1,
      why: '加了引号就是文字了。' },
    { q: '输入 50，<code>n * 3</code> 是多少？',
      opts: ['503', '150'], a: 1,
      why: '50 乘 3 是 150。' }
  ],

  fill: [
    { ask: '输入几就走几步',
      code: 'import turtle\nn = int(input("走多少步？"))\nturtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '收到的是数字',
      code: 'import turtle\nn = ____(input("走多少步？"))\nturtle.fd(n)\nturtle.done()',
      answers: ['int'], hint: '变成整数的那个词' },
    { ask: '按长度往前走',
      code: 'import turtle\nn = int(input("多长？"))\nturtle.____(n)\nturtle.done()',
      answers: ['fd'], hint: '往前走的缩写' },
    { ask: '先走第一段，再走第二段',
      code: 'import turtle\na = int(input("第一段："))\nb = int(input("第二段："))\nturtle.fd(a)\nturtle.fd(____)\nturtle.done()',
      answers: ['b'], hint: '第二段用哪个盒子' },
    { ask: '屏幕出现 长度是 几',
      code: 'n = int(input("多长？"))\nprint("长度是", ____)',
      answers: ['n'], hint: '显示盒子里的数' },
    { ask: '输入 40，就走 80',
      code: 'import turtle\nn = int(input("多长？"))\nturtle.fd(n * ____)\nturtle.done()',
      answers: ['2'], hint: '乘多少才翻倍' },
    { ask: '输入 100，就走 50',
      code: 'import turtle\nn = int(input("多长？"))\nturtle.fd(n / ____)\nturtle.done()',
      answers: ['2'], hint: '除以多少是一半' },
    { ask: '输入 60，就走 110',
      code: 'import turtle\nn = int(input("多长？"))\nturtle.fd(n + ____)\nturtle.done()',
      answers: ['50'], hint: '加多少才是 110' },
    { ask: '输入每段长度，画三段一样长的',
      code: 'import turtle\nn = int(input("每段多长？"))\nturtle.fd(n)\nturtle.fd(n)\nturtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '两条边都等于输入的长度',
      code: 'import turtle\nn = int(input("多长？"))\nturtle.fd(n)\nturtle.rt(90)\nturtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' }
  ],

  program: {
    title: '输入一个长度，画出三段不一样长的线',
    note: '看重点：只输入了一次（预填 70），但用了三种算法 —— n 原样、n * 2、n / 2。想换一种图，只要改乘除的数字，不用重新输入。',
    inputs: ['70'],
    code: 'import turtle\nn = int(input("多长？"))\nturtle.fd(n)\nturtle.rt(90)\nturtle.fd(n * 2)\nturtle.rt(90)\nturtle.fd(n / 2)\nprint("三段", n, n * 2, n / 2)\nturtle.done()'
  }
};
