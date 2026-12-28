/* 第 24 课 · 让程序问你一个数字 —— 小白熊 */
window.LESSON_24 = {
  id: 'L24',
  no: '第 24 课',
  title: '让程序问你一个数字',
  desc: 'int(input(...))',
  animal: 'snowbear',

  teach: {
    pages: [
      {
        t: '问到的名字能用，数字却不能用',
        p: [
          '上一课问到名字，直接拼接就能用，很顺。',
          '可如果你想问「走多少步」，然后 <code>turtle.fd(答案)</code> —— <b>会报错！</b>',
          '为什么？因为 <code>input</code> 收回来的<b>永远是文字</b>，文字不能当步数。'
        ],
        demo: `<svg viewBox="0 0 320 118">
      <rect x="26" y="16" width="96" height="40" rx="8" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2"/>
      <text x="46" y="42" font-size="12.5" font-weight="800" fill="#2f78a8">"120"</text>
      <text x="132" y="42" font-size="15" font-weight="900" fill="#c03a34">→</text>
      <rect x="158" y="16" width="76" height="40" rx="8" fill="#fff6cf" stroke="#e8a600" stroke-width="2.5"/>
      <text x="174" y="42" font-size="12.5" font-weight="800" fill="#b37f00">int()</text>
      <text x="244" y="42" font-size="15" font-weight="900" fill="#c03a34">→</text>
      <text x="262" y="42" font-size="13" font-weight="900" fill="#3f8a2f">120</text>
      <text x="26" y="86" font-size="10.5" font-weight="700" fill="#78907c">文字套上 int()，才变成真正的数字</text>
      <text x="26" y="106" font-size="10.5" font-weight="800" fill="#c03a34">不套，fd 就用不了</text>
    </svg>`,
        note: '文字 → int() → 数字，才能交给海龟'
      },
      {
        t: '原因：input 只收文字',
        p: [
          '你在框里打 120，input 交给你的是<b>文字 "120"</b> —— 跟 "小明" 是同一种东西。',
          '文字没有「大小」的概念，不能走 120 步。',
          '<b>所以必须先把它变成数字。</b>'
        ],
        tip: '这和"5" 与 5 是同一类问题 —— 类型不对。'
      },
      {
        t: '办法：套一层 int()',
        p: [
          '<code>n = int(input("走多少步？"))</code>',
          '从里往外读：<b>先 input 收到文字，再 int 把它变成整数。</b>',
          '装进 n 的已经是真正的数字了，可以走路、可以计算、可以比大小。'
        ],
        tip: 'int 要套在最外面：int(input(...))，顺序不能反。'
      },
      {
        t: '为什么必须套在外面',
        p: [
          '<code>int(input("..."))</code> ✅ —— 先收文字，再转数字。',
          '<code>input(int("..."))</code> ❌ —— 这个顺序完全不对，会报错。',
          '<b>括号从里往外一层层算</b>，所以写在里面的先执行。'
        ],
        tip: '和数学一样：最里面那层括号最先算。'
      },
      {
        t: '不套 int 会报什么错',
        p: [
          '程序会停在 <code>fd</code> 那一行，报类似这样的错：',
          '<b>TypeError</b>，提示信息大致是「需要一个数字，却给了文字」。',
          '看到这种报错，第一反应就是：<b>是不是忘了套 int？</b>'
        ],
        tip: 'TypeError = 类型不对，九成是忘了 int 或多了 int。'
      },
      {
        t: 'int 只收整数',
        p: [
          '<code>int("120")</code> ✅ 变成 120。',
          '<code>int("12.5")</code> ❌ 报错 —— 因为里面有小数点。',
          '想收小数得用 <code>float()</code>。但画图和游戏里，用整数基本就够了。'
        ],
        tip: '要小数用 float(input(...))，要整数用 int(input(...))。'
      }
    ]
  },

  walk: {
    lead: '这段程序六行：问你要走多少步，然后走全长、再走一半。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = int(input("走多少步？"))\nturtle.fd(n)\nturtle.rt(90)\nturtle.fd(n / 2)\nprint("走了", n, "步，再走一半")\nturtle.done()',
        note: '第 2 行是重点：<b>int 套着 input</b>，所以 n 是真正的数字。'
      },
      {
        t: '第 2 行：收文字，转数字',
        code: 'n = int(input("走多少步？"))',
        note: '从里往外：<code>input</code> 先收到文字 "120"，<code>int</code> 把它变成数字 120，装进 n。<b>少了 int，后面立刻报错。</b>',
        tip: '把 int 去掉跑一次，看看报错长什么样 —— 认识报错也是本事。'
      },
      {
        t: '第 3~5 行：用这个数字去画',
        code: 'turtle.fd(n)\nturtle.rt(90)\nturtle.fd(n / 2)',
        note: '走 n 步（120），转 90 度，再走 n / 2 步（60）。<b>因为 n 是数字，才能做除法。</b>如果是文字，这一步就崩了。'
      },
      {
        t: '最后两行：报一下，收尾',
        code: 'print("走了", n, "步，再走一半")\nturtle.done()',
        note: '逗号隔开，显示「走了 120 步，再走一半」。<b>数字和文字用逗号能和平共处</b> —— 上一课第 22 课刚讲过。'
      }
    ]
  },

  tf: [
    { q: '<code>int(input(...))</code> 会把收到的文字变成数字。', a: true,
      why: 'int 就是“变整数”。' },
    { q: '<code>input()</code> 收到的本来就是数字，不用套 int。', a: false,
      why: '收到的永远是文字，要套 int 才变数字。' },
    { q: 'int 要套在 input 外面。', a: true,
      why: '先把文字收进来，再转成数字。' },
    { q: '不写 int，也能直接写 <code>turtle.fd(name)</code> 走起来。', a: false,
      why: '文字没法当步数，会报错。' },
    { q: '写成 <code>input(int("多长？"))</code> 也是对的。', a: false,
      why: '顺序反了。要先 input 收到，再 int 转换。' },
    { q: '<code>int("120")</code> 得到数字 120。', a: true,
      why: '把文字 120 变成数字 120。' },
    { q: '输入 50，<code>n = int(input())</code> 之后 <code>n + 1</code> 是 51。', a: true,
      why: '已经是数字了，能算。' },
    { q: 'int 只能把文字变成数字，对数字没用。', a: false,
      why: '数字放进去还是原样出来，不会出错。' },
    { q: '想收小数要另想办法，int 只能收整数。', a: true,
      why: 'int 是整数，小数得用别的写法。' },
    { q: '<code>int(input("多长？"))</code> 收进来的数不能做乘法。', a: false,
      why: '是数字，能乘能加。' }
  ],

  mc: [
    { q: '想把 input 收到的变成数字，用哪个？',
      opts: ['<code>int</code>', '<code>str</code>'], a: 0,
      why: 'int 是变整数。' },
    { q: 'int 应该写在哪里？',
      opts: ['写在 input 括号里', '套在 input 外面'], a: 1,
      why: '先把文字收进来，再套一层 int。' },
    { q: '不加 int，直接 <code>turtle.fd(name)</code> 会怎样？',
      opts: ['报错', '正常画'], a: 0,
      why: '文字不能当步数。' },
    { q: '<code>int("120")</code> 得到什么？',
      opts: ['文字 "120"', '数字 120'], a: 1,
      why: '变整数。' },
    { q: '输入 50，<code>n + 1</code> 是多少？',
      opts: ['51', '501'], a: 0,
      why: '已经是数字了，做加法。' },
    { q: 'int 能收小数吗？',
      opts: ['能', '不能，只收整数'], a: 1,
      why: 'int 是整数。' },
    { q: '下面哪个写法是对的？',
      opts: ['<code>n = int(input("多长？"))</code>', '<code>n = input(int("多长？"))</code>'], a: 0,
      why: 'int 套在外面。' },
    { q: '不加 int 收到的 "50"，能直接做加法吗？',
      opts: ['能', '不能'], a: 1,
      why: '它是文字，加了会报错。' },
    { q: '输入 100，<code>n * 2</code> 是多少？',
      opts: ['1002', '200'], a: 1,
      why: '数字乘 2。' },
    { q: '<code>int</code> 是哪个词的缩写？',
      opts: ['input', 'integer'], a: 1,
      why: 'integer 是整数。' }
  ],

  fill: [
    { ask: '输入几就走几步',
      code: 'n = int(input("走多少步？"))\nimport turtle\nturtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '收进来的要是数字',
      code: 'n = ____(input("走多少步？"))\nprint(n + 1)',
      answers: ['int'], hint: '变成整数的那个词，三个字母' },
    { ask: '屏幕出现 长度是 几',
      code: 'n = int(input("长度："))\nprint("长度是", ____)',
      answers: ['n'], hint: '显示盒子里的数' },
    { ask: '输入半径，画圆',
      code: 'n = int(input("半径："))\nimport turtle\nturtle.circle(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '输入多粗就多粗',
      code: 'n = int(input("多粗？"))\nimport turtle\nturtle.width(____)\nturtle.fd(80)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '屏幕出现 走了 几 步，然后走这么多步',
      code: 'n = int(input("走多少步？"))\nprint("走了", n, "步")\nimport turtle\nturtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '输入两段，各走一次',
      code: 'a = int(input("第一段："))\nb = int(input("第二段："))\nimport turtle\nturtle.fd(a)\nturtle.fd(____)\nturtle.done()',
      answers: ['b'], hint: '第二段用哪个盒子' },
    { ask: '输入 40，就走 80',
      code: 'n = int(input("多长？"))\nimport turtle\nturtle.fd(n * ____)\nturtle.done()',
      answers: ['2'], hint: '乘多少才翻倍' },
    { ask: '输入多大就点多大的点',
      code: 's = int(input("点多大？"))\nimport turtle\nturtle.dot(____)\nturtle.done()',
      answers: ['s'], hint: '写盒子名' },
    { ask: '输入边长，两段一样长',
      code: 'n = int(input("多长？"))\nimport turtle\nturtle.fd(n)\nturtle.rt(90)\nturtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' }
  ],

  program: {
    title: '问你要走多少步，然后再走一半',
    note: '看重点：点执行会先问你步数（已经预填 120）。int 把文字转成数字之后，既能给 fd 用，也能算一半。要是忘了 int，第三行就会报错。',
    inputs: ['120'],
    code: 'import turtle\nn = int(input("走多少步？"))\nturtle.fd(n)\nturtle.rt(90)\nturtle.fd(n / 2)\nprint("走了", n, "步，再走一半")\nturtle.done()'
  }
};
