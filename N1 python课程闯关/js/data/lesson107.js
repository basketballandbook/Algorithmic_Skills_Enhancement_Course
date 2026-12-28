/* 游戏篇 第 47 课 · 今天吃什么 —— 全局第 107 课 */
window.LESSON_107 = {
  id: 'L107',
  g: 107,
  no: '游戏篇 第 47 课',
  title: '今天吃什么',
  desc: '数字菜单 + elif 多档',
  animal: 'alpaca',

  teach: {
    pages: [
      {
        t: '做个点菜小程序',
        p: [
          '你报一个编号，程序告诉你点了什么、多少钱。',
          '菜单上有三样：<b>1 号面条 12 元、2 号米饭 10 元、3 号饺子 15 元</b>。',
          '这就是「编号 → 内容」的又一次应用，只是这次内容有两种（菜名 + 价钱）。'
        ],
        demo: `<svg viewBox="0 0 320 118">
      <rect x="26" y="10" width="270" height="98" rx="9" fill="#fffdf5" stroke="#e8d9a8" stroke-width="2"/>
      <text x="40" y="32" font-size="11" font-weight="900" fill="#b37f00">今日菜单</text>
      <text x="40" y="54" font-size="10.5" fill="#5b4a1a">1 号　面条　12 元</text>
      <text x="40" y="74" font-size="10.5" fill="#5b4a1a">2 号　米饭　10 元</text>
      <text x="40" y="94" font-size="10.5" fill="#5b4a1a">3 号　饺子　15 元</text>
    </svg>`,
        note: '报编号，出菜名和价钱'
      },
      {
        t: '第一步：先 print 菜单',
        p: [
          '<code>print("菜单：1 面条 12 元 / 2 米饭 10 元 / 3 饺子 15 元")</code>',
          '为什么要先打菜单？<b>不然玩家不知道几号是什么。</b>',
          '这就是「界面先行」—— <b>先让用户看到选项，再让他选。</b>',
          '游戏里的「菜单、提示、说明」都是这个道理。'
        ],
        tip: '先告诉玩家有什么可选，再问他选什么。'
      },
      {
        t: '第二步：收编号，要套 int',
        p: [
          '<b><code>n = int(input("选几号？"))</code></b>',
          '<b>这里必须套 int</b> —— 因为后面要拿它和 1、2、3 比。',
          '和第 102 课（猜水果）正好相反：<b>水果名是文字，不套；菜号是数字，要套。</b>',
          '<b>标准没变：后面要拿它算数/比数字，就套 int。</b>'
        ],
        tip: '这一课的 int 和上一课的不套，正好形成对照。'
      },
      {
        t: '第三步：if / elif 一路对应',
        p: [
          '<code>if n == 1:</code> 面条 12 元',
          '<code>elif n == 2:</code> 米饭 10 元',
          '<code>elif n == 3:</code> 饺子 15 元',
          '<b>菜单上有几样，就写几路。</b>',
          '每一路里 print 一句完整的「给你什么，多少钱」。'
        ],
        tip: '路数和选项数要一致（第 52 课那条规矩）。'
      },
      {
        t: '最后那个 else 很重要',
        p: [
          '如果玩家输入 <b>4</b> 或者 <b>99</b>，前三条都不成立 —— 会怎样？',
          '<b>没有 else 的话：什么都不发生，屏幕一片安静。</b>玩家会以为程序坏了。',
          '加了 <code>else: print("菜单上没有这个号")</code>，<b>就能好好告诉他「没有这个」。</b>',
          '<b>凡是让用户输入的地方，都要考虑「乱输怎么办」。</b>'
        ],
        tip: '这一句是「健壮性」，不是可有可无。'
      },
      {
        t: '菜号和水果名的区别',
        p: [
          '对比一下第 102 课和这一课：',
          '<b>猜水果</b>：答案是文字「苹果」→ <code>input()</code> 不套 int，用 <code>==</code> 比文字',
          '<b>点菜</b>：答案是数字 1 → <code>int(input())</code> 套 int，用 <code>==</code> 比数字',
          '看起来差不多，但<b>输入的收法不同</b>。',
          '<b>「要不要套 int」是这两课最重要的区别。</b>'
        ],
        tip: '每次写 input，都问自己一句：这个值后面要算数吗？'
      }
    ]
  },

  walk: {
    lead: '这段程序十一行：先打菜单，收编号，然后按编号报菜名和价钱。',
    steps: [
      {
        t: '先看整段程序',
        code: 'print("菜单：1 面条 12 元 / 2 米饭 10 元 / 3 饺子 15 元")\nn = int(input("选几号？"))\nif n == 1:\n    print("给你面条，12 元")\nelif n == 2:\n    print("给你米饭，10 元")\nelif n == 3:\n    print("给你饺子，15 元")\nelse:\n    print("菜单上没有这个号")',
        note: '<b>打菜单 → 收编号 → 四路对应</b>（三样菜 + 一个兜底）。'
      },
      {
        t: '第 1、2 行：打菜单，收编号',
        code: 'print("菜单：1 面条 12 元 / 2 米饭 10 元 / 3 饺子 15 元")\nn = int(input("选几号？"))',
        note: '先让玩家看到选项，再问他。<b>注意 <code>int</code> 套上了</b> —— 因为要和数字比。'
      },
      {
        t: '第 3~8 行：三个菜',
        code: 'if n == 1:\n    print("给你面条，12 元")\nelif n == 2:\n    print("给你米饭，10 元")',
        note: '<b>1 号面条、2 号米饭、3 号饺子</b>，一路一样，各 print 一句。'
      },
      {
        t: '最后两行：兜底',
        code: 'else:\n    print("菜单上没有这个号")',
        note: '<b>输入 4 或者乱输，都会走到这里</b> —— 不会「什么都没发生」。'
      }
    ]
  },

  tf: [
    { q: '选编号要和数字比，所以套 <code>int</code>。', a: true,
      why: '数字比较。' },
    { q: '菜单上有三样，就要三路判断加一个 else。', a: true,
      why: '1、2、3 加兜底。' },
    { q: '<code>elif</code> 可以连用好几个。', a: true,
      why: '每样菜一条。' },
    { q: '最后的 <code>else</code> 可以不要。', a: false,
      why: '乱输时就没回应了，最好留着。' },
    { q: '选 1 是面条 12 元。', a: true,
      why: '菜单定的。' },
    { q: '选 2 是米饭 10 元。', a: true,
      why: '菜单定的。' },
    { q: '收编号不用套 <code>int</code>。', a: false,
      why: '要和数字比，必须套。' },
    { q: '可以再加一个 4 号炒饭。', a: true,
      why: '再写一条 elif。' },
    { q: '乱输编号程序会崩。', a: false,
      why: '有 else 兜着，会回一句。' },
    { q: '菜单上的价钱必须写到画布上，print 看不到。', a: false,
      why: '用 print 打到控制台就够了。' }
  ],

  mc: [
    { q: '收编号要套 int 吗？',
      opts: ['要', '不要'], a: 0,
      why: '要和数字比。' },
    { q: '选 1 给什么？',
      opts: ['面条', '米饭'], a: 0,
      why: '1 号面条。' },
    { q: '选 2 给什么？',
      opts: ['面条', '米饭'], a: 1,
      why: '2 号米饭。' },
    { q: '菜单三样要几路判断？',
      opts: ['三路 + else', '一路'], a: 0,
      why: '每样一条。' },
    { q: '最后的 else 用来做什么？',
      opts: ['兜住乱输的情况', '报最高的价'], a: 0,
      why: '兜底。' },
    { q: '面条多少钱？',
      opts: ['<code>12</code>', '<code>10</code>'], a: 0,
      why: '12 元。' },
    { q: '米饭多少钱？',
      opts: ['<code>15</code>', '<code>10</code>'], a: 1,
      why: '10 元。' },
    { q: '饺子多少钱？',
      opts: ['<code>15</code>', '<code>12</code>'], a: 0,
      why: '15 元。' },
    { q: '能再加一个 4 号菜吗？',
      opts: ['不能', '能'], a: 1,
      why: '再加一条 elif。' },
    { q: '乱输编号会怎样？',
      opts: ['程序崩了', '走 else 回一句'], a: 1,
      why: '有 else 兜着。' }
  ],

  fill: [
    { ask: '选 1 给面条',
      code: 'n = int(input("选几号？"))\nif n == ____:\n    print("给你面条，12 元")',
      answers: ['1'], hint: '面条是几号' },
    { ask: '选 2 给米饭',
      code: 'n = int(input("选几号？"))\nif n == 1:\n    print("给你面条，12 元")\nelif n == 2:\n    print("给你____，10 元")',
      answers: ['米饭'], hint: '两个汉字' },
    { ask: '要比数字，得套 int',
      code: 'n = ____(input("选几号？"))\nif n == 1:\n    print("给你面条，12 元")',
      answers: ['int'], hint: '变成整数的那个词' },
    { ask: '菜单上有三样（补上判断词）',
      code: 'n = int(input("选几号？"))\nif n == 1:\n    print("面条")\n____ n == 2:\n    print("米饭")',
      answers: ['elif'], hint: '四个字母' },
    { ask: '乱输也说一句',
      code: 'n = int(input("选几号？"))\nif n == 1:\n    print("面条")\n____:\n    print("菜单上没有这个号")',
      answers: ['else'], hint: '剩下的情况' },
    { ask: '选 1 报 12 元',
      code: 'n = 1\nif n == 1:\n    print("给你面条，____ 元")',
      answers: ['12'], hint: '面条多少钱' },
    { ask: '选 2 报 10 元',
      code: 'n = 2\nif n == 2:\n    print("给你米饭，____ 元")',
      answers: ['10'], hint: '米饭多少钱' },
    { ask: '选 3 报 15 元',
      code: 'n = 3\nif n == 1:\n    print("给你面条，12 元")\nelif n == 2:\n    print("给你米饭，10 元")\nelif n == ____:\n    print("给你饺子，15 元")',
      answers: ['3'], hint: '饺子是几号' },
    { ask: '加一个 4 号炒饭',
      code: 'n = int(input("选几号？"))\nif n == 1:\n    print("给你面条，12 元")\nelif n == 2:\n    print("给你米饭，10 元")\nelif n == 3:\n    print("给你饺子，15 元")\nelif n == ____:\n    print("给你炒饭，18 元")',
      answers: ['4'], hint: '新加的是几号' },
    { ask: '屏幕出现 1 面条',
      code: 'print(____, "面条")',
      answers: ['1'], hint: '一个数字' }
  ],

  program: {
    title: '点菜：报个编号，给你菜名和价钱',
    note: '点执行会显示菜单并问你选几号（预填 1）。选 1 面条 12 元、2 米饭 10 元、3 饺子 15 元。\n试试输入 4 —— 会走到 else，告诉你菜单上没有这个号。',
    inputs: ['1'],
    code: 'print("菜单：1 面条 12 元 / 2 米饭 10 元 / 3 饺子 15 元")\nn = int(input("选几号？"))\nif n == 1:\n    print("给你面条，12 元")\nelif n == 2:\n    print("给你米饭，10 元")\nelif n == 3:\n    print("给你饺子，15 元")\nelse:\n    print("菜单上没有这个号")\n'
  }
};
