/* 游戏篇 第 8 课 · 一步走多远 —— 全局第 68 课 */
window.LESSON_68 = {
  id: 'L68',
  g: 68,
  no: '游戏篇 第 8 课',
  title: '一步走多远',
  desc: '步长装进盒子',
  animal: 'frog',

  teach: {
    pages: [
      {
        t: '想把 40 改成 60，改几处',
        p: [
          '上一课四个函数里都写着 <code>fd(40)</code>。',
          '现在想让海龟走快一点，步子大一些 —— <b>难道要改四个地方？</b>',
          '麻烦，而且容易漏改一个，变成「往上走 60、往左走 40」的怪现象。'
        ],
        tip: '同一个数字出现在很多地方，就该收进盒子。'
      },
      {
        t: '办法：步长装进盒子',
        p: [
          '<code>n = 40</code> —— 把步长装进一个叫 n 的盒子。',
          '四个函数里全都写 <code>turtle.fd(n)</code>，<b>不再写死 40</b>。',
          '这样就变成「<b>一个盒子管四个方向</b>」。'
        ],
        demo: `<svg viewBox="0 0 320 110">
      <rect x="120" y="16" width="80" height="40" rx="8" fill="#fff6cf" stroke="#e8a600" stroke-width="2.5"/>
      <text x="140" y="42" font-size="13" font-weight="900" fill="#b37f00">n = 40</text>
      <path d="M160 60 V76 M160 76 H60 V92 M160 76 H260 V92" fill="none" stroke="#a8b8a6" stroke-width="2.5"/>
      <g font-size="10" font-weight="800" fill="#3f8a2f">
        <text x="34" y="106">fd(n)</text><text x="234" y="106">fd(n)</text>
      </g>
      <text x="16" y="34" font-size="10.5" font-weight="700" fill="#78907c">改一处</text>
      <text x="16" y="52" font-size="10.5" font-weight="800" fill="#c03a34">→ 四个方向全变</text>
    </svg>`,
        note: '改 40 这一处，四个方向一起变'
      },
      {
        t: '好处：改一处，全都变',
        p: [
          '想走快？把 <code>n = 40</code> 改成 <code>n = 80</code> —— <b>四个方向一起变长</b>。',
          '这就是第 16 课学过的那句话：<b>一个数字出现很多次，就把它装进变量。</b>',
          '在游戏里更有意义：<b>以后想做「难度」设置，只改这一个数就行。</b>'
        ],
        tip: '这叫「集中管理」—— 会变的数只写一处。'
      },
      {
        t: '盒子要写在定义函数之前',
        p: [
          '顺序很讲究：<b><code>n = 40</code> 一定要写在四个 <code>def</code> 前面。</b>',
          '因为函数体里用了 n，等函数<b>被调用</b>时才去读 n。<b>只要在调用前 n 已经存在就行</b>。',
          '而且 onkey 是最后才登记的 —— 所以哪怕 n 写在 def 后面、onkey 前面，也勉强能跑。',
          '<b>但为了清楚，一律写在最前面。</b>'
        ],
        tip: '顺序：先设数值，再定义函数，最后绑按键。'
      },
      {
        t: '函数能读到外面的盒子',
        p: [
          '函数里用了外面的 <code>n</code> —— 这是允许的，叫「<b>读外层变量</b>」。',
          '但注意：<b>只能读，不能改</b>。',
          '如果函数里写 <code>n = n + 10</code>，那就出问题了 —— 需要 <code>global</code>（下一课就讲）。',
          '<b>读没问题，改要声明。</b>'
        ],
        tip: '函数读外层变量安全；改外层变量必须 global。'
      },
      {
        t: '为什么这课很重要',
        p: [
          '「步长」是游戏里最容易调的东西 —— 太快玩不了，太慢没意思。',
          '把它做成一个变量，<b>就是在给自己（或玩家）留一个调节旋钮</b>。',
          '下一课更进一步：让<b>玩家自己</b>决定这个旋钮拧多大。'
        ],
        tip: '把能调的都变成变量 —— 这是好程序的习惯。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十一行：多了一行 n = 40，四个函数都改成 fd(n)。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 40\ndef right():\n    turtle.seth(0)\n    turtle.fd(n)\ndef up():\n    turtle.seth(90)\n    turtle.fd(n)\ndef left():\n    turtle.seth(180)\n    turtle.fd(n)\ndef down():\n    turtle.seth(270)\n    turtle.fd(n)\nturtle.onkey(right, "Right")\nturtle.onkey(up, "Up")\nturtle.onkey(left, "Left")\nturtle.onkey(down, "Down")\nturtle.listen()\nturtle.done()',
        note: '和上一课比，<b>只多了第 2 行</b>，并把四个 40 都换成了 n。'
      },
      {
        t: '第 2 行：步长装盒子',
        code: 'n = 40',
        note: '这一行在<b>所有 def 之前</b>执行，所以四个函数被调用时，n 早就有了。'
      },
      {
        t: '第 3~14 行：四个函数都用 n',
        code: 'def right():\n    turtle.seth(0)\n    turtle.fd(n)',
        note: '<code>fd(n)</code> —— 函数运行时才去读 n 的值。<b>这就是「改一处，四处全变」的实现方式。</b>',
        tip: '把 n 改成 80 跑一次：四个方向步子一起变大。'
      },
      {
        t: '最后七行：绑定、开听、等待',
        code: 'turtle.onkey(right, "Right")\nturtle.onkey(up, "Up")',
        note: '四条 onkey 和一次 listen，和上一课一样。注意<b>绑定的顺序和 def 的顺序无关</b>，只要名字对得上就行。'
      }
    ]
  },

  tf: [
    { q: '把步长装进盒子，四个方向都用它，改一处全都变。', a: true,
      why: '这正是变量的好处。' },
    { q: '<code>n = 40</code> 之后，<code>fd(n)</code> 就是走 40 步。', a: true,
      why: '写 n 就是取它里面的数。' },
    { q: '步长改了，所有用 n 的函数都会跟着变。', a: true,
      why: '都指向同一个盒子。' },
    { q: '每个函数里都写死数字才准确。', a: false,
      why: '改起来要改好多处。' },
    { q: '盒子名可以叫 n，也可以叫别的。', a: true,
      why: '名字随你。' },
    { q: '函数里用 n，要在函数里重新定义一次。', a: false,
      why: '外面定义好就行。' },
    { q: '<code>n = 60</code> 之后，走一步是 60。', a: true,
      why: '盒子里是 60。' },
    { q: '一个函数只能用自己定义的变量。', a: false,
      why: '外面定义的也能用。' },
    { q: '把步长改成 100，只有第一个方向变，其他不变。', a: false,
      why: '四个方向都用 n，会一起变。' },
    { q: '步长盒子要在定义函数之前就赋值好。', a: true,
      why: '不然函数里不认得。' }
  ],

  mc: [
    { q: '步长装进盒子有什么好处？',
      opts: ['改一处全都变', '程序跑得更慢'], a: 0,
      why: '省得改好多处。' },
    { q: '<code>n = 40</code> 之后 <code>fd(n)</code> 走几？',
      opts: ['40', 'n 步'], a: 0,
      why: '盒子里是 40。' },
    { q: '改了 n，所有函数都变吗？',
      opts: ['都变', '只变一个'], a: 0,
      why: '都用同一个盒子。' },
    { q: '函数里用外面的盒子，要在函数里重新定义吗？',
      opts: ['要', '不用'], a: 1,
      why: '外面定义好就行。' },
    { q: '盒子名必须是 n 吗？',
      opts: ['必须', '随便起'], a: 1,
      why: '看得懂就好。' },
    { q: '改成 <code>n = 60</code> 后走一步是几？',
      opts: ['60', '40'], a: 0,
      why: '跟着盒子走。' },
    { q: '每个函数里写死数字好吗？',
      opts: ['好', '不好，改起来麻烦'], a: 1,
      why: '难改。' },
    { q: '一个函数只能用自己定义的变量吗？',
      opts: ['是', '不是'], a: 1,
      why: '外面的也能用。' },
    { q: '步长盒子要在函数之前赋值吗？',
      opts: ['要', '不用'], a: 0,
      why: '先赋值再用。' },
    { q: '四个方向都用 n，会怎么样？',
      opts: ['四个方向步长一样', '各不相同'], a: 0,
      why: '都取同一个数。' }
  ],

  fill: [
    { ask: 'left 也走 n 步',
      code: 'import turtle\nn = 40\ndef left():\n    turtle.seth(180)\n    turtle.fd(____)\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '盒子里装 40',
      code: 'import turtle\nn = ____\ndef right():\n    turtle.seth(0)\n    turtle.fd(n)\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['40'], hint: '题目里写的 40' },
    { ask: '盒子里装 60',
      code: 'import turtle\nn = ____\ndef right():\n    turtle.seth(0)\n    turtle.fd(n)\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: 'up 也走 n 步',
      code: 'import turtle\nn = 40\ndef up():\n    turtle.seth(90)\n    turtle.fd(____)\nturtle.onkey(up, "Up")\nturtle.listen()\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '屏幕出现 走了 25 步',
      code: 'import turtle\nn = 25\ndef right():\n    turtle.seth(0)\n    turtle.fd(n)\n    print("走了", ____, "步")\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['n'], hint: '显示盒子里的数' },
    { ask: '两边都用 n',
      code: 'import turtle\nn = 40\ndef right():\n    turtle.seth(0)\n    turtle.fd(____)\ndef left():\n    turtle.seth(180)\n    turtle.fd(n)\nturtle.onkey(right, "Right")\nturtle.onkey(left, "Left")\nturtle.listen()\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '往右用红笔，但步长还是 n',
      code: 'import turtle\nn = 40\ndef right():\n    turtle.color("____")\n    turtle.seth(0)\n    turtle.fd(n)\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: 'down 也走 n 步',
      code: 'import turtle\nn = 40\ndef down():\n    turtle.seth(270)\n    turtle.fd(____)\nturtle.onkey(down, "Down")\nturtle.listen()\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '盒子里装 100',
      code: 'import turtle\nn = ____\ndef up():\n    turtle.seth(90)\n    turtle.fd(n)\nturtle.onkey(up, "Up")\nturtle.listen()\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '点大小 10',
      code: 'import turtle\nn = 40\ndef right():\n    turtle.seth(0)\n    turtle.fd(n)\n    turtle.dot(____)\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['10'], hint: '题目里写的 10' }
  ],

  program: {
    title: '步长装进 n = 40，四个方向共用',
    note: '执行后出现四个方向键。走一步都是 40 步。想让它走快点？把首行 n = 40 改成 n = 80 再执行一次 —— 四个方向一起变长。',
    code: 'import turtle\nn = 40\ndef right():\n    turtle.seth(0)\n    turtle.fd(n)\ndef up():\n    turtle.seth(90)\n    turtle.fd(n)\ndef left():\n    turtle.seth(180)\n    turtle.fd(n)\ndef down():\n    turtle.seth(270)\n    turtle.fd(n)\nturtle.onkey(right, "Right")\nturtle.onkey(up, "Up")\nturtle.onkey(left, "Left")\nturtle.onkey(down, "Down")\nturtle.listen()\nturtle.done()'
  }
};
