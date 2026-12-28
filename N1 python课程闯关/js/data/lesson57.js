/* 第 57 课 · 函数也能还东西（返回值） —— 小太阳金熊 */
window.LESSON_57 = {
  id: 'L57',
  no: '第 57 课',
  title: '函数也能还东西',
  desc: 'return 返回值',
  animal: 'goldbear',

  teach: {
    pages: [
      {
        t: '函数还能「还东西」',
        p: [
          '上一课的函数只会「画」—— 画完就完了，什么也不留下。',
          '可有时候我们想让函数<b>算好一个数，交给我们</b>：比如「给我 120 的一半」。',
          '这就要用到 <code>return</code>。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="20" y="18" width="128" height="42" rx="8" fill="#24302a"/>
      <text x="32" y="44" font-size="11" font-family="Consolas,monospace" fill="#8fd6ff">half(120)</text>
      <text x="160" y="44" font-size="15" font-weight="900" fill="#c03a34">→</text>
      <rect x="186" y="18" width="60" height="42" rx="8" fill="#eef6e9" stroke="#a9d68f" stroke-width="2.5"/>
      <text x="200" y="44" font-size="13" font-weight="900" fill="#3f8a2f">60.0</text>
      <text x="254" y="44" font-size="10.5" font-weight="700" fill="#78907c">← 还回来的值</text>
      <text x="20" y="86" font-size="10.5" font-weight="700" fill="#78907c">return 交回来的东西，可以装进盒子</text>
    </svg>`,
        note: 'half(120) 交回来 60.0'
      },
      {
        t: '写法：return 要还的东西',
        p: [
          '<code>def half(n):</code> 里面写 <b><code>return n / 2</code></b>。',
          '执行到 <code>return</code>，函数<b>马上算好结果、交回去，并且结束</b>。',
          '所以 <code>return</code> 后面的代码都不会再执行了。'
        ],
        tip: 'return 一旦执行，函数就结束了。'
      },
      {
        t: '拿回来的两种用法',
        p: [
          '<b>① 装进盒子</b>：<code>r = half(120)</code> → r 里就是 60.0',
          '<b>② 直接当数字用</b>：<code>turtle.fd(half(120))</code> → 走 60 步',
          '两种都可以。<b>只用一次就直接塞，要用好几次就先存盒子。</b>',
          '（这和上一课「随机数直接写进括号」是同一个思路。）'
        ],
        tip: '函数调用本身就是个「值」，能放哪就放哪。'
      },
      {
        t: '最要紧：return 和 print 是两回事',
        p: [
          '<b><code>return</code></b>：把结果<b>交给程序</b>，程序能拿去做后续计算。',
          '<b><code>print</code></b>：把结果<b>显示给人看</b>，程序拿不到它。',
          '写了 <code>print(n / 2)</code> 的函数，<b>你调用它只会得到 None</b>（空），拿不出数来。',
          '<b>要给别人用的数，用 return；只是给人看的，用 print。</b>'
        ],
        tip: '这句话后面第 113 课还会专门再讲一遍。'
      },
      {
        t: '一个函数可以只有 return',
        p: [
          '<code>def half(n):</code> 里只有一行 <code>return n / 2</code> —— <b>完全没问题</b>。',
          '这种函数不画图、不显示，<b>纯粹用来算</b>。',
          '还有更短的写法（一行搞定）：<code>def half(n): return n / 2</code>',
          '<b>函数不一定非要画东西 —— 能算也是本事。</b>'
        ],
        tip: '一个函数只做一件事，越小越清楚。'
      },
      {
        t: '为什么要把「算」和「画」分开',
        p: [
          '这一课的程序结构特别值得学：',
          '<code>half</code> <b>只负责算</b>（不画）　　　<code>circle</code> <b>只负责画</b>（不算）',
          '分工清楚了，改起来就方便：想让半径变成三分之一？<b>只改 half 里面那一句</b>。',
          '这就是函数的意义：<b>把「算」和「画」拆开，各管一件事。</b>'
        ],
        tip: '一个函数只做一件事，是最重要的设计原则之一。'
      }
    ]
  },

  walk: {
    lead: '这段程序七行：让函数算好一半，再拿这个数去当半径画圆。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef half(n):\n    return n / 2\nr = half(120)\nturtle.circle(r)\nprint("一半是", r)\nturtle.done()',
        note: '<code>half</code> 只算不画，<code>circle</code> 只画不算 —— <b>两件事分开做</b>。'
      },
      {
        t: '第 2、3 行：定义「算一半」的工具',
        code: 'def half(n):\n    return n / 2',
        note: '只有两行：接收一个 n，把 n/2 <b>交回去</b>。<b>这个函数一个图形都不画。</b>'
      },
      {
        t: '第 4 行：调用它，接住结果',
        code: 'r = half(120)',
        note: '<code>half(120)</code> 算得 60.0，<b>return 把它交出来，r 接住</b>。所以 r 里就是 60.0。',
        tip: '注意是 60.0 不是 60 —— 因为用了除法。'
      },
      {
        t: '最后三行：用这个数画圆，收尾',
        code: 'turtle.circle(r)\nprint("一半是", r)\nturtle.done()',
        note: '<code>circle(r)</code> 用接住的 60 当半径画圆。print 把它印出来给你核对。<b>看：r 既能给 circle 用，也能给 print 用 —— 它就是一个普通的数字。</b>'
      }
    ]
  },

  tf: [
    { q: '<code>return</code> 把结果送回来给喊它的地方。', a: true,
      why: '算好了交回去。' },
    { q: '返回值可以装进盒子：<code>r = half(80)</code>。', a: true,
      why: '最常见用法。' },
    { q: '返回值可以直接当数字用：<code>turtle.fd(double(30))</code>。', a: true,
      why: '省一个盒子。' },
    { q: '<code>return</code> 和 <code>print</code> 是一回事。', a: false,
      why: '一个交给程序，一个显示给人。' },
    { q: '<code>print</code> 是给人看的，<code>return</code> 是给程序用的。', a: true,
      why: '这是本课最重要的一句。' },
    { q: '一个函数里可以没有 <code>return</code>。', a: true,
      why: '只画图不还东西，就不用 return。' },
    { q: '<code>return</code> 后面的代码还会执行。', a: false,
      why: 'return 一到，函数就结束了。' },
    { q: '函数有返回值，就一定得装进盒子才能用。', a: false,
      why: '可以直接当数字用。' },
    { q: '<code>def half(n): return n / 2</code> 时，<code>half(100)</code> 是 50.0。', a: true,
      why: '除法给小数。' },
    { q: '<code>return</code> 只能返回数字，不能返回文字。', a: false,
      why: '文字也能返回。' }
  ],

  mc: [
    { q: '把结果送回来用哪个词？',
      opts: ['<code>return</code>', '<code>print</code>'], a: 0,
      why: 'return 是交回去。' },
    { q: '返回值能装进盒子吗？',
      opts: ['不能', '能'], a: 1,
      why: 'r = half(80)。' },
    { q: '返回值能直接写进 fd 里吗？',
      opts: ['不能', '能'], a: 1,
      why: 'fd(double(30)) 可以。' },
    { q: '<code>return</code> 和 <code>print</code> 一样吗？',
      opts: ['不一样', '一样'], a: 0,
      why: '作用完全不同。' },
    { q: '<code>print</code> 是给谁看的？',
      opts: ['人', '程序'], a: 0,
      why: '显示给人看。' },
    { q: '<code>return</code> 后面的代码还会执行吗？',
      opts: ['会', '不会'], a: 1,
      why: '一到 return 就结束。' },
    { q: '函数可以没有 <code>return</code> 吗？',
      opts: ['可以', '不可以'], a: 0,
      why: '可以，只画图就够。' },
    { q: '<code>return</code> 只能返回数字吗？',
      opts: ['是', '不是'], a: 1,
      why: '文字也行。' },
    { q: '有返回值，必须装进盒子才能用吗？',
      opts: ['必须', '不用'], a: 1,
      why: '可以直接用。' },
    { q: '<code>def half(n): return n / 2</code> 里 <code>half(100)</code> 是多少？',
      opts: ['50.0', '200'], a: 0,
      why: '100 除以 2。' }
  ],

  fill: [
    { ask: '屏幕出现 7',
      code: 'def add(a, b):\n    return a + b\nprint(____(3, 4))',
      answers: ['add'], hint: '函数叫什么' },
    { ask: '屏幕出现 7',
      code: 'def add(a, b):\n    return a ____ b\nprint(add(3, 4))',
      answers: ['+'], hint: '一个符号：加号' },
    { ask: '屏幕出现 50.0',
      code: 'def half(n):\n    return n / ____\nprint(half(100))',
      answers: ['2'], hint: '除以几是一半' },
    { ask: '用算出来的一半当半径',
      code: 'import turtle\ndef half(n):\n    return n / 2\nr = half(80)\nturtle.circle(____)\nturtle.done()',
      answers: ['r'], hint: '结果装在哪个盒子' },
    { ask: '屏幕出现 10',
      code: 'def double(n):\n    return n * 2\nprint(____(5))',
      answers: ['double'], hint: '函数叫什么' },
    { ask: '算两倍再走',
      code: 'import turtle\ndef double(n):\n    return n * 2\nn = double(40)\nturtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '屏幕出现 9',
      code: 'def bigger(a, b):\n    if a > b:\n        return a\n    else:\n        return ____\nprint(bigger(3, 9))',
      answers: ['b'], hint: 'a 不大于 b 时返回谁' },
    { ask: '画半径 50 的圆',
      code: 'import turtle\ndef half(n):\n    return n / 2\nturtle.circle(half(____))\nturtle.done()',
      answers: ['100'], hint: '谁的半径是 50' },
    { ask: '屏幕出现 6',
      code: 'def add3(a, b, c):\n    return a + b + c\nprint(add3(1, 2, ____))',
      answers: ['3'], hint: '1 加 2 再加几是 6' },
    { ask: '走 120 步',
      code: 'import turtle\ndef twice(n):\n    return n * 2\nturtle.fd(twice(____))\nturtle.done()',
      answers: ['60'], hint: '谁的两倍是 120' }
  ],

  program: {
    title: '让函数算好一半，再拿去当半径',
    note: '看重点：half(120) 并没有画任何东西，它只是算好 60.0 交回来，r 接住它，circle(r) 才画。所以 return 和画图是两件事 —— 一个负责算，一个负责画。',
    code: 'import turtle\ndef half(n):\n    return n / 2\nr = half(120)\nturtle.circle(r)\nprint("一半是", r)\nturtle.done()'
  }
};
