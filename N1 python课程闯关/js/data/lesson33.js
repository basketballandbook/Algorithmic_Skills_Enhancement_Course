/* 第 33 课 · 多选一（if-elif-else） —— 小沙猫 */
window.LESSON_33 = {
  id: 'L33',
  no: '第 33 课',
  title: '多选一',
  desc: 'if-elif-else',
  animal: 'sandcat',

  teach: {
    pages: [
      {
        t: '两条路不够用',
        p: [
          'if-else 只能分两种情况：是 / 不是。',
          '但现实里经常是三种、四种：比如成绩分优秀 / 良好 / 及格 / 不及格。',
          '这时候要在中间加 <code>elif</code> —— 意思是「<b>否则如果</b>」。'
        ],
        demo: `<svg viewBox="0 0 320 126">
      <rect x="16" y="10" width="288" height="106" rx="8" fill="#24302a"/>
      <text x="26" y="32" font-size="10.5" font-family="Consolas,monospace" fill="#8fd6ff">if level == 1:</text>
      <text x="38" y="50" font-size="10.5" font-family="Consolas,monospace" fill="#9ad863">····width(2)</text>
      <text x="26" y="72" font-size="10.5" font-family="Consolas,monospace" fill="#ffe066">elif level == 2:</text>
      <text x="38" y="90" font-size="10.5" font-family="Consolas,monospace" fill="#9ad863">····width(8)</text>
      <text x="26" y="110" font-size="10.5" font-family="Consolas,monospace" fill="#ffb3ae">else:  ····width(16)</text>
    </svg>`,
        note: '三层，从上往下看，中一条就停'
      },
      {
        t: 'elif 后面要写条件',
        p: [
          '<code>elif 条件:</code> —— 和 <code>if</code> 一样，<b>后面要写条件，末尾要有冒号</b>。',
          '而 <code>else:</code> <b>不写条件</b>，只写冒号。',
          '这是 if / elif / else 三者最容易混的地方：<b>只有 else 不带条件。</b>'
        ],
        tip: 'elif = 否则 + 如果，所以还得再问一次「如果」。'
      },
      {
        t: '一次只走一条，中了就跳过',
        p: [
          '这是最关键的一条：<b>从上往下依次判断，中了一条，后面全部跳过。</b>',
          '不是「每条都判断一遍」，也不是「看看哪条最合适」。',
          '所以<b>顺序会决定结果</b> —— 这就是下一项要讲的坑。'
        ],
        tip: '把它想成「排队检查」，第一个通过的就把你带走，后面不再检查。'
      },
      {
        t: '坑：条件要从大往小排',
        p: [
          '假设成绩分档：<code>if score &gt; 60: 及格　elif score &gt; 90: 优秀</code>',
          '95 分会被<b>第一条截住</b>，显示「及格」，永远走不到「优秀」。',
          '正确写法：<b>先判断 &gt; 90（优秀），再判断 &gt; 60（及格）。</b>从严格到宽松。'
        ],
        tip: '排反了不会报错，只是结果全错 —— 这种 bug 最难发现。'
      },
      {
        t: 'elif 能写几个',
        p: [
          '想加几个加几个：',
          '<code>if ...</code> → <code>elif ...</code> → <code>elif ...</code> → <code>elif ...</code> → <code>else</code>',
          '最后那个 else 是「兜底」，也可以不写（那样就允许「一条都不中」）。',
          '但<b>一旦一条都不中，就什么都不做</b> —— 通常是漏了情况。'
        ],
        tip: '写 else 兜底，能帮你发现「有没有漏掉的情况」。'
      },
      {
        t: '缩进层级要一致',
        p: [
          'if、elif、else 三者<b>必须对齐在同一层</b>。',
          '它们各自的内容再统一缩进四格。',
          '缩进错一层，elif 就可能变成「嵌套在 if 里面」，逻辑完全变样。'
        ],
        tip: '写完看一眼：if / elif / else 的左边缘是不是一条直线？'
      }
    ]
  },

  walk: {
    lead: '这段程序十二行：level 是几，就用几号粗的笔。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nlevel = 2\nif level == 1:\n    turtle.width(2)\nelif level == 2:\n    turtle.width(8)\nelse:\n    turtle.width(16)\nturtle.fd(100)\nturtle.rt(90)\nturtle.fd(100)\nturtle.done()',
        note: '前八行是「选粗细」，最后四行才是画图。<b>三个分支只会执行一个。</b>'
      },
      {
        t: '第 2 行：等级是 2',
        code: 'level = 2',
        note: '把等级设成 2。后面三个分支里，只有 <code>level == 2</code> 那一条会中。'
      },
      {
        t: '第 3~8 行：三个分支',
        code: 'elif level == 2:\n    turtle.width(8)',
        note: '<code>level == 1</code> 不成立 → 跳到 <code>elif level == 2</code>，成立 → 执行 <code>width(8)</code>，<b>然后直接跳到 if 整块外面</b>，不再看 else。',
        tip: '把 level 改成 1 或 3 再跑：粗细会变成 2 号或 16 号。'
      },
      {
        t: '最后四行：用选好的粗细画图，收尾',
        code: 'turtle.fd(100)\nturtle.rt(90)\nturtle.fd(100)\nturtle.done()',
        note: '注意这四行<b>没有缩进</b> —— 它们不属于任何分支，所以永远会执行。<b>分支只决定「用多粗的笔」，画图是公共的。</b>'
      }
    ]
  },

  tf: [
    { q: '<code>elif</code> 是“否则如果”的意思，可以写好几个。', a: true,
      why: '想分几档就写几个 elif。' },
    { q: 'if-elif-else 一次只执行一条。', a: true,
      why: '中了一条就停。' },
    { q: 'elif 后面也要写条件。', a: true,
      why: '它和 if 一样需要条件。' },
    { q: '中了一条之后，后面的 elif 还会继续判断。', a: false,
      why: '中了就跳过后面所有分支。' },
    { q: '条件要从大往小排。', a: true,
      why: '否则好成绩会被小条件先截住。' },
    { q: 'if-elif-else 里 else 必须写。', a: false,
      why: '不写也行，都不中时什么都不做。' },
    { q: '<code>elif</code> 要和 <code>if</code> 对齐。', a: true,
      why: '对齐才是一组。' },
    { q: '一个 if 后面可以跟好几个 elif。', a: true,
      why: '档位可以有任意多个。' },
    { q: '如果某个 elif 的条件成立，else 也会执行。', a: false,
      why: '只走一条，走过了就不再走。' },
    { q: 'elif 的条件顺序写反了也不影响结果。', a: false,
      why: '顺序反了会判错。' }
  ],

  mc: [
    { q: '想写“否则如果”，用哪个词？',
      opts: ['<code>elif</code>', '<code>elseif</code>'], a: 0,
      why: 'Python 里写 elif。' },
    { q: 'if-elif-else 一次执行几条？',
      opts: ['一条', '全部'], a: 0,
      why: '只走一条。' },
    { q: '中了一条之后，后面的还会判断吗？',
      opts: ['会', '不会'], a: 1,
      why: '中了就跳过后面。' },
    { q: 'elif 后面要写条件吗？',
      opts: ['不要', '要'], a: 1,
      why: 'elif 需要条件。' },
    { q: '条件按什么顺序排？',
      opts: ['从大往小', '从小到大'], a: 0,
      why: '先判大的。' },
    { q: 'else 必须写吗？',
      opts: ['必须', '不必须'], a: 1,
      why: '可以不写。' },
    { q: 'elif 要和谁对齐？',
      opts: ['随便', 'if'], a: 1,
      why: '和配对的 if 对齐。' },
    { q: '一个 if 后面能跟几个 elif？',
      opts: ['只能一个', '想几个都行'], a: 1,
      why: '想分几档就写几个。' },
    { q: '条件顺序写反了会怎样？',
      opts: ['没影响', '可能判错'], a: 1,
      why: '顺序反了会判错。' },
    { q: '都不中时执行哪部分？',
      opts: ['else', 'if'], a: 0,
      why: 'else 管剩下的。' }
  ],

  fill: [
    { ask: '85 分要出现“及格”',
      code: 'score = 85\nif score >= 90:\n    print("优秀")\n____ score >= 60:\n    print("及格")\nelse:\n    print("不及格")',
      answers: ['elif'], hint: '四个字母，否则如果' },
    { ask: 'n 是 0，出现“零”',
      code: 'n = 0\nif n > 0:\n    print("正数")\nelif n < 0:\n    print("负数")\nelse:\n    print(____)',
      answers: ['"零"'], hint: '连引号一起写' },
    { ask: '不是红也不是蓝就说“其他颜色”',
      code: 'color = input("颜色：")\nif color == "red":\n    print("红")\nelif color == "blue":\n    print("蓝")\nelse:\n    print(____)',
      answers: ['"其他颜色"'], hint: '连引号一起写' },
    { ask: '等级 2 用 5 号粗',
      code: 'import turtle\nw = 2\nif w == 1:\n    turtle.width(1)\nelif w == 2:\n    turtle.width(____)\nelse:\n    turtle.width(10)\nturtle.fd(80)\nturtle.done()',
      answers: ['5'], hint: '题目里写的 5' },
    { ask: '不是周六也不是周日就说“上学”',
      code: 'day = 3\nif day == 6:\n    print("周六")\nelif day == 7:\n    print("周日")\nelse:\n    print(____)',
      answers: ['"上学"'], hint: '连引号一起写' },
    { ask: '100 属于“挺大”',
      code: 'x = 100\nif x > 1000:\n    print("超大")\nelif x > 100:\n    print("很大")\nelif x > 10:\n    print("____")',
      answers: ['挺大'], hint: '题目里说的那两个字' },
    { ask: '4 条边要转 90 度',
      code: 'import turtle\nn = 4\nif n == 3:\n    turtle.rt(120)\nelif n == 4:\n    turtle.rt(____)\nelse:\n    turtle.rt(90)\nturtle.fd(100)\nturtle.done()',
      answers: ['90'], hint: '正方形的角是多少度' },
    { ask: '5 和 5 一样大',
      code: 'a = 5\nb = 5\nif a > b:\n    print("a大")\nelif a < b:\n    print("b大")\nelse:\n    print(____)',
      answers: ['"一样大"'], hint: '连引号一起写' },
    { ask: '75 分是蓝色',
      code: 'score = 75\nif score >= 90:\n    c = "red"\nelif score >= 60:\n    c = "____"\nelse:\n    c = "gray"\nprint(c)',
      answers: ['blue'], hint: '只要引号里的字' },
    { ask: '等级 3 用 10 号粗',
      code: 'import turtle\nw = 3\nif w == 1:\n    turtle.width(2)\nelif w == 2:\n    turtle.width(8)\nelse:\n    turtle.width(____)\nturtle.fd(60)\nturtle.done()',
      answers: ['10'], hint: '题目里写的 10' }
  ],

  program: {
    title: '等级 2 用 8 号粗 —— 三个分支只走一条',
    note: '看重点：level 是 2，所以只走 elif 那一条，画出 8 号的线。把 level 改成 1 或 3 再执行，粗细会换成 2 号或 16 号 —— 每次只走一条。',
    code: 'import turtle\nlevel = 2\nif level == 1:\n    turtle.width(2)\nelif level == 2:\n    turtle.width(8)\nelse:\n    turtle.width(16)\nturtle.fd(100)\nturtle.rt(90)\nturtle.fd(100)\nturtle.done()'
  }
};
