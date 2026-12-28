/* 进阶篇 第 15 课 · 扔六个骰子 —— 全局第 135 课 */
window.LESSON_135 = {
  id: 'L135',
  g: 135,
  no: '进阶篇 第 15 课',
  title: '扔六个骰子',
  desc: '循环抽 6 次',
  animal: 'lavowl',
  teach: {
  pages: [
      {
        t: '扔六个骰子',
        p: [
          '接下来做<b>博饼</b> —— 闽南中秋的掷骰子游戏，一次扔六个骰子，看点数分等级。',
          '第一步很简单：<b>扔六个骰子，把点数记下来。</b>',
          '一个骰子是 <code>random.randint(1, 6)</code>，六个就是<b>抽六次</b>。'
        ],
        demo: `<svg viewBox="0 0 320 106">
      <g fill="#fff" stroke="#5fb84a" stroke-width="3">
        <rect x="22" y="26" width="38" height="38" rx="7"/><rect x="72" y="26" width="38" height="38" rx="7"/>
        <rect x="122" y="26" width="38" height="38" rx="7"/><rect x="172" y="26" width="38" height="38" rx="7"/>
        <rect x="222" y="26" width="38" height="38" rx="7"/><rect x="272" y="26" width="38" height="38" rx="7"/>
      </g>
      <g fill="#2f5d24">
        <circle cx="41" cy="45" r="4"/>
        <circle cx="82" cy="36" r="4"/><circle cx="100" cy="54" r="4"/>
        <circle cx="133" cy="36" r="4"/><circle cx="149" cy="54" r="4"/><circle cx="141" cy="45" r="4"/>
        <circle cx="183" cy="36" r="4"/><circle cx="199" cy="36" r="4"/><circle cx="183" cy="54" r="4"/><circle cx="199" cy="54" r="4"/>
        <circle cx="233" cy="36" r="4"/><circle cx="249" cy="36" r="4"/><circle cx="241" cy="45" r="4"/><circle cx="233" cy="54" r="4"/><circle cx="249" cy="54" r="4"/>
        <circle cx="283" cy="36" r="4"/><circle cx="299" cy="36" r="4"/><circle cx="283" cy="54" r="4"/><circle cx="299" cy="54" r="4"/><circle cx="291" cy="45" r="4"/>
      </g>
      <text x="22" y="92" font-size="10.5" font-weight="700" fill="#78907c">六个骰子，一起扔</text>
    </svg>`,
        note: '六个骰子，六个随机数'
      },
      {
        t: '写法：循环六次，每次抽一个',
        p: [
          '<b><code>for i in range(6):</code></b> —— 循环六次',
          '<b><code>d = random.randint(1, 6)</code></b> —— 每次抽一个点数',
          '<b>randint 必须写在循环里面！</b>',
          '这是这一课唯一的关键点。'
        ],
        tip: '六个骰子 = 抽六次，不是抽一次乘六。'
      },
      {
        t: '为什么必须写在循环里面',
        p: [
          '<b>写在循环里</b> → 每轮重抽 → 六个不同的点数 ✅',
          '<b>写在循环外</b> → 只抽一次 → 六轮都是同一个数 ❌',
          '写在外面的话，六个骰子全是 3 —— <b>那就不是扔骰子，是摆骰子。</b>',
          '<b>「每次都不一样」= 写在循环里</b>（第 93 课那句话）。'
        ],
        tip: '这是随机数最常见的错误，判断题几乎每次都考。'
      },
      {
        t: '第几个：用 i + 1',
        p: [
          '<b><code>print("第", i + 1, "个是", d)</code></b>',
          '为什么是 <code>i + 1</code> 而不是 <code>i</code>？',
          '因为 <b>i 从 0 开始数</b>（第 39 课），而人习惯说「第 1 个」。',
          '所以显示的时候要加一 —— <b>内部从 0 数，显示时加一</b>，这是个常年存在的换算。'
        ],
        tip: 'i 是给电脑用的序号，i + 1 是给人看的序号。'
      },
      {
        t: '把点数画成点的大小',
        p: [
          '<b><code>turtle.dot(d * 4)</code></b> —— 点数越大，点越大。',
          '点数 6 → 直径 24；点数 1 → 直径 4。',
          '这样一排在屏幕上，<b>大小一眼就能看出点数</b>。',
          '<b>把数字变成视觉大小，是很好的「数据可视化」。</b>'
        ],
        tip: '乘 4 是为了放大差距，让大小更明显。'
      },
      {
        t: '六个点怎么排开',
        p: [
          '画完一个点，要挪开再画下一个：<b><code>pu()</code> → <code>fd(45)</code> → <code>pd()</code></b>。',
          '这就是第 43 课「画一排」的老套路。',
          '六个点 × 45 = 270 步，<b>正好在画布宽度内</b>（画布宽约 560）。',
          '<b>点数 × 间距要算一下，别超出画布。</b>'
        ],
        tip: '这一课的 45 是算过的 —— 太大就画出界了。'
      }
    ]
  },

  walk: {
    lead: '这段程序九行：循环六次，每次抽一个点数、印出来、画个大小不同的点。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nfor i in range(6):\n    d = random.randint(1, 6)\n    print("第", i + 1, "个是", d)\n    turtle.dot(d * 4)\n    turtle.pu()\n    turtle.fd(45)\n    turtle.pd()\nturtle.done()',
        note: '<b>六次循环，每次抽 + 印 + 画 + 挪</b>。'
      },
      {
        t: '第 3、4 行：循环六次，每次抽一个',
        code: 'for i in range(6):\n    d = random.randint(1, 6)',
        note: '<b><code>randint</code> 缩进在循环里</b>，所以每轮重新抽 —— 这是六个不同点数的关键。'
      },
      {
        t: '第 5 行：第几个，几点',
        code: '    print("第", i + 1, "个是", d)',
        note: '<b><code>i + 1</code></b> 因为 i 从 0 开始。显示成「第 1 个是 5」「第 2 个是 2」……'
      },
      {
        t: '这一段：点数变大小 ／ 挪开，收尾',
        code: '    turtle.dot(d * 4)\n    turtle.pu()\n    turtle.fd(45)\n    turtle.pd()',
        note: '<b>点的大小 = 点数 × 4</b>，所以点数大的点明显更大。<br><br><b>抬笔走 45、落笔</b> —— 六个点排成一行，不重叠。<b>把 randint 挪到循环外试试：六个数就全一样了。</b>'
      }
    ]
  },

  tf: [
    { q: '骰子是 <code>randint(1, 6)</code>。', a: true, why: '六个面。' },
    { q: '扔六个骰子就用 <code>range(6)</code>。', a: true, why: '六次。' },
    { q: '每轮都要重新抽。', a: true, why: '不然六个都一样。' },
    { q: '抽完可以打印点数。', a: true, why: '看出各是多少。' },
    { q: '六个点数要写六行 <code>randint</code>，不能用循环。', a: false, why: '用循环最省事。' },
    { q: '<code>randint(1, 6)</code> 能抽到 7。', a: false, why: '最大是 6。' },
    { q: '抽一次就能得到六个点数。', a: false, why: '一次只给一个。' },
    { q: '抽出来的点数不能相加。', a: false, why: '能，都是数字。' },
    { q: '骰子点数可能是 0。', a: false, why: '最小是 1。' },
    { q: '<code>randint</code> 写在循环外面只抽一次。', a: true, why: '外面只执行一次。' }
  ],

  mc: [
    { q: '骰子怎么抽？',
      opts: ['<code>randint(1, 6)</code>', '<code>randint(1, 10)</code>'], a: 0, why: '六个面。' },
    { q: '扔六个用哪个？',
      opts: ['<code>range(6)</code>', '<code>range(1)</code>'], a: 0, why: '六次。' },
    { q: '每轮要重新抽吗？',
      opts: ['要', '不要'], a: 0, why: '不然都一样。' },
    { q: '<code>randint(1, 6)</code> 能抽到 7 吗？',
      opts: ['能', '不能'], a: 1, why: '最大 6。' },
    { q: '骰子点数可能是 0 吗？',
      opts: ['可能', '不可能'], a: 1, why: '最小 1。' },
    { q: '抽一次能得到六个点数吗？',
      opts: ['能', '不能'], a: 1, why: '一次一个。' },
    { q: '点数能相加吗？',
      opts: ['不能', '能'], a: 1, why: '能。' },
    { q: '<code>randint</code> 写在循环外面只能抽几次？',
      opts: ['一次', '六次'], a: 0, why: '外面只跑一次。' },
    { q: '每个点之间要挪开吗？',
      opts: ['不要', '要'], a: 1, why: '不挪就叠一起。' },
    { q: '点数打出来用什么？',
      opts: ['<code>input</code>', '<code>print</code>'], a: 1, why: 'print 显示。' }
  ],

  fill: [
    { ask: '抽 1 到 6',
      code: 'import random\nd = random.randint(1, ____)\nprint(d)',
      answers: ['6'], hint: '骰子最大是几' },
    { ask: '屏幕出现点数',
      code: 'import random\nd = random.randint(1, 6)\nprint("第 1 个是", ____)',
      answers: ['d'], hint: '点数在哪个盒子' },
    { ask: '骰子最小是 1',
      code: 'import random\nd = random.randint(____, 6)\nprint(d)',
      answers: ['1'], hint: '从几开始' },
    { ask: '用 randint',
      code: 'import random\nd = random.____(1, 6)\nprint(d)',
      answers: ['randint'], hint: '七个字母' },
    { ask: '导入随机',
      code: '____ random\nd = random.randint(1, 6)\nprint(d)',
      answers: ['import'], hint: '六个字母' },
    { ask: '扔六个',
      code: 'import random\nfor i in range(____):\n    d = random.randint(1, 6)\n    print(d)',
      answers: ['6'], hint: '扔几个' },
    { ask: '每轮都要重新抽',
      code: 'import random\nfor i in range(6):\n    d = random.____(1, 6)\n    print(d)',
      answers: ['randint'], hint: '七个字母' },
    { ask: '屏幕出现 第 1 个是 几',
      code: 'import random\nfor i in range(6):\n    d = random.randint(1, 6)\n    print("第", i + ____, "个是", d)',
      answers: ['1'], hint: '从 0 数，要加几才是第 1 个' },
    { ask: '把点数印出来',
      code: 'import random\nfor i in range(6):\n    d = random.randint(1, 6)\n    print(____)',
      answers: ['d'], hint: '点数在哪个盒子' },
    { ask: '三个骰子',
      code: 'import random\nfor i in range(____):\n    d = random.randint(1, 6)\n    print(d)',
      answers: ['3'], hint: '扔几个' }
  ],

  program: {
    title: '扔六个骰子，点数画成六个点',
    note: '点执行会连扔六个骰子（每次都是新的随机数），把点数打印出来，并按点数大小画六个点。\n试试把 randint 挪到循环外面，六次就会变成同一个数。',
    code: 'import random\nimport turtle\nfor i in range(6):\n    d = random.randint(1, 6)\n    print("第", i + 1, "个是", d)\n    turtle.dot(d * 4)\n    turtle.pu()\n    turtle.fd(45)\n    turtle.pd()\nturtle.done()'
  }
};
