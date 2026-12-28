/* 第 22 课 · 文字和数字不一样 —— 小奶牛 */
window.LESSON_22 = {
  id: 'L22',
  no: '第 22 课',
  title: '文字和数字不一样',
  desc: '"5" 和 5 不是一回事',
  animal: 'cow',

  teach: {
    pages: [
      {
        t: '"5" 和 5 看起来一样',
        p: [
          '屏幕上显示的「5」，可能是<b>文字</b>，也可能是<b>数字</b> —— 肉眼分不出来。',
          '但电脑分得很清楚，因为<b>写法不一样</b>：',
          '<code>"5"</code> 加了引号 → <b>文字</b>　　<code>5</code> 没加引号 → <b>数字</b>',
          '差一对引号，性质完全不同。'
        ],
        demo: `<svg viewBox="0 0 320 116">
      <rect x="26" y="18" width="118" height="56" rx="9" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2.5"/>
      <text x="56" y="42" font-size="10.5" font-weight="700" fill="#2f78a8">文字 str</text>
      <text x="56" y="64" font-size="17" font-weight="900" fill="#2f78a8">"5"</text>
      <rect x="176" y="18" width="118" height="56" rx="9" fill="#eef6e9" stroke="#a9d68f" stroke-width="2.5"/>
      <text x="206" y="42" font-size="10.5" font-weight="700" fill="#3f8a2f">数字 int</text>
      <text x="212" y="64" font-size="17" font-weight="900" fill="#3f8a2f">5</text>
      <text x="26" y="100" font-size="10.5" font-weight="700" fill="#78907c">引号 = 文字的外套</text>
    </svg>`,
        note: '加引号是文字，不加是数字'
      },
      {
        t: '文字 + 文字 = 接起来',
        p: [
          '<code>"12" + "34"</code> 得到的不是 46，而是 <b>"1234"</b>。',
          '因为两边都是文字，<code>+</code> 就变成了<b>拼接</b> —— 首尾接起来。',
          '<b>文字之间不会算数，只会接。</b>'
        ],
        tip: '这就像把两张纸条粘在一起，不是把数字加起来。'
      },
      {
        t: '数字 + 数字 = 算算术',
        p: [
          '<code>12 + 34</code> 得到 <b>46</b>。',
          '因为两边都是数字，<code>+</code> 就是真正的加法。',
          '<b>同样的加号，遇到不同的东西，干的活不一样。</b>这就是为什么类型这么重要。'
        ],
        tip: '一个 + 两种身份：数字之间是加，文字之间是接。'
      },
      {
        t: '文字 + 数字 = 报错',
        p: [
          '<code>"12" + 34</code> → <b>报错！</b>',
          '电脑不知道该「接」还是该「加」，干脆不干了。',
          '<b>这是 Python 里最常见的报错之一</b>，而且看着很冤 —— 明明两个东西屏幕上长得一样。'
        ],
        tip: 'TypeError 出现的时候，先检查两边是不是同一个类型。'
      },
      {
        t: '想混着显示？用逗号',
        p: [
          '不要用 <code>+</code>，改用<b>逗号</b>隔开：',
          '<code>print("我今年", 8, "岁")</code> → 「我今年 8 岁」',
          '逗号会让 print 把每样东西分别显示，中间自动补空格。<b>这样文字和数字就能待在一起了。</b>'
        ],
        tip: '显示用逗号，计算用加号 —— 别混。'
      },
      {
        t: '还有一种办法：str()',
        p: [
          '想把数字「穿上文字的外套」，用 <code>str()</code>：',
          '<code>"我今年" + str(8) + "岁"</code> → 「我今年8岁」',
          '这样两边都是文字，就能用 <code>+</code> 拼接了。',
          '后面做游戏时，「得分：15 分」这种字符串就是这么拼出来的。'
        ],
        tip: 'str() 是「把数字变成文字」的工具。'
      }
    ]
  },

  walk: {
    lead: '这段程序八行：三对「文字拼接 vs 数字加法」的对照。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nprint("12" + "34")\nprint(12 + 34)\nturtle.fd(12 + 34)\nprint("5" + "3")\nprint(5 + 3)\nturtle.circle(5 * 6)\nturtle.done()',
        note: '两组对照实验，中间夹着两次画图。<b>同样的 +，给出完全不同的结果。</b>'
      },
      {
        t: '第 2、3 行：一对对照',
        code: 'print("12" + "34")\nprint(12 + 34)',
        note: '第一句有引号 → <b>文字拼接</b>，显示 1234。第二句没引号 → <b>数字加法</b>，显示 46。<b>两句话只差一对引号。</b>'
      },
      {
        t: '第 4、5 行：用数字算结果去画图',
        code: 'turtle.fd(12 + 34)\nprint("5" + "3")',
        note: '<code>fd(12 + 34)</code> 走 46 步 —— 算出来的数字正好当步数用。下一句「5」+「3」又是文字拼接，显示 53。'
      },
      {
        t: '最后三行：再对照一次，收尾',
        code: 'print(5 + 3)\nturtle.circle(5 * 6)\nturtle.done()',
        note: '<code>5 + 3</code> 是 8（数字加法）；<code>circle(5 * 6)</code> 是半径 30 的圆。<b>加法乘法只在数字之间才算。</b>'
      }
    ]
  },

  tf: [
    { q: '<code>"5"</code> 是文字，<code>5</code> 是数字。', a: true,
      why: '加了引号就是文字。' },
    { q: '<code>"12" + "34"</code> 会显示 46。', a: false,
      why: '文字拼接，显示的是 1234。' },
    { q: '<code>12 + 34</code> 会显示 46。', a: true,
      why: '数字相加，是算术。' },
    { q: '文字和数字可以用加号接起来。', a: false,
      why: '会报错，两种类型不能直接加。' },
    { q: '想让文字和数字显示在一起，可以用逗号隔开。', a: true,
      why: 'print("我", 5, "岁") 就行。' },
    { q: '<code>str()</code> 能把数字变成文字。', a: true,
      why: 'str 就是 string（文字）的缩写。' },
    { q: '<code>"5" + "3"</code> 会显示 53。', a: true,
      why: '文字拼接，接成 53。' },
    { q: '<code>5 + 3</code> 会显示 53。', a: false,
      why: '数字相加，是 8。' },
    { q: '加了引号的东西都是文字。', a: true,
      why: '引号是文字的衣服。' },
    { q: '<code>print("我", 5, "岁")</code> 会因为类型不一样而报错。', a: false,
      why: '逗号隔开就没问题，会正常显示。' }
  ],

  mc: [
    { q: '<code>"12" + "34"</code> 会显示什么？',
      opts: ['46', '1234'], a: 1,
      why: '两段文字接起来。' },
    { q: '<code>12 + 34</code> 会显示什么？',
      opts: ['46', '1234'], a: 0,
      why: '两个数字相加。' },
    { q: '文字和数字用加号会怎么样？',
      opts: ['接起来', '报错'], a: 1,
      why: '类型不一样，加不了。' },
    { q: '想一起显示文字和数字，用什么隔开？',
      opts: ['逗号', '加号'], a: 0,
      why: '用逗号，print("我", 5)。' },
    { q: '<code>str(5)</code> 得到什么？',
      opts: ['数字 5', '文字 "5"'], a: 1,
      why: 'str 把数字变成文字。' },
    { q: '加了引号的东西是什么？',
      opts: ['数字', '文字'], a: 1,
      why: '引号包起来的是文字。' },
    { q: '<code>"5" + "3"</code> 会显示什么？',
      opts: ['53', '8'], a: 0,
      why: '文字拼接。' },
    { q: '<code>5 + 3</code> 会显示什么？',
      opts: ['8', '53'], a: 0,
      why: '数字相加。' },
    { q: '<code>print("我", 5, "岁")</code> 会怎么样？',
      opts: ['报错', '正常显示“我 5 岁”'], a: 1,
      why: '逗号隔开就没问题。' },
    { q: '下面哪个是数字？',
      opts: ['<code>5</code>', '<code>"5"</code>'], a: 0,
      why: '没引号的是数字。' }
  ],

  fill: [
    { ask: '显示 53（前面已经有 "5"）',
      code: 'print("5" + ____)',
      answers: ['"3"'], hint: '连引号一起写' },
    { ask: '显示 我爱',
      code: 'print("我" + ____)',
      answers: ['"爱"'], hint: '连引号一起写' },
    { ask: '显示 小乌龟',
      code: 'a = "小"\nb = "乌龟"\nprint(a + ____)',
      answers: ['b'], hint: '接上哪个盒子' },
    { ask: '显示 画图',
      code: 'print(____ + "图")',
      answers: ['"画"'], hint: '连引号一起写' },
    { ask: '显示 小乌龟（三个盒子）',
      code: 'a = "小"\nb = "乌"\nc = "龟"\nprint(a + b + ____)',
      answers: ['c'], hint: '第三个盒子' },
    { ask: '显示 8（数字相加）',
      code: 'print(5 + ____)',
      answers: ['3'], hint: '5 加多少是 8' },
    { ask: '显示 2',
      code: 'print(5 ____ 3)',
      answers: ['-'], hint: '一个符号：减号' },
    { ask: '显示 30（a 是 10，b 是 20）',
      code: 'a = 10\nb = 20\nprint(a ____ b)',
      answers: ['+'], hint: '一个符号：加号' },
    { ask: '先显示 53，再显示 8',
      code: 'print("5" + "3")\nprint(5 ____ 3)',
      answers: ['+'], hint: '第二次是数字相加' },
    { ask: '显示 12',
      code: 'print(4 * ____)',
      answers: ['3'], hint: '4 乘多少是 12' }
  ],

  program: {
    title: '文字拼接和数字加法，一样一行',
    note: '看重点：前两句一个给 1234、一个给 46，因为一个有引号一个没有。后面用数字算出来的结果去画图，也是同一个道理。',
    code: 'import turtle\nprint("12" + "34")\nprint(12 + 34)\nturtle.fd(12 + 34)\nprint("5" + "3")\nprint(5 + 3)\nturtle.circle(5 * 6)\nturtle.done()'
  }
};
