/* 第 45 课 · 画一排小帐篷 —— 小金鸡 */
window.LESSON_45 = {
  id: 'L45',
  no: '第 45 课',
  title: '画一排小帐篷',
  desc: '一排图形的通用套路',
  animal: 'goldchick',

  teach: {
    pages: [
      {
        t: '一排帐篷（三角形）',
        p: [
          '一排方块会了，一排圆会了。帐篷（其实是个三角形）也一样。',
          '画帐篷 = 画三角形，画完<b>抬笔挪一段</b>。',
          '<b>连套路都懒得变</b> —— 这就是「画一排某某」的通用解法。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <g fill="none" stroke="#3f8a2f" stroke-width="4" stroke-linejoin="round">
        <path d="M40 76 L70 28 L100 76 Z"/>
        <path d="M140 76 L170 28 L200 76 Z"/>
        <path d="M240 76 L270 28 L300 76 Z"/>
      </g>
    </svg>`,
        note: '三个帐篷，中间靠抬笔跳过去'
      },
      {
        t: '通用套路：画一个 + 挪一段',
        p: [
          '<b>循环里分成两段：</b>',
          '<b>前面</b>：怎么画这一个（三角形 = 三次 fd + 120 度）',
          '<b>最后三行</b>：<code>pu()</code> → <code>fd(间隔)</code> → <code>pd()</code>',
          '<b>这三行是「画一排」的固定结尾，换成什么图形都一样。</b>'
        ],
        tip: '记住结尾那三行，中间想画什么就画什么。'
      },
      {
        t: '为什么帐篷不用调角度',
        p: [
          '画完一个三角形，海龟的方向<b>正好转回原来的样子</b>：',
          '因为 <b>3 × 120 = 360 度</b>，转满了整整一圈。',
          '所以下一个帐篷不用「摆正方向」，直接往后挪就行。',
          '<b>这就是为什么「次数 × 转角 = 360」这么重要</b> —— 它保证了图形画完能「复位」。'
        ],
        tip: '任何 次数×转角=360 的图形，画完方向都会回正。'
      },
      {
        t: '换图形只换中间那几行',
        p: [
          '<b>方块</b>：中间八行（四次走转 90）',
          '<b>圆</b>：中间一行（circle）',
          '<b>三角形</b>：中间六行（三次走转 120）',
          '结尾那三行 <code>pu / fd / pd</code> 一个字都不用改。',
          '<b>这就是「套路」的价值：新东西只占一小块。</b>'
        ],
        tip: '以后要画一排星星、一排房子，照这个骨架填中间就行。'
      },
      {
        t: '间隔怎么定',
        p: [
          '间隔要<b>比图形本身宽一点</b>，不然会挤在一起。',
          '三角形边长 40，横向占了大概 40 的宽度，所以间隔 60 比较合适（留 20 空隙）。',
          '间隔太小 → 挤成一团；太大 → 中间空一大片。<b>多试几个数就知道了。</b>'
        ],
        tip: '间隔一般取「宽度 + 20 到 60」之间。'
      },
      {
        t: '这个套路能用到哪些地方',
        p: [
          '后面几课会反复出现它：',
          '<b>一排星星</b>（博饼里数等级）　　<b>一排小旗</b>　　<b>一排房子</b>',
          '甚至「一排小动物」也是这个骨架。',
          '<b>学会一个套路，就能解锁几十种画面。</b>这就是编程里最划算的事。'
        ],
        tip: '把这三行抄在纸上，以后照着用。'
      }
    ]
  },

  walk: {
    lead: '这段程序十三行：循环里前九行画一个帐篷，后三行抬笔挪位置。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
        note: '<b>和第 43 课（一排方块）结构一模一样</b>，只是把「四次 90 度」换成了「三次 120 度」。'
      },
      {
        t: '第 2 行：画三个',
        code: 'for i in range(3):',
        note: '三个帐篷。改成 5 就是五个。'
      },
      {
        t: '第 3~8 行：画一个三角形',
        code: '    turtle.fd(40)\n    turtle.rt(120)',
        note: '「走 40、转 120」重复三遍 = 一个边长 40 的三角形。<b>重复完方向正好转满 360 度，回到朝右。</b>'
      },
      {
        t: '第 9~11 行：挪到下一个位置',
        code: '    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()',
        note: '<b>抬笔 → 走 60 → 落笔</b>，和上一课一模一样。<code>pd()</code> 不能漏，否则后面两个帐篷画不出来。'
      }
    ]
  },

  tf: [
    { q: '帐篷就是一个三角形，三条边、每次转 120 度。', a: true,
      why: '三角形画法。' },
    { q: '画完一个帐篷要抬笔挪一段。', a: true,
      why: '不然会拖线。' },
    { q: '套路的最后一定要 <code>pd()</code> 落笔，不落笔也能接着画。', a: false,
      why: '不落笔，后面的帐篷全画不出来。' },
    { q: '画帐篷用 <code>range(4)</code>。', a: false,
      why: '三角形三条边，用 range(3)。' },
    { q: '三角形画完，海龟方向正好转回原样。', a: true,
      why: '3 × 120 = 360。' },
    { q: '一排圆的套路和画帐篷的套路几乎一样。', a: true,
      why: '就是把中间的图形换掉。' },
    { q: '帐篷的大小由 fd 里的数决定。', a: true,
      why: '边长决定大小。' },
    { q: '循环里画三角形，每个帐篷大小一定一样，改不了。', a: false,
      why: '可以用 i 让它变。' },
    { q: '抬笔后忘了落笔，后面的帐篷画不出来。', a: true,
      why: '笔一直抬着。' },
    { q: '帐篷的间隔由转角的度数决定。', a: false,
      why: '由 pu 之后那个 fd 决定。' }
  ],

  mc: [
    { q: '画帐篷，range 里写几？',
      opts: ['<code>3</code>', '<code>4</code>'], a: 0,
      why: '三角形三条边。' },
    { q: '三角形每次转多少度？',
      opts: ['<code>90</code>', '<code>120</code>'], a: 1,
      why: '3 × 120 = 360。' },
    { q: '画完一个帐篷要做什么才能挪？',
      opts: ['抬笔', '直接挪'], a: 0,
      why: '不抬笔会拖线。' },
    { q: '挪完要做什么？',
      opts: ['抬笔', '落笔'], a: 1,
      why: '不落笔画不出来。' },
    { q: '帐篷之间的间隔靠哪一段控制？',
      opts: ['<code>pu</code> 之后那段 <code>fd</code>', '转角的度数'], a: 0,
      why: '挪多远隔多远。' },
    { q: '帐篷的大小由什么决定？',
      opts: ['转角', '<code>fd</code> 里的数'], a: 1,
      why: '边长决定大小。' },
    { q: '三角形画完，海龟回到哪里？',
      opts: ['回到起点', '停在别处'], a: 0,
      why: '转一圈回到原地。' },
    { q: '一排圆的套路和帐篷的套路像吗？',
      opts: ['完全不同', '几乎一样'], a: 1,
      why: '只换中间的图形。' },
    { q: '循环里每个帐篷大小一定一样吗？',
      opts: ['一定一样', '不一定'], a: 1,
      why: '用 i 就能变。' },
    { q: '忘了落笔会怎么样？',
      opts: ['后面画不出来', '没事'], a: 0,
      why: '笔一直抬着。' }
  ],

  fill: [
    { ask: '画三个帐篷',
      code: 'import turtle\nfor i in range(____):\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['3'], hint: '画几个帐篷' },
    { ask: '三角形每次转角',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(____)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['120'], hint: '3 × 多少 = 360' },
    { ask: '每条边长 40',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(____)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['40'], hint: '和另外两条边一样' },
    { ask: '画完抬笔',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.____()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '帐篷之间隔 60',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.pu()\n    turtle.fd(____)\n    turtle.pd()\nturtle.done()',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '挪完落笔',
      code: 'import turtle\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.____()\nturtle.done()',
      answers: ['pd'], hint: '落笔的两个字母' },
    { ask: '输入画几个帐篷',
      code: 'import turtle\nn = int(input("画几个："))\nfor i in range(____):\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '红色的帐篷',
      code: 'import turtle\nturtle.color("____")\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '5 号粗',
      code: 'import turtle\nturtle.width(____)\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['5'], hint: '题目里写的 5' },
    { ask: '验证“次数 × 转角 = 360”',
      code: 'print(3 * ____)',
      answers: ['120'], hint: '3 乘多少是 360' }
  ],

  program: {
    title: '三个小帐篷，中间抬笔跳过去',
    note: '看重点：循环里前面九行画一个三角形，最后三行抬笔、挪 60、落笔。这就是“画一排某某”的通用套路 —— 换成圆、方块、五角星，套路不变，只换中间那几行。',
    code: 'import turtle\nfor i in range(3):\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.fd(40)\n    turtle.rt(120)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()'
  }
};
