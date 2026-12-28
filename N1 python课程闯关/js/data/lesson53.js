/* 第 53 课 · 随机换个位置 —— 薄荷鸮 */
window.LESSON_53 = {
  id: 'L53',
  no: '第 53 课',
  title: '随机换个位置',
  desc: '随机坐标 / 撒一把点',
  animal: 'mintowl',

  teach: {
    pages: [
      {
        t: '随机还能定位置',
        p: [
          '颜色、大小都随机过了 —— 位置能不能也随机？',
          '能。位置就是两个坐标，各抽一个随机数就行：',
          '<code>x = random.randint(-150, 150)</code>　<code>y = random.randint(-150, 150)</code>',
          '然后 <code>goto(x, y)</code> 跳过去。'
        ],
        demo: `<svg viewBox="0 0 320 118">
      <rect x="24" y="14" width="272" height="90" rx="8" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
      <g fill="#3f8a2f">
        <circle cx="70" cy="40" r="5"/><circle cx="150" cy="34" r="5"/><circle cx="228" cy="48" r="5"/>
        <circle cx="96" cy="76" r="5"/><circle cx="186" cy="82" r="5"/><circle cx="258" cy="88" r="5"/>
        <circle cx="52" cy="92" r="5"/><circle cx="130" cy="62" r="5"/>
      </g>
      <text x="24" y="118" font-size="10.5" font-weight="700" fill="#78907c">撒一把点，位置完全不重复</text>
    </svg>`,
        note: '每抽一次坐标，就多一个点'
      },
      {
        t: '坐标可以是负数',
        p: [
          '这里的范围和以前不一样：<b><code>randint(-150, 150)</code></b> —— 有负数。',
          '因为画布中间是 (0,0)，<b>负 x 在左边，负 y 在下边</b>。',
          '这样抽出来的点能铺满整个画布，而不是只挤在右上角。',
          '<b>别把范围写成 <code>randint(0, 150)</code></b>，那样只会撒在右上四分之一。'
        ],
        tip: '想铺满画布，范围就要「以 0 为中心」左右对称。'
      },
      {
        t: '撒点的固定套路',
        p: [
          '五步，缺一不可：',
          '<b>① 抽坐标</b> <code>x = ...</code> <code>y = ...</code>',
          '<b>② <code>pu()</code></b> 抬笔',
          '<b>③ <code>goto(x, y)</code></b> 跳过去',
          '<b>④ <code>pd()</code></b> 落笔',
          '<b>⑤ <code>dot(大小)</code></b> 点一个',
          '不抬笔的话，点之间会被连线连起来，变成一团乱麻。'
        ],
        tip: '抬笔 → goto → 落笔，是「跳过去不留痕」的三件套。'
      },
      {
        t: '抽坐标要写在循环里面',
        p: [
          '这一点和前面的随机完全一样：',
          '<b>循环里</b> → 每轮重新抽 → 每个点位置不同',
          '<b>循环外</b> → 只抽一次 → 八个点全叠在同一个地方',
          '写在外面的时候，画面上看起来只有<b>一个点</b>（其实是八个叠在一起）。'
        ],
        tip: '「八次都不一样」= 抽坐标写在循环里。'
      },
      {
        t: '为什么用 dot 不用画线',
        p: [
          '撒点是「一堆孤立的小点」，所以用 <code>dot</code> 最合适。',
          '如果用 <code>fd</code>，海龟会在点之间画线，看起来像蜘蛛网。',
          '所以「撒点」的关键就是：<b>抬笔 goto + dot</b>，中间绝不落笔画线。'
        ],
        tip: '撒点用 dot，连线用 fd —— 目的不同，指令不同。'
      },
      {
        t: '这个套路的用处',
        p: [
          '<b>星星背景</b>：撒一堆小白点当星空',
          '<b>随机落点</b>：游戏里随机冒出目标',
          '<b>散点画</b>：抽象艺术',
          '后面第 92 课「随机换个位置」、第 93 课「随机换个颜色」，都是这个套路加一点变化。'
        ],
        tip: '抽坐标 + goto + dot = 撒点，背下来。'
      }
    ]
  },

  walk: {
    lead: '这段程序十二行：循环八次，每次抽一对坐标，跳过去点一个点。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nfor i in range(8):\n    x = random.randint(-140, 140)\n    y = random.randint(-100, 100)\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(12)\nturtle.done()',
        note: '循环体六行，分两段：<b>抽坐标</b>（两行）+ <b>跳过去点一个</b>（四行）。'
      },
      {
        t: '第 3~5 行：抽一对坐标',
        code: 'for i in range(8):\n    x = random.randint(-140, 140)\n    y = random.randint(-100, 100)',
        note: '八次，每次抽一个新的 x 和 y。<b>范围带负数</b>，所以能铺满画布。写在循环里，所以每个点位置都不同。',
        tip: 'x 的范围比 y 大，因为画布是横向的（宽 560 高 400）。'
      },
      {
        t: '第 6~8 行：跳过去不留痕',
        code: '    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()',
        note: '<b>抬笔 → 跳 → 落笔</b>。这三行保证「路上的痕迹不留下」，只在落点画东西。'
      },
      {
        t: '第 9 行：点一个，收尾',
        code: '    turtle.dot(12)',
        note: '在落点盖一个直径 12 的点。<b>整轮就完成了一个点</b>，八轮之后画布上就有八个散布的点。'
      }
    ]
  },

  tf: [
    { q: '用随机数可以决定落笔的位置。', a: true,
      why: '随机坐标。' },
    { q: '坐标可以是负数。', a: true,
      why: '负 x 在左，负 y 在下。' },
    { q: '<code>goto(x, y)</code> 里的两个数分别是横坐标和纵坐标。', a: true,
      why: '先横后纵。' },
    { q: '随机坐标写在循环外面，每次也会变。', a: false,
      why: '只抽了一次，都在同一个位置。' },
    { q: '画之前要记得抬笔，不然会拖一条线。', a: true,
      why: 'goto 会留下走过的线。' },
    { q: '<code>randint(-150, 150)</code> 能取到负数和正数。', a: true,
      why: '范围跨过 0。' },
    { q: '撒点之前不用抬笔。', a: false,
      why: '不抬笔会拖出一条线。' },
    { q: '<code>goto</code> 之前不抬笔也没关系，只是多一条线而已，不影响效果。', a: false,
      why: '会留下乱七八糟的连线，破坏画面。' },
    { q: '纵坐标只能是正数。', a: false,
      why: '可以是负数。' },
    { q: '撒一把点的套路是：抽坐标 → 抬笔 → goto → 落笔 → 点。', a: true,
      why: '记住这个顺序。' }
  ],

  mc: [
    { q: '决定落点位置，用什么？',
      opts: ['随机数', '固定数字'], a: 0,
      why: '随机才有意思。' },
    { q: '<code>goto(x, y)</code> 里的 x 是什么？',
      opts: ['纵坐标', '横坐标'], a: 1,
      why: '先横后纵。' },
    { q: '坐标可以是负数吗？',
      opts: ['可以', '不可以'], a: 0,
      why: '可以。' },
    { q: '随机坐标写在循环外，每次会变吗？',
      opts: ['会', '不会'], a: 1,
      why: '只抽一次。' },
    { q: '撒点之前要做什么？',
      opts: ['落笔', '抬笔'], a: 1,
      why: '抬笔才不留线。' },
    { q: '<code>randint(-100, 100)</code> 能取到 -50 吗？',
      opts: ['不能', '能'], a: 1,
      why: '范围内都行。' },
    { q: '<code>goto</code> 之后要做什么才能再画？',
      opts: ['落笔', '抬笔'], a: 0,
      why: '落笔才画得出来。' },
    { q: '纵坐标只能是正数吗？',
      opts: ['是', '不是'], a: 1,
      why: '可以是负数。' },
    { q: '撒一把点的正确顺序是？',
      opts: ['抽坐标 → 抬笔 → goto → 落笔 → 点', '点 → goto → 抽坐标'], a: 0,
      why: '按这个顺序。' },
    { q: '不抬笔就 goto 会怎么样？',
      opts: ['没事', '一条线拖过去'], a: 1,
      why: '会拖线。' }
  ],

  fill: [
    { ask: '落在一条横线上的任意位置',
      code: 'import random\nimport turtle\nx = random.randint(-100, 100)\nturtle.pu()\nturtle.goto(____, 0)\nturtle.pd()\nturtle.dot(20)\nturtle.done()',
      answers: ['x'], hint: '横坐标装在哪个盒子' },
    { ask: '落在一条竖线上的任意位置',
      code: 'import random\nimport turtle\ny = random.randint(-100, 100)\nturtle.pu()\nturtle.goto(0, ____)\nturtle.pd()\nturtle.dot(20)\nturtle.done()',
      answers: ['y'], hint: '纵坐标装在哪个盒子' },
    { ask: '抽一个随机整数',
      code: 'import random\nimport turtle\nx = random.____(-100, 100)\nturtle.pu()\nturtle.goto(x, 0)\nturtle.pd()\nturtle.dot(20)\nturtle.done()',
      answers: ['randint'], hint: '七个字母' },
    { ask: '落在画面任意位置',
      code: 'import random\nimport turtle\nx = random.randint(-150, 150)\ny = random.randint(-150, 150)\nturtle.pu()\nturtle.goto(x, ____)\nturtle.pd()\nturtle.dot(20)\nturtle.done()',
      answers: ['y'], hint: '第二个空填纵坐标' },
    { ask: '落点后点一个点',
      code: 'import random\nimport turtle\nx = random.randint(-100, 100)\nturtle.pu()\nturtle.goto(x, 0)\nturtle.pd()\nturtle.____(20)\nturtle.done()',
      answers: ['dot'], hint: '点一下的那个指令' },
    { ask: '撒五个点',
      code: 'import random\nimport turtle\nfor i in range(5):\n    x = random.randint(-100, 100)\n    y = random.randint(-100, 100)\n    turtle.pu()\n    turtle.goto(____, y)\n    turtle.pd()\n    turtle.dot(10)\nturtle.done()',
      answers: ['x'], hint: '第一个空填横坐标' },
    { ask: '在随机位置画半径 20 的圆',
      code: 'import random\nimport turtle\nx = random.randint(-100, 100)\ny = random.randint(-100, 100)\nturtle.pu()\nturtle.goto(x, y)\nturtle.pd()\nturtle.circle(____)\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '随机横坐标，画一条线',
      code: 'import random\nimport turtle\nx = random.randint(-150, 150)\nturtle.goto(____, 0)\nturtle.done()',
      answers: ['x'], hint: '横坐标装在哪个盒子' },
    { ask: '从 -200 到 200',
      code: 'import random\nimport turtle\nx = random.randint(-____, 200)\nturtle.goto(x, 0)\nturtle.done()',
      answers: ['200'], hint: '负数那头是多少' },
    { ask: '移动时不要留下线',
      code: 'import random\nimport turtle\nx = random.randint(-100, 100)\ny = random.randint(-100, 100)\nturtle.____()\nturtle.goto(x, y)\nturtle.pd()\nturtle.dot(15)\nturtle.done()',
      answers: ['pu'], hint: '抬笔的两个字母' }
  ],

  program: {
    title: '随机撒 8 个点',
    note: '看重点：抽坐标那两句在循环里面，所以每个点的位置都不一样。抬笔 → goto → 落笔，这四行保证只留一个点、不留连线。每次执行，点的位置都会重新撒过。',
    code: 'import random\nimport turtle\nfor i in range(8):\n    x = random.randint(-140, 140)\n    y = random.randint(-100, 100)\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(12)\nturtle.done()'
  }
};
