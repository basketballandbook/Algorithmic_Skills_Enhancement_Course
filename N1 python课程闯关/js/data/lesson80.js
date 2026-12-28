/* 游戏篇 第 20 课 · 点一下画个点 —— 全局第 80 课 */
window.LESSON_80 = {
  id: 'L80',
  g: 80,
  no: '游戏篇 第 20 课',
  title: '点一下画个点',
  desc: '点击位置 + dot / write',
  animal: 'squirrel',

  teach: {
    pages: [
      {
        t: '知道点的位置，就能在那儿画东西',
        p: [
          '上一课已经能把点击坐标拿出来了。',
          '下一步自然是：<b>在那个位置画点东西。</b>',
          '这一课画个点，下一课换成别的 —— <b>套路只有一套。</b>'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="24" y="14" width="272" height="86" rx="8" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
      <g fill="#3f8a2f">
        <circle cx="76" cy="46" r="9"/><circle cx="160" cy="72" r="9"/>
        <circle cx="232" cy="38" r="9"/><circle cx="118" cy="90" r="9"/>
      </g>
      <text x="24" y="114" font-size="10.5" font-weight="700" fill="#78907c">点哪儿，就在哪儿留一个点</text>
    </svg>`,
        note: '每点一次，就在那个位置留下痕迹'
      },
      {
        t: '固定四步：抬笔 → 跳 → 落笔 → 画',
        p: [
          '<b>① <code>turtle.pu()</code></b> 抬笔',
          '<b>② <code>turtle.goto(x, y)</code></b> 跳到点击位置',
          '<b>③ <code>turtle.pd()</code></b> 落笔',
          '<b>④ <code>turtle.dot(20)</code></b> 画东西',
          '<b>这四步是「点一下画东西」的通用骨架</b>，几乎每节课都一样。'
        ],
        tip: '记住这四步，后面所有「点击画 XX」都能套。'
      },
      {
        t: '少一步会怎样',
        p: [
          '<b>少了 ① pu()</b> → 海龟从当前位置拖一条线到点击点，画面全乱。',
          '<b>少了 ③ pd()</b> → 后面如果还要画线，就画不出来了（笔一直抬着）。',
          '两个都是「不报错的错」—— 程序能跑，但效果不对。',
          '<b>抬笔和落笔必须配对出现。</b>'
        ],
        tip: '抬笔不落笔 = 后面画不出线，这是第 4 课那个坑的翻版。'
      },
      {
        t: '只换第四步，就换一种画法',
        p: [
          '<code>turtle.dot(20)</code> → 画一个点',
          '<code>turtle.circle(20)</code> → 画一个圆',
          '<code>turtle.write("★")</code> → 写一个星星符号',
          '<code>turtle.fd(30)</code> → 从这儿走一段线',
          '<b>前三步完全不动，只改最后一步。</b>'
        ],
        tip: '「点一下画圆」「点一下写字」，都是只改第四步。'
      },
      {
        t: '画完之后海龟停在哪',
        p: [
          '注意：画完之后<b>海龟就停在点击的位置</b>，不会回家。',
          '所以下一次点击时，它是从上一个点出发的 —— 但因为每次都 <code>pu()</code> + <code>goto</code>，所以不会有连线。',
          '如果你画的是 <code>fd(30)</code>（走一段），那个「走」是从点击点出发的，<b>方向和上一次有关</b>。',
          '想在点击时控制方向，可以加一句 <code>seth(0)</code>。'
        ],
        tip: '要可预测的方向，就每次先 seth。'
      },
      {
        t: '为什么这一课和上一课几乎一样',
        p: [
          '上一课是 <code>goto(x,y)</code> + <code>dot(20)</code>，这一课还是。',
          '<b>因为「点击画东西」的骨架就只有这一套</b>，变的是「画什么」。',
          '所以学完这一课，你已经会了：<b>点一下画点 / 画圆 / 写字 / 连线</b> —— 只是换个指令。',
          '<b>这就是「套路」的好处：学会一个，解锁一片。</b>'
        ],
        tip: '把第四步换掉，就能画出各种「点击画板」。'
      }
    ]
  },

  walk: {
    lead: '这段程序八行：点一下，就在那个位置画一个点。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(20)\nturtle.onscreenclick(jump)\nturtle.done()',
        note: '<b>四步骨架 + 绑定</b>，比上一课还短（去掉了 print）。'
      },
      {
        t: '第 2~5 行：跳过去',
        code: 'def jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()',
        note: '<b>抬笔 → 跳 → 落笔</b>。这三行保证「只留点，不留线」。'
      },
      {
        t: '第 6 行：画一个点',
        code: '    turtle.dot(20)',
        note: '直径 20 的点。<b>把它换成 <code>circle(20)</code> 就是圆，换成 <code>write("★")</code> 就是星星。</b>'
      },
      {
        t: '最后两行：登记点击',
        code: 'turtle.onscreenclick(jump)\nturtle.done()',
        note: '<code>jump</code> 不加括号。<b>点击不需要 listen</b>，登记好就在听了。之后在画布上随便点几下，每点一处就多一个点。'
      }
    ]
  },

  tf: [
    { q: '<code>def jump(x, y)</code> 收两个参数，就是点击的位置。', a: true,
      why: '系统自动给你坐标。' },
    { q: '点一下画个点，用 <code>dot</code>。', a: true,
      why: 'dot 画实心点。' },
    { q: '点击函数里要先抬笔再 <code>goto</code>，不然会拖线。', a: true,
      why: '不抬笔会留下走过的线。' },
    { q: '点击的位置不能直接用 x、y，得自己算。', a: false,
      why: '系统已经算好给你了。' },
    { q: '点击函数不需要参数。', a: false,
      why: '要 x 和 y 两个。' },
    { q: '可以在点击位置画圆、写字。', a: true,
      why: '换成 circle、write 就行。' },
    { q: '点一下画点，也必须写 <code>listen()</code>。', a: false,
      why: '点击不需要 listen。' },
    { q: '<code>dot</code> 不会移动海龟。', a: true,
      why: '只留一个点。' },
    { q: '点击的位置和鼠标点的位置不完全一样，要自己换算。', a: false,
      why: '程序已经帮你换算好了。' },
    { q: '“点一下画点”是“点一下”系列的第一种玩法。', a: true,
      why: '后面还变大变小换色。' }
  ],

  mc: [
    { q: '点一下画点用哪个？',
      opts: ['<code>dot</code>', '<code>write</code>'], a: 0,
      why: 'dot 是点。' },
    { q: '点击函数要收几个参数？',
      opts: ['两个', '零个'], a: 0,
      why: 'x 和 y。' },
    { q: '先在做什么再 <code>goto</code>？',
      opts: ['落笔', '抬笔'], a: 1,
      why: '先抬笔不拖线。' },
    { q: '<code>goto</code> 之后要做什么才能画？',
      opts: ['落笔', '抬笔'], a: 0,
      why: '落笔才画得出来。' },
    { q: '点击要写 <code>listen</code> 吗？',
      opts: ['要', '不要'], a: 1,
      why: '点击不用 listen。' },
    { q: '<code>dot</code> 会移动海龟吗？',
      opts: ['会', '不会'], a: 1,
      why: '不会。' },
    { q: '点击位置的坐标从哪来？',
      opts: ['自己算', '系统自动给 x、y'], a: 1,
      why: '参数里就有了。' },
    { q: '想在点击位置画圆用哪个？',
      opts: ['<code>circle</code>', '<code>dot</code>'], a: 0,
      why: 'circle 画圆。' },
    { q: '想在点击位置写字用哪个？',
      opts: ['<code>print</code>', '<code>write</code>'], a: 1,
      why: 'write 写在画布上，print 写在控制台。' },
    { q: '不抬笔就 <code>goto</code> 会怎么样？',
      opts: ['没事', '拖一条线'], a: 1,
      why: '会留线。' }
  ],

  fill: [
    { ask: '点一个大小 20 的点',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(____)\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '用 x 当横坐标',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(____, y)\n    turtle.pd()\n    turtle.dot(20)\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['x'], hint: '第一个参数' },
    { ask: '用 y 当纵坐标',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, ____)\n    turtle.pd()\n    turtle.dot(20)\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['y'], hint: '第二个参数' },
    { ask: '跳之前先抬笔',
      code: 'import turtle\ndef jump(x, y):\n    turtle.____()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(20)\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '跳完落笔',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.____()\n    turtle.dot(20)\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['pd'], hint: '落笔的两个字母' },
    { ask: '画半径 20 的圆',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.circle(____)\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '点哪就往那个方向走 40 步',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.fd(____)\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['40'], hint: '题目里写的 40' },
    { ask: '点哪写一个字',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.____("★")\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['write'], hint: '五个字母，写在画布上' },
    { ask: '点一个大小 8 的点',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(____)\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['8'], hint: '题目里写的 8' },
    { ask: '点一个大小 40 的点',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(____)\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['40'], hint: '题目里写的 40' }
  ],

  program: {
    title: '点一下，就在那儿画个点',
    note: '执行后用鼠标在画布上点几下 —— 每点一下就在那儿留一个点，还会写一个 ★。看看控制台里的坐标，和点在画面的位置对不对得上。',
    code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(20)\nturtle.onscreenclick(jump)\nturtle.done()'
  }
};
