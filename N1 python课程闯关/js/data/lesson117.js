/* 游戏篇 第 57 课 · 走到边就回头 —— 全局第 117 课 */
window.LESSON_117 = {
  id: 'L117',
  g: 117,
  no: '游戏篇 第 57 课',
  title: '走到边就回头',
  desc: '四个方向判断 + 掉头',
  animal: 'snowbear',

  teach: {
    pages: [
      {
        t: '到边不停，掉头',
        p: [
          '上一课是「到边就停」。',
          '这一课改成「<b>到边就掉头</b>」—— 像台球一样在画面里来回弹。',
          '思路一样是读坐标 + 判断，<b>只是「到了」之后不是停，而是改方向</b>。'
        ],
        demo: `<svg viewBox="0 0 320 106">
      <rect x="24" y="12" width="272" height="82" rx="8" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
      <path d="M50 48 L120 30 L196 66 L268 34" fill="none" stroke="#9ad863" stroke-width="3"/>
      <circle cx="268" cy="34" r="9" fill="#9ad863" stroke="#4f8f2f" stroke-width="2.5"/>
      <circle cx="120" cy="30" r="7" fill="#c03a34"/>
      <circle cx="196" cy="66" r="7" fill="#c03a34"/>
      <text x="24" y="104" font-size="10" font-weight="700" fill="#78907c">碰到边就改朝向，继续走</text>
    </svg>`,
        note: '碰到哪边，就朝相反方向走'
      },
      {
        t: '左右两条边：改朝向',
        p: [
          '<b>右边到边</b>（<code>xcor() &gt; 120</code>）→ <b><code>seth(180)</code> 朝左</b>',
          '<b>左边到边</b>（<code>xcor() &lt; -120</code>）→ <b><code>seth(0)</code> 朝右</b>',
          '注意：<b>不是「不让走」，而是「换个方向继续走」。</b>',
          '这就是「反弹」和「停止」的区别。'
        ],
        tip: '到边 → seth 反向，这就是撞击反弹。'
      },
      {
        t: '上下两条边也要管',
        p: [
          '<b>上边到边</b>（<code>ycor() &gt; 120</code>）→ <b><code>seth(270)</code> 朝下</b>',
          '<b>下边到边</b>（<code>ycor() &lt; -120</code>）→ <b><code>seth(90)</code> 朝上</b>',
          '<b>四个方向都要写到</b>，少一个方向，海龟从那头跑出去就回不来了。',
          '这一课的「坑」就是：<b>只顾着管左右，忘了上下。</b>'
        ],
        tip: '上下用 ycor()，角度 270 朝下、90 朝上。'
      },
      {
        t: '为什么是两组独立的 if',
        p: [
          '注意程序里是<b>两组 if/elif</b>，中间没有 elif 相连：',
          '<b>第一组管 x</b>（左右）　<b>第二组管 y</b>（上下）',
          '<b>为什么要分开？因为左右和上下可能同时成立</b>（比如正好在右上角）。',
          '如果用 elif 串起来，<b>就只有一个方向能改，另一个方向漏掉。</b>',
          '<b>「可能同时发生的事」，要用两组独立的 if。</b>'
        ],
        tip: 'and / 两组 if 的选择，看「会不会同时发生」。'
      },
      {
        t: '判断完还要走一步',
        p: [
          '最后有一句 <b><code>turtle.fd(20)</code></b>。',
          '如果只有判断、没有 fd，<b>海龟只是转头，不会移动</b> —— 你按十次它还在原地。',
          '所以「改朝向」和「往前走」要配套：<b>先确定方向，再走。</b>',
          '<b>这就是第 62 课那句「先摆头，再迈步」。</b>'
        ],
        tip: '忘了 fd，就只能看见海龟原地转圈。'
      },
      {
        t: '这是所有「弹球」游戏的雏形',
        p: [
          '打砖块、乒乓、弹球台 —— 全都是这个逻辑：',
          '<b>碰到墙，速度方向反过来。</b>',
          '这里用的是「直接设朝向」，真正的游戏用「速度 vx / vy 取反」。',
          '但思路完全一样：<b>检测到边界 → 反向 → 继续走。</b>',
          '第 148 课「弹来弹去的小球」就是它的进阶版。'
        ],
        tip: '掌握「碰边反向」，你就懂了半个弹球游戏。'
      }
    ]
  },

  walk: {
    lead: '这段程序十六行：按一次空格走一步，碰到四边任何一边就掉头。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef go():\n    if turtle.xcor() > 120:\n        turtle.seth(180)\n    elif turtle.xcor() < -120:\n        turtle.seth(0)\n    if turtle.ycor() > 120:\n        turtle.seth(270)\n    elif turtle.ycor() < -120:\n        turtle.seth(90)\n    turtle.fd(20)\nturtle.onkey(go, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>两组独立的判断（x 一组、y 一组）+ 走一步</b>。'
      },
      {
        t: '第 3~6 行：管左右',
        code: '    if turtle.xcor() > 120:\n        turtle.seth(180)\n    elif turtle.xcor() < -120:\n        turtle.seth(0)',
        note: '<b>右边到边朝左，左边到边朝右</b> —— 正好相反。'
      },
      {
        t: '第 7~10 行：管上下',
        code: '    if turtle.ycor() > 120:\n        turtle.seth(270)\n    elif turtle.ycor() < -120:\n        turtle.seth(90)',
        note: '<b>上边到边朝下（270），下边到边朝上（90）。</b>这组是新的 <code>if</code>，<b>不是上一组的 elif</b> —— 因为可能同时成立。'
      },
      {
        t: '这一段：走一步 ／ 绑空格，开听',
        code: '    turtle.fd(20)\nturtle.onkey(go, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>判断完才走。</b>没这一句，海龟只转头不动。<br><br>连点空格 —— 海龟就在画面里来回弹，碰到哪边就朝相反方向走。'
      }
    ]
  },

  tf: [
    { q: '走到边就掉头，先用 <code>xcor()</code> 判断位置。', a: true,
      why: '先读坐标再决定。' },
    { q: '掉头就是把朝向改成 180（朝左）。', a: true,
      why: '右边到边就往回走。' },
    { q: '走到左边边就 <code>seth(180)</code> 回头。', a: false,
      why: '左边到边要 <code>seth(0)</code> 朝右，不然会一直往外走。' },
    { q: '<code>ycor()</code> 用来读横坐标。', a: false,
      why: 'ycor 是纵坐标，横坐标是 xcor。' },
    { q: '上下边界也要判断。', a: true,
      why: '不然会从上下跑出去。' },
    { q: '<code>seth(270)</code> 是朝下。', a: true,
      why: '上边到边就朝下。' },
    { q: '掉头之后还要继续走。', a: true,
      why: '不然就停在边上了。' },
    { q: '判断可以只写一次，不用 if / elif。', a: false,
      why: '四个方向要分别判断。' },
    { q: '四个方向各写一个判断更稳。', a: true,
      why: '不会漏掉某个方向。' },
    { q: '<code>xcor()</code> 会改变海龟的位置。', a: false,
      why: '它只是读，不改任何东西。' }
  ],

  mc: [
    { q: '掉头用什么改朝向？',
      opts: ['<code>fd</code>', '<code>seth</code>'], a: 1,
      why: 'seth 是设朝向。' },
    { q: '走到右边边，朝向改成多少？',
      opts: ['<code>180</code>', '<code>0</code>'], a: 0,
      why: '朝左往回走。' },
    { q: '走到左边边，朝向改成多少？',
      opts: ['<code>180</code>', '<code>0</code>'], a: 1,
      why: '朝右往回走。' },
    { q: '读横坐标用哪个？',
      opts: ['<code>ycor</code>', '<code>xcor</code>'], a: 1,
      why: 'x 是横。' },
    { q: '读到边了先怎样？',
      opts: ['改朝向', '继续走'], a: 0,
      why: '先掉头。' },
    { q: '判断上下边界用哪个？',
      opts: ['<code>ycor</code>', '<code>xcor</code>'], a: 0,
      why: 'y 是纵。' },
    { q: '<code>seth(270)</code> 朝哪？',
      opts: ['下', '上'], a: 0,
      why: '270 是下。' },
    { q: '可以只判断左右、不管上下吗？',
      opts: ['可以，但不完整', '不行'], a: 0,
      why: '能跑，但上下会跑出去。' },
    { q: '<code>xcor()</code> 会移动海龟吗？',
      opts: ['会', '不会'], a: 1,
      why: '只是读。' },
    { q: '掉头之后还能继续走吗？',
      opts: ['能', '不能'], a: 0,
      why: '能，接着 fd。' }
  ],

  fill: [
    { ask: '走 20 步',
      code: 'import turtle\nturtle.fd(____)',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '超过 200 就转身',
      code: 'import turtle\nif turtle.xcor() ____ 200:\n    turtle.seth(180)',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: 'seth(180)',
      code: 'import turtle\nif turtle.xcor() > 200:\n    turtle.seth(____)',
      answers: ['180'], hint: '朝左是几度' },
    { ask: '小于 -200 就转身',
      code: 'import turtle\nif turtle.xcor() ____ -200:\n    turtle.seth(0)',
      answers: ['<'], hint: '一个符号：小于号' },
    { ask: 'seth(0)',
      code: 'import turtle\nif turtle.xcor() < -200:\n    turtle.seth(____)',
      answers: ['0'], hint: '朝右是几度' },
    { ask: '超过 200 就朝下（纵坐标）',
      code: 'import turtle\nif turtle.ycor() ____ 200:\n    turtle.seth(270)',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: 'seth(270)',
      code: 'import turtle\nif turtle.ycor() > 200:\n    turtle.seth(____)',
      answers: ['270'], hint: '朝下是几度' },
    { ask: '小于 -200 就朝上',
      code: 'import turtle\nif turtle.ycor() ____ -200:\n    turtle.seth(90)',
      answers: ['<'], hint: '一个符号：小于号' },
    { ask: 'seth(90)',
      code: 'import turtle\nif turtle.ycor() < -200:\n    turtle.seth(____)',
      answers: ['90'], hint: '朝上是几度' },
    { ask: '窗口不闪退',
      code: 'import turtle\nturtle.onkey(go, "space")\nturtle.listen()\nturtle.____()',
      answers: ['done'], hint: '四个字母' }
  ],

  program: {
    title: '按空格一直走，撞到边就掉头',
    note: '执行后连点「空格」—— 海龟会在画面里来回弹，碰到哪边就朝相反方向走。\n网页画布比真正的海龟窗口小，所以这一课的边界用 120（讲义里是 200）。',
    code: 'import turtle\ndef go():\n    if turtle.xcor() > 120:\n        turtle.seth(180)\n    elif turtle.xcor() < -120:\n        turtle.seth(0)\n    if turtle.ycor() > 120:\n        turtle.seth(270)\n    elif turtle.ycor() < -120:\n        turtle.seth(90)\n    turtle.fd(20)\nturtle.onkey(go, "space")\nturtle.listen()\nturtle.done()'
  }
};
