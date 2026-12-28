/* 第 27 课 · 你挑多粗就多粗 —— 小仓鼠 */
window.LESSON_27 = {
  id: 'L27',
  no: '第 27 课',
  title: '你挑多粗就多粗',
  desc: 'input 收粗细',
  animal: 'hamster',

  teach: {
    pages: [
      {
        t: '颜色能问，粗细也能问',
        p: [
          '上一课问了颜色。粗细同样能问 —— 而且比颜色更简单，因为它是个数字。',
          '既然要「控制粗细」，用户就得填一个数，比如 5 号粗、10 号粗。',
          '所以要套 <code>int</code>。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <path d="M40 30 H280" stroke="#3f8a2f" stroke-width="2" stroke-linecap="round"/>
      <path d="M40 56 H280" stroke="#3f8a2f" stroke-width="8" stroke-linecap="round"/>
      <path d="M40 86 H280" stroke="#3f8a2f" stroke-width="16" stroke-linecap="round"/>
      <text x="286" y="34" font-size="10" font-weight="700" fill="#78907c">2</text>
      <text x="286" y="60" font-size="10" font-weight="700" fill="#78907c">8</text>
      <text x="286" y="90" font-size="10" font-weight="700" fill="#78907c">16</text>
    </svg>`,
        note: '填不同的数，就是不同的粗细'
      },
      {
        t: '写法：w = int(input("多粗？"))',
        p: [
          '<code>w = int(input("多粗？"))</code>',
          '<b>这里必须套 int</b>，因为粗细是个数字，<code>width</code> 只认数字。',
          '套完之后，w 就是真正的数字，可以直接放进 <code>width(w)</code>。'
        ],
        tip: '对照一下：问颜色不套，问粗细要套。'
      },
      {
        t: '收到之后交给画笔',
        p: [
          '<code>turtle.width(w)</code> —— 和直接写 <code>width(8)</code> 效果一样，只是这个 8 变成了「用户决定」。',
          '注意顺序：<b>width 要在画线之前</b>，不然那一段还是旧的粗细。',
          '这一点和第 6 课讲过的完全一样。'
        ],
        tip: '先设粗细，再画线 —— 老规矩。'
      },
      {
        t: '颜色 vs 粗细：一眼看清区别',
        p: [
          '<b>颜色</b>：<code>c = input("颜色：")</code> → 不套（文字）',
          '<b>粗细</b>：<code>w = int(input("多粗？"))</code> → 套（数字）',
          '判断方法还是那句：<b>后面要拿它算数吗？</b>粗细会（w*2），颜色不会。'
        ],
        tip: '这一对是最经典的「套不套 int」对照题。'
      },
      {
        t: '粗细的合理范围',
        p: [
          '<b>1~20 比较好看</b>。1 是极细，20 已经是粗笔了。',
          '超过 50 基本会糊成一团，看不出线在哪。',
          '画边框、画柱子常用 <b>5~10</b>；画签字、画大字用 <b>10~20</b>。'
        ],
        tip: '用户可以填 999，程序不会拦 —— 但画出来就一坨黑的。'
      },
      {
        t: '在 w 上做文章',
        p: [
          '和长度一样，输入的这个 w 也能拿去算：',
          '<code>width(w)</code> 原样　　<code>width(w * 2)</code> 加倍',
          '所以「先细后粗」的两段，只要问一次就够了。',
          '<b>问一次、算几次 —— 这是上一课学过的套路。</b>'
        ],
        tip: '把 w*2 换成 w/2，就变成「先粗后细」。'
      }
    ]
  },

  walk: {
    lead: '这段程序六行：问你要多粗，然后先细后粗画两段线。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nw = int(input("多粗？"))\nturtle.width(w)\nturtle.fd(100)\nturtle.width(w * 2)\nturtle.fd(100)\nprint("笔宽", w, "和", w * 2)\nturtle.done()',
        note: '只问一次，第二段用 <code>w * 2</code> 自己算出来 —— 所以两段粗细正好差一倍。'
      },
      {
        t: '第 2 行：问粗细，套 int',
        code: 'w = int(input("多粗？"))',
        note: '因为粗细是数字，<b>必须套 int</b>。网页里预填 8，你可以改成 2 或 16 再跑。'
      },
      {
        t: '第 3~6 行：先细后粗两段',
        code: 'turtle.width(w)\nturtle.fd(100)\nturtle.width(w * 2)\nturtle.fd(100)',
        note: '第一段用 w（8 号），第二段用 w*2（16 号）。<b>每段都是先 width 后 fd</b> —— 顺序不能反。',
        tip: '把 w*2 改成 w，两段粗细就一样了。'
      },
      {
        t: '最后两行：报一下笔宽，收尾',
        code: 'print("笔宽", w, "和", w * 2)\nturtle.done()',
        note: '显示「笔宽 8 和 16」。<b>逗号隔开，自动带空格</b>。最后 done() 停住窗口。'
      }
    ]
  },

  tf: [
    { q: '<code>w = int(input("多粗？"))</code> 之后，w 里装的是文字。', a: false,
      why: '套了 int，装的是数字。' },
    { q: '收粗细要套 int，因为粗细是数字。', a: true,
      why: '数字要套 int 才能用。' },
    { q: '收颜色和收粗细，都要套 int。', a: false,
      why: '颜色是文字，不套 int。' },
    { q: '<code>turtle.width(w)</code> 会用盒子里的数设粗细。', a: true,
      why: '写盒子名就是取里面的数。' },
    { q: '粗细一般用 1 到 20 比较好看。', a: true,
      why: '太粗会糊成一团。' },
    { q: '<code>w * 2</code> 是输入粗细的两倍。', a: true,
      why: '能算就能翻倍。' },
    { q: '输入 3，画出来一定是 3 号粗。', a: false,
      why: '如果写的是 w * 2，那就是 6 号。' },
    { q: '一个程序里可以问两次粗细。', a: true,
      why: '想问几次问几次。' },
    { q: '忘了写 int，<code>turtle.width(w)</code> 会报错。', a: true,
      why: '文字不能当粗细。' },
    { q: '粗细和颜色不能同时设置。', a: false,
      why: '两件事互不干扰，都能设。' }
  ],

  mc: [
    { q: '收粗细要写哪句？',
      opts: ['<code>w = int(input("多粗？"))</code>', '<code>w = input("多粗？")</code>'], a: 0,
      why: '粗细是数字，要套 int。' },
    { q: '收颜色和收粗细，哪个要套 int？',
      opts: ['颜色', '粗细'], a: 1,
      why: '粗细是数字。' },
    { q: '<code>turtle.width(w)</code> 里的 w 是什么？',
      opts: ['盒子里的数', '字母 w'], a: 0,
      why: '写盒子名就是取里面的东西。' },
    { q: '<code>w * 2</code> 是什么意思？',
      opts: ['输入的两倍', '输入加 2'], a: 0,
      why: '乘 2 是翻倍。' },
    { q: '忘了写 int 会怎么样？',
      opts: ['报错', '照样能设粗细'], a: 0,
      why: '文字不能当粗细。' },
    { q: '粗细用哪个范围比较好看？',
      opts: ['1 到 20', '100 以上'], a: 0,
      why: '太粗就糊了。' },
    { q: '能不能先问粗细再问颜色？',
      opts: ['不能', '能'], a: 1,
      why: '顺序随你。' },
    { q: '输入 8，<code>w * 2</code> 是多少？',
      opts: ['16', '82'], a: 0,
      why: '8 乘 2 是 16。' },
    { q: '颜色名要不要套 int？',
      opts: ['要', '不要'], a: 1,
      why: '颜色是文字。' },
    { q: '一个程序能问几次粗细？',
      opts: ['只能一次', '想几次都行'], a: 1,
      why: '随便问。' }
  ],

  fill: [
    { ask: '输入几号粗就用几号',
      code: 'import turtle\nw = int(input("多粗？"))\nturtle.width(____)\nturtle.fd(80)\nturtle.done()',
      answers: ['w'], hint: '写盒子名' },
    { ask: '收到的是数字',
      code: 'import turtle\nw = ____(input("多粗？"))\nturtle.width(w)\nturtle.fd(80)\nturtle.done()',
      answers: ['int'], hint: '变成整数的那个词' },
    { ask: '设置画笔粗细',
      code: 'import turtle\nw = int(input("多粗？"))\nturtle.____(w)\nturtle.fd(80)\nturtle.done()',
      answers: ['width'], hint: '改粗细那个词，五个字母' },
    { ask: '画 100 步',
      code: 'import turtle\nw = int(input("多粗？"))\nturtle.width(w)\nturtle.fd(____)\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '屏幕出现 笔宽 几',
      code: 'import turtle\nw = int(input("多粗？"))\nprint("笔宽", ____)\nturtle.width(w)\nturtle.fd(80)\nturtle.done()',
      answers: ['w'], hint: '显示盒子里的数' },
    { ask: '输入两个粗细，画两段',
      code: 'import turtle\na = int(input("第一段多粗？"))\nb = int(input("第二段多粗？"))\nturtle.width(a)\nturtle.fd(60)\nturtle.width(____)\nturtle.fd(60)\nturtle.done()',
      answers: ['b'], hint: '第二段用哪个盒子' },
    { ask: '输入粗细和颜色',
      code: 'import turtle\nw = int(input("多粗？"))\nc = input("颜色：")\nturtle.width(w)\nturtle.color(____)\nturtle.fd(90)\nturtle.done()',
      answers: ['c'], hint: '颜色用哪个盒子' },
    { ask: '输入 3，就用 6 号',
      code: 'import turtle\nw = int(input("多粗？"))\nturtle.width(w * ____)\nturtle.fd(80)\nturtle.done()',
      answers: ['2'], hint: '乘多少才翻倍' },
    { ask: '输入粗细和长度',
      code: 'import turtle\nw = int(input("多粗？"))\nn = int(input("多长？"))\nturtle.width(w)\nturtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '长度用哪个盒子' },
    { ask: '输入粗细，画半径 50 的圆',
      code: 'import turtle\nw = int(input("多粗？"))\nturtle.width(w)\nturtle.circle(____)\nturtle.done()',
      answers: ['50'], hint: '题目里写的 50' }
  ],

  program: {
    title: '问你要多粗，先细后粗画两段',
    note: '看重点：只问了一次（预填 8），第二段用了 w * 2 变成 16 号。所以两段粗细正好差一倍。',
    inputs: ['8'],
    code: 'import turtle\nw = int(input("多粗？"))\nturtle.width(w)\nturtle.fd(100)\nturtle.width(w * 2)\nturtle.fd(100)\nprint("笔宽", w, "和", w * 2)\nturtle.done()'
  }
};
