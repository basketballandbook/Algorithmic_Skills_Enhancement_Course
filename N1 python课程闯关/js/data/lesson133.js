/* 进阶篇 第 13 课 · 记分，还有别让玩家钻空子 —— 全局第 133 课 */
window.LESSON_133 = {
  id: 'L133',
  g: 133,
  no: '进阶篇 第 13 课',
  title: '记分，还有别让玩家钻空子',
  desc: 'over 标记 + return 提前退出',
  animal: 'sandseal',

  teach: {
    pages: [
      {
        t: '加了记分，就有人想刷分',
        p: [
          '第 131 课加了「答对加分」。',
          '但马上有人发现：<b>同一个键一直按，一直加分！</b>',
          '这就是漏洞 —— 写游戏时要想到<b>「别人会怎么钻空子」</b>。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="24" y="10" width="272" height="42" rx="7" fill="#ffedeb" stroke="#f5b3ae" stroke-width="2"/>
      <text x="36" y="36" font-size="10.5" font-family="Consolas,monospace" fill="#a3332c">按 3 → 答对 +1　　再按 3 → 又 +1 ✗</text>
      <rect x="24" y="60" width="272" height="42" rx="7" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
      <text x="36" y="86" font-size="10.5" font-family="Consolas,monospace" fill="#3f8a2f">按 3 → +1　　再按 3 → 不许加 ✓</text>
    </svg>`,
        note: '同一题只能得一次分'
      },
      {
        t: '办法：用一个 over 记「答过了没」',
        p: [
          '<b><code>over = 0</code></b> —— 0 表示「这题还没答」',
          '答完之后改成 <b><code>over = 1</code></b> —— 1 表示「已经答过了」',
          '下次再按，check 一进门就看到 <code>over == 1</code> ——<b>直接不给分。</b>',
          '<b>这就是第 97 课那个「小旗子」的又一次使用。</b>'
        ],
        tip: 'over 的意思是「结束、完了」—— 这题已经结束了。'
      },
      {
        t: '关键：用 return 提前退出',
        p: [
          '<b><code>if over == 1:</code></b> → print「答过了」→ <b><code>return</code></b>',
          '<b><code>return</code> 会立刻结束整个函数</b>，后面所有的代码都不执行了。',
          '所以后面那些「加分、减分」的代码根本走不到 —— <b>一分都不给。</b>',
          '<b>这比「用 if 把后面全包起来」更干净。</b>'
        ],
        tip: 'return 是「提前下班」，不只是「交回结果」。'
      },
      {
        t: '什么时候把 over 改回 0',
        p: [
          '出<b>下一题</b>的时候！所以 <code>over = 0</code> 写在 <code>question()</code> 里面。',
          '于是流程是：<b>出新题 → over 清零 → 答一次 → over 变 1 → 再答就不给分 → 出新题再清零</b>。',
          '如果忘了清零，那<b>第一题之后所有的题都不能答了</b>。',
          '<b>状态标记要「用完就重置」。</b>'
        ],
        tip: 'over 清零写在出新题里，这是最容易漏的一步。'
      },
      {
        t: '这一课还有答错扣分',
        p: [
          '<b>答对 <code>score = score + 1</code></b>',
          '<b>答错 <code>score = score - 1</code></b>',
          '这就是第 105 课「加分的秘密」的做法 —— <b>一加一减，分数会动。</b>',
          '所以乱按会掉分，但<b>因为 over 的存在，同一题只能掉一次</b>（答过就不能再答）。'
        ],
        tip: '防作弊 + 扣分 = 玩家必须认真答题。'
      },
      {
        t: '写游戏要想到「别人会怎么钻空子」',
        p: [
          '这一课真正教的是<b>一种思维方式</b>：',
          '<b>玩家会一直按同一个键吗？</b> → over 挡住',
          '<b>玩家会在时间到了之后继续按吗？</b> → 需要一个「结束」标记',
          '<b>玩家会输超大数字吗？</b> → 需要输入检查',
          '<b>好的游戏设计，一半是在想「怎样会被玩坏」。</b>',
          '这不是防坏人，是<b>让规则公平</b>。'
        ],
        tip: '写程序时要站在「最调皮的用户」的角度想一遍。'
      }
    ]
  },

  walk: {
    lead: '这段程序四十一行：over 挡住重复答题，答对加一分、答错减一分。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nscore = 0\nover = 0\nn = 0\ndef question():\n    global n, over\n    n = random.randint(1, 5)\n    over = 0\n    turtle.clear()\n    turtle.pu()\n    turtle.goto(-140, 150)\n    turtle.pd()\n    turtle.write("猜一个 1 到 5 的数，按空格换题")\n    print("新题目，答案是", n)\ndef check(g):\n    global score, over\n    if over == 1:\n        print("这题已经答过了，不能再得分")\n        return\n    over = 1\n    if g == n:\n        score = score + 1\n        print("答对了！得分", score)\n    else:\n        score = score - 1\n        print("答错了，得分", score)\ndef key1():\n    check(1)\n\ndef key5():\n    check(5)\nquestion()\nturtle.onkey(key1, "1")\nturtle.onkey(key5, "5")\nturtle.onkey(question, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>三个盒子（score / over / n）+ 两个函数 + 转接头</b>。'
      },
      {
        t: '第 3~5 行：三个盒子',
        code: 'score = 0\nover = 0\nn = 0',
        note: '<b>score 记分、over 记答过没、n 是答案。</b>三个都要在函数外，才能被 global 改。'
      },
      {
        t: '第 6~14 行：出新题时把 over 清零',
        code: 'def question():\n    global n, over\n    n = random.randint(1, 5)\n    over = 0',
        note: '<b>抽新答案 + <code>over = 0</code> 清零</b> —— 这一步千万不能漏，不然第一题之后就不能答了。'
      },
      {
        t: '这一段：进门先查 over ／ 剩下：答对加分、答错扣分',
        code: 'def check(g):\n    global score, over\n    if over == 1:\n        print("这题已经答过了，不能再得分")\n        return\n    over = 1\n    if g == n:\n        score = score + 1\n        print("答对了！得分", score)\n    else:\n        score = score - 1\n        print("答错了，得分", score)',
        note: '<b>答过了就直接 <code>return</code>，一分不给。</b>没答过就把 over 设成 1（表示这次答了），再往下走。<br><br><b>对 +1、错 -1。</b>因为前面已经 return 掉了「答过的」，所以<b>每题最多只能动一次分数</b> —— 刷分被挡住了。'
      }
    ]
  },

  tf: [
    { q: '<code>over</code> 用来记「这题答过了没有」。', a: true, why: '一个状态标记。' },
    { q: '一开始 <code>over</code> 是 0。', a: true, why: '还没答过。' },
    { q: '答完把 <code>over</code> 改成 1。', a: true, why: '记下答过了。' },
    { q: '答过了就 <code>return</code> 提前退出。', a: true, why: '不给分。' },
    { q: '答对了应该扣分。', a: false, why: '答对加分，答错才扣分。' },
    { q: '答错了也要加分。', a: false, why: '答错要扣分。' },
    { q: '不用 <code>over</code> 标记也不会被钻空子。', a: false, why: '没有标记，按住同一个键就能一直加分。' },
    { q: '<code>global</code> 能改外面的 <code>score</code> 和 <code>over</code>。', a: true, why: '声明了就能改。' },
    { q: '答错加分用减号。', a: false, why: '答错是 <code>score = score - 1</code>，扣分。' },
    { q: '一个函数里不能同时改两个外面的变量。', a: false, why: '可以，<code>global score, over</code> 就行。' }
  ],

  mc: [
    { q: '<code>over</code> 记什么？',
      opts: ['这题答过了没有', '分数'], a: 0, why: '状态标记。' },
    { q: '<code>over</code> 一开始是几？',
      opts: ['<code>0</code>', '<code>1</code>'], a: 0, why: '还没答过。' },
    { q: '答完 <code>over</code> 改成几？',
      opts: ['<code>0</code>', '<code>1</code>'], a: 1, why: '记下答过了。' },
    { q: '答过了怎么处理？',
      opts: ['继续加分', '<code>return</code> 提前退出'], a: 1, why: '不给分。' },
    { q: '答对了怎么记？',
      opts: ['<code>score = score + 1</code>', '<code>score = 1</code>'], a: 0, why: '在原来基础上加。' },
    { q: '不写 <code>over</code> 会怎样？',
      opts: ['能重复得分', '没事'], a: 0, why: '会被刷分。' },
    { q: '一个函数能同时改两个变量吗？',
      opts: ['不能', '能'], a: 1, why: '可以。' },
    { q: '答错扣一分用哪个符号？',
      opts: ['<code>+</code>', '<code>-</code>'], a: 1, why: '减号扣分。' },
    { q: '<code>over == 1</code> 表示什么？',
      opts: ['还没答', '答过了'], a: 1, why: '1 表示答过了。' },
    { q: '<code>global</code> 要写在函数里吗？',
      opts: ['要', '不要'], a: 0, why: '写在函数体最前面。' }
  ],

  fill: [
    { ask: '一开始 over 是 0',
      code: 'import turtle\nover = ____\ndef check(g):\n    print(g)\nturtle.done()',
      answers: ['0'], hint: '还没答过' },
    { ask: '答完把 over 改成 1',
      code: 'import turtle\nover = 0\ndef check(g):\n    global over\n    over = ____\nturtle.done()',
      answers: ['1'], hint: '1 表示答过了' },
    { ask: '答过了就提前退出',
      code: 'import turtle\nover = 1\ndef check(g):\n    if over ____ 1:\n        return\nturtle.done()',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '那两个字是什么',
      code: 'import turtle\nover = 1\ndef check(g):\n    if over == 1:\n        ____\nturtle.done()',
      answers: ['return'], hint: '六个字母' },
    { ask: '函数里能改外面的 over',
      code: 'import turtle\nover = 0\ndef check(g):\n    ____ over\n    over = 1\nturtle.done()',
      answers: ['global'], hint: '六个字母' },
    { ask: 'score 一开始是 0',
      code: 'import turtle\nscore = ____\ndef check(g):\n    print(score)\nturtle.done()',
      answers: ['0'], hint: '从几分开始' },
    { ask: '对了加一分',
      code: 'import turtle\nscore = 0\ndef check(g):\n    global score\n    score = score + ____\nturtle.done()',
      answers: ['1'], hint: '加多少' },
    { ask: '屏幕出现 得分 几',
      code: 'import turtle\nscore = 5\ndef check(g):\n    print("得分", ____)\nturtle.done()',
      answers: ['score'], hint: '分数在哪个盒子' },
    { ask: '错了扣一分（补上符号）',
      code: 'import turtle\nscore = 3\ndef check(g):\n    global score\n    score = score ____ 1\nturtle.done()',
      answers: ['-'], hint: '一个符号：减号' },
    { ask: 'score 和 over 都要改',
      code: 'import turtle\nscore = 0\nover = 0\ndef check(g):\n    global ____\n    score = score + 1\n    over = 1\nturtle.done()',
      answers: ['score, over'], hint: '两个名字，逗号加空格' }
  ],

  program: {
    title: '答对加分，答过的题不能重复得分',
    note: '执行后出现 1 到 5 五个按钮和「空格」。先按一个数字答题，然后再按同一个数字 —— 会被告知「这题已经答过了」，分数不变。\n按空格出下一题，才能接着答。这就是防作弊。',
    code: 'import random\nimport turtle\nscore = 0\nover = 0\nn = 0\ndef question():\n    global n, over\n    n = random.randint(1, 5)\n    over = 0\n    turtle.clear()\n    turtle.pu()\n    turtle.goto(-140, 150)\n    turtle.pd()\n    turtle.write("猜一个 1 到 5 的数，按空格换题")\n    print("新题目，答案是", n)\ndef check(g):\n    global score, over\n    if over == 1:\n        print("这题已经答过了，不能再得分")\n        return\n    over = 1\n    if g == n:\n        score = score + 1\n        print("答对了！得分", score)\n    else:\n        score = score - 1\n        print("答错了，得分", score)\ndef key1():\n    check(1)\ndef key2():\n    check(2)\ndef key3():\n    check(3)\ndef key4():\n    check(4)\ndef key5():\n    check(5)\nquestion()\nturtle.onkey(key1, "1")\nturtle.onkey(key2, "2")\nturtle.onkey(key3, "3")\nturtle.onkey(key4, "4")\nturtle.onkey(key5, "5")\nturtle.onkey(question, "space")\nturtle.listen()\nturtle.done()'
  }
};
