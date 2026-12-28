/* 游戏篇 第 53 课 · 函数把结果交出来 —— 全局第 113 课 */
window.LESSON_113 = {
  id: 'L113',
  g: 113,
  no: '游戏篇 第 53 课',
  title: '函数把结果交出来',
  desc: 'return 掷骰子',
  animal: 'mintowl',

  teach: {
    pages: [
      {
        t: '把「掷骰子」包成一个函数',
        p: [
          '第 88 课掷骰子，写的是 <code>n = random.randint(1, 6)</code>。',
          '如果整个游戏要掷很多次，每次都写这一长串很烦。',
          '包成函数就好：<b>喊一声 <code>roll()</code> 就掷一次。</b>'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <rect x="24" y="20" width="150" height="40" rx="8" fill="#24302a"/>
      <text x="34" y="45" font-size="10" font-family="Consolas,monospace" fill="#8fd6ff">def roll(): return …</text>
      <path d="M182 40 H222" stroke="#a8b8a6" stroke-width="3" marker-end="url(#a113)"/>
      <defs><marker id="a113" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
        <path d="M0 0 L8 4 L0 8 Z" fill="#a8b8a6"/></marker></defs>
      <rect x="232" y="20" width="70" height="40" rx="8" fill="#eef6e9" stroke="#a9d68f" stroke-width="2.5"/>
      <text x="252" y="45" font-size="13" font-weight="900" fill="#3f8a2f">4</text>
      <text x="24" y="86" font-size="10.5" font-weight="700" fill="#78907c">return 把点数交回来，外面能接住</text>
    </svg>`,
        note: '喊一次掷一次，结果交回来'
      },
      {
        t: '写法：def roll(): return …',
        p: [
          '<b><code>def roll():</code></b> 里面只有一行：',
          '<b><code>return random.randint(1, 6)</code></b>',
          '<b>return 把抽到的点数交回给调用它的地方。</b>',
          '这个函数<b>不画图、不显示</b>，纯粹用来「骰一次」。'
        ],
        tip: '只有两行的函数，完全正常 —— 一个函数只做一件事。'
      },
      {
        t: '用的时候：a = roll()',
        p: [
          '<b><code>a = roll()</code></b> —— 喊它一次，把交回来的数装进 a。',
          '想掷两个骰子？<b>喊两次：</b>',
          '<code>a = roll()</code>　　<code>b = roll()</code>',
          '<b>每次调用都是一次新的抽取</b>，所以 a 和 b 通常不同。'
        ],
        tip: '「掷几个」就是「喊几次」—— 函数让重复变得简单。'
      },
      {
        t: '关键：return 和 print 不一样',
        p: [
          '<b><code>print</code></b> 只是<b>显示给人看</b>，程序拿不到这个数。',
          '<b><code>return</code></b> 是<b>交给程序</b>，能装进盒子、能参与计算。',
          '如果 roll 里写的是 <code>print(random.randint(1,6))</code>，那 <code>a = roll()</code> 得到的会是 <b>None</b>（空）。',
          '<b>要拿去做后续计算的数，用 return；只给人看的，用 print。</b>'
        ],
        tip: '这句话第 57 课讲过，这一课再看一次实际差别。'
      },
      {
        t: '为什么「掷两次」不能写一次',
        p: [
          '如果写 <code>a = roll()</code>，然后 <code>b = a</code> —— 那是<b>同一个数</b>，不是两次抽取。',
          '想得到两个独立的点数，<b>必须喊两次 roll()</b>。',
          '这就是第 88 课讲的「两个骰子是两次独立抽取，不是一次翻倍」。',
          '<b>函数每次调用都是一次全新的执行，所以每次结果可以不同。</b>'
        ],
        tip: '函数 = 一台机器，按一次出一次新结果。'
      },
      {
        t: '这个模式能用到哪',
        p: [
          '凡是「要反复做同一件小事，并且要拿到结果」，都这样包：',
          '<b>掷骰子</b> <code>roll()</code>　　<b>抽牌</b> <code>draw()</code>',
          '<b>算平均分</b> <code>avg(a, b)</code>　　<b>判断输赢</b> <code>who_wins(u, c)</code>',
          '后面第 133 课「连对三次」里，就会用一个函数来判断一局的输赢。',
          '<b>把「一件事」包成函数，是写复杂程序的必经之路。</b>'
        ],
        tip: '「一段逻辑要反复用」→ 包成函数。'
      }
    ]
  },

  walk: {
    lead: '这段程序十二行：掷两次骰子，比大小定输赢。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\ndef roll():\n    return random.randint(1, 6)\na = roll()\nb = roll()\nprint("你掷了", a, "电脑掷了", b)\nif a > b:\n    print("你赢了")\nelif a < b:\n    print("你输了")\nelse:\n    print("平局")',
        note: '<b>定义骰子 → 掷两次 → 比大小</b>。'
      },
      {
        t: '第 2、3 行：造一个骰子',
        code: 'def roll():\n    return random.randint(1, 6)',
        note: '<b>就两行，return 把点数交出来。</b>没有 print —— 它不负责显示。'
      },
      {
        t: '第 4~6 行：掷两次，接住结果',
        code: 'a = roll()\nb = roll()\nprint("你掷了", a, "电脑掷了", b)',
        note: '<b>喊两次，得到两个独立的点数。</b>然后打印出来让你看见 —— <b>显示是在外面做的。</b>'
      },
      {
        t: '最后八行：比大小',
        code: 'if a > b:\n    print("你赢了")\nelif a < b:\n    print("你输了")\nelse:\n    print("平局")',
        note: '<b>三种情况：大、小、相等（平局）。</b>因为 a、b 是真正接到手的数字，所以能比。'
      }
    ]
  },

  tf: [
    { q: '<code>return</code> 把函数算好的结果交回来。', a: true,
      why: '算完交回去。' },
    { q: '<code>a = roll()</code> 把结果装进 a。', a: true,
      why: '接住返回来值。' },
    { q: '掷两次骰子就喊两次 <code>roll()</code>。', a: true,
      why: '每次都是新的随机数。' },
    { q: '返回值只能 print 出来看，不能拿去算。', a: false,
      why: '返回值是真正交回来的数字，可以相加、可以比大小。' },
    { q: '<code>print</code> 和 <code>return</code> 是一回事。', a: false,
      why: '一个显示，一个交回去。' },
    { q: '返回值可以比较大小。', a: true,
      why: 'a > b 就行。' },
    { q: '用了 return 就不用 print 了。', a: false,
      why: '两件事，各管各的。' },
    { q: '函数里没有 return 也能拿到结果。', a: false,
      why: '没有 return 就没有结果。' },
    { q: '<code>roll()</code> 每喊一次都是新点数。', a: true,
      why: '每次都重新抽。' },
    { q: '返回值能直接当数字用在算式里。', a: true,
      why: 'roll() + 1 也行。' }
  ],

  mc: [
    { q: '把结果交回来用哪个词？',
      opts: ['<code>return</code>', '<code>print</code>'], a: 0,
      why: 'return 才是交回去。' },
    { q: '<code>a = roll()</code> 之后 a 里是什么？',
      opts: ['函数本身', '掷出的点数'], a: 1,
      why: '接住返回值。' },
    { q: '掷两次骰子要喊几次？',
      opts: ['两次', '一次'], a: 0,
      why: '一次一个点数。' },
    { q: '返回值能相加吗？',
      opts: ['不能', '能'], a: 1,
      why: '是数字。' },
    { q: '<code>print</code> 和 <code>return</code> 一样吗？',
      opts: ['一样', '不一样'], a: 1,
      why: '作用不同。' },
    { q: '返回值能比较大小吗？',
      opts: ['能', '不能'], a: 0,
      why: '能。' },
    { q: '函数里没有 return 会怎样？',
      opts: ['拿不到结果', '报错'], a: 0,
      why: '没有东西交回来。' },
    { q: '<code>roll()</code> 每次的点数一样吗？',
      opts: ['一样', '不一样'], a: 1,
      why: '每次重新抽。' },
    { q: '返回值能直接用在算式里吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '这一课的函数叫什么？',
      opts: ['<code>roll</code>', '<code>dice</code>'], a: 0,
      why: 'roll（掷）。' }
  ],

  fill: [
    { ask: '把 n 交出去',
      code: 'import random\ndef roll():\n    n = random.randint(1, 6)\n    return ____',
      answers: ['n'], hint: '要交回哪个盒子' },
    { ask: '用 return',
      code: 'import random\ndef roll():\n    n = random.randint(1, 6)\n    ____ n',
      answers: ['return'], hint: '六个字母' },
    { ask: '把结果装进 a',
      code: 'import random\ndef roll():\n    return random.randint(1, 6)\na = ____()\nprint(a)',
      answers: ['roll'], hint: '函数叫什么' },
    { ask: '屏幕出现 a 的值',
      code: 'import random\ndef roll():\n    return random.randint(1, 6)\na = roll()\nprint(____)',
      answers: ['a'], hint: '结果在哪个盒子' },
    { ask: '用 randint',
      code: 'import random\ndef roll():\n    return random.____(1, 6)\nprint(roll())',
      answers: ['randint'], hint: '七个字母' },
    { ask: '两个点数相加',
      code: 'import random\ndef roll():\n    return random.randint(1, 6)\na = roll()\nb = roll()\nprint(a ____ b)',
      answers: ['+'], hint: '一个符号：加号' },
    { ask: '扔两次',
      code: 'import random\ndef roll():\n    return random.randint(1, 6)\na = roll()\nb = ____()\nprint(a, b)',
      answers: ['roll'], hint: '再喊一次谁' },
    { ask: '点数加出来',
      code: 'import random\ndef roll():\n    return random.randint(1, 6)\na = roll()\nb = roll()\nprint("加起来", ____)',
      answers: ['a + b'], hint: '两个盒子相加' },
    { ask: '你比电脑大就赢',
      code: 'import random\ndef roll():\n    return random.randint(1, 6)\na = roll()\nb = roll()\nif a ____ b:\n    print("你赢了")',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: '扔十次加起来',
      code: 'import random\ndef roll():\n    return random.randint(1, 6)\ntotal = 0\nfor i in range(____):\n    total = total + roll()\nprint(total)',
      answers: ['10'], hint: '扔几次' }
  ],

  program: {
    title: '掷两次骰子，比大小',
    note: '点执行会喊两次 roll()，各拿一个点数，然后比大小。多跑几次，输赢平局都能遇到。\n注意 roll() 里没有 print —— 它只负责把点数交回来，显示是在外面做的。',
    code: 'import random\ndef roll():\n    return random.randint(1, 6)\na = roll()\nb = roll()\nprint("你掷了", a, "电脑掷了", b)\nif a > b:\n    print("你赢了")\nelif a < b:\n    print("你输了")\nelse:\n    print("平局")\n'
  }
};
