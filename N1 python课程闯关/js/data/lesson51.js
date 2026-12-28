/* 第 51 课 · 每次都不一样（随机数） —— 冰鸭 */
window.LESSON_51 = {
  id: 'L51',
  no: '第 51 课',
  title: '每次都不一样',
  desc: 'random.randint',
  animal: 'iceduck',

  teach: {
    pages: [
      {
        t: '让电脑随便取一个数',
        p: [
          '到现在所有数字都是我们定的。能不能让电脑<b>自己随便挑一个</b>？',
          '能，用「随机」工具箱。',
          '这是游戏好玩起来的关键 —— 每次都一样就没意思了。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <rect x="16" y="14" width="288" height="76" rx="8" fill="#24302a"/>
      <text x="26" y="38" font-size="12" font-family="Consolas,monospace" fill="#8fd6ff">import random</text>
      <text x="26" y="64" font-size="12" font-family="Consolas,monospace" fill="#9ad863">random.randint(1, 6)  →  4</text>
      <text x="26" y="84" font-size="10.5" font-weight="700" fill="#7fa07f">下一次可能是 1、2、6…… 说不准</text>
    </svg>`,
        note: '每次运行，结果都可能不同'
      },
      {
        t: '两步：先 import，再 randint',
        p: [
          '<b>① <code>import random</code></b> —— 打开随机工具箱。和 <code>import turtle</code> 一样，写在最前面。',
          '<b>② <code>random.randint(a, b)</code></b> —— 从 a 到 b 取一个整数。',
          '<b>两个 import 可以都写</b>：<code>import random</code> 和 <code>import turtle</code> 各一行。'
        ],
        tip: '不 import random，randint 就用不了。'
      },
      {
        t: 'randint 两头都包含',
        p: [
          '这是和 <code>range</code> 最大的区别：',
          '<b><code>randint(1, 6)</code> 能取到 1，也能取到 6</b> —— 正好六个面，像掷骰子。',
          '<b><code>range(1, 6)</code> 只到 5</b> —— 含头不含尾。',
          '这两个「两头算不算」经常考，一定要分清。'
        ],
        tip: 'randint 两头都算，range 不算尾。'
      },
      {
        t: '每次运行结果都不一样',
        p: [
          '同一个程序跑两遍，抽到的数<b>可能不同</b>。',
          '这叫「随机」—— 我们没法提前知道结果。',
          '所以同一个程序每次跑出来的图形也不同，很好玩。',
          '<b>想要同样的结果，就得另外设定，那是以后的事。</b>'
        ],
        tip: '多按几次「再执行一次」，看图形变化。'
      },
      {
        t: '随机能用在哪',
        p: [
          '<b>随机大小</b>：<code>randint(20, 60)</code> 当半径',
          '<b>随机长度</b>：<code>randint(40, 120)</code> 当步数',
          '<b>随机位置</b>：抽一个 x、一个 y',
          '<b>随机数量</b>：抽一个数当循环次数',
          '只要你想「每次不一样」，就该想到它。'
        ],
        tip: '随机数几乎是所有游戏的燃料。'
      },
      {
        t: '坑：写对顺序和括号',
        p: [
          '<code>random.randint(1, 6)</code> ✅',
          '<code>randint(1, 6)</code> ❌（少了 random.）',
          '<code>random.randint(1, 6, 9)</code> ❌（只能两个数）',
          '<b>注意 <code>random.</code> 后面有个点</b>，这是「工具箱里的某个工具」的写法。'
        ],
        tip: 'random 后面那个点是必须的，和 turtle.fd 一样。'
      }
    ]
  },

  walk: {
    lead: '这段程序八行：掷一个 1 到 6 的数，再用随机半径画个圆、随机长度走一段。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nn = random.randint(1, 6)\nprint("掷出了", n)\nr = random.randint(20, 60)\nturtle.circle(r)\nturtle.fd(random.randint(40, 120))\nturtle.done()',
        note: '<b>三次随机</b>：掷骰子、抽半径、抽步数。每次运行都不一样。'
      },
      {
        t: '第 1、2 行：两个工具箱',
        code: 'import random\nimport turtle',
        note: '两个 import 各占一行，<b>顺序无所谓</b>，但都要写在最前面。'
      },
      {
        t: '第 3、4 行：掷一个数，并印出来',
        code: 'n = random.randint(1, 6)\nprint("掷出了", n)',
        note: '<code>randint(1, 6)</code> 抽到 1~6（<b>两头都包含</b>）。print 用<b>逗号</b>把文字和数字隔开显示。'
      },
      {
        t: '第 5~8 行：随机半径画圆，随机步数走一段',
        code: 'r = random.randint(20, 60)\nturtle.circle(r)',
        note: '半径在 20~60 之间随机。下一行 <code>fd(random.randint(40, 120))</code> 更直接 —— <b>抽到的数直接塞进括号里</b>，不用先存变量。'
      }
    ]
  },

  tf: [
    { q: '<code>import random</code> 是先把“随机工具箱”打开。', a: true,
      why: '不打开就用不了。' },
    { q: '<code>random.randint(1, 6)</code> 从 1 到 6 取整数，两头都包含。', a: true,
      why: '像掷骰子。' },
    { q: '<code>randint(1, 6)</code> 不会取到 6。', a: false,
      why: '两头都包含，能取到 6。' },
    { q: '同一个程序每次运行，randint 取到的数可能不同。', a: true,
      why: '这正是“随机”的意思。' },
    { q: '<code>range</code> 含头不含尾，<code>randint</code> 两头都算。', a: true,
      why: '这两个最容易混。' },
    { q: '用了 random 就不用再 import。', a: false,
      why: '必须先 import random。' },
    { q: '<code>random.randint(1, 6)</code> 可能取到 3.5 这样的小数。', a: false,
      why: 'randint 只给整数。' },
    { q: '随机数一变，画出来的图每次也可能不同。', a: true,
      why: '所以每运行一次，图都不一样。' },
    { q: '<code>randint</code> 的第一个数必须比第二个数大才合法。', a: false,
      why: '小在前，大在后。' },
    { q: '<code>randint(1, 1)</code> 每次都取到 1。', a: true,
      why: '只有一个数可挑。' }
  ],

  mc: [
    { q: '用随机数之前要先写什么？',
      opts: ['<code>import random</code>', '<code>import turtle</code>'], a: 0,
      why: '先打开随机工具箱。' },
    { q: '<code>randint(1, 6)</code> 会取到 6 吗？',
      opts: ['会，两头都包含', '不会'], a: 0,
      why: '两头都算。' },
    { q: '<code>randint(1, 6)</code> 的结果是整数还是小数？',
      opts: ['整数', '小数'], a: 0,
      why: 'randint 的 int 就是整数。' },
    { q: '每次运行，结果一样吗？',
      opts: ['一样', '可能不同'], a: 1,
      why: '随机就是每次不一样。' },
    { q: '<code>randint</code> 和 <code>range</code> 哪个两头都算？',
      opts: ['<code>range</code>', '<code>randint</code>'], a: 1,
      why: 'randint 两头都算。' },
    { q: '<code>randint(1, 1)</code> 会取到什么？',
      opts: ['永远是 1', '随机取'], a: 0,
      why: '只有一个数。' },
    { q: '<code>randint</code> 的第一个数能比第二个大吗？',
      opts: ['不能', '能'], a: 0,
      why: '不能：Python 里会报错，要小的在前。' },
    { q: '随机数能用在 <code>turtle.fd()</code> 里吗？',
      opts: ['不能', '能'], a: 1,
      why: '能，随机长度嘛。' },
    { q: '<code>import random</code> 一般写在哪？',
      opts: ['最后', '程序开头'], a: 1,
      why: '开头。' },
    { q: '<code>randint(5, 10)</code> 能取到 5 和 10 吗？',
      opts: ['能', '不能'], a: 0,
      why: '两头都包含。' }
  ],

  fill: [
    { ask: '1 到 6 之间的整数',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['6'], hint: '骰子最大是几' },
    { ask: '取一个随机整数',
      code: 'import random\nn = random.____(1, 6)\nprint(n)',
      answers: ['randint'], hint: '七个字母' },
    { ask: '先把工具箱打开',
      code: '____ random\nn = random.randint(1, 10)\nprint(n)',
      answers: ['import'], hint: '六个字母' },
    { ask: '1 到 10',
      code: 'import random\nn = random.randint(____, 10)\nprint(n)',
      answers: ['1'], hint: '从几开始' },
    { ask: '屏幕出现那个随机数',
      code: 'import random\nn = random.randint(1, 6)\nprint(____)',
      answers: ['n'], hint: '写盒子名' },
    { ask: '走一个 1 到 200 的距离',
      code: 'import random\nimport turtle\nn = random.randint(1, 200)\nturtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '半径 10 到 50',
      code: 'import random\nimport turtle\nr = random.randint(10, 50)\nturtle.circle(____)\nturtle.done()',
      answers: ['r'], hint: '半径装在哪个盒子' },
    { ask: '点的大小 5 到 30',
      code: 'import random\nimport turtle\ns = random.randint(5, 30)\nturtle.dot(____)\nturtle.done()',
      answers: ['s'], hint: '大小装在哪个盒子' },
    { ask: '画几个由随机数决定',
      code: 'import random\nimport turtle\nn = random.randint(1, 4)\nfor i in range(n):\n    turtle.circle(____)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '1 到 3',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['3'], hint: '到几为止' }
  ],

  program: {
    title: '掷一个 1 到 6 的数，再用随机半径画圆',
    note: '看重点：每次点执行，掷出的数和圆的大小都可能不同 —— 这就是随机。多按几次「▶ 再执行一次」试试，画出来的图每次都不一样。',
    code: 'import random\nimport turtle\nn = random.randint(1, 6)\nprint("掷出了", n)\nr = random.randint(20, 60)\nturtle.circle(r)\nturtle.fd(random.randint(40, 120))\nturtle.done()'
  }
};
