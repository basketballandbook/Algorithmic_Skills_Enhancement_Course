/* 游戏篇 第 60 课 · 大挑战：自己做一个 —— 全局第 120 课 */
window.LESSON_120 = {
  id: 'L120',
  g: 120,
  no: '游戏篇 第 60 课',
  title: '大挑战：自己做一个',
  desc: '游戏篇收官 / 综合',
  animal: 'goldbear',

  teach: {
  pages: [
      {
        t: '游戏篇最后一课',
        p: [
          '一百二十课走完了。这一课不教新东西 —— <b>把学过的拼成一个小游戏。</b>',
          '这个挑战版用了四样：<b>点击、判断、计分、变大。</b>',
          '而且它们全都在<b>同一个函数</b>里 —— 这就是「综合」。'
        ],
        tip: '综合课的难点不是新知识，是「怎么把它们放在一起」。',
        demo: `<svg viewBox="0 0 320 106">
      <g font-size="9" font-weight="800">
        <rect x="18" y="20" width="64" height="46" rx="8" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
        <text x="30" y="40" fill="#3f8a2f">点击</text><text x="28" y="56" font-size="9" fill="#78907c">onscreen</text>
        <rect x="90" y="20" width="64" height="46" rx="8" fill="#fff6cf" stroke="#e8a600" stroke-width="2"/>
        <text x="102" y="40" fill="#b37f00">判断</text><text x="108" y="56" font-size="9" fill="#78907c">and</text>
        <rect x="162" y="20" width="64" height="46" rx="8" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2"/>
        <text x="174" y="40" fill="#2f78a8">计分</text><text x="176" y="56" font-size="9" fill="#78907c">global</text>
        <rect x="234" y="20" width="64" height="46" rx="8" fill="#ffedeb" stroke="#f5b3ae" stroke-width="2"/>
        <text x="246" y="40" fill="#a3332c">变大</text><text x="250" y="56" font-size="9" fill="#78907c">size</text>
      </g>
      <text x="18" y="92" font-size="10" font-weight="800" fill="#c03a34">四样拼在一起，就是一个小游戏</text>
    </svg>`
      },
      {
        t: '规则先说清楚',
        p: [
          '<b>点右上角</b>（x&gt;0 且 y&gt;0）→ 画绿点、<b>加一分</b>',
          '<b>点其他地方</b> → 画红点、不加分',
          '<b>每点一次</b> → 点就变大一点',
          '<b>得分</b>一直显示在左上角',
          '<b>写程序之前，先把规则写成这样一句话 —— 代码就是照着它写的。</b>'
        ],
        tip: '规则能说清楚，代码就写一半了。'
      },
      {
        t: '第一样：点击',
        p: [
          '<b><code>def spot(x, y):</code></b> —— 收两个参数',
          '<b><code>turtle.onscreenclick(spot)</code></b> —— 登记点击',
          '<b>点击不用 listen。</b>',
          '于是每次点画布，spot 就被调用一次，<b>x、y 是点击的位置。</b>'
        ],
        tip: '点击函数必须带 x, y，这是第 79 课定下的规矩。'
      },
      {
        t: '第二样：判断',
        p: [
          '<b><code>if x &gt; 0 and y &gt; 0:</code></b> → 右上角 → 绿 + 加分',
          '<b><code>else:</code></b> → 其他位置 → 红，不加分',
          '<b>and 连两个条件</b>，两个都成立才算右上角（第 118 课学的）。',
          '<b>注意加分只写在 if 里面</b> —— 点错的地方不加分。'
        ],
        tip: '加分写在 if 里、不写在 else 里，这是「点对才加分」的关键。'
      },
      {
        t: '第三、四样：计分和变大',
        p: [
          '两个盒子写在函数外面：<b><code>score = 0</code></b>、<b><code>size = 1</code></b>',
          '函数里第一行：<b><code>global score, size</code></b>',
          '<b>注意！一句 global 可以声明两个盒子</b>，用逗号隔开。',
          '然后 <code>score = score + 1</code>（加分）、<code>size = size + 1</code>（变大）。'
        ],
        tip: 'global 写在函数最开头，一句可以管多个变量。'
      },
      {
        t: '四样合起来，就是一个小游戏',
        p: [
          '回顾一下这个函数做了几件事：',
          '<b>变大 → 判断区域 → 选颜色 → 加分 → 跳过去画点 → 更新得分</b>',
          '六件事，六个步骤，全在一个函数里，<b>按顺序执行</b>。',
          '<b>这就是为什么「写程序到最后，拼的不是语法，是想清楚每一步要什么」。</b>',
          '下一站是进阶篇 —— 那里会更难，但方法还是一样的。'
        ],
        tip: '把规则拆成步骤，一步步写，复杂的程序就不复杂了。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十四行：点击画点、右上角加分、点越点越大、左上角显示分数。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nscore = 0\nsize = 1\ndef spot(x, y):\n    global score, size\n    size = size + 1\n    if x > 0 and y > 0:\n        turtle.color("green")\n        score = score + 1\n    else:\n        turtle.color("red")\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(size * 4)\n    turtle.pu()\n    turtle.goto(-170, 130)\n    turtle.write("得分 " + str(score))\nturtle.onscreenclick(spot)\nturtle.done()',
        note: '<b>两个盒子 + 一个函数 + 一次绑定</b>。'
      },
      {
        t: '第 2~6 行：两个盒子和 global',
        code: 'score = 0\nsize = 1\ndef spot(x, y):\n    global score, size\n    size = size + 1',
        note: '<b><code>global score, size</code> 一句声明两个</b>（逗号隔开）。然后每点一次，size 就加一。'
      },
      {
        t: '第 7~12 行：判断区域',
        code: '    if x > 0 and y > 0:\n        turtle.color("green")\n        score = score + 1\n    else:\n        turtle.color("red")',
        note: '<b>右上角：绿 + 加分；其他地方：红，不加分。</b>注意加分行在 if 里面，所以点错不加分。'
      },
      {
        t: '这一段：画点 ／ 更新得分，绑点击',
        code: '    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(size * 4)\n    turtle.pu()\n    turtle.goto(-170, 130)\n    turtle.write("得分 " + str(score))\nturtle.onscreenclick(spot)',
        note: '<b><code>dot(size * 4)</code></b> —— 点的大小跟着 size 变，所以越点越大。<br><br><b>抬笔跳到左上角写分数</b>（抬笔才不会拖出线）。<b><code>str(score)</code> 是必须的</b> —— write 只收文字。'
      }
    ]
  },

  tf: [
    { q: '大挑战要把前面学的拼起来用。', a: true,
      why: '综合练习。' },
    { q: '点击加分要写 <code>global score</code>。', a: true,
      why: '要改外面的分数。' },
    { q: '只有点对位置才加分。', a: true,
      why: '条件判断决定加分不加分。' },
    { q: '掉头用 <code>seth(180)</code>。', a: true,
      why: '朝左。' },
    { q: '<code>global</code> 可以省略不写。', a: false,
      why: '不写外面的分数不会变。' },
    { q: '分数用 <code>score = score + 1</code> 加一。', a: true,
      why: '在原来基础上加。' },
    { q: '一个函数里只能写一个 <code>global</code>。', a: false,
      why: '想声明几个变量都行。' },
    { q: '计分器一开始要设成 1。', a: false,
      why: '要设成 0，从零分开始。' },
    { q: '点错了也应该加分。', a: false,
      why: '点错不加分，才叫“点对了”。' },
    { q: '可以用计数判断“到家了没有”。', a: true,
      why: '比如走满几步就赢。' }
  ],

  mc: [
    { q: '点击加分的函数里要写什么？',
      opts: ['<code>global score</code>', '<code>import score</code>'], a: 0,
      why: '改外面的分数。' },
    { q: '只有点对位置才怎样？',
      opts: ['加分', '不加分'], a: 0,
      why: '点对加分。' },
    { q: '<code>global</code> 能省略吗？',
      opts: ['能', '不能'], a: 1,
      why: '不能，省略了外面的变量不变。' },
    { q: '分数怎么写？',
      opts: ['<code>score = score + 1</code>', '<code>score = 1</code>'], a: 0,
      why: '在原来基础上加。' },
    { q: '一个函数里能有几个 <code>global</code>？',
      opts: ['只能一个', '想几个都行'], a: 1,
      why: '一个变量一句。' },
    { q: '计分器一开始设成几？',
      opts: ['<code>0</code>', '<code>1</code>'], a: 0,
      why: '从零开始。' },
    { q: '点错了应该加分吗？',
      opts: ['应该', '不应该'], a: 1,
      why: '不该。' },
    { q: '掉头用哪个？',
      opts: ['<code>seth(180)</code>', '<code>fd(20)</code>'], a: 0,
      why: 'seth 改朝向。' },
    { q: '大挑战是什么？',
      opts: ['把学过的拼起来', '只画一个点'], a: 0,
      why: '综合运用。' },
    { q: '点击要写 <code>listen</code> 吗？',
      opts: ['要', '不要'], a: 1,
      why: '点击不用。' }
  ],

  fill: [
    { ask: '走 20 步',
      code: 'import turtle\nturtle.fd(____)',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '每走一步加一',
      code: 'import turtle\nscore = 0\nscore = score + ____\nprint(score)',
      answers: ['1'], hint: '加多少' },
    { ask: '屏幕出现 走了 几 步',
      code: 'import turtle\nscore = 3\nprint("走了", ____, "步")',
      answers: ['score'], hint: '分数在哪个盒子' },
    { ask: '超过 200 就掉头',
      code: 'import turtle\nif turtle.xcor() > ____:\n    turtle.seth(180)',
      answers: ['200'], hint: '题目里写的 200' },
    { ask: '掉头朝左',
      code: 'import turtle\nif turtle.xcor() > 200:\n    turtle.seth(____)',
      answers: ['180'], hint: '朝左是几度' },
    { ask: '走满四步就到家',
      code: 'import turtle\nstep = 0\nif step == ____:\n    print("到家了")',
      answers: ['4'], hint: '几步到家' },
    { ask: '点击加分',
      code: 'import turtle\nscore = 0\ndef spot(x, y):\n    global score\n    score = score + 1\nturtle.____(spot)\nturtle.done()',
      answers: ['onscreenclick'], hint: '十三个字母' },
    { ask: '第一个参数叫 x',
      code: 'import turtle\ndef spot(____, y):\n    print(x, y)\nturtle.onscreenclick(spot)\nturtle.done()',
      answers: ['x'], hint: '横坐标那个字母' },
    { ask: 'size 每次加一',
      code: 'import turtle\nsize = 1\ndef spot(x, y):\n    global size\n    size = size + ____\n    turtle.dot(size * 4)\nturtle.onscreenclick(spot)\nturtle.done()',
      answers: ['1'], hint: '加多少' },
    { ask: 'score 和 size 都要改',
      code: 'import turtle\nsize = 1\nscore = 0\ndef spot(x, y):\n    global ____\n    size = size + 1\n    score = score + 1\nturtle.onscreenclick(spot)\nturtle.done()',
      answers: ['score, size'], hint: '两个名字，逗号加空格' }
  ],

  program: {
    title: '挑战版：点右上角加分，点哪儿都能画',
    note: '执行后点画布：右上角是绿色并且加一分，其他地方是红色不加分；而且每点一次，点就变大一点。\n这就是游戏篇的总结 —— 点击、判断、计分、变大，四样一起用。',
    code: 'import turtle\nscore = 0\nsize = 1\ndef spot(x, y):\n    global score, size\n    size = size + 1\n    if x > 0 and y > 0:\n        turtle.color("green")\n        score = score + 1\n    else:\n        turtle.color("red")\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(size * 4)\n    turtle.pu()\n    turtle.goto(-170, 130)\n    turtle.write("得分 " + str(score))\nturtle.onscreenclick(spot)\nturtle.done()'
  }
};
