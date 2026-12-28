/* 进阶篇 第 25 课 · 答对了画个笑脸 —— 全局第 145 课 */
window.LESSON_145 = {
  id: 'L145',
  g: 145,
  no: '进阶篇 第 25 课',
  title: '答对了画个笑脸',
  desc: 'circle + dot + 圆弧嘴',
  animal: 'coralfox',
  teach: {
  pages: [
      {
        t: '答对了，来个笑脸',
        p: [
          '答题游戏答对了，光写「答对了」不够有趣。',
          '这一课画一个<b>金色笑脸</b> —— 脸、两只眼睛、一道弯嘴。',
          '其中<b>嘴是这一课的新东西</b>：用 <code>circle</code> 只画一小段弧。'
        ],
        demo: `<svg viewBox="0 0 320 110">
      <circle cx="160" cy="52" r="40" fill="#ffd84d" stroke="#e8a600" stroke-width="3"/>
      <circle cx="146" cy="38" r="5.5" fill="#332a10"/>
      <circle cx="174" cy="38" r="5.5" fill="#332a10"/>
      <path d="M134 60 A28 28 0 0 0 186 60" fill="none" stroke="#332a10" stroke-width="4" stroke-linecap="round"/>
      <text x="24" y="102" font-size="10" font-weight="700" fill="#78907c">脸 + 两眼 + 一道弧</text>
    </svg>`,
        note: '一道弯弧就是笑嘴'
      },
      {
        t: '第一步：画脸并填色',
        p: [
          '<b><code>color("gold")</code></b> 金色',
          '<b><code>begin_fill()</code></b> 开始填',
          '<b><code>circle(80)</code></b> 半径 80 的圆（直径 160）',
          '<b><code>end_fill()</code></b> 结束填',
          '<b>四行一个金色大圆脸。</b>（第 85 课学过这套填色。）'
        ],
        tip: 'circle 里是半径 —— 80 的半径画出来直径是 160。'
      },
      {
        t: '第二步：两只眼睛',
        p: [
          '<b>左眼</b>：抬笔 → <code>goto(-30, 40)</code> → 落笔 → <code>dot(20)</code>',
          '<b>右眼</b>：抬笔 → <code>goto(30, 40)</code> → 落笔 → <code>dot(20)</code>',
          '两只眼<b>对称</b>：x 是 -30 和 30，y 都是 40。',
          '<b>眼睛用 dot（实心点）最方便</b> —— 不用 begin_fill。'
        ],
        tip: '对称的东西，坐标一个正一个负，绝对值相同。'
      },
      {
        t: '第三步的难点：只画一段弧',
        p: [
          '<b><code>circle(60, 120)</code></b> —— <b>第二个参数是「画多少度」</b>！',
          '不写第二个参数 → 画整圈圆',
          '写 <b>120</b> → 只画 120 度的弧，<b>就是一道弯弯的嘴</b>',
          '这是 <code>circle</code> 的一个隐藏功能，<b>课本上不一定讲，但特别有用。</b>'
        ],
        tip: 'circle(半径, 角度) —— 第二参数不写就是整圈。'
      },
      {
        t: '为什么要 setheading(-60)',
        p: [
          '画弧之前有一句 <b><code>setheading(-60)</code></b>（简称 seth）。',
          '它的作用是<b>把头转向「右下 60 度」</b>，这样画出来的弧<b>正好向下鼓</b> —— 是笑的样子。',
          '如果把角度改成别的，嘴的方向就变了。',
          '<b>弧的朝向由「画之前的头朝向」决定</b> —— 这是最容易想不到的一点。'
        ],
        tip: '同一个 circle(60,120)，头朝不同方向，嘴就朝不同方向弯。'
      },
      {
        t: '为什么嘴要加粗',
        p: [
          '注意画嘴之前有 <b><code>width(6)</code></b>。',
          '因为弧本来就细，<b>不加粗看着像头发丝</b>，不像嘴。',
          '而眼睛是 dot（实心），不需要加粗。',
          '<b>「线和点用不同的加粗方式」</b> —— 线用 width，点用 dot 的直径。'
        ],
        tip: '宽度管线，直径管点 —— 两个不同的参数。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十四行：金色圆脸、两只眼睛、一道 120 度的弧当嘴。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.color("gold")\nturtle.begin_fill()\nturtle.circle(80)\nturtle.end_fill()\nturtle.color("black")\nturtle.pu()\nturtle.goto(-30, 40)\nturtle.pd()\nturtle.dot(20)\nturtle.pu()\nturtle.goto(30, 40)\nturtle.pd()\nturtle.dot(20)\nturtle.width(6)\nturtle.pu()\nturtle.goto(-50, -20)\nturtle.pd()\nturtle.setheading(-60)\nturtle.circle(60, 120)\nturtle.done()',
        note: '<b>脸（四行）→ 眼睛（两段）→ 嘴（五行）</b>。'
      },
      {
        t: '第 2~5 行：金色圆脸',
        code: 'turtle.color("gold")\nturtle.begin_fill()\nturtle.circle(80)\nturtle.end_fill()',
        note: '<b>金色 + 开始填 + 半径 80 的圆 + 结束填。</b>画出来的脸直径 160。'
      },
      {
        t: '第 6~14 行：两只眼睛',
        code: 'turtle.color("black")\nturtle.pu()\nturtle.goto(-30, 40)\nturtle.pd()\nturtle.dot(20)\nturtle.pu()\nturtle.goto(30, 40)\nturtle.pd()\nturtle.dot(20)',
        note: '<b>先换黑笔</b>（不然眼睛是金色看不见）。两只眼在 <code>(-30,40)</code> 和 <code>(30,40)</code>，各画直径 20 的点。'
      },
      {
        t: '这一段：挪到嘴的位置，加粗 ／ 最后两行：一道 120 度的弧',
        code: 'turtle.width(6)\nturtle.pu()\nturtle.goto(-50, -20)\nturtle.pd()\nturtle.setheading(-60)\nturtle.circle(60, 120)',
        note: '<b>线宽 6</b>（嘴要粗一点才像），然后抬笔跳到嘴的起点 <code>(-50, -20)</code>。<br><br><b><code>setheading(-60)</code> 定朝向</b>，然后 <b><code>circle(60, 120)</code> 只画 120 度的弧</b> —— 弯弯的笑嘴就出来了。'
      }
    ]
  },

  tf: [
    { q: '脸用 <code>circle(80)</code> 画一个直径 160 的圆。', a: true, why: '半径 80，直径 160。' },
    { q: '脸涂金色 <code>gold</code>。', a: true, why: '暖色好看。' },
    { q: '两只眼睛在 (-30, 40) 和 (30, 40)。', a: true, why: '左右对称。' },
    { q: '眼睛用 <code>dot(20)</code> 画。', a: true, why: 'dot 是实心圆点。' },
    { q: '嘴用一段圆弧画。', a: true, why: '弯弯的嘴。' },
    { q: '<code>circle</code> 的第二个参数没用。', a: false, why: '它控制画多少度的弧。' },
    { q: '笑脸的嘴是往上鼓的弧。', a: false, why: '笑脸的嘴往下鼓（弯弯向下）。' },
    { q: '眼睛用 <code>circle</code> 画更方便。', a: false, why: 'dot 更简单，一个数就够。' },
    { q: '抬笔之后 <code>goto</code> 会留线。', a: false, why: '抬笔不留线。' },
    { q: '画完脸再画眼睛，眼睛会被脸盖住。', a: false, why: '后画的在上面，眼睛看得见。' }
  ],

  mc: [
    { q: '脸用什么画？',
      opts: ['<code>circle(80)</code>', '<code>dot(80)</code>'], a: 0, why: '圆用 circle。' },
    { q: '脸涂什么色？',
      opts: ['<code>gold</code>', '<code>red</code>'], a: 0, why: '金色。' },
    { q: '眼睛用什么画？',
      opts: ['<code>dot(20)</code>', '<code>circle(20)</code>'], a: 0, why: 'dot 一个数就够。' },
    { q: '两只眼睛的坐标是？',
      opts: ['<code>(-30,40)</code> 和 <code>(30,40)</code>', '都在原点'], a: 0, why: '左右对称。' },
    { q: '嘴的弧度靠哪个参数？',
      opts: ['<code>circle</code> 的第二个参数', '<code>width</code>'], a: 0, why: '第二个是角度。' },
    { q: '画完脸再画眼睛，眼睛会被盖住吗？',
      opts: ['会', '不会'], a: 1, why: '后画的在上面。' },
    { q: '抬笔后 <code>goto</code> 会留线吗？',
      opts: ['会', '不会'], a: 1, why: '不会。' },
    { q: '眼睛用 <code>circle</code> 画更方便吗？',
      opts: ['是', '不是'], a: 1, why: 'dot 更方便。' },
    { q: '笑脸的嘴是往上鼓还是往下鼓？',
      opts: ['往上', '往下'], a: 1, why: '笑脸往下鼓。' },
    { q: '直径 160 就是 <code>circle(80)</code> 吗？',
      opts: ['是', '不是'], a: 0, why: '半径是直径的一半。' }
  ],

  fill: [
    { ask: '脸直径 160',
      code: 'import turtle\nturtle.begin_fill()\nturtle.circle(____)\nturtle.end_fill()',
      answers: ['80'], hint: '半径是直径的一半' },
    { ask: '用金色',
      code: 'import turtle\nturtle.color("____")\nturtle.begin_fill()\nturtle.circle(80)\nturtle.end_fill()',
      answers: ['gold'], hint: '只要引号里的字' },
    { ask: '左眼在 (-30, 40)',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, 40)\nturtle.pd()\nturtle.dot(20)',
      answers: ['-30'], hint: '负数，带减号' },
    { ask: '右眼在 (30, 40)',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, 40)\nturtle.pd()\nturtle.dot(20)',
      answers: ['30'], hint: '正数' },
    { ask: '眼睛直径 20',
      code: 'import turtle\nturtle.dot(____)',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '120 度',
      code: 'import turtle\nturtle.setheading(-60)\nturtle.circle(60, ____)',
      answers: ['120'], hint: '题目里写的 120' },
    { ask: '半径 60',
      code: 'import turtle\nturtle.setheading(-60)\nturtle.circle(____, 120)',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '180 度',
      code: 'import turtle\nturtle.circle(60, ____)',
      answers: ['180'], hint: '题目里写的 180' },
    { ask: '什么都不写就是整圆',
      code: 'import turtle\nturtle.circle(____)',
      answers: ['60'], hint: '半径 60' },
    { ask: '嘴用 6 号粗',
      code: 'import turtle\nturtle.width(____)\nturtle.circle(60, 120)',
      answers: ['6'], hint: '题目里写的 6' }
  ],

  program: {
    title: '画一个金色的笑脸',
    note: '点执行：先画一个大金脸（circle 80，直径 160），点上两只眼睛，最后用 circle(60, 120) 画一道弯弯的嘴。\n关键在第二个参数 —— 它让 circle 只画 120 度，而不是整圆。',
    code: 'import turtle\nturtle.color("gold")\nturtle.begin_fill()\nturtle.circle(80)\nturtle.end_fill()\nturtle.color("black")\nturtle.pu()\nturtle.goto(-30, 40)\nturtle.pd()\nturtle.dot(20)\nturtle.pu()\nturtle.goto(30, 40)\nturtle.pd()\nturtle.dot(20)\nturtle.width(6)\nturtle.pu()\nturtle.goto(-50, -20)\nturtle.pd()\nturtle.setheading(-60)\nturtle.circle(60, 120)\nturtle.done()'
  }
};
