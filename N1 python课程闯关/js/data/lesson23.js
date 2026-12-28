/* 第 23 课 · 让程序问你一句话 —— 小猴子 */
window.LESSON_23 = {
  id: 'L23',
  no: '第 23 课',
  title: '让程序问你一句话',
  desc: 'input / 停下来等你',
  animal: 'monkey',

  teach: {
    pages: [
      {
        t: '能不能让程序问问你？',
        p: [
          '到现在，程序都是自己说、自己画 —— 你只能看着。',
          '能不能让它<b>停下来问你一句</b>，你说什么它就画什么？',
          '能，用 <code>input()</code>。这是让程序「活起来」的第一步。'
        ],
        demo: `<svg viewBox="0 0 320 110">
      <rect x="16" y="14" width="288" height="82" rx="8" fill="#24302a"/>
      <text x="30" y="42" font-size="12.5" font-family="Consolas,monospace" fill="#9ad863">你叫什么名字？</text>
      <rect x="30" y="54" width="120" height="26" rx="5" fill="#3a4a40"/>
      <text x="38" y="73" font-size="12.5" font-family="Consolas,monospace" fill="#ffe066">小明</text>
      <text x="160" y="73" font-size="12" font-family="Consolas,monospace" fill="#8fd6ff">← 你打的字</text>
    </svg>`,
        note: '程序停下来，等你打字，然后才继续'
      },
      {
        t: '写法：盒子 = input("要问的话")',
        p: [
          '<code>name = input("你叫什么名字？")</code>',
          '<b>括号里</b>是要问的话（提示语），会显示在屏幕上。',
          '<b>等号左边</b>是盒子 —— 你打进去的内容会被装进这个盒子。',
          '程序跑到这一句会<b>停住</b>，直到你打完按回车。'
        ],
        tip: 'input 是「等」，不是「猜」——它是真的在等你。'
      },
      {
        t: '提示语是给人看的',
        p: [
          '括号里那句话叫<b>提示语</b>，作用是不让人懵：「它到底要问我什么？」',
          '提示语要加引号（它是文字）。',
          '写得清楚一点：「走多少步？」比「输入：」好得多。'
        ],
        tip: '提示语写得越清楚，用的人越不容易填错。'
      },
      {
        t: '最要紧：input 收到的永远是文字',
        p: [
          '就算你打的是 <code>123</code>，input 收到的也是<b>文字 "123"</b>，不是数字 123。',
          '所以拿它来算数会出问题 —— 下一课专门解决这个。',
          '<b>记住：input 是「文字收集器」，不管你打什么，出来的都是文字。</b>'
        ],
        tip: '这一条是所有输入问题的根源。'
      },
      {
        t: '收到之后就能用了',
        p: [
          '文字可以直接拼接显示：<code>print("你好，" + name)</code>。',
          '也可以直接交给画图命令（当颜色名、当文字）：<code>turtle.color(name)</code>。',
          '但<b>不能直接当步数</b> —— 因为步数要数字。'
        ],
        tip: '文字能拼接、能当颜色名，不能当长度。'
      },
      {
        t: '有了 input，程序才叫「会对话」',
        p: [
          '一个会说、会听的程序，才算真的和人有交流：',
          '<b>print 是对人说，input 是听人说。</b>',
          '后面所有的游戏 —— 猜数字、猜拳、问答、密码锁 —— 都靠这两句一问一答。'
        ],
        tip: 'print 出，input 进 —— 程序的两张嘴和耳朵。'
      }
    ]
  },

  walk: {
    lead: '这段程序五行：先问名字，再用你的名字打招呼、画个圆。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nname = input("你叫什么名字？")\nprint("你好，" + name)\nturtle.circle(50)\nprint(name + "，这是给你的圆")\nturtle.done()',
        note: '第 2 行问名字，第 3、5 行把名字用上了 —— <b>输入的东西真的参与了后面的程序。</b>'
      },
      {
        t: '第 2 行：停下来问你',
        code: 'name = input("你叫什么名字？")',
        note: '程序跑到这里会<b>停住</b>，屏幕上出现「你叫什么名字？」。你打完按回车，打的内容就装进 <code>name</code> 这个盒子。',
        tip: '网页里会弹出一个小输入框，预填了「小明」，你可以改成别的。'
      },
      {
        t: '第 3、4 行：用上名字，画个圆',
        code: 'print("你好，" + name)\nturtle.circle(50)',
        note: '<code>"你好，" + name</code> 是<b>文字拼接</b>，显示「你好，小明」。然后画一个半径 50 的圆。'
      },
      {
        t: '最后两行：再说一句，收尾',
        code: 'print(name + "，这是给你的圆")\nturtle.done()',
        note: '又拼了一句带名字的话。<b>同一个 name，用了两次</b> —— 这就是变量的好处：问一次，用很多次。'
      }
    ]
  },

  tf: [
    { q: '<code>input("...")</code> 会让程序停下来等你打字。', a: true,
      why: '你不按回车，它就不往下走。' },
    { q: 'input 括号里的话会显示在屏幕上，是提示语。', a: true,
      why: '让人知道该输入什么。' },
    { q: 'input 收到的东西一定是数字。', a: false,
      why: '收到的一定是文字，哪怕是 123。' },
    { q: '<code>name = input("名字：")</code> 会把收到的内容装进 name 盒子。', a: true,
      why: '等号左边是盒子。' },
    { q: 'input 必须装进盒子里，不能单独写一行。', a: false,
      why: '可以单独写一行，只是收了不用而已。' },
    { q: 'input 收到的文字可以直接用加号接起来。', a: true,
      why: '文字拼文字，没问题。' },
    { q: 'input 括号里可以不写任何东西。', a: true,
      why: '可以不写提示语，只是不太友好。' },
    { q: 'input 收到的内容可以直接拿去做加法。', a: false,
      why: '它是文字，得先用 int() 转成数字。' },
    { q: '一个程序里可以用好几次 input。', a: true,
      why: '想问几次问几次。' },
    { q: 'input 是画图的指令。', a: false,
      why: 'input 是问话用的，不画图。' }
  ],

  mc: [
    { q: '想让程序停下来问一句话，用哪个？',
      opts: ['<code>input</code>', '<code>print</code>'], a: 0,
      why: 'print 是说出来，input 是问进去。' },
    { q: 'input 括号里写什么？',
      opts: ['要问的话', '什么都不写'], a: 0,
      why: '写提示语，让人知道该输入什么。' },
    { q: 'input 收到的东西是什么类型？',
      opts: ['数字', '文字'], a: 1,
      why: '收到的一律是文字。' },
    { q: '<code>name = input("名字：")</code> 之后，名字装在哪里？',
      opts: ['name 盒子里', 'print 里面'], a: 0,
      why: '等号左边是盒子。' },
    { q: 'input 能不能在一个程序里用两次？',
      opts: ['不能', '能'], a: 1,
      why: '想问几次都行。' },
    { q: '想拿 input 收到的数做加法，要先做什么？',
      opts: ['直接加', '用 int() 转成数字'], a: 1,
      why: '收到的是文字，得先转。' },
    { q: 'input 括号里的提示语要加引号吗？',
      opts: ['不要', '要'], a: 1,
      why: '那是文字，要加引号。' },
    { q: '<code>print("你好，" + name)</code> 里的 name 是什么？',
      opts: ['字母 name', '盒子里的文字'], a: 1,
      why: '写盒子名就是取它里面的东西。' },
    { q: 'input 是画图指令吗？',
      opts: ['是', '不是'], a: 1,
      why: '它只负责问话。' },
    { q: '程序跑到 input 这一句会怎么样？',
      opts: ['停下来等你', '直接跳过'], a: 0,
      why: '它会一直等着。' }
  ],

  fill: [
    { ask: '停下来问“你叫什么名字？”',
      code: 'name = ____("你叫什么名字？")\nprint(name)',
      answers: ['input'], hint: '问话那个词，五个字母' },
    { ask: '输入名字，屏幕出现“你好，小明”',
      code: 'name = input("你叫什么名字？")\nprint("你好，" + ____)',
      answers: ['name'], hint: '接上哪个盒子' },
    { ask: '屏幕出现输入的名字',
      code: '____ = input("名字：")\nprint(name)',
      answers: ['name'], hint: '用 name 这个盒子' },
    { ask: '屏幕出现输入的名字',
      code: 'name = input("名字：")\nprint(____)',
      answers: ['name'], hint: '显示盒子里的文字' },
    { ask: '屏幕出现“你说的是”加那句输入的话',
      code: 's = input("说点什么：")\nprint("你说的是" + ____)',
      answers: ['s'], hint: '接上哪个盒子' },
    { ask: '输入一句话，说两遍',
      code: 'name = input("名字：")\nprint(name)\nprint(____)',
      answers: ['name'], hint: '再说一遍同一个盒子' },
    { ask: '输入 red 就画红线',
      code: 'c = input("颜色：")\nimport turtle\nturtle.color(____)\nturtle.fd(80)\nturtle.done()',
      answers: ['c'], hint: '用盒子里的颜色' },
    { ask: '输入两个词，拼在一起',
      code: 'a = input("第一个词：")\nb = input("第二个词：")\nprint(a + ____)',
      answers: ['b'], hint: '接上第二个盒子' },
    { ask: '先问名字，再打招呼',
      code: 'name = input("名字：")\nprint("你好，" + ____)\nprint("欢迎你")',
      answers: ['name'], hint: '接上哪个盒子' },
    { ask: '问名字，说一句，再画半径 50 的圆',
      code: 'import turtle\nname = input("名字：")\nprint("我是" + name)\nturtle.circle(____)\nturtle.done()',
      answers: ['50'], hint: '题目里写的 50' }
  ],

  program: {
    title: '先问你叫什么，再用你的名字打招呼',
    note: '看重点：点「▶ 执行」会先弹出一个小框问你名字，你填完它才继续画。填什么，后面 print 出来的就是什么 —— 这就是 input 的作用。',
    inputs: ['小明'],
    code: 'import turtle\nname = input("你叫什么名字？")\nprint("你好，" + name)\nturtle.circle(50)\nprint(name + "，这是给你的圆")\nturtle.done()'
  }
};
