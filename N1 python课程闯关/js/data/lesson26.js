/* 第 26 课 · 你挑什么颜色就画什么色 —— 小羊驼 */
window.LESSON_26 = {
  id: 'L26',
  no: '第 26 课',
  title: '你挑什么颜色就画什么色',
  desc: 'input 收颜色名',
  animal: 'alpaca',

  teach: {
    pages: [
      {
        t: '长度能问，颜色也能问',
        p: [
          '上一课问了「多长」。那能不能问「什么颜色」？',
          '能，而且更简单 —— 因为<b>颜色名本来就是文字</b>。',
          '上一课要套 <code>int</code>，这一课<b>反而不能套</b>。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <path d="M40 34 H280" stroke="#e5322d" stroke-width="6" stroke-linecap="round"/>
      <path d="M40 60 H280" stroke="#3ea62d" stroke-width="6" stroke-linecap="round"/>
      <path d="M40 86 H280" stroke="#1e6fd9" stroke-width="6" stroke-linecap="round"/>
      <text x="240" y="26" font-size="10.5" font-weight="700" fill="#78907c">同一个程序</text>
    </svg>`,
        note: '同一段程序，输入 red / green / blue 就画三种颜色'
      },
      {
        t: '写法：c = input("颜色：")',
        p: [
          '<code>c = input("颜色：")</code> —— <b>注意这里没有 int</b>。',
          '你打 red，盒子里就是文字 "red"。',
          '因为颜色名就是文字，本来就不需要转换。'
        ],
        tip: '套了 int 就会报错，因为 "red" 不是数字。'
      },
      {
        t: '收到之后直接交给画笔',
        p: [
          '<code>turtle.color(c)</code> —— 盒子里的文字直接当颜色名用。',
          '这和写 <code>turtle.color("red")</code> 效果完全一样，只是颜色变成了「用户决定」。',
          '所以同一段程序，换一个输入就是另一种配色。'
        ],
        tip: '变量和直接写文字，在这里是等价的。'
      },
      {
        t: '什么时候套 int，什么时候不套',
        p: [
          '<b>要数字 → 套 int</b>：长度、步数、年龄、题数。',
          '<b>要文字 → 不套</b>：颜色、名字、水果名、答案。',
          '判断方法很简单：<b>后面再拿它去算数吗？</b>要算 → 套；只显示或比较文字 → 不套。'
        ],
        tip: '判断题最爱考这一条：问颜色要不要 int？不要。'
      },
      {
        t: '坑：颜色名打错了会报错',
        p: [
          '如果用户输入 <code>红色</code> 或 <code>redd</code>，程序会报错 —— 因为电脑不认识这个词。',
          '想让程序更友好，可以判断一下：<code>if c == "red" or c == "blue":</code> 之类。',
          '现在只要知道：<b>输入的内容必须和电脑期待的一致。</b>'
        ],
        tip: '这和第 15 课「文字比较要完全一样」是同一个道理。'
      },
      {
        t: '两种输入套路，看你要什么',
        p: [
          '<b>输入数字 → 拿去做运算</b>：<code>int(input(...))</code> + <code>fd(n * 2)</code>',
          '<b>输入文字 → 拿去当参数</b>：<code>input(...)</code> + <code>color(c)</code>',
          '游戏里两种都常用：问「猜几」要数字，问「猜什么水果」要文字。'
        ],
        tip: '先想清楚「这个答案要不要拿来算」，再决定套不套 int。'
      }
    ]
  },

  walk: {
    lead: '这段程序七行：问你要什么颜色，就用那个颜色画两条线。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nc = input("颜色：")\nprint("颜色是" + c)\nturtle.color(c)\nturtle.fd(100)\nturtle.rt(90)\nturtle.fd(60)\nturtle.done()',
        note: '第 2 行问颜色（<b>没有 int</b>），第 4 行直接用，最后画两条垂直的线段。'
      },
      {
        t: '第 2 行：问颜色，不套 int',
        code: 'c = input("颜色：")',
        note: '和上一课对比：这里<b>故意不写 int</b>。因为你打的是 red 这种文字，套 int 反而会报错。',
        tip: '网页里预填了 red，你可以改成 blue 或 green 再跑。'
      },
      {
        t: '第 3、4 行：先拼一句话，再设颜色',
        code: 'print("颜色是" + c)\nturtle.color(c)',
        note: '第一句是<b>文字拼接</b>（两边都是文字，所以能拼），显示「颜色是red」。第二句把 c 直接当颜色名交给画笔。'
      },
      {
        t: '最后四行：画两条线，收尾',
        code: 'turtle.fd(100)\nturtle.rt(90)\nturtle.fd(60)\nturtle.done()',
        note: '走 100、转 90 度、再走 60，成一个直角。两条线都用用户选的颜色。<b>换输入就换颜色，代码一行不用改。</b>'
      }
    ]
  },

  tf: [
    { q: '<code>c = input("颜色：")</code> 收到的颜色名是文字。', a: true,
      why: 'input 收到的一律是文字。' },
    { q: '收颜色的时候要套 <code>int()</code>。', a: false,
      why: '颜色是文字，套 int 会报错。' },
    { q: '<code>turtle.color(c)</code> 会用盒子里的颜色名换色。', a: true,
      why: '写 c 就是取它里面的文字。' },
    { q: '颜色名拼错了，程序会报错。', a: true,
      why: '海龟不认识那个词。' },
    { q: '输入 red 和输入 blue，画出来的颜色是一样的。', a: false,
      why: '输入不同，颜色当然不同。' },
    { q: '一个程序里可以输入好几次颜色。', a: true,
      why: '想问几次问几次。' },
    { q: 'input 收到的颜色名还要自己再加一对引号才能用。', a: false,
      why: '收到的本来就是文字，不用再加。' },
    { q: '<code>print("颜色是" + c)</code> 会把颜色名接在后面显示。', a: true,
      why: '文字拼文字。' },
    { q: '同一个小程序，输入不同，画出来的结果就不同。', a: true,
      why: '这正是 input 的用处。' },
    { q: 'input 收颜色时，括号里必须写上颜色名。', a: false,
      why: '括号里是提示语，写“颜色：”就行。' }
  ],

  mc: [
    { q: '想让用户挑颜色，写哪句？',
      opts: ['<code>c = input("颜色：")</code>', '<code>c = int(input("颜色："))</code>'], a: 0,
      why: '颜色是文字，不套 int。' },
    { q: '颜色名要不要套 int？',
      opts: ['要', '不要'], a: 1,
      why: '套了会报错。' },
    { q: '<code>turtle.color(c)</code> 里的 c 是什么？',
      opts: ['盒子里的颜色名', '字母 c'], a: 0,
      why: '写盒子名就是取里面的东西。' },
    { q: '输入 red，画出来是什么颜色？',
      opts: ['黑色', '红色'], a: 1,
      why: 'red 是红色。' },
    { q: '颜色名拼错了会怎样？',
      opts: ['报错', '自动变黑色'], a: 0,
      why: '海龟不认识那个词。' },
    { q: '能不能先问颜色，再问粗细？',
      opts: ['不能', '能'], a: 1,
      why: '想问几样问几样。' },
    { q: '<code>print("颜色是" + c)</code> 显示什么？',
      opts: ['颜色是 c', '颜色是 red'], a: 1,
      why: 'c 会被换成它里面的文字。' },
    { q: '收颜色的 input 要加 int 吗？',
      opts: ['不要', '要'], a: 0,
      why: '不要，颜色是文字，加了 int 反而会出错。' },
    { q: '输入不同，结果会不同吗？',
      opts: ['不会', '会'], a: 1,
      why: '会，这正是 input 的意思。' },
    { q: 'input 括号里的“颜色：”是什么？',
      opts: ['提示语', '默认颜色'], a: 0,
      why: '只是显示给人看的。' }
  ],

  fill: [
    { ask: '输入 red 就画红线',
      code: 'import turtle\nc = input("颜色：")\nturtle.color(____)\nturtle.fd(80)\nturtle.done()',
      answers: ['c'], hint: '写盒子名' },
    { ask: '停下来问你颜色',
      code: 'import turtle\nc = ____("颜色：")\nturtle.color(c)\nturtle.fd(80)\nturtle.done()',
      answers: ['input'], hint: '问话那个词' },
    { ask: '用选的颜色画',
      code: 'import turtle\nc = input("颜色：")\nturtle.____(c)\nturtle.fd(80)\nturtle.done()',
      answers: ['color'], hint: '换颜色那个词' },
    { ask: '屏幕出现 颜色是 red',
      code: 'import turtle\nc = input("颜色：")\nprint("颜色是" + ____)\nturtle.color(c)\nturtle.fd(80)\nturtle.done()',
      answers: ['c'], hint: '接上哪个盒子' },
    { ask: '输入颜色，画半径 50 的圆',
      code: 'import turtle\nc = input("颜色：")\nturtle.color(c)\nturtle.circle(____)\nturtle.done()',
      answers: ['50'], hint: '题目里写的 50' },
    { ask: '输入两个颜色，画两段',
      code: 'import turtle\na = input("第一个颜色：")\nb = input("第二个颜色：")\nturtle.color(a)\nturtle.fd(60)\nturtle.color(____)\nturtle.fd(60)\nturtle.done()',
      answers: ['b'], hint: '第二段用哪个盒子' },
    { ask: '输入三个颜色，画三段',
      code: 'import turtle\na = input("第一个：")\nb = input("第二个：")\nc = input("第三个：")\nturtle.color(a)\nturtle.fd(40)\nturtle.color(b)\nturtle.fd(40)\nturtle.color(____)\nturtle.fd(40)\nturtle.done()',
      answers: ['c'], hint: '第三段用哪个盒子' },
    { ask: '输入颜色和粗细',
      code: 'import turtle\nc = input("颜色：")\nw = int(input("多粗？"))\nturtle.color(c)\nturtle.width(____)\nturtle.fd(80)\nturtle.done()',
      answers: ['w'], hint: '粗细用哪个盒子' },
    { ask: '输入颜色和长度',
      code: 'import turtle\nc = input("颜色：")\nn = int(input("多长？"))\nturtle.color(c)\nturtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '长度用哪个盒子' },
    { ask: '输入颜色，点一个大小 30 的点',
      code: 'import turtle\nc = input("颜色：")\nturtle.color(c)\nturtle.dot(____)\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' }
  ],

  program: {
    title: '问你要什么颜色，就用那个颜色画',
    note: '看重点：执行的时候弹出输入框（预填 red）。把 red 改成 blue、green、orange 再执行一次，同一段程序画出来的颜色就变了 —— 这就是“一个程序，输入不同，结果就不同”。',
    inputs: ['red'],
    code: 'import turtle\nc = input("颜色：")\nprint("颜色是" + c)\nturtle.color(c)\nturtle.fd(100)\nturtle.rt(90)\nturtle.fd(60)\nturtle.done()'
  }
};
