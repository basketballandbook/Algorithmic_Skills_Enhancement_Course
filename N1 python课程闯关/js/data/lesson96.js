/* 游戏篇 第 36 课 · 猜数字（一直猜） —— 全局第 96 课 */
window.LESSON_96 = {
  id: 'L96',
  g: 96,
  no: '游戏篇 第 36 课',
  title: '猜数字（一直猜）',
  desc: 'while 循环 + 反复输入',
  animal: 'sandowl',

  teach: {
    pages: [
      {
        t: '一次机会太难了',
        p: [
          '1 到 20 里蒙一个数，能中的概率只有 <b>5%</b> —— 基本靠运气。',
          '所以改成「<b>猜不对就一直猜</b>」，猜中为止。',
          '这就需要<b>循环</b>：只要还没猜对，就继续问。'
        ],
        demo: `<svg viewBox="0 0 320 116">
      <rect x="24" y="12" width="272" height="94" rx="8" fill="#24302a"/>
      <text x="32" y="34" font-size="11" font-family="Consolas,monospace" fill="#8fd6ff">g = 0　ci = 0</text>
      <text x="32" y="56" font-size="11" font-family="Consolas,monospace" fill="#b9e6a0">while g != n:</text>
      <text x="44" y="76" font-size="10.5" font-family="Consolas,monospace" fill="#ffe066">····再问一次　判断大小</text>
      <text x="32" y="98" font-size="10.5" font-family="Consolas,monospace" fill="#8fd6ff">print("猜对啦！…")　← 循环外面</text>
    </svg>`,
        note: '不相等就一直问，猜对才出来'
      },
      {
        t: '写法：while g != n:',
        p: [
          '<b><code>while g != n:</code></b> —— <code>!=</code> 是「不等于」（第 30 课学过）。',
          '读作「<b>只要 g 还不等于答案，就继续</b>」。',
          '一旦 g 等于 n，条件变假，循环停下。',
          '<b>这就是「猜不对就一直猜」的写法。</b>'
        ],
        tip: '!= 是不等于，别和一个等号搞混。'
      },
      {
        t: 'g 一开始要设成 0',
        p: [
          '循环之前必须给 g 一个值：<b><code>g = 0</code></b>。',
          '为什么是 0？因为<b>答案不会是 0</b>（范围 1~20），所以 <code>0 != n</code> 一定成立 → <b>保证能进循环</b>。',
          '如果 g 一开始就是答案，那循环一次都不进，直接结束了。',
          '<b>「先给一个一定不成立的值」，是 while 循环的常用技巧。</b>'
        ],
        tip: 'g = 0 是「还没猜过」的意思。'
      },
      {
        t: '循环里：重新问 + 判断大小',
        p: [
          '<code>g = int(input(...))</code> —— <b>每轮重新问一次</b>',
          '<code>ci = ci + 1</code> —— 猜的次数加一',
          '<code>if g &gt; n: 猜大了 / elif g &lt; n: 猜小了</code> —— 给提示',
          '<b>注意：这里不能告诉答案</b>，不然循环就没意义了。',
          '这一课的提示只有「大了 / 小了」，<b>答案要玩家自己猜出来</b>。'
        ],
        tip: '提示大小是「帮助」，告诉答案是「毁掉游戏」。'
      },
      {
        t: '最关键：「猜对啦」写在循环外面',
        p: [
          '如果 <code>print("猜对啦")</code> 写在循环<b>里面</b>：',
          '每猜一次都会打印一次 —— <b>包括猜错的那几次</b>，屏幕上会一串「猜对啦」。',
          '写在循环<b>外面</b>：只有循环结束（也就是猜对）之后才打印，<b>只出现一次</b>。',
          '<b>位置差一层缩进，效果完全不同。</b>'
        ],
        tip: '循环里 = 每次都执行；循环外 = 只在结束时执行。'
      },
      {
        t: '用 ci 记猜了几次',
        p: [
          '<code>ci = 0</code> 起头，每轮加一。',
          '循环结束后 <code>ci</code> 就是总次数 —— <b>这又是一个计数器</b>。',
          '第 133 课「限五次」就是用这个 ci 做上限的。',
          '<b>「计数器 + 循环」是游戏里最常见的组合。</b>'
        ],
        tip: '计分、计次、计连对 —— 都是计数器 + 循环。'
      }
    ]
  },

  walk: {
    lead: '这段程序十六行：猜不对就一直问，猜中之后告诉你猜了几次。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nn = random.randint(1, 5)\ng = 0\nci = 0\nwhile g != n:\n    g = int(input("猜一个 1 到 5 的数："))\n    ci = ci + 1\n    if g > n:\n        print("猜大了")\n    elif g < n:\n        print("猜小了")\nprint("猜对啦！你猜了", ci, "次")\nturtle.color("green")\nturtle.write("猜了 " + str(ci) + " 次")\nturtle.done()',
        note: '<b>三个盒子 → while 循环 → 循环外的收尾</b>。'
      },
      {
        t: '第 3~5 行：三个盒子的开局',
        code: 'n = random.randint(1, 5)\ng = 0\nci = 0',
        note: '<b>n 是答案</b>（1~5），<b>g = 0 保证能进循环</b>（答案不会是 0），<b>ci 是计数器</b>。'
      },
      {
        t: '第 6~8 行：循环的头',
        code: 'while g != n:\n    g = int(input("猜一个 1 到 5 的数："))\n    ci = ci + 1',
        note: '<b>不相等就继续</b>。每轮重新问一次、次数加一。'
      },
      {
        t: '这一段：给大小提示 ／ 循环外的收尾',
        code: '    if g > n:\n        print("猜大了")\n    elif g < n:\n        print("猜小了")\nprint("猜对啦！你猜了", ci, "次")\nturtle.color("green")\nturtle.write("猜了 " + str(ci) + " 次")',
        note: '<b>只提示大小，不说答案</b> —— 说了游戏就没意思了。<br><br><b>这三行没缩进</b>，所以只在循环结束后执行一次。最后 <code>write</code> 把次数写在画布上 —— 用了 <code>str(ci)</code> 把数字变文字。'
      }
    ]
  },

  tf: [
    { q: '“一直猜”用 <code>while g != n:</code>。', a: true,
      why: '不相等就一直转。' },
    { q: '<code>g</code> 一开始要设成 0，保证能进循环。', a: true,
      why: '答案不会是 0。' },
    { q: '循环里要重新用 <code>input()</code> 收猜测。', a: true,
      why: '每轮都要问一次。' },
    { q: '猜对之后循环不会停，要手动 break。', a: false,
      why: 'g == n 时条件不成立，循环自己就停了。' },
    { q: '用 <code>ci</code> 记猜了几次。', a: true,
      why: '计数器。' },
    { q: '“猜对啦”会打印很多次。', a: false,
      why: '写在循环外只打印一次。' },
    { q: '<code>g != n</code> 的意思是“还不等于答案”。', a: true,
      why: '!= 是不等于。' },
    { q: '“猜对啦”写在循环里面，也只输出一次。', a: false,
      why: '写在里面会重复输出。' },
    { q: '一直猜不用计数器。', a: false,
      why: '要有计数器才知道猜了几次。' },
    { q: '每猜一次就 <code>ci = ci + 1</code>。', a: true,
      why: '记次数。' }
  ],

  mc: [
    { q: '“一直猜”用什么循环？',
      opts: ['<code>while</code>', '<code>for</code>'], a: 0,
      why: '看条件，用 while。' },
    { q: '循环条件写什么？',
      opts: ['<code>g != n</code>', '<code>g == n</code>'], a: 0,
      why: '不相等就继续。' },
    { q: '<code>g</code> 一开始设成几？',
      opts: ['<code>n</code>', '<code>0</code>'], a: 1,
      why: '设 0 才进得去。' },
    { q: '循环里要做什么？',
      opts: ['再问一次 + 判断大小', '什么都不做'], a: 0,
      why: '每轮都要问和判断。' },
    { q: '<code>print("猜对啦")</code> 写在循环里会怎么样？',
      opts: ['只一次', '重复很多次'], a: 1,
      why: '每轮都打印。' },
    { q: '计数器一开始设成几？',
      opts: ['<code>0</code>', '<code>1</code>'], a: 0,
      why: '从零开始数。' },
    { q: '每猜一次计数器怎样？',
      opts: ['加一', '不变'], a: 0,
      why: 'ci = ci + 1。' },
    { q: '猜对之后循环会停吗？',
      opts: ['不会', '会'], a: 1,
      why: '条件不成立了就停。' },
    { q: '“猜对啦”写在循环外，输出几次？',
      opts: ['很多次', '一次'], a: 1,
      why: '只执行一次。' },
    { q: '一直猜需要计数器吗？',
      opts: ['不要', '要'], a: 1,
      why: '要，不然不知道猜了几次。' }
  ],

  fill: [
    { ask: '猜不对就一直猜',
      code: 'import random\nn = random.randint(1, 5)\ng = 0\nwhile g ____ n:\n    g = int(input("猜一个："))',
      answers: ['!='], hint: '两个符号：不等于' },
    { ask: 'g 一开始是 0',
      code: 'import random\nn = random.randint(1, 5)\ng = ____\nwhile g != n:\n    g = int(input("猜一个："))',
      answers: ['0'], hint: '设几才进得去循环' },
    { ask: '收一个整数',
      code: 'import random\nn = random.randint(1, 5)\ng = 0\nwhile g != n:\n    g = ____(input("猜一个："))',
      answers: ['int'], hint: '变成整数的那个词' },
    { ask: '一开始是 0（计数器）',
      code: 'import random\nn = random.randint(1, 5)\ng = 0\nci = ____\nwhile g != n:\n    g = int(input("猜一个："))\n    ci = ci + 1',
      answers: ['0'], hint: '从几开始数' },
    { ask: '猜一次加一次',
      code: 'import random\nn = random.randint(1, 5)\ng = 0\nci = 0\nwhile g != n:\n    g = int(input("猜一个："))\n    ci = ci + ____',
      answers: ['1'], hint: '加多少' },
    { ask: '猜的比答案大',
      code: 'import random\nn = random.randint(1, 5)\ng = 0\nwhile g != n:\n    g = int(input("猜一个："))\n    if g ____ n:\n        print("猜大了")',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: '猜的比答案小',
      code: 'import random\nn = random.randint(1, 5)\ng = 0\nwhile g != n:\n    g = int(input("猜一个："))\n    if g > n:\n        print("猜大了")\n    elif g ____ n:\n        print("猜小了")',
      answers: ['<'], hint: '一个符号：小于号' },
    { ask: '不是大就是小（补上判断词）',
      code: 'import random\nn = random.randint(1, 5)\ng = 0\nwhile g != n:\n    g = int(input("猜一个："))\n    if g > n:\n        print("猜大了")\n    ____:\n        print("猜小了")',
      answers: ['else'], hint: '剩下的情况' },
    { ask: '屏幕上只出现一次猜对啦',
      code: 'import random\nn = random.randint(1, 5)\ng = 0\nci = 0\nwhile g != n:\n    g = int(input("猜一个："))\n    ci = ci + 1\nprint("____")',
      answers: ['猜对啦！'], hint: '四个汉字加感叹号' },
    { ask: '屏幕出现 你猜了 几 次',
      code: 'import random\nn = random.randint(1, 5)\ng = 0\nci = 0\nwhile g != n:\n    g = int(input("猜一个："))\n    ci = ci + 1\nprint("你猜了", ____, "次")',
      answers: ['ci'], hint: '计数器叫什么' }
  ],

  program: {
    title: '猜不对就一直问，最后告诉你猜了几次',
    note: '点执行会一个接一个问题问你（答案在 1 到 5 之间）。一直猜到中为止，最后告诉你总共猜了几次。\n网页里是一问一答，和真正的 Python 里一模一样。',
    inputs: ['3', '1', '5', '2', '4'],
    code: 'import random\nimport turtle\nn = random.randint(1, 5)\ng = 0\nci = 0\nwhile g != n:\n    g = int(input("猜一个 1 到 5 的数："))\n    ci = ci + 1\n    if g > n:\n        print("猜大了")\n    elif g < n:\n        print("猜小了")\nprint("猜对啦！你猜了", ci, "次")\nturtle.color("green")\nturtle.write("猜了 " + str(ci) + " 次")\nturtle.done()'
  }
};
