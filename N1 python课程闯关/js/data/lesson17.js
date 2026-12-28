/* 第 17 课 · 给文字起个名字 —— 小猫头鹰 */
window.LESSON_17 = {
  id: 'L17',
  no: '第 17 课',
  title: '给文字起个名字',
  desc: '文字变量 / 用 + 拼接',
  animal: 'owl',

  teach: {
    pages: [
      {
        t: '盒子里也能装文字',
        p: [
          '上一课的盒子里装的是数字。<b>盒子里也能装文字。</b>',
          '<code>name = "小乌龟"</code> —— 把「小乌龟」这三个字装进叫 name 的盒子。',
          '区别只有一个：<b>装文字要加引号，装数字不用。</b>'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <rect x="80" y="18" width="160" height="46" rx="9" fill="#fff6cf" stroke="#e8a600" stroke-width="2.5"/>
      <text x="96" y="40" font-size="10.5" font-weight="700" fill="#b37f00">name</text>
      <text x="96" y="58" font-size="14" font-weight="900" fill="#b37f00">"小乌龟"</text>
      <text x="80" y="90" font-size="11" font-weight="700" fill="#78907c">盒子名不加引号，里面装的东西加引号</text>
    </svg>`,
        note: 'name = "小乌龟" —— 左边盒子名，右边带引号的文字'
      },
      {
        t: '字符串：带引号的文字',
        p: [
          '带了引号的文字，正式叫法是<b>字符串</b>（一串字符）。',
          '<code>"小乌龟"</code>、<code>"你好"</code>、<code>"green"</code> 都是字符串 —— 它们其实和颜色名是同一种东西。',
          '<b>盒子名不加引号，装的内容加引号</b> —— 这是最容易搞混的一点。'
        ],
        tip: 'name = 小乌龟（错，没引号）　name = "小乌龟"（对）'
      },
      {
        t: '文字用 + 接起来',
        p: [
          '两段文字可以用 <b><code>+</code></b> 接起来：',
          '<code>"你好，" + name</code> → 得到 <code>"你好，小乌龟"</code>',
          '注意这个 <code>+</code> 不是加法，是<b>拼接</b> —— 把两段文字首尾相连。',
          '所以 <code>print("你好，" + name)</code> 显示出来就是一句话。'
        ],
        tip: '文字 + 文字 = 接起来。这是 + 在 Python 里的两种身份。'
      },
      {
        t: '坑：文字和数字不能用 +',
        p: [
          '<code>"你好" + 5</code> → <b>报错！</b>因为一个是文字、一个是数字，接不起来。',
          '怎么办？把数字先变成文字（用 <code>str()</code>）—— 那是后面几课的内容。',
          '<b>现在只要记住：+ 两边必须是同一种东西。</b>'
        ],
        tip: '文字 + 文字 ✅　　数字 + 数字 ✅　　文字 + 数字 ❌'
      },
      {
        t: '拼接不会自动加空格',
        p: [
          '<code>"小" + "明"</code> 得到的是 <code>"小明"</code>，中间<b>没有空格</b>。',
          '想要空格，得自己写进引号里：<code>"小" + " " + "明"</code>。',
          '（这和 print 用逗号隔开不一样 —— 逗号会自动补空格，拼接不会。）'
        ],
        tip: '拼接是「严丝合缝」地接，一个字符都不多。'
      },
      {
        t: '可以接好几段',
        p: [
          '<code>"你好，" + first + last</code> —— 三段接起来，得到「你好，小明」。',
          '从左往右一段一段接，接完再显示。',
          '后面做游戏时，得分要显示成「得分 15 分」，就是靠这种拼接（配合 <code>str()</code>）。'
        ],
        tip: '想接几段都行，只要每一段都是文字。'
      }
    ]
  },

  walk: {
    lead: '这段程序六行：两个文字盒子接起来，再加上一句问候。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nfirst = "小"\nlast = "明"\nprint(first + last)\nprint("你好，" + first + last)\nturtle.color("green")\nturtle.fd(100)\nturtle.done()',
        note: '前四行全是文字的事，最后三行才画图。<b>文字和画图可以放在同一个程序里。</b>'
      },
      {
        t: '第 2、3 行：两个文字盒子',
        code: 'first = "小"\nlast = "明"',
        note: '一个盒子装「小」，一个装「明」。<b>注意两段文字都加了引号</b>，盒子名没加。'
      },
      {
        t: '第 4、5 行：拼接起来显示',
        code: 'print(first + last)\nprint("你好，" + first + last)',
        note: '第一句接出「小明」；第二句把「你好，」也接在前面，得到「你好，小明」。<b>拼接不加空格</b>，所以「你好，」里那个逗号是写在引号里的。',
        tip: '改成 print(first, last) 试试：会变成「小 明」，中间多出空格。'
      },
      {
        t: '第 6~8 行：顺手画一条绿线，收尾',
        code: 'turtle.color("green")\nturtle.fd(100)\nturtle.done()',
        note: '文字说完，接着画一条绿色线。注意 <code>"green"</code> 也是个字符串 —— <b>和 first、last 是同一种东西</b>。'
      }
    ]
  },

  tf: [
    { q: '<code>name = "小乌龟"</code> 是把一段文字装进盒子。', a: true,
      why: '盒子里也能装文字。' },
    { q: '文字装进盒子时不用加引号。', a: false,
      why: '文字必须加引号，不然会被当成盒子名。' },
    { q: '<code>print("你好，" + name)</code> 会把两段文字接起来显示。', a: true,
      why: '文字拼文字用 +。' },
    { q: '文字和数字可以用 + 接起来。', a: false,
      why: '类型不一样，接不起来，会报错。' },
    { q: '<code>first = "小"</code>、<code>last = "明"</code>，<code>print(first + last)</code> 显示“小明”。', a: true,
      why: '两段文字接起来。' },
    { q: '盒子里只能装数字，不能装文字。', a: false,
      why: '数字、文字都能装。' },
    { q: '文字拼文字用的是加号。', a: true,
      why: '用 + 把两段文字接起来。' },
    { q: '<code>print(name)</code> 会显示 name 这个词本身。', a: false,
      why: '会显示盒子里装的那段文字。' },
    { q: '<code>c = "red"</code> 之后，可以写 <code>turtle.color(c)</code>。', a: true,
      why: '盒子里的文字正好是颜色名，就能直接用。' },
    { q: '两段文字用 + 接起来，中间会自动加一个空格。', a: false,
      why: '文字拼接不加空格，要空格得自己打在引号里。' }
  ],

  mc: [
    { q: '把文字“小乌龟”装进 name，写哪句？',
      opts: ['<code>name = "小乌龟"</code>', '<code>name = 小乌龟</code>'], a: 0,
      why: '文字要加引号。' },
    { q: '文字装进盒子要不要加引号？',
      opts: ['要加', '不要加'], a: 0,
      why: '不加会被当成盒子名。' },
    { q: '<code>print(first + last)</code> 会显示什么？',
      opts: ['两个盒子名', '两段文字连起来'], a: 1,
      why: '显示的是接起来的文字。' },
    { q: '文字和数字能用 + 接起来吗？',
      opts: ['不能', '能'], a: 0,
      why: '类型不一样，接不起来。' },
    { q: '<code>name = "小明"</code>，<code>print("你好，" + name)</code> 显示什么？',
      opts: ['你好，小明', '你好，name'], a: 0,
      why: 'name 会被换成它装的文字。' },
    { q: '盒子里能装文字吗？',
      opts: ['能', '只能装数字'], a: 0,
      why: '数字、文字都能装。' },
    { q: '文字拼文字用什么符号？',
      opts: ['<code>+</code>', '逗号'], a: 0,
      why: '用加号接起来。' },
    { q: '<code>c = "red"</code> 之后，想画红线写哪句？',
      opts: ['<code>turtle.color("c")</code>', '<code>turtle.color(c)</code>'], a: 1,
      why: '写 c 就是用它里面的 "red"。' },
    { q: '<code>print(name)</code> 显示的是？',
      opts: ['字母 name', '盒子里那段文字'], a: 1,
      why: '写盒子名就是取它里面的东西。' },
    { q: '两段文字用 + 接起来，中间有空格吗？',
      opts: ['有一个空格', '没有'], a: 1,
      why: '要空格得自己写进引号里。' }
  ],

  fill: [
    { ask: '盒子里装文字“小乌龟”',
      code: 'name = "____"\nprint(name)',
      answers: ['小乌龟'], hint: '只要引号里的三个字' },
    { ask: '盒子里装文字“小乌龟”，然后显示',
      code: '____ = "小乌龟"\nprint(name)',
      answers: ['name'], hint: '用程序里已经在用的盒子名' },
    { ask: '盒子里装文字“小乌龟”，然后显示',
      code: 'name = "小乌龟"\nprint(____)',
      answers: ['name'], hint: '显示盒子里的文字，写盒子名' },
    { ask: '用盒子里的颜色画一条红线',
      code: 'import turtle\nc = "red"\nturtle.color(____)\nturtle.fd(80)\nturtle.done()',
      answers: ['c'], hint: '写盒子名，不要写 "red"' },
    { ask: '先显示红，再显示蓝',
      code: 'a = "红"\nb = "蓝"\nprint(a)\nprint(____)',
      answers: ['b'], hint: '第二个盒子叫什么' },
    { ask: '显示“你好，小明”',
      code: 'name = "小明"\nprint("你好，" + ____)',
      answers: ['name'], hint: '用 + 接上哪个盒子' },
    { ask: '把两段文字接成“小明”',
      code: 'first = "小"\nlast = "明"\nprint(first + ____)',
      answers: ['last'], hint: '接上第二个盒子' },
    { ask: '显示“我爱画图”',
      code: 's = "画图"\nprint("我爱" + ____)',
      answers: ['s'], hint: '接上哪个盒子' },
    { ask: '显示“颜色是green”',
      code: 'import turtle\nc = "green"\nturtle.color(c)\nprint("颜色是" + ____)\nturtle.fd(60)\nturtle.done()',
      answers: ['c'], hint: '接上颜色盒子' },
    { ask: '把三个字接成“小乌龟”',
      code: 'a = "小"\nb = "乌"\nc = "龟"\nprint(a + b + ____)',
      answers: ['c'], hint: '第三个盒子' }
  ],

  program: {
    title: '两个文字盒子接起来，再说一遍',
    note: '看重点：print 里 first + last 是文字拼接，中间不加空格。第二句把“你好，”也接到了前面，所以显示“你好，小明”。',
    code: 'import turtle\nfirst = "小"\nlast = "明"\nprint(first + last)\nprint("你好，" + first + last)\nturtle.color("green")\nturtle.fd(100)\nturtle.done()'
  }
};
