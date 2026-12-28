/* 游戏篇 第 24 课 · 点一下转个方向 —— 全局第 84 课 */
window.LESSON_84 = {
  id: 'L84',
  g: 84,
  no: '游戏篇 第 24 课',
  title: '点一下转个方向',
  desc: '点击 + seth(n)',
  animal: 'otter',

  teach: {
  pages: [
      {
        t: '点一下，转 90 度',
        p: [
          '第 75 课做过「按空格转方向」：计数器记朝向、seth 应用、然后走。',
          '现在换成点击 —— <b>函数体又是一个字都不用改</b>。',
          '只用换绑定和函数参数。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <path d="M100 40 H200 V100 H100 Z" fill="none" stroke="#3f8a2f" stroke-width="4" stroke-linejoin="round"/>
      <path d="M200 40 m-20 0 a20 20 0 0 1 20 20" fill="none" stroke="#e8a600" stroke-width="3.5"/>
      <text x="212" y="52" font-size="10.5" font-weight="800" fill="#b37f00">每次 90°</text>
      <text x="24" y="112" font-size="10.5" font-weight="700" fill="#78907c">点四次，正好绕回起点</text>
    </svg>`,
        note: '点四次转一圈，画出一个正方形'
      },
      {
        t: '要改的两处',
        p: [
          '<b>① 绑定</b>：<code>turtle.onkey(turn, "space")</code> → <b><code>turtle.onscreenclick(turn)</code></b>',
          '<b>② 函数</b>：<code>def turn():</code> → <b><code>def turn(x, y):</code></b>',
          '函数体（<code>global n</code>、<code>n = n + 90</code>、<code>seth(n)</code>、<code>fd(40)</code>）<b>完全不动</b>。',
          '<b>「换触发方式，不换做的事」—— 这次又验证了一遍。</b>'
        ],
        tip: '凡是「按空格做 X」，都能改成「点一下做 X」。'
      },
      {
        t: '为什么四次是正方形',
        p: [
          '每次点击：<b>朝向加 90 度 → 按新朝向走 40 步</b>。',
          '四次累积 <b>90 × 4 = 360 度</b>，正好绕一圈回到起始方向。',
          '四条边互相垂直、长度相同 —— <b>正方形</b>，而且回到出发点。',
          '<b>这就是第 41 课那个公式：次数 × 转角 = 360。</b>'
        ],
        tip: '点几次、转多少度，决定了画出什么图形。'
      },
      {
        t: '改成 45 度会怎样',
        p: [
          '<code>n = n + 45</code> → 每次转 45 度，<b>点八次</b>才转满 360 —— 画出八边形。',
          '<code>n = n + 120</code> → 每次 120 度，<b>点三次</b>画出三角形。',
          '<code>n = n + 60</code> → 六次，六边形。',
          '<b>规律不变：360 ÷ 每次的角度 = 需要点几次。</b>'
        ],
        tip: '想画什么图形，先算「360 除以几」。'
      },
      {
        t: '坑：seth 的角度会一直累加',
        p: [
          '因为 n 一直加上去（90、180、270、360、450……），<b>数值会越来越大</b>。',
          '没关系 —— <b>角度超过 360 就等于转回来了</b>（450 度 = 90 度）。',
          '所以画完正方形再点四次，会画出第二个正方形（叠在一起或者错开，看位置）。',
          '如果想让 n 归零重新开始，可以在 n 到 360 时写 <code>n = 0</code>。'
        ],
        tip: '角度不用手动归零，超过 360 自动等效。'
      },
      {
        t: '点击和按键的取舍',
        p: [
          '同样是「转方向」，用点击还是按键好？',
          '<b>点击</b>：不用记住快捷键，随便点就行 —— 但位置信息浪费了。',
          '<b>按键</b>：更符合游戏手感（一直按着）—— 但玩家得记住键。',
          '这一课的函数<b>根本没用 x、y</b> —— 说明它其实更适合做成按键。',
          '<b>选哪种输入，看「要用位置信息吗」。</b>'
        ],
        tip: '不用坐标的，用按键更自然；要用坐标的，才用点击。'
      }
    ]
  },

  walk: {
    lead: '这段程序九行：点一下，朝向加 90 度再走一段。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 0\ndef turn(x, y):\n    global n\n    n = n + 90\n    turtle.seth(n)\n    turtle.fd(40)\nturtle.onscreenclick(turn)\nturtle.done()',
        note: '和第 75 课（按空格转方向）比，<b>只有函数括号和最后一行绑定不同</b>。'
      },
      {
        t: '第 2~5 行：计数器加 90',
        code: 'n = 0\ndef turn(x, y):\n    global n\n    n = n + 90',
        note: '<code>x, y</code> 必须写（这课用不到）。<code>global n</code> 必须有。<b>每次点击 n 加 90。</b>'
      },
      {
        t: '第 6、7 行：应用朝向，走一段',
        code: '    turtle.seth(n)\n    turtle.fd(40)',
        note: '<b><code>seth(n)</code> 括号里放变量</b>，然后走 40 步。'
      },
      {
        t: '最后两行：绑点击',
        code: 'turtle.onscreenclick(turn)\nturtle.done()',
        note: '之后<b>连点四次画布</b> —— 海龟转 90 度走一段、再转 90 度走一段，四次正好绕出一个正方形，回到出发点。'
      }
    ]
  },

  tf: [
    { q: '点一下转方向，用 <code>onscreenclick</code>。', a: true,
      why: '点击绑定。' },
    { q: '每点一次 <code>n = n + 90</code>，转 90 度。', a: true,
      why: '累加角度。' },
    { q: '<code>seth(n)</code> 按 n 定朝向。', a: true,
      why: 'n 是多少就朝多少度。' },
    { q: '转方向不用写 <code>global</code>。', a: false,
      why: '要改外面的 n，必须写 global。' },
    { q: '点击函数只要一个参数。', a: false,
      why: '要 x、y 两个。' },
    { q: '点四次正好转一圈。', a: true,
      why: '4 × 90 = 360。' },
    { q: '点四次能围出一个正方形。', a: true,
      why: '每边走 40 步。' },
    { q: '点击转方向和按键转方向的函数体不一样。', a: false,
      why: '完全一样，只换了绑定。' },
    { q: '改成 <code>n + 45</code> 就转得更小，能画出八边形。', a: true,
      why: '8 × 45 = 360。' },
    { q: '点击位置的 x、y 在这一课里用来决定转多少度。', a: false,
      why: '这课没用位置，角度由 n 决定。' }
  ],

  mc: [
    { q: '每次转 90 度写哪句？',
      opts: ['<code>n = n + 90</code>', '<code>n = n + 45</code>'], a: 0,
      why: '加 90。' },
    { q: '按 n 定朝向用哪个？',
      opts: ['<code>seth</code>', '<code>fd</code>'], a: 0,
      why: 'seth 设朝向。' },
    { q: '转方向要写 <code>global</code> 吗？',
      opts: ['不要', '要'], a: 1,
      why: '要。' },
    { q: '点击函数要几个参数？',
      opts: ['一个', '两个'], a: 1,
      why: 'x 和 y。' },
    { q: '点四次转 90 度，会怎么样？',
      opts: ['正好一圈', '转两圈'], a: 0,
      why: '4 × 90 = 360。' },
    { q: '点四次画出来是什么？',
      opts: ['直线', '正方形'], a: 1,
      why: '四次 90 度。' },
    { q: '点击转方向和按键转方向的函数体一样吗？',
      opts: ['一样', '完全不同'], a: 0,
      why: '一样。' },
    { q: '改成 <code>n + 45</code> 能画出什么？',
      opts: ['八边形', '三角形'], a: 0,
      why: '8 × 45 = 360。' },
    { q: '这一课里点击的 x、y 有什么用？',
      opts: ['没用上', '决定转多少度'], a: 0,
      why: '没用上。' },
    { q: '点一下转方向要 <code>listen</code> 吗？',
      opts: ['要', '不要'], a: 1,
      why: '点击不要。' }
  ],

  fill: [
    { ask: '让函数能改外面的 n',
      code: 'import turtle\nn = 0\ndef turn(x, y):\n    ____ n\n    n = n + 90\nturtle.onscreenclick(turn)\nturtle.done()',
      answers: ['global'], hint: '六个字母' },
    { ask: '每点一次加 90（补上符号）',
      code: 'import turtle\nn = 0\ndef turn(x, y):\n    global n\n    n = n ____ 90\n    turtle.seth(n)\nturtle.onscreenclick(turn)\nturtle.done()',
      answers: ['+'], hint: '一个符号：加号' },
    { ask: '按 n 来定朝向',
      code: 'import turtle\nn = 0\ndef turn(x, y):\n    global n\n    n = n + 90\n    turtle.____(n)\nturtle.onscreenclick(turn)\nturtle.done()',
      answers: ['seth'], hint: '四个字母' },
    { ask: '每点一次转 90 度',
      code: 'import turtle\nn = 0\ndef turn(x, y):\n    global n\n    n = n + ____\n    turtle.seth(n)\nturtle.onscreenclick(turn)\nturtle.done()',
      answers: ['90'], hint: '转多少度' },
    { ask: '点击时执行 turn',
      code: 'import turtle\nn = 0\ndef turn(x, y):\n    global n\n    n = n + 90\nturtle.____(turn)\nturtle.done()',
      answers: ['onscreenclick'], hint: '十三个字母' },
    { ask: '每点一次转 45 度',
      code: 'import turtle\nn = 0\ndef turn(x, y):\n    global n\n    n = n + ____\n    turtle.seth(n)\nturtle.onscreenclick(turn)\nturtle.done()',
      answers: ['45'], hint: '45 度' },
    { ask: '转完走 40 步',
      code: 'import turtle\nn = 0\ndef turn(x, y):\n    global n\n    n = n + 90\n    turtle.seth(n)\n    turtle.fd(____)\nturtle.onscreenclick(turn)\nturtle.done()',
      answers: ['40'], hint: '题目里写的 40' },
    { ask: '屏幕出现 现在朝向 几',
      code: 'import turtle\nn = 0\ndef turn(x, y):\n    global n\n    n = n + 90\n    turtle.seth(n)\n    print("现在朝向", ____)\nturtle.onscreenclick(turn)\nturtle.done()',
      answers: ['n'], hint: '显示哪个盒子' },
    { ask: 'n 从 0 开始',
      code: 'import turtle\nn = ____\ndef turn(x, y):\n    global n\n    n = n + 90\n    turtle.seth(n)\nturtle.onscreenclick(turn)\nturtle.done()',
      answers: ['0'], hint: '一开始几度' },
    { ask: '窗口不闪退',
      code: 'import turtle\nn = 0\ndef turn(x, y):\n    global n\n    n = n + 90\nturtle.onscreenclick(turn)\nturtle.____()',
      answers: ['done'], hint: '四个字母' }
  ],

  program: {
    title: '在画布上点四次，转出一个正方形',
    note: '执行后连着点画布四次 —— 每点一次海龟转 90 度再走 40 步，四次正好绕出一个正方形，回到出发点。位置 x、y 这课用不上，但参数必须写。',
    code: 'import turtle\nn = 0\ndef turn(x, y):\n    global n\n    n = n + 90\n    turtle.seth(n)\n    turtle.fd(40)\nturtle.onscreenclick(turn)\nturtle.done()'
  }
};
