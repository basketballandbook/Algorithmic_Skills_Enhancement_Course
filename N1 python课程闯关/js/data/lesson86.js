/* 游戏篇 第 26 课 · 点一下，加一分 —— 全局第 86 课 */
window.LESSON_86 = {
  id: 'L86',
  g: 86,
  no: '游戏篇 第 26 课',
  title: '点一下，加一分',
  desc: '计分 / write / str',
  animal: 'snowbear',

  teach: {
    pages: [
      {
        t: '游戏怎么少得了分数',
        p: [
          '玩到现在还没有「成绩」。这一课加上计分：<b>点一下加一分。</b>',
          '需要三样东西配合：',
          '<b>① 一个盒子记分</b>　<b>② 点击时加一</b>　<b>③ 把分数显示出来</b>',
          '第③步有个坑 —— 分数是数字，但 write 只收文字。'
        ],
        tip: '计分是游戏的核心，这一课是它的标准做法。',
        demo: `<svg viewBox="0 0 320 102">
      <rect x="24" y="16" width="150" height="44" rx="8" fill="#24302a"/>
      <text x="38" y="44" font-size="12" font-family="Consolas,monospace" fill="#9ad863">得分：3</text>
      <text x="196" y="34" font-size="9.5" font-weight="800" fill="#78907c">点一下</text>
      <path d="M196 48 H236" stroke="#c03a34" stroke-width="3" marker-end="url(#a86)"/>
      <defs><marker id="a86" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
        <path d="M0 0 L8 4 L0 8 Z" fill="#c03a34"/></marker></defs>
      <text x="246" y="52" font-size="11" font-weight="900" fill="#c03a34">+1</text>
      <text x="24" y="82" font-size="10" font-weight="700" fill="#78907c">分数记在盒子里，用 write 写在画布上</text>
    </svg>`
      },
      {
        t: '第 1、2 步：盒子 + 加一',
        p: [
          '<code>score = 0</code> 起头（写在函数外面）。',
          '点击函数里：<b><code>global score</code></b> → <b><code>score = score + 1</code></b>',
          '这就是第 71 课学的 global + 自增，你已经在好几个程序里用过了。',
          '<b>忘了 global，分数永远是 0。</b>'
        ],
        tip: 'score 写外面，global 写里面，加一写在最后。'
      },
      {
        t: '第 3 步的坑：write 只收文字',
        p: [
          '<code>turtle.write("得分：" + score)</code> → <b>报错！</b>',
          '因为左边是文字、右边是数字，<code>+</code> 不认这种组合（第 22 课讲过）。',
          '解决：<b><code>str(score)</code></b> 把数字变成文字。',
          '<b><code>turtle.write("得分：" + str(score))</code></b> 就对了。'
        ],
        tip: '文字 + 数字 → 先 str 再拼，这是固定解法。'
      },
      {
        t: '为什么要先 clear()',
        p: [
          '程里有一句 <code>turtle.clear()</code> —— 为什么每次点击都要清屏？',
          '因为 <code>write</code> 写上去的字<b>不会自动消失</b>：',
          '你点一次写「得分：1」，再点写「得分：2」，<b>两个数字会叠在一起</b>，看起来一团糊。',
          '所以要先擦掉上一次的字，再写新的 —— <b>这就是「刷新显示」。</b>'
        ],
        tip: '要「变化的数字」，就得先擦再写。'
      },
      {
        t: 'clear 的副作用',
        p: [
          '<code>clear()</code> 会把画布上<b>所有东西</b>都擦掉，不只是文字！',
          '所以这个程序里，你之前画的点、圆全都会被擦没 —— <b>画面上只剩分数。</b>',
          '如果想要「既有画面又有分数」，就不能用 clear，得想别的办法（比如只擦文字区域，或者用 <code>undo()</code>）。',
          '<b>这是这一课设计上的取舍，你以后可以改进它。</b>'
        ],
        tip: 'clear 是「全擦」，用在只显示分数的场合最合适。'
      },
      {
        t: '分数写在哪个位置',
        p: [
          '程序里 goto 到 <b>(-170, 130)</b> —— 画布左上角附近。',
          '因为分数通常放角落，不挡中间的画。',
          '换个坐标就换个位置：右下角大概是 (140, -150)，中间上方是 (0, 150)。',
          '<b>「界面元素放角落」是个通用经验。</b>'
        ],
        tip: '分数、生命、时间—— 这些信息都放角落。'
      }
    ]
  },

  walk: {
    lead: '这段程序十三行：点一下分数加一，并把分数写在画布左上角。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nscore = 0\ndef add(x, y):\n    global score\n    score = score + 1\n    turtle.clear()\n    turtle.pu()\n    turtle.goto(-170, 130)\n    turtle.pd()\n    turtle.write("得分：" + str(score))\nturtle.onscreenclick(add)\nturtle.done()',
        note: '<b>加一 → 清屏 → 挪到角落 → 写分数</b>，四步。'
      },
      {
        t: '第 2~5 行：计分',
        code: 'score = 0\ndef add(x, y):\n    global score\n    score = score + 1',
        note: '<code>score</code> 写在外面、<code>global</code> 写在里面 —— <b>这样加一才真的改到外面那个</b>。'
      },
      {
        t: '第 6~9 行：清屏，挪到左上角',
        code: '    turtle.clear()\n    turtle.pu()\n    turtle.goto(-170, 130)\n    turtle.pd()',
        note: '<b>clear 擦掉上一次写的字</b>（不然会叠起来），然后抬笔跳到左上角、落笔准备写字。'
      },
      {
        t: '最后三行：写分数，绑点击',
        code: '    turtle.write("得分：" + str(score))\nturtle.onscreenclick(add)\nturtle.done()',
        note: '<b><code>str(score)</code> 是必须的</b> —— write 只收文字。之后连点画布，左上角的数字一次比一次大。'
      }
    ]
  },

  tf: [
    { q: '计分用 <code>score = score + 1</code>。', a: true,
      why: '点一次加一分。' },
    { q: '要把数字显示出来，得先用 <code>str</code> 变成文字。', a: true,
      why: 'write 只收文字。' },
    { q: '<code>write</code> 能把文字写在画布上。', a: true,
      why: '和 print 不同。' },
    { q: '数字和文字可以直接用 <code>+</code> 拼。', a: false,
      why: '会报错，要先 str。' },
    { q: '改外面的 <code>score</code> 要写 <code>global</code>。', a: true,
      why: '函数里改外面变量。' },
    { q: '<code>print</code> 和 <code>write</code> 都是写在画布上。', a: false,
      why: 'print 写在控制台，write 写在画布。' },
    { q: '<code>score</code> 一开始要设成 0。', a: true,
      why: '从零分开始。' },
    { q: '点击函数要收 x、y 两个参数。', a: true,
      why: '点击函数必须有两个参数。' },
    { q: '<code>write</code> 不用定位，会自动写在画布左上角。', a: false,
      why: '它写在海龟当前的位置，所以要先 goto。' },
    { q: '分数只能用 print 显示。', a: false,
      why: 'write 才能写在画布上。' }
  ],

  mc: [
    { q: '计分用什么？',
      opts: ['<code>score = score + 1</code>', '<code>score = 1</code>'], a: 0,
      why: '在原来基础上加。' },
    { q: '把数字变成文字用哪个？',
      opts: ['<code>str</code>', '<code>int</code>'], a: 0,
      why: 'str 是变成文字。' },
    { q: '在画布上写字用哪个？',
      opts: ['<code>print</code>', '<code>write</code>'], a: 1,
      why: 'write 写画布。' },
    { q: '数字和文字能直接用 <code>+</code> 拼吗？',
      opts: ['能', '不能，要先 str'], a: 1,
      why: '类型不同。' },
    { q: '改外面的 <code>score</code> 要写什么？',
      opts: ['<code>global</code>', '<code>import</code>'], a: 0,
      why: 'global。' },
    { q: '<code>print</code> 写在哪儿？',
      opts: ['画布上', '控制台'], a: 1,
      why: 'print 在控制台。' },
    { q: '一开始分数是几？',
      opts: ['<code>1</code>', '<code>0</code>'], a: 1,
      why: '从 0 开始。' },
    { q: '点击函数要几个参数？',
      opts: ['一个', '两个'], a: 1,
      why: 'x 和 y。' },
    { q: '写分数之前要怎么定位？',
      opts: ['<code>goto</code> 到位置', '不用定位'], a: 0,
      why: '不然写在海龟脚下。' },
    { q: '分数只能用 print 显示吗？',
      opts: ['是', '不是，write 也行'], a: 1,
      why: 'write 写在画布上更醒目。' }
  ],

  fill: [
    { ask: '一开始是 0 分',
      code: 'import turtle\nscore = ____\ndef add(x, y):\n    global score\n    score = score + 1\nturtle.onscreenclick(add)\nturtle.done()',
      answers: ['0'], hint: '从几分开始' },
    { ask: '让函数能改外面的 score',
      code: 'import turtle\nscore = 0\ndef add(x, y):\n    ____ score\n    score = score + 1\nturtle.onscreenclick(add)\nturtle.done()',
      answers: ['global'], hint: '六个字母' },
    { ask: '每点一次加一分',
      code: 'import turtle\nscore = 0\ndef add(x, y):\n    global score\n    score = score + ____\nturtle.onscreenclick(add)\nturtle.done()',
      answers: ['1'], hint: '加几分' },
    { ask: '屏幕出现 得分： 几',
      code: 'import turtle\nscore = 0\ndef add(x, y):\n    global score\n    score = score + 1\n    print("得分：", ____)\nturtle.onscreenclick(add)\nturtle.done()',
      answers: ['score'], hint: '显示哪个盒子' },
    { ask: '点击时执行 add',
      code: 'import turtle\nscore = 0\ndef add(x, y):\n    global score\n    score = score + 1\nturtle.____(add)\nturtle.done()',
      answers: ['onscreenclick'], hint: '十三个字母' },
    { ask: '在画布上写分数',
      code: 'import turtle\nscore = 0\ndef add(x, y):\n    global score\n    score = score + 1\n    turtle.____("得分：" + str(score))\nturtle.onscreenclick(add)\nturtle.done()',
      answers: ['write'], hint: '五个字母' },
    { ask: '把 score 转成文字',
      code: 'import turtle\nscore = 0\ndef add(x, y):\n    global score\n    score = score + 1\n    turtle.write("得分：" + ____(score))\nturtle.onscreenclick(add)\nturtle.done()',
      answers: ['str'], hint: '三个字母' },
    { ask: '每次写之前清屏',
      code: 'import turtle\nscore = 0\ndef add(x, y):\n    global score\n    score = score + 1\n    turtle.____()\n    turtle.pu()\n    turtle.goto(-200, 150)\n    turtle.pd()\n    turtle.write("得分：" + str(score))\nturtle.onscreenclick(add)\nturtle.done()',
      answers: ['clear'], hint: '擦屏的五个字母' },
    { ask: '挪到 (-200, 150)',
      code: 'import turtle\nscore = 0\ndef add(x, y):\n    global score\n    score = score + 1\n    turtle.pu()\n    turtle.goto(-200, ____)\n    turtle.pd()\nturtle.onscreenclick(add)\nturtle.done()',
      answers: ['150'], hint: '纵坐标' },
    { ask: '挪之前先抬笔',
      code: 'import turtle\nscore = 0\ndef add(x, y):\n    global score\n    score = score + 1\n    turtle.____()\n    turtle.goto(-200, 150)\n    turtle.pd()\nturtle.onscreenclick(add)\nturtle.done()',
      answers: ['pu'], hint: '抬笔的两个字母' }
  ],

  program: {
    title: '点一下加一分，分数写在画布左上角',
    note: '执行后连点画布 —— 左上角的「得分：」数字一次比一次大（程序里写在 (-170, 130) 的位置）。注意 str(score)：write 只收文字，数字必须先变成文字才能用 + 拼上去。',
    code: 'import turtle\nscore = 0\ndef add(x, y):\n    global score\n    score = score + 1\n    turtle.clear()\n    turtle.pu()\n    turtle.goto(-170, 130)\n    turtle.pd()\n    turtle.write("得分：" + str(score))\nturtle.onscreenclick(add)\nturtle.done()'
  }
};
