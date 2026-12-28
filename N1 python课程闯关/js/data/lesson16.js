/* 第 16 课 · 给数字起个名字 —— 小猪 */
window.LESSON_16 = {
  id: 'L16',
  no: '第 16 课',
  title: '给数字起个名字',
  desc: '变量 / 盒子',
  animal: 'pig',

  teach: {
    pages: [
      {
        t: '每改一个数，要改好多地方',
        p: [
          '还记得画正方形的程序吗？四条边都写 <code>fd(120)</code>。',
          '现在想把正方形变大成 200 —— 你得<b>改四个地方</b>，漏一个就画歪了。',
          '有没有办法只改一处？有：<b>给数字起个名字。</b>'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <rect x="70" y="20" width="66" height="56" rx="8" fill="#fff6cf" stroke="#e8a600" stroke-width="2.5"/>
      <text x="88" y="44" font-size="12" font-weight="800" fill="#b37f00">n</text>
      <text x="82" y="66" font-size="15" font-weight="900" fill="#b37f00">120</text>
      <text x="150" y="40" font-size="11.5" font-weight="700" fill="#3f8a2f">fd(n)</text>
      <text x="150" y="60" font-size="11.5" font-weight="700" fill="#3f8a2f">print(n)</text>
      <text x="150" y="80" font-size="11.5" font-weight="700" fill="#3f8a2f">fd(n) …</text>
      <text x="16" y="102" font-size="10.5" font-weight="700" fill="#78907c">盒子里装 120，写 n 的地方都等于 120</text>
    </svg>`,
        note: '一个盒子里装 120，所有写 n 的地方都变成 120'
      },
      {
        t: '写法：盒子名 = 数字',
        p: [
          '<code>n = 120</code> 的意思是：<b>把 120 装进一个叫 n 的盒子里</b>。',
          '这个盒子，正式的名字叫<b>变量</b>。',
          '等号不是「等于」，是「装进去」—— 左边是盒子，右边是要装的东西。'
        ],
        tip: '读法：「n 装 120」，不是「n 等于 120」。'
      },
      {
        t: '写 n 的地方，全都会变成 120',
        p: [
          '装好之后，程序里凡是写 <code>n</code> 的地方，都会被替换成盒子里的数：',
          '<code>print(n)</code> → 显示 120　　<code>turtle.fd(n)</code> → 走 120 步',
          '<b>盒子名可以随便起</b>：n、size、边长 都行（字母和汉字都认，但建议用字母）。'
        ],
        tip: '这就是「变量」的意义：名字不变，里面的数可以变。'
      },
      {
        t: '最大的好处：改一句，全变',
        p: [
          '现在四条边都写 <code>n</code>，没有一处写 120。',
          '想把正方形变大，<b>只改第一行的 120 就够了</b> —— 四条边全部跟着变。',
          '这就是变量最大的用处：<b>把「会变的数」集中到一处管理。</b>'
        ],
        tip: '看到程序里同一个数出现很多次，就该把它装进盒子里。'
      },
      {
        t: '坑：盒子名不能加引号',
        p: [
          '<code>n = 120</code> 是对的。<code>"n" = 120</code> 是错的 —— 加了引号「n」就变成一段文字，不能当盒子名。',
          '同样，用的时候也<b>不加引号</b>：<code>fd(n)</code> 对，<code>fd("n")</code> 错。',
          '记住：<b>加引号 = 原样显示的文字；不加引号 = 盒子里的值。</b>'
        ],
        tip: '想显示「n」这个字母本身，才加引号：print("n")。'
      },
      {
        t: '盒子还能换东西',
        p: [
          '盒子里的东西可以换：先 <code>n = 120</code>，后面写 <code>n = 200</code>，盒子里的数就变成 200 了。',
          '<b>但已经画完的线不会变</b> —— 只有后面用到 n 的地方才用新的数。',
          '这就是为什么「先赋值、后使用」的顺序很重要。'
        ],
        tip: '后面的课会用它来做计分：score = score + 1。'
      }
    ]
  },

  walk: {
    lead: '这段程序用盒子 n 画正方形，四条边全写 n，一处 120 都没有。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 120\nturtle.fd(n)\nturtle.rt(90)\nturtle.fd(n)\nturtle.rt(90)\nturtle.fd(n)\nturtle.rt(90)\nturtle.fd(n)\nturtle.done()',
        note: '和以前的正方形一模一样，只是<b>把四个 120 换成了 n</b>，然后在最上面装了一个 n = 120。'
      },
      {
        t: '第 2 行：把 120 装进盒子',
        code: 'n = 120',
        note: '这一行先执行，所以后面用到 n 的时候，盒子里已经有 120 了。<b>赋值一定要写在用它的前面。</b>'
      },
      {
        t: '第 3~9 行：四条边全写 n',
        code: 'turtle.fd(n)',
        note: '每次 <code>fd(n)</code> 都会去盒子里取数 —— 现在取到 120，所以走出 120 步。<b>四处写的都是 n，没有一处是 120。</b>',
        tip: '把第 2 行改成 n = 200 试试：正方形整体变大，其他一行都不用动。'
      },
      {
        t: '第 10 行：收尾',
        code: 'turtle.done()',
        note: '停住窗口。回头看一眼：如果一开始把 n 写成 60，整个正方形就小一半 —— <b>这就是变量的威力。</b>'
      }
    ]
  },

  tf: [
    { q: '<code>n = 120</code> 的意思是“把 120 装进叫 n 的盒子”。', a: true,
      why: '= 读作“装进”。' },
    { q: '盒子的名字要用引号包起来。', a: false,
      why: '盒子名不用引号。加了引号就是一段文字，不是盒子了。' },
    { q: '<code>print(n)</code> 会显示 n 里面装的数。', a: true,
      why: '写 n 就等于写它里面的数。' },
    { q: '<code>turtle.fd(n)</code> 里的 n 会被换成它里面的数。', a: true,
      why: '所以盒子里的数变了，走的路也变了。' },
    { q: '把 <code>n = 120</code> 改成 <code>n = 200</code>，正方形四条边都会变长。', a: true,
      why: '四条边用的都是 n，改一句全都跟着变。' },
    { q: '一个程序里只能有一个盒子。', a: false,
      why: '想开几个盒子都行，起不同的名字就好。' },
    { q: '盒子里只能装整数，不能装小数。', a: false,
      why: '小数也能装，比如 n = 2.5。' },
    { q: '<code>n = 120</code> 和 <code>n == 120</code> 是一样的。', a: false,
      why: '一个等号是“装进”，两个等号是“比一比”，完全不同。' },
    { q: '同一段程序里可以有好几个盒子，名字不能重复。', a: true,
      why: '名字重复就分不清是哪一个了。' },
    { q: '盒子名可以取成 <code>n</code>、<code>s</code>、<code>r</code> 这样的短名字。', a: true,
      why: '短的也行，看得懂就好。' }
  ],

  mc: [
    { q: '把 120 装进叫 n 的盒子，写哪句？',
      opts: ['<code>n = 120</code>', '<code>120 = n</code>'], a: 0,
      why: '盒子名在左边，要装的东西在右边。' },
    { q: '盒子的名字要不要加引号？',
      opts: ['要加', '不要加'], a: 1,
      why: '加了引号就成了文字，不是盒子。' },
    { q: '<code>print(n)</code> 会显示什么？',
      opts: ['n 里面的数', '字母 n'], a: 0,
      why: '写 n 就等于写它里面的数。' },
    { q: '把 n 从 120 改成 200，正方形会怎么样？',
      opts: ['四条边都变长', '只有第一条变长'], a: 0,
      why: '四条边都用的 n。' },
    { q: '一个程序里能有几个盒子？',
      opts: ['想几个都行', '只能一个'], a: 0,
      why: '起不同的名字就行。' },
    { q: '盒子里面装的是什么？',
      opts: ['一段代码', '一个数'], a: 1,
      why: '这一课装的是数字。' },
    { q: '想显示盒子里的数，写哪句？',
      opts: ['<code>print("n")</code>', '<code>print(n)</code>'], a: 1,
      why: '加引号就显示字母 n 了。' },
    { q: '<code>turtle.fd(n)</code> 里的 n 会被换成什么？',
      opts: ['字母 n', '它装的数'], a: 1,
      why: '会被换成盒子里的数。' },
    { q: '盒子能不能装小数？',
      opts: ['不能', '能'], a: 1,
      why: '能，比如 n = 2.5。' },
    { q: '下面哪个是合法的盒子名？',
      opts: ['<code>n</code>', '<code>120</code>'], a: 0,
      why: '名字不能是纯数字。' }
  ],

  fill: [
    { ask: '盒子里装 10，然后显示出来',
      code: 'a = ____\nprint(a)',
      answers: ['10'], hint: '题目里写的 10' },
    { ask: '盒子里装 50，然后显示出来',
      code: '____ = 50\nprint(n)',
      answers: ['n'], hint: '用程序里已经在用的那个盒子名' },
    { ask: '盒子里装 80，然后显示出来',
      code: 'n = 80\nprint(____)',
      answers: ['n'], hint: '显示盒子里的数，写盒子名' },
    { ask: '用盒子里的数走 120 步',
      code: 'import turtle\nn = 120\nturtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名，不要写数字' },
    { ask: '先显示 30，再显示 70',
      code: 'a = 30\nb = 70\nprint(a)\nprint(____)',
      answers: ['b'], hint: '第二个盒子叫什么' },
    { ask: '画一个直角，两段都用 s 里的数',
      code: 'import turtle\ns = 100\nturtle.fd(s)\nturtle.rt(90)\nturtle.fd(____)\nturtle.done()',
      answers: ['s'], hint: '写盒子名' },
    { ask: '画一个半径 45 的圆',
      code: 'import turtle\nr = 45\nturtle.circle(____)\nturtle.done()',
      answers: ['r'], hint: '写盒子名' },
    { ask: '先走 80，再走 40',
      code: 'import turtle\na = 80\nb = 40\nturtle.fd(a)\nturtle.fd(____)\nturtle.done()',
      answers: ['b'], hint: '第二段用哪个盒子' },
    { ask: '用盒子里的数设成 9 号粗',
      code: 'import turtle\nw = 9\nturtle.width(____)\nturtle.fd(100)\nturtle.done()',
      answers: ['w'], hint: '写盒子名' },
    { ask: '用盒子里的数点一个大小 25 的点',
      code: 'import turtle\ns = 25\nturtle.dot(____)\nturtle.done()',
      answers: ['s'], hint: '写盒子名' }
  ],

  program: {
    title: '用盒子 n 画正方形',
    note: '看重点：四条边全都写 n，没有一处写 120。只要把 n 改成别的数，整个正方形就变大变小 —— 这就是变量最大的好处。',
    code: 'import turtle\nn = 120\nturtle.fd(n)\nturtle.rt(90)\nturtle.fd(n)\nturtle.rt(90)\nturtle.fd(n)\nturtle.rt(90)\nturtle.fd(n)\nturtle.done()'
  }
};
