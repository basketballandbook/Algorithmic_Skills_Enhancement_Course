/* 游戏篇 第 7 课 · 四个方向都能走 —— 全局第 67 课 */
window.LESSON_67 = {
  id: 'L67',
  g: 67,
  no: '游戏篇 第 7 课',
  title: '四个方向都能走',
  desc: '四个函数四个键',
  animal: 'bear',

  teach: {
    pages: [
      {
        t: '四个方向，拼起来',
        p: [
          '右边、左边、上边、下边，四个单键你都绑过了。',
          '现在把它们<b>放进同一个程序</b>里 —— 海龟就能自由走动了。',
          '写法毫无新意：<b>四个函数，四条 onkey，一次 listen。</b>'
        ],
        demo: `<svg viewBox="0 0 320 120">
      <circle cx="160" cy="60" r="16" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <g stroke="#3f8a2f" stroke-width="3" fill="none">
        <path d="M160 40 V18"/><path d="M160 80 V102"/>
        <path d="M140 60 H118"/><path d="M180 60 H202"/>
      </g>
      <g fill="#3f8a2f" font-size="11" font-weight="800">
        <text x="152" y="14">Up</text><text x="146" y="118">Down</text>
        <text x="88" y="64">Left</text><text x="206" y="64">Right</text>
      </g>
    </svg>`,
        note: '四个键各管一个方向，海龟就能随便走'
      },
      {
        t: '四个函数，一个方向一个',
        p: [
          '<b><code>def up():</code></b> → <code>seth(90)</code> + <code>fd(40)</code>',
          '<b><code>def down():</code></b> → <code>seth(270)</code> + <code>fd(40)</code>',
          '<b><code>def left():</code></b> → <code>seth(180)</code> + <code>fd(40)</code>',
          '<b><code>def right():</code></b> → <code>seth(0)</code> + <code>fd(40)</code>',
          '四个长得几乎一样，<b>只有角度不同</b>。这就是「一个方向一个函数」。'
        ],
        tip: '函数名不能重名 —— 这是四个函数能共存的前提。'
      },
      {
        t: '四条 onkey，一次 listen',
        p: [
          '<code>onkey(up, "Up")</code>　<code>onkey(down, "Down")</code>',
          '<code>onkey(left, "Left")</code>　<code>onkey(right, "Right")</code>',
          '四条，一个键一条。<b>函数名不加括号，键名加引号、大写开头。</b>',
          '最后 <b><code>listen()</code> 只写一次</b> —— 它是给整个键盘开机。'
        ],
        tip: '键越多，onkey 行数越多，但 listen 永远只写一次。'
      },
      {
        t: '为什么不用一个函数搞定',
        p: [
          '能不能写一个 <code>def go(d):</code> 接收方向参数，四个键都绑它？',
          '可以想，但 <b>onkey 不会传参数</b> —— 它只执行「无参数的函数」。',
          '所以按键函数几乎都是<b>一个键一个小函数</b>。',
          '（这也解释了为什么四个函数长得那么像 —— 这不是懒，是不得不分开写。）'
        ],
        tip: '按键函数不能带参数，所以只能一个键一个。'
      },
      {
        t: '这是所有方向控制游戏的地基',
        p: [
          '后面会做的：<b>走迷宫、贪吃蛇、接东西、打砖块</b>。',
          '它们的第 1 步全都是这四句话 —— <b>四个方向能走。</b>',
          '剩下的都是加规则：撞墙会怎样、吃到东西加分、碰到就结束。',
          '<b>先把「能动」做出来，游戏就有了一半。</b>'
        ],
        tip: '做游戏的顺序：先能动 → 再加规则 → 最后加画面。'
      },
      {
        t: '怎么验证四个键都好使',
        p: [
          '执行之后，<b>四个按钮一个一个点</b>：',
          '点「→」是不是往右？点「↑」是不是往上？',
          '有一种常见错：两个键绑了同一个函数（复制粘贴忘了改），<b>按上键却往右走</b>。',
          '<b>四个都试一遍，别只试一个。</b>'
        ],
        tip: '写完按键程序，一定每个键都点一次。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十行：四个函数、四条 onkey、一次 listen，海龟就能四方向走。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef up():\n    turtle.seth(90)\n    turtle.fd(40)\ndef down():\n    turtle.seth(270)\n    turtle.fd(40)\ndef left():\n    turtle.seth(180)\n    turtle.fd(40)\ndef right():\n    turtle.seth(0)\n    turtle.fd(40)\nturtle.onkey(up, "Up")\nturtle.onkey(down, "Down")\nturtle.onkey(left, "Left")\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
        note: '结构非常整齐：<b>四个 def（各三行）+ 四条 onkey + listen + done</b>。'
      },
      {
        t: '第 2~13 行：四个方向的函数',
        code: 'def up():\n    turtle.seth(90)\n    turtle.fd(40)',
        note: '这段是「上」：<code>seth(90)</code> 朝上、<code>fd(40)</code> 走 40 步。<b>下面三个结构一模一样，只换了角度</b>（270 / 180 / 0）。',
        tip: '四个函数里只有 seth 的数字不同，其他全一样。'
      },
      {
        t: '第 14~17 行：四条 onkey',
        code: 'turtle.onkey(up, "Up")\nturtle.onkey(down, "Down")\nturtle.onkey(left, "Left")\nturtle.onkey(right, "Right")',
        note: '<b>一个键一条，函数名对得上键名。</b>比如 <code>up</code> 对应 <code>"Up"</code> —— 名字对不上就会「按上键往右跑」。'
      },
      {
        t: '第 18~20 行：开听，进入等待',
        code: 'turtle.listen()\nturtle.done()',
        note: '<b>listen 只写一次</b>，之后「↑↓←→」四个按钮都能用。<code>done()</code> 进入等待状态 —— 这就是一个能自由走动的小海龟了。'
      }
    ]
  },

  tf: [
    { q: '四个方向要写四个函数。', a: true,
      why: '一个方向一个。' },
    { q: '要写四条 <code>onkey</code>。', a: true,
      why: '一条绑一个键。' },
    { q: '<code>listen()</code> 要写四次。', a: false,
      why: '一次就够。' },
    { q: '四个函数名不能重复。', a: true,
      why: '重名会互相覆盖。' },
    { q: '这样就做成了最基础的“四方向移动”。', a: true,
      why: '后面所有游戏都从这里开始。' },
    { q: '任何程序都必须把四个方向的函数写满，一个都不能少。', a: false,
      why: '想要几个方向就写几个，不一定非要四个。' },
    { q: '按上键，海龟往屏幕上方走。', a: true,
      why: 'up 里写的是 seth(90)。' },
    { q: '四个键绑好之后，按哪个方向都动。', a: true,
      why: '四个都绑上了。' },
    { q: '函数名和键名必须一模一样。', a: false,
      why: '完全无关，函数名随便起。' },
    { q: '四个函数里的 seth 值可以随便写，不影响方向。', a: false,
      why: 'seth 的值决定朝哪走。' }
  ],

  mc: [
    { q: '四个方向要写几个函数？',
      opts: ['四个', '一个'], a: 0,
      why: '一个方向一个。' },
    { q: '要写几条 <code>onkey</code>？',
      opts: ['四条', '一条'], a: 0,
      why: '一条绑一个键。' },
    { q: '<code>listen()</code> 要写几次？',
      opts: ['四次', '一次'], a: 1,
      why: '一次就够。' },
    { q: '四个函数名能重复吗？',
      opts: ['不能', '能'], a: 0,
      why: '重名会覆盖。' },
    { q: '<code>up</code> 函数里 <code>seth</code> 多少？',
      opts: ['<code>90</code>', '<code>270</code>'], a: 0,
      why: '90 朝上。' },
    { q: '<code>down</code> 函数里 <code>seth</code> 多少？',
      opts: ['<code>90</code>', '<code>270</code>'], a: 1,
      why: '270 朝下。' },
    { q: '<code>left</code> 函数里 <code>seth</code> 多少？',
      opts: ['<code>180</code>', '<code>0</code>'], a: 0,
      why: '180 朝左。' },
    { q: '<code>right</code> 函数里 <code>seth</code> 多少？',
      opts: ['<code>180</code>', '<code>0</code>'], a: 1,
      why: '0 朝右。' },
    { q: '函数名必须和键名一样吗？',
      opts: ['必须', '不用'], a: 1,
      why: '毫无关系。' },
    { q: '这套写法是后面游戏里什么的基础？',
      opts: ['控制方向', '画图'], a: 0,
      why: '控制方向。' }
  ],

  fill: [
    { ask: 'up 函数朝上',
      code: 'import turtle\ndef up():\n    turtle.seth(____)\n    turtle.fd(40)\ndef down():\n    turtle.seth(270)\n    turtle.fd(40)\nturtle.onkey(up, "Up")\nturtle.onkey(down, "Down")\nturtle.listen()\nturtle.done()',
      answers: ['90'], hint: '朝上是几度' },
    { ask: 'down 函数朝下',
      code: 'import turtle\ndef up():\n    turtle.seth(90)\n    turtle.fd(40)\ndef down():\n    turtle.seth(____)\n    turtle.fd(40)\nturtle.onkey(up, "Up")\nturtle.onkey(down, "Down")\nturtle.listen()\nturtle.done()',
      answers: ['270'], hint: '朝下是几度' },
    { ask: 'left 函数朝左',
      code: 'import turtle\ndef up():\n    turtle.seth(90)\n    turtle.fd(40)\ndef left():\n    turtle.seth(____)\n    turtle.fd(40)\nturtle.onkey(up, "Up")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['180'], hint: '朝左是几度' },
    { ask: 'right 函数朝右',
      code: 'import turtle\ndef up():\n    turtle.seth(90)\n    turtle.fd(40)\ndef right():\n    turtle.seth(____)\n    turtle.fd(40)\nturtle.onkey(up, "Up")\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['0'], hint: '朝右是几度' },
    { ask: 'up 绑到上键',
      code: 'import turtle\ndef up():\n    turtle.seth(90)\n    turtle.fd(40)\ndef down():\n    turtle.seth(270)\n    turtle.fd(40)\nturtle.onkey(up, "____")\nturtle.onkey(down, "Down")\nturtle.listen()\nturtle.done()',
      answers: ['Up'], hint: '上键的英文' },
    { ask: 'up 也走 50 步',
      code: 'import turtle\ndef up():\n    turtle.seth(90)\n    turtle.fd(____)\ndef down():\n    turtle.seth(270)\n    turtle.fd(50)\nturtle.onkey(up, "Up")\nturtle.onkey(down, "Down")\nturtle.listen()\nturtle.done()',
      answers: ['50'], hint: '和 down 一样长' },
    { ask: '往右走用红笔',
      code: 'import turtle\ndef right():\n    turtle.color("____")\n    turtle.seth(0)\n    turtle.fd(40)\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: 'down 用 5 号粗',
      code: 'import turtle\ndef down():\n    turtle.width(____)\n    turtle.seth(270)\n    turtle.fd(40)\nturtle.onkey(down, "Down")\nturtle.listen()\nturtle.done()',
      answers: ['5'], hint: '题目里写的 5' },
    { ask: '往左走不拖线（走完落笔）',
      code: 'import turtle\ndef left():\n    turtle.pu()\n    turtle.seth(180)\n    turtle.fd(40)\n    turtle.____()\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['pd'], hint: '落笔的两个字母' },
    { ask: '往右走完点个小点',
      code: 'import turtle\ndef right():\n    turtle.seth(0)\n    turtle.fd(40)\n    turtle.dot(____)\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['10'], hint: '题目里写的 10' }
  ],

  program: {
    title: '四个键都能走',
    note: '执行之后下面会出现「↑」「↓」「←」「→」四个按钮 —— 点哪个方向，海龟就往哪个方向走 40 步。这就是一个能自由走动的小海龟了。',
    code: 'import turtle\ndef up():\n    turtle.seth(90)\n    turtle.fd(40)\ndef down():\n    turtle.seth(270)\n    turtle.fd(40)\ndef left():\n    turtle.seth(180)\n    turtle.fd(40)\ndef right():\n    turtle.seth(0)\n    turtle.fd(40)\nturtle.onkey(up, "Up")\nturtle.onkey(down, "Down")\nturtle.onkey(left, "Left")\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()'
  }
};
