/* 第 54 课 · 随机换个大小 —— 梅子狐 */
window.LESSON_54 = {
  id: 'L54',
  no: '第 54 课',
  title: '随机换个大小',
  desc: '随机长度 / 半径 / 粗细',
  animal: 'plumfox',

  teach: {
    pages: [
      {
        t: '大小也能随机',
        p: [
          '颜色、位置都随机过了，还剩什么？<b>大小。</b>',
          '而且不止大小 —— 长度、半径、点的大小、粗细、<b>连角度</b>都能塞随机数。',
          '凡是要填数字的地方，都可以换成 <code>random.randint(...)</code>。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <path d="M40 74 H110" stroke="#3f8a2f" stroke-width="2" stroke-linecap="round"/>
      <path d="M40 46 H170" stroke="#3f8a2f" stroke-width="7" stroke-linecap="round"/>
      <path d="M40 22 H230" stroke="#3f8a2f" stroke-width="13" stroke-linecap="round"/>
      <text x="248" y="30" font-size="10" font-weight="700" fill="#78907c">随机长短</text>
      <text x="248" y="54" font-size="10" font-weight="700" fill="#78907c">随机粗细</text>
    </svg>`,
        note: '长度和粗细都可以随机'
      },
      {
        t: '能随机的五个地方',
        p: [
          '<b>步数</b>：<code>fd(random.randint(30, 100))</code>',
          '<b>半径</b>：<code>circle(random.randint(20, 60))</code>',
          '<b>点大小</b>：<code>dot(random.randint(5, 20))</code>',
          '<b>粗细</b>：<code>width(random.randint(2, 9))</code>',
          '<b>角度</b>：<code>rt(random.randint(30, 90))</code>',
          '只要那个位置原来填数字，就能换成随机。'
        ],
        tip: '角度也能随机 —— 那样连形状都变得不可预测。'
      },
      {
        t: '省一步：直接写在括号里',
        p: [
          '两种写法效果完全一样：',
          '<b>先存再用的写法</b>：<code>n = random.randint(2, 9)</code> 然后 <code>width(n)</code>',
          '<b>直接写的写法</b>：<code>width(random.randint(2, 9))</code>',
          '只用一次的话，<b>直接写更省事</b>；要用好几次，才值得先存进盒子。'
        ],
        tip: '一次性的值直接塞进去，省一个变量。'
      },
      {
        t: '还是那句：位置决定频率',
        p: [
          '<b>写在循环里</b> → 每轮重抽 → 每段都不一样',
          '<b>写在循环外</b> → 只抽一次 → 全部一样',
          '这一条从第 51 课讲到现在，还是同一个道理。',
          '<b>想「每次都变」，就写进循环。</b>'
        ],
        tip: '这是随机课的核心规律，反复考。'
      },
      {
        t: '随机过头会怎样',
        p: [
          '如果连角度都随机，画出来的就是<b>一团乱线</b>，看不出形状。',
          '所以游戏里通常是<b>「一部分随机、一部分固定」</b>：',
          '比如这一课 —— <b>长度和粗细随机，但每次还是转 90 度</b>，所以至少还像个四边形。',
          '<b>设计随机，要留一个「骨架」不变。</b>'
        ],
        tip: '全随机 = 乱；留一点固定 = 好看。'
      },
      {
        t: '这个套路的用处',
        p: [
          '<b>随机大小的星星</b>（博饼的等级）',
          '<b>随机长短的烟花</b>（第 148 课）',
          '<b>随机大小的点</b>（看图数数）',
          '只要想让画面「每次不一样又不太乱」，就用「局部随机」。'
        ],
        tip: '随机是调料，不是主菜 —— 放一点就够。'
      }
    ]
  },

  walk: {
    lead: '这段程序七行：画四段线，每段的粗细和长度都随机，但转角固定 90 度。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nfor i in range(4):\n    turtle.width(random.randint(2, 9))\n    turtle.fd(random.randint(50, 80))\n    turtle.rt(90)\nturtle.done()',
        note: '注意：<b>随机直接写在括号里</b>，没有单独的盒子变量。'
      },
      {
        t: '第 3 行：画四段',
        code: 'for i in range(4):',
        note: '四轮，每轮抽一次粗细、抽一次长度。'
      },
      {
        t: '第 4、5 行：随机粗细 + 随机长度',
        code: '    turtle.width(random.randint(2, 9))\n    turtle.fd(random.randint(50, 80))',
        note: '<b>粗细在 2~9 之间随机，长度在 50~80 之间随机。</b>两行都写在循环里，所以每段都不一样。'
      },
      {
        t: '第 6 行：转角固定，收尾',
        code: '    turtle.rt(90)',
        note: '<b>角度是固定的 90 度</b> —— 这就是那个「不变的骨架」。所以虽然长短粗细都乱，画出来还是个歪歪扭扭的四边形，不是一团乱麻。'
      }
    ]
  },

  tf: [
    { q: '长度、半径、点大小、粗细都能塞随机数。', a: true,
      why: '只要是个数字就能换。' },
    { q: '随机数可以直接写在括号里，不用先装进盒子。', a: true,
      why: '两种写法效果一样。' },
    { q: '<code>turtle.fd(random.randint(20, 150))</code> 是合法的写法。', a: true,
      why: '常见写法。' },
    { q: '随机数写在循环外面，每圈也会变。', a: false,
      why: '只抽一次，每圈都一样。' },
    { q: '角度也能用随机数决定。', a: true,
      why: 'rt(randint(...)) 也行。' },
    { q: '随机长度一定比固定长度画得好看。', a: false,
      why: '看你想画什么，没有高低。' },
    { q: '<code>turtle.width(random.randint(1, 10))</code> 能让每段粗细不同。', a: true,
      why: '放在循环里就行。' },
    { q: '一个程序里只能用一种随机，不能又要随机长度又要随机颜色。', a: false,
      why: '想几种都行。' },
    { q: '随机数只能用在 <code>fd</code> 里。', a: false,
      why: 'circle、dot、width、rt 都能用。' },
    { q: '把随机数写在括号里，和先装进盒子再用，效果一样。', a: true,
      why: '完全等价。' }
  ],

  mc: [
    { q: '随机数能用在哪些地方？',
      opts: ['长度、半径、粗细都行', '只能用在 fd'], a: 0,
      why: '只要是数字都能换。' },
    { q: '随机数可以直接写在括号里吗？',
      opts: ['可以', '不行'], a: 0,
      why: '可以，省一步。' },
    { q: '随机数写在循环外面会怎么样？',
      opts: ['每圈一样', '每圈都变'], a: 0,
      why: '只抽一次。' },
    { q: '<code>turtle.width(random.randint(1, 10))</code> 合法吗？',
      opts: ['合法', '不合法'], a: 0,
      why: '合法。' },
    { q: '角度能用随机数吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '随机长度一定比固定长度好看吗？',
      opts: ['一定', '不一定'], a: 1,
      why: '看情况。' },
    { q: '一个程序里能有几种随机？',
      opts: ['只能一种', '想几种都行'], a: 1,
      why: '随便用。' },
    { q: '<code>fd(random.randint(20, 150))</code> 和先装盒子再用，效果一样吗？',
      opts: ['一样', '不一样'], a: 0,
      why: '等价。' },
    { q: '随机数只能用在 <code>fd</code> 里吗？',
      opts: ['是', '不是'], a: 1,
      why: '都能用。' },
    { q: '想让每次运行图都不一样，随机数要写在哪里？',
      opts: ['循环里', '程序最后'], a: 0,
      why: '写在会重复的地方。' }
  ],

  fill: [
    { ask: '走 20 到 150 之间',
      code: 'import random\nimport turtle\nn = random.randint(20, 150)\nturtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '半径 10 到 60',
      code: 'import random\nimport turtle\nr = random.randint(10, 60)\nturtle.circle(____)\nturtle.done()',
      answers: ['r'], hint: '半径装在哪个盒子' },
    { ask: '点的大小 5 到 30',
      code: 'import random\nimport turtle\ns = random.randint(5, 30)\nturtle.dot(____)\nturtle.done()',
      answers: ['s'], hint: '大小装在哪个盒子' },
    { ask: '粗细 1 到 10',
      code: 'import random\nimport turtle\nw = random.randint(1, 10)\nturtle.width(____)\nturtle.fd(80)\nturtle.done()',
      answers: ['w'], hint: '粗细装在哪个盒子' },
    { ask: '抽一个随机整数',
      code: 'import random\nimport turtle\nn = random.____(20, 150)\nturtle.fd(n)\nturtle.done()',
      answers: ['randint'], hint: '七个字母' },
    { ask: '每边长 30 到 90',
      code: 'import random\nimport turtle\nfor i in range(4):\n    n = random.randint(30, 90)\n    turtle.fd(____)\n    turtle.rt(90)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '四个圆，间隔 60',
      code: 'import random\nimport turtle\nfor i in range(4):\n    r = random.randint(10, 40)\n    turtle.circle(r)\n    turtle.pu()\n    turtle.fd(____)\n    turtle.pd()\nturtle.done()',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '五个点，间隔 40',
      code: 'import random\nimport turtle\nfor i in range(5):\n    s = random.randint(5, 25)\n    turtle.dot(s)\n    turtle.pu()\n    turtle.fd(____)\n    turtle.pd()\nturtle.done()',
      answers: ['40'], hint: '题目里写的 40' },
    { ask: '画 1 到 4 条，每条 50',
      code: 'import random\nimport turtle\nn = random.randint(1, 4)\nfor i in range(n):\n    turtle.fd(____)\n    turtle.rt(90)\nturtle.done()',
      answers: ['50'], hint: '题目里写的 50' },
    { ask: '1 到 4 条',
      code: 'import random\nimport turtle\nn = random.randint(1, ____)\nprint("画", n, "条")\nfor i in range(n):\n    turtle.fd(60)\n    turtle.rt(90)\nturtle.done()',
      answers: ['4'], hint: '最多几条' }
  ],

  program: {
    title: '四段线，每段粗细和长度都随机',
    note: '看重点：random.randint 直接写在 width 和 fd 的括号里，省掉了盒子。每次点执行，四段的粗细和长短都重新抽 —— 但每段都转 90 度，所以还是能围成一个歪歪扭扭的四边形。',
    code: 'import random\nimport turtle\nfor i in range(4):\n    turtle.width(random.randint(2, 9))\n    turtle.fd(random.randint(50, 80))\n    turtle.rt(90)\nturtle.done()'
  }
};
