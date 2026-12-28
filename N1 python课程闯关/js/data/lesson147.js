/* 进阶篇 第 27 课 · 连玩五轮 —— 全局第 147 课 */
window.LESSON_147 = {
  id: 'L147',
  g: 147,
  no: '进阶篇 第 27 课',
  title: '连玩五轮',
  desc: '外层轮数 + 内层出题',
  animal: 'roseowl',
  teach: {
  pages: [
      {
        t: '一题不过瘾，连玩五轮',
        p: [
          '看图数数只玩一题太短。改成<b>连玩五轮，最后报总分</b>。',
          '这就要用到<b>双层循环</b>：',
          '<b>外层管轮数</b>（五轮）　<b>内层管画点</b>（这一轮画几个）',
          '双层循环你在第 116 课点阵时用过，这次是「每轮做一件完整的事」。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="20" y="12" width="280" height="86" rx="8" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
      <text x="32" y="34" font-size="10" font-family="Consolas,monospace" fill="#8fd6ff">for j in range(5):   ← 外层：五轮</text>
      <text x="44" y="56" font-size="10" font-family="Consolas,monospace" fill="#ffe066">····清屏、抽 n</text>
      <text x="44" y="76" font-size="10" font-family="Consolas,monospace" fill="#9ad863">····for i in range(n):  ← 内层：画 n 个点</text>
      <text x="44" y="94" font-size="10" font-family="Consolas,monospace" fill="#ffe066">····问一句、判对错</text>
    </svg>`,
        note: '外层五轮，内层画点'
      },
      {
        t: '外层循环管轮数',
        p: [
          '<b><code>for j in range(5):</code></b> —— 五轮（注意用 j，因为 i 留给内层）',
          '每轮开头做两件事：',
          '<b>① <code>turtle.clear()</code></b> 清屏（上一轮的点要擦掉）',
          '<b>② <code>n = random.randint(1, 5)</code></b> 抽新的点数',
          '<b>不清屏的话，五轮的点全叠在一起，根本数不清。</b>'
        ],
        tip: '清屏 + 抽新数，是「新一轮开始」的固定动作。'
      },
      {
        t: '内层循环管画点',
        p: [
          '<b><code>for i in range(n):</code></b> —— 这一轮画 n 个点',
          '循环体还是老四行：<b><code>dot(40)</code> → <code>pu()</code> → <code>fd(80)</code> → <code>pd()</code></b>',
          '<b>内层循环比外层多缩进四格。</b>',
          '注意 <b>i 和 j 是不同的变量</b> —— 内层用完 i，外层用 j，互不干扰。'
        ],
        tip: '双层循环要用两个不同的循环变量。'
      },
      {
        t: 'score 必须写在最外面',
        p: [
          '<b><code>score = 0</code></b> 写在<b>所有循环之前</b>。',
          '如果写进外层循环里，<b>每一轮开头都被清零</b> —— 最后永远是 0 或 1。',
          '这是计数器的铁律：<b>「计数器的初始化必须在它要累加的范围之外」。</b>',
          '第 100 课（猜拳记分）讲过一遍，这里再验证。'
        ],
        tip: 'score 写进循环里，成绩就白记了。'
      },
      {
        t: '每轮判对错，最后报总分',
        p: [
          '每轮里：<b>收答案 → 比 g 和 n → 对了 score 加一</b>',
          '<b>用 <code>j + 1</code> 报「第几轮」</b> —— 因为 j 从 0 开始（第 135 课那个换算）。',
          '五轮跑完，循环外面 <code>print("答对", score, "题")</code>，再写到画布上。',
          '<b>「每轮收集，最后统计」—— 又是这个骨架。</b>'
        ],
        tip: 'j + 1 是「第几轮」，score 是「对了几题」，两个不同的数。'
      },
      {
        t: '这一课把三样东西合起来了',
        p: [
          '<b>双层循环</b>（第 116 课）+ <b>随机出题</b>（第 143 课）+ <b>计分</b>（第 100 课）',
          '三样你都单独学过，这一课只是<b>放进同一个程序</b>。',
          '<b>这就是「进阶」的真实含义：不是新知识，是新组合。</b>',
          '下一课加一个「连对奖励」，让它更像游戏。'
        ],
        tip: '学到后面，能力主要来自「会组合」，不是「记得多」。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十九行：外层五轮，每轮清屏、抽数、画点、提问、判分，最后报总分。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nscore = 0\nfor j in range(5):\n    turtle.clear()\n    n = random.randint(1, 5)\n    turtle.pu()\n    turtle.goto(-100, 0)\n    turtle.pd()\n    for i in range(n):\n        turtle.dot(40)\n        turtle.pu()\n        turtle.fd(80)\n        turtle.pd()\n    g = int(input("几个点？"))\n    if g == n:\n        score = score + 1\n        print("第", j + 1, "轮：对了")\n    else:\n        print("第", j + 1, "轮：错了，是", n)\nprint("答对", score, "题")\nturtle.pu()\nturtle.goto(-100, -120)\nturtle.pd()\nturtle.color("black")\nturtle.write("答对 " + str(score) + " 题")\nturtle.done()',
        note: '<b>score 在最外 → 五轮循环 → 循环外的统计</b>。'
      },
      {
        t: '第 3~6 行：分数 + 每轮开头',
        code: 'score = 0\nfor j in range(5):\n    turtle.clear()\n    n = random.randint(1, 5)',
        note: '<b>score 在循环外</b>（不然每轮清零）。每轮<b>先清屏、再抽新点数</b>。'
      },
      {
        t: '第 7~15 行：跳到起点，画 n 个点',
        code: '    turtle.pu()\n    turtle.goto(-100, 0)\n    turtle.pd()\n    for i in range(n):\n        turtle.dot(40)\n        turtle.pu()\n        turtle.fd(80)\n        turtle.pd()',
        note: '<b>内层循环画点</b>（第 143 课那套）。<b>注意缩进 8 格</b> —— 它在两层循环里面。'
      },
      {
        t: '这一段：提问、判分 ／ 循环外报总分',
        code: '    g = int(input("几个点？"))\n    if g == n:\n        score = score + 1\n        print("第", j + 1, "轮：对了")\n    else:\n        print("第", j + 1, "轮：错了，是", n)\nprint("答对", score, "题")\nturtle.pu()\nturtle.goto(-100, -120)\nturtle.pd()\nturtle.color("black")\nturtle.write("答对 " + str(score) + " 题")',
        note: '<b>对了 score 加一，错了报正确答案。</b>注意 <code>j + 1</code> 是「第几轮」。<br><br>五轮跑完才执行 —— <b>控制台和画布上各报一次</b>。用 <code>str(score)</code> 才能拼接。'
      }
    ]
  },

  tf: [
    { q: '连玩五轮用 <code>for j in range(5)</code>。', a: true, why: '外层管轮数。' },
    { q: '每轮开始先 <code>clear()</code> 清屏。', a: true, why: '清掉上一轮的点。' },
    { q: '<code>score</code> 写在循环外面。', a: true, why: '写里面每轮清零。' },
    { q: '答对就 <code>score = score + 1</code>。', a: true, why: '在原来基础上加。' },
    { q: '每轮要重新抽 <code>n</code>。', a: true, why: '每轮点数不同。' },
    { q: '五轮只需要问一次。', a: false, why: '每轮都要问一次。' },
    { q: '<code>score</code> 要写在循环里面，不然会清零。', a: false, why: '正好相反，写里面才清零。' },
    { q: '不清屏也不影响。', a: false, why: '上一轮的点还留着，会数错。' },
    { q: '五轮可以共用一个答案。', a: false, why: '每轮点数都变了。' },
    { q: '总分不用打印出来。', a: false, why: '要打印，玩家才知道成绩。' }
  ],

  mc: [
    { q: '连玩五轮用哪个？',
      opts: ['<code>range(5)</code>', '<code>range(1)</code>'], a: 0, why: '五次。' },
    { q: '每轮开始先做什么？',
      opts: ['<code>clear</code> 清屏', '画点'], a: 0, why: '清掉上一轮。' },
    { q: '<code>score</code> 写在哪？',
      opts: ['循环外面', '循环里面'], a: 0, why: '写里面会清零。' },
    { q: '答对怎么记？',
      opts: ['<code>score = score + 1</code>', '<code>score = 1</code>'], a: 0, why: '在原来基础上加。' },
    { q: '每轮要重新抽 <code>n</code> 吗？',
      opts: ['不要', '要'], a: 1, why: '要重新抽。' },
    { q: '五轮只问一次够吗？',
      opts: ['够', '不够'], a: 1, why: '每轮都要问。' },
    { q: '<code>score</code> 写在循环里会怎样？',
      opts: ['每轮清零', '没事'], a: 0, why: '每次重新赋 0。' },
    { q: '不清屏会怎样？',
      opts: ['没事', '上一轮的点还在'], a: 1, why: '上一轮的点还留着。' },
    { q: '最后要打印总分吗？',
      opts: ['不要', '要'], a: 1, why: '要打印。' },
    { q: '可以用同一个答案答五轮吗？',
      opts: ['可以', '不可以'], a: 1, why: '每轮点数都变。' }
  ],

  fill: [
    { ask: '循环五次',
      code: 'import random\nfor j in range(____):\n    n = random.randint(1, 5)',
      answers: ['5'], hint: '玩几轮' },
    { ask: '循环三次',
      code: 'import random\nfor j in range(____):\n    n = random.randint(1, 5)',
      answers: ['3'], hint: '玩几轮' },
    { ask: 'score 写在循环外面',
      code: 'import random\nscore = ____\nfor j in range(5):\n    n = random.randint(1, 5)',
      answers: ['0'], hint: '从几分开始' },
    { ask: '对了加一',
      code: 'score = 0\nfor j in range(5):\n    score = score + ____\nprint(score)',
      answers: ['1'], hint: '加多少' },
    { ask: '屏幕出现 答对 几 题',
      code: 'score = 3\nprint("答对", ____, "题")',
      answers: ['score'], hint: '分数在哪个盒子' },
    { ask: '每轮开始先清屏',
      code: 'import turtle\nfor j in range(5):\n    turtle.____()\n    turtle.dot(40)',
      answers: ['clear'], hint: '五个字母' },
    { ask: '一到五',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['5'], hint: '最多几个' },
    { ask: '画 n 个点',
      code: 'import turtle\nn = 3\nfor i in range(____):\n    turtle.dot(40)',
      answers: ['n'], hint: '盒子名' },
    { ask: '点大小 40',
      code: 'import turtle\nturtle.dot(____)',
      answers: ['40'], hint: '题目里写的 40' },
    { ask: '内层用 j（题目的写法）',
      code: 'import turtle\nfor i in range(3):\n    for ____ in range(2):\n        turtle.dot(40)',
      answers: ['j'], hint: '一个字母' }
  ],

  program: {
    title: '连玩五轮，最后报总分',
    note: '执行后会出现 1 到 5 五个按钮，一共五轮：每轮先清屏、随机画几个点，然后停下来问你（预填的答案会依次填进去）。\n五轮答完在下方写出总分。',
    inputs: ['3', '1', '5', '2', '4'],
    code: 'import random\nimport turtle\nscore = 0\nfor j in range(5):\n    turtle.clear()\n    n = random.randint(1, 5)\n    turtle.pu()\n    turtle.goto(-100, 0)\n    turtle.pd()\n    for i in range(n):\n        turtle.dot(40)\n        turtle.pu()\n        turtle.fd(80)\n        turtle.pd()\n    g = int(input("几个点？"))\n    if g == n:\n        score = score + 1\n        print("第", j + 1, "轮：对了")\n    else:\n        print("第", j + 1, "轮：错了，是", n)\nprint("答对", score, "题")\nturtle.pu()\nturtle.goto(-100, -120)\nturtle.pd()\nturtle.color("black")\nturtle.write("答对 " + str(score) + " 题")\nturtle.done()'
  }
};
