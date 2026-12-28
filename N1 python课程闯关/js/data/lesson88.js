/* 游戏篇 第 28 课 · 掷骰子 —— 全局第 88 课 */
window.LESSON_88 = {
  id: 'L88',
  g: 88,
  no: '游戏篇 第 28 课',
  title: '掷骰子',
  desc: 'randint(1, 6) + if',
  animal: 'alpaca',

  teach: {
    pages: [
      {
        t: '骰子有六个面',
        p: [
          '最早的随机游戏就是掷骰子。',
          '骰子有六个面，点数 <b>1 到 6</b>，所以抽 1 到 6 就对了：',
          '<b><code>n = random.randint(1, 6)</code></b>'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <g fill="#fff" stroke="#5fb84a" stroke-width="3">
        <rect x="30" y="26" width="44" height="44" rx="8"/>
        <rect x="92" y="26" width="44" height="44" rx="8"/>
        <rect x="154" y="26" width="44" height="44" rx="8"/>
      </g>
      <g fill="#2f5d24"><circle cx="52" cy="48" r="5"/></g>
      <g fill="#2f5d24"><circle cx="106" cy="40" r="5"/><circle cx="122" cy="56" r="5"/></g>
      <g fill="#2f5d24"><circle cx="168" cy="40" r="5"/><circle cx="184" cy="56" r="5"/><circle cx="168" cy="56" r="5"/></g>
      <text x="30" y="94" font-size="10.5" font-weight="700" fill="#78907c">1、2、3 …… 六种可能，一样大机会</text>
    </svg>`,
        note: '掷出来是几，就是几'
      },
      {
        t: '掷完可以判断一下',
        p: [
          '掷出点数之后，可以给一句评价 —— 用第 33 课学的 if / elif / else：',
          '<b><code>if n == 6:</code></b> 说「好运气！」',
          '<b><code>elif n == 1:</code></b> 说「有点背…」',
          '<b><code>else:</code></b> 说「一般般」',
          '这就是「<b>随机 + 判断</b>」—— 随机负责出数，判断负责反应。'
        ],
        tip: '随机决定「发生什么」，判断决定「怎么回应」。'
      },
      {
        t: '想掷两个骰子',
        p: [
          '抽两次，各装一个盒子，再相加：',
          '<code>a = random.randint(1, 6)</code>　<code>b = random.randint(1, 6)</code>',
          '<b><code>a + b</code> 就是两个骰子的点数和。</b>',
          '注意要<b>抽两次</b> —— 只抽一次再加自己（<code>a + a</code>）是两倍，不是两个骰子。'
        ],
        tip: '两个骰子 = 两次独立的抽取，不是一次翻倍。'
      },
      {
        t: '坑：两个骰子最小是 2',
        p: [
          '一个骰子：<b>1 ~ 6</b>',
          '两个骰子：<b>2 ~ 12</b>（因为最小是 1+1=2，最大是 6+6=12）',
          '<b>不是 1~12</b> —— 你不可能掷出 1 来。',
          '这个「最小值是 2」很容易记错，判断题常考。'
        ],
        tip: 'n 个骰子的范围是 n ~ 6n。'
      },
      {
        t: '为什么骰子是随机的经典例子',
        p: [
          '因为现实里的骰子就是随机的 —— <b>程序只是模仿它。</b>',
          '这类「模仿现实」的随机用得特别多：',
          '<b>掷骰子、抽卡片、猜硬币、抽奖、发牌</b>',
          '它们的共同点：<b>结果有限几种，每种都可能。</b>'
        ],
        tip: '凡是「有限几种结果、公平随机」，都用 randint。'
      },
      {
        t: '掷骰子 + 画点 = 一个小游戏',
        p: [
          '这一课的程序把点数<b>画成圆点</b>：掷出几就画几个点。',
          '这样你一眼就能「看见」结果，比看数字直观得多。',
          '<b>把随机结果变成看得见的东西</b> —— 这是画图篇和游戏篇的结合点。',
          '后面博饼（第 135 课）就是掷六个骰子，然后按点数组合分等级。'
        ],
        tip: '随机出数 → 用画面表达 = 可视化的随机。'
      }
    ]
  },

  walk: {
    lead: '这段程序十六行：掷一个骰子，说一句评价，再按点数画圆点。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nn = random.randint(1, 6)\nprint("掷出了", n)\nif n == 6:\n    print("好运气！")\nelif n == 1:\n    print("有点背…")\nelse:\n    print("一般般")\nfor i in range(n):\n    turtle.dot(20)\n    turtle.pu()\n    turtle.fd(40)\n    turtle.pd()\nturtle.done()',
        note: '三段：<b>掷骰子 → 评价 → 画点</b>。'
      },
      {
        t: '第 3、4 行：掷一次',
        code: 'n = random.randint(1, 6)\nprint("掷出了", n)',
        note: '抽 1~6（两头都包含），装进 n，印出来。<b>这样你能核对后面的评价对不对。</b>'
      },
      {
        t: '第 5~10 行：给一句评价',
        code: 'if n == 6:\n    print("好运气！")\nelif n == 1:\n    print("有点背…")\nelse:\n    print("一般般")',
        note: '<b>三种情况只走一条</b>：掷到 6 说好运气，1 说有点背，其他（2~5）说一般般。'
      },
      {
        t: '最后六行：按点数画点',
        code: 'for i in range(n):\n    turtle.dot(20)\n    turtle.pu()\n    turtle.fd(40)\n    turtle.pd()',
        note: '<b><code>range(n)</code> 用掷出的点数当循环次数</b> —— 掷出 4 就画四个点。<b>把随机结果画出来，一眼就看懂。</b>'
      }
    ]
  },

  tf: [
    { q: '掷骰子就是 <code>randint(1, 6)</code>。', a: true,
      why: '骰子六个面。' },
    { q: '掷出来的点数可以用 if 判断大小。', a: true,
      why: '像 if n == 6。' },
    { q: '掷两个骰子就是把两个 randint 加起来。', a: true,
      why: '抽两次再相加。' },
    { q: '<code>randint(1, 6)</code> 能掷出 7。', a: false,
      why: '最大是 6。' },
    { q: '掷到 6 说“好运气”，写 <code>if n == 6</code>。', a: true,
      why: '判断等于 6。' },
    { q: '掷骰子每次结果都一定一样。', a: false,
      why: '每次都可能不同。' },
    { q: '两个骰子点数之和在 2 到 12 之间。', a: true,
      why: '1+1=2，6+6=12。' },
    { q: '第一次掷出 6 之后，后面每次都是 6。', a: false,
      why: '每次都重新抽，互不影响。' },
    { q: '<code>elif</code> 用在不满足上一个条件时再判断。', a: true,
      why: '否则如果。' },
    { q: '掷骰子不能用循环。', a: false,
      why: '能，循环里抽就是连掷几次。' }
  ],

  mc: [
    { q: '掷骰子写哪个？',
      opts: ['<code>randint(1, 6)</code>', '<code>randint(1, 10)</code>'], a: 0,
      why: '骰子六个面。' },
    { q: '<code>randint(1, 6)</code> 能掷出 7 吗？',
      opts: ['能', '不能'], a: 1,
      why: '最大 6。' },
    { q: '掷两个骰子要抽几次？',
      opts: ['一次', '两次'], a: 1,
      why: '一个骰子抽一次。' },
    { q: '两个骰子点数之和最小是？',
      opts: ['<code>2</code>', '<code>1</code>'], a: 0,
      why: '1 + 1 = 2。' },
    { q: '掷到 6 说好运气，用哪个判断？',
      opts: ['<code>if n == 1</code>', '<code>if n == 6</code>'], a: 1,
      why: '判断等于 6。' },
    { q: '每次结果都一样吗？',
      opts: ['一样', '通常不一样'], a: 1,
      why: '随机的。' },
    { q: '掷骰子能用循环吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '<code>elif</code> 是什么意思？',
      opts: ['否则如果', '否则'], a: 0,
      why: '否则如果。' },
    { q: '想一次掷三个骰子，抽几次？',
      opts: ['三次', '一次'], a: 0,
      why: '一个一次。' },
    { q: '骰子的点数是整数还是小数？',
      opts: ['小数', '整数'], a: 1,
      why: 'randint 只给整数。' }
  ],

  fill: [
    { ask: '抽 1 到 6',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['6'], hint: '骰子最大是几' },
    { ask: '屏幕出现 掷出了 几',
      code: 'import random\nn = random.randint(1, 6)\nprint(____, n)',
      answers: ['"掷出了"'], hint: '连引号一起写' },
    { ask: '掷到 6 才说好运气',
      code: 'import random\nn = random.randint(1, 6)\nif n ____ 6:\n    print("好运气")',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '掷到 1 才说有点背',
      code: 'import random\nn = random.randint(1, 6)\nif n == ____:\n    print("有点背")',
      answers: ['1'], hint: '最小的点数是几' },
    { ask: '不是 6 也不是 1 就说一般般',
      code: 'import random\nn = random.randint(1, 6)\nif n == 6:\n    print("好运气")\nelif n == 1:\n    print("有点背")\n____:\n    print("一般般")',
      answers: ['else'], hint: '剩下的情况' },
    { ask: '抽两个点数',
      code: 'import random\na = random.randint(1, 6)\nb = random.randint(1, ____)\nprint(a, b)',
      answers: ['6'], hint: '骰子最大是几' },
    { ask: '两个点数相加',
      code: 'import random\na = random.randint(1, 6)\nb = random.randint(1, 6)\nprint(a ____ b)',
      answers: ['+'], hint: '一个符号：加号' },
    { ask: '屏幕出现 第一个 几',
      code: 'import random\na = random.randint(1, 6)\nb = random.randint(1, 6)\nprint("第一个", ____)',
      answers: ['a'], hint: '第一个骰子在哪个盒子' },
    { ask: '屏幕出现 加起来 几',
      code: 'import random\na = random.randint(1, 6)\nb = random.randint(1, 6)\nprint("加起来", ____)',
      answers: ['a + b'], hint: '两个盒子相加' },
    { ask: '抽三个点数',
      code: 'import random\na = random.randint(1, 6)\nb = random.randint(1, 6)\nc = random.randint(1, ____)\nprint(a, b, c)',
      answers: ['6'], hint: '骰子最大是几' }
  ],

  program: {
    title: '掷一个骰子，按点数画圆点',
    note: '点执行会掷出 1 到 6，然后按点数画同样多的圆点，还会说一句评价。每次「再跑一次」，点数和评语都可能不同 —— 多试几次看看能不能掷出 6。',
    code: 'import random\nimport turtle\nn = random.randint(1, 6)\nprint("掷出了", n)\nif n == 6:\n    print("好运气！")\nelif n == 1:\n    print("有点背…")\nelse:\n    print("一般般")\nfor i in range(n):\n    turtle.dot(20)\n    turtle.pu()\n    turtle.fd(40)\n    turtle.pd()\nturtle.done()'
  }
};
