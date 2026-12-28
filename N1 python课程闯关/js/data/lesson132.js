/* 进阶篇 第 12 课 · 答完接着出下一题 —— 全局第 132 课 */
window.LESSON_132 = {
  id: 'L132',
  g: 132,
  no: '进阶篇 第 12 课',
  title: '答完接着出下一题',
  desc: 'question() + global',
  animal: 'plumfox',
  teach: {
  pages: [
      {
        t: '答对一题，接着出下一题',
        p: [
          '上一课答对就画个绿点，然后就没了。',
          '真正的答题游戏要<b>一题接一题</b>：答对了，旧题消失，新题出来。',
          '办法：<b>把「出题」装进函数，答对时再喊一次。</b>'
        ],
        tip: '「答对 → 出新题」是答题游戏能一直玩下去的关键。',
        demo: `<svg viewBox="0 0 320 106">
      <rect x="22" y="16" width="130" height="34" rx="7" fill="#fff6cf" stroke="#e8a600" stroke-width="2"/>
      <text x="34" y="38" font-size="11" font-family="Consolas,monospace" fill="#b37f00">42 ÷ 7 = ?</text>
      <path d="M72 52 V68" stroke="#c03a34" stroke-width="3" marker-end="url(#a132)"/>
      <defs><marker id="a132" markerWidth="8" markerHeight="8" refX="4" refY="6" orient="auto">
        <path d="M0 0 L8 0 L4 8 Z" fill="#c03a34"/></marker></defs>
      <text x="88" y="66" font-size="9" font-weight="800" fill="#c03a34">答对 → 出新题</text>
      <rect x="22" y="72" width="130" height="28" rx="7" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
      <text x="34" y="91" font-size="10.5" font-family="Consolas,monospace" fill="#3f8a2f">36 ÷ 6 = ?</text>
      <text x="176" y="42" font-size="9.5" font-weight="800" fill="#78907c">question()</text>
      <text x="176" y="62" font-size="9" font-weight="700" fill="#78907c">擦掉旧题</text>
      <text x="176" y="80" font-size="9" font-weight="700" fill="#78907c">再写新题</text>
      <text x="176" y="98" font-size="9" font-weight="700" fill="#78907c">一题接一题</text>
    </svg>`
      },
      {
        t: '第一步：把出题装进 question()',
        p: [
          '<b><code>def question():</code></b> 里做四件事：',
          '<b>① 抽数字</b>（n、b）',
          '<b>② 算被除数</b>（a = n * b）',
          '<b>③ 拼题目</b>（ti）',
          '<b>④ <code>clear()</code> 擦掉旧的，<code>write(ti)</code> 写新的</b>',
          '四步一条龙，喊一次就出一道新题。'
        ],
        tip: '「出题」是个完整的流程，正适合包成函数。'
      },
      {
        t: '关键：global 声明四个变量',
        p: [
          '函数里要给 <code>n</code>、<code>b</code>、<code>a</code>、<code>ti</code> 赋值',
          '所以必须写 <b><code>global n, b, a, ti</code></b> —— <b>一句声明四个，用逗号隔开</b>。',
          '不写的话，函数里会创建四个<b>局部变量</b>，外面的还是 0 和空字符串。',
          '<b>结果：check 里拿到的 n 永远是 0，永远答不对。</b>'
        ],
        tip: '要改几个外面的变量，就 global 几个（第 71、120 课）。'
      },
      {
        t: '第二步：答对了再喊一次',
        p: [
          '<code>check</code> 里：',
          '<b><code>if g == n:</code></b> → print「答对了」→ <b><code>question()</code></b>',
          '<b><code>else:</code></b> → print「再试试」（不出新题）',
          '<b>答对才出新题，答错原地重试 —— 这就是规则。</b>',
          '于是「答对 → 新题 → 答对 → 新题」就循环起来了。'
        ],
        tip: '函数里喊函数，让程序「自己往下走」。'
      },
      {
        t: '注意 clear 和写的顺序',
        p: [
          'question 里的顺序是：<b>先算好 ti，再 clear，最后 write</b>。',
          '<b>为什么 clear 要在 write 之前？</b>因为 clear 会擦掉所有东西，包括刚写的字。',
          '顺序反了的话，写上去的字立刻被擦掉，<b>屏幕上什么都没有</b>。',
          '<b>「先擦后写」—— 擦和写永远是这个顺序。</b>'
        ],
        tip: '这是第 126 课「擦完必挪」的延伸：擦完还要写。'
      },
      {
        t: '主程序里要先喊一次',
        p: [
          '注意主程序里有一句 <b><code>question()</code></b>，写在 onkey 之前。',
          '因为<b>函数定义了不会自动执行</b> —— 必须先喊一次，第一题才会出来。',
          '如果忘了这一句，程序启动后屏幕上什么都没有，按数字键也没用。',
          '<b>「定义 ≠ 执行」，这是第 55 课那句老话。</b>'
        ],
        tip: '忘了先喊一次，就是「开局一片空白」。'
      }
    ]
  },

  walk: {
    lead: '这段程序三十九行：question 出题，check 判断，答对就再出题。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nn = 0\nb = 0\na = 0\nti = ""\ndef question():\n    global n, b, a, ti\n    n = random.randint(1, 5)\n    b = random.randint(2, 9)\n    a = n * b\n    ti = str(a) + " ÷ " + str(b) + " = ?"\n    turtle.clear()\n    turtle.pu()\n    turtle.goto(-140, 150)\n    turtle.pd()\n    turtle.write(ti)\n    turtle.pu()\n    turtle.goto(0, 0)\n    turtle.pd()\ndef check(g):\n    print("你按了", g)\n    if g == n:\n        print("答对了！")\n        question()\n    else:\n        print("再试试")\ndef key1():\n    check(1)\n\ndef key5():\n    check(5)\nquestion()\nturtle.onkey(key1, "1")\nturtle.onkey(key5, "5")\nturtle.listen()\nturtle.done()',
        note: '<b>四个盒子 + question + check + 转接头</b>。'
      },
      {
        t: '第 3~7 行：四个盒子先开好',
        code: 'n = 0\nb = 0\na = 0\nti = ""',
        note: '<b>n 答案、b 除数、a 被除数、ti 题目文字</b>。先给出初始值，函数里才能用 global 去改。'
      },
      {
        t: '第 8~14 行：question 的头（抽数 + 拼题）',
        code: 'def question():\n    global n, b, a, ti\n    n = random.randint(1, 5)\n    b = random.randint(2, 9)\n    a = n * b\n    ti = str(a) + " ÷ " + str(b) + " = ?"',
        note: '<b><code>global</code> 一句声明四个</b>，然后<b>倒过来算出题</b>（第 127 课），最后拼成文字。'
      },
      {
        t: '这一段：擦掉旧的，写新的 ／ 剩下：判断 + 答对再出题',
        code: '    turtle.clear()\n    turtle.pu()\n    turtle.goto(-140, 150)\n    turtle.pd()\n    turtle.write(ti)\n    turtle.pu()\n    turtle.goto(0, 0)\n    turtle.pd()\ndef check(g):\n    print("你按了", g)\n    if g == n:\n        print("答对了！")\n        question()\n    else:\n        print("再试试")',
        note: '<b><code>clear()</code> 先擦干净</b>，再跳到上方写新题。最后两行 <code>pu/goto(0,0)/pd</code> 是把海龟送回中间，方便下一题画东西。<br><br><b>答对就喊 <code>question()</code> 出新题</b>，答错就说「再试试」。<b>一句 question() 就让游戏转起来了。</b>'
      }
    ]
  },

  tf: [
    { q: '出题装进函数 <code>question()</code>。', a: true, why: '一段代码一个函数。' },
    { q: '函数里要改外面的变量，得写 <code>global</code>。', a: true, why: '不写改不了外面。' },
    { q: '出题前要先 <code>clear()</code> 擦掉旧题。', a: true, why: '不擦会叠在一起。' },
    { q: '题目用 <code>write</code> 写到画布上。', a: true, why: 'write 写字。' },
    { q: '程序开始时先调一次 <code>question()</code> 出第一题。', a: true, why: '不然画布是空的。' },
    { q: '可以只声明 <code>global n</code>，其他变量不用管。', a: false, why: 'b、a、ti 也要改，都要声明。' },
    { q: '答对了要接着出下一题。', a: true, why: '这样才能一直玩。' },
    { q: '<code>global</code> 可以写在函数的任何位置。', a: false, why: '要写在函数体最前面（用之前）。' },
    { q: '<code>a = n * b</code> 会让答案带小数。', a: false, why: '倒过来算正好整除，不会有小数。' },
    { q: '不理会 old 题，直接再写一遍就行。', a: false, why: '会叠在一起看不清。' }
  ],

  mc: [
    { q: '出题装在哪个函数里？',
      opts: ['<code>question</code>', '<code>check</code>'], a: 0, why: 'question 管出题。' },
    { q: '要改外面的变量必须写什么？',
      opts: ['<code>global</code>', '<code>import</code>'], a: 0, why: 'global 声明。' },
    { q: '出题前先做什么？',
      opts: ['直接写新的', '<code>clear()</code> 擦掉旧题'], a: 1, why: '不擦会重叠。' },
    { q: '题目写到画布用哪个？',
      opts: ['<code>print</code>', '<code>write</code>'], a: 1, why: 'write 写画布。' },
    { q: '开局怎么出第一题？',
      opts: ['什么都不用', '调一次 <code>question()</code>'], a: 1, why: '要调一次。' },
    { q: '<code>global</code> 要写在什么位置？',
      opts: ['函数体最前面', '函数外面'], a: 0, why: '用之前声明。' },
    { q: '答对了要做什么？',
      opts: ['结束程序', '再出下一题'], a: 1, why: '接着出题。' },
    { q: '只声明 <code>global n</code> 够吗？',
      opts: ['够', '不够'], a: 1, why: 'b、a、ti 也要。' },
    { q: '不擦旧题直接写会怎样？',
      opts: ['叠在一起', '没事'], a: 0, why: '看不清。' },
    { q: '<code>a = n * b</code> 有什么用？',
      opts: ['保证整除', '让题目变难'], a: 0, why: '倒着算。' }
  ],

  fill: [
    { ask: 'n 要在 1 到 9 之间',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['9'], hint: '到几为止' },
    { ask: '函数里能改外面的 n',
      code: 'import turtle\nimport random\nn = 5\ndef question():\n    ____ n\n    n = random.randint(1, 9)\nturtle.done()',
      answers: ['global'], hint: '六个字母' },
    { ask: '出题前先擦掉旧的',
      code: 'import turtle\ndef question():\n    turtle.____()\n    turtle.write("题")\nturtle.done()',
      answers: ['clear'], hint: '五个字母' },
    { ask: '把题目写到画布',
      code: 'import turtle\ndef question():\n    turtle.clear()\n    turtle.____("12 / 3 = ?")\nturtle.done()',
      answers: ['write'], hint: '五个字母' },
    { ask: '程序开始时先出一题',
      code: 'import turtle\ndef question():\n    turtle.write("题")\n____()\nturtle.done()',
      answers: ['question'], hint: '出题那个函数' },
    { ask: 'n、b、a、ti 都要改',
      code: 'import turtle\nimport random\nn = 0\nb = 0\na = 0\nti = ""\ndef question():\n    global ____\n    n = random.randint(1, 9)\nturtle.done()',
      answers: ['n, b, a, ti'], hint: '四个名字，逗号加空格' },
    { ask: 'a = n * b',
      code: 'n = 6\nb = 7\na = n ____ b\nprint(a)',
      answers: ['*'], hint: '一个符号：乘号' },
    { ask: 'a 要变成文字',
      code: 'a = 42\nti = ____(a) + " ÷ 7 = ?"\nprint(ti)',
      answers: ['str'], hint: '三个字母' },
    { ask: '除数 2 到 9',
      code: 'import random\nb = random.randint(____, 9)\nprint(b)',
      answers: ['2'], hint: '从几开始' },
    { ask: '题目写在 150 的高度',
      code: 'import turtle\nturtle.pu()\nturtle.goto(-140, ____)\nturtle.pd()\nturtle.write("题")',
      answers: ['150'], hint: '纵坐标' }
  ],

  program: {
    title: '答对了自动出下一题',
    note: '执行后出现 1 到 5 五个按钮，画布上是一道除法题。答对之后程序会自己擦掉旧题、出一道新题；答错就提示再试试。\n关键在 check 里那句「答对了就再调一次 question()」。',
    code: 'import random\nimport turtle\nn = 0\nb = 0\na = 0\nti = ""\ndef question():\n    global n, b, a, ti\n    n = random.randint(1, 5)\n    b = random.randint(2, 9)\n    a = n * b\n    ti = str(a) + " ÷ " + str(b) + " = ?"\n    turtle.clear()\n    turtle.pu()\n    turtle.goto(-140, 150)\n    turtle.pd()\n    turtle.write(ti)\n    turtle.pu()\n    turtle.goto(0, 0)\n    turtle.pd()\ndef check(g):\n    print("你按了", g)\n    if g == n:\n        print("答对了！")\n        question()\n    else:\n        print("再试试")\ndef key1():\n    check(1)\ndef key2():\n    check(2)\ndef key3():\n    check(3)\ndef key4():\n    check(4)\ndef key5():\n    check(5)\nquestion()\nturtle.onkey(key1, "1")\nturtle.onkey(key2, "2")\nturtle.onkey(key3, "3")\nturtle.onkey(key4, "4")\nturtle.onkey(key5, "5")\nturtle.listen()\nturtle.done()'
  }
};
