/* 进阶篇 第 28 课 · 连对三次，放烟花 —— 全局第 148 课 */
window.LESSON_148 = {
  id: 'L148',
  g: 148,
  no: '进阶篇 第 28 课',
  title: '连对三次，放烟花',
  desc: 'streak 连对计数',
  animal: 'goldchick',
  teach: {
  pages: [
      {
        t: '答对加分不够刺激',
        p: [
          '第 147 课答对加一分，但感觉平平的。',
          '加一个「<b>连对三次就放烟花</b>」的奖励，立刻刺激起来。',
          '需要一个新的盒子：<b><code>streak</code></b>（连对了几次）。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <g stroke="#e8a600" stroke-width="4" stroke-linecap="round">
        <path d="M160 56 L160 16"/><path d="M160 56 L216 34"/><path d="M160 56 L216 78"/>
        <path d="M160 56 L160 96"/><path d="M160 56 L104 78"/><path d="M160 56 L104 34"/>
      </g>
      <circle cx="160" cy="56" r="10" fill="#ffd84d" stroke="#e8a600" stroke-width="3"/>
      <text x="24" y="108" font-size="10" font-weight="800" fill="#b37f00">连对三次 → 一圈金色光芒</text>
    </svg>`,
        note: '连对三次，奖励一下'
      },
      {
        t: 'streak 和 score 的区别',
        p: [
          '<b><code>score</code></b> —— 一共答对几题，<b>一直加，不清零</b>',
          '<b><code>streak</code></b> —— <b>连着</b>答对几题，<b>一错就归零</b>',
          '答对：<b>两个都加一</b>。答错：<b>只有 score 不动，streak 清零</b>。',
          '<b>两个盒子记的是不同的事 —— 别混。</b>'
        ],
        tip: '总分和连胜是两个概念，很多游戏都有。'
      },
      {
        t: '写法：错了就清零',
        p: [
          '<code>else:</code>（答错了）里面：',
          '<b><code>streak = 0</code></b> —— 连对断了',
          '<code>print("错了，连对清零")</code>',
          '<b>注意 score 不清零</b> —— 答错的题只是不加分，之前得的还在。',
          '<b>「断了归零」是 streak 的本质。</b>'
        ],
        tip: '只有 streak 清零，score 永远保留。'
      },
      {
        t: '答对之后检查有没有到三次',
        p: [
          '答对之后：<b><code>if streak &gt;= 3:</code></b>',
          '成立就：<b>print 报喜 → 放烟花 → <code>streak = 0</code></b>',
          '<b>为什么放完要清零？</b>因为已经兑现了这次奖励，<b>要重新开始数</b>。',
          '不清零的话，再答对一次 <code>streak</code> 就是 4，<b>又满足 &gt;= 3，每次答对都放烟花</b> —— 太吵了。'
        ],
        tip: '奖励兑现后要重置计数，不然会连续触发。'
      },
      {
        t: '烟花怎么画：一圈光芒',
        p: [
          '<b><code>def firework(x, y):</code></b> 里：',
          '循环五次：<b>抬笔跳到 (x,y) → <code>setheading(i * 72)</code> → 落笔 → <code>fd(60)</code></b>',
          '<b>每次朝不同方向画一条线，五条线就是一圈光芒。</b>',
          '<b>为什么是 72？</b>因为 <b>360 ÷ 5 = 72</b> —— 五条线均匀分布。'
        ],
        tip: 'i * 72 让每次的方向都转 72 度，正好五等分。'
      },
      {
        t: '位置也在变：-60 + score * 20',
        p: [
          '放烟花的位置是 <b><code>firework(-60 + score * 20, 0)</code></b>。',
          '<b>每次放的位置不一样</b> —— 分数越高越往右，烟花就散开了。',
          '如果不加 <code>score * 20</code>，每次都同一个位置，<b>后放的会盖住前放的</b>。',
          '<b>「用已有数据算位置」是个好用的小技巧。</b>'
        ],
        tip: '用变量算坐标，效果就跟着数据变。'
      }
    ]
  },

  walk: {
    lead: '这段程序三十行：firework 画一圈光芒，五轮里连对三次就放。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nscore = 0\nstreak = 0\ndef firework(x, y):\n    turtle.color("gold")\n    turtle.width(4)\n    for i in range(5):\n        turtle.pu()\n        turtle.goto(x, y)\n        turtle.setheading(i * 72)\n        turtle.pd()\n        turtle.fd(60)\nfor j in range(5):\n    n = random.randint(1, 5)\n    g = int(input("猜一个 1 到 5 的数："))\n    if g == n:\n        score = score + 1\n        streak = streak + 1\n        print("对了！连对", streak, "次")\n        if streak >= 3:\n            print("连对三次，放烟花！")\n            firework(-60 + score * 20, 0)\n            streak = 0\n    else:\n        streak = 0\n        print("错了，连对清零")\nprint("答对", score, "题")\nturtle.done()',
        note: '<b>两个盒子 + 烟花函数 + 五轮主循环</b>。'
      },
      {
        t: '第 6~14 行：烟花函数',
        code: 'def firework(x, y):\n    turtle.color("gold")\n    turtle.width(4)\n    for i in range(5):\n        turtle.pu()\n        turtle.goto(x, y)\n        turtle.setheading(i * 72)\n        turtle.pd()\n        turtle.fd(60)',
        note: '<b>五次：回中心 → 朝 i×72 度 → 走 60。</b>五条线均匀散开，就是一圈光芒。'
      },
      {
        t: '第 18~22 行：答对了，两个都加',
        code: '    if g == n:\n        score = score + 1\n        streak = streak + 1\n        print("对了！连对", streak, "次")',
        note: '<b>score 和 streak 同时加一。</b>print 报「连对几次」，让玩家看到进度。'
      },
      {
        t: '第 23~30 行：到三次就放烟花，否则清零',
        code: '        if streak >= 3:\n            print("连对三次，放烟花！")\n            firework(-60 + score * 20, 0)\n            streak = 0\n    else:\n        streak = 0\n        print("错了，连对清零")',
        note: '<b>到 3 就放烟花并 reset streak</b>；<b>答错只清 streak，不动 score</b>。<b>注意 if 里还嵌了一层 if。</b>'
      }
    ]
  },

  tf: [
    { q: '<code>streak</code> 记「连对了几次」。', a: true, why: '连续答对的次数。' },
    { q: '<code>streak</code> 一开始是 0。', a: true, why: '还没开始。' },
    { q: '答错就 <code>streak = 0</code> 清零。', a: true, why: '连对断了。' },
    { q: '连对三次用 <code>streak &gt;= 3</code>。', a: true, why: '大于等于 3。' },
    { q: '放完烟花 <code>streak</code> 要改回 0。', a: true, why: '重新开始数。' },
    { q: '答错应该 <code>streak</code> 加一。', a: false, why: '答错要清零。' },
    { q: '连对两次就放烟花。', a: false, why: '要连对三次。' },
    { q: '<code>score</code> 和 <code>streak</code> 是同一个东西。', a: false, why: '一个是总分，一个是连对次数。' },
    { q: '放烟花只能用一次 <code>fd</code>。', a: false, why: '可以用循环画好几种光芒。' },
    { q: '<code>streak &gt;= 3</code> 要写在循环外面。', a: false, why: '要写在「答对了」那个分支里面。' }
  ],

  mc: [
    { q: '<code>streak</code> 记什么？',
      opts: ['连对了几次', '总分'], a: 0, why: '连续答对次数。' },
    { q: '<code>streak</code> 一开始是几？',
      opts: ['<code>0</code>', '<code>1</code>'], a: 0, why: '还没开始。' },
    { q: '答错怎么办？',
      opts: ['<code>streak</code> 清零', '<code>streak</code> 加一'], a: 0, why: '断了就清零。' },
    { q: '连对几次放烟花？',
      opts: ['<code>2</code>', '<code>3</code>'], a: 1, why: '三次。' },
    { q: '放完烟花 <code>streak</code> 怎样？',
      opts: ['改回 0', '保持不变'], a: 0, why: '重新数。' },
    { q: '答错该让 <code>streak</code> 加一吗？',
      opts: ['应该', '不应该'], a: 1, why: '应该清零。' },
    { q: '<code>score</code> 和 <code>streak</code> 一样吗？',
      opts: ['一样', '不一样'], a: 1, why: '作用不同。' },
    { q: '放烟花能用循环画光芒吗？',
      opts: ['不能', '能'], a: 1, why: '能。' },
    { q: '<code>streak &gt;= 3</code> 写在哪？',
      opts: ['循环外面', '「答对了」的分支里'], a: 1, why: '要写在分支里。' },
    { q: '连对两次就放烟花吗？',
      opts: ['是', '不是'], a: 1, why: '要三次。' }
  ],

  fill: [
    { ask: 'streak 一开始是 0',
      code: 'import turtle\nscore = 0\nstreak = ____\nprint(streak)',
      answers: ['0'], hint: '还没开始' },
    { ask: '那个数字是几（每对一次加几）',
      code: 'streak = 0\nstreak = streak + ____\nprint(streak)',
      answers: ['1'], hint: '加多少' },
    { ask: '答错就清零',
      code: 'streak = 3\nstreak = ____\nprint(streak)',
      answers: ['0'], hint: '清零写几' },
    { ask: '屏幕出现 连对 几 次',
      code: 'streak = 2\nprint("连对", ____, "次")',
      answers: ['streak'], hint: '计数器叫什么' },
    { ask: 'score 和 streak 都是 0',
      code: 'score = ____\nstreak = 0\nprint(score)',
      answers: ['0'], hint: '从几分开始' },
    { ask: '连对三次或更多',
      code: 'streak = 3\nif streak ____ 3:\n    print("放烟花")',
      answers: ['>='], hint: '两个符号：大于等于' },
    { ask: '放完星星重新数',
      code: 'streak = 3\nif streak >= 3:\n    print("放烟花")\n    streak = ____',
      answers: ['0'], hint: '重新从几数' },
    { ask: '先加再看够不够',
      code: 'streak = 2\nstreak = streak + 1\nif streak ____ 3:\n    print("放烟花")',
      answers: ['>='], hint: '两个符号：大于等于' },
    { ask: '画一个五边形（转 5 次、每次 72 度刚好闭合）',
      code: 'import turtle\nfor i in range(____):\n    turtle.fd(60)\n    turtle.rt(72)',
      answers: ['5'], hint: '题目里写的 5' },
    { ask: '从 -170 开始',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, 0)\nturtle.pd()',
      answers: ['-170'], hint: '负数，带减号' }
  ],

  program: {
    title: '连对三次就放烟花',
    note: '执行后连着问你五次（预填 1、2、3、4、5 之外的答案），控制台会报「连对几次」。\n连对满三次会画一圈金色光芒——然后把 streak 清零，重新开始数。',
    inputs: ['1', '2', '3', '4', '5'],
    code: 'import random\nimport turtle\nscore = 0\nstreak = 0\ndef firework(x, y):\n    turtle.color("gold")\n    turtle.width(4)\n    for i in range(5):\n        turtle.pu()\n        turtle.goto(x, y)\n        turtle.setheading(i * 72)\n        turtle.pd()\n        turtle.fd(60)\nfor j in range(5):\n    n = random.randint(1, 5)\n    g = int(input("猜一个 1 到 5 的数："))\n    if g == n:\n        score = score + 1\n        streak = streak + 1\n        print("对了！连对", streak, "次")\n        if streak >= 3:\n            print("连对三次，放烟花！")\n            firework(-60 + score * 20, 0)\n            streak = 0\n    else:\n        streak = 0\n        print("错了，连对清零")\nprint("答对", score, "题")\nturtle.done()'
  }
};
