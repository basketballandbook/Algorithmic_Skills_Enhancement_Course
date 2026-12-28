/* 第 60 课 · 我的小花园（画图篇收官） —— 沙沙鸮 */
window.LESSON_60 = {
  id: 'L60',
  no: '第 60 课',
  title: '我的小花园',
  desc: '画图篇收官 / 综合',
  animal: 'sandowl',

  teach: {
    pages: [
      {
        t: '画图篇最后一课',
        p: [
          '六十课走完了。这一课不教新东西 —— <b>把学过的拼成一张画。</b>',
          '从现在起，你手上的工具已经很全了：走、转、颜色、粗细、圆、点、循环、随机、函数。',
          '剩下要练的，是<b>「怎么把一张大图拆成小零件」</b>。'
        ],
        tip: '这一课的重点不是语法，是「拆」的思路。',
        demo: `<svg viewBox="0 0 320 108">
      <circle cx="66" cy="34" r="18" fill="#ffd93d" stroke="#e8a600" stroke-width="3"/>
      <path d="M120 88 V50 H186 V88" fill="none" stroke="#3f8a2f" stroke-width="3.5"/>
      <path d="M112 52 L153 24 L194 52" fill="none" stroke="#e8a600" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="246" cy="62" r="7" fill="#ffb3c8"/><circle cx="246" cy="62" r="2.6" fill="#fff"/>
      <path d="M246 69 V88" stroke="#5ea943" stroke-width="3"/>
      <text x="18" y="104" font-size="10" font-weight="700" fill="#78907c">太阳、房子、花 —— 一件东西一个函数</text>
    </svg>`
      },
      {
        t: '拆：一件东西一个函数',
        p: [
          '看这张小花园，它只有三样东西：',
          '<b><code>sun(r)</code></b> 太阳　　<b><code>house(n)</code></b> 房子　　<b><code>flower(r, c)</code></b> 花',
          '每样东西<b>都能单独跑通</b>（这是拆得好不好的标准）。',
          '拆好之后，主程序就变成拼装活儿了。'
        ],
        tip: '拆的标准：这个函数单独拿出来，能不能画出东西？'
      },
      {
        t: '主程序就是一张清单',
        p: [
          '拼装的部分读起来应该像「<b>画画的步骤</b>」：',
          '<b>挪到左上 → 喊 sun → 挪到左下 → 喊 house → 挪到右边 → 喊 flower</b>',
          '每一组都是老套路：<code>pu()</code> → <code>goto(x, y)</code> → <code>pd()</code> → 喊函数。',
          '<b>好的主程序，读起来像在说明天去哪玩。</b>'
        ],
        tip: '挪位置 → 喊函数，挪位置 → 喊函数，这个节奏贯穿始终。'
      },
      {
        t: '为什么不用一个函数画完',
        p: [
          '当然可以写一个巨大的函数从头画到尾 —— <b>但那就失去了所有好处</b>：',
          '<b>改不了</b>（想换个花得在几十行里找）　　<b>复用不了</b>（别处想画房子得重抄）',
          '拆成三个函数，想加一棵树就再写一个 <code>tree()</code>，然后在清单里加两行。',
          '<b>这就是「拆」的价值：能改、能加、能复用。</b>'
        ],
        tip: '程序越写越长，就越要靠函数来管。'
      },
      {
        t: '每样东西的坐标怎么定',
        p: [
          '先想「大概摆在哪」，用坐标写下四个位置：',
          '太阳 <b>(-120, 60)</b> 左上　房子 <b>(-100, -60)</b> 左下　花 <b>(60, 40)</b> 右中',
          '试一次不合适就改坐标，<b>改坐标不影响任何函数</b>。',
          '<b>这就是拆分的好处：布局和细节分开调。</b>'
        ],
        tip: '先摆位置，再调细节，最后调颜色 —— 一次只改一件事。'
      },
      {
        t: '画图篇结束了，你学会了什么',
        p: [
          '<b>怎么让海龟动</b>（fd / bk / rt / lt / goto / seth）',
          '<b>怎么让它好看</b>（color / width / dot / circle / begin_fill）',
          '<b>怎么让它重复</b>（for / while / break / continue）',
          '<b>怎么让它不听你的话</b>（random）',
          '<b>怎么把复杂的事拆开</b>（def / 参数 / return）',
          '下一课开始，我们让程序<b>听你的话</b> —— 按键、点击，真正的游戏就要开始了。'
        ],
        tip: '六十课的核心其实就一句：把复杂的事拆成简单的事。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十四行：三个函数各管一件东西，主程序只是一张清单。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef sun(r):\n    turtle.circle(r)\ndef house(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(90)\ndef flower(r, c):\n    turtle.color(c)\n    turtle.circle(r)\nturtle.pu()\nturtle.goto(-120, 60)\nturtle.pd()\nsun(30)\nturtle.pu()\nturtle.goto(-100, -60)\nturtle.pd()\nhouse(50)\nturtle.pu()\nturtle.goto(60, 40)\nturtle.pd()\nflower(20, "red")\nturtle.done()',
        note: '<b>前十二行是三个工具，后十二行是清单。</b>一眼就能看出各管什么。'
      },
      {
        t: '第 2~12 行：三个工具',
        code: 'def sun(r):\n    turtle.circle(r)\ndef house(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(90)\ndef flower(r, c):\n    turtle.color(c)\n    turtle.circle(r)',
        note: '<b>sun</b> 一个圆，<b>house</b> 四次走转 90，<b>flower</b> 先换色再画圆。<b>三个都能单独跑通。</b>'
      },
      {
        t: '第 13~17 行：挪到左上，画太阳',
        code: 'turtle.pu()\nturtle.goto(-120, 60)\nturtle.pd()\nsun(30)',
        note: '标准三件套：<b>抬笔 → 跳过去 → 落笔</b>，然后喊 <code>sun(30)</code>。半径 30 的圆在左上方，像个太阳。',
        tip: '这四行是一个「模板」，下面两组完全一样，只换了坐标和函数名。'
      },
      {
        t: '这一段：挪到左下，画房子 ／ 挪到右边，画花，收尾',
        code: 'turtle.pu()\nturtle.goto(-100, -60)\nturtle.pd()\nhouse(50)\nturtle.pu()\nturtle.goto(60, 40)\nturtle.pd()\nflower(20, "red")',
        note: '同样的四行，坐标换到左下角，喊的是 <code>house(50)</code> —— 边长 50 的方房子。<br><br>第三组，坐标 (60, 40) 在右中，喊 <code>flower(20, "red")</code> —— <b>两个参数：半径 20、颜色红</b>。'
      }
    ]
  },

  tf: [
    { q: '一张大图应该拆成几件东西，一件一个函数。', a: true,
      why: '拆开才不乱。' },
    { q: '主程序就是一张清单：喊谁，挪到哪，再喊谁。', a: true,
      why: '读起来就像画画的步骤。' },
    { q: '写代码到最后，拼的是“怎么把事拆开”。', a: true,
      why: '这是这一册的总结。' },
    { q: '花园这种大图，一个函数全画完最好。', a: false,
      why: '拆开更好改、更好读。' },
    { q: '一个程序里所有函数的参数个数必须一样。', a: false,
      why: '各按需要来。' },
    { q: '画完一个东西要挪到下一个地方，记得抬笔。', a: true,
      why: '不抬笔会拖线。' },
    { q: '拆成函数后，想换花的颜色只要改传进去的值。', a: true,
      why: '参数一处控制。' },
    { q: '学完这 60 课就什么都会了，不用再练。', a: false,
      why: '还得自己动手画。' },
    { q: '主程序越短越好，因为它只是清单。', a: true,
      why: '细节都在函数里。' },
    { q: '函数名随便起，叫 a、b 也完全一样好。', a: false,
      why: '名字要看得懂，不然过两天自己都不认识了。' }
  ],

  mc: [
    { q: '一张大图该怎么写？',
      opts: ['拆成几件，一件一个函数', '一个函数全画'], a: 0,
      why: '拆开才清楚。' },
    { q: '主程序主要做什么？',
      opts: ['清单：喊谁、挪到哪', '定义所有函数'], a: 0,
      why: '主程序是清单。' },
    { q: '学到最后，写代码拼的是什么？',
      opts: ['怎么把事拆开', '记住多少语法'], a: 0,
      why: '拆解能力更重要。' },
    { q: '函数可以有不同数量的参数吗？',
      opts: ['不行', '可以'], a: 1,
      why: '各按需要。' },
    { q: '画完一个东西要挪位置，记得做什么？',
      opts: ['抬笔', '落笔'], a: 0,
      why: '不抬笔会拖线。' },
    { q: '想换花的颜色，改哪里？',
      opts: ['重写函数', '传进去的值'], a: 1,
      why: '改参数就行。' },
    { q: '花园这种大图，一个函数全画完好吗？',
      opts: ['好', '不好'], a: 1,
      why: '拆开更好。' },
    { q: '主程序越短越好吗？',
      opts: ['是，它只是清单', '不是'], a: 0,
      why: '细节在函数里。' },
    { q: '函数名应该怎么起？',
      opts: ['随便 a、b', '看得懂的名字'], a: 1,
      why: '名字要能看懂。' },
    { q: '学完 60 课就不用练了吗？',
      opts: ['是', '不是'], a: 1,
      why: '还得自己动手。' }
  ],

  fill: [
    { ask: '太阳大小跟着参数走',
      code: 'import turtle\ndef sun(r):\n    turtle.circle(____)\nsun(30)\nturtle.done()',
      answers: ['r'], hint: '写参数名' },
    { ask: '房子大小跟着参数走',
      code: 'import turtle\ndef house(n):\n    for i in range(4):\n        turtle.fd(____)\n        turtle.rt(90)\nhouse(50)\nturtle.done()',
      answers: ['n'], hint: '写参数名' },
    { ask: '花的颜色跟着参数走',
      code: 'import turtle\ndef flower(r, c):\n    turtle.color(____)\n    turtle.circle(r)\nflower(20, "red")\nturtle.done()',
      answers: ['c'], hint: '写参数名' },
    { ask: '喊一声就画草',
      code: 'import turtle\ndef grass():\n    for i in range(4):\n        turtle.fd(40)\n        turtle.bk(40)\n        turtle.rt(90)\n____\nturtle.done()',
      answers: ['grass()'], hint: '连括号一起写' },
    { ask: '输入花多大（传 20 进去）',
      code: 'import turtle\ndef flower(r, c):\n    turtle.color(c)\n    turtle.circle(r)\nflower(____, "red")\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '草用 fd 走上去再退回原处',
      code: 'import turtle\ndef grass():\n    for i in range(4):\n        turtle.fd(40)\n        turtle.____(40)\n        turtle.rt(90)\ngrass()\nturtle.done()',
      answers: ['bk'], hint: '后退的两个字母' },
    { ask: '草每次转多少度',
      code: 'import turtle\ndef grass():\n    for i in range(4):\n        turtle.fd(40)\n        turtle.bk(40)\n        turtle.rt(____)\ngrass()\nturtle.done()',
      answers: ['90'], hint: '直角' },
    { ask: '喊一声画太阳',
      code: 'import turtle\ndef sun(r):\n    turtle.circle(r)\n____(30)\nturtle.done()',
      answers: ['sun'], hint: '函数叫什么' },
    { ask: '换地方时不要留线',
      code: 'import turtle\ndef sun(r):\n    turtle.circle(r)\nturtle.____()\nturtle.goto(-120, 60)\nturtle.pd()\nsun(30)\nturtle.done()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '换好地方再开始画',
      code: 'import turtle\ndef sun(r):\n    turtle.circle(r)\nturtle.pu()\nturtle.goto(-120, 60)\nturtle.____()\nsun(30)\nturtle.done()',
      answers: ['pd'], hint: '落笔的两个字母' }
  ],

  program: {
    title: '一片小花园：太阳、房子、花',
    note: '看重点：三个函数各管一件东西，主程序只是一张清单 —— 挪到左上画太阳，挪到左下画房子，挪到右边画花。想加一棵树？再写一个 tree() 函数，然后在清单里加两行就行。',
    code: 'import turtle\ndef sun(r):\n    turtle.circle(r)\ndef house(n):\n    for i in range(4):\n        turtle.fd(n)\n        turtle.rt(90)\ndef flower(r, c):\n    turtle.color(c)\n    turtle.circle(r)\nturtle.pu()\nturtle.goto(-120, 60)\nturtle.pd()\nsun(30)\nturtle.pu()\nturtle.goto(-100, -60)\nturtle.pd()\nhouse(50)\nturtle.pu()\nturtle.goto(60, 40)\nturtle.pd()\nflower(20, "red")\nturtle.done()'
  }
};
