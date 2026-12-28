/* 进阶篇 第 17 课 · 秀才：画一颗星 —— 全局第 137 课 */
window.LESSON_137 = {
  id: 'L137',
  g: 137,
  no: '进阶篇 第 17 课',
  title: '秀才：画一颗星',
  desc: '中秀才画一颗金星',
  animal: 'snowbear',
  teach: {
    pages: [
      {
        t: '中了秀才，画一颗金星',
        p: [
          '第 136 课算出了等级：秀才（1 个四）。',
          '但屏幕上只有两个字，太朴素了。这一课开始<b>按等级画奖励画面</b>。',
          '秀才最少，所以画<b>一颗金星</b>。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <g transform="translate(160,54)">
        <path d="M0 -38 L11 -12 L39 -11 L17 6 L24 33 L0 17 L-24 33 L-17 6 L-39 -11 L-11 -12 Z"
              fill="#ffd84d" stroke="#e8a600" stroke-width="3.5" stroke-linejoin="round"/>
      </g>
      <text x="24" y="100" font-size="10.5" font-weight="800" fill="#b37f00">秀才 = 一颗金星</text>
    </svg>`,
        note: '五个四角里只有一个四，画一颗星'
      },
      {
        t: '星星老配方：五次 + 144 度',
        p: [
          '<b><code>for i in range(5):</code></b> 五次',
          '<b><code>turtle.fd(40)</code></b> 每边 40',
          '<b><code>turtle.rt(144)</code></b> 每次转 144 度',
          '<b>这就是第 125 课学的五角星，完全一样。</b>',
          '颜色用 <code>gold</code>（金色），粗细 <code>width(3)</code>。'
        ],
        tip: '5 × 144 = 720（两圈），所以能一笔画成。'
      },
      {
        t: '位置：先跳到下方',
        p: [
          '星星不是从原点开始画的 —— 代码里有：',
          '<b><code>pu()</code> → <code>goto(0, -50)</code> → <code>pd()</code></b>',
          '为什么要跳到 (0, -50)？因为星星要画在<b>画面偏下</b>，上面留给文字。',
          '<b>不抬笔就直接 goto，会从原点拖一条斜线过来</b> —— 这是老规矩。'
        ],
        tip: '先定位置，再画 —— 画面才摆得好看。'
      },
      {
        t: '画完还要写一句',
        p: [
          '星星画完，海龟停在星星的某个角上。',
          '再 <b>抬笔跳到左上方</b> <code>goto(-180, 100)</code>，写 <code>"秀才"</code>。',
          '注意写之前要 <b><code>color("black")</code></b> —— 不然文字还是金色的，看不清。',
          '<b>「画完星星要换回黑色」很容易忘。</b>'
        ],
        tip: '文字用黑色最清楚，星星用金色最醒目。'
      },
      {
        t: '把星星包成函数',
        p: [
          '<b><code>def star():</code></b> 里放颜色、粗细、五次循环。',
          '主程序只要喊 <code>star()</code>。',
          '为什么包函数？因为<b>下一课要画两颗、三颗、五颗</b> —— 不包的话要抄好几遍。',
          '<b>「马上就要重复用」是包函数的信号。</b>'
        ],
        tip: '这一课的 star 还是无参数的，下一课就加参数。'
      },
      {
        t: '这就是「奖励画面」的第一档',
        p: [
          '五档奖励的画面各不相同：',
          '<b>秀才</b> → 一颗星　<b>举人</b> → 两颗星　<b>探花</b> → 三颗星',
          '<b>状元</b> → 大奖杯 + 五颗星　<b>没中</b> → 灰叉',
          '所以后面几课都是在做「画几颗星、画个杯、画个叉」。',
          '<b>等级决定画面，画面反馈结果 —— 这就是游戏的可视化。</b>'
        ],
        tip: '让玩家「一眼看出自己中了什么」，比显示文字好得多。'
      }
    ]
  },

  walk: {
    lead: '这段程序十七行：星星装进函数，跳到下方画星，再跳到上方写「秀才」。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef star():\n    turtle.color("gold")\n    turtle.width(3)\n    for i in range(5):\n        turtle.fd(40)\n        turtle.rt(144)\nturtle.pu()\nturtle.goto(0, -50)\nturtle.pd()\nstar()\nturtle.pu()\nturtle.goto(-180, 100)\nturtle.pd()\nturtle.color("black")\nturtle.write("秀才")',
        note: '<b>定义星星 → 挪到下方画 → 挪到上方写字</b>。'
      },
      {
        t: '第 2~7 行：星星函数',
        code: 'def star():\n    turtle.color("gold")\n    turtle.width(3)\n    for i in range(5):\n        turtle.fd(40)\n        turtle.rt(144)',
        note: '<b>金色、3 号粗、五次「走 40 转 144」。</b>无参数，尺寸写死 40。'
      },
      {
        t: '第 8~12 行：挪到下方，画星',
        code: 'turtle.pu()\nturtle.goto(0, -50)\nturtle.pd()\nstar()',
        note: '<b>抬笔跳到 (0, -50) 再落笔</b>，然后喊 star()。<b>不抬笔会拖一条线。</b>'
      },
      {
        t: '这一段：挪到左上，换黑笔 ／ 最后两行：写字，收尾',
        code: 'turtle.pu()\nturtle.goto(-180, 100)\nturtle.pd()\nturtle.color("black")\nturtle.write("秀才")\nturtle.done()',
        note: '<b>再抬笔跳到左上角</b>，然后<b>把颜色换回黑色</b> —— 不然文字是金色的，看不清。<br><br><b>write 写上「秀才」两个字。</b>注意 write 不会移动海龟，所以文字就出现在刚跳到的位置。'
      }
    ]
  },

  tf: [
    { q: '星星用金色 <code>gold</code>。', a: true, why: '金星。' },
    { q: '五角星循环五次。', a: true, why: '五个角。' },
    { q: '每次转 144 度。', a: true, why: '五角星的角度。' },
    { q: '跳之前要抬笔。', a: true, why: '不抬会拖线。' },
    { q: '可以从 (0, -50) 开始画。', a: true, why: '先跳到这个位置。' },
    { q: '五角星每次转 90 度。', a: false, why: '90 度画出来是正方形。' },
    { q: '<code>pu</code> 之后 <code>goto</code> 会画线。', a: false, why: '抬笔不画线。' },
    { q: '星星只能用红色。', a: false, why: '什么颜色都行，这课用金色。' },
    { q: '写文字前必须落笔才写得出来。', a: false, why: 'write 不受抬笔落笔影响。' },
    { q: '画星和写字不能放在同一个程序里。', a: false, why: '能，画完再写就行。' }
  ],

  mc: [
    { q: '星星用什么颜色？',
      opts: ['<code>gold</code>', '<code>red</code>'], a: 0, why: '金色。' },
    { q: '五角星循环几次？',
      opts: ['<code>5</code>', '<code>4</code>'], a: 0, why: '五个角。' },
    { q: '每次转多少度？',
      opts: ['<code>90</code>', '<code>144</code>'], a: 1, why: '144 度。' },
    { q: '跳之前要做什么？',
      opts: ['抬笔', '落笔'], a: 0, why: '不抬会拖线。' },
    { q: '90 度画出来是什么？',
      opts: ['正方形', '星星'], a: 0, why: '直角画方。' },
    { q: '抬笔后 <code>goto</code> 会画线吗？',
      opts: ['会', '不会'], a: 1, why: '不会。' },
    { q: '星星只能用红色吗？',
      opts: ['是', '不是'], a: 1, why: '什么色都行。' },
    { q: '画星和写字能同程序吗？',
      opts: ['不能', '能'], a: 1, why: '能。' },
    { q: '144 × 5 是多少度？',
      opts: ['<code>360</code>', '<code>720</code>'], a: 1, why: '720，两圈。' },
    { q: '在画布上写字用哪个？',
      opts: ['<code>print 才是</code>', '<code>write</code>'], a: 1, why: 'write 写画布。' }
  ],

  fill: [
    { ask: '星星是金色的',
      code: 'import turtle\nturtle.color("____")\nturtle.fd(40)',
      answers: ['gold'], hint: '只要引号里的字' },
    { ask: '五角星走五次',
      code: 'import turtle\nfor i in range(____):\n    turtle.fd(40)\n    turtle.rt(144)',
      answers: ['5'], hint: '几个角' },
    { ask: '每次转 144',
      code: 'import turtle\nfor i in range(5):\n    turtle.fd(40)\n    turtle.rt(____)',
      answers: ['144'], hint: '题目里写的 144' },
    { ask: '跳之前抬笔',
      code: 'import turtle\nturtle.____()\nturtle.goto(0, -50)\nturtle.pd()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '从 (0, -50) 开始画',
      code: 'import turtle\nturtle.pu()\nturtle.goto(0, ____)\nturtle.pd()',
      answers: ['-50'], hint: '负数，带减号' },
    { ask: '屏幕出现 秀才',
      code: 'import turtle\nturtle.write("____")\nturtle.done()',
      answers: ['秀才'], hint: '两个汉字' },
    { ask: '字写在 -180',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, 100)\nturtle.write("秀才")\nturtle.done()',
      answers: ['-180'], hint: '负数，带减号' },
    { ask: '字居中',
      code: 'import turtle\nturtle.write("秀才", align="____")\nturtle.done()',
      answers: ['center'], hint: '六个字母' },
    { ask: '用 40 号字',
      code: 'import turtle\nturtle.write("秀才", font=("Arial", ____, "normal"))\nturtle.done()',
      answers: ['40'], hint: '题目里写的 40' },
    { ask: '写之前落笔',
      code: 'import turtle\nturtle.pu()\nturtle.goto(-180, 100)\nturtle.____()\nturtle.write("秀才")\nturtle.done()',
      answers: ['pd'], hint: '落笔的两个字母' }
  ],

  program: {
    title: '中秀才：画一颗金星，再写「秀才」',
    note: '点执行：海龟先跳到画布下方，画一颗金色的五角星，然后跳到左上方写出「秀才」两个字。\n先抬笔是必须的 —— 不然从原点跳过去会多出一条斜线。',
    code: 'import turtle\ndef star():\n    turtle.color("gold")\n    turtle.width(3)\n    for i in range(5):\n        turtle.fd(40)\n        turtle.rt(144)\nturtle.pu()\nturtle.goto(0, -50)\nturtle.pd()\nstar()\nturtle.pu()\nturtle.goto(-180, 100)\nturtle.pd()\nturtle.color("black")\nturtle.write("秀才")\nturtle.done()'
  }
};
