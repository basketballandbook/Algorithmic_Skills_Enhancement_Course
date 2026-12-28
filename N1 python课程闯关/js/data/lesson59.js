/* 第 59 课 · 用函数种一片树林 —— 薰衣草蛙 */
window.LESSON_59 = {
  id: 'L59',
  no: '第 59 课',
  title: '用函数种一片树林',
  desc: '函数 + 循环 + 随机',
  animal: 'lavfrog',

  teach: {
    pages: [
      {
        t: '一棵树不难，一片树林呢',
        p: [
          '一棵树很简单：一根树干 + 一个树冠。',
          '一片树林怎么办？<b>循环里反复种。</b>',
          '但有个麻烦：画完一棵树，海龟跑到树上去了，<b>下一棵就没法从地面画</b>。'
        ],
        tip: '先想清楚「画完停在哪」，再想怎么排一片。'
      },
      {
        t: '小技巧：fd 上去，bk 回来',
        p: [
          '<b><code>turtle.fd(h)</code> 往上画树干，<code>turtle.bk(h)</code> 原路退回地面。</b>',
          '这样<b>画出了线，但海龟回到了原地</b> —— 位置一点没变。',
          '于是树冠（circle）就从地面开始画，树冠正好盖在树干上。',
          '<b>这个「出去再回来」的技巧非常好用。</b>'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <path d="M150 96 V40" stroke="#8a6a3a" stroke-width="5" stroke-linecap="round"/>
      <circle cx="150" cy="30" r="22" fill="none" stroke="#3ea62d" stroke-width="4"/>
      <path d="M186 96 h16" stroke="#3f8a2f" stroke-width="2"/>
      <text x="206" y="100" font-size="10" font-weight="700" fill="#78907c">fd 上去</text>
      <path d="M186 76 h16" stroke="#2f78a8" stroke-width="2"/>
      <text x="206" y="80" font-size="10" font-weight="700" fill="#78907c">bk 回来</text>
    </svg>`,
        note: 'fd 画树干，bk 退回地面，位置不变'
      },
      {
        t: '函数 + 循环 = 种一排',
        p: [
          '<code>for i in range(4):</code> 里做两件事：',
          '<b>① <code>tree(h, r)</code></b> 种一棵',
          '<b>② <code>pu()</code> → <code>fd(80)</code> → <code>pd()</code></b> 挪到下一个位置',
          '这就是第 43 课那个「画一排」的老套路。<b>结尾三行一个字都没变。</b>'
        ],
        tip: '「画一排」的套路，从第 43 课一直用到这儿。'
      },
      {
        t: '再加随机：每棵树都不一样',
        p: [
          '把参数换成随机数：<code>tree(random.randint(40, 80), random.randint(10, 20))</code>',
          '于是每棵树<b>高矮不同、树冠大小也不同</b>，看起来就像真的树林。',
          '这就是「<b>函数 + 循环 + 随机 = 批量生产</b>」：',
          '<b>函数</b>管「怎么画一棵」，<b>循环</b>管「画几棵」，<b>随机</b>管「每棵不一样」。'
        ],
        tip: '这三样加起来，就能画出一片「像真的」的景物。'
      },
      {
        t: '为什么随机写在调用里',
        p: [
          '注意随机数是写在<b>调用那一行</b>的：<code>tree(random.randint(...), ...)</code>',
          '而不是写在函数里面。',
          '因为<b>函数只负责「用给的值画画」，不负责「抽值」</b> —— 这样函数更纯粹，也更好复用。',
          '想让树一样高？把参数写成固定的 <code>tree(60, 15)</code> 就行。'
        ],
        tip: '函数管「怎么画」，调用管「画什么样的」—— 分工清楚。'
      },
      {
        t: '两个参数要按顺序给',
        p: [
          '<code>def tree(h, r)</code> 里，<b>h 是高度、r 是树冠半径</b>。',
          '<code>tree(60, 15)</code> → 高 60、冠 15（正确）',
          '<code>tree(15, 60)</code> → 高 15、冠 60（画出来像个蘑菇）',
          '<b>位置对应，顺序不能反。</b>'
        ],
        tip: '参数多的时候，起个好名字（h 高度、r 半径）能少犯错。'
      }
    ]
  },

  walk: {
    lead: '这段程序十行：一棵树写成函数，循环种四棵，高度和树冠都随机。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\ndef tree(h, r):\n    turtle.fd(h)\n    turtle.bk(h)\n    turtle.circle(r)\nfor i in range(4):\n    tree(random.randint(40, 80), random.randint(10, 20))\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\nturtle.done()',
        note: '一个函数 + 一个循环，把「画一棵」变成「画一片」。'
      },
      {
        t: '第 3~6 行：一棵树的画法',
        code: 'def tree(h, r):\n    turtle.fd(h)\n    turtle.bk(h)\n    turtle.circle(r)',
        note: '<b>fd(h) 上去画树干，bk(h) 退回地面</b>，再画半径 r 的树冠。因为退回地面了，所以树冠正好盖在树干上，下一棵树也能从地面开始。',
        tip: '删掉 bk 那行试试：树会越长越高，全叠在一起。'
      },
      {
        t: '第 7~9 行：循环种四棵，随机高矮',
        code: 'for i in range(4):\n    tree(random.randint(40, 80), random.randint(10, 20))',
        note: '四棵，每棵高度 40~80 随机、树冠 10~20 随机。<b>两个随机数直接写在调用的括号里。</b>'
      },
      {
        t: '第 10~12 行：挪到下一个位置，收尾',
        code: '    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()',
        note: '抬笔走 80、落笔，准备种下一棵。这和第 43 课画的「一排方块」是同一个套路。'
      }
    ]
  },

  tf: [
    { q: '<code>fd</code> 和 <code>bk</code> 一配，是画一条线但海龟回到原地。', a: true,
      why: '上去再下来。' },
    { q: '一棵树 = 树干 + 树冠，可以拆成一个函数。', a: true,
      why: '一棵树一个函数。' },
    { q: '函数 + 循环 + 随机，就能批量生产一片树林。', a: true,
      why: '这是本课的总结。' },
    { q: '<code>turtle.fd(h)</code> 后接 <code>turtle.bk(h)</code>，海龟最后停在起点。', a: true,
      why: '前进又后退，抵消了。' },
    { q: '用随机数可以让每棵树高矮不同。', a: true,
      why: '高矮由随机数决定。' },
    { q: '树林只能画三棵。', a: false,
      why: '循环几次就几棵。' },
    { q: '一次循环画一棵树，循环几次就几棵。', a: true,
      why: '这就是批量生产。' },
    { q: '抬笔挪位置是为了让树画得更快。', a: false,
      why: '是为了让树之间分开，不留连线。' },
    { q: '<code>bk</code> 会真的把海龟往后退，所以位置变了。', a: false,
      why: 'fd 和 bk 长度一样，位置又回到原处。' },
    { q: '函数能画树，就不能再画别的了。', a: false,
      why: '函数里爱画什么画什么。' }
  ],

  mc: [
    { q: '<code>fd</code> 和 <code>bk</code> 一配，效果是什么？',
      opts: ['画线但回到原地', '什么都画不出'], a: 0,
      why: '上去又下来。' },
    { q: '一棵树主要由哪两部分？',
      opts: ['只有树干', '树干 + 树冠'], a: 1,
      why: '两样都有。' },
    { q: '函数 + 循环 + 随机 能做什么？',
      opts: ['批量生产很多棵', '只能画一棵'], a: 0,
      why: '这是组合的威力。' },
    { q: '想让每棵树高矮不同，用什么？',
      opts: ['随机数', '固定数字'], a: 0,
      why: '随机才不一样。' },
    { q: '循环几次就画几棵树吗？',
      opts: ['错', '对'], a: 1,
      why: '对。' },
    { q: '抬笔挪位置是为了什么？',
      opts: ['让树分开', '画得更快'], a: 0,
      why: '分开才像树林。' },
    { q: '<code>bk</code> 之后海龟在哪里？',
      opts: ['停在前方', '回到起点'], a: 1,
      why: '退回去了。' },
    { q: '树林只能画三棵吗？',
      opts: ['是', '不是'], a: 1,
      why: '想画多少画多少。' },
    { q: '函数里画过树，还能画别的吗？',
      opts: ['能', '不能'], a: 0,
      why: '能。' },
    { q: '<code>tree(60, 20)</code> 里 h 和 r 分别是什么？',
      opts: ['高度和半径', '半径和高度'], a: 0,
      why: '按定义顺序。' }
  ],

  fill: [
    { ask: '树干高低跟着参数走',
      code: 'import turtle\ndef tree(h):\n    turtle.fd(____)\n    turtle.bk(h)\ntree(60)\nturtle.done()',
      answers: ['h'], hint: '写参数名' },
    { ask: '圆的大小跟着参数走',
      code: 'import turtle\ndef crown(r):\n    turtle.circle(____)\ncrown(20)\nturtle.done()',
      answers: ['r'], hint: '写参数名' },
    { ask: '先树干再树冠',
      code: 'import turtle\ndef tree(h):\n    turtle.fd(h)\n    turtle.bk(h)\ndef crown(r):\n    turtle.circle(r)\n____(80)\ncrown(20)\nturtle.done()',
      answers: ['tree'], hint: '画树干的函数叫什么' },
    { ask: '树干加树冠，树冠用参数 r',
      code: 'import turtle\ndef tree(h, r):\n    turtle.fd(h)\n    turtle.bk(h)\n    turtle.circle(____)\ntree(60, 20)\nturtle.done()',
      answers: ['r'], hint: '写参数名' },
    { ask: '屏幕出现 画一棵高 70 的树',
      code: 'import turtle\ndef tree(h):\n    print("画一棵高", h, "的树")\n    turtle.fd(h)\n    turtle.bk(h)\ntree(____)\nturtle.done()',
      answers: ['70'], hint: '题目里写的 70' },
    { ask: '中间隔 80',
      code: 'import turtle\ndef tree(h, r):\n    turtle.fd(h)\n    turtle.bk(h)\n    turtle.circle(r)\nfor i in range(3):\n    tree(60, 20)\n    turtle.pu()\n    turtle.fd(____)\n    turtle.pd()\nturtle.done()',
      answers: ['80'], hint: '题目里写的 80' },
    { ask: '高度 20 40 60',
      code: 'import turtle\ndef tree(h, r):\n    turtle.fd(h)\n    turtle.bk(h)\n    turtle.circle(r)\nfor i in range(1, 4):\n    tree(i * ____, 20)\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\nturtle.done()',
      answers: ['20'], hint: 'i 乘多少得 20、40、60' },
    { ask: '每棵树的树冠都是 15',
      code: 'import random\nimport turtle\ndef tree(h, r):\n    turtle.fd(h)\n    turtle.bk(h)\n    turtle.circle(r)\nfor i in range(4):\n    tree(random.randint(40, 80), ____)\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\nturtle.done()',
      answers: ['15'], hint: '题目里写的 15' },
    { ask: '树冠是一个圆',
      code: 'import turtle\ndef crown(r):\n    turtle.____(r)\ncrown(20)\nturtle.done()',
      answers: ['circle'], hint: '画圆的那个指令' },
    { ask: '挪位置时不要留线',
      code: 'import turtle\ndef tree(h):\n    turtle.fd(h)\n    turtle.bk(h)\nfor i in range(3):\n    tree(60)\n    turtle.____()\n    turtle.fd(80)\n    turtle.pd()\nturtle.done()',
      answers: ['pu'], hint: '抬笔的两个字母' }
  ],

  program: {
    title: '种四棵树，高矮大小都随机',
    note: '看重点：tree(h, r) 先 fd 上去画树干，再 bk 回到原地画树冠，所以每棵树都是从地面长出来的。循环里挪 80 步，四棵就排成一排。每次执行，树的形状都不一样。',
    code: 'import random\nimport turtle\ndef tree(h, r):\n    turtle.fd(h)\n    turtle.bk(h)\n    turtle.circle(r)\nfor i in range(4):\n    tree(random.randint(40, 80), random.randint(10, 20))\n    turtle.pu()\n    turtle.fd(80)\n    turtle.pd()\nturtle.done()'
  }
};
