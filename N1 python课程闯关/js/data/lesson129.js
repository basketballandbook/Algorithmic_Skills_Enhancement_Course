/* 进阶篇 第 9 课 · 按数字键 —— 全局第 129 课 */
window.LESSON_129 = {
  id: 'L129',
  g: 129,
  no: '进阶篇 第 9 课',
  title: '按数字键',
  desc: 'onkey("1") / 键名是字符串',
  animal: 'lavrabbit',

  teach: {
    pages: [
      {
        t: '答题要用数字键',
        p: [
          '前面绑的都是方向键、空格、字母。',
          '答题游戏要按数字答题，所以得绑 <b>1、2、3</b> 这些数字键。',
          '<b>写法完全一样，只是键名换成数字的字面。</b>'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <g>
        <rect x="52" y="26" width="52" height="46" rx="9" fill="#eef6e9" stroke="#a9d68f" stroke-width="2.5"/>
        <text x="72" y="58" font-size="18" font-weight="900" fill="#3f8a2f">1</text>
        <rect x="134" y="26" width="52" height="46" rx="9" fill="#ffedeb" stroke="#f5b3ae" stroke-width="2.5"/>
        <text x="154" y="58" font-size="18" font-weight="900" fill="#a3332c">2</text>
        <rect x="216" y="26" width="52" height="46" rx="9" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2.5"/>
        <text x="236" y="58" font-size="18" font-weight="900" fill="#2f78a8">3</text>
      </g>
      <text x="52" y="94" font-size="10.5" font-weight="700" fill="#78907c">键名写成 "1" "2" "3"，都要加引号</text>
    </svg>`,
        note: '数字键的键名就是那个数字，但要加引号'
      },
      {
        t: '写法：onkey(key1, "1")',
        p: [
          '<b><code>turtle.onkey(key1, "1")</code></b>',
          '第一个参数是函数名（不加括号），第二个是键名。',
          '<b>键名要加引号</b> —— 写成 <code>"1"</code>，不是 <code>1</code>。',
          '因为<b>键名是字符串</b>，不是数字。'
        ],
        tip: '这是最容易错的地方：写 onkey(key1, 1) 会报错。'
      },
      {
        t: '为什么键名必须加引号',
        p: [
          '程序里的 <code>"1"</code> 是「<b>数字 1 这个字符</b>」，<code>1</code> 是「<b>数值一</b>」—— 两个不同的东西。',
          '键盘上的键，名字是<b>字符</b>，所以要用字符串描述。',
          '同理：<code>"space"</code>、<code>"Up"</code>、<code>"a"</code> 全都要引号。',
          '<b>onkey 的第二个参数永远是字符串，无一例外。</b>'
        ],
        tip: '引号不是装饰，是「这是字符不是数」的标记。'
      },
      {
        t: '一个键一个函数',
        p: [
          '<b><code>def key1():</code></b> → 按 1 做什么',
          '<b><code>def key2():</code></b> → 按 2 做什么',
          '<b><code>def key3():</code></b> → 按 3 做什么',
          '<b>想绑几个键，就写几个函数 + 几行 onkey。</b>',
          '最后统一 <code>listen()</code> 一次。'
        ],
        tip: '这个模式你已经用过三次了（第 64、67 课）。'
      },
      {
        t: '函数里能不能干多件事',
        p: [
          '看这一课的函数：<b>先 print 一句，再设颜色、画点、抬笔、挪开、落笔</b> —— 五件事。',
          '<b>完全可以</b>。按键函数就是一个「流程」，想写几行都行。',
          '但要注意<b>顺序</b>：先 print（报告），再 color（设置），最后 dot（画）。',
          '<b>「报告 → 设置 → 动作」是个好顺序。</b>'
        ],
        tip: '按键函数里可以写一整套流程。'
      },
      {
        t: '下一课：十个键怎么办',
        p: [
          '如果答案是 0~9，那要绑 <b>十个键</b>、写<b>十个函数</b>。',
          '而且每个函数里都要写一遍「判断对错 + 画点 + 挪开」—— <b>抄十遍？</b>',
          '这就是下一课要解决的问题：<b>一个函数管所有键。</b>',
          '<b>「抄十遍」是信号：该抽象了。</b>'
        ],
        tip: '重复太多次，就说明结构需要改。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十九行：三个键各绑一个函数，按了就画一个不同颜色的点。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef key1():\n    print("你按了 1")\n    turtle.color("green")\n    turtle.dot(30)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\ndef key2():\n    print("你按了 2")\n    turtle.color("red")\n    turtle.dot(30)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\ndef key3():\n    print("你按了 3")\n    turtle.color("blue")\n    turtle.dot(30)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.onkey(key1, "1")\nturtle.onkey(key2, "2")\nturtle.onkey(key3, "3")\nturtle.listen()\nturtle.done()',
        note: '<b>三个函数长得几乎一样，只有颜色不同</b> —— 这正是下一课要优化的地方。'
      },
      {
        t: '第 2~8 行：按 1 的动作',
        code: 'def key1():\n    print("你按了 1")\n    turtle.color("green")\n    turtle.dot(30)',
        note: '<b>报告 + 设绿色 + 画点</b>，三件事。'
      },
      {
        t: '第 9~15 行：按 2、按 3 也一样',
        code: 'def key2():\n    print("你按了 2")\n    turtle.color("red")\n    turtle.dot(30)',
        note: '结构完全一样，<b>只是颜色和数字不同</b>。'
      },
      {
        t: '这一段：画完挪开 ／ 绑三个数字键',
        code: '    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\ndef key2():\n    print("你按了 2")\n    turtle.color("red")\n    turtle.dot(30)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\ndef key3():\n    print("你按了 3")\n    turtle.color("blue")\n    turtle.dot(30)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.onkey(key1, "1")\nturtle.onkey(key2, "2")\nturtle.onkey(key3, "3")\nturtle.listen()\nturtle.done()',
        note: '这个「抬笔走 60 落笔」在三个函数里各出现一次 —— <b>重复了三次</b>。<br><br><b>键名都加了引号！</b>写成 <code>"1"</code> 不是 <code>1</code>。<b>listen 只写一次。</b>'
      }
    ]
  },

  tf: [
    { q: '给数字键绑函数用 <code>onkey(key1, "1")</code>。', a: true,
      why: '函数名 + 键名。' },
    { q: '键名要写成字符串 <code>"1"</code>。', a: true,
      why: '键名是文字。' },
    { q: '绑完要写 <code>listen()</code>。', a: true,
      why: '不写收不到。' },
    { q: '一个键绑一个函数。', a: true,
      why: '一行一个。' },
    { q: '可以在按键函数里画图。', a: true,
      why: '按键里爱写什么都行。' },
    { q: '数字键的键名不用引号。', a: false,
      why: '不加引号就不是键名了。' },
    { q: '<code>onkey</code> 里函数名要加括号。', a: false,
      why: '不加括号，加了就变成调用。' },
    { q: '想绑几个键就写几行 <code>onkey</code>。', a: true,
      why: '一行一个键。' },
    { q: '按键函数只在第一次按下时执行。', a: false,
      why: '每按一次就执行一次。' },
    { q: '不写 <code>listen</code> 也能收到按键。', a: false,
      why: '收不到。' }
  ],

  mc: [
    { q: '键名要加引号吗？',
      opts: ['要', '不要'], a: 0,
      why: '键名是字符串。' },
    { q: '<code>onkey</code> 里函数名加括号吗？',
      opts: ['要', '不要'], a: 1,
      why: '不加。' },
    { q: '绑完要写什么？',
      opts: ['<code>listen</code>', '<code>done</code>'], a: 0,
      why: 'listen 开始收。' },
    { q: '不写 listen 会怎样？',
      opts: ['收不到按键', '没事'], a: 0,
      why: '收不到。' },
    { q: '按键函数能画图吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '想绑 3 个键写几行 onkey？',
      opts: ['三行', '一行'], a: 0,
      why: '一行一个。' },
    { q: '数字键名写 <code>"1"</code> 还是 <code>1</code>？',
      opts: ['<code>1</code>', '<code>"1"</code>'], a: 1,
      why: '要引号。' },
    { q: '按键函数只在第一次执行吗？',
      opts: ['是', '不是'], a: 1,
      why: '每次按都执行。' },
    { q: '一个 <code>onkey</code> 能绑几个键？',
      opts: ['想绑几个都行', '一个'], a: 1,
      why: '一行一个键。' },
    { q: '按键函数能改颜色吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' }
  ],

  fill: [
    { ask: '按 1 印一句话',
      code: 'import turtle\ndef key1():\n    print("你按了 ____")\nturtle.onkey(key1, "1")\nturtle.listen()\nturtle.done()',
      answers: ['1'], hint: '一个数字' },
    { ask: '1 键绑到 key1',
      code: 'import turtle\ndef key1():\n    print("你按了 1")\nturtle.onkey(____, "1")\nturtle.listen()\nturtle.done()',
      answers: ['key1'], hint: '函数叫什么' },
    { ask: '键盘管用',
      code: 'import turtle\ndef key1():\n    print("hi")\nturtle.onkey(key1, "1")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '定义 key1',
      code: 'import turtle\ndef ____():\n    print("你按了 1")\nturtle.onkey(key1, "1")\nturtle.listen()\nturtle.done()',
      answers: ['key1'], hint: '函数叫什么' },
    { ask: '窗口不闪退',
      code: 'import turtle\ndef key1():\n    print("hi")\nturtle.onkey(key1, "1")\nturtle.listen()\nturtle.____()',
      answers: ['done'], hint: '四个字母' },
    { ask: '按 2 印"你按了 2"',
      code: 'import turtle\ndef key2():\n    print("你按了 ____")\nturtle.onkey(key2, "2")\nturtle.listen()\nturtle.done()',
      answers: ['2'], hint: '一个数字' },
    { ask: '3 键绑到 key3',
      code: 'import turtle\ndef key3():\n    print("你按了 3")\nturtle.onkey(____, "3")\nturtle.listen()\nturtle.done()',
      answers: ['key3'], hint: '函数叫什么' },
    { ask: '把三个键都绑上',
      code: 'import turtle\ndef key1():\n    print(1)\nturtle.onkey(key1, "1")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '按 1 画一个点',
      code: 'import turtle\ndef key1():\n    turtle.dot(____)\nturtle.onkey(key1, "1")\nturtle.listen()\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '按 2 画一个红点',
      code: 'import turtle\ndef key2():\n    turtle.color("____")\n    turtle.dot(30)\nturtle.onkey(key2, "2")\nturtle.listen()\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' }
  ],

  program: {
    title: '按 1、2、3，各画一个点',
    note: '点执行后出现「1」「2」「3」三个按钮 —— 按 1 画绿点、按 2 画红点、按 3 画蓝点，同时控制台会打出你按了几。\n注意键名是 "1" 这种加引号的写法。',
    code: 'import turtle\ndef key1():\n    print("你按了 1")\n    turtle.color("green")\n    turtle.dot(30)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\ndef key2():\n    print("你按了 2")\n    turtle.color("red")\n    turtle.dot(30)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\ndef key3():\n    print("你按了 3")\n    turtle.color("blue")\n    turtle.dot(30)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\nturtle.onkey(key1, "1")\nturtle.onkey(key2, "2")\nturtle.onkey(key3, "3")\nturtle.listen()\nturtle.done()'
  }
};
