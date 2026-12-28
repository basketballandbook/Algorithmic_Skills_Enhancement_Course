/* 进阶篇 第 30 课 · 最后一课：你自己设计 —— 全局第 150 课 */
window.LESSON_150 = {
  id: 'L150',
  g: 150,
  no: '进阶篇 第 30 课',
  title: '最后一课：你自己设计',
  desc: '全册收官 / 自己动手',
  animal: 'mintowl',
  teach: {
  pages: [
      {
        t: '150 关走完了',
        p: [
          '从第 1 课「这是你的画笔」，到现在 —— <b>150 关。</b>',
          '最后一课<b>没有新知识</b>，只有一件事：<b>你自己做一个。</b>',
          '这一课给你一个「五段结构」的示范，然后轮到你了。'
        ],
        tip: '这一课的重点是你动手，不是看讲解。',
        demo: `<svg viewBox="0 0 320 104">
      <g font-size="8.5" font-weight="800">
        <rect x="12" y="18" width="54" height="34" rx="7" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
        <text x="22" y="38" fill="#3f8a2f">①import</text>
        <rect x="74" y="18" width="54" height="34" rx="7" fill="#fff6cf" stroke="#e8a600" stroke-width="2"/>
        <text x="82" y="38" fill="#b37f00">②score</text>
        <rect x="136" y="18" width="54" height="34" rx="7" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2"/>
        <text x="146" y="38" fill="#2f78a8">③零件</text>
        <rect x="198" y="18" width="54" height="34" rx="7" fill="#f4eefc" stroke="#c9b4e8" stroke-width="2"/>
        <text x="210" y="38" fill="#6b4fa0">④play</text>
        <rect x="260" y="18" width="52" height="34" rx="7" fill="#ffedeb" stroke="#f5b3ae" stroke-width="2"/>
        <text x="270" y="38" fill="#a3332c">⑤按键</text>
      </g>
      <text x="12" y="76" font-size="9.5" font-weight="800" fill="#c03a34">五段结构 —— 照着填就不会乱</text>
      <text x="12" y="94" font-size="9" font-weight="700" fill="#78907c">最后这一课，轮到你写自己的</text>
    </svg>`
      },
      {
        t: '一个游戏大概分五段',
        p: [
          '<b>① <code>import</code></b> —— 拿工具箱',
          '<b>② <code>score = 0</code></b> —— 分数从零开始',
          '<b>③ 小零件的函数</b> —— 比如 <code>star()</code>、<code>firework()</code>',
          '<b>④ 主函数 <code>play()</code></b> —— 一次按键要做的事',
          '<b>⑤ <code>onkey</code> + <code>listen</code></b> —— 绑键等玩家',
          '<b>按这个顺序写，程序不会乱。</b>'
        ],
        tip: '五段结构是「模板」，照着填就行。'
      },
      {
        t: '能用的东西都在这儿了',
        p: [
          '挑几样拼起来就行：',
          '<b>画</b>：<code>dot</code>、<code>circle</code>、<code>fd</code>、<code>goto</code>、<code>write</code>、<code>star</code>',
          '<b>随机</b>：<code>randint</code>',
          '<b>逻辑</b>：<code>if</code>、<code>for</code>、<code>while</code>、<code>and</code>',
          '<b>组织</b>：<code>def</code>、参数、<code>return</code>、<code>global</code>',
          '<b>交互</b>：<code>onkey</code>、<code>onscreenclick</code>、<code>input</code>'
        ],
        tip: '这五类东西，够做几十种小游戏了。'
      },
      {
        t: '先让它跑起来，再让它好玩',
        p: [
          '很多人卡住，是因为<b>一上来就想做得完美</b>。',
          '正确的顺序是：',
          '<b>① 先做一个「能动」的最简版</b>（哪怕很丑）',
          '<b>② 再加一个功能，跑一次</b>',
          '<b>③ 再加一个，再跑一次</b>',
          '<b>「能跑」比「好看」重要一百倍。</b>'
        ],
        tip: '每加一点就跑一次，出错时你才知道是哪一步的问题。'
      },
      {
        t: '跑不起来怎么办',
        p: [
          '有个特别有用的技巧：<b>把不想做的部分写成 <code>pass</code></b>。',
          '<code>pass</code> 的意思是「<b>这里什么都不做</b>」，但它让程序<b>不报错</b>。',
          '于是你可以「一段一段加」，而不是「全写完再一起调」。',
          '<code>if</code> 下面、<code>def</code> 下面、<code>for</code> 下面都可以先放 <code>pass</code>。',
          '<b>这是「先搭骨架，再填肉」的写法。</b>'
        ],
        tip: 'pass 是占位符 —— 先让它合法，再让它有用。'
      },
      {
        t: '示范程序：按空格画一颗星、加一分',
        p: [
          '五段结构都齐了：<b>import → score → star() → play() → onkey+listen</b>。',
          '按一次空格：分数加一、清屏、在<b>新位置</b>画一颗小金星、写出得分。',
          '注意 <b><code>(-150 + (score % 8) * 40, 0)</code></b> —— 用分数算位置，所以星星一个个往右排。',
          '<b>把它改成你自己的游戏吧：加个倒计时、换个形状、来点随机。</b>'
        ],
        tip: '照着这个骨架改，比从零开始容易得多。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十一行：五段结构 —— import、score、star、play、onkey。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nscore = 0\ndef star(size):\n    turtle.color("gold")\n    turtle.width(2)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)\ndef play():\n    global score\n    score = score + 1\n    turtle.clear()\n    turtle.pu()\n    turtle.goto(-150 + (score % 8) * 40, 0)\n    turtle.pd()\n    star(22)\n    turtle.pu()\n    turtle.goto(-150, 110)\n    turtle.pd()\n    turtle.color("black")\n    turtle.write("得分 " + str(score))\nturtle.onkey(play, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>五段结构一目了然</b>：工具箱、分数、零件、主函数、绑定。'
      },
      {
        t: '第 1~3 行：①② 工具箱和分数',
        code: 'import random\nimport turtle\nscore = 0',
        note: '<b>拿工具箱、分数从零开始。</b>（这一课其实没用到 random —— 但按结构留着，方便你以后加随机功能。）'
      },
      {
        t: '第 4~9 行：③ 小零件',
        code: 'def star(size):\n    turtle.color("gold")\n    turtle.width(2)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)',
        note: '<b>星星的老配方</b>（第 125 课）。尺寸带参数，所以能画不同大小。'
      },
      {
        t: '这一段：④ 主函数上半 ／ ④ 下半 + ⑤ 绑定',
        code: 'def play():\n    global score\n    score = score + 1\n    turtle.clear()\n    turtle.pu()\n    turtle.goto(-150 + (score % 8) * 40, 0)\n    turtle.pd()\n    star(22)\n    turtle.pu()\n    turtle.goto(-150, 110)\n    turtle.pd()\n    turtle.color("black")\n    turtle.write("得分 " + str(score))\nturtle.onkey(play, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>加一分 → 清屏 → 算位置跳过去。</b><code>(score % 8) * 40</code> 让星星最多排八颗、然后回到左边重新排。<br><br><b>画星星、写分数，然后绑空格。</b>之后每按一次空格，就多一颗星星、多一分。<b>现在轮到你了 —— 把它改成你自己的游戏。</b>'
      }
    ]
  },

  tf: [
    { q: '第一段要把工具箱拿来（<code>import</code>）。', a: true, why: '不 import 用不了。' },
    { q: '分数盒子从 0 开始。', a: true, why: '从零计分。' },
    { q: '画星的小零件可以装成函数。', a: true, why: '方便重复用。' },
    { q: '主函数可以叫 <code>play</code>。', a: true, why: '名字随便起。' },
    { q: '按键要 <code>listen</code> 才等得到。', a: true, why: '不写收不到。' },
    { q: '自己的游戏不用 <code>import</code>。', a: false, why: '用 turtle / random 就得 import。' },
    { q: '<code>pass</code> 表示「结束程序」。', a: false, why: 'pass 是「什么都不做」。' },
    { q: '跑不起来才是好的开始。', a: false, why: '先让它跑起来，再让它好玩。' },
    { q: '小零件函数只能用一次。', a: false, why: '可以反复调用。' },
    { q: '分数盒子可以不初始化。', a: false, why: '要先赋值才能 score = score + 1。' }
  ],

  mc: [
    { q: '第一段做什么？',
      opts: ['import 工具箱', '画星星'], a: 0, why: '先拿工具。' },
    { q: '分数盒子从几开始？',
      opts: ['<code>0</code>', '<code>1</code>'], a: 0, why: '从零计分。' },
    { q: '画星的小零件装成什么？',
      opts: ['函数', '循环'], a: 0, why: '装成函数。' },
    { q: '等按键要写什么？',
      opts: ['<code>listen</code>', '<code>done</code>'], a: 0, why: 'listen 开始收。' },
    { q: '<code>pass</code> 是什么意思？',
      opts: ['什么都不做', '结束程序'], a: 0, why: '占位用。' },
    { q: '自己的游戏不用 import 吗？',
      opts: ['对', '错'], a: 1, why: '要用就得 import。' },
    { q: '<code>pass</code> 是结束程序吗？',
      opts: ['是', '不是'], a: 1, why: '不是。' },
    { q: '小零件函数只能用一次吗？',
      opts: ['是', '不是'], a: 1, why: '能反复用。' },
    { q: '分数盒子可以不初始化吗？',
      opts: ['可以', '不可以'], a: 1, why: '要先赋值。' },
    { q: '先写能跑起来的版本好吗？',
      opts: ['好', '不好'], a: 0, why: '先跑起来再改进。' }
  ],

  fill: [
    { ask: '把工具箱拿来',
      code: '____ turtle\nimport random\nturtle.done()',
      answers: ['import'], hint: '六个字母' },
    { ask: '分数盒子从零开始',
      code: 'import turtle\nscore = ____\ndef play():\n    print(score)\nturtle.done()',
      answers: ['0'], hint: '从几分开始' },
    { ask: '定义画星的小零件',
      code: 'import turtle\ndef ____(size):\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)\nturtle.done()',
      answers: ['star'], hint: '四个字母' },
    { ask: '函数叫 play',
      code: 'import turtle\ndef ____():\n    print("玩")\nturtle.onkey(play, "space")\nturtle.listen()\nturtle.done()',
      answers: ['play'], hint: '四个字母' },
    { ask: '等按键',
      code: 'import turtle\ndef play():\n    print("玩")\nturtle.onkey(play, "space")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '六个字母' },
    { ask: '题目在第五段（第 5 段是几）',
      code: 'print("第", ____, "段：listen")\n# 五段里的最后一段',
      answers: ['5'], hint: '一个数字' },
    { ask: '对错画面在第四段（用哪种颜色表示对）',
      code: 'import turtle\nturtle.color("____")\nturtle.dot(40)',
      answers: ['green'], hint: '表示对' },
    { ask: '规则在第二段和第五段（第二段是几）',
      code: 'print("第", ____, "段：score")\n# 分数盒子',
      answers: ['2'], hint: '一个数字' },
    { ask: 'pass 是"什么都不做"',
      code: 'import turtle\ndef todo():\n    ____\nturtle.done()',
      answers: ['pass'], hint: '四个字母' },
    { ask: '能跑起来就是好的开始（主函数叫什么）',
      code: 'import turtle\ndef ____():\n    turtle.dot(20)\nturtle.onkey(play, "space")\nturtle.listen()\nturtle.done()',
      answers: ['play'], hint: '四个字母' }
  ],

  program: {
    title: '收官示范：按空格就画一颗星、加一分',
    note: '这是最后一课的示范小程序，按「①import ②分数 ③小零件 ④主函数 ⑤等按键」五段结构写的。\n点执行后连点「空格」：每点一次画一颗小金星，分数加一并写在画布上。\n接下来轮到你 —— 把它改成你自己的游戏。',
    code: 'import random\nimport turtle\nscore = 0\ndef star(size):\n    turtle.color("gold")\n    turtle.width(2)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)\ndef play():\n    global score\n    score = score + 1\n    turtle.clear()\n    turtle.pu()\n    turtle.goto(-150 + (score % 8) * 40, 0)\n    turtle.pd()\n    star(22)\n    turtle.pu()\n    turtle.goto(-150, 110)\n    turtle.pd()\n    turtle.color("black")\n    turtle.write("得分 " + str(score))\nturtle.onkey(play, "space")\nturtle.listen()\nturtle.done()'
  }
};
