/* 游戏篇 第 14 课 · 按 a 变红，按 b 变蓝 —— 全局第 74 课 */
window.LESSON_74 = {
  id: 'L74',
  g: 74,
  no: '游戏篇 第 14 课',
  title: '按 a 变红，按 b 变蓝',
  desc: '字母键 / 多个键',
  animal: 'mouse',

  teach: {
    pages: [
      {
        t: '字母键也能绑',
        p: [
          '前面绑的都是方向键和空格。其实<b>普通字母键也能绑</b>。',
          '比如按 <b>a</b> 变红、按 <b>b</b> 变蓝 —— 像调色盘一样。',
          '写法还是老样子：函数 + onkey + listen，只换键名。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="60" y="24" width="60" height="52" rx="9" fill="#eef6e9" stroke="#a9d68f" stroke-width="2.5"/>
      <text x="80" y="58" font-size="17" font-weight="900" fill="#3f8a2f">a</text>
      <rect x="200" y="24" width="60" height="52" rx="9" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2.5"/>
      <text x="220" y="58" font-size="17" font-weight="900" fill="#2f78a8">b</text>
      <path d="M126 50 H194" stroke="#a8b8a6" stroke-width="2.5" stroke-dasharray="5 4"/>
      <text x="60" y="98" font-size="10.5" font-weight="700" fill="#78907c">键名就是字母本身：</text>
      <text x="196" y="98" font-size="10.5" font-weight="800" fill="#3f8a2f">"a"　"b"</text>
    </svg>`,
        note: '键名就是那个字母，小写，加引号'
      },
      {
        t: '键名就是字母本身',
        p: [
          '<code>turtle.onkey(to_red, "a")</code> —— 键名写 <b><code>"a"</code></b>。',
          '<b>小写，加引号，不加别的。</b>',
          '不是 <code>"key_a"</code>，也不是 <code>"A"</code>（大写是另一个键）。',
          '想用 g 键变绿，就写 <code>"g"</code>。'
        ],
        tip: '字母键名 = 引号 + 小写字母，就这么简单。'
      },
      {
        t: '两个键 = 两个函数 + 两条 onkey',
        p: [
          '<code>def to_red():</code> 里换红并走一步',
          '<code>def to_blue():</code> 里换蓝并走一步',
          '然后两条 onkey 各绑一个，最后 listen 一次。',
          '<b>加第三个键（g 变绿）就是再写一个函数、再加一条 onkey</b> —— 规律很稳。'
        ],
        tip: '这就是第 64 课那个「两个键」套路，换成字母键而已。'
      },
      {
        t: '坑：大小写是不同的键',
        p: [
          '<code>"a"</code> 和 <code>"A"</code> 是<b>两个不同的键</b>！',
          '写 <code>"A"</code> 的话，你得按住 shift 再按 a 才触发 —— 小朋友通常不会这么按。',
          '所以字母键<b>一律用小写</b>，别写大写开头。',
          '<b>注意这和方向键正好相反</b>：方向键是 <code>"Up"</code> 大写开头。'
        ],
        tip: '方向键大写（Up/Down/Left/Right），字母键小写，空格也小写。'
      },
      {
        t: '键名对照表',
        p: [
          '<b>方向键</b>：<code>"Up"</code> <code>"Down"</code> <code>"Left"</code> <code>"Right"</code>（大写开头）',
          '<b>空格</b>：<code>"space"</code>（全小写）',
          '<b>字母键</b>：<code>"a"</code> <code>"b"</code> <code>"g"</code>（全小写）',
          '<b>数字键</b>：<code>"1"</code> <code>"2"</code>（就是数字字符）',
          '这张表贴在心里，写按键游戏就不会卡在「键名怎么写」上。'
        ],
        tip: '记法：有英文单词名的（Up/space）用它，单个字符的直接写字符。'
      },
      {
        t: '一个函数里能做几件事',
        p: [
          '注意这两个函数都做了<b>两件事</b>：换颜色 + 走一步。',
          '<b>一个按键触发的一串动作，全写进那个函数里</b>，想写几行都行。',
          '只换颜色不走路的话，画布上没变化，你就看不出效果了。',
          '<b>按键函数的规则：想做什么，都塞进去。</b>'
        ],
        tip: '一个键 = 一个函数 = 一串动作。'
      }
    ]
  },

  walk: {
    lead: '这段程序十行：按 a 变红走一步，按 b 变蓝走一步。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef to_red():\n    turtle.color("red")\n    turtle.fd(40)\ndef to_blue():\n    turtle.color("blue")\n    turtle.fd(40)\nturtle.onkey(to_red, "a")\nturtle.onkey(to_blue, "b")\nturtle.listen()\nturtle.done()',
        note: '两个函数各管一个键，<b>结构完全对称</b>，只有颜色不同。'
      },
      {
        t: '第 2~4 行：a 键的动作',
        code: 'def to_red():\n    turtle.color("red")\n    turtle.fd(40)',
        note: '<b>换红 + 走 40</b>。<code>color</code> 在前、<code>fd</code> 在后 —— 这样这段线才是红的。'
      },
      {
        t: '第 5~7 行：b 键的动作',
        code: 'def to_blue():\n    turtle.color("blue")\n    turtle.fd(40)',
        note: '一模一样，只把 red 换成 blue。<b>函数名也不能重复</b>：一个叫 to_red，一个叫 to_blue。'
      },
      {
        t: '最后四行：绑两个字母键',
        code: 'turtle.onkey(to_red, "a")\nturtle.onkey(to_blue, "b")\nturtle.listen()\nturtle.done()',
        note: '<b>键名是小写字母加引号</b>。<code>"a"</code> 不是 <code>"A"</code> —— 大写要按住 shift 才触发。之后「a」「b」两个按钮都能用，连点就是一段红一段蓝。'
      }
    ]
  },

  tf: [
    { q: '按 a 变红、按 b 变蓝，要写两个函数。', a: true,
      why: '一个键一个函数。' },
    { q: '字母键的名字就是那个字母本身。', a: true,
      why: '写 "a"、"b"。' },
    { q: '绑 a 键要写 <code>onkey(to_red, "a")</code>。', a: true,
      why: '函数在前，键名在后。' },
    { q: '字母键要写成 <code>"A"</code>（大写）。', a: false,
      why: '小写 "a"。' },
    { q: '一个程序里可以绑很多键。', a: true,
      why: '想绑几个绑几个。' },
    { q: '两个函数里都写 fd，所以按一次既变色又走一步。', a: true,
      why: '函数里的都会执行。' },
    { q: '字母键只能绑颜色。', a: false,
      why: '走路、转向、画点都行。' },
    { q: '加一个 g 键变绿，只要再写一个函数加一条 onkey。', a: true,
      why: '结构完全一样。' },
    { q: '绑键的顺序会影响谁先执行。', a: false,
      why: '按哪个键就跑哪个函数。' },
    { q: '两个函数都没写 seth，所以按 a 和按 b 走的方向不同。', a: false,
      why: '都没写 seth，方向一样（都是头朝哪就往哪走）。' }
  ],

  mc: [
    { q: '按 a 变红要绑哪个函数？',
      opts: ['<code>to_red</code>', '<code>to_blue</code>'], a: 0,
      why: '红配红。' },
    { q: '字母键的名字怎么写？',
      opts: ['就是字母本身', '要写完整单词'], a: 0,
      why: '写 "a"。' },
    { q: '字母键要大写吗？',
      opts: ['要', '不要'], a: 1,
      why: '小写。' },
    { q: '一个程序能绑几个键？',
      opts: ['最多两个', '想几个都行'], a: 1,
      why: '随便绑。' },
    { q: '加 g 键变绿要做什么？',
      opts: ['再写一个函数加一条 onkey', '只改颜色名'], a: 0,
      why: '一个键一套。' },
    { q: '两个函数都写 fd，按一次会怎么样？',
      opts: ['只变色', '变色并走一步'], a: 1,
      why: '函数里的都会跑。' },
    { q: '字母键只能绑颜色吗？',
      opts: ['是', '不是'], a: 1,
      why: '什么都行。' },
    { q: '绑键的顺序影响执行吗？',
      opts: ['影响', '不影响'], a: 1,
      why: '按哪个跑哪个。' },
    { q: '按 a 和按 b 走的方向一样吗？',
      opts: ['一样（都没写 seth）', '不同'], a: 0,
      why: '都没定方向。' },
    { q: '变蓝时打印一句，写在哪？',
      opts: ['程序最后', '<code>to_blue</code> 函数里'], a: 1,
      why: '按下 b 时才执行。' }
  ],

  fill: [
    { ask: '按 a 变红',
      code: 'import turtle\ndef to_red():\n    turtle.color("red")\ndef to_blue():\n    turtle.color("blue")\nturtle.onkey(to_red, "____")\nturtle.onkey(to_blue, "b")\nturtle.listen()\nturtle.done()',
      answers: ['a'], hint: '一个字母' },
    { ask: '按 b 变蓝',
      code: 'import turtle\ndef to_red():\n    turtle.color("red")\ndef to_blue():\n    turtle.color("blue")\nturtle.onkey(to_red, "a")\nturtle.onkey(to_blue, "____")\nturtle.listen()\nturtle.done()',
      answers: ['b'], hint: '一个字母' },
    { ask: 'to_red 用红色',
      code: 'import turtle\ndef to_red():\n    turtle.color("____")\ndef to_blue():\n    turtle.color("blue")\nturtle.onkey(to_red, "a")\nturtle.onkey(to_blue, "b")\nturtle.listen()\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: 'to_blue 用蓝色',
      code: 'import turtle\ndef to_red():\n    turtle.color("red")\ndef to_blue():\n    turtle.color("____")\nturtle.onkey(to_red, "a")\nturtle.onkey(to_blue, "b")\nturtle.listen()\nturtle.done()',
      answers: ['blue'], hint: '只要引号里的字' },
    { ask: 'a 键绑 to_red',
      code: 'import turtle\ndef to_red():\n    turtle.color("red")\ndef to_blue():\n    turtle.color("blue")\nturtle.onkey(____, "a")\nturtle.onkey(to_blue, "b")\nturtle.listen()\nturtle.done()',
      answers: ['to_red'], hint: '变色的那个函数' },
    { ask: '加一个 g 键变绿',
      code: 'import turtle\ndef to_red():\n    turtle.color("red")\ndef to_green():\n    turtle.color("____")\nturtle.onkey(to_red, "a")\nturtle.onkey(to_green, "g")\nturtle.listen()\nturtle.done()',
      answers: ['green'], hint: '只要引号里的字' },
    { ask: '键盘管用',
      code: 'import turtle\ndef to_red():\n    turtle.color("red")\nturtle.onkey(to_red, "a")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '按 a 变红并走 40 步',
      code: 'import turtle\ndef to_red():\n    turtle.color("red")\n    turtle.fd(____)\nturtle.onkey(to_red, "a")\nturtle.listen()\nturtle.done()',
      answers: ['40'], hint: '题目里写的 40' },
    { ask: '变红同时用 5 号粗',
      code: 'import turtle\ndef to_red():\n    turtle.color("red")\n    turtle.width(____)\nturtle.onkey(to_red, "a")\nturtle.listen()\nturtle.done()',
      answers: ['5'], hint: '题目里写的 5' },
    { ask: '变蓝时打印一句',
      code: 'import turtle\ndef to_blue():\n    turtle.color("blue")\n    print(____)\nturtle.onkey(to_blue, "b")\nturtle.listen()\nturtle.done()',
      answers: ['"现在是蓝色"'], hint: '连引号一起写' }
  ],

  program: {
    title: '按 a 变红走一步，按 b 变蓝走一步',
    note: '执行后下面会出现「a」和「b」两个字母按钮 —— 连点几下，线会一段红一段蓝。每个键管一件事，这就是最朴素的“调色盘”。',
    code: 'import turtle\ndef to_red():\n    turtle.color("red")\n    turtle.fd(40)\ndef to_blue():\n    turtle.color("blue")\n    turtle.fd(40)\nturtle.onkey(to_red, "a")\nturtle.onkey(to_blue, "b")\nturtle.listen()\nturtle.done()'
  }
};
