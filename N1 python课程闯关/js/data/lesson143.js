/* 进阶篇 第 23 课 · 随机画几个点 —— 全局第 143 课 */
window.LESSON_143 = {
  id: 'L143',
  g: 143,
  no: '进阶篇 第 23 课',
  title: '随机画几个点',
  desc: '看图数数的出题部分',
  animal: 'lavrabbit',
  teach: {
  pages: [
      {
        t: '新游戏：看图数数',
        p: [
          '接下来做一个新游戏：<b>屏幕上随机出现几个点，你来数。</b>',
          '第一步只是<b>出题</b>：随机画 1~5 个点。',
          '看着简单，但有两个地方要想清楚：<b>抽几个</b>、<b>从哪开始排</b>。'
        ],
        demo: `<svg viewBox="0 0 320 96">
      <g fill="#3f8a2f">
        <circle cx="80" cy="44" r="20"/><circle cx="160" cy="44" r="20"/><circle cx="240" cy="44" r="20"/>
      </g>
      <text x="24" y="88" font-size="10.5" font-weight="700" fill="#78907c">这一次画了 3 个，下次可能是 1 个、5 个</text>
    </svg>`,
        note: '随机的个数，让你数'
      },
      {
        t: '第一步：抽个数',
        p: [
          '<b><code>n = random.randint(1, 5)</code></b>',
          '<b>从 1 开始，不是 0</b> —— 因为「画 0 个点」没法让人数。',
          '<b>范围是 1~5</b>：太少没意思，太多数起来累。',
          '<b>「出题范围」要考虑难度</b> —— 1~5 是幼儿园水平，改成 1~10 就难了。'
        ],
        tip: '出题范围决定了游戏难度，这是设计问题不是技术问题。'
      },
      {
        t: '第二步：从哪开始排',
        p: [
          '要点排成一行，得先<b>跳到起点</b>：<code>pu()</code> → <code>goto(-100, 0)</code> → <code>pd()</code>',
          '为什么是 <b>-100</b>？因为每点间距 80：',
          '<b>五个点占的位置：-100、-20、60、140、220</b>',
          '最后一颗在 220，<b>正好在画布范围内</b>（右边界 362）。',
          '<b>起点和间距要一起算，别让点跑出画布。</b>'
        ],
        tip: '五个点 × 80 间距 = 400 的宽度，从 -100 开始正好。'
      },
      {
        t: '第三步：循环画 n 个',
        p: [
          '<b><code>for i in range(n):</code></b> —— 画 n 个',
          '循环体：<b><code>dot(40)</code></b> 画点 → <b><code>pu()</code></b> 抬笔 → <b><code>fd(80)</code></b> 挪 → <b><code>pd()</code></b> 落笔',
          '<b>这就是第 43 课「画一排」的套路，一直用到这儿。</b>',
          'n 是从 1 到 5，所以画 1 到 5 个点。'
        ],
        tip: '「画一排」的骨架：画 → 抬 → 挪 → 落。'
      },
      {
        t: '为什么要 print 画了几个',
        p: [
          '程序里有 <b><code>print("画", n, "个点")</code></b>。',
          '这不是给玩家看的 —— 是<b>给你（做游戏的人）核对用的</b>。',
          '因为屏幕上点数太多时，你自己也数不清，<b>得靠这个数字验证画面对不对</b>。',
          '<b>调试信息就是给做游戏的人看的。</b>'
        ],
        tip: '玩家看画面，你看 print —— 各看各的。'
      },
      {
        t: '这就是「出题」和「判题」分离',
        p: [
          '这一课只做「出题」（画点）。',
          '下一课才加「判题」（问几个、比一比）。',
          '<b>为什么不一次做完？</b>因为<b>分开测试更容易</b>：',
          '先确认「每次画的点数和 print 的一致」，再加判题逻辑。',
          '<b>「先做一半，确认对了再做另一半」—— 这是最稳的开发方式。</b>'
        ],
        tip: '能做小步验证，就别一口气写一大段。'
      }
    ]
  },

  walk: {
    lead: '这段程序十三行：抽 1~5，从 -100 开始，循环画那么多个点。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nn = random.randint(1, 5)\nprint("画", n, "个点")\nturtle.pu()\nturtle.goto(-100, 0)\nturtle.pd()\nfor i in range(n):\n    turtle.dot(40)\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\nturtle.done()',
        note: '<b>抽个数 → 跳到起点 → 循环画</b>。'
      },
      {
        t: '第 3、4 行：抽 1~5，报个数',
        code: 'n = random.randint(1, 5)\nprint("画", n, "个点")',
        note: '<b>最少 1 个</b>（0 个没法数）。print 是给做游戏的人核对的。'
      },
      {
        t: '第 5~7 行：跳到起点',
        code: 'turtle.pu()\nturtle.goto(-100, 0)\nturtle.pd()',
        note: '<b>抬笔跳到 (-100, 0)</b> —— 左边开始，y 是 0（中间高度）。'
      },
      {
        t: '这一段：画一排 ／ 收尾',
        code: 'for i in range(n):\n    turtle.dot(40)\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\nturtle.done()',
        note: '<b>画点（直径 40）→ 抬笔 → 挪 80 → 落笔。</b>重复 n 次，就画 n 个点。<br><br>停住窗口。每次重跑，点数和位置都不同 —— 但<b>点数一定和 print 说的一致</b>。'
      }
    ]
  },

  tf: [
    { q: '点的个数是 <code>randint(1, 5)</code>。', a: true, why: '一到五。' },
    { q: '最少一个点，所以从 1 开始抽。', a: true, why: '一个都没有就不好玩了。' },
    { q: '循环 <code>n</code> 次就画 <code>n</code> 个点。', a: true, why: '参数就是个数。' },
    { q: '点的大小用 <code>dot(40)</code>。', a: true, why: '40 的直径。' },
    { q: '点之间挪 80。', a: true, why: '隔开才数得清。' },
    { q: '点之间不用抬笔。', a: false, why: '不抬笔会连出一条线。' },
    { q: '从 0 开始画最好看。', a: false, why: '从 -100 开始才居中。' },
    { q: '<code>dot</code> 里是半径。', a: false, why: 'dot 里是直径。' },
    { q: '抽到 0 也合法。', a: false, why: '最小是 1。' },
    { q: '挪完不用落笔。', a: false, why: '不落笔后面画不出来。' }
  ],

  mc: [
    { q: '点的个数怎么抽？',
      opts: ['<code>randint(1, 5)</code>', '<code>randint(0, 5)</code>'], a: 0, why: '最少一个。' },
    { q: '最少画几个点？',
      opts: ['<code>1</code>', '<code>0</code>'], a: 0, why: '最少一个。' },
    { q: '循环几次？',
      opts: ['<code>n</code>', '<code>5</code>'], a: 0, why: '画 n 个。' },
    { q: '点多大？',
      opts: ['<code>40</code>', '<code>4</code>'], a: 0, why: '40。' },
    { q: '点之间挪多少？',
      opts: ['<code>80</code>', '<code>8</code>'], a: 0, why: '80。' },
    { q: '点之间要抬笔吗？',
      opts: ['要', '不要'], a: 0, why: '不抬会连线。' },
    { q: '从 0 开始画最好吗？',
      opts: ['是', '不是'], a: 1, why: '从 -100 才居中。' },
    { q: '<code>dot</code> 里是半径吗？',
      opts: ['是', '不是'], a: 1, why: '是直径。' },
    { q: '抽到 0 合法吗？',
      opts: ['合法', '不合法'], a: 1, why: '最小 1。' },
    { q: '挪完要落笔吗？',
      opts: ['不要', '要'], a: 1, why: '要落笔。' }
  ],

  fill: [
    { ask: '抽 1 到 5',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['5'], hint: '最多几个' },
    { ask: '最少一个点',
      code: 'import random\nn = random.randint(____, 5)\nprint(n)',
      answers: ['1'], hint: '最少几个' },
    { ask: '循环 n 次',
      code: 'import turtle\nimport random\nn = random.randint(1, 5)\nfor i in range(____):\n    turtle.dot(40)',
      answers: ['n'], hint: '盒子名' },
    { ask: '点大小 40',
      code: 'import turtle\nturtle.dot(____)',
      answers: ['40'], hint: '题目里写的 40' },
    { ask: '每个点之间 80',
      code: 'import turtle\nfor i in range(3):\n    turtle.dot(40)\n    turtle.fd(____)',
      answers: ['80'], hint: '题目里写的 80' },
    { ask: '从 -100 开始',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, 0)\nturtle.pd()',
      answers: ['-100'], hint: '负数，带减号' },
    { ask: '跳之前抬笔',
      code: 'import turtle\nturtle.____()\nturtle.goto(-100, 0)\nturtle.pd()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '点之间不要拖线',
      code: 'import turtle\nfor i in range(3):\n    turtle.dot(40)\n    turtle.____()\n    turtle.fd(80)\n    turtle.pd()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '挪完落笔',
      code: 'import turtle\nfor i in range(3):\n    turtle.dot(40)\n    turtle.pu()\n    turtle.fd(80)\n    turtle.____()',
      answers: ['pd'], hint: '落笔的两个字母' },
    { ask: '窗口不闪退',
      code: 'import turtle\nturtle.dot(40)\nturtle.____()',
      answers: ['done'], hint: '四个字母' }
  ],

  program: {
    title: '随机画几个点（1 到 5 个）',
    note: '点执行会随机画 1 到 5 个绿点，控制台会告诉你画了几个。\n这就是「看图数数」游戏的出题部分 —— 下一课让你来数。',
    code: 'import random\nimport turtle\nn = random.randint(1, 5)\nprint("画", n, "个点")\nturtle.pu()\nturtle.goto(-100, 0)\nturtle.pd()\nfor i in range(n):\n    turtle.dot(40)\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\nturtle.done()'
  }
};
