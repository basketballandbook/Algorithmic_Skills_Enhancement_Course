/* 进阶篇 第 19 课 · 探花：画三颗星 —— 全局第 139 课 */
window.LESSON_139 = {
  id: 'L139',
  g: 139,
  no: '进阶篇 第 19 课',
  title: '探花：画三颗星',
  desc: 'show_stars(x, n) 指定起点',
  animal: 'goldchick',
  teach: {
  pages: [
      {
        t: '三颗星要排得好看',
        p: [
          '两颗星时，起点写死 -100 正好。',
          '但三颗星如果还从 -100 开始，<b>整排会偏右</b> —— 最后一颗跑到画布外了。',
          '所以要让它知道「<b>从哪开始</b>」—— 加一个参数 x。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <g fill="#ffd84d" stroke="#e8a600" stroke-width="3" stroke-linejoin="round">
        <g transform="translate(60,50) scale(0.66)"><path d="M0 -42 L12 -13 L43 -12 L19 7 L27 37 L0 19 L-27 37 L-19 7 L-43 -12 L-12 -13 Z"/></g>
        <g transform="translate(140,50) scale(0.66)"><path d="M0 -42 L12 -13 L43 -12 L19 7 L27 37 L0 19 L-27 37 L-19 7 L-43 -12 L-12 -13 Z"/></g>
        <g transform="translate(220,50) scale(0.66)"><path d="M0 -42 L12 -13 L43 -12 L19 7 L27 37 L0 19 L-27 37 L-19 7 L-43 -12 L-12 -13 Z"/></g>
      </g>
      <text x="24" y="98" font-size="10" font-weight="800" fill="#b37f00">从 x 开始，每颗隔 100</text>
    </svg>`,
        note: '起点也变成参数了'
      },
      {
        t: '写法：def show_stars(x, n):',
        p: [
          '<b><code>x</code></b> —— 从哪开始（横坐标）',
          '<b><code>n</code></b> —— 画几颗',
          '里面：<b><code>goto(x, -50)</code></b> 跳到起点，然后循环 n 次。',
          '<b>两个参数，一个管位置，一个管数量 —— 正好是两件不同的事。</b>'
        ],
        tip: '参数多的时候，一个参数管一件事，别混。'
      },
      {
        t: '起点要往左移',
        p: [
          '每颗星间距 100，所以<b>一排的总宽度大约是 颗数 × 100</b>。',
          '<b>一颗</b>从 0 开始　　<b>两颗</b>从 -50 开始',
          '<b>三颗</b>从 -100 开始　<b>五颗</b>从 -200 开始',
          '规律：<b>起点 = -(颗数 - 1) × 100 ÷ 2</b>（近似居中）。',
          '<b>颗数越多，起点越往左。</b>'
        ],
        tip: '想让整排居中，起点就要跟着颗数变。'
      },
      {
        t: '为什么画之前要 clear()',
        p: [
          '程序里 <b><code>turtle.clear()</code></b> 出现在 show_stars 的最前面。',
          '因为如果不擦，<b>上一局的黑星、灰叉还留在画布上</b>，和新的金星混在一起。',
          '所以每次画新画面之前，先清干净。',
          '<b>「换画面先清屏」是游戏里的固定动作。</b>'
        ],
        tip: '清屏写在「画新画面」的函数最前面，最稳。'
      },
      {
        t: 'clear 之后位置会变吗',
        p: [
          '<b>不会</b> —— clear 只擦线，海龟留在原地（第 126 课）。',
          '所以 clear 之后还得 <code>goto(x, -50)</code> 跳到起点。',
          '这两句顺序是：<b>先 clear，再 goto</b>。',
          '反了也没关系（goto 不受 clear 影响），但习惯上「先擦干净再布置」。'
        ],
        tip: 'clear 不动海龟，所以每次都要自己 goto。'
      },
      {
        t: '现在这个函数完全通用了',
        p: [
          '<code>show_stars(0, 1)</code> —— 一颗，居中（秀才）',
          '<code>show_stars(-50, 2)</code> —— 两颗（举人）',
          '<code>show_stars(-100, 3)</code> —— 三颗（探花）',
          '<code>show_stars(-200, 5)</code> —— 五颗排满（状元的一部分）',
          '<b>一个函数，四档画面 —— 这就是参数化的威力。</b>',
          '<b>下一课就用它给状元画星星。</b>'
        ],
        tip: '同一件事的不同规模，都用参数解决。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十一行：show_stars 多了起点参数，先清屏再画三颗。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef star(size):\n    turtle.color("gold")\n    turtle.width(3)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)\ndef show_stars(x, n):\n    turtle.clear()\n    turtle.pu()\n    turtle.goto(x, -50)\n    turtle.pd()\n    for i in range(n):\n        star(40)\n        turtle.pu()\n        turtle.fd(100)\n        turtle.pd()\nshow_stars(-100, 3)\nturtle.done()',
        note: '<b>和上一课比，只有三处变化</b>：多了 x 参数、多了 clear、调用给了两个值。'
      },
      {
        t: '第 2~7 行：画一颗（不变）',
        code: 'def star(size):\n    turtle.color("gold")\n    turtle.width(3)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)',
        note: '和上一课完全一样。'
      },
      {
        t: '第 8~12 行：多了 clear 和 x',
        code: 'def show_stars(x, n):\n    turtle.clear()\n    turtle.pu()\n    turtle.goto(x, -50)\n    turtle.pd()',
        note: '<b>先 <code>clear()</code> 擦掉上一局的画面</b>，再 <code>goto(x, -50)</code> 跳到起点。<b>两个参数：x 起点、n 颗数。</b>'
      },
      {
        t: '这一段：循环画 n 颗 ／ 最后两行：三颗，从 -100 起',
        code: '    for i in range(n):\n        star(40)\n        turtle.pu()\n        turtle.fd(100)\n        turtle.pd()\nshow_stars(-100, 3)\nturtle.done()',
        note: '<b>画一颗、抬笔挪 100、落笔</b>，重复 n 次。<br><br><b>x = -100、n = 3</b>，正好居中画三颗。改成 <code>show_stars(-200, 5)</code> 就是五颗排满一整排。'
      }
    ]
  },

  tf: [
    { q: '函数可以接收「从哪开始」的参数 <code>x</code>。', a: true, why: 'x 是起点。' },
    { q: '三颗星从 -100 开始排。', a: true, why: '居中好看。' },
    { q: '一颗星从 0 开始。', a: true, why: '一颗就居中。' },
    { q: '循环 <code>n</code> 次就画 <code>n</code> 颗。', a: true, why: '参数决定颗数。' },
    { q: '每颗之间挪 100。', a: true, why: '隔开才看得清。' },
    { q: '画之前不用清屏。', a: false, why: '不清屏上一局的星还留着。' },
    { q: '五颗星应该从 0 开始排。', a: false, why: '五颗要更往左（-200），不然会跑出画布。' },
    { q: '<code>x</code> 参数可以不写，固定从 0 开始。', a: false, why: '不写就排不整齐。' },
    { q: '星星越多，起点越往右越好。', a: false, why: '越多越往左，才排得下。' },
    { q: '四颗从 -50 开始就行。', a: false, why: '四颗要从 -150 开始。' }
  ],

  mc: [
    { q: '函数接收 <code>x</code> 表示什么？',
      opts: ['从哪开始', '颜色'], a: 0, why: '起点横坐标。' },
    { q: '三颗星从几开始？',
      opts: ['<code>-100</code>', '<code>0</code>'], a: 0, why: '居中。' },
    { q: '一颗星从几开始？',
      opts: ['<code>0</code>', '<code>-100</code>'], a: 0, why: '一颗居中就是 0。' },
    { q: '两颗星从几开始？',
      opts: ['<code>-50</code>', '<code>50</code>'], a: 0, why: '两颗从 -50。' },
    { q: '每颗之间挪多少？',
      opts: ['<code>100</code>', '<code>10</code>'], a: 0, why: '挪 100。' },
    { q: '画之前要做什么？',
      opts: ['<code>clear</code> 清屏', '什么都不用'], a: 0, why: '清掉上一局。' },
    { q: '星星越多，起点越往哪？',
      opts: ['右', '左'], a: 1, why: '往左才排得下。' },
    { q: '四颗星从几开始？',
      opts: ['<code>-50</code>', '<code>-150</code>'], a: 1, why: '四颗从 -150。' },
    { q: '五颗星从几开始？',
      opts: ['<code>0</code>', '<code>-200</code>'], a: 1, why: '五颗从 -200。' },
    { q: '<code>x</code> 参数可以不写吗？',
      opts: ['不行', '可以'], a: 0, why: '不行：x 没有默认值，少写一个参数就会报错。' }
  ],

  fill: [
    { ask: '函数接收"从哪开始"',
      code: 'import turtle\ndef show_stars(____, n):\n    turtle.goto(x, -50)\nturtle.done()',
      answers: ['x'], hint: '一个字母' },
    { ask: '从 x 开始',
      code: 'import turtle\ndef show_stars(x, n):\n    turtle.goto(____, -50)\nturtle.done()',
      answers: ['x'], hint: '参数名' },
    { ask: '三颗星从 -100 开始',
      code: 'import turtle\ndef show_stars(x, n):\n    turtle.goto(x, -50)\nshow_stars(____, 3)\nturtle.done()',
      answers: ['-100'], hint: '负数，带减号' },
    { ask: '一颗星从 0 开始',
      code: 'import turtle\ndef show_stars(x, n):\n    turtle.goto(x, -50)\nshow_stars(____, 1)\nturtle.done()',
      answers: ['0'], hint: '一个数字' },
    { ask: '两颗星从 -50 开始',
      code: 'import turtle\ndef show_stars(x, n):\n    turtle.goto(x, -50)\nshow_stars(____, 2)\nturtle.done()',
      answers: ['-50'], hint: '负数，带减号' },
    { ask: '循环 n 次',
      code: 'import turtle\ndef show_stars(x, n):\n    for i in range(____):\n        turtle.fd(100)\nturtle.done()',
      answers: ['n'], hint: '参数名' },
    { ask: '每颗之间 100',
      code: 'import turtle\ndef show_stars(x, n):\n    for i in range(n):\n        turtle.fd(____)\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '四颗从 -150 开始',
      code: 'import turtle\ndef show_stars(x, n):\n    turtle.goto(x, -50)\nshow_stars(____, 4)\nturtle.done()',
      answers: ['-150'], hint: '负数，带减号' },
    { ask: '五颗从 -200 开始',
      code: 'import turtle\ndef show_stars(x, n):\n    turtle.goto(x, -50)\nshow_stars(____, 5)\nturtle.done()',
      answers: ['-200'], hint: '负数，带减号' },
    { ask: '画之前清屏',
      code: 'import turtle\ndef show_stars(x, n):\n    turtle.____()\n    turtle.goto(x, -50)\nturtle.done()',
      answers: ['clear'], hint: '五个字母' }
  ],

  program: {
    title: '中探花：画三颗金星',
    note: '点执行会先清屏，然后从 -100 开始画三颗金色五角星，每颗隔 100。\n把最后的 show_stars(-100, 3) 改成 (-200, 5)，就是五颗星排满一整排。',
    code: 'import turtle\ndef star(size):\n    turtle.color("gold")\n    turtle.width(3)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)\ndef show_stars(x, n):\n    turtle.clear()\n    turtle.pu()\n    turtle.goto(x, -50)\n    turtle.pd()\n    for i in range(n):\n        star(40)\n        turtle.pu()\n        turtle.fd(100)\n        turtle.pd()\nshow_stars(-100, 3)\nturtle.done()'
  }
};
