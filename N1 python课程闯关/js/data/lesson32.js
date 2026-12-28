/* 第 32 课 · 二选一（if-else） —— 小薄荷蛙 */
window.LESSON_32 = {
  id: 'L32',
  no: '第 32 课',
  title: '二选一',
  desc: 'if-else / 两条路必走一条',
  animal: 'mintfrog',

  teach: {
    pages: [
      {
        t: '成立的时候做了，那不成立呢？',
        p: [
          '上一课的 <code>if</code> 只管「条件成立的时候做什么」。',
          '那条件<b>不成立</b>的时候呢？上一课是「什么都不做」。',
          '可很多时候我们想「不做这个，就做那个」—— 这时候要加一个 <code>else</code>。'
        ],
        demo: `<svg viewBox="0 0 320 128">
      <rect x="16" y="12" width="288" height="104" rx="8" fill="#24302a"/>
      <text x="28" y="34" font-size="11" font-family="Consolas,monospace" fill="#8fd6ff">if n &gt; 100:</text>
      <text x="42" y="54" font-size="11" font-family="Consolas,monospace" fill="#9ad863">····画红线</text>
      <text x="28" y="78" font-size="11" font-family="Consolas,monospace" fill="#ffb3ae">else:</text>
      <text x="42" y="98" font-size="11" font-family="Consolas,monospace" fill="#9ad863">····画蓝线</text>
    </svg>`,
        note: '成立走上面，不成立走下面'
      },
      {
        t: 'else：剩下的所有情况',
        p: [
          '<code>else:</code> —— <b>后面不写条件</b>，只写一个冒号。',
          '它管的是「<b>其它所有</b>情况」：只要上面那个 if 不成立，就走 else。',
          '所以写 <code>else (n &lt;= 100):</code> 是错的 —— else 不需要条件，它天生就代表「剩下的」。'
        ],
        tip: 'else 后面只有冒号，没有条件。'
      },
      {
        t: 'else 要和 if 对齐',
        p: [
          '这一点很容易写错：',
          '<b><code>if</code> 和 <code>else</code> 必须顶格对齐</b>（都不缩进，或者缩进一样多）。',
          '它们里面的内容，各自再缩进四格。',
          '如果 else 缩进了，程序会报错 —— 因为 Python 靠缩进判断「谁和谁是一对」。'
        ],
        tip: 'if 和 else 是「一对兄弟」，站在同一层。'
      },
      {
        t: '两条路，必走一条，只走一条',
        p: [
          '这是 if-else 最核心的性质：',
          '<b>条件成立 → 只走 if 那条；条件不成立 → 只走 else 那条。</b>',
          '<b>永远不会两条都走</b>，也<b>永远不会一条都不走</b>。',
          '所以「画红线」和「画蓝线」这两件事，一次只会发生一件。'
        ],
        tip: '这一点和「两个独立的 if」完全不同 —— 后一种可能两条都执行。'
      },
      {
        t: '两边的缩进都要四格',
        p: [
          'if 里的内容缩进四格，else 里的内容也缩进四格。',
          '两层缩进是「平的」，因为 if 和 else 本身在同一层。',
          '写的时候建议：<b>先写 if 那一整块，写完再回来写 else</b>，不容易乱。'
        ],
        tip: '缩进乱了，程序的行为就完全不是你想的那样。'
      },
      {
        t: '什么时候用 else',
        p: [
          '凡是有「<b>两种情况必居其一</b>」的地方：',
          '答对 / 答错　　大 / 小　　是 / 否　　通过 / 不通过',
          '只要你的需求能说成「如果不是 A，那就是 B」，就该用 if-else。',
          '后面几乎每一课都会用到它 —— 它是「做判断」这一章的地基。'
        ],
        tip: '能一句说清的两分类，就是 if-else。'
      }
    ]
  },

  walk: {
    lead: '这段程序九行：n 超过 100 画红线，不到就画蓝线。中间那个 else 就是「另一条路」。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 150\nif n > 100:\n    turtle.color("red")\n    turtle.fd(n)\nelse:\n    turtle.color("blue")\n    turtle.fd(100)\nturtle.done()',
        note: '<b>if 和 else 上下对齐，各自带两行缩进的内容</b>。两条路只走一条。'
      },
      {
        t: '第 2、3 行：设数，开始判断',
        code: 'n = 150\nif n > 100:',
        note: 'n 是 150，条件成立（True），所以会走 if 那条。'
      },
      {
        t: '第 4、5 行：成立的时候做的事',
        code: '    turtle.color("red")\n    turtle.fd(n)',
        note: '这两行<b>缩进四格</b>，归 if 管。成立时执行：换成红色，走 150 步。'
      },
      {
        t: '第 6~9 行：不成立的那条路，收尾',
        code: 'else:\n    turtle.color("blue")\n    turtle.fd(100)',
        note: '<code>else</code> 和 <code>if</code> 对齐，<b>后面只有冒号、没有条件</b>。条件不成立时才走这两行。',
        tip: '把 n 改成 80 再执行：红线变成蓝线，长度也变成 100。'
      }
    ]
  },

  tf: [
    { q: '<code>else</code> 后面不写条件。', a: true,
      why: '它管“剩下的所有情况”。' },
    { q: 'if-else 两条路一定会走其中一条。', a: true,
      why: '不是走上面就是走下面。' },
    { q: '<code>else</code> 要和 <code>if</code> 对齐。', a: true,
      why: '对齐才知道它配的是哪个 if。' },
    { q: 'else 后面要写条件。', a: false,
      why: 'else 不写条件。' },
    { q: 'if 成立的时候，else 里的话也会执行。', a: false,
      why: '两条路只走一条。' },
    { q: 'if 不成立的时候，就执行 else 里的话。', a: true,
      why: '这就是 else 的用处。' },
    { q: 'else 单独出现（前面没有 if）也能跑。', a: false,
      why: 'else 必须配一个 if。' },
    { q: '可以只写 if，不写 else。', a: true,
      why: '不成立就什么都不做。' },
    { q: 'else 里的内容也要缩进。', a: true,
      why: '和 if 下面的内容一样缩进。' },
    { q: 'if-else 两条路的内容会同时执行。', a: false,
      why: '只走一条。' }
  ],

  mc: [
    { q: 'else 后面要不要写条件？',
      opts: ['不写', '要写'], a: 0,
      why: 'else 管剩下所有情况。' },
    { q: 'if-else 一次会走几条路？',
      opts: ['一条', '两条都走'], a: 0,
      why: '只走一条。' },
    { q: 'else 要和谁对齐？',
      opts: ['随便', 'if'], a: 1,
      why: '要和配对的 if 对齐。' },
    { q: 'if 成立的时候，else 里的内容怎样？',
      opts: ['不执行', '也执行'], a: 0,
      why: '只走一条路。' },
    { q: 'if 不成立的时候，执行哪里？',
      opts: ['else 里的', 'if 里的'], a: 0,
      why: '不成立就走 else。' },
    { q: 'else 后面的冒号能省吗？',
      opts: ['能', '不能'], a: 1,
      why: '冒号必须写。' },
    { q: 'else 里的内容要缩进吗？',
      opts: ['要', '不要'], a: 0,
      why: '要缩进四格。' },
    { q: '能不能只有 if 没有 else？',
      opts: ['不能', '能'], a: 1,
      why: '能，不成立就什么都不做。' },
    { q: 'else 单独写在最前面（前面没有 if）能跑吗？',
      opts: ['能', '不能'], a: 1,
      why: 'else 必须配 if。' },
    { q: '条件不成立时，会执行 else 里的内容吗？',
      opts: ['不会', '会'], a: 1,
      why: '会，这正是它的作用。' }
  ],

  fill: [
    { ask: '条件不成立时说“不及格”',
      code: 'score = 55\nif score >= 60:\n    print("及格")\n____:\n    print("不及格")',
      answers: ['else'], hint: '四个字母，管剩下的情况' },
    { ask: 'n 是 30，说“短”',
      code: 'n = 30\nif n > 50:\n    print("长")\nelse:\n    print(____)',
      answers: ['"短"'], hint: '连引号一起写' },
    { ask: '不超过 100 的，一律画 100',
      code: 'import turtle\nn = 150\nif n > 100:\n    turtle.fd(n)\nelse:\n    turtle.fd(____)\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '不是蓝色就说“不是蓝色”',
      code: 'color = "red"\nif color == "blue":\n    print("是蓝色")\n____:\n    print("不是蓝色")',
      answers: ['else'], hint: '四个字母' },
    { ask: '15 比 9 大，说“a大”；否则说“b大”',
      code: 'a = 15\nb = 9\nif a > b:\n    print("a大")\nelse:\n    print(____)',
      answers: ['"b大"'], hint: '连引号一起写' },
    { ask: '超过 100 画圆，否则画点',
      code: 'import turtle\nn = 150\nif n > 100:\n    turtle.circle(50)\nelse:\n    turtle.dot(____)\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '输入 red 画红线，否则蓝线',
      code: 'import turtle\ncolor = input("颜色：")\nif color == "red":\n    turtle.color("red")\nelse:\n    turtle.color("____")\nturtle.fd(80)\nturtle.done()',
      answers: ['blue'], hint: '只要引号里的字' },
    { ask: '超过 100 说“很长”，否则说“不长”',
      code: 'n = int(input("多长："))\nif n > 100:\n    print("很长")\nelse:\n    print(____)',
      answers: ['"不长"'], hint: '连引号一起写' },
    { ask: 'a 大就画 a，否则画 b',
      code: 'import turtle\na = int(input("第一个："))\nb = int(input("第二个："))\nif a > b:\n    turtle.fd(a)\nelse:\n    turtle.fd(____)\nturtle.done()',
      answers: ['b'], hint: '否则画哪个盒子' },
    { ask: '60 分以上及格，否则不及格',
      code: 'score = int(input("分数："))\nif score ____ 60:\n    print("及格")\nelse:\n    print("不及格")',
      answers: ['>='], hint: '两个符号：大于等于' }
  ],

  program: {
    title: 'n 超过 100 画红线，不到就画蓝线',
    note: '看重点：两条路只走一条。把 n 改成 80 再执行一次，颜色和长度都会换成 else 那一条。\n注意 else 和 if 是上下对齐的，缩进一样。',
    code: 'import turtle\nn = 150\nif n > 100:\n    turtle.color("red")\n    turtle.fd(n)\nelse:\n    turtle.color("blue")\n    turtle.fd(100)\nturtle.done()'
  }
};
