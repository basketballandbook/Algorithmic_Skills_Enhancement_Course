/* 进阶篇 第 16 课 · 分五个等级 —— 全局第 136 课 */
window.LESSON_136 = {
  id: 'L136',
  g: 136,
  no: '进阶篇 第 16 课',
  title: '分五个等级',
  desc: '数 4 的个数 + 五档判断',
  animal: 'coralfox',
  teach: {
  pages: [
      {
        t: '博饼看什么？看有几个 4',
        p: [
          '<b>博饼</b>是闽南中秋的传统游戏：一次扔六个骰子，<b>看有几个 4 点</b>，越多等级越高。',
          '为什么是 4？因为骰子上的 4 点是<b>红色</b>的，好认。',
          '所以这一课要做两件事：<b>数 4 的个数</b>，再<b>按个数分等级</b>。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <g>
        <rect x="26" y="20" width="40" height="40" rx="7" fill="#fff" stroke="#c8c8c8" stroke-width="2.5"/>
        <g fill="#e5322d"><circle cx="38" cy="32" r="4"/><circle cx="54" cy="32" r="4"/><circle cx="38" cy="48" r="4"/><circle cx="54" cy="48" r="4"/></g>
        <rect x="76" y="20" width="40" height="40" rx="7" fill="#fff" stroke="#c8c8c8" stroke-width="2.5"/>
        <g fill="#e5322d"><circle cx="88" cy="32" r="4"/><circle cx="104" cy="32" r="4"/><circle cx="88" cy="48" r="4"/><circle cx="104" cy="48" r="4"/></g>
        <rect x="126" y="20" width="40" height="40" rx="7" fill="#fff" stroke="#c8c8c8" stroke-width="2.5"/>
        <g fill="#e5322d"><circle cx="138" cy="32" r="4"/><circle cx="154" cy="32" r="4"/><circle cx="138" cy="48" r="4"/><circle cx="154" cy="48" r="4"/></g>
        <rect x="176" y="20" width="40" height="40" rx="7" fill="#fff" stroke="#c8c8c8" stroke-width="2.5"/>
        <g fill="#7a7a7a"><circle cx="196" cy="40" r="4.5"/></g>
        <rect x="226" y="20" width="40" height="40" rx="7" fill="#fff" stroke="#c8c8c8" stroke-width="2.5"/>
        <g fill="#7a7a7a"><circle cx="238" cy="32" r="4"/><circle cx="254" cy="48" r="4"/></g>
        <rect x="276" y="20" width="40" height="40" rx="7" fill="#fff" stroke="#c8c8c8" stroke-width="2.5"/>
        <g fill="#7a7a7a"><circle cx="288" cy="32" r="4"/><circle cx="304" cy="32" r="4"/><circle cx="296" cy="40" r="4"/><circle cx="288" cy="48" r="4"/><circle cx="304" cy="48" r="4"/></g>
      </g>
      <text x="26" y="88" font-size="10.5" font-weight="800" fill="#c03a34">这里有 3 个红四 → 探花</text>
      <text x="26" y="106" font-size="9.5" font-weight="700" fill="#78907c">红色的是 4 点，一眼就能数出来</text>
    </svg>`,
        note: '数红色四点的个数，决定等级'
      },
      {
        t: '第一步：数 4 的个数',
        p: [
          '<b><code>n4 = 0</code></b> 起头（计数器）',
          '循环里：<b><code>if d == 4: n4 = n4 + 1</code></b>',
          '六个骰子扔完，n4 就是有几个 4。',
          '<b>这就是「条件计数」—— 只有满足条件才加一。</b>'
        ],
        tip: '和第 89 课「猜硬币数正面」完全一样的模式。'
      },
      {
        t: '五档怎么分',
        p: [
          '<b><code>n4 &gt;= 4</code></b> → 状元（最大的奖）',
          '<b><code>n4 == 3</code></b> → 探花',
          '<b><code>n4 == 2</code></b> → 举人',
          '<b><code>n4 == 1</code></b> → 秀才',
          '<b><code>else</code></b> → 没中（0 个四）'
        ],
        tip: '状元/探花/举人/秀才 — 用的是古代科举的名字。'
      },
      {
        t: '关键：第一档必须用 >=',
        p: [
          '为什么第一档是 <code>n4 &gt;= 4</code> 而不是 <code>== 4</code>？',
          '因为<b>六个骰子可能有 5 个四、甚至 6 个四</b> —— 那也是状元，而且是更大的状元。',
          '如果写 <code>== 4</code>，那扔出五个四就<b>掉到 else 变成「没中」</b> —— 荒谬。',
          '<b>「以及以上」的地方，一律用 &gt;=。</b>'
        ],
        tip: '这是这一课最重要的一个判断细节。'
      },
      {
        t: '为什么要从大往小排',
        p: [
          '五档的顺序必须是<b>从大到小</b>：4+ → 3 → 2 → 1 → 0。',
          '因为 if/elif 是<b>从上往下匹配，中一条就跳过后面</b>（第 33 课）。',
          '如果先写 <code>n4 &gt;= 1</code>，那 5 个四会先被它截住，显示成秀才。',
          '<b>排反了不会报错，只是等级全错。</b>'
        ],
        tip: '和第 33 课「成绩分档」那个坑一模一样。'
      },
      {
        t: '颜色反应等级',
        p: [
          '程序里还给骰子上了颜色：<b>是 4 的染金色，其他绿色</b>。',
          '这样<b>一眼就能看出有几个四</b>，不用一个个数。',
          '然后把等级用 <code>write</code> 写在画布上方。',
          '<b>「颜色 + 文字」双重视觉反馈，比只显示文字友好得多。</b>'
        ],
        tip: '把重点标成醒目颜色，是最便宜的界面优化。'
      }
    ]
  },

  walk: {
    lead: '这段程序三十行：扔六个骰子，数有几个四，然后宣布等级。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nn4 = 0\nfor i in range(6):\n    d = random.randint(1, 6)\n    print("第", i + 1, "个是", d)\n    if d == 4:\n        n4 = n4 + 1\n        turtle.color("gold")\n    else:\n        turtle.color("green")\n    turtle.dot(30)\n    turtle.pu()\n    turtle.fd(50)\n    turtle.pd()\nprint("有", n4, "个四")\nturtle.pu()\nturtle.goto(-120, 100)\nturtle.pd()\nturtle.color("black")\nif n4 >= 4:\n    turtle.write("状元！")\nelif n4 == 3:\n    turtle.write("探花")\nelif n4 == 2:\n    turtle.write("举人")\nelif n4 == 1:\n    turtle.write("秀才")\nelse:\n    turtle.write("没中")\nturtle.done()',
        note: '<b>数四 → 画骰子 → 分五档</b>，三段结构。'
      },
      {
        t: '第 3~6 行：计数器 + 抽骰子',
        code: 'n4 = 0\nfor i in range(6):\n    d = random.randint(1, 6)',
        note: '<b>n4 是计数器</b>（在外面，只开一次）。<b>randint 在循环里</b>，所以六个点数都不同。'
      },
      {
        t: '第 7~13 行：是四就数、就染金',
        code: '    if d == 4:\n        n4 = n4 + 1\n        turtle.color("gold")\n    else:\n        turtle.color("green")',
        note: '<b>是 4 → 计数加一 + 金色；不是 → 绿色。</b>颜色让「几个四」一眼可见。'
      },
      {
        t: '这一段：画点、挪开 ／ 分五档宣布等级',
        code: '    turtle.dot(30)\n    turtle.pu()\n    turtle.fd(50)\n    turtle.pd()\nprint("有", n4, "个四")\nturtle.pu()\nturtle.goto(-120, 100)\nturtle.pd()\nturtle.color("black")\nif n4 >= 4:\n    turtle.write("状元！")\nelif n4 == 3:\n    turtle.write("探花")\nelif n4 == 2:\n    turtle.write("举人")\nelif n4 == 1:\n    turtle.write("秀才")\nelse:\n    turtle.write("没中")',
        note: '六个数点排成一行，间距 50。<br><br><b>从大到小排</b>，第一档用 <code>&gt;=</code> 兜住五六个四。<b>没缩进，所以循环结束后只判断一次。</b>'
      }
    ]
  },

  tf: [
    { q: '数有几个四，用 <code>if d == 4: n4 = n4 + 1</code>。', a: true, why: '碰到四就加一。' },
    { q: '四个四以上都是状元，用 <code>n4 &gt;= 4</code>。', a: true, why: '大于等于 4。' },
    { q: '第二档开始用 <code>elif</code>。', a: true, why: '否则如果。' },
    { q: '剩下都归 <code>else</code> 管。', a: true, why: '兜底。' },
    { q: '一个四都没有就是没中。', a: true, why: 'n4 == 0。' },
    { q: '三个四是状元。', a: false, why: '三个四是探花。' },
    { q: '<code>&gt;=</code> 和 <code>==</code> 结果总是一样。', a: false, why: '五个四时 >= 成立、== 不成立。' },
    { q: '<code>elif</code> 只能写一个。', a: false, why: '想写几个写几个。' },
    { q: '一个四是举人。', a: false, why: '一个四是秀才。' },
    { q: '两个四是没中。', a: false, why: '两个四是举人。' }
  ],

  mc: [
    { q: '数几个四用什么判断？',
      opts: ['<code>if d == 4</code>', '<code>if d == 6</code>'], a: 0, why: '看是不是四。' },
    { q: '状元怎么判断？',
      opts: ['<code>n4 &gt;= 4</code>', '<code>n4 == 4</code> 才行'], a: 0, why: '五六个四也算。' },
    { q: '第二档用什么词？',
      opts: ['<code>elif</code>', '<code>else</code>'], a: 0, why: '否则如果。' },
    { q: '剩下都归谁管？',
      opts: ['<code>else</code>', '<code>elif</code>'], a: 0, why: '兜底。' },
    { q: '三个四是什么？',
      opts: ['探花', '举人'], a: 0, why: '三探花。' },
    { q: '一个四是什么？',
      opts: ['举人', '秀才'], a: 1, why: '一秀才。' },
    { q: '没有四是什么？',
      opts: ['没中', '秀才'], a: 0, why: '没中。' },
    { q: '<code>&gt;=</code> 和 <code>==</code> 总是一样吗？',
      opts: ['是', '不是'], a: 1, why: '五个四时不一样。' },
    { q: '<code>elif</code> 只能写一个吗？',
      opts: ['是', '不是'], a: 1, why: '可以写好多个。' },
    { q: '两个四是什么？',
      opts: ['探花', '举人'], a: 1, why: '二举人。' }
  ],

  fill: [
    { ask: '四个四以上都是状元',
      code: 'n4 = 4\nif n4 ____ 4:\n    print("状元！")',
      answers: ['>='], hint: '两个符号：大于等于' },
    { ask: '正好四个也是状元（写那个数）',
      code: 'n4 = 4\nif n4 >= ____:\n    print("状元！")',
      answers: ['4'], hint: '一个数字' },
    { ask: '屏幕出现 状元！',
      code: 'n4 = 5\nif n4 >= 4:\n    print("____")',
      answers: ['状元！'], hint: '两个汉字加感叹号' },
    { ask: '第二档开始用哪个词',
      code: 'n4 = 3\nif n4 >= 4:\n    print("状元！")\n____ n4 == 3:\n    print("探花")',
      answers: ['elif'], hint: '四个字母' },
    { ask: '剩下的都归它管',
      code: 'n4 = 0\nif n4 >= 4:\n    print("状元！")\n____:\n    print("没中")',
      answers: ['else'], hint: '剩下的情况' },
    { ask: '三个四就是探花',
      code: 'n4 = 3\nif n4 >= 4:\n    print("状元")\nelif n4 == ____:\n    print("探花")',
      answers: ['3'], hint: '一个数字' },
    { ask: '两个四就是举人',
      code: 'n4 = 2\nif n4 >= 4:\n    print("状元")\nelif n4 == ____:\n    print("举人")',
      answers: ['2'], hint: '一个数字' },
    { ask: '一个四就是秀才',
      code: 'n4 = 1\nif n4 >= 4:\n    print("状元")\nelif n4 == ____:\n    print("秀才")',
      answers: ['1'], hint: '一个数字' },
    { ask: '一个四都没有',
      code: 'n4 = 0\nif n4 >= 1:\n    print("有四级")\nelse:\n    print("____")',
      answers: ['没中'], hint: '两个汉字' },
    { ask: '屏幕出现 有 3 个四',
      code: 'n4 = 3\nprint("有", ____, "个四")',
      answers: ['n4'], hint: '计数器的名字' }
  ],

  program: {
    title: '扔六个骰子，看有几个四，分五个等级',
    note: '点执行会扔六个骰子：是四的染成金色，其他绿色。然后数一数有几个四，按个数宣布等级。\n多跑几次，「没中」最常见，「状元」要运气很好。',
    code: 'import random\nimport turtle\nn4 = 0\nfor i in range(6):\n    d = random.randint(1, 6)\n    print("第", i + 1, "个是", d)\n    if d == 4:\n        n4 = n4 + 1\n        turtle.color("gold")\n    else:\n        turtle.color("green")\n    turtle.dot(30)\n    turtle.pu()\n    turtle.fd(50)\n    turtle.pd()\nprint("有", n4, "个四")\nturtle.pu()\nturtle.goto(-120, 100)\nturtle.pd()\nturtle.color("black")\nif n4 >= 4:\n    turtle.write("状元！")\nelif n4 == 3:\n    turtle.write("探花")\nelif n4 == 2:\n    turtle.write("举人")\nelif n4 == 1:\n    turtle.write("秀才")\nelse:\n    turtle.write("没中")\nturtle.done()'
  }
};
