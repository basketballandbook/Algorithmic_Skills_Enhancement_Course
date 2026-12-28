/* 第 18 课 · 盒子里的东西会变 —— 小绵羊 */
window.LESSON_18 = {
  id: 'L18',
  no: '第 18 课',
  title: '盒子里的东西会变',
  desc: '重新赋值 / 盒子 + 数字',
  animal: 'sheep',

  teach: {
    pages: [
      {
        t: '盒子里的东西不是定死的',
        p: [
          '「变量」这个名字就说明了 —— 里面的东西<b>会变</b>。',
          '你随时可以再写一次赋值，把盒子里的旧东西<b>换掉</b>。',
          '<code>x = 10</code>，然后 <code>x = 20</code> —— 第二次赋值之后，盒子里就是 20 了。'
        ],
        demo: `<svg viewBox="0 0 320 110">
      <rect x="30" y="20" width="90" height="44" rx="8" fill="#f2f2f2" stroke="#bdbdbd" stroke-width="2"/>
      <text x="46" y="40" font-size="10.5" font-weight="700" fill="#8a8a8a">x 以前</text>
      <text x="58" y="58" font-size="14" font-weight="900" fill="#8a8a8a">10</text>
      <text x="132" y="50" font-size="16" font-weight="900" fill="#c03a34">→</text>
      <rect x="168" y="20" width="90" height="44" rx="8" fill="#eaf8e3" stroke="#5fb84a" stroke-width="2.5"/>
      <text x="184" y="40" font-size="10.5" font-weight="700" fill="#3f8a2f">x 现在</text>
      <text x="196" y="58" font-size="14" font-weight="900" fill="#3f8a2f">20</text>
      <text x="30" y="92" font-size="10.5" font-weight="700" fill="#78907c">再赋一次值，旧的 10 就被扔掉了</text>
    </svg>`,
        note: '第二次赋值后，盒子里的 10 被换成 20'
      },
      {
        t: '写法：盒子 = 新值',
        p: [
          '<code>x = 20</code> —— 把 20 装进去，原来那个 10 <b>就被扔掉了</b>。',
          '所以<b>「现在盒子里是什么」，只看最后一次赋值。</b>',
          '前面赋过几次值都不重要，只有最后那一次算数。'
        ],
        tip: '想知道盒子里现在是什么，就往上找最近的那一次赋值。'
      },
      {
        t: '常用写法：x = x + 5',
        p: [
          '这句看起来很奇怪 —— 左边和右边都有 x，怎么可能成立？',
          '把它读成：「<b>把盒子里的数拿出来，加 5，再装回这个盒子</b>」。',
          '所以 x 原来是 10，执行完就变成 15。<b>这是「给自己加一点」的标准写法。</b>'
        ],
        tip: '计分、连对次数、走了几步 —— 全靠这一句。'
      },
      {
        t: '坑：等号不是「等于」',
        p: [
          '在数学里 <code>x = x + 1</code> 是不成立的。但在 Python 里它是<b>赋值</b>：',
          '<b>一个等号 = 装进</b>　　<b>两个等号 == 才表示「相等」</b>',
          '所以写 <code>if x == 10:</code> 是「如果 x 等于 10」，而 <code>x = 10</code> 是「把 10 装进 x」。'
        ],
        tip: '判断相等用两个等号，后面「做判断」那一章会大量用到。'
      },
      {
        t: '执行顺序：先算右边，再装左边',
        p: [
          '<code>x = x + 5</code> 实际分两步：',
          '<b>①</b> 先算右边：取出 x 的值，加 5',
          '<b>②</b> 再把结果装回 x',
          '所以右边用的是「旧值」，装进去的是「新值」。左边永远不会先算。'
        ],
        tip: '顺序别记反：右算完才轮到左。'
      },
      {
        t: '这就是计数器的雏形',
        p: [
          '后面做游戏时，「得分加一分」就是 <code>score = score + 1</code>。',
          '「走了几步」就是 <code>ci = ci + 1</code>。',
          '你现在学的这一句，是后面几十课都要用的基石。'
        ],
        tip: '记住这个句式：盒子 = 盒子 + 一点点。'
      }
    ]
  },

  walk: {
    lead: '这段程序六行：盒子 n 先装 50，画一段，再加 50，再画一段。同一个盒子，两次用的值不一样。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 50\nturtle.fd(n)\nn = n + 50\nturtle.fd(n)\nprint("现在 n 是", n)\nturtle.done()',
        note: '注意中间那句 <code>n = n + 50</code> —— 它就是「盒子里的数变大了」的原因。'
      },
      {
        t: '第 2、3 行：装 50，走 50',
        code: 'n = 50\nturtle.fd(n)',
        note: '盒子里是 50，所以 <code>fd(n)</code> 走 50 步，画出一段短线。'
      },
      {
        t: '第 4、5 行：加 50，再走',
        code: 'n = n + 50\nturtle.fd(n)',
        note: '<code>n = n + 50</code> 之后盒子里变成 100，所以第二次 <code>fd(n)</code> 走了 100 步。<b>同一个 n，两次的值不一样。</b>',
        tip: '把 + 50 改成 + 0 试试，两段就一样长了。'
      },
      {
        t: '最后两行：报一下现在的值',
        code: 'print("现在 n 是", n)\nturtle.done()',
        note: '屏幕上会显示「现在 n 是 100」。<b>逗号隔开两样东西</b>，自动带空格。最后 done() 停住窗口。'
      }
    ]
  },

  tf: [
    { q: '<code>x = 10</code> 之后再写 <code>x = 20</code>，x 里最后是 20。', a: true,
      why: '后写的覆盖先写的。' },
    { q: '第二次给盒子赋值时，旧的那个值会被扔掉。', a: true,
      why: '一个盒子同时只能装一样东西。' },
    { q: '<code>x = x + 5</code> 的意思是“给自己加 5”。', a: true,
      why: '右边先算出来，再装回左边的盒子。' },
    { q: '程序里的 <code>=</code> 读作“等于”。', a: false,
      why: '读作“装进”。判断相等要用两个等号。' },
    { q: '<code>x = 10</code> 之后再写 <code>x = x + 10</code>，x 还是 10。', a: false,
      why: '会变成 20。右边先算出 10 + 10。' },
    { q: '<code>x = 20</code> 之后写 <code>x = x + 30</code>，x 变成 50。', a: true,
      why: '20 + 30 = 50。' },
    { q: '一个盒子里的值可以改很多次。', a: true,
      why: '想改几次改几次。' },
    { q: '<code>x = 5</code> 之后写 <code>x = 8</code>，屏幕显示 x 是 13。', a: false,
      why: '是 8，不是 13。后写的直接覆盖。' },
    { q: '<code>n = 40</code> 之后写 <code>n = n + 60</code>，n 变成 100。', a: true,
      why: '40 + 60 = 100。' },
    { q: '盒子里的值一旦定了就再也不能改。', a: false,
      why: '随时可以改，这正是变量的用处。' }
  ],

  mc: [
    { q: '<code>x = 10</code> 再写 <code>x = 20</code>，x 里是几？',
      opts: ['20', '10'], a: 0,
      why: '后写的覆盖先写的。' },
    { q: '程序里的 <code>=</code> 应该读作什么？',
      opts: ['等于', '装进'], a: 1,
      why: '读作“装进”，是赋值。' },
    { q: '<code>x = x + 5</code> 是什么意思？',
      opts: ['给自己加 5', '判断 x 是不是 5'], a: 0,
      why: '右边算出来再装回去。' },
    { q: '<code>x = 20</code> 之后 <code>x = x + 30</code>，x 是几？',
      opts: ['50', '20'], a: 0,
      why: '20 + 30 = 50。' },
    { q: '第二次给盒子赋值，旧的值会怎么样？',
      opts: ['留下来两个', '被扔掉'], a: 1,
      why: '一个盒子只装一样东西。' },
    { q: '<code>x = 5</code> 再写 <code>x = 8</code>，x 是几？',
      opts: ['13', '8'], a: 1,
      why: '是 8，后写的直接覆盖。' },
    { q: '一个盒子的值能改几次？',
      opts: ['想改几次都行', '只能改一次'], a: 0,
      why: '随便改。' },
    { q: '<code>n = 40</code> 之后 <code>n = n + 60</code>，n 是几？',
      opts: ['100', '40'], a: 0,
      why: '40 + 60 = 100。' },
    { q: '下面哪句是“给自己加 10”？',
      opts: ['<code>x = x + 10</code>', '<code>x = 10</code>'], a: 0,
      why: '前面那句是加，后面那句是直接换成 10。' },
    { q: '盒子里的值定了之后……',
      opts: ['不能再改', '还能再改'], a: 1,
      why: '随时能改。' }
  ],

  fill: [
    { ask: '先装 10，再换成 20，显示出来',
      code: 'x = 10\nx = ____\nprint(x)',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '先装 10，再换成 20，显示出来',
      code: 'x = 10\n____ = 20\nprint(x)',
      answers: ['x'], hint: '要改的是哪个盒子' },
    { ask: '先装 5，再换成 8，显示出来',
      code: 'x = 5\nx = 8\nprint(____)',
      answers: ['x'], hint: '显示盒子里的数，写盒子名' },
    { ask: '盒子换成 120 之后，走 120 步',
      code: 'import turtle\nn = 50\nn = 120\nturtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '盒子里最后是 70，显示出来',
      code: 'r = 30\nr = 70\nprint(____)',
      answers: ['r'], hint: '写盒子名' },
    { ask: '显示 15，需要给自己加多少',
      code: 'x = 10\nx = x + ____\nprint(x)',
      answers: ['5'], hint: '10 再加多少才是 15' },
    { ask: '显示 50',
      code: 'x = 20\nx = x + 30\nprint(____)',
      answers: ['x'], hint: '写盒子名' },
    { ask: '盒子加完之后是 100，用它走 100 步',
      code: 'import turtle\nn = 40\nn = n + 60\nturtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '显示 50，需要给自己加多少',
      code: 'r = 20\nr = r + ____\nprint(r)',
      answers: ['30'], hint: '20 再加多少才是 50' },
    { ask: '显示 40，需要减掉多少',
      code: 'x = 100\nx = x - ____\nprint(x)',
      answers: ['60'], hint: '100 减多少才是 40' }
  ],

  program: {
    title: '盒子 n 先装 50，画一段，再加 50，再画一段',
    note: '看重点：第一段走 50，第二段走 100。同一个盒子 n，两次用的时候值不一样 —— 因为中间那一句 n = n + 50 把它改大了。',
    code: 'import turtle\nn = 50\nturtle.fd(n)\nn = n + 50\nturtle.fd(n)\nprint("现在 n 是", n)\nturtle.done()'
  }
};
