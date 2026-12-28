/* 进阶篇 第 24 课 · 问一句：有几个 —— 全局第 144 课 */
window.LESSON_144 = {
  id: 'L144',
  g: 144,
  no: '进阶篇 第 24 课',
  title: '问一句：有几个',
  desc: '画点 + 出题 + 判对错',
  animal: 'mintmouse',
  teach: {
  pages: [
      {
        t: '画几个点，然后问你',
        p: [
          '上一课只画点，这一课加上<b>提问和判题</b>。',
          '流程：<b>画 n 个点 → 写出「几个点？」→ 收你的答案 → 判断对错。</b>',
          '关键：<b>画的时候要记住 n</b>，因为答案就是它。'
        ],
        tip: '出题时留下的那个数，就是判题的标准答案。',
        demo: `<svg viewBox="0 0 320 108">
      <g fill="#3f8a2f">
        <circle cx="62" cy="34" r="15"/><circle cx="122" cy="34" r="15"/><circle cx="182" cy="34" r="15"/>
      </g>
      <text x="42" y="70" font-size="11" font-weight="800" fill="#5b6c78">几个点？</text>
      <rect x="128" y="60" width="96" height="30" rx="7" fill="#fff" stroke="#c8d4c4" stroke-width="2"/>
      <text x="140" y="80" font-size="11" font-family="Consolas,monospace" fill="#9aa7b0">3</text>
      <text x="18" y="102" font-size="9.5" font-weight="700" fill="#78907c">先画出来，再问你数到了几个</text>
    </svg>`
      },
      {
        t: '先画点，但 n 要留着',
        p: [
          '<b><code>n = random.randint(1, 5)</code></b> —— 这个 n 有两个用途：',
          '<b>① 循环次数</b>（画几个）',
          '<b>② 正确答案</b>（等于几）',
          '所以 n 要一直在，<b>不能画完就不管了</b>。',
          '<b>同一个变量，两个用途 —— 这是出题程序的特点。</b>'
        ],
        tip: '出题和判题用同一个数，所以它必须活得够久。'
      },
      {
        t: '收答案要套 int',
        p: [
          '<b><code>g = int(input("几个点？"))</code></b>',
          '<b>必须套 int</b> —— 因为要和数字 n 比。',
          '不套的话，g 是文字 "3"，和数字 3 永远不相等（第 91 课那个坑）。',
          '<b>凡是「猜数字」的输入，一律套 int。</b>'
        ],
        tip: '这一条已经出现很多次了：比数字就套 int。'
      },
      {
        t: '判对错，错了要说答案',
        p: [
          '<b><code>if g == n:</code></b> → 绿色写「答对了！」',
          '<b><code>else:</code></b> → 红色写「答错了，是 N」',
          '为什么错了要告诉答案？因为<b>只有一次机会</b>，不说答案玩家永远不知道。',
          '<b>这和猜数字（第 95、91 课）的规则一样。</b>',
          '<b>注意用了 <code>str(n)</code></b> —— write 要文字。'
        ],
        tip: '一次机会 → 给答案；多次机会 → 只给提示。'
      },
      {
        t: '写在哪里：固定位置',
        p: [
          '注意三个 write 的位置：',
          '<b>「几个点？」</b> 在 <code>(-60, -110)</code> —— 点排下方',
          '<b>答案那一句</b> 在 <code>(-60, -150)</code> —— 再往下一行',
          '<b>位置写死</b>，所以每次运行看起来一样整齐。',
          '<b>固定位置 = 稳定的界面</b>，不会跑位。'
        ],
        tip: '在画布上「排版」，就是自己算好每个元素的位置。'
      },
      {
        t: '这一课的完整结构',
        p: [
          '<b>① 抽数</b> —— 定题目（n）',
          '<b>② 画点</b> —— 呈现题目（循环 n 次）',
          '<b>③ 提问</b> —— write + input',
          '<b>④ 判断</b> —— 比 g 和 n，写对错',
          '<b>四步，就是所有「看图答题」游戏的骨架。</b>',
          '下一课把「答对」改成画笑脸 —— <b>只是第④步换个画法。</b>'
        ],
        tip: '记住这四步，后面变花样都在这骨架上。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十四行：画随机个数点，问你几个，然后判对错。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nn = random.randint(1, 5)\nturtle.pu()\nturtle.goto(-100, 0)\nturtle.pd()\nfor i in range(n):\n    turtle.dot(40)\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\nturtle.pu()\nturtle.goto(-60, -110)\nturtle.pd()\nturtle.color("black")\nturtle.write("几个点？")\ng = int(input("几个点？"))\nturtle.pu()\nturtle.goto(-60, -150)\nturtle.pd()\nif g == n:\n    turtle.color("green")\n    turtle.write("答对了！")\n    print("答对了！")\nelse:\n    turtle.color("red")\n    turtle.write("答错了，是 " + str(n))\n    print("答错了，是", n)\nturtle.done()',
        note: '<b>画点 → 提问 → 判断</b>，四步。'
      },
      {
        t: '第 3~11 行：抽数，画点',
        code: 'n = random.randint(1, 5)\nturtle.pu()\nturtle.goto(-100, 0)\nturtle.pd()\nfor i in range(n):\n    turtle.dot(40)\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()',
        note: '和上一课完全一样。<b>n 既是「画几个」也是「正确答案」</b> —— 后面判题要用它。'
      },
      {
        t: '第 12~16 行：写问题',
        code: 'turtle.pu()\nturtle.goto(-60, -110)\nturtle.pd()\nturtle.color("black")\nturtle.write("几个点？")',
        note: '<b>跳到点排下方，写「几个点？」</b>写在画布上，让玩家知道要干什么。'
      },
      {
        t: '这一段：收答案 ／ 判对错',
        code: 'g = int(input("几个点？"))\nturtle.pu()\nturtle.goto(-60, -150)\nturtle.pd()\nif g == n:\n    turtle.color("green")\n    turtle.write("答对了！")\n    print("答对了！")\nelse:\n    turtle.color("red")\n    turtle.write("答错了，是 " + str(n))\n    print("答错了，是", n)',
        note: '<b>套 int</b> —— 要和数字比。控制台的 input 会等你填。<br><br><b>答对绿字，答错红字 + 报正确答案。</b>注意用了 <code>str(n)</code> 才能和文字拼接。'
      }
    ]
  },

  tf: [
    { q: '先画几个点，再问你「有几个」。', a: true, why: '先出题再问。' },
    { q: '答案就是刚才画的点的个数 <code>n</code>。', a: true, why: '所以要记住 n。' },
    { q: '收答案要套 <code>int</code>。', a: true, why: '要和数字比。' },
    { q: '答对了可以写「答对了！」。', a: true, why: '给反馈。' },
    { q: '答错了要告诉你正确答案。', a: true, why: '不然一直不知道。' },
    { q: '点的个数不用记下来也能判断对错。', a: false, why: '不记 n 就没法比。' },
    { q: '收答案不用套 <code>int</code>。', a: false, why: '文字没法比。' },
    { q: '答错了不用告诉答案。', a: false, why: '要告诉。' },
    { q: '画标志不用回中间，写在哪里都行。', a: false, why: '要挑个不挡点的位置写。' },
    { q: '题目只能打印在控制台。', a: false, why: '用 write 也能写在画布上。' }
  ],

  mc: [
    { q: '答案是什么？',
      opts: ['画的点的个数', '随机数 5'], a: 0, why: '就是 n。' },
    { q: '收答案用哪个？',
      opts: ['<code>int(input(...))</code>', '<code>input(...)</code> 就行'], a: 0, why: '要比数字。' },
    { q: '答错了说什么？',
      opts: ['答错了', '答对了！'], a: 0, why: '如实说。' },
    { q: '答错了要告诉答案吗？',
      opts: ['要', '不要'], a: 0, why: '要告诉。' },
    { q: '题目可以写在画布上吗？',
      opts: ['可以', '不可以'], a: 0, why: '可以。' },
    { q: '不用记 <code>n</code> 也能判断对错吗？',
      opts: ['能', '不能'], a: 1, why: '要靠 n 来比。' },
    { q: '收答案不用 <code>int</code> 吗？',
      opts: ['对', '错，要比数字'], a: 1, why: '一定要套。' },
    { q: '画标志前要回中间吗？',
      opts: ['要', '不要'], a: 0, why: '挑个位置写。' },
    { q: '点数最少是几个？',
      opts: ['<code>0</code>', '<code>1</code>'], a: 1, why: '最少一个。' },
    { q: '这个游戏需要 <code>import random</code> 吗？',
      opts: ['不要', '要'], a: 1, why: '要抽个数。' }
  ],

  fill: [
    { ask: '一到五',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['5'], hint: '最多几个' },
    { ask: '循环 n 次',
      code: 'import turtle\nimport random\nn = random.randint(1, 5)\nfor i in range(____):\n    turtle.dot(40)',
      answers: ['n'], hint: '盒子名' },
    { ask: '屏幕出现 几个点？',
      code: 'import turtle\nturtle.write("____")\nturtle.done()',
      answers: ['几个点？'], hint: '三个汉字加问号' },
    { ask: '收一个整数',
      code: 'import random\nn = random.randint(1, 5)\ng = ____(input("几个点？"))',
      answers: ['int'], hint: '变成整数的那个词' },
    { ask: '猜的和答案一样',
      code: 'n = 3\ng = int(input("几个点？"))\nif g ____ n:\n    print("答对了！")',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '屏幕出现 答对了！',
      code: 'n = 3\ng = 3\nif g == n:\n    print("____")',
      answers: ['答对了！'], hint: '三个汉字加感叹号' },
    { ask: '屏幕出现 答错了，是 3',
      code: 'n = 3\ng = 1\nif g == n:\n    print("答对了")\nelse:\n    print("答错了，是", ____)',
      answers: ['n'], hint: '答案在哪个盒子' },
    { ask: '写在画布上（数字转文字）',
      code: 'import turtle\nn = 3\nturtle.write("答错了，是 " + ____(n))\nturtle.done()',
      answers: ['str'], hint: '三个字母' },
    { ask: '画标志前先回 (0, 0)',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, 0)\nturtle.pd()',
      answers: ['0'], hint: '一个数字' },
    { ask: '回中间后落笔',
      code: 'import turtle\nturtle.pu()\nturtle.goto(0, -110)\nturtle.____()\nturtle.write("答对了！")',
      answers: ['pd'], hint: '落笔的两个字母' }
  ],

  program: {
    title: '画几个点，问你几个，答完判对错',
    note: '点执行会随机画 1 到 5 个绿点，然后在下方写出「几个点？」并停下来问你（预填 3）。\n答对了报喜，答错了告诉你正确答案。先数一数再回答试试。',
    inputs: ['3'],
    code: 'import random\nimport turtle\nn = random.randint(1, 5)\nturtle.pu()\nturtle.goto(-100, 0)\nturtle.pd()\nfor i in range(n):\n    turtle.dot(40)\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\nturtle.pu()\nturtle.goto(-60, -110)\nturtle.pd()\nturtle.color("black")\nturtle.write("几个点？")\ng = int(input("几个点？"))\nturtle.pu()\nturtle.goto(-60, -150)\nturtle.pd()\nif g == n:\n    turtle.color("green")\n    turtle.write("答对了！")\n    print("答对了！")\nelse:\n    turtle.color("red")\n    turtle.write("答错了，是 " + str(n))\n    print("答错了，是", n)\nturtle.done()'
  }
};
