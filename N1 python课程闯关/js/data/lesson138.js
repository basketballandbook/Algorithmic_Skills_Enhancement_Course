/* 进阶篇 第 18 课 · 举人：画两颗星 —— 全局第 138 课 */
window.LESSON_138 = {
  id: 'L138',
  g: 138,
  no: '进阶篇 第 18 课',
  title: '举人：画两颗星',
  desc: 'show_stars(n) 画 n 颗',
  animal: 'rosefox',
  teach: {
    pages: [
      {
        t: '举人两颗，探花三颗',
        p: [
          '秀才画一颗星。举人该画两颗，探花三颗。',
          '难道写三个函数 <code>star1</code>、<code>star2</code>、<code>star3</code>？',
          '<b>不用 —— 写一个带参数的：给几颗画几颗。</b>'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <g fill="#ffd84d" stroke="#e8a600" stroke-width="3" stroke-linejoin="round">
        <g transform="translate(80,52) scale(0.8)"><path d="M0 -38 L11 -12 L39 -11 L17 6 L24 33 L0 17 L-24 33 L-17 6 L-39 -11 L-11 -12 Z"/></g>
        <g transform="translate(170,52) scale(0.8)"><path d="M0 -38 L11 -12 L39 -11 L17 6 L24 33 L0 17 L-24 33 L-17 6 L-39 -11 L-11 -12 Z"/></g>
        <g transform="translate(260,52) scale(0.8)"><path d="M0 -38 L11 -12 L39 -11 L17 6 L24 33 L0 17 L-24 33 L-17 6 L-39 -11 L-11 -12 Z"/></g>
      </g>
      <text x="24" y="100" font-size="10" font-weight="800" fill="#b37f00">给 2 就画两颗，给 3 就画三颗</text>
    </svg>`,
        note: '一个函数，给几颗画几颗'
      },
      {
        t: '写法：def show_stars(n):',
        p: [
          '<b><code>def show_stars(n):</code></b> —— n 是「画几颗」',
          '里面 <b><code>for i in range(n):</code></b>',
          '循环体里：<b>画一颗星 → 抬笔 → 挪 100 → 落笔</b>',
          '<b>这就是第 45 课「画一排」的套路，只不过画的是星星。</b>'
        ],
        tip: '颗数做了参数，同一个函数就顶三档。'
      },
      {
        t: '为什么每颗之间要抬笔',
        p: [
          '画完一颗星，海龟停在星星的某个尖上。',
          '要到下一颗的位置，<b>得跳过去</b>：<code>pu()</code> → <code>fd(100)</code> → <code>pd()</code>。',
          '<b>不抬笔的话，星星之间会被一条线连起来</b> —— 像糖葫芦。',
          '这就是第 43 课那个坑，一直存在。'
        ],
        tip: '「画一排」永远需要抬笔挪位。'
      },
      {
        t: '起点也要定好',
        p: [
          '画之前先 <b><code>pu()</code> → <code>goto(-100, -50)</code> → <code>pd()</code></b>',
          '为什么 x 是 -100？因为<b>两颗星、每颗间距 100</b>，从 -100 开始正好居中。',
          '如果从 0 开始画两颗，第二颗就跑到右边太远，整排偏右。',
          '<b>「起点 = 让整排居中的位置」</b> —— 这个要算一下。'
        ],
        tip: '一排东西想居中，起点就要往左移「总宽度的一半」。'
      },
      {
        t: '为什么 star 也加了参数',
        p: [
          '注意这一课的 <code>def star(size)</code> 比上一课多了参数。',
          '因为 <code>show_stars</code> 里调用时写的是 <code>star(50)</code> —— 给一个具体的尺寸。',
          '<b>不带参数也能跑</b>（尺寸写死），但带参数更灵活。',
          '（第 112 课学参数时讲过：让一份代码适应多情况。）'
        ],
        tip: '函数被别处调用时，参数能让它更通用。'
      },
      {
        t: '这一课的关键收获',
        p: [
          '看着是「举手人就画两颗星」这么简单的事，但里面有<b>三个可复用点</b>：',
          '<b>① star(size)</b> —— 画一颗（尺寸可变）',
          '<b>② show_stars(n)</b> —— 画 n 颗（颗数可变）',
          '<b>③ 抬笔挪位</b> —— 让它们排开（间距固定）',
          '下一课再给 show_stars 加一个「起点」参数，就完全通用了。',
          '<b>把变化的做成参数，把不变的写死 —— 这是函数设计的核心思路。</b>'
        ],
        tip: '参数就是「可调的旋钮」，旋钮越多越通用。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十行：star 画一颗，show_stars 画 n 颗，主程序要两颗。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef star(size):\n    turtle.color("gold")\n    turtle.width(3)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)\ndef show_stars(n):\n    turtle.pu()\n    turtle.goto(-100, -50)\n    turtle.pd()\n    for i in range(n):\n        star(50)\n        turtle.pu()\n        turtle.fd(100)\n        turtle.pd()\nshow_stars(2)\nturtle.done()',
        note: '<b>两个函数（画一颗 / 画 n 颗）+ 一次调用</b>。'
      },
      {
        t: '第 2~7 行：画一颗（带尺寸）',
        code: 'def star(size):\n    turtle.color("gold")\n    turtle.width(3)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)',
        note: '和上一课一样，只是 <code>fd(40)</code> 变成了 <code>fd(size)</code> —— <b>尺寸可调了</b>。'
      },
      {
        t: '第 8~12 行：show_stars 的头',
        code: 'def show_stars(n):\n    turtle.pu()\n    turtle.goto(-100, -50)\n    turtle.pd()\n    for i in range(n):',
        note: '<b>先跳到起点 (-100, -50)</b>，然后 <code>range(n)</code> 循环 n 次。<b>n 就是「画几颗」。</b>'
      },
      {
        t: '这一段：循环体：画一颗，挪 100 ／ 最后两行：要两颗，收尾',
        code: '        star(50)\n        turtle.pu()\n        turtle.fd(100)\n        turtle.pd()\nshow_stars(2)\nturtle.done()',
        note: '<b>画一颗（尺寸 50）→ 抬笔挪 100 → 落笔。</b>不抬笔就会连成糖葫芦。<b>注意缩进 8 格</b>。<br><br><b>给 2 就画两颗。</b>改成 1 就是秀才，改成 3 就是探花 —— <b>一个函数顶三档。</b>'
      }
    ]
  },

  tf: [
    { q: '画几颗星由参数 <code>n</code> 决定。', a: true, why: '给几画几。' },
    { q: '举人画两颗星。', a: true, why: '二举人。' },
    { q: '每颗星之间挪 100。', a: true, why: '隔开才看得清。' },
    { q: '挪之前要抬笔。', a: true, why: '不抬会连成一条线。' },
    { q: '函数可以叫 <code>show_stars</code>。', a: true, why: '看得懂就行。' },
    { q: '举人画三颗星。', a: false, why: '举人两颗，探花三颗。' },
    { q: '星星大小靠间距控制。', a: false, why: '大小是 fd 里的边长，间距是挪多少。' },
    { q: '画 <code>n</code> 颗星不能用循环。', a: false, why: '用循环最省事。' },
    { q: '挪完不用落笔。', a: false, why: '不落笔画不出来。' },
    { q: '从原点开始就行，位置无所谓。', a: false, why: '位置要挑好，不然会画出画布。' }
  ],

  mc: [
    { q: '画几颗由谁决定？',
      opts: ['参数 <code>n</code>', '颜色'], a: 0, why: '参数决定。' },
    { q: '举人画几颗？',
      opts: ['<code>2</code>', '<code>3</code>'], a: 0, why: '二举人。' },
    { q: '每颗之间挪多少？',
      opts: ['<code>100</code>', '<code>10</code>'], a: 0, why: '挪 100。' },
    { q: '挪之前要做什么？',
      opts: ['抬笔', '落笔'], a: 0, why: '不抬会连线。' },
    { q: '这一课的函数叫什么？',
      opts: ['<code>show_stars</code>', '<code>draw</code>'], a: 0, why: '画星星。' },
    { q: '举人画三颗吗？',
      opts: ['是', '不是'], a: 1, why: '举人两颗。' },
    { q: '星星大小靠间距控制吗？',
      opts: ['是', '不是'], a: 1, why: '大小是边长。' },
    { q: '挪完不用落笔吗？',
      opts: ['对', '错，要落笔'], a: 1, why: '要落笔。' },
    { q: '画 n 颗用什么？',
      opts: ['<code>for i in range(n)</code>', '六行手写'], a: 0, why: '用循环。' },
    { q: '星星画在哪里重要吗？',
      opts: ['不重要', '重要'], a: 1, why: '太偏会画出画布。' }
  ],

  fill: [
    { ask: '由 n 决定（函数画 n 颗）',
      code: 'import turtle\ndef show_stars(____):\n    for i in range(n):\n        turtle.fd(50)',
      answers: ['n'], hint: '里面用到的那个字母' },
    { ask: '画两颗',
      code: 'import turtle\ndef show_stars(n):\n    print(n)\nshow_stars(____)',
      answers: ['2'], hint: '举人几颗' },
    { ask: '只画一颗',
      code: 'import turtle\ndef show_stars(n):\n    print(n)\nshow_stars(____)',
      answers: ['1'], hint: '秀才几颗' },
    { ask: '画三颗',
      code: 'import turtle\ndef show_stars(n):\n    print(n)\nshow_stars(____)',
      answers: ['3'], hint: '探花几颗' },
    { ask: '函数叫 show_stars',
      code: 'import turtle\ndef ____(n):\n    print(n)\nturtle.done()',
      answers: ['show_stars'], hint: '十个字母带下划线' },
    { ask: '每颗之间 100',
      code: 'import turtle\ndef show_stars(n):\n    for i in range(n):\n        turtle.pu()\n        turtle.fd(____)\n        turtle.pd()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '挪之前抬笔',
      code: 'import turtle\ndef show_stars(n):\n    for i in range(n):\n        turtle.____()\n        turtle.fd(100)\n        turtle.pd()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '挪完落笔',
      code: 'import turtle\ndef show_stars(n):\n    for i in range(n):\n        turtle.pu()\n        turtle.fd(100)\n        turtle.____()',
      answers: ['pd'], hint: '落笔的两个字母' },
    { ask: '每颗星 50',
      code: 'import turtle\ndef star(size):\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)\nstar(____)\nturtle.done()',
      answers: ['50'], hint: '题目里写的 50' },
    { ask: '从 (-100, -50) 开始',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, -50)\nturtle.pd()',
      answers: ['-100'], hint: '负数，带减号' }
  ],

  program: {
    title: '中举人：画两颗金星',
    note: '点执行会从左边开始，画两颗金色的五角星，每颗之间隔 100。\n把最后的 show_stars(2) 改成 1 或 3，就是秀才或探花的画面。',
    code: 'import turtle\ndef star(size):\n    turtle.color("gold")\n    turtle.width(3)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)\ndef show_stars(n):\n    turtle.pu()\n    turtle.goto(-100, -50)\n    turtle.pd()\n    for i in range(n):\n        star(50)\n        turtle.pu()\n        turtle.fd(100)\n        turtle.pd()\nshow_stars(2)\nturtle.done()'
  }
};
