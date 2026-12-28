/* 第 31 课 · 条件成立才画（if） —— 小蜜蜂 */
window.LESSON_31 = {
  id: 'L31',
  no: '第 31 课',
  title: '条件成立才画',
  desc: 'if / 冒号和缩进',
  animal: 'bee',

  teach: {
    pages: [
      {
        t: '条件成立才画',
        p: [
          '上一课学会了比大小。可比出来的 True / False 有什么用？',
          '用处就是：<b>让程序看着条件决定做不做。</b>',
          '这个「看着办」的写法就是 <code>if</code> —— 如果……就……。'
        ],
        demo: `<svg viewBox="0 0 320 120">
      <rect x="16" y="12" width="288" height="96" rx="8" fill="#24302a"/>
      <text x="28" y="36" font-size="11.5" font-family="Consolas,monospace" fill="#8fd6ff">if n &gt; 100:</text>
      <text x="40" y="58" font-size="11.5" font-family="Consolas,monospace" fill="#ffe066">····turtle.fd(n)</text>
      <text x="40" y="80" font-size="11.5" font-family="Consolas,monospace" fill="#ffe066">····turtle.rt(90)</text>
      <text x="28" y="102" font-size="11" font-weight="700" fill="#7fa07f">↑ 缩进四格，这两行才归 if 管</text>
    </svg>`,
        note: '冒号 + 缩进，两个都不能少'
      },
      {
        t: '写法：if 条件: 换行 + 缩进',
        p: [
          '<b>第一行</b>：<code>if 条件:</code> —— 注意<b>末尾有冒号</b>。',
          '<b>第二行起</b>：要做的事，<b>前面空四格（缩进）</b>。',
          '所以是两句合起来才算一个完整的 if —— 光有 if 那行，没有缩进的内容，程序会报错。'
        ],
        tip: '缩进用四个空格，别用 Tab（容易混）。'
      },
      {
        t: '冒号不能漏',
        p: [
          '<code>if n &gt; 100</code> ❌ 少了冒号 → 报 SyntaxError。',
          '<code>if n &gt; 100:</code> ✅',
          '冒号的意思是「下面开始是 if 的内容」，相当于给下面几行盖了个章。'
        ],
        tip: '报语法错误时先看冒号 —— 这是最常见的漏写。'
      },
      {
        t: '缩进不能少，也不能乱',
        p: [
          '缩进不只是为了好看，它是<b>语法</b>。',
          '<b>缩进的行 = 归 if 管</b>　　　<b>没缩进的行 = 不归 if 管</b>',
          '所以 if 下面必须至少有一行缩进，否则程序不知道「条件成立要做什么」。'
        ],
        tip: 'Python 靠缩进分块，这一点和别的语言很不一样。'
      },
      {
        t: '条件不成立会怎样',
        p: [
          '条件为 False 时，<b>缩进的那几行整块跳过</b>，就像它们不存在。',
          '程序不会停，会继续执行「没缩进」的部分。',
          '所以 <code>n = 50</code> 时，<code>if n &gt; 100:</code> 里面的三行全部不执行，但后面的 print 照样跑。'
        ],
        tip: '「什么也没发生」也是一种正常结果，不是出错。'
      },
      {
        t: '怎么确认自己写对了',
        p: [
          '小技巧：<b>把条件故意改成一定成立的</b>（比如 <code>if 1 &gt; 0:</code>），看看内容会不会执行。',
          '会执行 → 说明缩进和冒号都对，问题在条件本身。',
          '不会执行 → 说明 if 的写法有问题。',
          '这个排查方法后面会一直用。'
        ],
        tip: '写 if 的时候，先用一个必然成立的条件测通，再换成真条件。'
      }
    ]
  },

  walk: {
    lead: '这段程序八行：n 超过 100 才画，不到就跳过。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 150\nif n > 100:\n    turtle.fd(n)\n    turtle.rt(90)\n    turtle.fd(60)\nprint("画完了")\nturtle.done()',
        note: '<b>三行缩进的内容归 if 管</b>，最后那句 print 没缩进，所以无论条件成立与否都会执行。'
      },
      {
        t: '第 2、3 行：设一个数，开始判断',
        code: 'n = 150\nif n > 100:',
        note: 'n 是 150，<code>150 &gt; 100</code> 成立（True），所以下面三行会被执行。<b>注意冒号</b>。'
      },
      {
        t: '第 4~6 行：缩进的三行',
        code: '    turtle.fd(n)\n    turtle.rt(90)\n    turtle.fd(60)',
        note: '这三行<b>前面都空四格</b>，所以都归 if 管。条件成立时全执行，不成立时全跳过。'
      },
      {
        t: '最后两行：没缩进的，一定执行',
        code: 'print("画完了")\nturtle.done()',
        note: '这两行<b>没缩进</b>，所以不管条件成立不成立，都会跑到。<b>把 n 改成 50 试试</b>：一条线都不画，但「画完了」照样显示。'
      }
    ]
  },

  tf: [
    { q: '<code>if</code> 这一行的末尾要写冒号。', a: true,
      why: '冒号是“下面还有内容”的提示。' },
    { q: 'if 下面要做的事要缩进。', a: true,
      why: '靠缩进看出哪些行归 if 管。' },
    { q: '冒号可以省略不写。', a: false,
      why: '漏了冒号会报错。' },
    { q: 'if 下面的行不缩进，也算 if 管的内容。', a: false,
      why: '不缩进的行不归 if 管，照常执行。' },
    { q: '条件不成立时，if 下面缩进的那几行就跳过不执行。', a: true,
      why: '这就是 if 的意思。' },
    { q: '只要不缩进，那行就不归 if 管，无条件执行。', a: true,
      why: '缩进决定“归谁管”。' },
    { q: 'if 的条件比出来是 True 才执行下面的内容。', a: true,
      why: '成立才做。' },
    { q: '一个 if 下面只能写一行。', a: false,
      why: '缩进几行都行。' },
    { q: 'if 里面不能画图，只能打印文字。', a: false,
      why: '画图、打印、算数都能写。' },
    { q: '积木式的缩进一般用四个空格。', a: true,
      why: 'Python 的习惯是四格。' }
  ],

  mc: [
    { q: 'if 这一行末尾要写什么？',
      opts: ['冒号 <code>:</code>', '分号 <code>;</code>'], a: 0,
      why: '写冒号。' },
    { q: 'if 下面要做的事要怎么排？',
      opts: ['缩进 4 格', '顶格写'], a: 0,
      why: '缩进才归 if 管。' },
    { q: '条件不成立时会怎样？',
      opts: ['照样执行', '缩进的那几行跳过'], a: 1,
      why: '不成立就跳过。' },
    { q: '没缩进的行会怎样？',
      opts: ['也归 if 管', '无条件执行'], a: 1,
      why: '不缩进就不归 if 管。' },
    { q: '一个 if 下面能写几行？',
      opts: ['只能一行', '想写几行写几行'], a: 1,
      why: '缩进几行都行。' },
    { q: '漏了冒号会怎么样？',
      opts: ['没关系', '报错'], a: 1,
      why: '冒号是必须的。' },
    { q: '条件成立才执行的是哪一部分？',
      opts: ['所有行', '缩进的那几行'], a: 1,
      why: '缩进的归 if 管。' },
    { q: 'if 里面能画图吗？',
      opts: ['不能', '能'], a: 1,
      why: '能，turtle.fd(n) 就是。' },
    { q: '<code>if n &gt; 50</code> 后面不写冒号，下一行正常缩进 —— 会怎样？',
      opts: ['报错', '正常跑'], a: 0,
      why: '少了冒号就报错。' },
    { q: '缩进一般用几个空格？',
      opts: ['4 个', '随便几个都行'], a: 0,
      why: '统一用 4 个。' }
  ],

  fill: [
    { ask: '条件成立时说“够长”（补上那个符号）',
      code: 'n = 100\nif n > 50____\n    print("够长")',
      answers: [':'], hint: '一个符号：冒号' },
    { ask: '100 比 50 大，成立',
      code: 'n = 100\nif n ____ 50:\n    print("够长")',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: '30 不大于 50，屏幕上什么都不显示',
      code: 'n = 30\nif n ____ 50:\n    print("够长")',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: '屏幕出现 够长',
      code: 'n = 100\nif n > 50:\n    print(____)',
      answers: ['"够长"'], hint: '连引号一起写' },
    { ask: '屏幕出现 小于100',
      code: 'n = 60\nif n ____ 100:\n    print("小于100")',
      answers: ['<'], hint: '一个符号：小于号' },
    { ask: '超过 100 步才画',
      code: 'import turtle\nn = 200\nif n > 100:\n    turtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '90 分以上说“优秀”',
      code: 'score = 95\nif score ____ 90:\n    print("优秀")',
      answers: ['>='], hint: '两个符号：大于等于' },
    { ask: '输入半径，是正数才画',
      code: 'import turtle\nr = int(input("半径："))\nif r > 0:\n    turtle.circle(____)\nturtle.done()',
      answers: ['r'], hint: '写盒子名' },
    { ask: '小于 100 才走并转弯',
      code: 'import turtle\nn = 80\nif n < 100:\n    turtle.fd(n)\n    turtle.rt(____)\nturtle.done()',
      answers: ['90'], hint: '题目里写的 90' },
    { ask: '是 red 才设成红色',
      code: 'import turtle\ncolor = "red"\nif color == "red":\n    turtle.color("____")\nturtle.fd(80)\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' }
  ],

  program: {
    title: 'n 超过 100 才画，不到就不画',
    note: '看重点：把 n = 150 改成 50 再执行一次，你会发现只剩最后那句 print，一条线都不画 —— 因为条件不成立，缩进的三行全被跳过了。',
    code: 'import turtle\nn = 150\nif n > 100:\n    turtle.fd(n)\n    turtle.rt(90)\n    turtle.fd(60)\nprint("画完了")\nturtle.done()'
  }
};
