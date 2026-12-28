/* 游戏篇 第 58 课 · 点对了就换色 —— 全局第 118 课 */
window.LESSON_118 = {
  id: 'L118',
  g: 118,
  no: '游戏篇 第 58 课',
  title: '点对了就换色',
  desc: '点击坐标 + and 判断',
  animal: 'sandcat',

  teach: {
    pages: [
      {
        t: '点右上角变绿，点别处变红',
        p: [
          '前几课点击只是「在点击的地方画东西」。',
          '这一课升级：<b>根据「点在哪」决定画什么颜色。</b>',
          '正好用上点击函数收到的 <code>x</code>、<code>y</code> —— <b>它们不再被浪费了。</b>'
        ],
        demo: `<svg viewBox="0 0 320 110">
      <rect x="24" y="10" width="272" height="88" rx="8" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
      <rect x="160" y="10" width="136" height="44" fill="#9ad863" opacity=".35"/>
      <line x1="160" y1="10" x2="160" y2="98" stroke="#a8b8a6" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="24" y1="54" x2="296" y2="54" stroke="#a8b8a6" stroke-width="1.5" stroke-dasharray="4 3"/>
      <circle cx="230" cy="30" r="7" fill="#3ea62d"/>
      <circle cx="90" cy="76" r="7" fill="#e5322d"/>
      <text x="176" y="34" font-size="9.5" font-weight="800" fill="#2f5d24">x&gt;0 且 y&gt;0</text>
    </svg>`,
        note: '只有右上角那一块才是绿点'
      },
      {
        t: '判断条件：x > 0 and y > 0',
        p: [
          '<b><code>if x &gt; 0 and y &gt; 0:</code></b>',
          '意思是「<b>x 在右半边，而且 y 在上半边</b>」—— 两个都成立才在右上角。',
          '<b>为什么必须用 and？</b>因为「在右上角」需要同时满足两个条件。',
          '<b>用 or 就错了</b> —— 那会变成「在右半边或在上班边」，几乎整个屏幕都算。'
        ],
        tip: '「而且」用 and，「或者」用 or —— 这里是而且。'
      },
      {
        t: '只判断 x 是不够的',
        p: [
          '如果只写 <code>if x &gt; 0:</code>：',
          '那<b>整个右半边（包括右下角）都会变绿</b>，不是右上角。',
          '所以要两个条件一起看：<b>x 管左右，y 管上下。</b>',
          '<b>想定位一个区域，两个坐标都得判断。</b>'
        ],
        tip: '一个条件管一个方向，两个一起才是「一块区域」。'
      },
      {
        t: '先定颜色，再画',
        p: [
          '函数的顺序：',
          '<b>① 判断 → 设颜色</b>（if/else 两路）',
          '<b>② <code>pu()</code></b> 抬笔',
          '<b>③ <code>goto(x, y)</code></b> 跳过去',
          '<b>④ <code>pd()</code></b> 落笔　<b>⑤ <code>dot(20)</code></b> 画点',
          '<b>颜色必须在 dot 之前设</b> —— 这是老规矩。'
        ],
        tip: '判断放最前面，因为它决定后面的一切。'
      },
      {
        t: '为什么 pu 不能省',
        p: [
          '点击时海龟在<b>上一个点的位置</b>，要跳到新位置。',
          '<b>不抬笔 goto，就会从上一个点拖一条线过去</b> —— 画面会变成一团蜘蛛网。',
          '所以「跳过去」永远配 <code>pu</code> + <code>pd</code>。',
          '<b>抬笔 → goto → 落笔，是三件套（第 53 课学的）。</b>'
        ],
        tip: '点越点越多的时候，拖线会非常难看。'
      },
      {
        t: '这就是「碰撞检测」的起点',
        p: [
          '「判断点在哪」听起来简单，但它就是游戏里的<b>碰撞检测</b>：',
          '<b>子弹打到敌人了吗？</b>看坐标在不在范围内',
          '<b>点到按钮了吗？</b>看坐标在不在按钮区域',
          '<b>角色掉进坑里了吗？</b>看 y 是不是太低',
          '全都是 <code>if x &gt; a and x &lt; b and y &gt; c and y &lt; d:</code> 这种判断。',
          '<b>坐标 + 范围判断 = 碰撞检测。</b>第 120 课的大挑战就靠它。'
        ],
        tip: '记住这个公式，后面几十个游戏都用它。'
      }
    ]
  },

  walk: {
    lead: '这段程序十二行：点右上角画绿点，点别处画红点。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef spot(x, y):\n    if x > 0 and y > 0:\n        turtle.color("green")\n    else:\n        turtle.color("red")\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(20)\nturtle.onscreenclick(spot)\nturtle.done()',
        note: '<b>判断区域选颜色 → 跳过去画点</b>。'
      },
      {
        t: '第 2~6 行：判断在哪，选颜色',
        code: 'def spot(x, y):\n    if x > 0 and y > 0:\n        turtle.color("green")\n    else:\n        turtle.color("red")',
        note: '<b><code>and</code> 连两个条件</b>：x 为正（右）<b>而且</b> y 为正（上）→ 右上角 → 绿色。否则红色。'
      },
      {
        t: '第 7~10 行：跳过去画点',
        code: '    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(20)',
        note: '<b>抬笔 → 跳到点击位置 → 落笔 → 画点。</b>不抬笔就会拖线。'
      },
      {
        t: '最后两行：登记点击',
        code: 'turtle.onscreenclick(spot)\nturtle.done()',
        note: '<b>点击不用 listen。</b>之后点右上角是绿点，其他地方是红点。'
      }
    ]
  },

  tf: [
    { q: '点在右上角才用绿色，要 <code>x &gt; 0 and y &gt; 0</code>。', a: true,
      why: '两个都正才是右上角。' },
    { q: '<code>and</code> 表示两个条件都要成立。', a: true,
      why: '“而且”。' },
    { q: '点错了用红色。', a: true,
      why: 'else 分支。' },
    { q: '点击函数收 x、y 两个参数。', a: true,
      why: '点击位置的两个坐标。' },
    { q: '点击之前要先 goto 到点的位置。', a: true,
      why: '在点击的地方画点。' },
    { q: '不抬笔直接 goto 也不会拖线。', a: false,
      why: '会拖出一条线来。' },
    { q: '只判断 x 就能知道在不在右上角。', a: false,
      why: '还要看 y。' },
    { q: '颜色只能是绿色和红色，换不了。', a: false,
      why: '想换什么颜色都行。' },
    { q: '点击函数不需要参数。', a: false,
      why: '要 x、y 两个。' },
    { q: 'x 和 y 都大于 0 是右上角。', a: true,
      why: '第一象限。' }
  ],

  mc: [
    { q: '判断右上角写什么？',
      opts: ['<code>x &gt; 0 and y &gt; 0</code>', '<code>x &gt; 0 or y &gt; 0</code>'], a: 0,
      why: '两个都要成立。' },
    { q: '<code>and</code> 是什么意思？',
      opts: ['两个都成立', '一个成立就行'], a: 0,
      why: '而且。' },
    { q: '点击函数要几个参数？',
      opts: ['两个', '零个'], a: 0,
      why: 'x 和 y。' },
    { q: '点错了用什么颜色？',
      opts: ['红色', '绿色'], a: 0,
      why: 'else 里是红色。' },
    { q: '只判断 x 够吗？',
      opts: ['够', '不够'], a: 1,
      why: '还要看 y。' },
    { q: '点击之前要先做什么？',
      opts: ['goto 到点的位置', '什么都不用'], a: 0,
      why: '要先过去。' },
    { q: '不抬笔 goto 会怎样？',
      opts: ['拖一条线', '没事'], a: 0,
      why: '会留线。' },
    { q: '颜色能换别的吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: 'x 和 y 都大于 0 是哪个角？',
      opts: ['右上角', '左下角'], a: 0,
      why: '第一象限是右上。' },
    { q: '这个程序要写 <code>listen</code> 吗？',
      opts: ['要', '不要'], a: 1,
      why: '点击不用 listen。' }
  ],

  fill: [
    { ask: 'x 和 y 都是正的',
      code: 'import turtle\ndef spot(x, y):\n    if x > 0 ____ y > 0:\n        turtle.color("green")\nturtle.onscreenclick(spot)\nturtle.done()',
      answers: ['and'], hint: '三个字母' },
    { ask: 'x 大于 0',
      code: 'import turtle\ndef spot(x, y):\n    if x ____ 0 and y > 0:\n        turtle.color("green")\nturtle.onscreenclick(spot)\nturtle.done()',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: 'y 大于 0',
      code: 'import turtle\ndef spot(x, y):\n    if x > 0 and y ____ 0:\n        turtle.color("green")\nturtle.onscreenclick(spot)\nturtle.done()',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: '对的地方用绿色',
      code: 'import turtle\ndef spot(x, y):\n    if x > 0 and y > 0:\n        turtle.color("____")\nturtle.onscreenclick(spot)\nturtle.done()',
      answers: ['green'], hint: '只要引号里的字' },
    { ask: '不是就红色',
      code: 'import turtle\ndef spot(x, y):\n    if x > 0 and y > 0:\n        turtle.color("green")\n    else:\n        turtle.color("____")\nturtle.onscreenclick(spot)\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: 'x 是负的，y 是正的',
      code: 'import turtle\ndef spot(x, y):\n    if x < ____ and y > 0:\n        print("左上角")\nturtle.onscreenclick(spot)\nturtle.done()',
      answers: ['0'], hint: '以几为界' },
    { ask: 'x 正，y 负',
      code: 'import turtle\ndef spot(x, y):\n    if x > 0 and y < ____:\n        print("右下角")\nturtle.onscreenclick(spot)\nturtle.done()',
      answers: ['0'], hint: '以几为界' },
    { ask: 'x 在 -100 到 100 之间（左半边）',
      code: 'import turtle\ndef spot(x, y):\n    if x > -____:\n        print("右半边")\nturtle.onscreenclick(spot)\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: 'y 也在 -100 到 100 之间就用绿色',
      code: 'import turtle\ndef spot(x, y):\n    if x > -100 and x < 100 and y > -100 and y < 100:\n        turtle.color("____")\nturtle.onscreenclick(spot)\nturtle.done()',
      answers: ['green'], hint: '只要引号里的字' },
    { ask: '两个条件都要成立',
      code: 'import turtle\ndef spot(x, y):\n    if x > 0 ____ y > 0:\n        print("右上")\nturtle.onscreenclick(spot)\nturtle.done()',
      answers: ['and'], hint: '三个字母' }
  ],

  program: {
    title: '点右上角变绿，其他地方变红',
    note: '执行后点画布 —— 在右上角（右边又靠上）点出来的是绿点，其他地方都是红点。\n判断条件是 x > 0 and y > 0，两个都要满足。',
    code: 'import turtle\ndef spot(x, y):\n    if x > 0 and y > 0:\n        turtle.color("green")\n    else:\n        turtle.color("red")\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(20)\nturtle.onscreenclick(spot)\nturtle.done()'
  }
};
