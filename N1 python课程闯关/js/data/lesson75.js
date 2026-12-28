/* 游戏篇 第 15 课 · 按空格转个方向 —— 全局第 75 课 */
window.LESSON_75 = {
  id: 'L75',
  g: 75,
  no: '游戏篇 第 15 课',
  title: '按空格转个方向',
  desc: 'n 记朝向',
  animal: 'deer',

  teach: {
    pages: [
      {
        t: '让空格一次转 90 度',
        p: [
          '前面按空格都是走路、变大变小。这次让它<b>转个方向</b>再走。',
          '麻烦在于：方向得<b>记住「现在朝哪」</b>，不然每次都转回同一个地方。',
          '办法：用一个盒子 <code>n</code> 记朝向角度。'
        ],
        demo: `<svg viewBox="0 0 320 118">
      <path d="M90 34 H210 V100 H90 Z" fill="none" stroke="#3f8a2f" stroke-width="4" stroke-linejoin="round"/>
      <path d="M210 34 m-22 0 a22 22 0 0 1 22 22" fill="none" stroke="#e8a600" stroke-width="3.5"/>
      <text x="230" y="48" font-size="10.5" font-weight="800" fill="#b37f00">每次 90°</text>
      <text x="24" y="112" font-size="10.5" font-weight="700" fill="#78907c">按四次，正好绕回起点</text>
    </svg>`,
        note: '每按一次转 90 度再走一段，四次画出正方形'
      },
      {
        t: '用 n 记朝向',
        p: [
          '<code>n = 0</code> 起头（朝右），每次按键 <code>n = n + 90</code>。',
          '于是 n 变成 90、180、270、360……<b>正是四个方向的度数</b>。',
          '这是因为 <b>90 × 4 = 360</b>，转四次就回到原方向。',
          '函数里改 n，所以要 <code>global n</code>。'
        ],
        tip: '记朝向用「累加角度」，这和 seth 的绝对角度正好配合。'
      },
      {
        t: '关键：seth 里可以写变量',
        p: [
          '以前写 <code>seth(90)</code>、<code>seth(180)</code> —— 都是写死的数字。',
          '这一课写 <b><code>turtle.seth(n)</code></b>，括号里是个变量。',
          '<b>完全合法</b> —— 因为 seth 要的是一个数字，变量里就是数字。',
          '<b>这就是让它「转起来」的关键。</b>'
        ],
        tip: '凡是能填数字的地方，都能填一个装着数字的变量。'
      },
      {
        t: '为什么四次是正方形',
        p: [
          '每次：<b>把朝向设成 n → 走 40 步</b>。',
          '第一次朝 0 度（右），第二次朝 90（上），第三次 180（左），第四次 270（下）。',
          '四条边互相垂直、长度一样 —— <b>正好是个正方形</b>，而且回到出发点。',
          '<b>第五次又朝 360 = 0 度，重新开始。</b>'
        ],
        tip: '360 和 0 是同一个方向，所以第五次等于第一次。'
      },
      {
        t: '改个数字就是另一种图形',
        p: [
          '把 <code>n = n + 90</code> 改成 <b><code>n = n + 45</code></b>：',
          '每次转 45 度，转八次回到原方向 —— <b>画出八边形</b>。',
          '改成 <b>+120</b> 就是三角形（三次）。',
          '<b>还是那句：角度 = 360 ÷ 边数。</b>'
        ],
        tip: '改一个数，换一种图形 —— 这就是参数化的魅力。'
      },
      {
        t: '不写 global 会怎样',
        p: [
          '如果去掉 <code>global n</code>，函数里的 <code>n = n + 90</code> 会创建一个<b>局部 n</b>。',
          '结果：每次都从外面的 0 开始算，n 永远是 90 —— <b>海龟只会朝上走，一直走直线。</b>',
          '程序不报错，但图形完全不对。',
          '<b>这种「看起来能跑但结果错」的 bug，是最难查的一类。</b>'
        ],
        tip: '画出来不对时，先检查 global 写了没。'
      }
    ]
  },

  walk: {
    lead: '这段程序九行：每按一次空格，朝向加 90 度，再走一段。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 0\ndef turn():\n    global n\n    n = n + 90\n    turtle.seth(n)\n    turtle.fd(40)\nturtle.onkey(turn, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>计数器 → 应用朝向 → 走</b>，三步。'
      },
      {
        t: '第 2~5 行：朝向加 90 度',
        code: 'n = 0\ndef turn():\n    global n\n    n = n + 90',
        note: 'n 从 0 开始，每次加 90。<code>global n</code> 必须有 —— <b>不然外面那个 n 永远是 0</b>。'
      },
      {
        t: '第 6、7 行：应用朝向，走一段',
        code: '    turtle.seth(n)\n    turtle.fd(40)',
        note: '<b><code>seth(n)</code> —— 括号里放变量</b>。第一次 n=90（朝上），第二次 180（朝左）…… 然后走 40 步。'
      },
      {
        t: '最后三行：绑空格，开听',
        code: 'turtle.onkey(turn, "space")\nturtle.listen()\nturtle.done()',
        note: '之后连点四次空格 —— <b>绕出一个正方形，正好回到出发点</b>。把 +90 改成 +45 就是八边形。'
      }
    ]
  },

  tf: [
    { q: '<code>n = n + 90</code> 每按一次方向转 90 度。', a: true,
      why: '累加转过的角度。' },
    { q: '<code>seth(n)</code> 是按 n 的值定朝向。', a: true,
      why: 'n 是多少就朝多少度。' },
    { q: '每次转 90 度，转四次正好回到原来的方向。', a: true,
      why: '4 × 90 = 360。' },
    { q: '转方向不用写 <code>global</code>。', a: false,
      why: '要改外面的 n，必须写。' },
    { q: '用 n 记朝向，就可以连续转下去。', a: true,
      why: 'n 一直在累加。' },
    { q: '每次转 90 度，画出来的线是直的。', a: false,
      why: '会拐弯，围成形状。' },
    { q: '<code>n = n + 90</code> 和 <code>n = n + 45</code> 只差每次转的角度。', a: true,
      why: '一个是 90 度一个是 45 度。' },
    { q: '转完再 <code>fd</code>，就会画出一段折线。', a: true,
      why: '每次方向不同。' },
    { q: '<code>seth</code> 只能写固定数字，不能写变量。', a: false,
      why: '写变量也行。' },
    { q: '这样转出来的图形一定是直线。', a: false,
      why: '会转出正方形之类的图形。' }
  ],

  mc: [
    { q: '每次转 90 度写哪句？',
      opts: ['<code>n = n + 90</code>', '<code>n = n + 45</code>'], a: 0,
      why: '加 90。' },
    { q: '按 n 定朝向用哪个指令？',
      opts: ['<code>seth</code>', '<code>fd</code>'], a: 0,
      why: 'seth 是设朝向。' },
    { q: '转方向要写 <code>global</code> 吗？',
      opts: ['不要', '要'], a: 1,
      why: '要改外面的 n。' },
    { q: '每次转 90 度，四次会回到原方向吗？',
      opts: ['会', '不会'], a: 0,
      why: '正好一圈。' },
    { q: '每次转 90 度再走，画出来是什么？',
      opts: ['直线', '正方形'], a: 1,
      why: '转四次就是方形。' },
    { q: '<code>seth</code> 里能写变量吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '转完再 <code>fd</code> 会怎么样？',
      opts: ['原地不动', '画出折线'], a: 1,
      why: '方向变了就走新方向。' },
    { q: '想每次转 45 度，改哪里？',
      opts: ['<code>n + 90</code> 里的 90', '<code>seth</code> 改成 fd'], a: 0,
      why: '改加的那个数。' },
    { q: '<code>n</code> 从几开始？',
      opts: ['<code>90</code>', '<code>0</code>'], a: 1,
      why: '从 0 开始累加。' },
    { q: '这样转四次画出的图形是？',
      opts: ['三角形', '正方形'], a: 1,
      why: '四次 90 度。' }
  ],

  fill: [
    { ask: '让函数能改外面的 n',
      code: 'import turtle\nn = 0\ndef turn():\n    ____ n\n    n = n + 90\n    turtle.seth(n)\n    turtle.fd(40)\nturtle.onkey(turn, "space")\nturtle.listen()\nturtle.done()',
      answers: ['global'], hint: '六个字母' },
    { ask: '每按一次加 90（补上符号）',
      code: 'import turtle\nn = 0\ndef turn():\n    global n\n    n = n ____ 90\n    turtle.seth(n)\nturtle.onkey(turn, "space")\nturtle.listen()\nturtle.done()',
      answers: ['+'], hint: '一个符号：加号' },
    { ask: '按 n 来定朝向',
      code: 'import turtle\nn = 0\ndef turn():\n    global n\n    n = n + 90\n    turtle.____(n)\n    turtle.fd(40)\nturtle.onkey(turn, "space")\nturtle.listen()\nturtle.done()',
      answers: ['seth'], hint: '四个字母，设朝向' },
    { ask: '每按一次转 90 度',
      code: 'import turtle\nn = 0\ndef turn():\n    global n\n    n = n + ____\n    turtle.seth(n)\nturtle.onkey(turn, "space")\nturtle.listen()\nturtle.done()',
      answers: ['90'], hint: '转多少度' },
    { ask: '按空格转',
      code: 'import turtle\nn = 0\ndef turn():\n    global n\n    n = n + 90\n    turtle.seth(n)\nturtle.onkey(turn, "____")\nturtle.listen()\nturtle.done()',
      answers: ['space'], hint: '空格的英文' },
    { ask: '每按一次转 45 度',
      code: 'import turtle\nn = 0\ndef turn():\n    global n\n    n = n + ____\n    turtle.seth(n)\nturtle.onkey(turn, "space")\nturtle.listen()\nturtle.done()',
      answers: ['45'], hint: '45 度' },
    { ask: '转完走 40 步',
      code: 'import turtle\nn = 0\ndef turn():\n    global n\n    n = n + 90\n    turtle.seth(n)\n    turtle.fd(____)\nturtle.onkey(turn, "space")\nturtle.listen()\nturtle.done()',
      answers: ['40'], hint: '题目里写的 40' },
    { ask: '屏幕出现 现在朝向 几',
      code: 'import turtle\nn = 0\ndef turn():\n    global n\n    n = n + 90\n    turtle.seth(n)\n    print("现在朝向", ____)\nturtle.onkey(turn, "space")\nturtle.listen()\nturtle.done()',
      answers: ['n'], hint: '显示哪个盒子' },
    { ask: 'n 从 0 开始',
      code: 'import turtle\nn = ____\ndef turn():\n    global n\n    n = n + 90\n    turtle.seth(n)\nturtle.onkey(turn, "space")\nturtle.listen()\nturtle.done()',
      answers: ['0'], hint: '一开始朝向几度' },
    { ask: '窗口不闪退',
      code: 'import turtle\nn = 0\ndef turn():\n    global n\n    n = n + 90\n    turtle.seth(n)\nturtle.onkey(turn, "space")\nturtle.listen()\nturtle.____()',
      answers: ['done'], hint: '四个字母' }
  ],

  program: {
    title: '每按一次空格，转 90 度再走一段',
    note: '执行后连点「空格」按钮四次 —— 海龟会绕出一个正方形，正好回到出发点。把 n + 90 改成 n + 45 就是八边形。',
    code: 'import turtle\nn = 0\ndef turn():\n    global n\n    n = n + 90\n    turtle.seth(n)\n    turtle.fd(40)\nturtle.onkey(turn, "space")\nturtle.listen()\nturtle.done()'
  }
};
