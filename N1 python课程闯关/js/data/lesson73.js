/* 游戏篇 第 13 课 · 按空格换颜色 —— 全局第 73 课 */
window.LESSON_73 = {
  id: 'L73',
  g: 73,
  no: '游戏篇 第 13 课',
  title: '按空格换颜色',
  desc: '计数 + if / elif',
  animal: 'sheep',

  teach: {
  pages: [
      {
        t: '按一下换一种颜色',
        p: [
          '这一课做一件好玩的事：<b>按一下空格，笔就换一种颜色</b> —— 红、蓝、绿、然后又回到红。',
          '它需要三样东西配合：<b>一个计数器</b>（记第几次）+ <b>if 挑颜色</b> + <b>归零重来</b>。',
          '这是游戏里「循环切换」的标准做法。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <circle cx="70" cy="42" r="15" fill="#e5322d"/>
      <text x="88" y="24" font-size="10" font-weight="800" fill="#78907c">n=1</text>
      <circle cx="150" cy="42" r="15" fill="#1e6fd9"/>
      <text x="168" y="24" font-size="10" font-weight="800" fill="#78907c">n=2</text>
      <circle cx="230" cy="42" r="15" fill="#3ea62d"/>
      <text x="248" y="24" font-size="10" font-weight="800" fill="#78907c">n=3</text>
      <path d="M250 66 q-90 34 -180 0" fill="none" stroke="#a8b8a6" stroke-width="2.5" marker-end="url(#a73)"/>
      <defs><marker id="a73" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
        <path d="M0 0 L8 4 L0 8 Z" fill="#a8b8a6"/></marker></defs>
      <text x="120" y="98" font-size="10" font-weight="700" fill="#78907c">第三个之后回到第一个</text>
    </svg>`,
        note: '红 → 蓝 → 绿 → 又回红，转圈换'
      },
      {
        t: '第一步：用 n 记「第几次」',
        p: [
          '<code>n = 0</code> 起头，每次按键 <code>n = n + 1</code>。',
          '于是第一次按 n 变成 1，第二次 2，第三次 3……',
          '<b>n 就是「这是第几次按」的编号</b>，用它来挑颜色。',
          '函数里改 n，所以要 <code>global n</code>。'
        ],
        tip: '计数器和颜色没关系，但它能当「查表用的编号」。'
      },
      {
        t: '第二步：if 按编号挑颜色',
        p: [
          '<code>if n == 1: color("red")</code>',
          '<code>elif n == 2: color("blue")</code>',
          '<code>else: color("green")</code>',
          '这就是第 52 课学过的「抽编号 + 查表」，只是编号不是随机抽的，而是<b>自己数出来的</b>。'
        ],
        tip: '查表的思路不变：编号 → 一路对应下去。'
      },
      {
        t: '第三步：最关键 —— 归零',
        p: [
          '如果只有前两步，n 会一直加上去：4、5、6……那 else 之后永远都是绿色。',
          '所以在 <code>else</code> 里面加一句 <b><code>n = 0</code></b>：',
          '<b>换到第三种颜色之后，把编号清零，下一轮又从红色开始。</b>',
          '这样才真正「转圈」：红 → 蓝 → 绿 → 红 → 蓝 → 绿……'
        ],
        tip: '没有归零，就变成「前两次彩色、之后永远一个色」。'
      },
      {
        t: '归零让计数变成「循环」',
        p: [
          '这个技巧有个更一般的名字：<b>取模（求余）</b>。',
          '其实 <code>n = n % 3</code> 也能达到同样的效果（第 34 课学过 <code>%</code>）—— n 会一直是 0、1、2 循环。',
          '这一课用「归零」的写法，<b>更直白好懂</b>；取模的写法更短。',
          '两种都行，看你喜欢哪种。'
        ],
        tip: '「数到几就归零」是循环计数的土办法，非常好用。'
      },
      {
        t: '为什么函数里还要走路',
        p: [
          '注意这个函数最后还有一句 <code>turtle.fd(40)</code>。',
          '因为如果只换颜色不走路，<b>画布上什么都不会出现</b> —— 你没画任何东西。',
          '所以换完颜色要走一段，<b>才能看见这一次用的是什么颜色</b>。',
          '<b>「换色 + 画一笔」才能看到效果。</b>'
        ],
        tip: '只改设置不画东西，画面上就没有变化。'
      }
    ]
  },

  walk: {
    lead: '这段程序十三行：按空格换颜色，红蓝绿转圈，每次还画一小段线。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 0\ndef change():\n    global n\n    n = n + 1\n    if n == 1:\n        turtle.color("red")\n    elif n == 2:\n        turtle.color("blue")\n    else:\n        turtle.color("green")\n        n = 0\n    turtle.fd(40)\nturtle.onkey(change, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>计数器 → 查表 → 归零 → 画一笔</b>，四步走。'
      },
      {
        t: '第 2~5 行：计数器加一',
        code: 'n = 0\ndef change():\n    global n\n    n = n + 1',
        note: '<code>global n</code> 让函数能改外面的 n。每次按键 n 加一：1、2、3……'
      },
      {
        t: '第 6~12 行：按 n 挑颜色，第三种归零',
        code: '    if n == 1:\n        turtle.color("red")\n    elif n == 2:\n        turtle.color("blue")',
        note: 'n 是 1 就红，2 就蓝，<b>其他（也就是 3）就绿并把 n 归零</b>。归零那行藏在 else 里。',
        tip: '把 n = 0 那行删掉试试：第三次之后永远绿色，不转圈了。'
      },
      {
        t: '最后四行：画一笔，绑键',
        code: '    turtle.fd(40)\nturtle.onkey(change, "space")\nturtle.listen()\nturtle.done()',
        note: '<code>fd(40)</code> 缩进在函数里，所以每次换完色都会画一小段 —— <b>这样你才看得见颜色</b>。'
      }
    ]
  },

  tf: [
    { q: '用 n 记“换到第几次”，再用 if 对应颜色。', a: true,
      why: '计数 + 判断。' },
    { q: '<code>n = n + 1</code> 是每按一次加一。', a: true,
      why: '记次数。' },
    { q: '换到绿色之后把 n 归零，就能从头再来。', a: true,
      why: '这就是循环换色。' },
    { q: '函数里换色不用写 <code>global</code>。', a: false,
      why: '要改外面的 n，必须写。' },
    { q: '<code>elif</code> 可以用好几个。', a: true,
      why: '想分几档写几个。' },
    { q: '按一次空格会同时变三种颜色。', a: false,
      why: '一次只走一条分支。' },
    { q: '这个程序里 n 的值决定当前是什么颜色。', a: true,
      why: 'if 就是按 n 判断的。' },
    { q: '<code>done()</code> 可写可不写。', a: false,
      why: '不写窗口会闪退。' },
    { q: '监听键盘要写 <code>listen()</code>。', a: true,
      why: '不写按了没反应。' },
    { q: '换色和走路的函数不能写在同一个程序里。', a: false,
      why: '能，绑不同的键就行。' }
  ],

  mc: [
    { q: '换什么颜色由什么决定？',
      opts: ['n 的值', '按空格的速度'], a: 0,
      why: 'if 按 n 判断。' },
    { q: '每按一次 n 怎么变？',
      opts: ['减一', '加一'], a: 1,
      why: '计数往上加。' },
    { q: '换到第三种颜色后 n 要怎样？',
      opts: ['归零', '继续加'], a: 0,
      why: '归零才能循环。' },
    { q: '换色要写 <code>global</code> 吗？',
      opts: ['不要', '要'], a: 1,
      why: '要改外面的 n。' },
    { q: '按一次空格会变几种颜色？',
      opts: ['一种', '三种'], a: 0,
      why: '只走一条分支。' },
    { q: '<code>elif</code> 能写几个？',
      opts: ['只能一个', '想几个都行'], a: 1,
      why: '想分几档写几个。' },
    { q: '忘了 <code>global</code> 会怎么样？',
      opts: ['颜色不变', '报错'], a: 0,
      why: '改的是另一个 n。' },
    { q: '监听键盘用哪句？',
      opts: ['<code>listen</code>', '<code>done</code>'], a: 0,
      why: 'listen。' },
    { q: '只写 <code>onkey</code> 不写 <code>listen</code> 会怎么样？',
      opts: ['按了没反应', '正常'], a: 0,
      why: '没开听。' },
    { q: '换色的函数能和走路函数放一个程序吗？',
      opts: ['不能', '能'], a: 1,
      why: '能，绑不同键。' }
  ],

  fill: [
    { ask: '让函数能改外面的 n',
      code: 'import turtle\nn = 0\ndef change():\n    ____ n\n    n = n + 1\nturtle.onkey(change, "space")\nturtle.listen()\nturtle.done()',
      answers: ['global'], hint: '六个字母' },
    { ask: '每按一次 n 加一',
      code: 'import turtle\nn = 0\ndef change():\n    global n\n    n = n ____ 1\nturtle.onkey(change, "space")\nturtle.listen()\nturtle.done()',
      answers: ['+'], hint: '一个符号：加号' },
    { ask: 'n 是 1 时用红色',
      code: 'import turtle\nn = 0\ndef change():\n    global n\n    n = n + 1\n    if n == ____:\n        turtle.color("red")\nturtle.onkey(change, "space")\nturtle.listen()\nturtle.done()',
      answers: ['1'], hint: '第一次是几' },
    { ask: 'n 是 2 时用蓝色（补上判断词）',
      code: 'import turtle\nn = 0\ndef change():\n    global n\n    n = n + 1\n    if n == 1:\n        turtle.color("red")\n    ____ n == 2:\n        turtle.color("blue")\nturtle.onkey(change, "space")\nturtle.listen()\nturtle.done()',
      answers: ['elif'], hint: '四个字母' },
    { ask: '换到绿色后从头再来',
      code: 'import turtle\nn = 0\ndef change():\n    global n\n    n = n + 1\n    if n == 1:\n        turtle.color("red")\n    elif n == 2:\n        turtle.color("blue")\n    else:\n        turtle.color("green")\n        n = ____\nturtle.onkey(change, "space")\nturtle.listen()\nturtle.done()',
      answers: ['0'], hint: '归零写几' },
    { ask: 'n 是 1 时用红色',
      code: 'import turtle\nn = 0\ndef change():\n    global n\n    n = n + 1\n    if n == 1:\n        turtle.color("____")\nturtle.onkey(change, "space")\nturtle.listen()\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '按空格换色',
      code: 'import turtle\nn = 0\ndef change():\n    global n\n    n = n + 1\nturtle.onkey(change, "____")\nturtle.listen()\nturtle.done()',
      answers: ['space'], hint: '空格的英文' },
    { ask: '空格绑到 change 上',
      code: 'import turtle\nn = 0\ndef change():\n    global n\n    n = n + 1\nturtle.onkey(____, "space")\nturtle.listen()\nturtle.done()',
      answers: ['change'], hint: '函数叫什么' },
    { ask: '窗口不闪退',
      code: 'import turtle\nn = 0\ndef change():\n    global n\n    n = n + 1\nturtle.onkey(change, "space")\nturtle.listen()\nturtle.____()',
      answers: ['done'], hint: '四个字母' },
    { ask: '键盘管用',
      code: 'import turtle\nn = 0\ndef change():\n    global n\n    n = n + 1\nturtle.onkey(change, "space")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' }
  ],

  program: {
    title: '按空格：红 → 蓝 → 绿 → 红…',
    note: '执行后连点「空格」按钮，看画一条短线是什么颜色：第一次红、第二次蓝、第三次绿，然后又回红。n 记的是次数，if 按次数挑颜色。',
    code: 'import turtle\nn = 0\ndef change():\n    global n\n    n = n + 1\n    if n == 1:\n        turtle.color("red")\n    elif n == 2:\n        turtle.color("blue")\n    else:\n        turtle.color("green")\n        n = 0\n    turtle.fd(40)\nturtle.onkey(change, "space")\nturtle.listen()\nturtle.done()'
  }
};
