/* 游戏篇 第 59 课 · 拼成一个小画板 —— 全局第 119 课 */
window.LESSON_119 = {
  id: 'L119',
  g: 119,
  no: '游戏篇 第 59 课',
  title: '拼成一个小画板',
  desc: '点击 + 清屏 + 退出',
  animal: 'coralfox',

  teach: {
  pages: [
      {
        t: '把三件事拼起来，就是个画板',
        p: [
          '你学过三个单独的功能：<b>点击画点</b>、<b>空格清屏</b>、<b>q 退出</b>。',
          '这一课把它们拼成<b>一个能真正用的小画板</b>。',
          '拼法很简单：<b>一个功能一个函数，各自绑定。</b>'
        ],
        demo: `<svg viewBox="0 0 320 110">
      <rect x="24" y="10" width="272" height="88" rx="8" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
      <g><circle cx="70" cy="36" r="8" fill="#e5322d"/><circle cx="130" cy="72" r="8" fill="#1e6fd9"/>
        <circle cx="200" cy="34" r="8" fill="#3ea62d"/><circle cx="250" cy="76" r="8" fill="#e5322d"/></g>
      <text x="24" y="108" font-size="9.5" font-weight="700" fill="#78907c">点击画点 · 空格清屏 · q 退出</text>
    </svg>`,
        note: '三个功能，三个函数，三个绑定'
      },
      {
        t: '功能一：点击画随机颜色的点',
        p: [
          '<b><code>def spot(x, y):</code></b> 里：',
          '抽 1~3 → if/elif/else 挑三种颜色',
          '然后 <code>pu</code> → <code>goto(x,y)</code> → <code>pd</code> → <code>dot(20)</code>。',
          '<b>这就是第 93 课「随机颜色 + 随机位置」的点击版。</b>'
        ],
        tip: '这个函数把「随机换色」和「点击定位」合在一起。'
      },
      {
        t: '功能二：空格清屏',
        p: [
          '<b><code>def wipe():</code></b> 里只有一句：',
          '<b><code>turtle.clear()</code></b>',
          '为什么不用 home？因为<b>「清屏」只需要擦掉，不一定要回家</b>。',
          '这一个功能只做一件事 —— <b>函数越小，越不容易错。</b>'
        ],
        tip: '清屏就只清屏，别顺手做别的。'
      },
      {
        t: '功能三：q 退出',
        p: [
          '<b><code>def bye():</code></b> 里是 <b><code>turtle.bye()</code></b> —— 关窗口的指令。',
          '<b>但网页里关不掉浏览器标签页</b>（浏览器不让网页关自己）。',
          '所以这里的效果是「程序结束」，而不是「窗口消失」。',
          '<b>知识点是真的，只是演示受网页限制</b>（第 78 课解释过）。'
        ],
        tip: '真正的 Python 里，turtle.bye() 会把窗口关掉。'
      },
      {
        t: '关键：三种绑定方式不一样',
        p: [
          '<b><code>onscreenclick(spot)</code></b> —— 点击绑定，<b>函数要有 x, y</b>',
          '<b><code>onkey(wipe, "space")</code></b> —— 按键绑定，<b>函数不要参数</b>',
          '<b><code>onkey(bye, "q")</code></b> —— 按键绑定，<b>函数不要参数</b>',
          '<b>注意：点击函数带两个参数，按键函数不带参数</b> —— 这是最容易错的地方。'
        ],
        tip: '绑定方式决定函数签名，写错了会报「参数个数不对」。'
      },
      {
        t: 'listen 只写一次',
        p: [
          '程序里 <b><code>turtle.listen()</code> 只出现一次</b>，在所有 onkey 之后。',
          '<b>点击不需要 listen</b>，但按键需要。',
          '所以顺序是：<b>先 onscreenclick（不用 listen）→ 再 onkey 登记 → 最后 listen 开听。</b>',
          '<b>三种输入混用时，listen 还是只需写一次。</b>'
        ],
        tip: '这一条判断题常考：listen 只写一次，点击不用 listen。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十六行：三个函数各管一件事，最后一起绑定。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\ndef spot(x, y):\n    n = random.randint(1, 3)\n    if n == 1:\n        turtle.color("red")\n    elif n == 2:\n        turtle.color("blue")\n    else:\n        turtle.color("green")\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(20)\ndef wipe():\n    turtle.clear()\ndef bye():\n    turtle.bye()\nturtle.onscreenclick(spot)\nturtle.onkey(wipe, "space")\nturtle.onkey(bye, "q")\nturtle.listen()\nturtle.done()',
        note: '<b>三个函数 + 三种绑定</b>，读起来像一份功能清单。'
      },
      {
        t: '第 3~9 行：点击画点（挑颜色）',
        code: 'def spot(x, y):\n    n = random.randint(1, 3)\n    if n == 1:\n        turtle.color("red")',
        note: '<b>带 x, y</b>（点击函数必须）。抽 1~3 挑三种颜色，<code>else</code> 兜住绿色。'
      },
      {
        t: '第 10~13 行：跳过去画点',
        code: '    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(20)',
        note: '抬笔 → 跳 → 落笔 → 画点。<b>这就是「画点」的四件套。</b>'
      },
      {
        t: '这一段：清屏和退出 ／ 三种绑定',
        code: 'def wipe():\n    turtle.clear()\ndef bye():\n    turtle.bye()\nturtle.onscreenclick(spot)\nturtle.onkey(wipe, "space")\nturtle.onkey(bye, "q")\nturtle.listen()\nturtle.done()',
        note: '<b>两个函数各一句话</b>，都不带参数（因为是按键）。<b>wipe 擦画面，bye 关窗口。</b><br><br><b>点击一条（不用 listen），按键两条，然后 listen 一次。</b>之后：乱点画点、空格清屏、q 退出。'
      }
    ]
  },

  tf: [
    { q: '画板 = 点击画点 + 空格清屏 + q 退出。', a: true,
      why: '三种操作拼起来。' },
    { q: '随机颜色用 <code>randint(1, 3)</code> 配 if / elif / else。', a: true,
      why: '抽编号对应颜色。' },
    { q: '空格绑到 wipe 函数，里面写 <code>turtle.clear()</code>。', a: true,
      why: '清屏。' },
    { q: 'q 键绑到 bye 函数。', a: true,
      why: '退出键。' },
    { q: '点击和按键可以在同一个程序里用。', a: true,
      why: '互不影响。' },
    { q: '点击要写 <code>listen()</code>，按键不用。', a: false,
      why: '正好反了：按键要 listen，点击不用。' },
    { q: '<code>clear()</code> 会把海龟挪回原点。', a: false,
      why: 'clear 只擦线，海龟原地不动。' },
    { q: '网页里 <code>turtle.bye()</code> 关不掉标签页，只清屏加提示。', a: true,
      why: '浏览器不允许自己关标签页。' },
    { q: '画板只能画点，不能画别的。', a: false,
      why: '换成 circle 就能画圆。' },
    { q: '每次点击颜色都一样。', a: false,
      why: '每次重新抽，颜色会变。' }
  ],

  mc: [
    { q: '画板由哪几部分组成？',
      opts: ['点击画点 + 清屏 + 退出', '只有点击'], a: 0,
      why: '三种操作。' },
    { q: '随机颜色用哪个？',
      opts: ['<code>randint(1, 3)</code>', '<code>randint(1, 6)</code>'], a: 0,
      why: '三种颜色。' },
    { q: '空格绑到什么？',
      opts: ['<code>wipe</code> 函数', '<code>bye</code> 函数'], a: 0,
      why: '清屏。' },
    { q: 'q 键绑到什么？',
      opts: ['<code>wipe</code> 函数', '<code>bye</code> 函数'], a: 1,
      why: '退出。' },
    { q: '清屏用哪个指令？',
      opts: ['<code>clear</code>', '<code>home</code>'], a: 0,
      why: 'clear 擦线。' },
    { q: '<code>clear()</code> 会把海龟挪回原点吗？',
      opts: ['会', '不会'], a: 1,
      why: '不会。' },
    { q: '点击和按键能同用吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '网页里 <code>bye()</code> 会真的关掉浏览器吗？',
      opts: ['会', '不会'], a: 1,
      why: '不会。' },
    { q: '画板只能画点吗？',
      opts: ['是', '不是'], a: 1,
      why: '换成 circle 能画圆。' },
    { q: '点击要写 <code>listen</code> 吗？',
      opts: ['要', '不要'], a: 1,
      why: '点击不用。' }
  ],

  fill: [
    { ask: '抽 1 到 3',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['3'], hint: '几种颜色' },
    { ask: '1 号是红色',
      code: 'import turtle\nimport random\nn = random.randint(1, 3)\nif n == ____:\n    turtle.color("red")',
      answers: ['1'], hint: '红色是几号' },
    { ask: '2 号是蓝色',
      code: 'import turtle\nimport random\nn = random.randint(1, 3)\nif n == 1:\n    turtle.color("red")\nelif n == 2:\n    turtle.color("____")',
      answers: ['blue'], hint: '只要引号里的字' },
    { ask: '点大小 20',
      code: 'import turtle\ndef spot(x, y):\n    turtle.dot(____)\nturtle.onscreenclick(spot)\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '点击时执行 spot',
      code: 'import turtle\ndef spot(x, y):\n    turtle.dot(20)\nturtle.____(spot)\nturtle.done()',
      answers: ['onscreenclick'], hint: '十三个字母' },
    { ask: '按空格清屏',
      code: 'import turtle\ndef wipe():\n    turtle.____()\nturtle.onkey(wipe, "space")\nturtle.listen()\nturtle.done()',
      answers: ['clear'], hint: '擦线的五个字母' },
    { ask: '按 q 关窗口',
      code: 'import turtle\ndef bye():\n    turtle.____()\nturtle.onkey(bye, "q")\nturtle.listen()\nturtle.done()',
      answers: ['bye'], hint: '三个字母' },
    { ask: '空格绑到 wipe',
      code: 'import turtle\ndef wipe():\n    turtle.clear()\nturtle.onkey(____, "space")\nturtle.listen()\nturtle.done()',
      answers: ['wipe'], hint: '清屏那个函数' },
    { ask: 'q 绑到 bye',
      code: 'import turtle\ndef bye():\n    turtle.bye()\nturtle.onkey(bye, "____")\nturtle.listen()\nturtle.done()',
      answers: ['q'], hint: '一个字母' },
    { ask: '键盘管用',
      code: 'import turtle\ndef wipe():\n    turtle.clear()\nturtle.onkey(wipe, "space")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' }
  ],

  program: {
    title: '小画板：点击画点、空格清屏、q 退出',
    note: '执行后：在画布上乱点 → 每次出现一个随机颜色的点；点「空格」→ 清屏重来；点「q」→ 说再见并清空。\n网页里关不掉标签页，所以 q 的效果是「清屏 + 提示」。',
    code: 'import random\nimport turtle\ndef spot(x, y):\n    n = random.randint(1, 3)\n    if n == 1:\n        turtle.color("red")\n    elif n == 2:\n        turtle.color("blue")\n    else:\n        turtle.color("green")\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(20)\ndef wipe():\n    turtle.clear()\ndef bye():\n    turtle.bye()\nturtle.onscreenclick(spot)\nturtle.onkey(wipe, "space")\nturtle.onkey(bye, "q")\nturtle.listen()\nturtle.done()'
  }
};
