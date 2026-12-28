/* 游戏篇 第 22 课 · 点一下变小 —— 全局第 82 课 */
window.LESSON_82 = {
  id: 'L82',
  g: 82,
  no: '游戏篇 第 22 课',
  title: '点一下变小',
  desc: '点击 + 减一',
  animal: 'cow',

  teach: {
    pages: [
      {
        t: '和上一课只差一个符号',
        p: [
          '上一课「点一下变大」，这一课「点一下变小」。',
          '<b>整个程序只差一个符号</b>：把加号换成减号。',
          '<code>size = size - 1</code>'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <circle cx="70" cy="46" r="22" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <circle cx="160" cy="46" r="15" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <circle cx="230" cy="46" r="9" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <path d="M104 46 h34" stroke="#c03a34" stroke-width="2.5" marker-end="url(#a82)"/>
      <defs><marker id="a82" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
        <path d="M0 0 L8 4 L0 8 Z" fill="#c03a34"/></marker></defs>
      <text x="70" y="94" font-size="10.5" font-weight="700" fill="#78907c">点一次小一圈</text>
    </svg>`,
        note: '每点一次，就小一号'
      },
      {
        t: '只改这三处',
        p: [
          '<b>① <code>size = 6</code></b> —— 起始值从 2 改成 6（留余量，能减几次）',
          '<b>② <code>size = size - 1</code></b> —— 加号换减号',
          '<b>③ <code>def smaller(x, y):</code></b> —— 函数名从 bigger 改成 smaller（习惯而已，叫什么都行）',
          '其他全都不动：onscreenclick、global、shapesize、print。'
        ],
        tip: '会写加，就会写减 —— 换符号是最小的改动。'
      },
      {
        t: '点击的两个参数照样要写',
        p: [
          '<code>def smaller(x, y):</code> —— <b>x 和 y 还是要写的</b>。',
          '这一课完全用不到它们（只改大小，不看点在哪）。',
          '但<b>不写就会报「参数个数不对」</b> —— 因为点击时程序一定会传两个坐标过来。',
          '<b>「写了不用」完全可以，「不写」一定报错。</b>'
        ],
        tip: '参数是接口，必须配对；用不用是另一回事。'
      },
      {
        t: '坑：别减到 0 以下',
        p: [
          '从 6 开始减：5、4、3、2、1、0、-1……',
          '<b>0 倍大小的海龟看不见</b>，负数在真正的 Python 里还会报错。',
          '所以连点六七次之后，它「消失」了 —— 不是 bug，是减过头了。',
          '<b>想让它停住，就加一个判断：<code>if size &gt; 1:</code> 才减。</b>'
        ],
        tip: '「一直减」的东西都要想：减到几该停？'
      },
      {
        t: '加一个下限保护',
        p: [
          '改进版只需三行：',
          '<code>global size</code> → <code>if size &gt; 1:</code> → <code>size = size - 1</code>（缩进在里面）',
          '这样减到 1 就停，海龟永远看得见。',
          '要注意 <code>shapesize(size)</code> 最好也放在 if 里面，或者放外面都行（放在外面就会重复应用同样的值，无害）。',
          '<b>「边界保护」是写游戏的基本功。</b>'
        ],
        tip: '变大也要上限，变小也要下限 —— 两头都要管。'
      },
      {
        t: '为什么这些课要一节一节来',
        p: [
          '你可能会想：变大变小这么像，为什么不合成一课？',
          '因为<b>一次只加一个新东西，学得更牢</b>：',
          '「点一下变大」学的是<b>点击 + global</b>；「变小」练的是<b>换符号 + 边界意识</b>。',
          '看起来差不多，其实每次都在加一点新认识。<b>这就是渐进练习的意义。</b>'
        ],
        tip: '看似重复的练习，其实每次都在练不同的东西。'
      }
    ]
  },

  walk: {
    lead: '这段程序十一行：和上一课几乎一样，只把加号换成了减号。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nsize = 6\nturtle.shape("turtle")\nturtle.shapesize(size)\ndef smaller(x, y):\n    global size\n    size = size - 1\n    turtle.shapesize(size)\n    print("现在大小", size)\nturtle.onscreenclick(smaller)\nturtle.done()',
        note: '对比上一课：<b>起始值 6、减号、函数名 smaller</b> —— 就这三处不同。'
      },
      {
        t: '第 2~4 行：从 6 开始',
        code: 'size = 6\nturtle.shape("turtle")\nturtle.shapesize(size)',
        note: '起始 6 倍大，<b>留够余量能连减几次</b>。'
      },
      {
        t: '第 5~10 行：点一下就减一',
        code: 'def smaller(x, y):\n    global size\n    size = size - 1',
        note: '<b>x、y 照样要写</b>（虽然用不到）。<code>global size</code> 照样不能少。<b><code>size = size - 1</code> 是唯一的变化。</b>'
      },
      {
        t: '最后两行：绑点击',
        code: 'turtle.onscreenclick(smaller)\nturtle.done()',
        note: '登记点击，然后进入等待。连点画布 —— 圆点一次比一次小，<b>减到 1 之后再减就看不见了</b>。'
      }
    ]
  },

  tf: [
    { q: '点一下变小，用 <code>onscreenclick</code> 绑函数。', a: true,
      why: '点击绑定。' },
    { q: '每点一次减一。', a: true,
      why: 'size = size - 1。' },
    { q: '变小也要写 <code>global</code>。', a: true,
      why: '要改外面的 size。' },
    { q: '点击函数只需要一个参数就够了。', a: false,
      why: '要两个：x 和 y。' },
    { q: '点击的位置在“变小”这一课里没用上。', a: true,
      why: '只是必须写在参数里。' },
    { q: '初始 6，点两次就变成 8。', a: false,
      why: '是变小，变成 4。' },
    { q: '减到 0 以下，海龟就看不见了。', a: true,
      why: '大小变成零或负数。' },
    { q: '变小和变大的程序结构完全不同。', a: false,
      why: '只差一个符号。' },
    { q: '点击函数里也能改颜色。', a: true,
      why: '都在同一个函数里。' },
    { q: '点击函数的参数名必须叫 x 和 y。', a: false,
      why: '名字随便，两个参数就行。' }
  ],

  mc: [
    { q: '变小写哪句？',
      opts: ['<code>size = size - 1</code>', '<code>size = size + 1</code>'], a: 0,
      why: '减号。' },
    { q: '变小要写 <code>global</code> 吗？',
      opts: ['不要', '要'], a: 1,
      why: '要。' },
    { q: '初始 6，点两次变几？',
      opts: ['<code>5</code>', '<code>4</code>'], a: 1,
      why: '6 - 2 = 4。' },
    { q: '点击函数的位置参数在“变小”里？',
      opts: ['没用上', '决定减多少'], a: 0,
      why: '这课没用到。' },
    { q: '点击要几个参数？',
      opts: ['一个', '两个'], a: 1,
      why: 'x 和 y。' },
    { q: '参数名必须叫 x 和 y 吗？',
      opts: ['必须', '随便起'], a: 1,
      why: '两个参数就行。' },
    { q: '减到 0 以下会怎么样？',
      opts: ['变得巨大', '看不见了'], a: 1,
      why: '大小是零或负。' },
    { q: '变小和变大的结构像吗？',
      opts: ['完全不同', '几乎一样'], a: 1,
      why: '几乎一样。' },
    { q: '点击函数能改颜色吗？',
      opts: ['能', '不能'], a: 0,
      why: '能。' },
    { q: '点一下变小怎么写？',
      opts: ['<code>onscreenclick(smaller)</code>', '<code>onkey(smaller, "space")</code>'], a: 0,
      why: '点击用 onscreenclick。' }
  ],

  fill: [
    { ask: '点一下海龟变小',
      code: 'import turtle\nsize = 6\nturtle.shape("turtle")\nturtle.shapesize(size)\ndef smaller(x, y):\n    global size\n    size = size - 1\n    turtle.____(size)\nturtle.onscreenclick(smaller)\nturtle.done()',
      answers: ['shapesize'], hint: '九个字母' },
    { ask: '让函数能改外面的 size',
      code: 'import turtle\nsize = 6\ndef smaller(x, y):\n    ____ size\n    size = size - 1\n    turtle.shapesize(size)\nturtle.onscreenclick(smaller)\nturtle.done()',
      answers: ['global'], hint: '六个字母' },
    { ask: '每点一次减一（补上符号）',
      code: 'import turtle\nsize = 6\ndef smaller(x, y):\n    global size\n    size = size ____ 1\n    turtle.shapesize(size)\nturtle.onscreenclick(smaller)\nturtle.done()',
      answers: ['-'], hint: '一个符号：减号' },
    { ask: '第一个参数叫 x',
      code: 'import turtle\nsize = 6\ndef smaller(____, y):\n    global size\n    size = size - 1\n    turtle.shapesize(size)\nturtle.onscreenclick(smaller)\nturtle.done()',
      answers: ['x'], hint: '横坐标那个字母' },
    { ask: '点击时执行 smaller',
      code: 'import turtle\nsize = 6\ndef smaller(x, y):\n    global size\n    size = size - 1\nturtle.____(smaller)\nturtle.done()',
      answers: ['onscreenclick'], hint: '十三个字母' },
    { ask: '每点一次减 2',
      code: 'import turtle\nsize = 10\ndef smaller(x, y):\n    global size\n    size = size - ____\n    turtle.shapesize(size)\nturtle.onscreenclick(smaller)\nturtle.done()',
      answers: ['2'], hint: '减多少' },
    { ask: '初始大小是 6',
      code: 'import turtle\nsize = ____\nturtle.shapesize(size)\ndef smaller(x, y):\n    global size\n    size = size - 1\n    turtle.shapesize(size)\nturtle.onscreenclick(smaller)\nturtle.done()',
      answers: ['6'], hint: '一开始多大' },
    { ask: '变小同时变成蓝色',
      code: 'import turtle\nsize = 6\ndef smaller(x, y):\n    global size\n    size = size - 1\n    turtle.color("____")\n    turtle.shapesize(size)\nturtle.onscreenclick(smaller)\nturtle.done()',
      answers: ['blue'], hint: '只要引号里的字' },
    { ask: '屏幕出现 现在大小 几',
      code: 'import turtle\nsize = 6\ndef smaller(x, y):\n    global size\n    size = size - 1\n    print("现在大小", ____)\nturtle.onscreenclick(smaller)\nturtle.done()',
      answers: ['size'], hint: '显示哪个盒子' },
    { ask: '每次点一个大小 10 的点',
      code: 'import turtle\nsize = 6\ndef smaller(x, y):\n    global size\n    size = size - 1\n    turtle.shapesize(size)\n    turtle.dot(____)\nturtle.onscreenclick(smaller)\nturtle.done()',
      answers: ['10'], hint: '题目里写的 10' }
  ],

  program: {
    title: '在画布上点一下，海龟就小一点',
    note: '执行后连点画布 —— 中间的圆点一次比一次小，控制台显示“现在大小 5、4、3…”。和上一课比，只差 size - 1 里那个减号。',
    code: 'import turtle\nsize = 6\nturtle.shape("turtle")\nturtle.shapesize(size)\ndef smaller(x, y):\n    global size\n    size = size - 1\n    turtle.shapesize(size)\n    print("现在大小", size)\nturtle.onscreenclick(smaller)\nturtle.done()'
  }
};
