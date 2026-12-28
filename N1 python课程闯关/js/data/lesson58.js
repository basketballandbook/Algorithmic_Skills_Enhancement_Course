/* 第 58 课 · 用函数盖一座小房子 —— 薄荷猫 */
window.LESSON_58 = {
  id: 'L58',
  no: '第 58 课',
  title: '用函数盖一座小房子',
  desc: '把大图拆成几块',
  animal: 'mintcat',

  teach: {
    pages: [
      {
        t: '一座房子太复杂了',
        p: [
          '想画一座房子：方方的墙、尖尖的屋顶。',
          '如果一口气写下来，会有十几行，而且<b>改起来很难找到地方</b>。',
          '好办法：<b>大的拆成小的，一件一个函数。</b>'
        ],
        demo: `<svg viewBox="0 0 320 116">
      <path d="M110 100 V56 H210 V100" fill="none" stroke="#3f8a2f" stroke-width="4"/>
      <path d="M100 58 L160 18 L220 58" fill="none" stroke="#e8a600" stroke-width="4" stroke-linejoin="round"/>
      <text x="24" y="46" font-size="10.5" font-weight="800" fill="#3f8a2f">wall()</text>
      <text x="24" y="66" font-size="10" font-weight="700" fill="#78907c">方方的墙</text>
      <text x="240" y="40" font-size="10.5" font-weight="800" fill="#b37f00">roof()</text>
      <text x="240" y="60" font-size="10" font-weight="700" fill="#78907c">尖屋顶</text>
    </svg>`,
        note: '墙一个函数、屋顶一个函数'
      },
      {
        t: '拆：一个函数管一件东西',
        p: [
          '<b><code>def wall(n):</code></b> —— 画一个边长 n 的方墙（四次走转 90）',
          '<b><code>def roof(n):</code></b> —— 画一个尖屋顶（三次走转 120，就是三角形）',
          '两个函数各管一件事，<b>都能单独测试</b>。',
          '主程序只要把它们拼起来。'
        ],
        tip: '拆得好不好，标准是「能不能单独跑」。'
      },
      {
        t: '函数里可以喊别的函数',
        p: [
          '这是个重要的能力：<b>函数里面还能调用其它函数。</b>',
          '所以你可以再写一个 <code>def house():</code>，里面喊 <code>wall(60)</code> 和 <code>roof(60)</code>。',
          '于是一层套一层：<b>房子 = 墙 + 屋顶 + 挪位置</b>。',
          '这叫「<b>组合</b>」—— 用小的搭大的，用大的搭更大的。'
        ],
        tip: '函数可以嵌套调用，这就是「搭积木」的本质。'
      },
      {
        t: '坑：被喊的函数要先定义',
        p: [
          '如果 <code>wall(60)</code> 写在 <code>def wall</code> <b>之前</b>，程序会报错「这个名字还没定义」。',
          '因为 Python 是<b>从上往下</b>执行，走到调用那一行时，函数还不存在。',
          '<b>规则：定义在前，调用在后。</b>',
          '（这一点在网页里也会被拦住并提示。）'
        ],
        tip: '所有 def 写在前面，调用写在后面，最稳。'
      },
      {
        t: '屋顶为什么要先 seth(60)',
        p: [
          '画屋顶前要写 <code>turtle.seth(60)</code> —— 把朝向调成 60 度。',
          '因为三角形要「尖朝上」，海龟得先朝左上方向出发。',
          '<code>seth</code> 是「设定朝向」：<b><code>seth(0)</code> 朝右、<code>seth(90)</code> 朝上</b>。',
          '不调朝向的话，屋顶会歪向一边。'
        ],
        tip: '位置用 goto 管，朝向用 seth 管 —— 两件事分开调。'
      },
      {
        t: '拆成函数的三个好处',
        p: [
          '<b>① 好读</b>：主程序一读就知道「先画墙，再画屋顶」。',
          '<b>② 好改</b>：换屋顶样式只改 <code>roof</code> 一处。',
          '<b>③ 好复用</b>：想再画一座房子？再喊一次就行。',
          '这就是为什么「大图拆小块」是画图篇最后要教的事。'
        ],
        tip: '代码好不好，看「读起来像不像人话」。'
      }
    ]
  },

  walk: {
    lead: '这段程序十六行：墙一个函数、屋顶一个函数，最后拼成小房子。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef wall(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(90)\ndef roof(n):\n    for i in range(3):\n        turtle.fd(n)\n        turtle.rt(120)\nwall(60)\nturtle.pu()\nturtle.goto(0, 60)\nturtle.pd()\nturtle.seth(60)\nroof(60)\nturtle.done()',
        note: '三块：<b>def wall</b>、<b>def roof</b>、<b>拼装主程序</b>。'
      },
      {
        t: '第 2~5 行：画墙的工具',
        code: 'def wall(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(90)',
        note: '四次「走 n、转 90」= 边长 n 的正方形。<b>就是第 56 课那个 box，换了个名字。</b>'
      },
      {
        t: '第 6~9 行：画屋顶的工具',
        code: 'def roof(n):\n    for i in range(3):\n        turtle.fd(n)\n        turtle.rt(120)',
        note: '三次「走 n、转 120」= 正三角形。<b>3 × 120 = 360</b>，正好闭合。'
      },
      {
        t: '这一段：先画墙，再挪到墙顶 ／ 调朝向，画屋顶，收尾',
        code: 'wall(60)\nturtle.pu()\nturtle.goto(0, 60)\nturtle.pd()\nturtle.seth(60)\nroof(60)\nturtle.done()',
        note: '喊 wall(60) 画出墙。<b>画完海龟停在起点（因为转了四圈 90 度）</b>，所以要 goto 到墙顶 (0,60) 准备画屋顶。<br><br><b><code>seth(60)</code> 把朝向调成 60 度</b>，这样三角形的尖朝上；再喊 roof(60) 画出屋顶。',
        tip: '不挪的话，屋顶会画在墙上，重叠成一团。'
      }
    ]
  },

  tf: [
    { q: '大的图形可以拆成几块，每块一个函数。', a: true,
      why: '拆开就不乱了。' },
    { q: '函数里可以喊别的函数。', a: true,
      why: '这是组合的关键。' },
    { q: '墙和屋顶写成一个函数比较好。', a: false,
      why: '分开写，各自清楚，也好改。' },
    { q: '<code>wall(60)</code> 画墙、<code>roof(60)</code> 画屋顶，这样分工清楚。', a: true,
      why: '一件一个函数。' },
    { q: '一个程序里可以定义好几个函数。', a: true,
      why: '想定义几个都行。' },
    { q: '函数可以先喊再定义，顺序不影响。', a: false,
      why: '要先定义，喊在前面会出错。' },
    { q: '拆成函数后，改墙的大小只要改一个地方。', a: true,
      why: '参数一处改，全听指挥。' },
    { q: '函数里喊的函数，可以写在后面再定义。', a: false,
      why: '必须先定义好。' },
    { q: '函数越多，程序就一定越好。', a: false,
      why: '适度就好，拆得莫名其妙反而乱。' },
    { q: '盖房子这种大图，先想好分几块再写，比较不容易乱。', a: true,
      why: '先规划再动手。' }
  ],

  mc: [
    { q: '大图形应该怎么处理？',
      opts: ['拆成几块，每块一个函数', '一个函数全画完'], a: 0,
      why: '拆开更清楚。' },
    { q: '函数里能喊别的函数吗？',
      opts: ['不能', '能'], a: 1,
      why: '能，可以一层层组合。' },
    { q: '墙和屋顶要写成几个函数？',
      opts: ['两个', '一个'], a: 0,
      why: '各管一块。' },
    { q: '函数可以先喊再定义吗？',
      opts: ['可以', '不可以'], a: 1,
      why: '要先定义。' },
    { q: '拆成函数后，改大小方便吗？',
      opts: ['方便，改一处就行', '不方便'], a: 0,
      why: '参数一处控制。' },
    { q: '一个程序里能有几个函数？',
      opts: ['只能一个', '想几个都行'], a: 1,
      why: '随便定义。' },
    { q: '函数里喊的函数要写在？',
      opts: ['前面先定义', '后面也行'], a: 0,
      why: '先定义。' },
    { q: '函数越多，程序越好吗？',
      opts: ['一定更好', '不一定'], a: 1,
      why: '要看拆得合不合理。' },
    { q: '盖房子之前先做什么？',
      opts: ['想好分几块', '直接写'], a: 0,
      why: '先规划。' },
    { q: '<code>wall(60)</code> 和 <code>roof(60)</code> 都传 60，说明什么？',
      opts: ['墙和屋顶用同一个尺寸参数', '非要一样不可'], a: 0,
      why: '同一栋房子，尺寸配套。' }
  ],

  fill: [
    { ask: '墙的边长跟着参数走',
      code: 'import turtle\ndef wall(n):\n    for i in range(4):\n        turtle.fd(____)\n        turtle.rt(90)\nwall(60)\nturtle.done()',
      answers: ['n'], hint: '写参数名' },
    { ask: '画墙用几次循环',
      code: 'import turtle\ndef wall(n):\n    for i in range(____):\n        turtle.fd(n)\n        turtle.rt(90)\nwall(60)\nturtle.done()',
      answers: ['4'], hint: '墙是正方形，几条边' },
    { ask: '画墙每次转多少度',
      code: 'import turtle\ndef wall(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(____)\nwall(60)\nturtle.done()',
      answers: ['90'], hint: '直角' },
    { ask: '屋顶是三角形，几次循环',
      code: 'import turtle\ndef roof(n):\n    for i in range(____):\n        turtle.fd(n)\n        turtle.rt(120)\nroof(60)\nturtle.done()',
      answers: ['3'], hint: '三角形几条边' },
    { ask: '屋顶每次转多少度',
      code: 'import turtle\ndef roof(n):\n    for i in range(3):\n        turtle.fd(n)\n        turtle.rt(____)\nroof(60)\nturtle.done()',
      answers: ['120'], hint: '3 乘多少是 360' },
    { ask: '喊一声画墙',
      code: 'import turtle\ndef wall(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(90)\n____(60)\nturtle.done()',
      answers: ['wall'], hint: '函数叫什么' },
    { ask: '喊一声画屋顶',
      code: 'import turtle\ndef roof(n):\n    for i in range(3):\n        turtle.fd(n)\n        turtle.rt(120)\n____(60)\nturtle.done()',
      answers: ['roof'], hint: '函数叫什么' },
    { ask: '换位置时不要留线',
      code: 'import turtle\ndef wall(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(90)\nwall(60)\nturtle.____()\nturtle.goto(0, 60)\nturtle.pd()\nturtle.done()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '换好位置再开始画',
      code: 'import turtle\ndef wall(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(90)\nwall(60)\nturtle.pu()\nturtle.goto(0, 60)\nturtle.____()\nturtle.done()',
      answers: ['pd'], hint: '落笔的两个字母' },
    { ask: '墙画完了，屋顶从多高的地方开始',
      code: 'import turtle\ndef wall(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(90)\nwall(60)\nturtle.pu()\nturtle.goto(0, ____)\nturtle.pd()\nturtle.done()',
      answers: ['60'], hint: '和墙的边长一样高' }
  ],

  program: {
    title: '墙一个函数、屋顶一个函数，拼成小房子',
    note: '看重点：wall(60) 画方方的墙，然后抬笔跳到墙顶，roof(60) 画尖尖的屋顶。两段代码各管一件事 —— 想换房子大小，改两个 60 就行，不用重写。',
    code: 'import turtle\ndef wall(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(90)\ndef roof(n):\n    for i in range(3):\n        turtle.fd(n)\n        turtle.rt(120)\nwall(60)\nturtle.pu()\nturtle.goto(0, 60)\nturtle.pd()\nturtle.seth(60)\nroof(60)\nturtle.done()'
  }
};
