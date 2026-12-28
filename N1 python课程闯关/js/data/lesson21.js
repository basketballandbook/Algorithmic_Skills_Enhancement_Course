/* 第 21 课 · 整数和小数 —— 小河马 */
window.LESSON_21 = {
  id: 'L21',
  no: '第 21 课',
  title: '整数和小数',
  desc: '整数 / 小数 / 除法的 .0',
  animal: 'hippo',

  teach: {
    pages: [
      {
        t: '12 和 12.5 有什么不一样',
        p: [
          '看起来只是差个小数点，其实它们是<b>两种不同的类型</b>。',
          '<b>整数</b>：没有小数点，像 12、0、100、-5。',
          '<b>小数</b>：带小数点，像 12.5、0.5、3.0。',
          'Python 里这两种类型分得很清楚，不能混为一谈。'
        ],
        demo: `<svg viewBox="0 0 320 100">
      <rect x="26" y="20" width="110" height="46" rx="9" fill="#eef6e9" stroke="#a9d68f" stroke-width="2.5"/>
      <text x="48" y="42" font-size="10.5" font-weight="700" fill="#3f8a2f">整数 int</text>
      <text x="66" y="60" font-size="15" font-weight="900" fill="#3f8a2f">12</text>
      <rect x="178" y="20" width="116" height="46" rx="9" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2.5"/>
      <text x="200" y="42" font-size="10.5" font-weight="700" fill="#2f78a8">小数 float</text>
      <text x="212" y="60" font-size="15" font-weight="900" fill="#2f78a8">12.5</text>
      <text x="26" y="90" font-size="10.5" font-weight="700" fill="#78907c">有没有小数点，就是唯一的区别</text>
    </svg>`,
        note: '整数没有小数点，小数有'
      },
      {
        t: '除法永远给小数',
        p: [
          '这是全课最要紧的一条：<b>用 <code>/</code> 算出来的结果，永远是小数。</b>',
          '除不尽的时候当然是小，比如 <code>10 / 4</code> = <code>2.5</code>。',
          '<b>除得尽也一样：<code>10 / 2</code> 给你的是 <code>5.0</code>，不是 5。</b>',
          '这一点让很多人第一次见到时都愣一下。'
        ],
        tip: '这是 Python 的设计，不是 bug。'
      },
      {
        t: '5 和 5.0 看起来一样，其实不同',
        p: [
          '显示的时候 <code>5.0</code> 和 <code>5</code> 都有个 5，但类型不一样。',
          '<code>5</code> 是整数，<code>5.0</code> 是小数。',
          '<b>对画图来说没差别</b>（<code>fd(5)</code> 和 <code>fd(5.0)</code> 走一样远），但做比较和显示时会看出来。'
        ],
        tip: '后面的「判断题」会专门考这个：10 / 2 等于 5 吗？类型上不是。'
      },
      {
        t: '小数能直接用在画图命令里',
        p: [
          '海龟不挑食，小数照样认：',
          '<code>turtle.fd(12.5)</code> 走 12.5 步（半格也能走）',
          '<code>turtle.circle(15.5)</code> 半径 15.5 的圆',
          '<code>turtle.width(2.5)</code> 粗细 2.5',
          '所以 <code>fd(25 / 2)</code> 和 <code>fd(12.5)</code> 效果完全一样。'
        ],
        tip: '算出来的小数不用转换，直接塞进去用。'
      },
      {
        t: '小数点用英文句号',
        p: [
          '写小数用 <b>英文句号 <code>.</code></b>，不是中文的「．」。',
          '<code>12.5</code> ✅　　<code>12．5</code> ❌',
          '输入法没切过来的时候特别容易打错，报错会莫名其妙。'
        ],
        tip: '小数点打错是隐藏很深的错误，看着跟对的几乎一样。'
      },
      {
        t: '什么时候会遇到小数',
        p: [
          '① <b>用除法</b> —— 一定有小数的可能。',
          '② <b>量角度一半</b> —— 比如 45.5 度。',
          '③ <b>算平均分</b> —— 总分除以题数。',
          '如果只想要整数部分，后面会学 <code>int()</code> 把它截掉。'
        ],
        tip: '看到 .0 别慌，那是除法的正常产物。'
      }
    ]
  },

  walk: {
    lead: '这段程序六行：两条边一样长，一条写小数、一条写除法。最后看两个除法结果。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.fd(12.5)\nturtle.rt(90)\nturtle.fd(25 / 2)\nprint("10 / 4 =", 10 / 4)\nprint("10 / 2 =", 10 / 2)\nturtle.done()',
        note: '中间两条边一条写 <code>12.5</code>、一条写 <code>25 / 2</code> —— <b>它们其实是同一个数</b>。'
      },
      {
        t: '第 2、3 行：直接写小数',
        code: 'turtle.fd(12.5)\nturtle.rt(90)',
        note: '<code>fd(12.5)</code> 走 12.5 步 —— 海龟认小数，半个格子也能走。走完转 90 度。'
      },
      {
        t: '第 4 行：用除法算出同一个小数',
        code: 'turtle.fd(25 / 2)',
        note: '<code>25 / 2</code> 算出 12.5，所以这条边和上一条<b>一样长</b>。注意：除法结果是小数，正好符合 fd 的要求。'
      },
      {
        t: '最后三行：看两个除法结果，收尾',
        code: 'print("10 / 4 =", 10 / 4)\nprint("10 / 2 =", 10 / 2)\nturtle.done()',
        note: '屏幕上会显示「10 / 4 = 2.5」和「10 / 2 = <b>5.0</b>」。<b>第二个除得尽，但照样带 .0</b> —— 这就是这一课的重点。'
      }
    ]
  },

  tf: [
    { q: '12 是整数，12.5 是小数。', a: true,
      why: '带小数点的就是小数。' },
    { q: '除法 <code>/</code> 的结果永远是小数，就算除得尽。', a: true,
      why: '所以 10 / 2 得到 5.0。' },
    { q: '<code>10 / 2</code> 的结果是 5，屏幕上显示的也是 5，没有小数点。', a: false,
      why: '显示的是 5.0，带一个小数点。' },
    { q: '<code>10 / 4</code> 的结果是 2.5。', a: true,
      why: '10 除以 4 得 2.5。' },
    { q: '小数不能用在 <code>turtle.fd()</code> 里。', a: false,
      why: '可以，turtle.fd(12.5) 完全合法。' },
    { q: '小数用在 <code>turtle.circle()</code> 里也可以。', a: true,
      why: '半径可以写 15.5。' },
    { q: '<code>turtle.width(2.5)</code> 是合法的写法。', a: true,
      why: '笔的粗细也可以是小数。' },
    { q: '除得尽的时候，Python 会自动把小数点去掉。', a: false,
      why: '不会去掉，还是 5.0。' },
    { q: '整数和小数都是数，都能参与计算。', a: true,
      why: '12 + 0.5 也能算。' },
    { q: '在 Python 里，<code>5.0</code> 和 <code>5</code> 是完全一样的东西。', a: false,
      why: '一个是小数一个是整数，类型不一样。' }
  ],

  mc: [
    { q: '下面哪个是小数？',
      opts: ['<code>12</code>', '<code>12.5</code>'], a: 1,
      why: '带小数点的才是小数。' },
    { q: '除法的结果是什么类型？',
      opts: ['整数', '小数'], a: 1,
      why: '除法永远给小数。' },
    { q: '<code>print(10 / 2)</code> 显示什么？',
      opts: ['<code>5</code>', '<code>5.0</code>'], a: 1,
      why: '除得尽也是 5.0。' },
    { q: '<code>10 / 4</code> 是多少？',
      opts: ['2.5', '4'], a: 0,
      why: '10 除以 4 得 2.5。' },
    { q: '小数能用在 fd 里吗？',
      opts: ['不能', '能'], a: 1,
      why: 'turtle.fd(12.5) 可以。' },
    { q: '<code>print(9 / 2)</code> 显示什么？',
      opts: ['4.5', '4'], a: 0,
      why: '9 除以 2 得 4.5。' },
    { q: '除得尽的时候会怎么样？',
      opts: ['还是带 .0', '去掉小数点'], a: 0,
      why: '不会去掉，还是 5.0。' },
    { q: '<code>12.5</code> 和 <code>12</code> 是一样的吗？',
      opts: ['不一样', '一样'], a: 0,
      why: '一个带小数一个不带。' },
    { q: '<code>turtle.width(2.5)</code> 能跑吗？',
      opts: ['能', '不能'], a: 0,
      why: '笔的粗细可以是小数。' },
    { q: '整数和小数都是数，能一起算吗？',
      opts: ['能', '不能'], a: 0,
      why: '都能算。' }
  ],

  fill: [
    { ask: '屏幕出现 12.5',
      code: 'print(____)',
      answers: ['12.5'], hint: '带小数点的十二点五' },
    { ask: '走 12.5 步',
      code: 'import turtle\nturtle.fd(____)\nturtle.done()',
      answers: ['12.5'], hint: '带小数点的十二点五' },
    { ask: '屏幕出现 2.5',
      code: 'print(10 ____ 4)',
      answers: ['/'], hint: '一个符号：斜杠' },
    { ask: '线宽 2.5',
      code: 'import turtle\nturtle.width(____)\nturtle.fd(80)\nturtle.done()',
      answers: ['2.5'], hint: '带小数点的二点五' },
    { ask: '半径 15.5 的圆',
      code: 'import turtle\nturtle.circle(____)\nturtle.done()',
      answers: ['15.5'], hint: '带小数点的十五点五' },
    { ask: '屏幕出现 2.5',
      code: 'print(____ / 4)',
      answers: ['10'], hint: '10 除以 4 才是 2.5' },
    { ask: '屏幕出现 4.5',
      code: 'print(9 / ____)',
      answers: ['2'], hint: '9 除以多少是 4.5' },
    { ask: '屏幕出现 3.5',
      code: 'a = 7\nb = 2\nprint(a ____ b)',
      answers: ['/'], hint: '一个符号：斜杠' },
    { ask: '屏幕出现 5.0',
      code: 'print(____ / 2)',
      answers: ['10'], hint: '10 除以 2 是 5.0' },
    { ask: '屏幕出现 3.75',
      code: 'total = 15\nn = 4\nprint(total / ____)',
      answers: ['n'], hint: '除以哪个盒子' }
  ],

  program: {
    title: '小数能画图，除法给小数',
    note: '看重点：fd(12.5) 和 fd(25 / 2) 走的一样长，因为 25 / 2 就是 12.5。最后两行 print 一个是 2.5，一个是 5.0 —— 除得尽也带 .0。',
    code: 'import turtle\nturtle.fd(12.5)\nturtle.rt(90)\nturtle.fd(25 / 2)\nprint("10 / 4 =", 10 / 4)\nprint("10 / 2 =", 10 / 2)\nturtle.done()'
  }
};
