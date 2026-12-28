/* 进阶篇 第 26 课 · 答错了画个哭脸 —— 全局第 146 课 */
window.LESSON_146 = {
  id: 'L146',
  g: 146,
  no: '进阶篇 第 26 课',
  title: '答错了画个哭脸',
  desc: '弧的方向相反 + 眼泪',
  animal: 'snowbear',
  teach: {
  pages: [
      {
        t: '把嘴倒过来，就是哭脸',
        p: [
          '笑脸和哭脸，<b>差别就在嘴的方向</b>。',
          '脸一样、眼睛一样，只要让<b>嘴往上鼓</b>，就从笑变成了哭。',
          '办法很巧：<b>给半径加个负号。</b>'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <g>
        <circle cx="80" cy="52" r="34" fill="#ffd84d" stroke="#e8a600" stroke-width="3"/>
        <circle cx="70" cy="42" r="4.5" fill="#332a10"/><circle cx="90" cy="42" r="4.5" fill="#332a10"/>
        <path d="M62 62 A20 20 0 0 0 98 62" fill="none" stroke="#332a10" stroke-width="3.4" stroke-linecap="round"/>
        <text x="62" y="102" font-size="9.5" font-weight="800" fill="#3f8a2f">笑：往下鼓</text>
        <circle cx="240" cy="52" r="34" fill="#ffd84d" stroke="#e8a600" stroke-width="3"/>
        <circle cx="230" cy="42" r="4.5" fill="#332a10"/><circle cx="250" cy="42" r="4.5" fill="#332a10"/>
        <path d="M222 62 A20 20 0 0 1 258 62" fill="none" stroke="#332a10" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="226" cy="56" r="3.4" fill="#1e6fd9"/><circle cx="254" cy="56" r="3.4" fill="#1e6fd9"/>
        <text x="214" y="102" font-size="9.5" font-weight="800" fill="#a3332c">哭：往上鼓 + 泪</text>
      </g>
    </svg>`,
        note: '嘴的方向反了，就是相反的表情'
      },
      {
        t: '关键：半径给负数',
        p: [
          '笑脸：<code>setheading(-60)</code> + <b><code>circle(60, 120)</code></b>',
          '哭脸：<code>setheading(60)</code> + <b><code>circle(-60, 120)</code></b>',
          '<b>半径变成 -60，弧就往另一边弯</b> —— 从「向下鼓」变成「向上鼓」。',
          '<b>这就是哭脸的全部秘密。</b>'
        ],
        tip: '负半径 = 反方向画弧。'
      },
      {
        t: '为什么负半径会反过来',
        p: [
          '正半径时，海龟<b>沿着圆心在左边</b>的圆弧走，所以弧往下弯。',
          '负半径时，<b>圆心跑到右边去了</b>，海龟往反方向绕，所以弧往上弯。',
          '可以理解成「<b>往左画还是往右画</b>」。',
          '<b>不用深究原理，记住「负数就反过来」就够了。</b>'
        ],
        tip: '负半径是画「反向弧」的快捷方式。'
      },
      {
        t: '加两滴眼泪',
        p: [
          '哭脸还多两滴蓝色眼泪：',
          '抬笔 → <code>goto(-36, 15)</code> → 落笔 → <b><code>color("blue")</code></b> → <code>dot(10)</code>',
          '右眼下面再来一次（<code>goto(24, 15)</code>）。',
          '<b>眼泪要小（dot 10）、要蓝、要贴在眼睛下面</b> —— 这样才像在哭。'
        ],
        tip: '细节决定像不像：颜色、大小、位置都要配合。'
      },
      {
        t: '坑：别忘了换颜色',
        p: [
          '画眼泪要 <b><code>color("blue")</code></b>，但画完之后呢？',
          '如果后面还要写字或者画黑线，<b>必须换回黑色</b>。',
          '这一课没有后续内容，所以没换 —— 但这是个隐患。',
          '<b>好习惯：临时换的颜色，用完就换回来。</b>'
        ],
        tip: '「换色要还」—— 像借了东西要还一样。'
      },
      {
        t: '笑脸和哭脸，一组完整的情绪',
        p: [
          '有了这两个，答题游戏就<b>完整</b>了：',
          '<b>答对 → 笑脸</b>　　<b>答错 → 哭脸</b>',
          '比只写「答对了 / 答错了」<b>友好得多</b>，尤其对小朋友。',
          '<b>「图形表情」比文字更能打动人</b> —— 这也是为什么游戏都用图标不用文字。',
          '下一课开始新的综合项目。'
        ],
        tip: '表情是最省力、最有效的反馈方式。'
      }
    ]
  },

  walk: {
    lead: '这段程序三十二行：脸和眼睛和笑脸一样，嘴用负半径反过来，再加两滴泪。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.color("gold")\nturtle.begin_fill()\nturtle.circle(80)\nturtle.end_fill()\nturtle.color("black")\nturtle.pu()\nturtle.goto(-30, 40)\nturtle.pd()\nturtle.dot(20)\nturtle.pu()\nturtle.goto(30, 40)\nturtle.pd()\nturtle.dot(20)\nturtle.width(6)\nturtle.pu()\nturtle.goto(-50, -20)\nturtle.pd()\nturtle.setheading(60)\nturtle.circle(-60, 120)\nturtle.pu()\nturtle.goto(-36, 15)\nturtle.pd()\nturtle.color("blue")\nturtle.dot(10)\nturtle.pu()\nturtle.goto(24, 15)\nturtle.pd()\nturtle.dot(10)\nturtle.done()',
        note: '<b>和笑脸比，只有三处不同</b>：seth 角度、半径正负、多了眼泪。'
      },
      {
        t: '第 2~14 行：脸和眼睛（完全不变）',
        code: 'turtle.color("gold")\nturtle.begin_fill()\nturtle.circle(80)\nturtle.end_fill()',
        note: '金色圆脸 + 两只黑眼睛 —— <b>和笑脸一模一样，一个字都没改。</b>'
      },
      {
        t: '第 15~22 行：嘴反过来',
        code: 'turtle.width(6)\nturtle.pu()\nturtle.goto(-50, -20)\nturtle.pd()\nturtle.setheading(60)\nturtle.circle(-60, 120)',
        note: '<b><code>setheading(60)</code> + <code>circle(-60, 120)</code></b> —— 角度从 -60 变 60、半径从 60 变 <b>-60</b>，弧就往上鼓了。'
      },
      {
        t: '这一段：第一滴泪 ／ 两滴小泪，收尾',
        code: 'turtle.pu()\nturtle.goto(-36, 15)\nturtle.pd()\nturtle.color("blue")\nturtle.dot(10)\nturtle.pu()\nturtle.goto(24, 15)\nturtle.pd()\nturtle.dot(10)',
        note: '<b>跳到左眼下面，换蓝色</b>，准备画泪滴。<br><br><b>直径 10 的小蓝点</b>，右眼下面再来一个。<b>把 -60 改成 60，嘴就变回笑脸了。</b>'
      }
    ]
  },

  tf: [
    { q: '哭脸的眼睛和笑脸一样。', a: true, why: '都是两只黑点。' },
    { q: '哭脸的嘴是往上鼓的弧。', a: true, why: '嘴角朝下。' },
    { q: '眼泪用蓝色小圆点。', a: true, why: '蓝色像水。' },
    { q: '挪位置之前要抬笔。', a: true, why: '不然会留下线。' },
    { q: '眼睛用 <code>dot</code> 画。', a: true, why: '一个数就够。' },
    { q: '哭脸和笑脸完全一样。', a: false, why: '嘴的方向相反。' },
    { q: '眼泪要用大圆圈。', a: false, why: '小圆点 dot(10) 就行。' },
    { q: '嘴的弧度没法控制。', a: false, why: '第二个参数（角度）和半径正负都能控制。' },
    { q: '设了颜色，画完会自动变回黑色。', a: false, why: '颜色一直保留，要换得重新 color()。' },
    { q: '换颜色不用重新 <code>color()</code>。', a: false, why: '要重新设。' }
  ],

  mc: [
    { q: '哭脸的眼睛和笑脸一样吗？',
      opts: ['一样', '不一样'], a: 0, why: '都一样。' },
    { q: '哭脸的嘴往哪鼓？',
      opts: ['往上', '往下'], a: 0, why: '往上鼓（∩）。' },
    { q: '眼泪用什么颜色？',
      opts: ['<code>blue</code>', '<code>red</code>'], a: 0, why: '蓝色。' },
    { q: '眼泪多大？',
      opts: ['<code>10</code>', '<code>100</code>'], a: 0, why: '小泪滴。' },
    { q: '挪位置前要做什么？',
      opts: ['抬笔', '落笔'], a: 0, why: '不抬会留线。' },
    { q: '哭脸和笑脸一样吗？',
      opts: ['一样', '不一样'], a: 1, why: '嘴方向相反。' },
    { q: '颜色画完会自动变回黑色吗？',
      opts: ['会', '不会'], a: 1, why: '不会。' },
    { q: '换颜色要重新 <code>color()</code> 吗？',
      opts: ['要', '不要'], a: 0, why: '要重新设。' },
    { q: '眼泪用大圆圈吗？',
      opts: ['是', '不是'], a: 1, why: '用 dot(10)。' },
    { q: '让嘴往上鼓靠 <code>circle</code> 的哪个参数？',
      opts: ['第二个（角度）', '第一个（半径）'], a: 1, why: '半径给负数。' }
  ],

  fill: [
    { ask: '从 (50, -20) 开始（左端横坐标取负）',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, -20)\nturtle.pd()',
      answers: ['-50'], hint: '负数，带减号' },
    { ask: '朝向 60（哭脸的朝向）',
      code: 'import turtle\nturtle.setheading(____)\nturtle.circle(-60, 120)',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '只画 120 度',
      code: 'import turtle\nturtle.setheading(60)\nturtle.circle(-60, ____)',
      answers: ['120'], hint: '题目里写的 120' },
    { ask: '半径 60',
      code: 'import turtle\nturtle.setheading(60)\nturtle.circle(-____, 120)',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '哭从左边出发',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, -20)\nturtle.pd()\nturtle.setheading(60)\nturtle.circle(-60, 120)',
      answers: ['-50'], hint: '负数，带减号' },
    { ask: '泪在 (-36, 15)',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, 15)\nturtle.pd()\nturtle.dot(10)',
      answers: ['-36'], hint: '负数，带减号' },
    { ask: '泪在 (24, 15)',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, 15)\nturtle.pd()\nturtle.dot(10)',
      answers: ['24'], hint: '正数' },
    { ask: '眼泪用蓝色',
      code: 'import turtle\nturtle.color("____")\nturtle.dot(10)',
      answers: ['blue'], hint: '只要引号里的字' },
    { ask: '眼泪直径 10',
      code: 'import turtle\nturtle.color("blue")\nturtle.dot(____)',
      answers: ['10'], hint: '题目里写的 10' },
    { ask: '挪位置之前抬笔',
      code: 'import turtle\nturtle.____()\nturtle.goto(-36, 15)\nturtle.pd()\nturtle.dot(10)',
      answers: ['pu'], hint: '抬笔的两个字母' }
  ],

  program: {
    title: '画一个金色的哭脸',
    note: '点执行：脸和眼睛和笑脸一样，但嘴用 setheading(60) + circle(-60, 120) 往上鼓，最后点上两滴蓝色的小眼泪。\n把 -60 改成 60，嘴就变回笑脸了。',
    code: 'import turtle\nturtle.color("gold")\nturtle.begin_fill()\nturtle.circle(80)\nturtle.end_fill()\nturtle.color("black")\nturtle.pu()\nturtle.goto(-30, 40)\nturtle.pd()\nturtle.dot(20)\nturtle.pu()\nturtle.goto(30, 40)\nturtle.pd()\nturtle.dot(20)\nturtle.width(6)\nturtle.pu()\nturtle.goto(-50, -20)\nturtle.pd()\nturtle.setheading(60)\nturtle.circle(-60, 120)\nturtle.pu()\nturtle.goto(-36, 15)\nturtle.pd()\nturtle.color("blue")\nturtle.dot(10)\nturtle.pu()\nturtle.goto(24, 15)\nturtle.pd()\nturtle.dot(10)\nturtle.done()'
  }
};
