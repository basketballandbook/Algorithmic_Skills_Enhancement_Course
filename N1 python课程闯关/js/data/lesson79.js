/* 游戏篇 第 19 课 · 点哪里，就跳到哪里 —— 全局第 79 课 */
window.LESSON_79 = {
  id: 'L79',
  g: 79,
  no: '游戏篇 第 19 课',
  title: '点哪里，就跳到哪里',
  desc: 'onscreenclick / goto',
  animal: 'hippo',

  teach: {
    pages: [
      {
        t: '键盘试完了，试试鼠标',
        p: [
          '按键是「你按某个键 → 执行某个函数」。',
          '鼠标是「<b>你在画布上点了一下</b> → 执行某个函数」。',
          '听起来差不多，但有一个大区别：<b>点击会告诉你「点在哪」。</b>'
        ],
        demo: `<svg viewBox="0 0 320 116">
      <rect x="24" y="14" width="272" height="86" rx="8" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
      <circle cx="150" cy="54" r="7" fill="#e5322d"/>
      <path d="M150 54 l22 -18" stroke="#c03a34" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="176" y="34" font-size="10" font-weight="800" fill="#a3332c">(x, y)</text>
      <text x="24" y="114" font-size="10.5" font-weight="700" fill="#78907c">你点的地方，程序自动知道坐标</text>
    </svg>`,
        note: '点一下，程序就收到那个位置的 x 和 y'
      },
      {
        t: '写法：onscreenclick(jump)',
        p: [
          '<code>turtle.onscreenclick(jump)</code>',
          '读作「<b>在画布上点一下，就执行 jump</b>」。',
          '<b>注意是 <code>onscreenclick</code>，不是 <code>onclick</code></b> —— 名字长一点，但意思一样。',
          '和 onkey 一样，<b>函数名不加括号</b>（这里是登记，不是立刻执行）。'
        ],
        tip: 'onscreenclick = on screen click，在屏幕上点击。'
      },
      {
        t: '关键区别：点击函数要收两个参数',
        p: [
          '按键函数是 <code>def go():</code> —— <b>括号里空的</b>。',
          '点击函数是 <b><code>def jump(x, y):</code></b> —— <b>括号里必须有两个参数</b>。',
          '因为程序要告诉你「点在哪」，就得把坐标交给你。<b>x 和 y 就是点击的位置。</b>',
          '<b>这是点击和按键最大的不同。</b>'
        ],
        tip: '少了 x, y 会报错；名字可以随便起，位置要对。'
      },
      {
        t: '拿到坐标就能跳过去',
        p: [
          '有了 x 和 y，剩下就是老套路：',
          '<b><code>pu()</code></b> 抬笔 → <b><code>goto(x, y)</code></b> 跳过去 → <b><code>pd()</code></b> 落笔',
          '于是「<b>点哪里，就跳到哪里</b>」。',
          '不抬笔的话，海龟会从当前位置<b>拖一条线</b>到点击点 —— 那就不是「跳」了。'
        ],
        tip: '要点是「跳过去不留线」，所以 pu 不能省。'
      },
      {
        t: '点击不需要 listen',
        p: [
          '这一点容易搞混：',
          '<b>按键要 <code>listen()</code></b>（告诉程序开始听键盘）。',
          '<b>点击不用 <code>listen()</code></b> —— 只要 <code>onscreenclick</code> 登记好，画布就在听了。',
          '所以点击程序往往比按键程序<b>短一行</b>。',
          '<b>记住：onkey 要配 listen，onscreenclick 不用。</b>'
        ],
        tip: '这是判断题爱考的一点。'
      },
      {
        t: '坐标系要注意',
        p: [
          '点击收到的 x、y <b>就是画布的坐标</b>：中间是 (0,0)，右正左负、上正下负。',
          '和 <code>goto</code> 用的是同一套坐标，所以能直接喂给它。',
          '点的位置如果在右上角，那 x 是正数、y 也是正数。',
          '（打印出来看看，你会对坐标有直观感受。）'
        ],
        tip: '把收到的 x、y 打印出来，比看文字解释有用得多。'
      }
    ]
  },

  walk: {
    lead: '这段程序八行：在画布上点一下，海龟就跳过去点个点。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(20)\n    print("你点到了", x, y)\nturtle.onscreenclick(jump)\nturtle.done()',
        note: '<b>点击函数收 x、y</b>，然后跳过去画个点。'
      },
      {
        t: '第 2 行：两个参数',
        code: 'def jump(x, y):',
        note: '点击函数<b>必须收两个参数</b>。名字随便起（px, py 也行），但位置要对：第一个是横坐标、第二个是纵坐标。'
      },
      {
        t: '第 3~5 行：跳过去不留线',
        code: '    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()',
        note: '<b>抬笔 → 跳到点击点 → 落笔。</b>这三行是「点哪里跳到哪里」的核心。'
      },
      {
        t: '最后四行：画个点，绑点击',
        code: '    turtle.dot(20)\n    print("你点到了", x, y)\nturtle.onscreenclick(jump)\nturtle.done()',
        note: '在落点画一个直径 20 的点，并打印坐标。<b><code>onscreenclick</code> 后面不用 listen</b> —— 登记好就在听了。'
      }
    ]
  },

  tf: [
    { q: '<code>onscreenclick(jump)</code> 是“点击屏幕时执行 jump”。', a: true,
      why: 'on + screen + click。' },
    { q: '点击绑定的函数要收两个参数：x 和 y。', a: true,
      why: '这是点击位置的坐标。' },
    { q: '点哪里就跳到哪里，用 <code>home()</code>。', a: false,
      why: '用 goto(x, y)。' },
    { q: '点击函数不需要参数。', a: false,
      why: '需要两个参数。' },
    { q: '<code>x</code> 是横坐标，<code>y</code> 是纵坐标。', a: true,
      why: '先横后纵。' },
    { q: '点一下就要画点，要先抬笔再 goto 再落笔。', a: true,
      why: '不然会拖出连线。' },
    { q: '<code>onscreenclick</code> 也必须写 <code>listen()</code> 才有效。', a: false,
      why: '点击不需要 listen，那是给键盘用的。' },
    { q: '点击的位置，就是鼠标点在画布上的那个位置。', a: true,
      why: '系统帮你算好坐标。' },
    { q: '点击函数里不能画图。', a: false,
      why: '画点、画圆、写字都行。' },
    { q: '“点哪跳哪”是后面“点一下 XXX”系列的基础。', a: true,
      why: '后面几课都是它的变体。' }
  ],

  mc: [
    { q: '点击时执行函数用哪个？',
      opts: ['<code>onscreenclick</code>', '<code>onkey</code>'], a: 0,
      why: 'onkey 是键盘。' },
    { q: '点击函数要收几个参数？',
      opts: ['两个（x 和 y）', '零个'], a: 0,
      why: '点击位置的两个坐标。' },
    { q: '瞬移到点击的位置用哪个？',
      opts: ['<code>fd</code>', '<code>goto</code>'], a: 1,
      why: 'goto 是直接跳过去。' },
    { q: '<code>x</code> 是什么？',
      opts: ['横坐标', '纵坐标'], a: 0,
      why: '先横。' },
    { q: '点一下要画点，正确顺序是？',
      opts: ['<code>goto</code> 再 <code>dot</code>', '抬笔 → goto → 落笔 → dot'], a: 1,
      why: '不抬笔会拖线。' },
    { q: '点击函数不需要参数吗？',
      opts: ['对', '错，要 x 和 y'], a: 1,
      why: '需要两个参数。' },
    { q: '点击要写 <code>listen</code> 吗？',
      opts: ['要', '不要'], a: 1,
      why: '点击不用 listen。' },
    { q: '点击函数里能画图吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '<code>y</code> 是什么？',
      opts: ['横坐标', '纵坐标'], a: 1,
      why: '后纵。' },
    { q: '这套写法是后面什么的基础？',
      opts: ['点一下系列', '按键系列'], a: 0,
      why: '点一下画点/变大/换色。' }
  ],

  fill: [
    { ask: '点击时执行 jump',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\nturtle.____(jump)\nturtle.done()',
      answers: ['onscreenclick'], hint: '十三个字母' },
    { ask: '函数的第一个参数叫 x',
      code: 'import turtle\ndef jump(____, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['x'], hint: '横坐标那个字母' },
    { ask: '点击绑到 jump 上',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\nturtle.onscreenclick(____)\nturtle.done()',
      answers: ['jump'], hint: '函数叫什么' },
    { ask: '瞬移到点的位置',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.____(x, y)\n    turtle.pd()\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['goto'], hint: '四个字母' },
    { ask: '用 x 当横坐标',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(____, y)\n    turtle.pd()\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['x'], hint: '第一个参数' },
    { ask: '用 y 当纵坐标',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, ____)\n    turtle.pd()\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['y'], hint: '第二个参数' },
    { ask: '跳过去点一个点',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(____)\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '跳过去画半径 30 的圆',
      code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.circle(____)\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '屏幕出现 你点到了 x y',
      code: 'import turtle\ndef jump(x, y):\n    print("你点到了", ____, y)\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['x'], hint: '第一个参数' },
    { ask: '跳过去画个红点',
      code: 'import turtle\ndef jump(x, y):\n    turtle.color("____")\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(20)\nturtle.onscreenclick(jump)\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' }
  ],

  program: {
    title: '在画布上点一下，海龟就跳过去点个点',
    note: '执行之后，用鼠标在右边画布上随便点几下 —— 海龟会跳到每个点击的位置，并在那儿留下一个点，中间不拖线（因为函数里先抬笔再 goto 再落笔）。',
    code: 'import turtle\ndef jump(x, y):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(20)\n    print("你点到了", x, y)\nturtle.onscreenclick(jump)\nturtle.done()'
  }
};
