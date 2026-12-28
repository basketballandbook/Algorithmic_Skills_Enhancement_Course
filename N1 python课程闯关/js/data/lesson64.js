/* 游戏篇 第 4 课 · 左右两个键都绑上 —— 全局第 64 课 */
window.LESSON_64 = {
  id: 'L64',
  g: 64,
  no: '游戏篇 第 4 课',
  title: '左右两个键都绑上',
  desc: '两个函数两个键',
  animal: 'penguin',

  teach: {
    pages: [
      {
        t: '一个键会了，两个键呢',
        p: [
          '左键、右键分别会绑了。现在想让<b>两个键同时都好使</b>。',
          '办法直白得有点意外：<b>两个键就写两个函数，绑两条 onkey。</b>',
          '不需要什么特殊语法，就是「各管各的」。'
        ],
        demo: `<svg viewBox="0 0 320 116">
      <rect x="16" y="14" width="288" height="88" rx="8" fill="#24302a"/>
      <text x="26" y="38" font-size="10.5" font-family="Consolas,monospace" fill="#8fd6ff">def right(): seth(0) fd(n)</text>
      <text x="26" y="60" font-size="10.5" font-family="Consolas,monospace" fill="#8fd6ff">def left():  seth(180) fd(n)</text>
      <text x="26" y="84" font-size="10.5" font-family="Consolas,monospace" fill="#ffe066">onkey(right,"Right")  onkey(left,"Left")  listen()</text>
    </svg>`,
        note: '两个函数、两条 onkey、一次 listen'
      },
      {
        t: '两个函数，各管一个方向',
        p: [
          '<b><code>def right():</code></b> 里面是 <code>seth(0)</code> + <code>fd(n)</code>',
          '<b><code>def left():</code></b> 里面是 <code>seth(180)</code> + <code>fd(n)</code>',
          '<b>函数名不能重名</b> —— 两个都叫 go 的话，后面那个会把前面那个盖掉。',
          '所以给它们起个看得懂的名字：right、left。'
        ],
        tip: '一个功能一个函数，一个函数一个名字。'
      },
      {
        t: '两条 onkey，一次 listen',
        p: [
          '<code>onkey(right, "Right")</code>　<code>onkey(left, "Left")</code>',
          '<b>每个键写一条。</b>想加第三个键？再写一条。',
          '<b><code>listen()</code> 只写一次</b> —— 它是给整个键盘「开机」，不是给某个键开的。',
          '写两遍 listen 也不会报错，但没必要。'
        ],
        tip: 'onkey 一个键一条，listen 全局一次。'
      },
      {
        t: 'listen 一次就够的原因',
        p: [
          '可以把 <code>listen</code> 想成「<b>打开耳朵</b>」。',
          '耳朵一开，所有登记过的键都能听见了 —— 不需要为每个键单独开一次。',
          '所以顺序是：<b>先把所有键都 onkey 登记好，最后 listen 一次性开听。</b>',
          '如果 listen 写在 onkey 之前，后面的键可能收不到。'
        ],
        tip: '先登记完所有键，最后再 listen。'
      },
      {
        t: '各管各的，互不影响',
        p: [
          '按右键 → 只执行 <code>right</code>；按左键 → 只执行 <code>left</code>。',
          '两个函数互不干扰 —— 这就是「分工」。',
          '所以你可以放心加第三个、第四个：<b>加一个函数 + 一条 onkey，不用改前面的。</b>',
          '<b>这就是「一个功能一个函数」的好处。</b>'
        ],
        tip: '好设计：加功能不用改老代码。'
      },
      {
        t: '输入的 n 两边共用',
        p: [
          '注意两个函数都用了同一个 <code>n</code>：',
          '<code>right</code> 里 <code>fd(n)</code>，<code>left</code> 里也 <code>fd(n)</code>。',
          '<b>所以往左往右走的步长是一样的</b>，都是玩家填的那个数。',
          '如果想让两边不一样（比如往右走大步、往左走小步），就得分成两个盒子。'
        ],
        tip: '共用一个变量，就是「两边一样」；分开就是「各走各的」。'
      }
    ]
  },

  walk: {
    lead: '这段程序十三行：两个函数各管一个方向，绑两条 onkey，开一次 listen。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = int(input("一步多远："))\ndef right():\n    turtle.seth(0)\n    turtle.fd(n)\ndef left():\n    turtle.seth(180)\n    turtle.fd(n)\nturtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
        note: '结构非常整齐：<b>问步长 → 两个函数 → 两条 onkey → 一次 listen</b>。'
      },
      {
        t: '第 2 行：问步长',
        code: 'n = int(input("一步多远："))',
        note: '问一次，两个函数都能用。<b>写在所有 def 之前</b>，保证定义函数时 n 已经有了。'
      },
      {
        t: '第 3~9 行：两个方向的函数',
        code: 'def right():\n    turtle.seth(0)\n    turtle.fd(n)',
        note: '<code>right</code> 朝右走 n 步。下面的 <code>left</code> 结构完全一样，<b>只是 <code>seth(180)</code> 和函数名不同</b>。'
      },
      {
        t: '第 10~13 行：绑定、开听、等待',
        code: 'turtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
        note: '<b>两条 onkey 各管一个键</b>（函数名都不加括号），然后<b>一次 listen</b> 开听。之后「←」「→」两个按钮都能用，海龟就能来回跑了。'
      }
    ]
  },

  tf: [
    { q: '两个键要写两个函数，一个管一个。', a: true,
      why: '各管一边。' },
    { q: '一条 onkey 绑一个键，绑两个键要写两条。', a: true,
      why: '一条一个。' },
    { q: '两个函数可以同名。', a: false,
      why: '同名后面会覆盖前面。' },
    { q: '<code>onkey(right, "Right")</code> 和 <code>onkey(left, "Left")</code> 各管各的。', a: true,
      why: '互不影响。' },
    { q: '<code>listen()</code> 只需要写一次。', a: true,
      why: '它是给整个键盘开机。' },
    { q: '两个函数里，后写的会覆盖前面的。', a: false,
      why: '函数名不同就不覆盖。' },
    { q: '右边用 <code>seth(0)</code>，左边用 <code>seth(180)</code>。', a: true,
      why: '方向不同。' },
    { q: '一个函数只能绑一个键。', a: true,
      why: '要绑两个键就再写一条 onkey。' },
    { q: '同一时刻，左右两个键会一起触发。', a: false,
      why: '一次按一个键，触发一个函数。' },
    { q: '函数名必须叫 right 和 left。', a: false,
      why: '随便起，看得懂就好。' }
  ],

  mc: [
    { q: '两个键要写几个函数？',
      opts: ['两个', '一个'], a: 0,
      why: '一个管一边。' },
    { q: '绑两个键要写几条 <code>onkey</code>？',
      opts: ['一条', '两条'], a: 1,
      why: '一条绑一个键。' },
    { q: '两个函数能同名吗？',
      opts: ['不能', '能'], a: 0,
      why: '同名会互相覆盖。' },
    { q: '<code>listen()</code> 要写几次？',
      opts: ['每个键写一次', '一次就够'], a: 1,
      why: '一次给整个键盘开机。' },
    { q: '左边用 <code>seth</code> 多少？',
      opts: ['<code>0</code>', '<code>180</code>'], a: 1,
      why: '180 度朝左。' },
    { q: '右边用 <code>seth</code> 多少？',
      opts: ['<code>0</code>', '<code>90</code>'], a: 0,
      why: '0 度朝右。' },
    { q: '按左键执行哪个函数？',
      opts: ['<code>right</code>', '<code>left</code>'], a: 1,
      why: '左键配 left。' },
    { q: '绑了左键之后，右键还能绑别的函数吗？',
      opts: ['能', '不能'], a: 0,
      why: '每个键独立。' },
    { q: '两个键绑好，按哪个都动吗？',
      opts: ['都动', '只有一个能动'], a: 0,
      why: '两个都绑好了。' },
    { q: '函数名必须叫 right 和 left 吗？',
      opts: ['必须', '随便起'], a: 1,
      why: '看得懂就好。' }
  ],

  fill: [
    { ask: '右边那个函数叫什么',
      code: 'import turtle\ndef ____():\n    turtle.seth(0)\n    turtle.fd(30)\ndef left():\n    turtle.seth(180)\n    turtle.fd(30)\nturtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['right'], hint: '五个字母，右边' },
    { ask: '绑左键',
      code: 'import turtle\ndef right():\n    turtle.seth(0)\n    turtle.fd(30)\ndef left():\n    turtle.seth(180)\n    turtle.fd(30)\nturtle.onkey(____, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['left'], hint: '左边那个函数叫什么' },
    { ask: 'right 里朝右',
      code: 'import turtle\ndef right():\n    turtle.seth(____)\n    turtle.fd(30)\ndef left():\n    turtle.seth(180)\n    turtle.fd(30)\nturtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['0'], hint: '朝右是几度' },
    { ask: 'left 里朝左',
      code: 'import turtle\ndef right():\n    turtle.seth(0)\n    turtle.fd(30)\ndef left():\n    turtle.seth(____)\n    turtle.fd(30)\nturtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['180'], hint: '朝左是几度' },
    { ask: '键盘管用',
      code: 'import turtle\ndef right():\n    turtle.seth(0)\n    turtle.fd(30)\ndef left():\n    turtle.seth(180)\n    turtle.fd(30)\nturtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '左边也走 50',
      code: 'import turtle\ndef right():\n    turtle.seth(0)\n    turtle.fd(50)\ndef left():\n    turtle.seth(180)\n    turtle.fd(____)\nturtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['50'], hint: '和右边一样长' },
    { ask: '右边红，左边蓝',
      code: 'import turtle\ndef right():\n    turtle.color("red")\n    turtle.seth(0)\n    turtle.fd(40)\ndef left():\n    turtle.color("____")\n    turtle.seth(180)\n    turtle.fd(40)\nturtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['blue'], hint: '只要引号里的字' },
    { ask: '两边都 5 号粗',
      code: 'import turtle\ndef right():\n    turtle.width(____)\n    turtle.seth(0)\n    turtle.fd(40)\ndef left():\n    turtle.width(5)\n    turtle.seth(180)\n    turtle.fd(40)\nturtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['5'], hint: '和左边一样' },
    { ask: 'left 里走完要落笔',
      code: 'import turtle\ndef right():\n    turtle.pu()\n    turtle.seth(0)\n    turtle.fd(40)\n    turtle.pd()\ndef left():\n    turtle.pu()\n    turtle.seth(180)\n    turtle.fd(40)\n    turtle.____()\nturtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['pd'], hint: '落笔的两个字母' },
    { ask: '左右都用同一个盒子',
      code: 'import turtle\nn = int(input("一步多远："))\ndef right():\n    turtle.seth(0)\n    turtle.fd(____)\ndef left():\n    turtle.seth(180)\n    turtle.fd(n)\nturtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['n'], hint: '写盒子名' }
  ],

  program: {
    title: '左键往左，右键往右',
    note: '执行之后下面会有「←」和「→」两个按钮 —— 想往哪边点哪个，海龟就来回跑。两个函数各管一个方向，这就是最基础的“控制”。',
    inputs: ['30'],
    code: 'import turtle\nn = int(input("一步多远："))\ndef right():\n    turtle.seth(0)\n    turtle.fd(n)\ndef left():\n    turtle.seth(180)\n    turtle.fd(n)\nturtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()'
  }
};
