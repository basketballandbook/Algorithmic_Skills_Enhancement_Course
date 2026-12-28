/* 第 13 课 · 让海龟说话 —— 小海豹 */
window.LESSON_13 = {
  id: 'L13',
  no: '第 13 课',
  title: '让海龟说话',
  desc: 'print / 文字要加引号',
  animal: 'seal',

  teach: {
    pages: [
      {
        t: '让程序说句话',
        p: [
          '画图之外，程序还能在屏幕上<b>说话</b> —— 显示一行文字。',
          '用 <code>print("要说的话")</code>。',
          '这在游戏里非常有用：题目、得分、提示、恭喜，全都靠它。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <rect x="16" y="16" width="288" height="72" rx="8" fill="#24302a"/>
      <text x="32" y="46" font-size="13" font-family="Consolas,monospace" fill="#e9f4e3">&gt;&gt;&gt; print("我是小海龟")</text>
      <text x="32" y="74" font-size="13" font-family="Consolas,monospace" fill="#9ad863">我是小海龟</text>
    </svg>`,
        note: '写完这一句，屏幕上就出现这行字'
      },
      {
        t: '引号是文字的衣服',
        p: [
          '要说的话<b>必须包在引号里</b>：<code>print("你好")</code>。',
          '双引号 <code>"</code> 和单引号 <code>\'</code> 都行，但要成对 —— <b>前面一个后面一个</b>。',
          '引号的作用是告诉电脑：「这里面的东西是文字，别当成名字去查」。'
        ],
        tip: '中文引号「」是不行的，必须是英文的 " 或 \'。'
      },
      {
        t: '每次 print 自动换行',
        p: [
          '写一句 <code>print</code>，屏幕上就出现一行，<b>然后自动换到下一行</b>。',
          '所以写两句 print，就是上下两行字，不会挤在一起。',
          '你不用自己打「回车」符号 —— print 包办了。'
        ],
        tip: '想让两句话分开，就写两个 print，不用加换行符。'
      },
      {
        t: '忘了引号会怎样',
        p: [
          '<code>print(你好)</code>（没引号）→ 电脑以为「你好」是个变量名，去找它，找不到就报错。',
          '这是初学者最常见的报错之一。',
          '<b>规则：凡是要显示给大家看的字，都要加引号。</b>'
        ],
        tip: '报错里出现 NameError，八成是忘了加引号。'
      },
      {
        t: 'print 和画图可以混着写',
        p: [
          '一个程序里可以既有 <code>print</code> 又有 <code>turtle</code> 命令，<b>它们互不干扰</b>。',
          '文字出现在<b>下面的控制台</b>里，图形出现在<b>上面的画布</b>上。',
          '所以「一边画一边解说」是完全可以的 —— 这就是下一课的内容。'
        ],
        tip: 'print 管文字，turtle 管图形，两个窗口分开显示。'
      },
      {
        t: '为什么游戏离不开 print',
        p: [
          '海龟画布适合画图形，但<b>长句子写在画布上会很难看</b>（要自己算位置）。',
          '所以游戏里的提问、报分、提示，几乎都用 <code>print</code> 打到控制台。',
          '后面的猜数字、猜拳、博饼，全是靠 print 跟玩家说话的。'
        ],
        tip: '画图形用 turtle，说话用 print。'
      }
    ]
  },

  walk: {
    lead: '这段程序七行：说一句话，画一条线，再说一句，画个圆，再说一句。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nprint("我是小海龟")\nturtle.fd(100)\nprint("画完一条线")\nturtle.circle(50)\nprint("又画了一个圆")\nturtle.done()',
        note: '结构是<b>「说一句 → 画一样」交替三遍</b>。注意 print 和 turtle 命令是混着写的。'
      },
      {
        t: '第 1、2 行：先打个招呼',
        code: 'import turtle\nprint("我是小海龟")',
        note: '还没开始画就先说一句。<b>这行字会出现在下面的控制台里</b>，不是画布上。'
      },
      {
        t: '第 3~6 行：边画边解说',
        code: 'turtle.fd(100)\nprint("画完一条线")\nturtle.circle(50)\nprint("又画了一个圆")',
        note: '画完一条线报一句，画完一个圆再报一句。<b>print 是「即时生效」的</b> —— 程序跑到哪一句，就显示哪一句。',
        tip: '把两句 print 挪到程序最前面，你会看到文字先全部出现，然后才画图。'
      },
      {
        t: '第 7 行：收尾',
        code: 'turtle.done()',
        note: '停住窗口。注意 <code>done()</code> 只管画布 —— 控制台里的文字早就显示完了，不受它影响。'
      }
    ]
  },

  tf: [
    { q: '<code>print("你好")</code> 会在屏幕上显示“你好”。', a: true,
      why: 'print 就是“说出来”。' },
    { q: 'print 括号里的文字可以不加引号。', a: false,
      why: '文字必须加引号，不加会被当成名字，直接报错。' },
    { q: '想说两句话，写两行 print 就行。', a: true,
      why: '一行 print 说一句。' },
    { q: '两次 print 之后，两句话会挤在同一行里。', a: false,
      why: '每次 print 之后会自动换行，所以是两行。' },
    { q: '<code>print(123)</code> 也能显示数字，不用加引号。', a: true,
      why: '数字不是文字，不加引号也可以。' },
    { q: '<code>print</code> 只会画图，不会显示文字。', a: false,
      why: 'print 是专门显示文字的。' },
    { q: 'print 和 turtle.fd 可以写在同一个程序里，一起用。', a: true,
      why: '一边画一边说，完全没问题。' },
    { q: '引号只能用双引号，用单引号会报错。', a: false,
      why: '单引号也可以，Python 两种都认。' },
    { q: '<code>print()</code> 括号里什么都不写，会输出一个空行。', a: true,
      why: '空 print 就是换一行。' },
    { q: 'print 显示的文字会出现在画布上，和小海龟画在一起。', a: false,
      why: 'print 显示在下面的文字窗口里，不在画布上。想写在画布上要用 write。' }
  ],

  mc: [
    { q: '想让屏幕显示“你好”，用哪一句？',
      opts: ['<code>print("你好")</code>', '<code>print(你好)</code>'], a: 0,
      why: '文字要加引号。' },
    { q: 'print 括号里的文字要不要加引号？',
      opts: ['不用加', '一定要加'], a: 1,
      why: '引号是文字的衣服。' },
    { q: '想说三句话，要写几行 print？',
      opts: ['一行就够了', '三行'], a: 1,
      why: '一行一句。' },
    { q: '每次 print 之后会发生什么？',
      opts: ['自动换行', '什么都不发生'], a: 0,
      why: '所以两句话会分成两行。' },
    { q: '下面哪一句是对的？',
      opts: ['<code>print("画完了")</code>', '<code>print 画完了</code>'], a: 0,
      why: '要有括号和引号。' },
    { q: '<code>print</code> 和 <code>turtle.write</code> 有什么区别？',
      opts: ['print 显示在文字窗口，write 写在画布上', '没有区别'], a: 0,
      why: '一个在下面，一个在画布上。' },
    { q: '<code>print(123)</code> 需要加引号吗？',
      opts: ['要加', '不用加'], a: 1,
      why: '数字不是文字。' },
    { q: '只写 <code>print()</code>，什么内容都不填，会怎样？',
      opts: ['输出一个空行', '程序报错'], a: 0,
      why: '空 print 就是换个行。' },
    { q: 'print 能不能和画图的代码写在同一个程序里？',
      opts: ['不能', '能'], a: 1,
      why: '一边画一边说，完全没问题。' },
    { q: '文字没加引号，程序会怎样？',
      opts: ['照常显示', '报错，说找不到这个名字'], a: 1,
      why: '不加引号，Python 会以为那是个变量名。' }
  ],

  fill: [
    { ask: '屏幕出现“你好”',
      code: '____("你好")',
      answers: ['print'], hint: '说话那个词，五个字母' },
    { ask: '屏幕出现“我是小乌龟”',
      code: 'print("____")',
      answers: ['我是小乌龟'], hint: '只要引号里的五个字' },
    { ask: '屏幕出现“今天天气真好”',
      code: 'print(____)',
      answers: ['"今天天气真好"'], hint: '连引号一起写' },
    { ask: '屏幕出现“我爱画图”',
      code: 'print("我爱____")',
      answers: ['画图'], hint: '两个汉字' },
    { ask: '屏幕上出现两行一样的“加油”',
      code: 'print("加油")\nprint("____")',
      answers: ['加油'], hint: '和第一行一样' },
    { ask: '先说“开始画”，再走 100 步',
      code: 'import turtle\nprint("开始画")\nturtle.fd(____)\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '画完说“画完了”',
      code: 'import turtle\nturtle.fd(100)\n____("画完了")\nturtle.done()',
      answers: ['print'], hint: '说话那个词' },
    { ask: '先说“我要画圆”，再画半径 50 的圆',
      code: 'import turtle\nprint("我要画圆")\nturtle.circle(____)\nturtle.done()',
      answers: ['50'], hint: '题目里写的 50' },
    { ask: '画完一条线，说一句“画好啦”',
      code: 'import turtle\nprint("先画一条线")\nturtle.fd(80)\nprint(____)\nturtle.done()',
      answers: ['"画好啦"'], hint: '连引号一起写' },
    { ask: '先说“画个点”，再点一个大小 20 的点',
      code: 'import turtle\nprint("画个点")\nturtle.dot(____)\nprint("点好了")\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' }
  ],

  program: {
    title: '一边画，一边说话',
    note: '看重点：print 和 turtle 的命令可以混着写。上面的文字窗口会一行一行出现，画布上的图也在一笔一笔画。',
    code: 'import turtle\nprint("我是小海龟")\nturtle.fd(100)\nprint("画完一条线")\nturtle.circle(50)\nprint("又画了一个圆")\nturtle.done()'
  }
};
