/* 游戏篇 第 3 课 · 按左键往左走 —— 全局第 63 课 */
window.LESSON_63 = {
  id: 'L63',
  g: 63,
  no: '游戏篇 第 3 课',
  title: '按左键往左走',
  desc: 'seth(180)',
  animal: 'cat',

  teach: {
    pages: [
      {
        t: '往左走，换个数就行',
        p: [
          '会往右了，往左就简单了 —— <b>套路一模一样，只换两样东西</b>：',
          '<b>方向</b>：<code>seth(0)</code> → <code>seth(180)</code>',
          '<b>键名</b>：<code>"Right"</code> → <code>"Left"</code>',
          '其他一个字都不用改。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <path d="M230 66 H80" stroke="#3e9cd6" stroke-width="4" stroke-linecap="round"/>
      <path d="M80 66 l16 -8 v16 z" fill="#3e9cd6"/>
      <circle cx="240" cy="66" r="10" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <text x="120" y="44" font-size="11" font-family="Consolas,monospace" fill="#2f78a8">seth(180) + fd</text>
      <text x="120" y="94" font-size="10.5" font-weight="700" fill="#78907c">往左走，x 变小</text>
    </svg>`,
        note: '朝左走的时候，横坐标会越来越小'
      },
      {
        t: '键名改成 "Left"',
        p: [
          '<code>turtle.onkey(left, "Left")</code>',
          '方向键的四个键名：<b><code>"Right"</code> 右、<code>"Left"</code> 左、<code>"Up"</code> 上、<code>"Down"</code> 下</b>。',
          '<b>首字母要大写</b>，而且必须加引号。',
          '写成 <code>"left"</code>（小写）或 <code>Left</code>（不加引号）都不行。'
        ],
        tip: '方向键名是「大写开头 + 引号」，两个都不能少。'
      },
      {
        t: '往左走，x 会变小',
        p: [
          '记住坐标的方向：<b>往右 x 变大，往左 x 变小</b>。',
          '所以往左走 30 步，x 就减 30。',
          '这一点在第 55 课做过「撞到边就回头」的程序时很有用 —— <b>判断边界就是看 x 有没有太负。</b>'
        ],
        tip: '右 +、左 -、上 +、下 -（第二个数是上下）。'
      },
      {
        t: 'seth(180) 和 seth(-180) 一样',
        p: [
          '这两种写法<b>表示同一个方向</b>：',
          '<code>seth(180)</code> 和 <code>seth(-180)</code> 都是朝左。',
          '同理 <code>seth(270)</code> 和 <code>seth(-90)</code> 都是朝下。',
          '因为转 360 度就回来了，所以 180 和 -180 差 360，方向相同。'
        ],
        tip: '角度加减 360，方向不变。'
      },
      {
        t: '这一课的步长是输入来的',
        p: [
          '注意这个程序多了一行：<code>n = int(input("一步多远："))</code>',
          '函数里用的是 <code>turtle.fd(n)</code>，不是写死的 30。',
          '所以<b>按一次走多远，是玩家自己定的</b> —— 这就是「输入决定参数」。',
          '<b>输入只问一次，但那一个 n 每次按键都在用。</b>'
        ],
        tip: 'n 在函数外面定义，函数里面能用 —— 这叫「外层变量」。'
      },
      {
        t: '你现在已经会「控制」了',
        p: [
          '按一下 -> 动一下，这就是最基础的控制。',
          '游戏和画图最大的区别就在这：<b>画图是程序说了算，游戏是你说了算。</b>',
          '下一课把左右两个键都绑上，就能真正「来回开」了。'
        ],
        tip: '「按键 → 动作」是最小的游戏循环。'
      }
    ]
  },

  walk: {
    lead: '这段程序十行：先问一步多远，然后按左键就往左走。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = int(input("一步多远："))\ndef left():\n    turtle.seth(180)\n    turtle.fd(n)\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
        note: '和上一课比，改了<b>两个地方</b>：<code>seth(180)</code> 和 <code>"Left"</code>。另外多了输入那行。'
      },
      {
        t: '第 2 行：问一步多远',
        code: 'n = int(input("一步多远："))',
        note: '要拿它当步数，所以<b>套 int</b>。<b>这行在函数之前执行</b>，等玩家填完，才定义函数、才绑定按键。'
      },
      {
        t: '第 3~5 行：口令：朝左，走 n 步',
        code: 'def left():\n    turtle.seth(180)\n    turtle.fd(n)',
        note: '<b><code>seth(180)</code> 朝左</b>，然后 <code>fd(n)</code> 走 n 步。<b>n 是外面那个盒子里的数</b> —— 函数能读到外层变量。'
      },
      {
        t: '第 6~9 行：绑左键，开听，等待',
        code: 'turtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
        note: '<code>"Left"</code> 大写开头加引号。<code>listen()</code> 开始收键盘，<code>done()</code> 进入等待。<b>之后每按一次左键，就往左走 n 步。</b>'
      }
    ]
  },

  tf: [
    { q: '<code>seth(180)</code> 是朝左。', a: true,
      why: '180 度在左边。' },
    { q: '朝左的时候 <code>fd</code> 会往左走。', a: true,
      why: 'fd 永远沿着头的方向。' },
    { q: '左键的名字是 <code>"Left"</code>。', a: true,
      why: 'Left 是左。' },
    { q: '左键的名字是 <code>"L"</code>。', a: false,
      why: '要写完整：Left。' },
    { q: '只要绑了左键，不写 <code>listen()</code> 也能用。', a: false,
      why: '没有 listen 按什么都没反应。' },
    { q: '一条 <code>onkey</code> 只绑一个键。', a: true,
      why: '要绑两个就写两条。' },
    { q: '<code>seth(180)</code> 和 <code>seth(-180)</code> 是同一个方向。', a: true,
      why: '往相反方向转一样多，朝向相同。' },
    { q: '朝左走 30 步，x 会变小。', a: true,
      why: '往左就是 x 减小。' },
    { q: '按左键往左走，不用管头朝哪。', a: false,
      why: '函数里必须先 seth(180)。' },
    { q: '<code>seth(180)</code> 之后画线，线会往右延伸。', a: false,
      why: '会往左延伸。' }
  ],

  mc: [
    { q: '朝左是 <code>seth</code> 多少？',
      opts: ['<code>180</code>', '<code>90</code>'], a: 0,
      why: '180 度朝左。' },
    { q: '左键的名字是什么？',
      opts: ['<code>L</code>', '<code>Left</code>'], a: 1,
      why: '写完整 Left。' },
    { q: '朝左走 30 步，x 会怎么样？',
      opts: ['变小', '变大'], a: 0,
      why: '往左 x 减小。' },
    { q: '<code>seth(-180)</code> 等于朝哪？',
      opts: ['右', '左'], a: 1,
      why: '和 seth(180) 一样。' },
    { q: '绑了键还要写什么？',
      opts: ['<code>listen</code>', '<code>done</code>'], a: 0,
      why: 'listen 才开始听。' },
    { q: '不写 <code>listen</code> 会怎么样？',
      opts: ['正常', '按了没反应'], a: 1,
      why: '没开始听键盘。' },
    { q: '<code>seth(180)</code> 之后 <code>fd</code> 往哪走？',
      opts: ['左', '右'], a: 0,
      why: '沿着头的方向。' },
    { q: '一条 <code>onkey</code> 能绑两个键吗？',
      opts: ['不能', '能'], a: 0,
      why: '一条绑一个。' },
    { q: '朝右走 x 变大，朝左走 x 怎么变？',
      opts: ['变小', '不变'], a: 0,
      why: '变小。' },
    { q: '<code>seth(180)</code> 和 <code>seth(540)</code> 是同一方向吗？',
      opts: ['不是', '是'], a: 1,
      why: '540 = 180 + 360，转了一圈多。' }
  ],

  fill: [
    { ask: '朝左',
      code: 'import turtle\ndef left():\n    turtle.seth(____)\n    turtle.fd(30)\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['180'], hint: '朝左是几度' },
    { ask: '按一下走 30 步',
      code: 'import turtle\ndef left():\n    turtle.seth(180)\n    turtle.fd(____)\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '按左键才动',
      code: 'import turtle\ndef left():\n    turtle.seth(180)\n    turtle.fd(30)\nturtle.onkey(left, "____")\nturtle.listen()\nturtle.done()',
      answers: ['Left'], hint: '左键的英文' },
    { ask: '按左键执行 left',
      code: 'import turtle\ndef left():\n    turtle.seth(180)\n    turtle.fd(30)\nturtle.onkey(____, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['left'], hint: '函数叫什么' },
    { ask: '键盘管用',
      code: 'import turtle\ndef left():\n    turtle.seth(180)\n    turtle.fd(30)\nturtle.onkey(left, "Left")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '按一下走 50 步',
      code: 'import turtle\ndef left():\n    turtle.seth(180)\n    turtle.fd(____)\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['50'], hint: '题目里写的 50' },
    { ask: '按左键用红笔画',
      code: 'import turtle\ndef left():\n    turtle.color("____")\n    turtle.seth(180)\n    turtle.fd(40)\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '5 号粗',
      code: 'import turtle\ndef left():\n    turtle.width(____)\n    turtle.seth(180)\n    turtle.fd(40)\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['5'], hint: '题目里写的 5' },
    { ask: '走过去不拖线（走完落笔）',
      code: 'import turtle\ndef left():\n    turtle.pu()\n    turtle.seth(180)\n    turtle.fd(40)\n    turtle.____()\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['pd'], hint: '落笔的两个字母' },
    { ask: '步长用输入的数',
      code: 'import turtle\nn = int(input("一步多远："))\ndef left():\n    turtle.seth(180)\n    turtle.fd(____)\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['n'], hint: '写盒子名' }
  ],

  program: {
    title: '按左键，往左走 30 步',
    note: '先点「▶ 执行」，然后连点几下「←」按钮 —— 海龟一路往左。注意它走的时候 x 越来越小。',
    inputs: ['30'],
    code: 'import turtle\nn = int(input("一步多远："))\ndef left():\n    turtle.seth(180)\n    turtle.fd(n)\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()'
  }
};
