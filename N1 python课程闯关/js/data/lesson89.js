/* 游戏篇 第 29 课 · 猜硬币 —— 全局第 89 课 */
window.LESSON_89 = {
  id: 'L89',
  g: 89,
  no: '游戏篇 第 29 课',
  title: '猜硬币',
  desc: 'randint(1, 2) + 计数',
  animal: 'hamster',

  teach: {
    pages: [
      {
        t: '硬币只有两面',
        p: [
          '掷骰子是六种可能，猜硬币只有<b>两种</b>。',
          '所以抽 1 到 2 就够了：<b><code>n = random.randint(1, 2)</code></b>',
          '约定：<b>1 算正面，2 算反面</b>，用 if / else 分一下就行。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <circle cx="90" cy="50" r="30" fill="#ffd84d" stroke="#e8a600" stroke-width="3"/>
      <text x="76" y="56" font-size="13" font-weight="900" fill="#b37f00">正面</text>
      <circle cx="230" cy="50" r="30" fill="#d8dee3" stroke="#9aa7b0" stroke-width="3"/>
      <text x="216" y="56" font-size="13" font-weight="900" fill="#5b6c78">反面</text>
      <text x="90" y="98" font-size="10" font-weight="700" fill="#78907c">n == 1</text>
      <text x="230" y="98" font-size="10" font-weight="700" fill="#78907c">else</text>
    </svg>`,
        note: '1 是正面，2 是反面'
      },
      {
        t: '为什么用 1 和 2 而不是「正」「反」',
        p: [
          '因为 <code>randint</code> 只能抽<b>数字</b>，抽不了文字。',
          '所以用「编号 → 对应」的老套路（第 52、90 课都讲过）：',
          '<b>抽到数字 1 → 你说「正面」；抽到 2 → 你说「反面」。</b>',
          '<b>随机只给数字，文字靠你自己对应。</b>'
        ],
        tip: '这是「抽编号 + 查表」的最简单版本。'
      },
      {
        t: '想统计，就要一个计数器',
        p: [
          '如果只想抽一次，那说完「正面」就完了。',
          '但你可能想问：「<b>十次里有几次正面？</b>」',
          '这就需要<b>计数器</b>：<code>zheng = 0</code> 起头，每抽到 1 就 <code>zheng = zheng + 1</code>。',
          '<b>计数器是「累计结果」的唯一办法。</b>'
        ],
        tip: '要统计，就得先准备一个从 0 开始的盒子。'
      },
      {
        t: '计数器一开始必须是 0',
        p: [
          '<code>zheng = 0</code> —— <b>一定要写在循环外面，一开始就设成 0</b>。',
          '如果写在循环里面，<b>每轮都被重置成 0</b>，那永远数不出东西。',
          '如果设成 1，那数出来会比实际多 1。',
          '<b>「计数器从 0 起、写在循环外」是死规矩。</b>'
        ],
        tip: '这一条在第 40 课（猜拳记分）就强调过。'
      },
      {
        t: '十次里一定是 5 次正面吗',
        p: [
          '<b>不一定！</b>这可能是这一课最反直觉的一点。',
          '虽然每次正反的机会都是 1/2，但<b>十次里可能是 4 次、6 次、7 次</b>。',
          '只有抽很多很多次（比如一万次），比例才会接近 1/2。',
          '<b>这叫「随机波动」，不是程序算错了。</b>'
        ],
        tip: '「十次一定五正五反」是错的 —— 判断题常设这个陷阱。'
      },
      {
        t: '随机 + 计数 = 统计',
        p: [
          '这一课的模式非常有用：',
          '<b>随机抽一次 → 判断结果 → 计数器加一</b>',
          '循环很多次，就得到「统计」：正面几次、赢了几局、抽到几个大奖。',
          '后面第 133 课「连对三次」、第 148 课「记分」，都是这个模式的变体。'
        ],
        tip: '游戏里的「胜率」「得分」，本质都是随机 + 计数。'
      }
    ]
  },

  walk: {
    lead: '这段程序十二行：抽一面硬币，抽到正面画橙色的圆，反面画灰色。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nn = random.randint(1, 2)\nif n == 1:\n    turtle.color("orange")\n    print("正面")\nelse:\n    turtle.color("gray")\n    print("反面")\nturtle.begin_fill()\nturtle.circle(40)\nturtle.end_fill()\nturtle.done()',
        note: '三段：<b>抽 → 分两种情况选颜色 → 画圆</b>。'
      },
      {
        t: '第 3 行：抽一面',
        code: 'n = random.randint(1, 2)',
        note: '<b>两头都包含，所以是 1 或 2</b>（不会有 0 或 3）。'
      },
      {
        t: '第 4~9 行：分两种情况',
        code: 'if n == 1:\n    turtle.color("orange")\n    print("正面")\nelse:\n    turtle.color("gray")\n    print("反面")',
        note: '抽到 1 → 橙色 + 说「正面」；否则 → 灰色 + 说「反面」。<b>两条路只走一条。</b>'
      },
      {
        t: '最后四行：画一个填色的圆',
        code: 'turtle.begin_fill()\nturtle.circle(40)\nturtle.end_fill()\nturtle.done()',
        note: '这个圆<b>在 if 外面</b>，所以不管正反都会画 —— 只是颜色不同。<b>「颜色由分支决定，画圆是公共动作」</b>，这个结构很值得学。'
      }
    ]
  },

  tf: [
    { q: '猜硬币用 <code>randint(1, 2)</code>，1 是正面、2 是反面。', a: true,
      why: '硬币只有两面。' },
    { q: '用 if / else 判断正面还是反面。', a: true,
      why: '两种情况。' },
    { q: '抽 1 到 2 能抽到 3。', a: false,
      why: '最大是 2。' },
    { q: '循环十次统计正面次数，要用一个计数器。', a: true,
      why: 'zheng 从 0 开始加。' },
    { q: '计数器一开始要设成 1。', a: false,
      why: '要设成 0，才能从零开始数。' },
    { q: '抽到 1 就写 <code>zheng = zheng + 1</code>。', a: true,
      why: '正面多一次。' },
    { q: '硬币只有两面，所以用 <code>randint(1, 2)</code>。', a: true,
      why: '一一对应。' },
    { q: '十次里正面的次数一定是 5 次。', a: false,
      why: '不一定，随机嘛。' },
    { q: '每次运行结果可能不同。', a: true,
      why: '随机的。' },
    { q: '猜硬币不需要 <code>import random</code>。', a: false,
      why: '要用 randint 就必须导入。' }
  ],

  mc: [
    { q: '猜硬币用什么？',
      opts: ['<code>randint(1, 2)</code>', '<code>randint(1, 6)</code>'], a: 0,
      why: '两面。' },
    { q: '1 代表什么？',
      opts: ['正面', '反面'], a: 0,
      why: '1 正面，2 反面。' },
    { q: '抽 1 到 2 能抽到 3 吗？',
      opts: ['能', '不能'], a: 1,
      why: '最大 2。' },
    { q: '计数器一开始设成几？',
      opts: ['<code>1</code>', '<code>0</code>'], a: 1,
      why: '从 0 开始数。' },
    { q: '十次里正面一定是 5 次吗？',
      opts: ['一定', '不一定'], a: 1,
      why: '随机。' },
    { q: '统计正面次数写哪句？',
      opts: ['<code>zheng = zheng + 1</code>', '<code>zheng = 1</code>'], a: 0,
      why: '在原来基础上加。' },
    { q: '硬币有几面？',
      opts: ['六面', '两面'], a: 1,
      why: '正反两面。' },
    { q: '每次运行结果一样吗？',
      opts: ['一样', '可能不同'], a: 1,
      why: '随机的。' },
    { q: '猜硬币要 <code>import random</code> 吗？',
      opts: ['要', '不要'], a: 0,
      why: '要。' },
    { q: '抽到 1 就走哪个分支？',
      opts: ['<code>else</code>', '<code>if n == 1</code>'], a: 1,
      why: '条件成立走 if。' }
  ],

  fill: [
    { ask: '抽 1 到 2',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['2'], hint: '硬币有两面' },
    { ask: 'n 是 1 时印正面',
      code: 'import random\nn = random.randint(1, 2)\nif n == 1:\n    print("____")\nelse:\n    print("反面")',
      answers: ['正面'], hint: '两个汉字' },
    { ask: '不是 1 就是反面',
      code: 'import random\nn = random.randint(1, 2)\nif n == 1:\n    print("正面")\n____:\n    print("反面")',
      answers: ['else'], hint: '剩下的情况' },
    { ask: '用 randint 抽',
      code: 'import random\nn = random.____(1, 2)\nprint(n)',
      answers: ['randint'], hint: '七个字母' },
    { ask: 'n 等于 1 才是正面',
      code: 'import random\nn = random.randint(1, 2)\nif n ____ 1:\n    print("正面")',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '循环十次',
      code: 'import random\nzheng = 0\nfor i in range(____):\n    n = random.randint(1, 2)',
      answers: ['10'], hint: '抽几次' },
    { ask: '是正面就加一',
      code: 'import random\nzheng = 0\nfor i in range(10):\n    n = random.randint(1, 2)\n    if n == 1:\n        zheng = zheng + ____',
      answers: ['1'], hint: '加多少' },
    { ask: '一开始是 0',
      code: 'import random\nzheng = ____\nfor i in range(10):\n    n = random.randint(1, 2)\n    if n == 1:\n        zheng = zheng + 1',
      answers: ['0'], hint: '从几开始数' },
    { ask: '屏幕出现 正面 几 次',
      code: 'import random\nzheng = 0\nfor i in range(10):\n    n = random.randint(1, 2)\n    if n == 1:\n        zheng = zheng + 1\nprint("正面", ____, "次")',
      answers: ['zheng'], hint: '计数器叫什么' },
    { ask: '是 2 就数进反面',
      code: 'import random\nfan = 0\nfor i in range(10):\n    n = random.randint(1, 2)\n    if n ____ 2:\n        fan = fan + 1',
      answers: ['=='], hint: '两个符号：等于' }
  ],

  program: {
    title: '抽一面硬币，抽到正面画金色圆',
    note: '点执行会抽 1 或 2：抽到 1 说“正面”、画橙色的圆；抽到 2 说“反面”、画灰色的圆。多跑几次，看看正反面的比例。',
    code: 'import random\nimport turtle\nn = random.randint(1, 2)\nif n == 1:\n    turtle.color("orange")\n    print("正面")\nelse:\n    turtle.color("gray")\n    print("反面")\nturtle.begin_fill()\nturtle.circle(40)\nturtle.end_fill()\nturtle.done()'
  }
};
