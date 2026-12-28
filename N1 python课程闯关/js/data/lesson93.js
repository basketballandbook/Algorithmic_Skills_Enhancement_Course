/* 游戏篇 第 33 课 · 随机换个颜色 —— 全局第 93 课 */
window.LESSON_93 = {
  id: 'L93',
  g: 93,
  no: '游戏篇 第 33 课',
  title: '随机换个颜色',
  desc: '抽编号 + if 定色 + 随机位置',
  animal: 'mintcat',

  teach: {
    pages: [
      {
        t: '颜色和位置一起随机',
        p: [
          '第 52 课做过「随机颜色」，第 92 课做过「随机位置」。',
          '这一课<b>把两样合起来</b>：每按一下，颜色变、位置也变。',
          '做法就是把两段代码<b>放进同一个函数</b>里。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <rect x="24" y="12" width="272" height="82" rx="8" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
      <g>
        <circle cx="72" cy="40" r="9" fill="#e5322d"/>
        <circle cx="150" cy="70" r="9" fill="#1e6fd9"/>
        <circle cx="232" cy="38" r="9" fill="#3ea62d"/>
        <circle cx="110" cy="82" r="9" fill="#f08c00"/>
      </g>
      <text x="24" y="106" font-size="10" font-weight="700" fill="#78907c">颜色随机、位置也随机</text>
    </svg>`,
        note: '每次点都不一样：颜色变、位置也变'
      },
      {
        t: '第一段：抽编号定颜色',
        p: [
          '<code>n = random.randint(1, 4)</code> 抽编号',
          '然后 <code>if n == 1: red</code> / <code>elif n == 2: blue</code> … 一路对应',
          '这就是第 52 课那一套，<b>原封不动搬进来</b>。',
          '<b>四种颜色，所以抽 1~4。</b>'
        ],
        tip: '范围写几，下面就得有几路 —— 这是老规矩。'
      },
      {
        t: '第二段：抽坐标定位置',
        p: [
          '<code>x = random.randint(-140, 140)</code>',
          '<code>y = random.randint(-100, 100)</code>',
          '然后 <code>pu → goto → pd → dot</code>。',
          '这就是第 92 课那一套。<b>两段拼起来，就是这一课。</b>'
        ],
        tip: '新东西不是「怎么写」，而是「怎么拼」。'
      },
      {
        t: '关键：两段都要写在函数里',
        p: [
          '如果只把「跳过去」写在函数里，坐标抽在外面：',
          '<b>位置永远不变，只有颜色在变。</b>',
          '反过来只把坐标写里面：<b>位置在变，颜色永远一样。</b>',
          '<b>想让哪一个变，就得把它写进函数里。</b>',
          '<b>「谁写进函数，谁每次都变」—— 一句话说清这一章。</b>'
        ],
        tip: '这是整章最重要的一句，判断题也爱考。'
      },
      {
        t: '顺序有讲究吗',
        p: [
          '顺序是：<b>抽编号 → 定颜色 → 抽坐标 → 跳 → 画点。</b>',
          '「定颜色」必须在「画点」之前 —— 否则点上的是旧颜色。',
          '「跳过去」和「定颜色」的先后无所谓。',
          '<b>规律还是那句：设置在前，动作在后。</b>'
        ],
        tip: 'color 一定在 dot 前面，这一条永不变。'
      },
      {
        t: '这就是「随机撒点」的完整版',
        p: [
          '把这一课的函数放进一个循环，就是第 53 课的「撒一把点」；',
          '放在按键里，就是这一课的「按一下撒一个」。',
          '<b>同一段逻辑，换个触发方式，就是另一个游戏。</b>',
          '后面第 93 课「小画板」、第 119 课「拼成画板」，用的都是这一套。'
        ],
        tip: '逻辑不变、触发变 —— 这是复用代码的思路。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十行：每按一次空格，就把颜色和位置都换一遍，画一个点。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\ndef paint():\n    n = random.randint(1, 4)\n    if n == 1:\n        turtle.color("red")\n    elif n == 2:\n        turtle.color("blue")\n    elif n == 3:\n        turtle.color("green")\n    else:\n        turtle.color("orange")\n    x = random.randint(-140, 140)\n    y = random.randint(-100, 100)\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(24)\nturtle.onkey(paint, "space")\nturtle.listen()\nturtle.done()',
        note: '函数里分两段：<b>定颜色</b>（前九行）+ <b>定位置并画</b>（后六行）。'
      },
      {
        t: '第 4~12 行：抽编号，一路定颜色',
        code: '    n = random.randint(1, 4)\n    if n == 1:\n        turtle.color("red")',
        note: '<b>抽 1~4，四路对应四种颜色</b>，最后 else 兜住橙色。'
      },
      {
        t: '第 13~15 行：抽一对坐标',
        code: '    x = random.randint(-140, 140)\n    y = random.randint(-100, 100)',
        note: '<b>范围以 0 为中心</b>，所以能铺满整个画布。'
      },
      {
        t: '这一段：跳过去画点 ／ 绑空格，开听',
        code: '    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(24)\nturtle.onkey(paint, "space")\nturtle.listen()\nturtle.done()',
        note: '抬笔 → 跳 → 落笔 → 画点。<br><br>之后连点空格 —— <b>每次颜色、位置都不同，永远不重复。</b>'
      }
    ]
  },

  tf: [
    { q: '随机换颜色的思路是抽编号 + if 对应颜色。', a: true,
      why: '先抽后对应。' },
    { q: '<code>randint(1, 4)</code> 对应四种颜色。', a: true,
      why: '四个编号四种色。' },
    { q: '抽到编号之外的走 else。', a: true,
      why: 'else 兜底。' },
    { q: '想让每次按都换色，<code>randint</code> 要写在函数里。', a: true,
      why: '函数里每次都执行。' },
    { q: '颜色确定后就不能再随机位置了。', a: false,
      why: '两件事能同时做。' },
    { q: '随机颜色不需要 <code>import random</code>。', a: false,
      why: '要导入。' },
    { q: '<code>color("red")</code> 把笔设成红色。', a: true,
      why: 'color 换颜色。' },
    { q: '抽到的编号 n 不影响颜色。', a: false,
      why: '颜色正是由 n 决定的。' },
    { q: '随机颜色和随机位置可以写在同一个函数里。', a: true,
      why: '都能写。' },
    { q: '每次按空格颜色都一样。', a: false,
      why: '每次重新抽。' }
  ],

  mc: [
    { q: '随机换色的思路是什么？',
      opts: ['抽编号再 if 对应', '直接写颜色名'], a: 0,
      why: '抽编号。' },
    { q: '<code>randint(1, 4)</code> 对应几种颜色？',
      opts: ['4 种', '3 种'], a: 0,
      why: '四个编号。' },
    { q: '抽到 1 用什么颜色？',
      opts: ['<code>blue</code>', '<code>red</code>'], a: 1,
      why: '1 号是红。' },
    { q: '<code>randint</code> 写在哪才能每次都变？',
      opts: ['函数里', '函数外面'], a: 0,
      why: '函数里每按一次都跑。' },
    { q: '随机颜色要 <code>import random</code> 吗？',
      opts: ['不要', '要'], a: 1,
      why: '要。' },
    { q: '随机颜色和随机位置能同用吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '抽到的编号 n 影响颜色吗？',
      opts: ['不影响', '影响'], a: 1,
      why: '颜色由 n 定。' },
    { q: '每次按空格颜色一样吗？',
      opts: ['一样', '可能不同'], a: 1,
      why: '随机的。' },
    { q: '抽到编号外的走哪条？',
      opts: ['<code>else</code>', '<code>elif</code>'], a: 0,
      why: 'else 兜底。' },
    { q: '<code>color(...)</code> 改的是什么？',
      opts: ['笔的颜色', '笔的粗细'], a: 0,
      why: 'color 是颜色。' }
  ],

  fill: [
    { ask: '抽 1 到 4',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['4'], hint: '几种颜色' },
    { ask: '1 号是红色',
      code: 'import turtle\nimport random\nn = random.randint(1, 4)\nif n == 1:\n    turtle.color("____")',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '2 号是蓝色',
      code: 'import turtle\nimport random\nn = random.randint(1, 4)\nif n == 1:\n    turtle.color("red")\nelif n == ____:\n    turtle.color("blue")',
      answers: ['2'], hint: '蓝色是几号' },
    { ask: '3 号是绿色',
      code: 'import turtle\nimport random\nn = random.randint(1, 4)\nif n == 1:\n    turtle.color("red")\nelif n == 2:\n    turtle.color("blue")\nelif n == 3:\n    turtle.color("____")',
      answers: ['green'], hint: '只要引号里的字' },
    { ask: '换颜色',
      code: 'import turtle\nimport random\nn = random.randint(1, 4)\nif n == 1:\n    turtle.____("red")',
      answers: ['color'], hint: '五个字母' },
    { ask: 'x 是 -150 到 150',
      code: 'import random\nx = random.randint(-150, ____)\ny = random.randint(-150, 150)',
      answers: ['150'], hint: '正数那头' },
    { ask: 'y 也是 -150 到 150',
      code: 'import random\nx = random.randint(-150, 150)\ny = random.randint(-150, ____)',
      answers: ['150'], hint: '正数那头' },
    { ask: '点一个大小 20 的点',
      code: 'import random\nimport turtle\nx = random.randint(-150, 150)\ny = random.randint(-150, 150)\nturtle.pu()\nturtle.goto(x, y)\nturtle.pd()\nturtle.dot(____)\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '跳之前先抬笔',
      code: 'import random\nimport turtle\nx = random.randint(-150, 150)\ny = random.randint(-150, 150)\nturtle.____()\nturtle.goto(x, y)\nturtle.pd()\nturtle.done()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '屏幕出现 颜色号 几',
      code: 'import random\nn = random.randint(1, 4)\nprint("颜色号", ____)',
      answers: ['n'], hint: '显示哪个盒子' }
  ],

  program: {
    title: '按空格：随机颜色 + 随机位置画一个点',
    note: '执行后连点「空格」按钮 —— 每次点都换一种颜色、换一个位置。颜色和位置都在函数里重新抽，所以永远不重复。',
    code: 'import random\nimport turtle\ndef paint():\n    n = random.randint(1, 4)\n    if n == 1:\n        turtle.color("red")\n    elif n == 2:\n        turtle.color("blue")\n    elif n == 3:\n        turtle.color("green")\n    else:\n        turtle.color("orange")\n    x = random.randint(-140, 140)\n    y = random.randint(-100, 100)\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(24)\nturtle.onkey(paint, "space")\nturtle.listen()\nturtle.done()'
  }
};
