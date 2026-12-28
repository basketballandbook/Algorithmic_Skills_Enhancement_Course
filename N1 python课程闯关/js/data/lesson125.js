/* 进阶篇 第 5 课 · 画一颗星星 —— 全局第 125 课 */
window.LESSON_125 = {
  id: 'L125',
  g: 125,
  no: '进阶篇 第 5 课',
  title: '画一颗星星',
  desc: '五角星 / 144 度',
  animal: 'roseowl',

  teach: {
    pages: [
      {
        t: '答对了，画个大星星',
        p: [
          '画勾是「及格」，画星星是「太棒了」—— 奖励要更隆重。',
          '五角星看起来复杂，其实<b>只有一个秘密数字：144</b>。',
          '会用这个数字，星星就能一笔画成。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <path d="M100 20 L124 74 L182 78 L137 112 L151 168" fill="none" stroke="#e8a600" stroke-width="3.5"/>
      <polygon points="100,20 124,74 182,78 137,112 151,168" fill="none" stroke="#e8a600" stroke-width="0" />
      <g transform="translate(60,4) scale(0.55)">
        <path d="M120 20 L152 92 L230 96 L170 145 L189 220 L120 178 L51 220 L70 145 L10 96 L88 92 Z"
              fill="#ffd84d" stroke="#e8a600" stroke-width="5" stroke-linejoin="round"/>
      </g>
      <text x="196" y="56" font-size="11" font-family="Consolas,monospace" fill="#b37f00">5 次</text>
      <text x="196" y="80" font-size="11" font-family="Consolas,monospace" fill="#b37f00">每次 144°</text>
      <text x="196" y="104" font-size="10" font-weight="800" fill="#c03a34">5 × 144 = 720</text>
    </svg>`,
        note: '五次、每次转 144 度，一笔画出五角星'
      },
      {
        t: '写法：五次 + 144 度',
        p: [
          '<b><code>for i in range(5):</code></b> —— 五条边',
          '<b><code>turtle.fd(size)</code></b> —— 走一段',
          '<b><code>turtle.rt(144)</code></b> —— 转 144 度',
          '<b>和画正方形一模一样，只是数字换成了 5 和 144。</b>',
          '（第 41、42 课那个「次数 × 转角」的公式，这里是它的进阶用法。）'
        ],
        tip: '结构没变，只换两个数 —— 这就是循环的威力。'
      },
      {
        t: '为什么是 144',
        p: [
          '普通多边形：<b>次数 × 转角 = 360</b>（转一圈就闭合）。',
          '但五角星不同：<b>5 × 144 = 720</b> —— 正好是<b>两圈</b>。',
          '因为画五角星时，笔要<b>绕两圈</b>才能回到起点（每一笔都跨过两个尖）。',
          '<b>所以五角星的公式是「次数 × 转角 = 720」。</b>'
        ],
        tip: '五角星是 720，不是 360 —— 这是它最特别的地方。'
      },
      {
        t: '换成 72 度会怎样',
        p: [
          '如果写 <code>rt(72)</code>：<b>5 × 72 = 360</b>，一圆圈。',
          '画出来是<b>正五边形</b> —— 一个凸的五边形，不是星星。',
          '所以：<b>72 度 → 五边形；144 度 → 五角星。</b>',
          '<b>同样的五次循环，角度不同，结果完全不同。</b>'
        ],
        tip: '这个对比最能说明「角度决定形状」。'
      },
      {
        t: '装进函数：star(size)',
        p: [
          '<b><code>def star(size):</code></b> 里放颜色、粗细、五次循环。',
          '调用时给尺寸：<code>star(40)</code> 小的、<code>star(70)</code> 大的。',
          '<b>颜色和粗细写在函数里</b>（金 gold、4 号粗），外面不用设。',
          '这是第 123 课那个套路的又一次应用。'
        ],
        tip: '注意是「金子色」gold，比 yellow 更像星星。'
      },
      {
        t: '星星能用在哪儿',
        p: [
          '<b>答对的奖励</b>（这一课）',
          '<b>分数等级</b>：三分一颗星、五分两颗星',
          '<b>夜空背景</b>：随机撒一堆小星星',
          '而且把 <code>star(20)</code> 和「随机坐标」合起来，就是一片星空。',
          '<b>一个函数，能变成很多种画面。</b>'
        ],
        tip: '第 148 课「弹来弹去」之前，星星会先用在分数奖励上。'
      }
    ]
  },

  walk: {
    lead: '这段程序十五行：星星装进带参数的函数，先画小的再画大的。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef star(size):\n    turtle.color("gold")\n    turtle.width(4)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)\nstar(40)\nturtle.pu()\nturtle.fd(90)\nturtle.pd()\nstar(70)\nturtle.done()',
        note: '<b>一个函数 + 两次调用</b>，中间挪一段。'
      },
      {
        t: '第 2~4 行：函数头和设置',
        code: 'def star(size):\n    turtle.color("gold")\n    turtle.width(4)',
        note: '<b>参数 size</b>（大小）、<b>金色</b>、<b>4 号粗</b>。<b>设置写在函数里，调用时就不用管。</b>'
      },
      {
        t: '第 5~7 行：五次循环',
        code: '    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)',
        note: '<b>走 size 步、右转 144 度，重复五次。</b>5 × 144 = 720（两圈），正好闭合。<b>注意缩进是 8 格</b>（在函数里的循环里）。'
      },
      {
        t: '这一段：两次调用，中间挪开 ／ 收尾',
        code: 'star(40)\nturtle.pu()\nturtle.fd(90)\nturtle.pd()\nstar(70)\nturtle.done()',
        note: '<b>先画 40 的小星星</b>，抬笔走 90、落笔，<b>再画 70 的大星星</b>。同一个函数，两个尺寸。<br><br>停住窗口。<b>想画第三颗星星？再加一句 <code>star(50)</code> 就行。</b>'
      }
    ]
  },

  tf: [
    { q: '五角星要循环五次。', a: true,
      why: '五个尖角。' },
    { q: '每次转 144 度。', a: true,
      why: '五角星的秘密角度。' },
    { q: '5 × 144 = 720，只转了一圈。', a: false,
      why: '720 度是两圈（一圈 360）。' },
    { q: '五角星常用 <code>gold</code> 金色。', a: true,
      why: '像星星的颜色。' },
    { q: '<code>star(size)</code> 让星星大小可调。', a: true,
      why: '参数控制大小。' },
    { q: '画五角星每次转 90 度。', a: false,
      why: '90 度画出来是正方形。' },
    { q: '星星只能画一个大小。', a: false,
      why: '参数不同大小就不同。' },
    { q: '函数里 <code>fd(size)</code> 用的是参数。', a: true,
      why: '把外面的数带进来。' },
    { q: '画星星不需要循环。', a: false,
      why: '要循环五次。' },
    { q: '调用 <code>star(40)</code> 画 40 的星星。', a: true,
      why: '传 40 进去。' }
  ],

  mc: [
    { q: '五角星循环几次？',
      opts: ['<code>5</code>', '<code>4</code>'], a: 0,
      why: '五个角。' },
    { q: '每次转多少度？',
      opts: ['<code>144</code>', '<code>90</code>'], a: 0,
      why: '144 度。' },
    { q: '5 × 144 等于多少？',
      opts: ['<code>720</code>', '<code>360</code>'], a: 0,
      why: '720。' },
    { q: '五角星用什么颜色？',
      opts: ['<code>red</code>', '<code>gold</code>'], a: 1,
      why: 'gold 金色。' },
    { q: '星星大小由什么决定？',
      opts: ['参数 <code>size</code>', '颜色'], a: 0,
      why: 'size 决定大小。' },
    { q: '画五角星用 90 度行吗？',
      opts: ['行', '不行'], a: 1,
      why: '90 度是正方形。' },
    { q: '星星只能画一个大小吗？',
      opts: ['是', '不是'], a: 1,
      why: '参数不同大小不同。' },
    { q: '<code>fd(size)</code> 用的是参数吗？',
      opts: ['不是', '是'], a: 1,
      why: '是参数。' },
    { q: '画星星不需要循环吗？',
      opts: ['是', '不是'], a: 1,
      why: '要循环。' },
    { q: '<code>star(40)</code> 画多大的星星？',
      opts: ['<code>4</code>', '<code>40</code>'], a: 1,
      why: '传的是 40。' }
  ],

  fill: [
    { ask: '五角星走五次',
      code: 'import turtle\nfor i in range(____):\n    turtle.fd(100)\n    turtle.rt(144)',
      answers: ['5'], hint: '几个角' },
    { ask: '每次转 144 度',
      code: 'import turtle\nfor i in range(5):\n    turtle.fd(100)\n    turtle.rt(____)',
      answers: ['144'], hint: '题目里写的 144' },
    { ask: '每条边 100',
      code: 'import turtle\nfor i in range(5):\n    turtle.fd(____)\n    turtle.rt(144)',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '用金色画',
      code: 'import turtle\nturtle.color("____")\nturtle.fd(100)',
      answers: ['gold'], hint: '只要引号里的字' },
    { ask: '画完停住',
      code: 'import turtle\nturtle.fd(100)\nturtle.____()',
      answers: ['done'], hint: '四个字母' },
    { ask: '函数叫 star',
      code: 'import turtle\ndef ____(size):\n    turtle.fd(size)\nturtle.done()',
      answers: ['star'], hint: '四个字母' },
    { ask: '函数接收一个 size',
      code: 'import turtle\ndef star(____):\n    turtle.fd(size)\nturtle.done()',
      answers: ['size'], hint: '里面用到的那个词' },
    { ask: '走 size 那么远',
      code: 'import turtle\ndef star(size):\n    turtle.fd(____)\nturtle.done()',
      answers: ['size'], hint: '写参数名' },
    { ask: '画 40 的星星',
      code: 'import turtle\ndef star(size):\n    turtle.fd(size)\nstar(____)\nturtle.done()',
      answers: ['40'], hint: '题目里写的 40' },
    { ask: '画 150 的星星',
      code: 'import turtle\ndef star(size):\n    turtle.fd(size)\nstar(____)\nturtle.done()',
      answers: ['150'], hint: '题目里写的 150' }
  ],

  program: {
    title: '画一大一小两颗金色的星星',
    note: '点执行：先画一颗 40 的小星星，挪一段，再画一颗 70 的大星星。\n星星能一笔画成，靠的就是「五次、每次转 144 度」。',
    code: 'import turtle\ndef star(size):\n    turtle.color("gold")\n    turtle.width(4)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)\nstar(40)\nturtle.pu()\nturtle.fd(90)\nturtle.pd()\nstar(70)\nturtle.done()'
  }
};
