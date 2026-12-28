/* 游戏篇 第 9 课 · 步长你说了算 —— 全局第 69 课 */
window.LESSON_69 = {
  id: 'L69',
  g: 69,
  no: '游戏篇 第 9 课',
  title: '步长你说了算',
  desc: 'input 决定步长',
  animal: 'duck',

  teach: {
    pages: [
      {
        t: '让玩家自己决定走多快',
        p: [
          '上一课步长是我们定的 <code>n = 40</code>。',
          '能不能<b>让玩游戏的人自己定</b>？想小碎步就 20，想大步流星就 100。',
          '能 —— 把 <code>n = 40</code> 换成 <code>n = int(input(...))</code>。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="16" y="14" width="288" height="76" rx="8" fill="#24302a"/>
      <text x="26" y="38" font-size="11.5" font-family="Consolas,monospace" fill="#9ad863">一步多远： 20　→ 小碎步</text>
      <text x="26" y="62" font-size="11.5" font-family="Consolas,monospace" fill="#8fd6ff">一步多远： 100 → 大步走</text>
      <text x="26" y="84" font-size="10" font-weight="700" fill="#7fa07f">同一个程序，输入不同步子就不同</text>
    </svg>`,
        note: '输入 20 是小碎步，输入 100 是大步'
      },
      {
        t: '写法：n = int(input("一步多远："))',
        p: [
          '就是第 24 课学过的那个句式：<b><code>int(input(...))</code></b>。',
          '<b>一定要套 int</b> —— 因为步长是数字，不套就变成文字，<code>fd</code> 用不了。',
          '程序一开始先问一句，之后就按这个步长一直走。'
        ],
        tip: '问一次，用到底 —— 不用每次按键都问。'
      },
      {
        t: '顺序：先问，再绑键',
        p: [
          '正确的执行顺序：',
          '<b>① <code>import</code> → ② 问步长 → ③ 定义函数 → ④ 绑按键 → ⑤ listen → ⑥ done</b>',
          '问步长必须在<b>定义函数之前</b>（这样函数才读得到 n）。',
          '也必须<b>在 listen 之前</b> —— 不然玩家还没填，程序就已经在等按键了。',
          '<b>一句话：所有准备都做完，再开始听键盘。</b>'
        ],
        tip: '这是所有「先设置后开始」程序的通用顺序。'
      },
      {
        t: '输入的数字决定游戏手感',
        p: [
          '输入 <b>20</b> → 小碎步，好控制，但走完一段要按很多次。',
          '输入 <b>100</b> → 大步流星，一下就走到边。',
          '这就是<b>「手感」</b>—— 游戏设计里最重要的东西之一。',
          '<b>把参数开放给玩家，是在把「手感」交给他调。</b>'
        ],
        tip: '你可以试试 5 和 200，感受差别有多大。'
      },
      {
        t: '坑：不套 int 会报错',
        p: [
          '<code>n = input("一步多远：")</code> → n 是文字 "60"。',
          '然后 <code>fd(n)</code> → <b>报 TypeError</b>：文字不能当步数。',
          '看到这种错，第一反应：<b>是不是忘了 int？</b>',
          '（和第 24 课那个坑完全一样。）'
        ],
        tip: '要算数、要当参数的数字，一律 int(input(...))。'
      },
      {
        t: '为什么这一课只有两个键',
        p: [
          '你注意到没有 —— 这个程序只绑了<b>右键和上键</b>两个。',
          '因为这一课的重点是<b>「输入决定步长」</b>，不是「四个方向」。',
          '把重点放在一件事上，程序就短、就好看懂。',
          '<b>学习的时候，一次只练一个新的东西。</b>'
        ],
        tip: '四方向的完整版在第 67、68 课，可以自己拼起来。'
      }
    ]
  },

  walk: {
    lead: '这段程序十二行：先问一步多远，然后按右键往右、按上键往上。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = int(input("一步多远："))\ndef right():\n    turtle.seth(0)\n    turtle.fd(n)\ndef up():\n    turtle.seth(90)\n    turtle.fd(n)\nturtle.onkey(right, "Right")\nturtle.onkey(up, "Up")\nturtle.listen()\nturtle.done()',
        note: '<b>第 2 行是唯一的「新东西」</b>，其余全是老套路。'
      },
      {
        t: '第 2 行：问步长',
        code: 'n = int(input("一步多远："))',
        note: '套了 int，所以 n 是真正的数字。网页里预填 60，你改成 20 或 100 再跑一次，手感完全不同。'
      },
      {
        t: '第 3~8 行：两个方向都用 n',
        code: 'def right():\n    turtle.seth(0)\n    turtle.fd(n)',
        note: '<code>right</code> 往右走 n 步，<code>up</code> 往上走 n 步 —— <b>两边共用同一个 n，所以步子一样大。</b>'
      },
      {
        t: '最后四行：绑两个键，开听',
        code: 'turtle.onkey(right, "Right")\nturtle.onkey(up, "Up")\nturtle.listen()\nturtle.done()',
        note: '两条 onkey、一次 listen。<b>整个过程都在「问完步长之后」才发生</b> —— 顺序没错。'
      }
    ]
  },

  tf: [
    { q: '<code>n = int(input(...))</code> 让用户自己决定步长。', a: true,
      why: '问一句就定下来。' },
    { q: '输入来的数要用 <code>int</code> 变成数字。', a: true,
      why: '不然是文字。' },
    { q: '输入 50，走一步就是 50。', a: true,
      why: 'n 就是 50。' },
    { q: '不写 <code>int</code> 也能用 <code>fd</code>。', a: false,
      why: '文字不能当步数。' },
    { q: '可以同时输入步长、颜色、粗细。', a: true,
      why: '想问几样问几样。' },
    { q: 'input 的提示语要加引号。', a: true,
      why: '那是文字。' },
    { q: '输入的数一变，画出来的大小也跟着变。', a: true,
      why: '步长跟着输入走。' },
    { q: '按键函数里不能再问问题。', a: false,
      why: '能，只是每按一次问一次，有点烦。' },
    { q: '<code>int(input())</code> 收到的是文字。', a: false,
      why: 'int 已经把它变成数字了。' },
    { q: '问步长的那一句要写在程序最后。', a: false,
      why: '要在用之前问。' }
  ],

  mc: [
    { q: '让用户决定步长，写哪句？',
      opts: ['<code>n = int(input(...))</code>', '<code>n = 30</code>'], a: 0,
      why: '要问一句。' },
    { q: '输入来的数要怎样？',
      opts: ['直接用', '套 int'], a: 1,
      why: '不套就是文字。' },
    { q: '输入 50，走一步是几？',
      opts: ['50', '30'], a: 0,
      why: 'n 就是 50。' },
    { q: 'input 的提示语要加引号吗？',
      opts: ['要', '不要'], a: 0,
      why: '是文字。' },
    { q: '不写 <code>int</code> 会怎么样？',
      opts: ['正常', '报错，文字不能当步数'], a: 1,
      why: 'fd 只收数字。' },
    { q: '能同时输入步长和颜色吗？',
      opts: ['不能', '能'], a: 1,
      why: '想问几样问几样。' },
    { q: '输入的数变了，图形会变吗？',
      opts: ['会', '不会'], a: 0,
      why: '步长跟着变。' },
    { q: '按键函数里能再问问题吗？',
      opts: ['不能', '能'], a: 1,
      why: '能，只是每按一次问一次。' },
    { q: '<code>int(input())</code> 得到的是文字还是数字？',
      opts: ['文字', '数字'], a: 1,
      why: 'int 转成数字。' },
    { q: '问步长那句一般写在哪？',
      opts: ['程序最后', '用之前（定义函数之前）'], a: 1,
      why: '要在用之前问。' }
  ],

  fill: [
    { ask: 'right 用 n',
      code: 'import turtle\nn = int(input("一步多远："))\ndef right():\n    turtle.seth(0)\n    turtle.fd(____)\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '收到的是数字',
      code: 'import turtle\nn = ____(input("一步多远："))\ndef right():\n    turtle.seth(0)\n    turtle.fd(n)\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['int'], hint: '变成整数的那个词' },
    { ask: 'up 用 n',
      code: 'import turtle\nn = int(input("一步多远："))\ndef up():\n    turtle.seth(90)\n    turtle.fd(____)\nturtle.onkey(up, "Up")\nturtle.listen()\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '屏幕出现 一步 几 步',
      code: 'import turtle\nn = int(input("一步多远："))\nprint("一步", ____, "步")\nturtle.done()',
      answers: ['n'], hint: '显示盒子里的数' },
    { ask: '停下来问“一步多远：”',
      code: 'import turtle\nn = int(input("____"))\ndef right():\n    turtle.seth(0)\n    turtle.fd(n)\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['一步多远：'], hint: '只要引号里的字' },
    { ask: '颜色用 c',
      code: 'import turtle\nn = int(input("一步多远："))\nc = input("颜色：")\ndef right():\n    turtle.color(____)\n    turtle.seth(0)\n    turtle.fd(n)\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['c'], hint: '颜色装在哪个盒子' },
    { ask: '粗细用 w',
      code: 'import turtle\nn = int(input("一步多远："))\nw = int(input("多粗："))\ndef right():\n    turtle.width(____)\n    turtle.seth(0)\n    turtle.fd(n)\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['w'], hint: '粗细装在哪个盒子' },
    { ask: 'down 用 n',
      code: 'import turtle\nn = int(input("一步多远："))\ndef down():\n    turtle.seth(270)\n    turtle.fd(____)\nturtle.onkey(down, "Down")\nturtle.listen()\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: 'left 函数朝左',
      code: 'import turtle\nn = 40\ndef left():\n    turtle.seth(____)\n    turtle.fd(n)\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['180'], hint: '朝左是几度' },
    { ask: '点大小 10',
      code: 'import turtle\nn = 40\ndef right():\n    turtle.seth(0)\n    turtle.fd(n)\n    turtle.dot(____)\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['10'], hint: '题目里写的 10' }
  ],

  program: {
    title: '问你要一步走多远，然后按这个走',
    note: '点执行会先问「一步多远」（预填 60）。填 20 再执行，海龟就走小碎步；填 100 就是大步。按键还是那两个。',
    inputs: ['60'],
    code: 'import turtle\nn = int(input("一步多远："))\ndef right():\n    turtle.seth(0)\n    turtle.fd(n)\ndef up():\n    turtle.seth(90)\n    turtle.fd(n)\nturtle.onkey(right, "Right")\nturtle.onkey(up, "Up")\nturtle.listen()\nturtle.done()'
  }
};
