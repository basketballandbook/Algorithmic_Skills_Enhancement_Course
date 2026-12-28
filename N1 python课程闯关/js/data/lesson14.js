/* 第 14 课 · 说好几句 —— 小黄鸡 */
window.LESSON_14 = {
  id: 'L14',
  no: '第 14 课',
  title: '说好几句',
  desc: '一句一个 print',
  animal: 'chick',

  teach: {
    pages: [
      {
        t: '一句不够，想说好几句',
        p: [
          '上一课只说了「一句话」。可游戏里经常要连说好几句：题目、提示、结果。',
          '办法很朴素：<b>一句一个 print。</b>',
          '想说三句，就写三行 print —— 没有「一次说三句」的特殊写法。'
        ],
        demo: `<svg viewBox="0 0 320 118">
      <rect x="16" y="12" width="288" height="94" rx="8" fill="#24302a"/>
      <text x="32" y="38" font-size="12.5" font-family="Consolas,monospace" fill="#9ad863">第一行字</text>
      <text x="32" y="64" font-size="12.5" font-family="Consolas,monospace" fill="#9ad863">第二行字</text>
      <text x="32" y="90" font-size="12.5" font-family="Consolas,monospace" fill="#9ad863">第三行字</text>
    </svg>`,
        note: '三个 print，屏幕上正好三行'
      },
      {
        t: '每个 print 之后自动换行',
        p: [
          '所以三行 print 的结果<b>正好是三行字</b>，上下排列，不会挤成一行。',
          '换行是 print 自动做的，你不用自己加任何符号。',
          '这也是为什么 print 适合「一行一条信息」。'
        ],
        tip: '一句一行，清爽好读 —— 写代码也建议这样。'
      },
      {
        t: '少写一个，就少一行',
        p: [
          '这是最容易犯的错：<b>以为一个 print 能显示好几行</b>。',
          '实际上 print 的条数 = 屏幕上的行数。<b>想要几行就写几个 print。</b>',
          '写完数一数：屏幕上出现了几行？和你写的 print 条数一样吗？'
        ],
        tip: '这是自查的好习惯：数 print 的条数，对照屏幕的行数。'
      },
      {
        t: '顺序就是上下顺序',
        p: [
          '程序从上往下跑，所以<b>先写的 print 显示在上面，后写的显示在下面</b>。',
          '想让某句话出现在最前面，就把它写在最前面。',
          '顺序错乱的话，屏幕上的字也会跟着错乱 —— 判断题经常拿这个来考。'
        ],
        tip: 'print 的先后 = 屏幕上的上下。'
      },
      {
        t: '和画图混着写，文字和图形互不打扰',
        p: [
          '你可以在每画完一条边之后说一句「第一条画完」「第二条画完」。',
          '文字在<b>控制台</b>，图形在<b>画布</b>，两边各走各的，谁也不会挡住谁。',
          '这就是「边画边解说」的写法。'
        ],
        tip: '文字和图形是两个窗口，位置不用自己算。'
      },
      {
        t: '写多了会怎样',
        p: [
          '写十条 print，屏幕上就是十行字 —— <b>没有上限</b>。',
          '但字太多会刷屏，所以游戏里通常只显示关键信息：题目、得分、结果。',
          '中间过程要不要说，取决于你想让玩家看到什么。'
        ],
        tip: '多写不会错，只会啰嗦。'
      }
    ]
  },

  walk: {
    lead: '这段程序用四句 print，把画三条线的过程一路解说下来。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nprint("我要画三条线")\nturtle.fd(80)\nprint("第一条画完")\nturtle.rt(90)\nturtle.fd(80)\nprint("第二条画完")\nturtle.rt(90)\nturtle.fd(80)\nprint("第三条画完")\nturtle.done()',
        note: '四句 print，屏幕上就是四行字。<b>画一条、报一句</b>，节奏很清楚。'
      },
      {
        t: '第 1、2 行：先说一下打算',
        code: 'import turtle\nprint("我要画三条线")',
        note: '还没开始画就先声明 —— 这是「预告」，屏幕上第一行就是它。'
      },
      {
        t: '第 3~8 行：画两条、报两句',
        code: 'turtle.fd(80)\nprint("第一条画完")\nturtle.rt(90)\nturtle.fd(80)\nprint("第二条画完")',
        note: '<b>每画完一段就 print 一次</b>。注意转 90 度的那句不画线，也不报话 —— 因为「转弯」不是一条线。',
        tip: '数一数：这段里画了两条线，说了两句 print，正好对上。'
      },
      {
        t: '最后三行：第三条，收尾',
        code: 'turtle.fd(80)\nprint("第三条画完")\nturtle.done()',
        note: '画完第三条再报最后一句，然后 <code>done()</code> 停住窗口。屏幕上总共四行字：预告 + 三次报数。'
      }
    ]
  },

  tf: [
    { q: '一句一个 print，想说几句就写几行。', a: true,
      why: '一行 print 说一句。' },
    { q: '写两个 print，两句话会挤在同一行里。', a: false,
      why: '每个 print 之后自动换行，是两行。' },
    { q: '每个 print 说完之后会自动换行。', a: true,
      why: '这正是“一句一行”的原因。' },
    { q: '想在屏幕上显示五行字，就要写五行 print。', a: true,
      why: '一行一句，五句五行。' },
    { q: '本来该写五个 print，只写了四个，那一行字就不见了。', a: true,
      why: '少一个 print，就少一样东西。' },
    { q: 'print 后面不用写括号。', a: false,
      why: '要写括号，话放在括号里。' },
    { q: '只写 <code>print("")</code>，会输出一个空行。', a: true,
      why: '引号里什么都没有，就是空的一行。' },
    { q: '三行 print 写下来，屏幕上显示的顺序是从下往上的。', a: false,
      why: '从上往下，按你写的顺序来。' },
    { q: 'print 里的文字也可以用单引号。', a: true,
      why: '单引号双引号 Python 都认。' },
    { q: 'print 只能显示文字，不能显示数字。', a: false,
      why: '数字也能显示，而且不用加引号。' }
  ],

  mc: [
    { q: '想在屏幕上显示两行字，应该怎么做？',
      opts: ['写两行 print', '写一行 print，两句挤在一起'], a: 0,
      why: '一行 print 一行字。' },
    { q: '每个 print 说完之后会怎么样？',
      opts: ['不换行', '自动换行'], a: 1,
      why: '自动换行，所以是分开的两行。' },
    { q: '想在屏幕上显示四行字，要写几个 print？',
      opts: ['一个', '四个'], a: 1,
      why: '一行一句。' },
    { q: '该写三个 print 只写了两个，会怎么样？',
      opts: ['那一行字就不见了', '程序会报错'], a: 0,
      why: '少一个 print 就少一行，不报错。' },
    { q: '下面哪一句能显示一行字？',
      opts: ['<code>print(第一行)</code>', '<code>print("第一行")</code>'], a: 1,
      why: '文字要加引号。' },
    { q: '写了三行 print，屏幕上显示的顺序是？',
      opts: ['从上到下，按写的顺序', '从下到上'], a: 0,
      why: '从上往下按顺序来。' },
    { q: '只写 <code>print()</code>，括号里什么都不填，会怎样？',
      opts: ['程序报错', '空出一行'], a: 1,
      why: '空 print 就是换一行。' },
    { q: '想在屏幕显示一个“完”字，写哪一句？',
      opts: ['<code>print("完")</code>', '<code>print(完)</code>'], a: 0,
      why: '文字要加引号。' },
    { q: 'print 和画图的代码能写在同一个程序里吗？',
      opts: ['不能', '能'], a: 1,
      why: '一边说一边画，没问题。' },
    { q: 'print 里的文字忘了加引号，会怎样？',
      opts: ['报错，说找不到这个名字', '照常显示'], a: 0,
      why: '不加引号 Python 会当成变量名。' }
  ],

  fill: [
    { ask: '屏幕出现两行：第一行、第二行',
      code: 'print("第一行")\n____("第二行")',
      answers: ['print'], hint: '说话那个词' },
    { ask: '第二行要显示“第二行”',
      code: 'print("第一行")\nprint("____")',
      answers: ['第二行'], hint: '只要引号里的三个字' },
    { ask: '依次显示 一、二、三',
      code: 'print("一")\nprint("二")\nprint(____)',
      answers: ['"三"'], hint: '连引号一起写' },
    { ask: '水果四行：苹果、香蕉、西瓜、葡萄',
      code: 'print("苹果")\nprint("香蕉")\nprint("____")\nprint("葡萄")',
      answers: ['西瓜'], hint: '两个字的水果' },
    { ask: '两行一样的“早上好”',
      code: 'print("早上好")\nprint("____")',
      answers: ['早上好'], hint: '和第一行一样' },
    { ask: '先说两句，再走 100 步',
      code: 'import turtle\nprint("说一句")\nprint("再画一条线")\nturtle.fd(____)\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '每画完一段说一句，第二段说完“第二条画完”',
      code: 'import turtle\nturtle.fd(80)\nprint("第一条画完")\nturtle.rt(90)\nturtle.fd(80)\nprint(____)\nturtle.done()',
      answers: ['"第二条画完"'], hint: '连引号一起写' },
    { ask: '先画圆，说一句，再点一个大小 20 的点',
      code: 'import turtle\nprint("画个圆")\nturtle.circle(40)\nprint("再点个点")\nturtle.dot(____)\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '先说“红”画红线，说“蓝”之后换成蓝色',
      code: 'import turtle\nprint("红")\nturtle.color("red")\nturtle.fd(60)\nprint("蓝")\nturtle.color(____)\nturtle.fd(60)\nturtle.done()',
      answers: ['"blue"'], hint: '连引号一起写，蓝色' },
    { ask: '画完两条边说“画好了”',
      code: 'import turtle\nprint("先画方块")\nturtle.fd(60)\nturtle.rt(90)\nturtle.fd(60)\nprint(____)\nturtle.done()',
      answers: ['"画好了"'], hint: '连引号一起写' }
  ],

  program: {
    title: '边画边说：每画完一条边就报一句',
    note: '看重点：四行 print 就是四行字，每行都会自动换行。你可以数一数，屏幕上的字和 print 的条数是不是一样多。',
    code: 'import turtle\nprint("我要画三条线")\nturtle.fd(80)\nprint("第一条画完")\nturtle.rt(90)\nturtle.fd(80)\nprint("第二条画完")\nturtle.rt(90)\nturtle.fd(80)\nprint("第三条画完")\nturtle.done()'
  }
};
