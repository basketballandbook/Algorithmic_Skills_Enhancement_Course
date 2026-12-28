/* 游戏篇 第 5 课 · 按上键往上走 —— 全局第 65 课 */
window.LESSON_65 = {
  id: 'L65',
  g: 65,
  no: '游戏篇 第 5 课',
  title: '按上键往上走',
  desc: 'seth(90)',
  animal: 'panda',

  teach: {
    pages: [
      {
        t: '右、左会了，往上呢',
        p: [
          '左右都是「水平方向」，往上就是「竖直方向」了。',
          '套路完全一样，只是<b>角度和键名换一换</b>：',
          '<code>seth(90)</code> 朝上，键名 <code>"Up"</code>。'
        ],
        demo: `<svg viewBox="0 0 320 110">
      <path d="M120 96 V30" stroke="#3ea62d" stroke-width="4" stroke-linecap="round"/>
      <path d="M120 30 l-8 16 h16 z" fill="#3ea62d"/>
      <circle cx="120" cy="100" r="9" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <text x="150" y="50" font-size="11" font-family="Consolas,monospace" fill="#3f8a2f">seth(90)</text>
      <text x="150" y="72" font-size="11" font-family="Consolas,monospace" fill="#3f8a2f">+ fd(30)</text>
      <text x="150" y="94" font-size="10.5" font-weight="700" fill="#78907c">y 变大</text>
    </svg>`,
        note: '朝上走的时候，纵坐标会变大'
      },
      {
        t: '朝上就是 seth(90)',
        p: [
          '<b><code>turtle.seth(90)</code></b> 把头转向正上方。',
          '为什么是 90？因为从「朝右」逆时针转 90 度，正好是朝上。',
          '键名 <b><code>"Up"</code></b>，首字母大写、加引号。',
          '<code>turtle.onkey(go, "Up")</code>'
        ],
        tip: 'Right / Left / Up / Down —— 四个方向键名都是大写开头。'
      },
      {
        t: '朝上走，y 变大',
        p: [
          '坐标里<b>第二个数</b>管上下：<b>往上 y 变大，往下 y 变小</b>。',
          '所以往右走 x 加，往上走 y 加。',
          '这一点在「走到边就停」那类程序里特别重要 —— <b>判断上边界就是看 y 有没有太大。</b>'
        ],
        tip: '右加 x、上加 y；左减 x、下减 y。'
      },
      {
        t: '四个方向对照表',
        p: [
          '<b>右</b>　<code>seth(0)</code>　　<code>"Right"</code>　　x 变大',
          '<b>上</b>　<code>seth(90)</code>　　<code>"Up"</code>　　　y 变大',
          '<b>左</b>　<code>seth(180)</code>　<code>"Left"</code>　　x 变小',
          '<b>下</b>　<code>seth(270)</code>　<code>"Down"</code>　　y 变小',
          '<b>这张表要背下来</b>，后面所有和方向有关的课都靠它。'
        ],
        tip: '角度从右开始逆时针加 90，正好对应 右上下左 的顺序里的 右上左 三个。'
      },
      {
        t: '为什么先 seth 再 fd',
        p: [
          '还是那句话：<b>先摆头，再迈步。</b>',
          '如果你先按了右键（头朝右），再按上键 —— 只写 <code>fd</code> 的话它会往右跑。',
          '所以每次按键都要 <b><code>seth(90)</code> 先把头摆正</b>，才走。',
          '<b>这样不管之前朝哪，按上键就一定往上。</b>'
        ],
        tip: 'seth 是「重置方向」，让状态不受之前影响。'
      },
      {
        t: '往上走的实际用途',
        p: [
          '<b>画竖直的柱子</b>：按上键往上长一截',
          '<b>控制角色上下移动</b>：飞机、小鸟、俄罗斯方块',
          '<b>回到上方准备写字</b>：抬笔 → seth(90) → fd → write',
          '第 55 课「走到边就回头」就用 <code>seth(90)</code> 让海龟往上掉头。'
        ],
        tip: '上下方向的代码和左右一模一样，只是角度不同。'
      }
    ]
  },

  walk: {
    lead: '这段程序七行：按上键时，先把头摆向上方，再走 30 步。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef go():\n    turtle.seth(90)\n    turtle.fd(30)\nturtle.onkey(go, "Up")\nturtle.listen()\nturtle.done()',
        note: '和第 62 课（按右键往右走）<b>唯一的区别是 <code>seth(90)</code> 和 <code>"Up"</code></b>。'
      },
      {
        t: '第 2~4 行：口令：朝上，走 30 步',
        code: 'def go():\n    turtle.seth(90)\n    turtle.fd(30)',
        note: '<code>seth(90)</code> 把头转向正上方，<code>fd(30)</code> 走 30 步 —— <b>y 会增加 30</b>。'
      },
      {
        t: '第 5、6 行：绑上键，开听',
        code: 'turtle.onkey(go, "Up")\nturtle.listen()',
        note: '<code>"Up"</code> 大写开头加引号，<code>go</code> 不加括号。<code>listen()</code> 开始听键盘。'
      },
      {
        t: '第 7 行：等待按键',
        code: 'turtle.done()',
        note: '进入等待。<b>网页里出现「↑」按钮</b> —— 点几次海龟就往上一段一段地爬。'
      }
    ]
  },

  tf: [
    { q: '<code>seth(90)</code> 是朝上。', a: true,
      why: '90 度在正上方。' },
    { q: '上键的名字是 <code>"Up"</code>。', a: true,
      why: 'Up 就是上。' },
    { q: '朝上走，y 会变大。', a: true,
      why: '屏幕上方 y 大。' },
    { q: '<code>seth(90)</code> 是朝右。', a: false,
      why: '朝右是 0。' },
    { q: '上键的名字是 <code>"Top"</code>。', a: false,
      why: '是 Up，不是 Top。' },
    { q: '朝上走 30 步，y 增加 30。', a: true,
      why: '一步对一度。' },
    { q: '<code>seth(270)</code> 是朝上。', a: false,
      why: '270 是朝下。' },
    { q: '按上键，海龟往屏幕上方走。', a: true,
      why: '方向对了就往上看。' },
    { q: '绑键之后不用 <code>listen()</code> 也能用。', a: false,
      why: '必须要 listen。' },
    { q: '从右边逆时针转 90 度，就到了上面。', a: true,
      why: '逆时针转。' }
  ],

  mc: [
    { q: '<code>seth(90)</code> 朝哪？',
      opts: ['上', '右'], a: 0,
      why: '90 度朝上。' },
    { q: '上键的名字是什么？',
      opts: ['<code>Up</code>', '<code>Top</code>'], a: 0,
      why: 'Up。' },
    { q: '朝上走，y 怎么变？',
      opts: ['变大', '变小'], a: 0,
      why: '上方 y 大。' },
    { q: '<code>seth(270)</code> 朝哪？',
      opts: ['下', '上'], a: 0,
      why: '270 是下。' },
    { q: '朝上走 30 步，y 变多少？',
      opts: ['加 30', '减 30'], a: 0,
      why: '往上加。' },
    { q: '从右开始逆时针转 90 度，转到哪？',
      opts: ['左', '上'], a: 1,
      why: '转到上面。' },
    { q: '上键的名字是 <code>"Top"</code> 吗？',
      opts: ['是', '不是'], a: 1,
      why: '是 Up。' },
    { q: '绑键之后还要写什么？',
      opts: ['<code>listen</code>', '<code>done</code>'], a: 0,
      why: 'listen 开听。' },
    { q: '不写 <code>listen</code> 会怎么样？',
      opts: ['正常', '按了没反应'], a: 1,
      why: '没开听。' },
    { q: '朝上走，画出来的线是什么？',
      opts: ['竖线', '横线'], a: 0,
      why: '上下走就是竖线。' }
  ],

  fill: [
    { ask: '按上键头朝上',
      code: 'import turtle\ndef go():\n    turtle.seth(____)\n    turtle.fd(30)\nturtle.onkey(go, "Up")\nturtle.listen()\nturtle.done()',
      answers: ['90'], hint: '朝上是几度' },
    { ask: '按一下走 30 步',
      code: 'import turtle\ndef go():\n    turtle.seth(90)\n    turtle.fd(____)\nturtle.onkey(go, "Up")\nturtle.listen()\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '按上键才动',
      code: 'import turtle\ndef go():\n    turtle.seth(90)\n    turtle.fd(30)\nturtle.onkey(go, "____")\nturtle.listen()\nturtle.done()',
      answers: ['Up'], hint: '上键的英文' },
    { ask: '按上键执行 go',
      code: 'import turtle\ndef go():\n    turtle.seth(90)\n    turtle.fd(30)\nturtle.onkey(____, "Up")\nturtle.listen()\nturtle.done()',
      answers: ['go'], hint: '函数叫什么' },
    { ask: '键盘管用',
      code: 'import turtle\ndef go():\n    turtle.seth(90)\n    turtle.fd(30)\nturtle.onkey(go, "Up")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '按一下走 60 步',
      code: 'import turtle\ndef go():\n    turtle.seth(90)\n    turtle.fd(____)\nturtle.onkey(go, "Up")\nturtle.listen()\nturtle.done()',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '按上键用红笔画',
      code: 'import turtle\ndef go():\n    turtle.color("____")\n    turtle.seth(90)\n    turtle.fd(40)\nturtle.onkey(go, "Up")\nturtle.listen()\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '5 号粗',
      code: 'import turtle\ndef go():\n    turtle.width(____)\n    turtle.seth(90)\n    turtle.fd(40)\nturtle.onkey(go, "Up")\nturtle.listen()\nturtle.done()',
      answers: ['5'], hint: '题目里写的 5' },
    { ask: '走过去不拖线（走完落笔）',
      code: 'import turtle\ndef go():\n    turtle.pu()\n    turtle.seth(90)\n    turtle.fd(40)\n    turtle.____()\nturtle.onkey(go, "Up")\nturtle.listen()\nturtle.done()',
      answers: ['pd'], hint: '落笔的两个字母' },
    { ask: '走完打印一句',
      code: 'import turtle\ndef go():\n    turtle.seth(90)\n    turtle.fd(40)\n    print(____)\nturtle.onkey(go, "Up")\nturtle.listen()\nturtle.done()',
      answers: ['"向上一步"'], hint: '连引号一起写' }
  ],

  program: {
    title: '按上键，往屏幕上方走',
    note: '执行之后出现「↑」按钮。点几下，海龟就往上一段一段地爬。想让它往上走得更远，把 fd(30) 里的 30 改大。',
    code: 'import turtle\ndef go():\n    turtle.seth(90)\n    turtle.fd(30)\nturtle.onkey(go, "Up")\nturtle.listen()\nturtle.done()'
  }
};
