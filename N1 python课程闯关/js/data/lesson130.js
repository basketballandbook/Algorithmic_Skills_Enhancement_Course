/* 进阶篇 第 10 课 · 九个键都要 —— 全局第 130 课 */
window.LESSON_130 = {
  id: 'L130',
  g: 130,
  no: '进阶篇 第 10 课',
  title: '九个键都要',
  desc: '一个 check(g) 管所有键',
  animal: 'mintmouse',

  teach: {
    pages: [
      {
        t: '十个键，难道抄十遍',
        p: [
          '答案可能是 0~9 任何一个 —— <b>十个键都得绑上。</b>',
          '上一课的做法是「一个键一个函数，每个函数写一套完整逻辑」。',
          '那十个键就要<b>抄十遍</b>「判断 + 画点 + 挪开」—— 太笨了，而且改起来要改十处。'
        ],
        tip: '「要抄十遍」就是信号：该换个写法了。',
        demo: `<svg viewBox="0 0 320 108">
      <g font-size="9" font-weight="800" fill="#3f8a2f">
        <rect x="18" y="16" width="26" height="24" rx="5" fill="#eef6e9" stroke="#a9d68f" stroke-width="1.8"/><text x="27" y="32">0</text>
        <rect x="48" y="16" width="26" height="24" rx="5" fill="#eef6e9" stroke="#a9d68f" stroke-width="1.8"/><text x="57" y="32">1</text>
        <rect x="78" y="16" width="26" height="24" rx="5" fill="#eef6e9" stroke="#a9d68f" stroke-width="1.8"/><text x="87" y="32">2</text>
        <rect x="108" y="16" width="26" height="24" rx="5" fill="#eef6e9" stroke="#a9d68f" stroke-width="1.8"/><text x="117" y="32">3</text>
        <rect x="138" y="16" width="26" height="24" rx="5" fill="#eef6e9" stroke="#a9d68f" stroke-width="1.8"/><text x="147" y="32">4</text>
      </g>
      <text x="172" y="33" font-size="12" font-weight="900" fill="#78907c">…</text>
      <path d="M196 28 H228" stroke="#c03a34" stroke-width="3" marker-end="url(#a130)"/>
      <defs><marker id="a130" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
        <path d="M0 0 L8 4 L0 8 Z" fill="#c03a34"/></marker></defs>
      <rect x="236" y="12" width="72" height="34" rx="8" fill="#fff6cf" stroke="#e8a600" stroke-width="2.5"/>
      <text x="248" y="34" font-size="10" font-family="Consolas,monospace" fill="#b37f00">check(g)</text>
      <text x="18" y="66" font-size="10" font-weight="800" fill="#3f8a2f">十个键 → 一份逻辑</text>
      <text x="18" y="88" font-size="9" font-weight="700" fill="#78907c">每个键只写一句 check(数字)</text>
    </svg>`
      },
      {
        t: '聪明的写法：一个 check(g)',
        p: [
          '<b><code>def check(g):</code></b> 里写<b>完整的逻辑</b>：判断、设颜色、画点、挪开。',
          '它接收一个参数 <code>g</code> —— 就是「玩家按的那个数字」。',
          '<b>判断和画图只写一遍。</b>',
          '<b>这就是第 112 课学的「参数」在这里的用处。</b>'
        ],
        tip: '十个键共用一份逻辑，改动只改一处。'
      },
      {
        t: '每个键只干一件事：交数字',
        p: [
          '<b><code>def key3():</code></b> 里面只有一句：<b><code>check(3)</code></b>',
          '<b>key4 里是 <code>check(4)</code>，key9 里是 <code>check(9)</code>。</b>',
          '这些函数的作用就是「<b>把数字转交给 check</b>」—— 别的什么都不做。',
          '<b>它们不是逻辑，是「转接头」。</b>'
        ],
        tip: '按键函数里只写一句 check(数字)，干净。'
      },
      {
        t: '为什么按键函数不能带参数',
        p: [
          '第 67 课说过：<b>onkey 不会传参数</b>，它只执行「无参数的函数」。',
          '所以不能让 1 键直接绑 check —— 那样 check 收不到数字。',
          '只能<b>另写一个无参数的 key1</b>，里面<b>主动</b>调 <code>check(1)</code>。',
          '<b>这就是为什么需要这十个「转接头」。</b>'
        ],
        tip: '这是 onkey 的限制，绕不过去 —— 但可以绕得聪明。'
      },
      {
        t: '代码长但结构清楚',
        p: [
          '看起来这个程序很长（四十多行），但<b>其实只有两个部分</b>：',
          '<b>① check(g)</b> —— 一份真正的逻辑（十几行）',
          '<b>② 十个 key + 十行 onkey</b> —— 全是重复的「转接头」（两行一组）',
          '<b>重复的部分你一眼扫过去就行，真正要看的只有 check。</b>',
          '这就是「结构清楚」—— 长不等于乱。'
        ],
        tip: '读长代码的诀窍：先找那个「真正的逻辑」在哪。'
      },
      {
        t: '再进一步可以更短',
        p: [
          '在真正的 Python 里，可以用<b>循环 + 列表</b>把这十组压成几行：',
          '<code>for d in range(10):</code> 里动态绑定。',
          '但那要用到「列表」和「闭包」，<b>现在学太早。</b>',
          '<b>先把「复制粘贴十遍」写对，再学怎么压缩 —— 这是正确的顺序。</b>',
          '（这一阶段，能读懂这种长代码就够用了。）'
        ],
        tip: '啰嗦但正确的代码，是可以接受的第一步。'
      }
    ]
  },

  walk: {
    lead: '这段程序四十六行：一份 check 逻辑 + 十个转接头 + 十行绑定。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 5\ndef check(g):\n    print("你答了", g)\n    if g == n:\n        turtle.color("green")\n    else:\n        turtle.color("red")\n    turtle.dot(30)\n    turtle.pu()\n    turtle.fd(50)\n    turtle.pd()\ndef key0():\n    check(0)\ndef key1():\n    check(1)\ndef key2():\n    check(2)\ndef key3():\n    check(3)\ndef key4():\n    check(4)\ndef key5():\n    check(5)\ndef key6():\n    check(6)\ndef key7():\n    check(7)\ndef key8():\n    check(8)\ndef key9():\n    check(9)\nturtle.onkey(key0, "0")\nturtle.onkey(key1, "1")\nturtle.onkey(key2, "2")\nturtle.onkey(key3, "3")\nturtle.onkey(key4, "4")\nturtle.onkey(key5, "5")\nturtle.onkey(key6, "6")\nturtle.onkey(key7, "7")\nturtle.onkey(key8, "8")\nturtle.onkey(key9, "9")\nturtle.listen()\nturtle.done()',
        note: '<b>n + check + 十个 key + 十行 onkey</b>。真正有逻辑的只有 check，后面全是重复。'
      },
      {
        t: '第 2~8 行：check 的「判断」部分',
        code: 'n = 5\ndef check(g):\n    print("你答了", g)\n    if g == n:\n        turtle.color("green")\n    else:\n        turtle.color("red")',
        note: '<b>n = 5 是正确答案</b>（这一课先写死）。<code>check</code> 收到玩家按的数字 g，<b>比一比，对绿错红</b>。'
      },
      {
        t: '第 9~12 行：check 的「画图」部分',
        code: '    turtle.dot(30)\n    turtle.pu()\n    turtle.fd(50)\n    turtle.pd()',
        note: '<b>画点 → 抬笔 → 挪 50 → 落笔。</b>这四行在 check 里，所以十个键都会走到它。'
      },
      {
        t: '这一段：转接头 ／ 最后：十行 onkey',
        code: 'def key0():\n    check(0)\ndef key1():\n    check(1)\ndef key2():\n    check(2)\ndef key3():\n    check(3)\ndef key4():\n    check(4)\ndef key5():\n    check(5)\ndef key6():\n    check(6)\ndef key7():\n    check(7)\ndef key8():\n    check(8)\ndef key9():\n    check(9)\nturtle.onkey(key0, "0")\nturtle.onkey(key1, "1")',
        note: '<b>每个 key 只干一件事：把数字交给 check。</b>两行一个，从 0 到 9 重复十次 —— 笨但清楚。<br><br><b>十个键各绑一行，键名都加引号（"0" 到 "9"）。</b>最后 listen 一次，就能开始按了。'
      }
    ]
  },

  tf: [
    { q: '<code>check</code> 接收一个参数 g，就是按下的数字。', a: true,
      why: '键把数字交进去。' },
    { q: '十个键可以共用同一个 <code>check</code>。', a: true,
      why: '一份逻辑管所有键。' },
    { q: '<code>def key3(): check(3)</code> 里 key3 只负责交数字。', a: true,
      why: '判断都交给 check。' },
    { q: '判断和画点都写在 <code>check</code> 里。', a: true,
      why: '写一次就够。' },
    { q: '答案可能是 0，所以 0 键也要绑。', a: true,
      why: '0 到 9 都要。' },
    { q: '每个键都要把判断抄一遍才对。', a: false,
      why: '抄十遍又长又难改，用 check 一份就够。' },
    { q: '<code>check(g)</code> 里的 g 必须叫 g，改名就报错。', a: false,
      why: '参数名随便起，叫 x 也行。' },
    { q: '绑完键不用写 <code>listen</code>。', a: false,
      why: '要 listen。' },
    { q: '要改判断逻辑时，只改 <code>check</code> 一处。', a: true,
      why: '这就是函数的好处。' },
    { q: '十个键要写十个 check 函数。', a: false,
      why: '一个 check 就够。' }
  ],

  mc: [
    { q: '<code>check(g)</code> 里的 g 是什么？',
      opts: ['按键的次数', '按下的数字'], a: 1,
      why: '键交过来的数。' },
    { q: '十个键要写几个 check？',
      opts: ['一个', '十个'], a: 0,
      why: '一份逻辑。' },
    { q: '<code>def key3(): check(3)</code> 里 key3 干什么？',
      opts: ['只交数字 3', '自己判断对错'], a: 0,
      why: '判断在 check 里。' },
    { q: '0 键要绑吗？',
      opts: ['不要', '要'], a: 1,
      why: '答案可能是 0。' },
    { q: '绑完键要写什么？',
      opts: ['<code>done</code>', '<code>listen</code>'], a: 1,
      why: 'listen 才收得到。' },
    { q: '每个键都要抄一遍判断吗？',
      opts: ['要', '不要'], a: 1,
      why: '用 check 一份就够。' },
    { q: '参数名必须叫 g 吗？',
      opts: ['必须', '随便起'], a: 1,
      why: '名字随便。' },
    { q: '要改判断逻辑改哪里？',
      opts: ['只改 check 一处', '十个键都改'], a: 0,
      why: '函数的好处。' },
    { q: 'check 里能画点吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '答案一样时怎么判断？',
      opts: ['<code>g == n</code>', '<code>g = n</code>'], a: 0,
      why: '两个等号。' }
  ],

  fill: [
    { ask: 'check 收一个 g',
      code: 'import turtle\nn = 5\ndef check(____):\n    print(g)\nturtle.listen()\nturtle.done()',
      answers: ['g'], hint: '里面用到的那个字母' },
    { ask: '屏幕出现 你答了 几',
      code: 'import turtle\ndef check(g):\n    print("你答了", ____)\nturtle.listen()\nturtle.done()',
      answers: ['g'], hint: '参数叫什么' },
    { ask: 'key1 把 1 交给 check',
      code: 'import turtle\ndef check(g):\n    print(g)\ndef key1():\n    check(____)\nturtle.onkey(key1, "1")\nturtle.listen()\nturtle.done()',
      answers: ['1'], hint: '一个数字' },
    { ask: 'key2 把 2 交给 check',
      code: 'import turtle\ndef check(g):\n    print(g)\ndef key2():\n    check(____)\nturtle.onkey(key2, "2")\nturtle.listen()\nturtle.done()',
      answers: ['2'], hint: '一个数字' },
    { ask: 'key3 把 3 交给 check（函数名）',
      code: 'import turtle\ndef check(g):\n    print(g)\ndef ____():\n    check(3)\nturtle.onkey(key3, "3")\nturtle.listen()\nturtle.done()',
      answers: ['key3'], hint: '四个字母加数字' },
    { ask: '三个键都绑上',
      code: 'import turtle\ndef check(g):\n    print(g)\ndef key1():\n    check(1)\nturtle.onkey(key1, "1")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '2 键绑到 key2',
      code: 'import turtle\ndef check(g):\n    print(g)\ndef key2():\n    check(2)\nturtle.onkey(key2, "____")\nturtle.listen()\nturtle.done()',
      answers: ['2'], hint: '一个数字' },
    { ask: '3 键绑到 key3',
      code: 'import turtle\ndef check(g):\n    print(g)\ndef key3():\n    check(3)\nturtle.onkey(____, "3")\nturtle.listen()\nturtle.done()',
      answers: ['key3'], hint: '函数叫什么' },
    { ask: 'check 里画一个点',
      code: 'import turtle\ndef check(g):\n    turtle.dot(____)\nturtle.listen()\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '答 5 才是绿色',
      code: 'import turtle\nn = 5\ndef check(g):\n    if g ____ n:\n        turtle.color("green")\nturtle.listen()\nturtle.done()',
      answers: ['=='], hint: '两个符号：等于' }
  ],

  program: {
    title: '九个数字键，共用一个 check',
    note: '点执行后出现 0 到 9 十个按钮。答案固定是 5 —— 按对是绿点、按错是红点。\n重点是代码：十个 key 函数各自只有一句 check(数字)，判断逻辑只在 check 里写了一次。',
    code: 'import turtle\nn = 5\ndef check(g):\n    print("你答了", g)\n    if g == n:\n        turtle.color("green")\n    else:\n        turtle.color("red")\n    turtle.dot(30)\n    turtle.pu()\n    turtle.fd(50)\n    turtle.pd()\ndef key0():\n    check(0)\ndef key1():\n    check(1)\ndef key2():\n    check(2)\ndef key3():\n    check(3)\ndef key4():\n    check(4)\ndef key5():\n    check(5)\ndef key6():\n    check(6)\ndef key7():\n    check(7)\ndef key8():\n    check(8)\ndef key9():\n    check(9)\nturtle.onkey(key0, "0")\nturtle.onkey(key1, "1")\nturtle.onkey(key2, "2")\nturtle.onkey(key3, "3")\nturtle.onkey(key4, "4")\nturtle.onkey(key5, "5")\nturtle.onkey(key6, "6")\nturtle.onkey(key7, "7")\nturtle.onkey(key8, "8")\nturtle.onkey(key9, "9")\nturtle.listen()\nturtle.done()'
  }
};
