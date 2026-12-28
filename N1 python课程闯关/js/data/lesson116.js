/* 游戏篇 第 56 课 · 循环里面再放循环 —— 全局第 116 课 */
window.LESSON_116 = {
  id: 'L116',
  g: 116,
  no: '游戏篇 第 56 课',
  title: '循环里面再放循环',
  desc: '双层循环 / 点阵',
  animal: 'sandseal',

  teach: {
    pages: [
      {
        t: '一排会了，一整片呢',
        p: [
          '第 43 课画了一排，第 114 课把「一排」装进了函数。',
          '现在要画<b>一整片点阵</b> —— 比如 3 行 5 列。',
          '办法是<b>循环里面再放循环</b>：外层管行，内层管列。'
        ],
        demo: `<svg viewBox="0 0 320 100">
      <g fill="#3f8a2f">
        <circle cx="60" cy="26" r="6"/><circle cx="106" cy="26" r="6"/><circle cx="152" cy="26" r="6"/><circle cx="198" cy="26" r="6"/><circle cx="244" cy="26" r="6"/>
        <circle cx="60" cy="52" r="6"/><circle cx="106" cy="52" r="6"/><circle cx="152" cy="52" r="6"/><circle cx="198" cy="52" r="6"/><circle cx="244" cy="52" r="6"/>
        <circle cx="60" cy="78" r="6"/><circle cx="106" cy="78" r="6"/><circle cx="152" cy="78" r="6"/><circle cx="198" cy="78" r="6"/><circle cx="244" cy="78" r="6"/>
      </g>
      <text x="266" y="30" font-size="9.5" font-weight="800" fill="#78907c">3 行</text>
      <text x="258" y="94" font-size="9.5" font-weight="800" fill="#78907c">5 列</text>
    </svg>`,
        note: '3 行 × 5 列 = 15 个点'
      },
      {
        t: '双层循环：外层管行，内层管列',
        p: [
          '<b><code>for row in range(3):</code></b> —— 画 3 行',
          '<b><code>for i in range(5):</code></b> —— 每行画 5 个',
          '<b>内层循环会「整个跑完」才回到外层跑下一轮。</b>',
          '所以总数是 <b>3 × 5 = 15 个点</b> —— <b>行数乘列数</b>。'
        ],
        tip: '内层循环比外层再缩进四格，这是双层循环的标准写法。'
      },
      {
        t: '内层：画完一行五个点',
        p: [
          '内层循环体四行：<b>画点 → 抬笔 → 挪 60 → 落笔</b>',
          '这就是「画一排」的老套路（第 43 课）。',
          '五次之后，画完一行，海龟停在<b>这一行的末尾再往右 60 的位置</b>。',
          '<b>注意位置：一行画完后，海龟已经跑到行尾外面了。</b>'
        ],
        tip: '内层循环结束时，海龟在「下一格」的位置，不在行尾。'
      },
      {
        t: '外层：画完一行要「回车」',
        p: [
          '这是这一课最难的一步：<b>画完一行，得回到下一行的开头。</b>',
          '<b>① <code>bk(300)</code></b> 往回退 300 —— 正好是 5 × 60',
          '<b>② <code>rt(90)</code> 转头朝下</b>',
          '<b>③ <code>fd(60)</code> 往下挪一格</b>',
          '<b>④ <code>lt(90)</code> 转回朝右</b>',
          '于是海龟就到了「下一行的第一个位置」。'
        ],
        tip: 'bk(300) 里的 300 = 5 个点 × 60 间距，必须算对。'
      },
      {
        t: '为什么是 300',
        p: [
          '每画一个点往前走 60，五个点一共走了 <b>5 × 60 = 300</b>。',
          '所以往回退 300 就回到起点（行首）。',
          '如果写成 <code>bk(250)</code>，那每一行都会往右偏一点，点阵就歪了。',
          '<b>「退多少」= 点数 × 间距 —— 这个乘法必须对上。</b>'
        ],
        tip: '行距和列距是两回事：列距是 fd(60)，行距也是 fd(60)。'
      },
      {
        t: '为什么不用「转一圈」',
        p: [
          '你可能会想：画完一行，能不能用 <code>rt(90) fd(60) rt(90) fd(300) rt(90) fd(60) rt(90)</code> 绕一圈？',
          '可以，但太长。这一课用的是<b>「退回去 + 转两次」</b>的写法，只用了 bk 和两次转向。',
          '更聪明的写法是「<b>画完一行直接抬笔 goto 下一行起点</b>」—— 用坐标算。',
          '<b>同一件事有很多写法，选一个你看得懂的。</b>'
        ],
        tip: '能用 goto 算坐标的，就别硬绕 —— 但两种都要会读。'
      }
    ]
  },

  walk: {
    lead: '这段程序十六行：外层三行、内层五个点，画完一行退回来再往下挪。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nfor row in range(3):\n    for i in range(5):\n        turtle.dot(15)\n        turtle.pu()\n        turtle.fd(60)\n        turtle.pd()\n    turtle.pu()\n    turtle.bk(300)\n    turtle.rt(90)\n    turtle.fd(60)\n    turtle.lt(90)\n    turtle.pd()\nturtle.done()',
        note: '<b>外层循环体 = 内层循环（画一行）+ 换行六行。</b>'
      },
      {
        t: '第 2、3 行：双层循环的头',
        code: 'for row in range(3):\n    for i in range(5):',
        note: '<b>外层 3 行、内层 5 个</b>。注意 <code>for i</code> 比 <code>for row</code> <b>多缩进四格</b>。'
      },
      {
        t: '第 4~7 行：画一个点，往前走',
        code: '        turtle.dot(15)\n        turtle.pu()\n        turtle.fd(60)\n        turtle.pd()',
        note: '<b>缩进 8 格</b>（属于内层循环）。画点、抬笔、挪 60、落笔 —— 重复五次，画出一行。'
      },
      {
        t: '这一段：换行（外层循环体） ／ 收尾',
        code: '    turtle.pu()\n    turtle.bk(300)\n    turtle.rt(90)\n    turtle.fd(60)\n    turtle.lt(90)\n    turtle.pd()\nturtle.done()',
        note: '<b>缩进 4 格</b>（属于外层循环）。<b>bk(300) 退回行首</b>（5 × 60 = 300），右边转下、走 60、左转回正 —— 就到了下一行。</b><br><br>停住窗口。<b>3 行 × 5 列 = 15 个点。</b>把外层改成 range(4) 就是 20 个，但要注意画布高度够不够。'
      }
    ]
  },

  tf: [
    { q: '外层循环管画几行。', a: true,
      why: '一层管一个方向。' },
    { q: '内层循环管每行画几个。', a: true,
      why: '内层管列。' },
    { q: '4 行 5 列一共画 20 个点。', a: true,
      why: '4 × 5 = 20。' },
    { q: '每画完一行要挪到下一行的行首。', a: true,
      why: '不然会连成一条。' },
    { q: '内层循环的缩进和外层一样深。', a: false,
      why: '内层要更深四格。' },
    { q: '双层循环能做的事，单层循环一定做不到。', a: false,
      why: '单层也能做，只是“行列”这类事用双层方便得多。' },
    { q: '<code>range(3)</code> 配 <code>range(3)</code> 一共 9 个点。', a: true,
      why: '3 × 3 = 9。' },
    { q: '画完一行往回退，可以用 <code>bk</code>。', a: true,
      why: 'bk 是后退。' },
    { q: '外层循环只执行一次。', a: false,
      why: '外层执行几次，内层就整体重复几次。' },
    { q: '循环嵌套最多两层。', a: false,
      why: '能更多，只是别太深。' }
  ],

  mc: [
    { q: '外层循环管什么？',
      opts: ['画几行', '每行几个'], a: 0,
      why: '管行。' },
    { q: '内层循环管什么？',
      opts: ['画几行', '每行几个'], a: 1,
      why: '管列。' },
    { q: '4 行 5 列一共几个点？',
      opts: ['<code>9</code>', '<code>20</code>'], a: 1,
      why: '4 × 5 = 20。' },
    { q: '内层循环的缩进要怎样？',
      opts: ['比外层深四格', '和外层一样'], a: 0,
      why: '一层比一层深。' },
    { q: '画完一行怎么回行首？',
      opts: ['用 <code>fd</code> 往前走', '用 <code>bk</code> 退回去'], a: 1,
      why: 'bk 是后退。' },
    { q: '3 行 3 列一共几个点？',
      opts: ['<code>9</code>', '<code>6</code>'], a: 0,
      why: '3 × 3 = 9。' },
    { q: '外层循环执行几次，内层就执行几次吗？',
      opts: ['内层只执行一次', '内层整体重复外层次数'], a: 1,
      why: '外层几轮，内层整体几遍。' },
    { q: '双层循环最多两层吗？',
      opts: ['是', '不是'], a: 1,
      why: '能更多。' },
    { q: '点之间要挪开吗？',
      opts: ['要', '不要'], a: 0,
      why: '不挪就叠在一起。' },
    { q: '画完一行往下挪，要先转几度？',
      opts: ['<code>180</code>', '<code>90</code>'], a: 1,
      why: '直角往下。' }
  ],

  fill: [
    { ask: '画四行',
      code: 'import turtle\nfor row in range(____):\n    for i in range(5):\n        turtle.dot(15)',
      answers: ['4'], hint: '画几行' },
    { ask: '每行五个',
      code: 'import turtle\nfor row in range(4):\n    for i in range(____):\n        turtle.dot(15)',
      answers: ['5'], hint: '每行几个' },
    { ask: '点大小 15',
      code: 'import turtle\nfor row in range(4):\n    for i in range(5):\n        turtle.dot(____)',
      answers: ['15'], hint: '题目里写的 15' },
    { ask: '每个点之间 60',
      code: 'import turtle\nfor row in range(4):\n    for i in range(5):\n        turtle.dot(15)\n        turtle.fd(____)',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '每行挪 60',
      code: 'import turtle\nfor row in range(4):\n    for i in range(5):\n        turtle.dot(15)\n    turtle.rt(90)\n    turtle.fd(____)',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '从 150 开始',
      code: 'import turtle\nturtle.pu()\nturtle.goto(-150, ____)\nturtle.pd()\nfor row in range(4):\n    print(row)',
      answers: ['150'], hint: '纵坐标' },
    { ask: '每行减 60（补上符号）',
      code: 'import turtle\ny = 150\nfor row in range(4):\n    y = y ____ 60\n    print(y)',
      answers: ['-'], hint: '一个符号：减号' },
    { ask: '画三行',
      code: 'import turtle\nfor row in range(____):\n    for i in range(3):\n        turtle.dot(15)',
      answers: ['3'], hint: '画几行' },
    { ask: '三行三个',
      code: 'import turtle\nfor row in range(3):\n    for i in range(____):\n        turtle.dot(15)',
      answers: ['3'], hint: '每行几个' },
    { ask: '从左边 -150 开始',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, 0)\nturtle.pd()\nprint("ok")',
      answers: ['-150'], hint: '负数，带减号' }
  ],

  program: {
    title: '三行五列，十五个点排成一片',
    note: '点执行后会看出点阵是怎么长出来的：内层循环画完一行五个点，然后用 bk 退回行首、往下挪一格，再画下一行（整片点阵先从 y=60 开始，免得超出画布）。\n外层跑 3 次、内层跑 5 次，所以一共 3 × 5 = 15 个点（网页画布比真正的海龟窗口小，所以这里用三行）。',
    code: 'import turtle\nfor row in range(3):\n    for i in range(5):\n        turtle.dot(15)\n        turtle.pu()\n        turtle.fd(60)\n        turtle.pd()\n    turtle.pu()\n    turtle.bk(300)\n    turtle.rt(90)\n    turtle.fd(60)\n    turtle.lt(90)\n    turtle.pd()\nturtle.done()'
  }
};
