/* 第 52 课 · 随机换个颜色 —— 玫瑰鸮 */
window.LESSON_52 = {
  id: 'L52',
  no: '第 52 课',
  title: '随机换个颜色',
  desc: '随机数挑颜色',
  animal: 'roseowl',

  teach: {
    pages: [
      {
        t: '随机数也能挑颜色',
        p: [
          '上一课用随机数当长度、当半径 —— 那都是<b>数字</b>。',
          '颜色是文字，不能直接拿去随机。怎么办？',
          '<b>抽一个编号，再用 if 一路对应下去。</b>这是「随机 + 对应」的经典组合。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="24" y="20" width="60" height="36" rx="8" fill="#fff6cf" stroke="#e8a600" stroke-width="2.5"/>
      <text x="46" y="44" font-size="13" font-weight="900" fill="#b37f00">n</text>
      <text x="96" y="44" font-size="14" font-weight="900" fill="#c03a34">→</text>
      <circle cx="140" cy="38" r="13" fill="#e5322d"/>
      <circle cx="176" cy="38" r="13" fill="#1e6fd9"/>
      <circle cx="212" cy="38" r="13" fill="#3ea62d"/>
      <circle cx="248" cy="38" r="13" fill="#f08c00"/>
      <text x="24" y="82" font-size="10.5" font-weight="700" fill="#78907c">抽到 1/2/3/4，分别对应四种颜色</text>
    </svg>`,
        note: '抽一个编号，用 if 对应到颜色'
      },
      {
        t: '套路：抽编号 + if 一路对应',
        p: [
          '<b>① <code>n = random.randint(1, 4)</code></b> —— 抽一个 1~4 的编号',
          '<b>② <code>if n == 1: color("red")</code></b> —— 1 号是红',
          '<b>③ <code>elif n == 2: ...</code></b> —— 2 号是蓝',
          '最后用 <code>else</code> 兜住 4 号。<b>这就是「用编号查表」。</b>'
        ],
        tip: '颜色不能随机，但编号可以 —— 用编号去查颜色。'
      },
      {
        t: '关键：范围写几，就要有几路',
        p: [
          '<code>randint(1, 4)</code> 会抽到 <b>1、2、3、4</b> 四种可能。',
          '那下面就必须有 <b>1、2、3 三路 if/elif，加一个 else</b> —— 正好四种。',
          '如果只写了两路（1、2）+ else，那 3 和 4 都会跑进 else，<b>变成只有三种颜色</b>。',
          '<b>少写一路不会报错，只是颜色重复了 —— 又一个「不报错的错」。</b>'
        ],
        tip: '数一数：抽几个数，就要对应几路。'
      },
      {
        t: '想每圈都变？写进循环里',
        p: [
          '这是颜色随机的关键位置问题：',
          '<b>写在循环外面</b> → 只抽一次 → 整幅画一个颜色',
          '<b>写在循环里面</b> → 每圈抽一次 → 每画一笔换一个色',
          '和之前学的「randint 位置」是同一个道理。'
        ],
        tip: '「每次都不一样」= 写进循环里。'
      },
      {
        t: '为什么需要 else 兜底',
        p: [
          '如果你写 <code>if n == 1</code>、<code>elif n == 2</code>、<code>elif n == 3</code>，<b>没有 else</b>：',
          '抽到 4 时，一条都不成立 → <b>颜色根本没设</b> → 用上一次的颜色（或默认黑色）。',
          '所以最后一定要有 <code>else</code>，把「剩下的」兜住。',
          '<b>兜底是防御性编程的好习惯。</b>'
        ],
        tip: '哪怕只是 <code>else: color("black")</code>，也比没有强。'
      },
      {
        t: '这个套路的用处',
        p: [
          '「抽编号 + 查表」能解决一大类问题：',
          '<b>随机挑一种水果</b>　<b>随机挑一句话</b>　<b>随机挑一个图形</b>',
          '后面第 88 课的「随机换个颜色」、第 90 课的「猜水果」，全是这个思路。',
          '<b>只要选项是「有限的几种」，就用编号 + if。</b>'
        ],
        tip: '选项有限 → 编号 + if；选项连续 → 直接用随机数。'
      }
    ]
  },

  walk: {
    lead: '这段程序十四行：抽一个 1~4 的数，用 if 一路对应到四种颜色，然后画个圆。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nn = random.randint(1, 4)\nif n == 1:\n    turtle.color("red")\nelif n == 2:\n    turtle.color("blue")\nelif n == 3:\n    turtle.color("green")\nelse:\n    turtle.color("orange")\nprint("抽到了", n)\nturtle.circle(50)\nturtle.done()',
        note: '结构很清楚：<b>抽编号 → 四路对应 → 画圆</b>。'
      },
      {
        t: '第 3 行：抽一个编号',
        code: 'n = random.randint(1, 4)',
        note: '抽 1~4（<b>两头都包含</b>）。这个数决定了用哪种颜色。'
      },
      {
        t: '第 4~13 行：四路对应',
        code: 'if n == 1:\n    turtle.color("red")',
        note: '抽到 1 → 红。<b>后面三路分别对应 2、3、4</b>，用的是 <code>elif</code>，最后 <code>else</code> 兜住 orange。',
        tip: '注意每一路里都只有一行，缩进四格。'
      },
      {
        t: '最后三行：印出来，画圆，收尾',
        code: 'print("抽到了", n)\nturtle.circle(50)\nturtle.done()',
        note: '先印出抽到了几（<b>方便你核对</b>），再画一个固定大小的圆 —— 颜色就是刚才定下来的那个。'
      }
    ]
  },

  tf: [
    { q: '用随机数挑颜色，就是先抽一个数，再用 if 一路对应下去。', a: true,
      why: '抽数 → 判断 → 设颜色。' },
    { q: '<code>randint(1, 4)</code> 下面就要有 4 路（1、2、3 加 else）。', a: true,
      why: '四种颜色四路。' },
    { q: '范围写 1 到 3，却写了 4 路判断，也没关系。', a: false,
      why: '多出来的那路永远走不到。' },
    { q: '想让每一圈颜色都变，要把 <code>randint</code> 写在循环里面。', a: true,
      why: '每圈都抽一次。' },
    { q: '<code>randint</code> 写在循环外面，每圈抽到的数都一样。', a: true,
      why: '只抽了一次。' },
    { q: 'if / elif / else 一次只会走一条。', a: true,
      why: '中了就跳过后面。' },
    { q: '范围是 1 到 4 的时候，可能抽到 5。', a: false,
      why: '抽不到，两头都在范围内。' },
    { q: '同一段程序每次运行，颜色可能不同。', a: true,
      why: '随机嘛。' },
    { q: '<code>turtle.color(...)</code> 写在 else 里，是抽到 1 的时候用的。', a: false,
      why: 'else 是前面几条都不中时用的。' },
    { q: '随机颜色不能用来画圆。', a: false,
      why: '能，颜色和画什么图形无关。' }
  ],

  mc: [
    { q: '用随机数挑颜色，思路是什么？',
      opts: ['先抽一个数，再 if 对应', '直接写颜色名'], a: 0,
      why: '抽数再判断。' },
    { q: '<code>randint(1, 4)</code> 下面要写几路？',
      opts: ['2 路', '4 路'], a: 1,
      why: '四种颜色。' },
    { q: '想让每圈颜色都变，<code>randint</code> 写在哪里？',
      opts: ['循环里面', '循环外面'], a: 0,
      why: '每圈都要重新抽。' },
    { q: '<code>randint</code> 写在循环外面会怎样？',
      opts: ['每圈一样', '每圈都变'], a: 0,
      why: '只抽了一次。' },
    { q: 'if / elif / else 一次走几条？',
      opts: ['全部', '一条'], a: 1,
      why: '只走一条。' },
    { q: '抽到 2 时，走哪一条？',
      opts: ['<code>elif n == 2</code>', '<code>if n == 1</code>'], a: 0,
      why: '对上哪条就走哪条。' },
    { q: '范围是 1 到 4，会抽到 5 吗？',
      opts: ['不会', '会'], a: 0,
      why: '抽不到。' },
    { q: '每次运行，颜色一样吗？',
      opts: ['一样', '可能不同'], a: 1,
      why: '随机的。' },
    { q: '<code>else</code> 在判断里管什么？',
      opts: ['剩下的所有情况', '第一条'], a: 0,
      why: '管剩下的。' },
    { q: '随机颜色能用来画圆吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' }
  ],

  fill: [
    { ask: '抽到 4 就用黄色',
      code: 'import random\nimport turtle\nn = random.randint(1, 4)\nif n == 1:\n    turtle.color("red")\nelif n == 2:\n    turtle.color("blue")\nelif n == 3:\n    turtle.color("green")\nelse:\n    turtle.color(____)\nturtle.fd(80)\nturtle.done()',
      answers: ['"yellow"'], hint: '连引号一起写' },
    { ask: '四种颜色',
      code: 'import random\nimport turtle\nn = random.randint(1, ____)\nif n == 1:\n    turtle.color("red")\nelif n == 2:\n    turtle.color("blue")\nelif n == 3:\n    turtle.color("green")\nelse:\n    turtle.color("yellow")\nturtle.fd(80)\nturtle.done()',
      answers: ['4'], hint: '几种颜色' },
    { ask: '抽一个随机整数',
      code: 'import random\nimport turtle\nn = random.____(1, 4)\nif n == 1:\n    turtle.color("red")\nelse:\n    turtle.color("blue")\nturtle.fd(80)\nturtle.done()',
      answers: ['randint'], hint: '七个字母' },
    { ask: '抽到 1 就用红色',
      code: 'import random\nimport turtle\nn = random.randint(1, 4)\nif n == 1:\n    turtle.color(____)\nelif n == 2:\n    turtle.color("blue")\nelse:\n    turtle.color("green")\nturtle.fd(80)\nturtle.done()',
      answers: ['"red"'], hint: '连引号一起写' },
    { ask: '用抽到的颜色画 80 步',
      code: 'import random\nimport turtle\nn = random.randint(1, 4)\nif n == 1:\n    turtle.color("red")\nelif n == 2:\n    turtle.color("blue")\nelse:\n    turtle.color("green")\nturtle.____(80)\nturtle.done()',
      answers: ['fd'], hint: '往前走的缩写' },
    { ask: '点的大小 30',
      code: 'import random\nimport turtle\nn = random.randint(1, 3)\nif n == 1:\n    turtle.color("red")\nelif n == 2:\n    turtle.color("blue")\nelse:\n    turtle.color("green")\nturtle.dot(____)\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '半径 40',
      code: 'import random\nimport turtle\nn = random.randint(1, 3)\nif n == 1:\n    turtle.color("red")\nelif n == 2:\n    turtle.color("blue")\nelse:\n    turtle.color("green")\nturtle.circle(____)\nturtle.done()',
      answers: ['40'], hint: '题目里写的 40' },
    { ask: '画四个圆，每个圆随机挑一种颜色',
      code: 'import random\nimport turtle\nfor i in range(4):\n    n = random.randint(1, 3)\n    if n == 1:\n        turtle.color("red")\n    elif n == 2:\n        turtle.color("blue")\n    else:\n        turtle.color("green")\n    turtle.circle(____)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '屏幕出现 颜色是 抽到的那种',
      code: 'import random\nn = random.randint(1, 3)\nif n == 1:\n    c = "red"\nelif n == 2:\n    c = "blue"\nelse:\n    c = "green"\nprint("颜色是", ____)',
      answers: ['c'], hint: '颜色装在哪个盒子' },
    { ask: '补上第二路判断',
      code: 'import random\nn = random.randint(1, 4)\nif n == 1:\n    c = "red"\n____ n == 2:\n    c = "blue"\nelse:\n    c = "green"\nprint(c)',
      answers: ['elif'], hint: '四个字母，否则如果' }
  ],

  program: {
    title: '抽一个数决定颜色，再画个圆',
    note: '看重点：抽到 1 是红、2 是蓝、3 是绿、4 是橙色。每次执行抽到的数都可能不同，圆就换个颜色。想每次都看到同一种，就多按几次直到抽中你要的那个。',
    code: 'import random\nimport turtle\nn = random.randint(1, 4)\nif n == 1:\n    turtle.color("red")\nelif n == 2:\n    turtle.color("blue")\nelif n == 3:\n    turtle.color("green")\nelse:\n    turtle.color("orange")\nprint("抽到了", n)\nturtle.circle(50)\nturtle.done()'
  }
};
