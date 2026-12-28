/* 游戏篇 第 55 课 · 走到边就停下 —— 全局第 115 课 */
window.LESSON_115 = {
  id: 'L115',
  g: 115,
  no: '游戏篇 第 55 课',
  title: '走到边就停下',
  desc: 'xcor / 边界判断',
  animal: 'plumowl',

  teach: {
    pages: [
      {
        t: '一直走会跑出画面',
        p: [
          '键盘控制的海龟一直往右按，会<b>跑出画布外面</b>，看不见了。',
          '能不能<b>拦住它</b>？到了边上就走不动。',
          '办法：<b>走之前先看一眼自己在哪</b> —— 需要一个「读坐标」的工具。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <rect x="24" y="14" width="272" height="80" rx="8" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
      <rect x="272" y="14" width="26" height="80" rx="6" fill="#f5b3ae" opacity=".55"/>
      <circle cx="266" cy="54" r="11" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <text x="188" y="106" font-size="10" font-weight="800" fill="#c03a34">到这儿就不许走了</text>
      <text x="30" y="34" font-size="10" font-weight="700" fill="#78907c">x = 150</text>
    </svg>`,
        note: '走到边界就停住'
      },
      {
        t: '第一步：读坐标 xcor()',
        p: [
          '<b><code>turtle.xcor()</code></b> —— 读出<b>现在的横坐标</b>。',
          '<b><code>turtle.ycor()</code></b> —— 读纵坐标（这一课不用）。',
          '它和 <code>fd</code> 不一样：<b>fd 是「走」，xcor 是「问自己在哪」。</b>',
          '括号里空的，因为它不需要参数 —— 只是回来告诉你一个数。'
        ],
        tip: '带 () 但是空括号，说明它是「来取一个值」，不是「做一个动作」。'
      },
      {
        t: '第二步：判断能不能走',
        p: [
          '<b><code>if turtle.xcor() &lt; 150:</code></b> → 还没到右边，可以走',
          '<code>else:</code> → 已经到边了，提示一下',
          '<b>为什么要 150？</b>因为画布右边界大概在这个位置。',
          '所以判断的是「<b>我还能不能往右挪 30 步</b>」（第 55 课那个撞边程序用过同样的思路）。'
        ],
        tip: '150 是「右边界」的近似值，你可以自己调。'
      },
      {
        t: '第三步：往左就反过来',
        p: [
          '往左走到边，x 会变成很大的负数（因为左是负方向）。',
          '所以判断是 <b><code>if turtle.xcor() &gt; -150:</code></b> —— <b>注意是「大于 -150」</b>。',
          '想一下：x = -140 说明还在里面（-140 > -150，成立，能走）；',
          'x = -160 说明出去了（-160 > -150 不成立，不能走）。<b>逻辑正好对。</b>'
        ],
        tip: '左边是负数，所以比较方向也反过来了 —— 这里最容易写错。'
      },
      {
        t: '第四步：两个方向各写一个函数',
        p: [
          '<b><code>def right():</code></b> 管右，<b><code>def left():</code></b> 管左。',
          '各绑一个键：<code>onkey(right, "Right")</code>、<code>onkey(left, "Left")</code>。',
          '然后 <code>listen()</code> 开始听。',
          '<b>结构就是第 64 课那个「两个键」模式，只是每个函数里多了个 if。</b>'
        ],
        tip: '按键函数里放什么都可以 —— 判断、画图、循环，随便。'
      },
      {
        t: '这就是所有游戏的「边界」',
        p: [
          '你玩过的每个游戏都有边界：<b>角色不会走出屏幕。</b>',
          '实现方式就是这一课：<b>移动之前，先算一下「走过去会不会越界」。</b>',
          '更严格的做法是「<b>走到边上就贴住，不许再走</b>」，而不是「不让走」——',
          '但原理一样：<b>用坐标判断，再决定要不要动。</b>',
          '后面第 119 课「接东西」、第 120 课「小迷宫」，都靠这一招。'
        ],
        tip: '「判断在先，动作在后」—— 这就是边界控制的全部秘密。'
      }
    ]
  },

  walk: {
    lead: '这段程序十八行：往右走到 x=150 就停，往左走到 x=-150 也停。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef right():\n    if turtle.xcor() < 150:\n        turtle.seth(0)\n        turtle.fd(30)\n    else:\n        print("右边到边了")\ndef left():\n    if turtle.xcor() > -150:\n        turtle.seth(180)\n        turtle.fd(30)\n    else:\n        print("左边到边了")\nturtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
        note: '<b>两个函数，各带一个边界判断</b>。'
      },
      {
        t: '第 2~7 行：往右，先判断',
        code: 'def right():\n    if turtle.xcor() < 150:\n        turtle.seth(0)\n        turtle.fd(30)\n    else:\n        print("右边到边了")',
        note: '<b>先读坐标、比 150</b>：没到就 seth(0) + fd(30)，到边就 print 一句。<b>判断包住了动作。</b>'
      },
      {
        t: '第 8~13 行：往左，符号反过来',
        code: 'def left():\n    if turtle.xcor() > -150:\n        turtle.seth(180)\n        turtle.fd(30)\n    else:\n        print("左边到边了")',
        note: '<b>注意是 <code>&gt; -150</code></b> —— 左边是负数，所以比较方向反了。<b>seth(180) 是朝左。</b>'
      },
      {
        t: '最后四行：绑两个键',
        code: 'turtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
        note: '两个键各管一边。<b>连点「→」到 x=150 附近就走不动，控制台会说「右边到边了」。</b>'
      }
    ]
  },

  tf: [
    { q: '<code>turtle.xcor()</code> 读出当前的横坐标。', a: true,
      why: 'x coordinate。' },
    { q: '<code>turtle.ycor()</code> 读出当前的纵坐标。', a: true,
      why: 'y coordinate。' },
    { q: '判断「没到 150 才走」写 <code>if turtle.xcor() &lt; 150:</code>。', a: true,
      why: '小于才走。' },
    { q: '往左走到边，判断要写 <code>&gt; -150</code>。', a: true,
      why: '比 -150 大才走。' },
    { q: '不判断的话，海龟会一直走出画面。', a: true,
      why: '跑出画布就看不见了。' },
    { q: '坐标不可能是负数。', a: false,
      why: '往左就是负数。' },
    { q: '到边了可以用 print 提示一句。', a: true,
      why: '给人反馈。' },
    { q: '两个方向只需要一个函数。', a: false,
      why: '左右各一个，绑不同的键。' },
    { q: '<code>xcor()</code> 会改变海龟的位置。', a: false,
      why: '它只是“读”，不改任何东西。' },
    { q: '绑按键之后不用写 <code>listen()</code>。', a: false,
      why: '不写 listen 按什么都没反应。' }
  ],

  mc: [
    { q: '读横坐标用哪个？',
      opts: ['<code>xcor()</code>', '<code>ycor()</code>'], a: 0,
      why: 'x 是横。' },
    { q: '读纵坐标用哪个？',
      opts: ['<code>xcor()</code>', '<code>ycor()</code>'], a: 1,
      why: 'y 是纵。' },
    { q: '没到 150 才走，条件写什么？',
      opts: ['<code>turtle.xcor() &lt; 150</code>', '<code>turtle.xcor() &gt; 150</code>'], a: 0,
      why: '小于才走。' },
    { q: '往左走到边，条件写什么？',
      opts: ['<code>&gt; -150</code>', '<code>&lt; -150</code>'], a: 0,
      why: '比 -150 大才走。' },
    { q: '坐标能是负数吗？',
      opts: ['不能', '能'], a: 1,
      why: '往左往下都是负。' },
    { q: '<code>xcor()</code> 会移动海龟吗？',
      opts: ['会', '不会'], a: 1,
      why: '只是读。' },
    { q: '两个方向要写几个函数？',
      opts: ['一个', '两个'], a: 1,
      why: '左右各一个。' },
    { q: '到边了可以做什么？',
      opts: ['什么都不做', 'print 提示一句'], a: 1,
      why: '给反馈。' },
    { q: '不判断会怎么样？',
      opts: ['自动停下', '一直走出画面'], a: 1,
      why: '没人拦着。' },
    { q: '绑按键要写 <code>listen</code> 吗？',
      opts: ['要', '不要'], a: 0,
      why: '要。' }
  ],

  fill: [
    { ask: '打印现在的横坐标',
      code: 'import turtle\nturtle.fd(80)\nprint(turtle.____())',
      answers: ['xcor'], hint: '四个字母' },
    { ask: '打印现在的纵坐标',
      code: 'import turtle\nturtle.seth(90)\nturtle.fd(80)\nprint(turtle.____())',
      answers: ['ycor'], hint: '四个字母' },
    { ask: '没到 200 才走',
      code: 'import turtle\nif turtle.xcor() ____ 200:\n    turtle.fd(30)',
      answers: ['<'], hint: '一个符号：小于号' },
    { ask: '走 30 步',
      code: 'import turtle\nif turtle.xcor() < 200:\n    turtle.fd(____)',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '到边就提示',
      code: 'import turtle\nif turtle.xcor() < 200:\n    turtle.fd(30)\nelse:\n    print("____")',
      answers: ['右边到边了'], hint: '五个汉字' },
    { ask: '比 -200 大才走',
      code: 'import turtle\nif turtle.xcor() ____ -200:\n    turtle.fd(30)',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: '用 bk 走 30',
      code: 'import turtle\nif turtle.xcor() > -200:\n    turtle.____(30)',
      answers: ['bk'], hint: '后退的两个字母' },
    { ask: '绑到左键',
      code: 'import turtle\ndef left():\n    turtle.fd(30)\nturtle.onkey(left, "____")\nturtle.listen()\nturtle.done()',
      answers: ['Left'], hint: '左键的英文' },
    { ask: '键盘管用',
      code: 'import turtle\ndef left():\n    turtle.fd(30)\nturtle.onkey(left, "Left")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '窗口不闪退',
      code: 'import turtle\ndef left():\n    turtle.fd(30)\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.____()',
      answers: ['done'], hint: '四个字母' }
  ],

  program: {
    title: '往右走到边就停，往左也一样',
    note: '执行后连点「→」—— 走到 x = 150 附近就走不动了，控制台会说「右边到边了」。\n再点「←」往回走，到 -150 又停住。这就是「读坐标 + 判断」的用处。',
    code: 'import turtle\ndef right():\n    if turtle.xcor() < 150:\n        turtle.seth(0)\n        turtle.fd(30)\n    else:\n        print("右边到边了")\ndef left():\n    if turtle.xcor() > -150:\n        turtle.seth(180)\n        turtle.fd(30)\n    else:\n        print("左边到边了")\nturtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()'
  }
};
