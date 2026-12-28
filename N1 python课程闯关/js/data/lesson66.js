/* 游戏篇 第 6 课 · 按下键往下走 —— 全局第 66 课 */
window.LESSON_66 = {
  id: 'L66',
  g: 66,
  no: '游戏篇 第 6 课',
  title: '按下键往下走',
  desc: 'seth(270)',
  animal: 'fox',

  teach: {
    pages: [
      {
        t: '最后一个方向：往下',
        p: [
          '右边、上边、左边都会了。最后一个是<b>往下</b>。',
          '<code>seth(270)</code> 朝下，键名 <code>"Down"</code>。',
          '到这里四个方向就齐了 —— 下一课把它们全绑上。'
        ],
        demo: `<svg viewBox="0 0 320 110">
      <path d="M120 26 V92" stroke="#c07ad0" stroke-width="4" stroke-linecap="round"/>
      <path d="M120 92 l-8 -16 h16 z" fill="#c07ad0"/>
      <circle cx="120" cy="22" r="9" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <text x="150" y="50" font-size="11" font-family="Consolas,monospace" fill="#8a4f9a">seth(270)</text>
      <text x="150" y="72" font-size="11" font-family="Consolas,monospace" fill="#8a4f9a">+ fd(30)</text>
      <text x="150" y="94" font-size="10.5" font-weight="700" fill="#78907c">y 变小</text>
    </svg>`,
        note: '朝下走的时候，纵坐标会变小'
      },
      {
        t: '朝下就是 seth(270)',
        p: [
          '<b><code>turtle.seth(270)</code></b> 把头转向正下方。',
          '为什么是 270？因为从「朝右」逆时针转 270 度（也就是顺时针转 90 度），正好朝下。',
          '键名 <b><code>"Down"</code></b>：<code>turtle.onkey(go, "Down")</code>'
        ],
        tip: '270 = 90 × 3，也可以理解成「朝上的反方向」。'
      },
      {
        t: '朝下走，y 变小',
        p: [
          '第二个数管上下：<b>往下 y 变小</b>。',
          '所以走 30 步，y 就减 30。',
          '这一点刚开始容易搞混 —— <b>屏幕上是「往下」，但坐标是「变小」</b>，因为数学里 y 轴朝上。'
        ],
        tip: '屏幕上往下 = 坐标变小，记住这个「反直觉」。'
      },
      {
        t: 'seth(-90) 也是朝下',
        p: [
          '两个写法表示同一个方向：',
          '<b><code>seth(270)</code></b> 和 <b><code>seth(-90)</code></b> 都朝下。',
          '因为 270 - 360 = -90，角度差 360 度，方向一样。',
          '同理 <code>seth(-180)</code> 也是朝左。<b>写哪个都行，习惯上用正数。</b>'
        ],
        tip: '角度 ±360 不影响方向。'
      },
      {
        t: '四个方向终于齐了',
        p: [
          '<b>右</b> <code>seth(0)</code> / <code>"Right"</code>　　<b>上</b> <code>seth(90)</code> / <code>"Up"</code>',
          '<b>左</b> <code>seth(180)</code> / <code>"Left"</code>　<b>下</b> <code>seth(270)</code> / <code>"Down"</code>',
          '<b>四个角度 + 四个键名</b>，这是游戏篇最基础的一张表。',
          '你现在已经能做出「用方向键控制一个角色」的效果了。'
        ],
        tip: '把这张表抄一遍，比反复查有用。'
      },
      {
        t: '下一课：四个键全绑上',
        p: [
          '你已经试过「两个键」的写法：两个函数 + 两条 onkey + 一次 listen。',
          '那四个键就是：<b>四个函数 + 四条 onkey + 一次 listen</b>。',
          '规律就是这么朴素 —— <b>键多了，函数和 onkey 跟着多，listen 永远只写一次。</b>'
        ],
        tip: '下一个方向加一个函数 + 一条 onkey，就这么简单。'
      }
    ]
  },

  walk: {
    lead: '这段程序七行：按下键时，先把头摆向下方，再走 30 步。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef go():\n    turtle.seth(270)\n    turtle.fd(30)\nturtle.onkey(go, "Down")\nturtle.listen()\nturtle.done()',
        note: '结构和其他三个方向一模一样，<b>只是 <code>seth(270)</code> 和 <code>"Down"</code></b>。'
      },
      {
        t: '第 2~4 行：口令：朝下，走 30 步',
        code: 'def go():\n    turtle.seth(270)\n    turtle.fd(30)',
        note: '<code>seth(270)</code> 把头转向正下方，<code>fd(30)</code> 走 30 步 —— <b>y 会减少 30</b>。'
      },
      {
        t: '第 5、6 行：绑下键，开听',
        code: 'turtle.onkey(go, "Down")\nturtle.listen()',
        note: '<code>"Down"</code> 大写开头加引号。<code>listen()</code> 开始听键盘。'
      },
      {
        t: '第 7 行：等待按键',
        code: 'turtle.done()',
        note: '进入等待。<b>网页里出现「↓」按钮</b>，点几次海龟就往下爬。<b>下一课把四个方向全绑上，就能自由走动了。</b>'
      }
    ]
  },

  tf: [
    { q: '<code>seth(270)</code> 是朝下。', a: true,
      why: '270 度在正下方。' },
    { q: '下键的名字是 <code>"Down"</code>。', a: true,
      why: 'Down 就是下。' },
    { q: '朝下走，y 会变小。', a: true,
      why: '下方 y 小。' },
    { q: '<code>seth(270)</code> 是朝左。', a: false,
      why: '朝左是 180。' },
    { q: '下键的名字是 <code>"D"</code>。', a: false,
      why: '要写完整 Down。' },
    { q: '朝下走 30 步，y 减少 30。', a: true,
      why: '往下减。' },
    { q: '<code>seth(-90)</code> 也是朝下。', a: true,
      why: '270 和 -90 是一个方向。' },
    { q: '朝下走，画出来的线是横线。', a: false,
      why: '是竖线。' },
    { q: '四个方向里，向下是 270 度。', a: true,
      why: '270 度朝下。' },
    { q: '上下左右分别是 0、90、180、270。', a: false,
      why: '右是 0、上是 90；上下左右应该说 90、270、180、0。' }
  ],

  mc: [
    { q: '<code>seth(270)</code> 朝哪？',
      opts: ['下', '上'], a: 0,
      why: '270 度朝下。' },
    { q: '下键的名字是什么？',
      opts: ['<code>D</code>', '<code>Down</code>'], a: 1,
      why: '写完整 Down。' },
    { q: '朝下走，y 怎么变？',
      opts: ['变小', '变大'], a: 0,
      why: '下方 y 小。' },
    { q: '<code>seth(-90)</code> 朝哪？',
      opts: ['上', '下'], a: 1,
      why: '和 270 一样。' },
    { q: '朝下走画出的线是什么？',
      opts: ['竖线', '横线'], a: 0,
      why: '上下走是竖线。' },
    { q: '四个方向里，向下是多少度？',
      opts: ['<code>270</code>', '<code>180</code>'], a: 0,
      why: '270。' },
    { q: '<code>seth(180)</code> 朝哪？',
      opts: ['左', '下'], a: 0,
      why: '180 朝左。' },
    { q: '下键名字是 <code>"D"</code> 吗？',
      opts: ['是', '不是'], a: 1,
      why: '是 Down。' },
    { q: '朝下走 30 步，y 变多少？',
      opts: ['加 30', '减 30'], a: 1,
      why: '往下减。' },
    { q: '四个方向分别是多少度？',
      opts: ['右 0、上 90、左 180、下 270', '上 0、右 90、下 180、左 270'], a: 0,
      why: '从右开始逆时针。' }
  ],

  fill: [
    { ask: '按下键头朝下',
      code: 'import turtle\ndef go():\n    turtle.seth(____)\n    turtle.fd(30)\nturtle.onkey(go, "Down")\nturtle.listen()\nturtle.done()',
      answers: ['270'], hint: '朝下是几度' },
    { ask: '按一下走 30 步',
      code: 'import turtle\ndef go():\n    turtle.seth(270)\n    turtle.fd(____)\nturtle.onkey(go, "Down")\nturtle.listen()\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '按下键才动',
      code: 'import turtle\ndef go():\n    turtle.seth(270)\n    turtle.fd(30)\nturtle.onkey(go, "____")\nturtle.listen()\nturtle.done()',
      answers: ['Down'], hint: '下键的英文' },
    { ask: '按下键执行 go',
      code: 'import turtle\ndef go():\n    turtle.seth(270)\n    turtle.fd(30)\nturtle.onkey(____, "Down")\nturtle.listen()\nturtle.done()',
      answers: ['go'], hint: '函数叫什么' },
    { ask: '键盘管用',
      code: 'import turtle\ndef go():\n    turtle.seth(270)\n    turtle.fd(30)\nturtle.onkey(go, "Down")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '按一下走 60 步',
      code: 'import turtle\ndef go():\n    turtle.seth(270)\n    turtle.fd(____)\nturtle.onkey(go, "Down")\nturtle.listen()\nturtle.done()',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '按下键用红笔画',
      code: 'import turtle\ndef go():\n    turtle.color("____")\n    turtle.seth(270)\n    turtle.fd(40)\nturtle.onkey(go, "Down")\nturtle.listen()\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '5 号粗',
      code: 'import turtle\ndef go():\n    turtle.width(____)\n    turtle.seth(270)\n    turtle.fd(40)\nturtle.onkey(go, "Down")\nturtle.listen()\nturtle.done()',
      answers: ['5'], hint: '题目里写的 5' },
    { ask: '走过去不拖线（走完落笔）',
      code: 'import turtle\ndef go():\n    turtle.pu()\n    turtle.seth(270)\n    turtle.fd(40)\n    turtle.____()\nturtle.onkey(go, "Down")\nturtle.listen()\nturtle.done()',
      answers: ['pd'], hint: '落笔的两个字母' },
    { ask: '走完打印一句',
      code: 'import turtle\ndef go():\n    turtle.seth(270)\n    turtle.fd(40)\n    print(____)\nturtle.onkey(go, "Down")\nturtle.listen()\nturtle.done()',
      answers: ['"向下一步"'], hint: '连引号一起写' }
  ],

  program: {
    title: '按下键，往屏幕下方走',
    note: '执行之后出现「↓」按钮，点几次海龟就往下爬。四个方向到这里就齐了 —— 下一课把它们全绑上。',
    code: 'import turtle\ndef go():\n    turtle.seth(270)\n    turtle.fd(30)\nturtle.onkey(go, "Down")\nturtle.listen()\nturtle.done()'
  }
};
