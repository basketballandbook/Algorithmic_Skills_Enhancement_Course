/* 游戏篇 第 32 课 · 随机换个位置 —— 全局第 92 课 */
window.LESSON_92 = {
  id: 'L92',
  g: 92,
  no: '游戏篇 第 32 课',
  title: '随机换个位置',
  desc: '随机坐标 + 按键跳',
  animal: 'goldbear',

  teach: {
    pages: [
      {
        t: '按一下，它「唰」地跳走',
        p: [
          '前面按键都是「走一步」。这一课有意思：<b>按一下，海龟瞬间跳到画面上某个随机位置。</b>',
          '要跳，就得知道<b>跳到哪</b> —— 所以抽两个坐标。',
          '坐标是数字，所以 <code>randint</code> 正好能用。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="24" y="14" width="272" height="84" rx="8" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
      <g fill="#3f8a2f">
        <circle cx="70" cy="38" r="6"/><circle cx="150" cy="70" r="6"/>
        <circle cx="232" cy="44" r="6"/><circle cx="110" cy="84" r="6"/>
      </g>
      <path d="M70 38 L150 70 L232 44" fill="none" stroke="#9ad863" stroke-width="2" stroke-dasharray="5 4"/>
      <text x="24" y="112" font-size="10.5" font-weight="700" fill="#78907c">每按一次，落在新位置</text>
    </svg>`,
        note: '抽两个坐标，就知道跳到哪'
      },
      {
        t: '坐标可以是负数',
        p: [
          '<b><code>x = random.randint(-140, 140)</code></b>',
          '<b><code>y = random.randint(-100, 100)</code></b>',
          '注意范围是<b>以 0 为中心对称</b>的 —— 因为画布中间是 (0,0)，往左是负 x、往上是正 y。',
          '如果写成 <code>randint(0, 140)</code>，那只会跳到右上四分之一，<b>左上和下方永远去不到。</b>'
        ],
        tip: '想铺满整个画布，范围就要「以 0 为中心」。'
      },
      {
        t: '跳过去：抬笔 → goto → 落笔',
        p: [
          '<b><code>turtle.pu()</code></b> 抬笔',
          '<b><code>turtle.goto(x, y)</code></b> 跳过去',
          '<b><code>turtle.pd()</code></b> 落笔',
          '然后 <code>dot(15)</code> 留个记号。',
          '<b>不抬笔，海龟会从上一个位置拖一条线过来</b> —— 那就不是「跳」，是「爬」了。'
        ],
        tip: '「跳过去不留线」= pu + goto + pd，这三行。'
      },
      {
        t: '最关键：抽坐标要写在函数里',
        p: [
          '这是这一课真正要学的：',
          '<b>写在函数里</b> → 每按一次都重新抽 → 位置每次都变 ✅',
          '<b>写在外面</b> → 只抽一次 → 每按一次都跳到同一个地方 ❌',
          '因为你按一次只会执行函数里那几行，<b>函数外面早就跑完了，不会再抽。</b>',
          '<b>「每次都不一样」= 写在函数里。</b>'
        ],
        tip: '这是随机课的核心规律，从第 51 课一直讲到这。'
      },
      {
        t: '为什么海龟能「瞬移」',
        p: [
          '<code>goto</code> 本身就是瞬移 —— 它不管中间经过什么，直接改位置。',
          '只是<b>落笔状态下 goto 会画一条直线过去</b>，看起来像「走过去」。',
          '抬笔之后，那条线就没了，于是看起来是「唰地跳过去」。',
          '<b>goto 一直是瞬移，抬笔只是「不许留痕」。</b>'
        ],
        tip: 'goto 不改方向，只改位置。'
      },
      {
        t: '这个效果能做什么',
        p: [
          '<b>随机落点</b>：游戏里随机冒出目标、敌人',
          '<b>随机撒点</b>：星空、雪花、沙子',
          '<b>「跳一跳」小游戏</b>：按一下跳一格',
          '第 53 课「撒一把点」是「循环里撒」，这一课是「按键撒」—— <b>随机坐标的用法一样，只是触发方式不同。</b>'
        ],
        tip: '同一个「随机坐标」技巧，循环里和按键里都能用。'
      }
    ]
  },

  walk: {
    lead: '这段程序十一行：每按一次空格，就跳到一个随机位置并留下一个点。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\ndef jump():\n    x = random.randint(-140, 140)\n    y = random.randint(-100, 100)\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(15)\nturtle.onkey(jump, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>抽坐标 → 跳 → 点</b>，全在函数里。'
      },
      {
        t: '第 2~4 行：函数里抽两个坐标',
        code: 'def jump():\n    x = random.randint(-140, 140)\n    y = random.randint(-100, 100)',
        note: '<b>这两行缩进在函数里</b>，所以每按一次就重抽一次。<b>范围以 0 为中心</b>，能覆盖整个画布。'
      },
      {
        t: '第 5~8 行：跳过去，点一下',
        code: '    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(15)',
        note: '<b>抬笔 → 跳到 (x,y) → 落笔 → 画点。</b>不抬笔的话，会从上一个位置拖一条线过来。'
      },
      {
        t: '最后三行：绑空格，开听',
        code: 'turtle.onkey(jump, "space")\nturtle.listen()\nturtle.done()',
        note: '之后连点空格 —— 每点一次跳到新位置。'
      }
    ]
  },

  tf: [
    { q: '随机换个位置，就是随机抽 x 和 y 再 goto。', a: true,
      why: '两个坐标定一个点。' },
    { q: '坐标可以是负数。', a: true,
      why: '负 x 在左，负 y 在下。' },
    { q: '跳之前要抬笔，不然会拖线。', a: true,
      why: '不抬笔就留一条线。' },
    { q: '按空格可以让海龟跳到随机位置。', a: true,
      why: '绑个键就行。' },
    { q: '只抽一个坐标就能定位。', a: false,
      why: '要两个：横坐标和纵坐标。' },
    { q: '抽 x 和 y 要抽两次。', a: true,
      why: '各抽一次。' },
    { q: '<code>randint(-150, 150)</code> 不会抽到 0。', a: false,
      why: '0 在范围内，能抽到。' },
    { q: '每次跳的位置可能不同。', a: true,
      why: '每次都重新抽。' },
    { q: '<code>goto(x, y)</code> 的第一个数是纵坐标。', a: false,
      why: '第一个是横坐标（x）。' },
    { q: '随机跳和随机画点是两回事。', a: false,
      why: '都是“随机位置 + 画东西”，只是画什么不同。' }
  ],

  mc: [
    { q: '随机换个位置要抽几次？',
      opts: ['两次（x 和 y）', '一次'], a: 0,
      why: '两个坐标。' },
    { q: '跳之前要做什么？',
      opts: ['抬笔', '落笔'], a: 0,
      why: '不抬笔会拖线。' },
    { q: '坐标能是负数吗？',
      opts: ['能', '不能'], a: 0,
      why: '能。' },
    { q: '<code>goto(x, y)</code> 第一个数是什么？',
      opts: ['横坐标', '纵坐标'], a: 0,
      why: '先横后纵。' },
    { q: '只抽一个坐标能定位吗？',
      opts: ['能', '不能'], a: 1,
      why: '要两个。' },
    { q: '<code>randint(-150, 150)</code> 会抽到 0 吗？',
      opts: ['会', '不会'], a: 0,
      why: '0 在范围里。' },
    { q: '每次跳的位置一样吗？',
      opts: ['一样', '可能不同'], a: 1,
      why: '每次重新抽。' },
    { q: '随机跳和随机画点是一回事吗？',
      opts: ['是', '不是'], a: 1,
      why: '画的东西不同。' },
    { q: '想让海龟跳，只能绑空格吗？',
      opts: ['行，绑哪个键都行', '只能用空格'], a: 0,
      why: '随便绑。' },
    { q: '随机坐标写在函数里还是外面？',
      opts: ['函数里，每次按都变', '外面，只抽一次'], a: 0,
      why: '写函数里才每次都变。' }
  ],

  fill: [
    { ask: 'x 是 -150 到 150',
      code: 'import random\nx = random.randint(-150, ____)\ny = random.randint(-150, 150)',
      answers: ['150'], hint: '正数那头是多少' },
    { ask: 'y 也是 -150 到 150',
      code: 'import random\nx = random.randint(-150, 150)\ny = random.randint(-150, ____)',
      answers: ['150'], hint: '正数那头是多少' },
    { ask: '瞬移到 (x, y)',
      code: 'import random\nimport turtle\nx = random.randint(-150, 150)\ny = random.randint(-150, 150)\nturtle.pu()\nturtle.____(x, y)\nturtle.pd()\nturtle.done()',
      answers: ['goto'], hint: '四个字母' },
    { ask: '点一个大小 15 的点',
      code: 'import random\nimport turtle\nx = random.randint(-150, 150)\ny = random.randint(-150, 150)\nturtle.pu()\nturtle.goto(x, y)\nturtle.pd()\nturtle.dot(____)\nturtle.done()',
      answers: ['15'], hint: '题目里写的 15' },
    { ask: '按空格跳',
      code: 'import random\nimport turtle\ndef jump():\n    x = random.randint(-150, 150)\n    y = random.randint(-150, 150)\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(15)\nturtle.onkey(jump, "____")\nturtle.listen()\nturtle.done()',
      answers: ['space'], hint: '空格的英文' },
    { ask: '-250 到 250',
      code: 'import random\nx = random.randint(-250, ____)\ny = random.randint(-250, 250)',
      answers: ['250'], hint: '正数那头是多少' },
    { ask: '点大小 30',
      code: 'import random\nimport turtle\nx = random.randint(-150, 150)\ny = random.randint(-150, 150)\nturtle.pu()\nturtle.goto(x, y)\nturtle.pd()\nturtle.dot(____)\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '用红色点',
      code: 'import random\nimport turtle\nx = random.randint(-150, 150)\ny = random.randint(-150, 150)\nturtle.color("____")\nturtle.pu()\nturtle.goto(x, y)\nturtle.pd()\nturtle.dot(15)\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '跳之前先抬笔',
      code: 'import random\nimport turtle\nx = random.randint(-150, 150)\ny = random.randint(-150, 150)\nturtle.____()\nturtle.goto(x, y)\nturtle.pd()\nturtle.dot(15)\nturtle.done()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '屏幕出现 跳到 x y',
      code: 'import random\nimport turtle\nx = random.randint(-150, 150)\ny = random.randint(-150, 150)\nprint("跳到", x, ____)\nturtle.done()',
      answers: ['y'], hint: '第二个坐标' }
  ],

  program: {
    title: '按空格，跳到画面上随机一个位置',
    note: '执行后连点「空格」按钮 —— 每点一次海龟就跳到一个新的随机位置并留下一个点。因为抽坐标写在函数里，所以每次位置都不同。',
    code: 'import random\nimport turtle\ndef jump():\n    x = random.randint(-140, 140)\n    y = random.randint(-100, 100)\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(15)\nturtle.onkey(jump, "space")\nturtle.listen()\nturtle.done()'
  }
};
