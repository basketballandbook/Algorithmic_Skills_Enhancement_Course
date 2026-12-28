/* 第 47 课 · while 数着画 —— 薄荷鼠 */
window.LESSON_47 = {
  id: 'L47',
  no: '第 47 课',
  title: 'while 数着画',
  desc: 'n = n + 20 / n = n - 20',
  animal: 'mintmouse',

  teach: {
    pages: [
      {
        t: '让数字自己长大',
        p: [
          '前面 while 循环里，数字都是老老实实的（比如 <code>n = n + 1</code>）。',
          '如果让画线用的数字<b>每次长一点</b>呢？<code>n = n + 20</code>',
          '那画出来的线就会<b>一段比一段长</b> —— 图形会像蜗牛壳一样绕着变大。'
        ],
        demo: `<svg viewBox="0 0 320 118">
      <path d="M70 84 H130 M130 84 V44 M130 44 H70 M70 44 V64 M70 64 H110 M110 64 V54"
            fill="none" stroke="#3f8a2f" stroke-width="4" stroke-linecap="round"/>
      <text x="180" y="50" font-size="11" font-family="Consolas,monospace" fill="#3f8a2f">20 → 40</text>
      <text x="180" y="72" font-size="11" font-family="Consolas,monospace" fill="#3f8a2f">→ 60 → 80</text>
      <text x="180" y="94" font-size="10.5" font-weight="800" fill="#b37f00">越绕越大</text>
    </svg>`,
        note: '每段比上一段长 20，拐出来的图形像蜗牛壳'
      },
      {
        t: '两个方向：加法变大，减法变小',
        p: [
          '<code>n = n + 20</code> → 每轮大一点 → 图形<b>越绕越大</b>',
          '<code>n = n - 20</code> → 每轮小一点 → 图形<b>越绕越小</b>',
          '两个方向都好玩，可以都试试。'
        ],
        tip: '+ 和 - 换一下，效果正好相反。'
      },
      {
        t: '坑：方向和条件要配套',
        p: [
          '这是最容易栽的地方：',
          '<b>加着走 → 条件写「小于」</b>：<code>while n &lt; 100</code>（n 越来越大，迟早超过 100）',
          '<b>减着走 → 条件写「大于」</b>：<code>while n &gt; 20</code>（n 越来越小，迟早低于 20）',
          '配错了就<b>一圈都不走</b> —— 比如 n 从 20 开始加，条件却写 <code>n &gt; 100</code>，一开始就不成立。'
        ],
        tip: '问自己：这个数字在变大还是在变小？条件该往哪个方向写？'
      },
      {
        t: '配错了会怎样',
        p: [
          '举个具体的：',
          '<code>n = 20</code> + <code>while n &gt; 100:</code> → <b>20 &gt; 100 是假，循环一次都不执行</b>。',
          '程序不报错，只是什么也没画 —— 又一个「不报错的错」。',
          '另一种配错是<b>方向对但差值不合适</b>：<code>n = n + 0</code> 就永远不变，变成死循环。'
        ],
        tip: '画面上什么都没有的时候，先检查 while 的条件。'
      },
      {
        t: '步长决定画几段',
        p: [
          'n 从 20 开始、每次 +20、条件是 &lt; 100：',
          '会画 <b>20、40、60、80</b> 四段 —— 因为 100 不小于 100，停了。',
          '如果把 +20 改成 +40：只画 20、60 两段。<b>步长越大，段数越少。</b>'
        ],
        tip: '想知道画几段，就数一数「加几次才超过上限」。'
      },
      {
        t: '这种图形的名字',
        p: [
          '每段变长、每次转同样角度，画出来的是<b>螺旋</b>。',
          '转 90 度 → 方形螺旋；转 60 度 → 三角螺旋；转 <b>一点点角度（比如 10 度）</b> → 就是很漂亮的圆形螺旋。',
          '这一课只转 90 度，所以看起来方方的 —— 你可以自己改角度试试。'
        ],
        tip: '角度越小，螺旋越圆润。'
      }
    ]
  },

  walk: {
    lead: '这段程序六行：n 从 20 开始，每画一段就加 20，所以一段比一段长。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 20\nwhile n < 100:\n    turtle.fd(n)\n    turtle.rt(90)\n    n = n + 20\nturtle.done()',
        note: '和上一课的区别只有一处：<b><code>n = n + 1</code> 变成了 <code>n = n + 20</code></b>，而且 fd 用的是 n 本身。'
      },
      {
        t: '第 2、3 行：起点 20，上限 100',
        code: 'n = 20\nwhile n < 100:',
        note: 'n 从 20 开始。<code>20 &lt; 100</code> 成立 → 进循环。<b>因为 n 每轮 +20，它迟早会到 100，循环就会停。</b>'
      },
      {
        t: '第 4、5 行：用 n 当步数',
        code: '    turtle.fd(n)\n    turtle.rt(90)',
        note: '每轮走 <b>n 步</b>（20、40、60、80），然后右转 90 度。<b>因为 n 在变，所以每段长度都不同。</b>'
      },
      {
        t: '第 6、7 行：让 n 长大，收尾',
        code: '    n = n + 20\nturtle.done()',
        note: '每轮 n 加 20，这就是「让数字自己长大」的那一句。<b>删掉它 n 就永远是 20，变成死循环。</b>'
      }
    ]
  },

  tf: [
    { q: '<code>n = n + 20</code> 能让画线的数字一圈圈变大。', a: true,
      why: '每圈加 20。' },
    { q: '<code>n = n - 20</code> 能让数字一圈圈变小。', a: true,
      why: '每圈减 20。' },
    { q: '加着走的时候，条件要写“小于”。', a: true,
      why: '这样才能走到大数。' },
    { q: '减着走的时候，条件也写“小于”。', a: false,
      why: '要写“大于”。' },
    { q: '方向和条件不配套，可能一圈都不走。', a: true,
      why: '一开始就不成立。' },
    { q: '<code>while n &lt; 100</code> 配 <code>n = n + 20</code>，n 从 20 开始会画 4 段。', a: true,
      why: '20、40、60、80。' },
    { q: '<code>while n &gt; 20</code> 配 <code>n = n - 20</code>，n 从 100 开始会画 4 段。', a: true,
      why: '100、80、60、40。' },
    { q: 'while 循环里用的数字一旦定了就不能改。', a: false,
      why: '每圈都能改，这正是它的用处。' },
    { q: '<code>while n &lt; 25</code> 配 <code>n = n + 5</code>，从 5 开始会包括 25。', a: false,
      why: '25 不小于 25，不包括。' },
    { q: '数字变太大时会自动停下来。', a: false,
      why: '要靠条件停，不是自动停。' }
  ],

  mc: [
    { q: '让每段越来越长，循环里写什么？',
      opts: ['<code>n = n + 20</code>', '<code>n = n - 20</code>'], a: 0,
      why: '加就是变长。' },
    { q: '加着走，条件该写什么？',
      opts: ['小于', '大于'], a: 0,
      why: '往大数走，写小于。' },
    { q: '减着走，条件该写什么？',
      opts: ['小于', '大于'], a: 1,
      why: '往小数走，写大于。' },
    { q: '方向和条件不配套会怎么样？',
      opts: ['没影响', '可能一圈都不走'], a: 1,
      why: '一开始就不成立。' },
    { q: '<code>while n &lt; 100</code> 配 <code>n = n + 20</code>，从 20 开始画几段？',
      opts: ['5 段', '4 段'], a: 1,
      why: '20、40、60、80。' },
    { q: '<code>while n &gt; 20</code> 配 <code>n = n - 20</code>，从 100 开始画几段？',
      opts: ['4 段', '5 段'], a: 0,
      why: '100、80、60、40。' },
    { q: 'while 里的数字能改吗？',
      opts: ['不能', '能'], a: 1,
      why: '每圈都能改。' },
    { q: '数字太大时会自动停吗？',
      opts: ['会', '不会，要靠条件'], a: 1,
      why: '全靠条件判断。' },
    { q: '<code>n = n + 5</code> 从 5 开始，第二轮 n 是几？',
      opts: ['10', '5'], a: 0,
      why: '5 + 5 = 10。' },
    { q: '<code>while n &lt;= 25</code> 包括 25 吗？',
      opts: ['不包括', '包括'], a: 1,
      why: '小于等于，包括。' }
  ],

  fill: [
    { ask: '一段比一段长',
      code: 'import turtle\nn = 20\nwhile n < 100:\n    turtle.fd(____)\n    n = n + 20\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '一段比一段长',
      code: 'import turtle\nn = 20\nwhile n < 100:\n    turtle.fd(n)\n    n = n + ____\nturtle.done()',
      answers: ['20'], hint: '每次加多少' },
    { ask: '一段比一段短',
      code: 'import turtle\nn = 100\nwhile n > 20:\n    turtle.fd(n)\n    n = n - ____\nturtle.done()',
      answers: ['20'], hint: '每次减多少' },
    { ask: '半径 10 20 30 40',
      code: 'import turtle\nn = 10\nwhile n < 50:\n    turtle.circle(____)\n    turtle.pu()\n    turtle.fd(40)\n    turtle.pd()\n    n = n + 10\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '点从 5 长到 25',
      code: 'import turtle\nn = 5\nwhile n <= 25:\n    turtle.dot(____)\n    turtle.pu()\n    turtle.fd(40)\n    turtle.pd()\n    n = n + 5\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '每画一段右转 90 度',
      code: 'import turtle\nn = 30\nwhile n < 100:\n    turtle.fd(n)\n    turtle.rt(90)\n    n = n + ____\nturtle.done()',
      answers: ['20'], hint: '题目里的步长 20' },
    { ask: '从 90 短到 30',
      code: 'import turtle\nn = 90\nwhile n > 20:\n    turtle.fd(n)\n    turtle.rt(90)\n    n = n - ____\nturtle.done()',
      answers: ['20'], hint: '每次减多少' },
    { ask: '半径每圈长 20',
      code: 'import turtle\nr = 20\nwhile r < 100:\n    turtle.circle(r)\n    r = r + ____\nturtle.done()',
      answers: ['20'], hint: '每圈加多少' },
    { ask: '一段比一段长',
      code: 'import turtle\nn = 10\nwhile n < 60:\n    turtle.fd(n)\n    turtle.rt(90)\n    n = n + ____\nturtle.done()',
      answers: ['10'], hint: '题目里的步长 10' },
    { ask: '数到 5 就停',
      code: 'n = 1\nwhile n ____ 5:\n    print(n)\n    n = n + 1',
      answers: ['<='], hint: '两个符号：小于等于' }
  ],

  program: {
    title: 'n 从 20 加到 80，一段比一段长',
    note: '看重点：画了四段（20、40、60、80），每段右转 90 度。数字一直在长，所以拐出来的图形像蜗牛壳。把 + 改成 -，再把条件改成 n > 20，就会越画越小。',
    code: 'import turtle\nn = 20\nwhile n < 100:\n    turtle.fd(n)\n    turtle.rt(90)\n    n = n + 20\nturtle.done()'
  }
};
