/* 第 19 课 · 盒子做加法减法 —— 小松鼠 */
window.LESSON_19 = {
  id: 'L19',
  no: '第 19 课',
  title: '盒子做加法减法',
  desc: 'a + b / a - b',
  animal: 'squirrel',

  teach: {
    pages: [
      {
        t: '两个盒子里的数可以算',
        p: [
          '桌上有两个盒子，各装一个数。能不能把它们加起来？当然能。',
          '<code>a + b</code> 是加起来，<code>a - b</code> 是减出来。',
          '<b>你不用自己算</b> —— 把算式写出来，电脑替你算。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <rect x="26" y="18" width="64" height="40" rx="8" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
      <text x="42" y="44" font-size="13" font-weight="900" fill="#3f8a2f">a = 80</text>
      <text x="104" y="44" font-size="16" font-weight="900" fill="#3f8a2f">+</text>
      <rect x="126" y="18" width="64" height="40" rx="8" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2"/>
      <text x="142" y="44" font-size="13" font-weight="900" fill="#2f78a8">b = 30</text>
      <text x="202" y="44" font-size="16" font-weight="900" fill="#3f8a2f">=</text>
      <text x="224" y="44" font-size="15" font-weight="900" fill="#b37f00">110</text>
      <text x="26" y="86" font-size="10.5" font-weight="700" fill="#78907c">你写 a + b，电脑算出 110</text>
    </svg>`,
        note: '两个盒子相加，电脑替你算出 110'
      },
      {
        t: '加减号的写法',
        p: [
          '<code>a + b</code>　加　　<code>a - b</code>　减',
          '还能连着写：<code>a + b + c</code>，从左往右算。',
          '<b>+ 和 - 都是英文半角的</b>，别用中文的＋－。'
        ],
        tip: '算式里要留空格或者不留都行，a+b 也认。'
      },
      {
        t: '结果有两种用法',
        p: [
          '<b>① 直接交给海龟</b>：<code>turtle.fd(a + b)</code> —— 走 a+b 那么多步。',
          '<b>② 装进新盒子</b>：<code>c = a + b</code> —— 把结果存起来，以后还能用。',
          '两种都很常用。<b>算一次用很多次，就存起来；只用一次，直接塞进去更省事。</b>'
        ],
        tip: 'a + b 写在括号里也行：fd((a + b)) 虽然多余但也没错。'
      },
      {
        t: '让电脑算，你别算',
        p: [
          '「长 80、宽 30，两段一共多长」—— 你不用心算 110。',
          '直接写 <code>a + b</code>，电脑会算。',
          '好处：<b>以后把 a 改成 100，答案自动跟着变</b>，你一句话都不用改。'
        ],
        tip: '凡是用到同一个和的算式，都写 a + b，别写死数字。'
      },
      {
        t: '加减法在游戏里的用处',
        p: [
          '<code>score = score + 1</code> —— 加分。',
          '<code>score = score - 1</code> —— 扣分。',
          '<code>left = a - b</code> —— 算出还剩多少。',
          '第 45 课「加分的秘密」就是答对 +2、答错 -1，全靠这两个符号。'
        ],
        tip: '加减号是计分的基础，后面天天用。'
      },
      {
        t: '括号能改顺序',
        p: [
          '<code>a + b - c</code> 从左往右算：(a + b) 再减 c。',
          '想先算后面的，就加括号：<code>a + (b - c)</code>。',
          '括号是英文圆括号，和 Python 其他地方一样用 <code>( )</code>。'
        ],
        tip: '拿不准顺序就加括号，加括号永远不亏。'
      }
    ]
  },

  walk: {
    lead: '这段程序画一个 L 形：长边是 a + b，短边是 a - b。你一个数都没算。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\na = 80\nb = 30\nturtle.fd(a + b)\nturtle.rt(90)\nturtle.fd(a - b)\nprint("长边", a + b, "短边", a - b)\nturtle.done()',
        note: '两个盒子 a=80、b=30。<b>长边写 a+b（110），短边写 a-b（50）</b>，程序里看不到 110 和 50。'
      },
      {
        t: '第 2、3 行：准备两个数',
        code: 'a = 80\nb = 30',
        note: '两个盒子各装一个数。<b>这两个数就是后面所有算式的原料。</b>'
      },
      {
        t: '第 4~6 行：用算式当步数',
        code: 'turtle.fd(a + b)\nturtle.rt(90)\nturtle.fd(a - b)',
        note: '<code>fd(a + b)</code> 先算出 110 再走 110 步；转 90 度后 <code>fd(a - b)</code> 算出 50，走 50 步。<b>算式的值直接就当参数用了。</b>',
        tip: '把 b 改成 10 试试：长边变 90、短边变 70，你一行算式都没改。'
      },
      {
        t: '最后两行：把算式印出来，收尾',
        code: 'print("长边", a + b, "短边", a - b)\nturtle.done()',
        note: 'print 里也能写算式，显示出来的是算好的结果（110 和 50）。<b>你写的算式，电脑读的是结果。</b>最后 done() 收尾。'
      }
    ]
  },

  tf: [
    { q: '<code>a + b</code> 是把两个盒子里的数加起来。', a: true,
      why: '两个变量相加，就是两个数相加。' },
    { q: '<code>a - b</code> 是 a 里的数减掉 b 里的数。', a: true,
      why: '前面减后面。' },
    { q: '文字盒子也能用减号相减。', a: false,
      why: '文字不能相减，只有数字能算。' },
    { q: '<code>a + b + c</code> 可以连着加三个盒子。', a: true,
      why: '一路加下去就行。' },
    { q: '算出来的结果可以直接写在 <code>turtle.fd()</code> 的括号里。', a: true,
      why: 'fd 需要几个数，就先算给你。' },
    { q: '算出来的结果必须先装进一个新盒子，才能给海龟用。', a: false,
      why: '不装盒子也能直接用，turtle.fd(a + b) 就行。' },
    { q: '<code>print(a + b)</code> 显示的是两个数的和。', a: true,
      why: '先算再加，显示结果。' },
    { q: 'a = 10、b = 4 的时候，<code>a - b</code> 结果是 14。', a: false,
      why: '是 6。10 减 4 等于 6。' },
    { q: '减出来的结果是负数，程序也能正常跑。', a: true,
      why: '负数也是数，能算能用。' },
    { q: '加法式子里的加号两边一定要留空格。', a: false,
      why: '留不留空格都行，a+b 和 a + b 一样。' }
  ],

  mc: [
    { q: 'a = 30、b = 40，想显示 70，写哪句？',
      opts: ['<code>print(a + b)</code>', '<code>print(a - b)</code>'], a: 0,
      why: '加起来是 70。' },
    { q: 'a = 100、b = 30，想显示 70，写哪句？',
      opts: ['<code>print(a - b)</code>', '<code>print(a + b)</code>'], a: 0,
      why: '100 减 30 是 70。' },
    { q: '算出来的结果能不能直接给 fd 用？',
      opts: ['不能', '能'], a: 1,
      why: 'turtle.fd(a + b) 就可以。' },
    { q: 'a = 10、b = 4，<code>a - b</code> 是多少？',
      opts: ['14', '6'], a: 1,
      why: '10 减 4 是 6。' },
    { q: '连着加三个盒子怎么写？',
      opts: ['<code>a + b + c</code>', '<code>a + b - c</code>'], a: 0,
      why: '一路加下去。' },
    { q: '文字盒子能相减吗？',
      opts: ['能', '不能'], a: 1,
      why: '只有数字能算。' },
    { q: 'a = 200、b = 80，想走 120 步，写哪句？',
      opts: ['<code>turtle.fd(a - b)</code>', '<code>turtle.fd(a + b)</code>'], a: 0,
      why: '200 减 80 是 120。' },
    { q: '减出来是负数，会怎么样？',
      opts: ['会报错', '也正常，能算'], a: 1,
      why: '负数也是数。' },
    { q: '加法式子里的加号两边一定要留空格吗？',
      opts: ['不用', '一定要'], a: 0,
      why: '留不留都行。' },
    { q: '<code>a + b</code> 里，谁是加数？',
      opts: ['只有 a', '两个盒子都算'], a: 1,
      why: '两个都是加数。' }
  ],

  fill: [
    { ask: '显示 70（a 是 30）',
      code: 'a = 30\nb = 40\nprint(a + ____)',
      answers: ['b'], hint: '还要加上哪个盒子' },
    { ask: '先把结果装进 c，再显示',
      code: 'a = 30\nb = 40\nc = a + b\nprint(____)',
      answers: ['c'], hint: '结果装在哪个盒子里' },
    { ask: '一共走 100 步',
      code: 'import turtle\na = 60\nb = 40\nturtle.fd(____)\nturtle.done()',
      answers: ['a + b'], hint: '把两个盒子加起来，写成 a + b 这样' },
    { ask: '显示 60，三个盒子相加',
      code: 'a = 10\nb = 20\nc = 30\nprint(a + b + ____)',
      answers: ['c'], hint: '第三个盒子' },
    { ask: '显示 70（a 是 100）',
      code: 'a = 100\nb = 30\nprint(a - ____)',
      answers: ['b'], hint: '减掉哪个盒子' },
    { ask: '显示 70（b 是 30）',
      code: 'a = 100\nb = 30\nprint(____ - b)',
      answers: ['a'], hint: '被减数是哪个盒子' },
    { ask: '先算出差多少，再显示',
      code: 'total = 200\ndone = 80\nleft = total - done\nprint(____)',
      answers: ['left'], hint: '结果装在哪个盒子里' },
    { ask: '只走 120 步',
      code: 'import turtle\nn = 200\nm = 80\nturtle.fd(____)\nturtle.done()',
      answers: ['n - m'], hint: '两个盒子相减，写成 n - m 这样' },
    { ask: '显示 300（a 是 500）',
      code: 'a = 500\nb = 200\nprint(a - ____)',
      answers: ['b'], hint: '减掉哪个盒子' },
    { ask: '走 150，退回 50',
      code: 'import turtle\na = 150\nb = 100\nturtle.fd(a)\nturtle.bk(____)\nturtle.done()',
      answers: ['a - b'], hint: '退回多少？用两个盒子算' }
  ],

  program: {
    title: '用 a + b 和 a - b 画一个 L 形',
    note: '看重点：长边写 a + b，短边写 a - b，你根本没算过 110 和 50 —— 都是电脑算的。print 里也是同样的算式，显示出来的正是走过的步数。',
    code: 'import turtle\na = 80\nb = 30\nturtle.fd(a + b)\nturtle.rt(90)\nturtle.fd(a - b)\nprint("长边", a + b, "短边", a - b)\nturtle.done()'
  }
};
