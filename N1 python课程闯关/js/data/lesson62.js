/* 游戏篇 第 2 课 · 按右键往右走 —— 全局第 62 课 */
window.LESSON_62 = {
  id: 'L62',
  g: 62,
  no: '游戏篇 第 2 课',
  title: '按右键往右走',
  desc: 'seth 定方向',
  animal: 'rabbit',

  teach: {
    pages: [
      {
        t: '按右键，它真的往右走吗',
        p: [
          '上一课按右键，海龟往前走了 —— 可「前」到底是哪个方向？',
          '<b>取决于它的头朝哪。</b><code>fd</code> 是「朝头指的方向走」，不是「往屏幕右边走」。',
          '如果头朝上，按右键它也往上跑 —— 这就别扭了。',
          '所以要先<b>把方向摆正</b>。'
        ],
        demo: `<svg viewBox="0 0 320 120">
      <circle cx="90" cy="60" r="22" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <path d="M112 60 h26" stroke="#4f8f2f" stroke-width="4" stroke-linecap="round"/>
      <text x="60" y="110" font-size="10.5" font-weight="700" fill="#78907c">头朝右 → fd 往右</text>
      <circle cx="230" cy="60" r="22" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <path d="M230 38 v-22" stroke="#4f8f2f" stroke-width="4" stroke-linecap="round"/>
      <text x="196" y="110" font-size="10.5" font-weight="700" fill="#78907c">头朝上 → fd 往上</text>
    </svg>`,
        note: '同样一句 fd，头朝哪就往哪走'
      },
      {
        t: 'seth：把头指向某个方向',
        p: [
          '<code>turtle.seth(0)</code> —— <b>seth</b> 是 <b>setheading</b>（设定朝向）的缩写。',
          '它的意思是「<b>把头指向某个绝对方向</b>」，括号里填角度。',
          '所以 <code>seth(0)</code> 就是「不管你现在朝哪，立刻转向右边」。'
        ],
        tip: 'seth = set + heading，设定头的方向。'
      },
      {
        t: '四个方向的角度',
        p: [
          '<b><code>seth(0)</code></b> 朝右　　<b><code>seth(90)</code></b> 朝上',
          '<b><code>seth(180)</code></b> 朝左　<b><code>seth(270)</code></b> 朝下',
          '从右开始，<b>逆时针</b>转一圈就是 0 → 90 → 180 → 270。',
          '这四个数字要背下来，后面每个方向键都用到。'
        ],
        tip: '记法：右 0、上 90、左 180、下 270，逆时针加 90。'
      },
      {
        t: '先定方向，再走',
        p: [
          '函数里的顺序不能反：',
          '<b>① <code>turtle.seth(0)</code></b> 摆正方向',
          '<b>② <code>turtle.fd(30)</code></b> 往前走',
          '如果写反了：先走（方向还是上一次的），再转 —— 那这一下就走错了方向。',
          '<b>「先摆头，再迈步」—— 这是所有方向键的固定节奏。</b>'
        ],
        tip: '顺序反了不会报错，只是走错方向 —— 又一个「不报错的错」。'
      },
      {
        t: 'seth 和 rt 的区别',
        p: [
          '<b><code>rt(90)</code></b> 是「<b>相对</b>转」：在现在的基础上转 90 度。',
          '<b><code>seth(90)</code></b> 是「<b>绝对</b>方向」：不管现在朝哪，一律朝上。',
          '画图形时用 rt（要的是累积转向），<b>按键控制时用 seth（要的是「就往那边」）。</b>',
          '这就是为什么游戏里几乎都用 seth。'
        ],
        tip: '图形要「转多少」，控制要「朝哪个方向」。'
      },
      {
        t: '为什么游戏一定需要 seth',
        p: [
          '想象你按了右键往右走，再按上键往上走 —— 现在头朝上了。',
          '这时再按右键，如果只写 <code>fd</code>，它会<b>往上跑</b>（因为头朝上）。',
          '所以每次按键都要<b>先 seth 摆正</b>，才能保证「按右键就一定往右」。',
          '<b>seth 让方向变成「你说什么就是什么」，不受之前的影响。</b>'
        ],
        tip: '这就是「绝对」的价值：状态干净，不会互相影响。'
      }
    ]
  },

  walk: {
    lead: '这段程序七行：按右键时，先把头摆向右，再走 30 步。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef go():\n    turtle.seth(0)\n    turtle.fd(30)\nturtle.onkey(go, "Right")\nturtle.listen()\nturtle.done()',
        note: '和上一课比，<b>函数里多了一句 <code>seth(0)</code></b> —— 就这一句让「往右」变得确定。'
      },
      {
        t: '第 2~4 行：口令里两句',
        code: 'def go():\n    turtle.seth(0)\n    turtle.fd(30)',
        note: '<b>先 <code>seth(0)</code> 把头摆向右，再 <code>fd(30)</code> 走 30 步。</b>顺序不能反。',
        tip: '把两句换过来试试：第一次没事，按几次之后方向就乱了。'
      },
      {
        t: '第 5、6 行：绑定和开听',
        code: 'turtle.onkey(go, "Right")\nturtle.listen()',
        note: '<code>go</code> 不加括号（登记口令），<code>"Right"</code> 加引号（键名）。<code>listen()</code> 开始收键盘。'
      },
      {
        t: '第 7 行：进入等待',
        code: 'turtle.done()',
        note: '窗口停住并<b>进入等待状态</b> —— 之后每按一次右键，go 就执行一次。<b>网页里会出现「→」按钮，点它等于按右键。</b>'
      }
    ]
  },

  tf: [
    { q: '海龟“往前走”是往哪，取决于它的头朝哪。', a: true,
      why: 'fd 永远沿着头的方向。' },
    { q: '<code>seth(0)</code> 是朝右。', a: true,
      why: '0 度是右边。' },
    { q: '<code>seth(90)</code> 是朝左。', a: false,
      why: '90 度是朝上。' },
    { q: '四个方向从右开始，逆时针转。', a: true,
      why: '右→上→左→下。' },
    { q: '要先定方向，再走。', a: true,
      why: '不然那一步是按老方向走的。' },
    { q: '先走再定方向，效果一样。', a: false,
      why: '那一步已经按老方向走完了。' },
    { q: '<code>seth(180)</code> 是朝左。', a: true,
      why: '180 度是左边。' },
    { q: '<code>seth(270)</code> 是朝下。', a: true,
      why: '270 度是下面。' },
    { q: '<code>seth(360)</code> 是朝下。', a: false,
      why: '360 度转一圈，又回到朝右。' },
    { q: '不定方向，按右键海龟一定往右走。', a: false,
      why: '要看它的头朝哪。' }
  ],

  mc: [
    { q: '<code>seth(0)</code> 朝哪？',
      opts: ['右', '上'], a: 0,
      why: '0 度是右边。' },
    { q: '<code>seth(90)</code> 朝哪？',
      opts: ['上', '右'], a: 0,
      why: '90 度是上面。' },
    { q: '<code>seth(180)</code> 朝哪？',
      opts: ['左', '下'], a: 0,
      why: '180 度是左边。' },
    { q: '<code>seth(270)</code> 朝哪？',
      opts: ['左', '下'], a: 1,
      why: '270 度是下面。' },
    { q: '按右键前要先做什么？',
      opts: ['先 fd 走', '先 seth 定方向'], a: 1,
      why: '先定方向再走。' },
    { q: '先走再定方向会怎样？',
      opts: ['这一步还是按老方向走', '没影响'], a: 0,
      why: '方向定晚了。' },
    { q: '按右键一定往右走吗？',
      opts: ['一定', '不一定，要看头朝哪'], a: 1,
      why: '所以要先 seth。' },
    { q: '<code>seth</code> 是哪个词的缩写？',
      opts: ['<code>setheading</code>', '<code>setheight</code>'], a: 0,
      why: 'set heading，设定朝向。' },
    { q: '四个方向是从哪开始转？',
      opts: ['从左开始顺时针', '从右开始逆时针'], a: 1,
      why: '从右开始逆时针。' },
    { q: '<code>seth(360)</code> 等于朝哪？',
      opts: ['下', '右'], a: 1,
      why: '转一圈回到右边。' }
  ],

  fill: [
    { ask: '按右键头朝右',
      code: 'import turtle\ndef go():\n    turtle.seth(____)\n    turtle.fd(30)\nturtle.onkey(go, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['0'], hint: '朝右是几度' },
    { ask: '按一下走 30 步',
      code: 'import turtle\ndef go():\n    turtle.seth(0)\n    turtle.fd(____)\nturtle.onkey(go, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '按右键才动',
      code: 'import turtle\ndef go():\n    turtle.seth(0)\n    turtle.fd(50)\nturtle.onkey(go, "____")\nturtle.listen()\nturtle.done()',
      answers: ['Right'], hint: '右键的英文' },
    { ask: '按右键执行 go',
      code: 'import turtle\ndef go():\n    turtle.seth(0)\n    turtle.fd(30)\nturtle.onkey(____, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['go'], hint: '函数叫什么' },
    { ask: '键盘管用',
      code: 'import turtle\ndef go():\n    turtle.seth(0)\n    turtle.fd(30)\nturtle.onkey(go, "Right")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '按一下走 60 步',
      code: 'import turtle\ndef go():\n    turtle.seth(0)\n    turtle.fd(____)\nturtle.onkey(go, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '按右键用红笔画',
      code: 'import turtle\ndef go():\n    turtle.color("____")\n    turtle.seth(0)\n    turtle.fd(40)\nturtle.onkey(go, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '5 号粗',
      code: 'import turtle\ndef go():\n    turtle.width(____)\n    turtle.seth(0)\n    turtle.fd(40)\nturtle.onkey(go, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['5'], hint: '题目里写的 5' },
    { ask: '走过去不拖线（走完落笔）',
      code: 'import turtle\ndef go():\n    turtle.pu()\n    turtle.seth(0)\n    turtle.fd(40)\n    turtle.____()\nturtle.onkey(go, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['pd'], hint: '落笔的两个字母' },
    { ask: '走完打印一句',
      code: 'import turtle\ndef go():\n    turtle.seth(0)\n    turtle.fd(40)\n    print(____)\nturtle.onkey(go, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['"向右一步"'], hint: '连引号一起写' }
  ],

  program: {
    title: '按右键，真的往右走',
    note: '点「▶ 执行」之后出现「→」按钮。每点一次，函数先 seth(0) 摆正方向、再 fd(30) 走 30 步。把这两个数字改一改，走的方向和步长就变了。',
    code: 'import turtle\ndef go():\n    turtle.seth(0)\n    turtle.fd(30)\nturtle.onkey(go, "Right")\nturtle.listen()\nturtle.done()'
  }
};
