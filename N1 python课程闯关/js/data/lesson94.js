/* 游戏篇 第 34 课 · 随机换个大小 —— 全局第 94 课 */
window.LESSON_94 = {
  id: 'L94',
  g: 94,
  no: '游戏篇 第 34 课',
  title: '随机换个大小',
  desc: '随机大小 + 随机位置',
  animal: 'lavfrog',

  teach: {
    pages: [
      {
        t: '颜色、位置都随机了，还剩大小',
        p: [
          '随机颜色 ✅　随机位置 ✅　还剩什么？<b>大小。</b>',
          '抽一个数当大小：<b><code>s = random.randint(5, 30)</code></b>',
          '然后 <code>turtle.dot(s)</code> —— 就用这个 s 画点。',
          '于是点就大小不一了。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <circle cx="70" cy="52" r="8" fill="#3f8a2f"/>
      <circle cx="150" cy="52" r="16" fill="#3f8a2f"/>
      <circle cx="240" cy="52" r="24" fill="#3f8a2f"/>
      <text x="52" y="92" font-size="10" font-weight="700" fill="#78907c">s=8</text>
      <text x="130" y="92" font-size="10" font-weight="700" fill="#78907c">s=16</text>
      <text x="216" y="92" font-size="10" font-weight="700" fill="#78907c">s=24</text>
    </svg>`,
        note: '抽到多大，点就多大'
      },
      {
        t: '三样都随机的完整版',
        p: [
          '函数里抽三个数：',
          '<b><code>s</code></b> 大小　<b><code>x</code></b> 横坐标　<b><code>y</code></b> 纵坐标',
          '然后：跳过去、<code>dot(s)</code>。',
          '<b>三行随机数，决定了这个点「多大、在哪」。</b>',
          '（颜色这一课先不加，让重点清楚一点。）'
        ],
        tip: '想加颜色？把第 93 课那段搬进来就行。'
      },
      {
        t: '重点：dot 里是直径',
        p: [
          '<b><code>dot(s)</code></b> —— s 是<b>直径</b>，点的宽度就是 s。',
          '<b><code>circle(s)</code></b> —— s 是<b>半径</b>，圆的宽度是 2s。',
          '<b>同样的数字，circle 画出来的东西是 dot 的两倍宽。</b>',
          '这一条从第 9 课讲到现在，判断题几乎每几课就考一次。'
        ],
        tip: 'dot 直径，circle 半径 —— 背下来。'
      },
      {
        t: '大小的范围怎么定',
        p: [
          '<code>randint(5, 30)</code> 意味着点在 5~30 之间。',
          '<b>太小看不见</b>（小于 5 基本是个小点），<b>太大容易叠在一起</b>（大于 40 就占满画面）。',
          '所以范围要<b>配合画布大小</b>和<b>点的数量</b>：',
          '只点几个 → 可以大一点；点很多 → 要小一点。',
          '<b>好的随机不是「随便取」，而是「取在合适的范围里」。</b>'
        ],
        tip: '范围要「看得见但不打架」。'
      },
      {
        t: '为什么要把 s 打印出来',
        p: [
          '程序最后有一句 <code>print("大小", s)</code>。',
          '这不是必须的，但<b>很有用</b>：你能核对「屏幕上那个点是不是真的 s 这么大」。',
          '调试的时候特别重要 —— <b>看不见的东西（比如变量值）就打印出来。</b>',
          '<b>凡是「凭感觉不对」，就 print 出来看。</b>'
        ],
        tip: 'print 是最好用的调试工具，别嫌它土。'
      },
      {
        t: '随机三件套，到这里齐了',
        p: [
          '<b>颜色随机</b>（第 52、93 课）',
          '<b>位置随机</b>（第 53、92 课）',
          '<b>大小随机</b>（这一课）',
          '这三个合起来，就能做出「每次都不一样」的画面。',
          '<b>后面所有「随机」的玩法，都是这三样的组合。</b>'
        ],
        tip: '颜色、位置、大小 —— 随机三件套。'
      }
    ]
  },

  walk: {
    lead: '这段程序十四行：每按一次空格，抽一个大小和一对坐标，画一个点。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\ndef draw():\n    s = random.randint(5, 30)\n    x = random.randint(-140, 140)\n    y = random.randint(-90, 90)\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(s)\n    print("大小", s)\nturtle.onkey(draw, "space")\nturtle.listen()\nturtle.done()',
        note: '函数里<b>抽三个数 → 跳过去 → 画点 → 报大小</b>。'
      },
      {
        t: '第 2~5 行：抽大小和坐标',
        code: 'def draw():\n    s = random.randint(5, 30)\n    x = random.randint(-140, 140)\n    y = random.randint(-90, 90)',
        note: '<b>三个随机数</b>：大小 5~30、x 在 ±140、y 在 ±90（y 范围小一点，因为画布高度比宽度小）。'
      },
      {
        t: '第 6~8 行：跳过去',
        code: '    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()',
        note: '抬笔 → 跳到 (x,y) → 落笔。'
      },
      {
        t: '这一段：按 s 画点 ／ 报大小，绑空格',
        code: '    turtle.dot(s)\n    print("大小", s)\nturtle.onkey(draw, "space")\nturtle.listen()\nturtle.done()',
        note: '<b><code>dot(s)</code> —— 用抽到的大小画。</b>所以每个点大小都不同。<br><br>把抽到的大小打印出来，方便你核对。<b>之后连点空格 —— 有大有小、有高有低。</b>'
      }
    ]
  },

  tf: [
    { q: '随机大小就是抽一个数当 dot 的大小。', a: true,
      why: '抽完直接传给 dot。' },
    { q: '<code>randint(5, 30)</code> 抽的点大小在 5 到 30 之间。', a: true,
      why: '两头都包含。' },
    { q: '大小可以每次都不一样。', a: true,
      why: '随机抽的。' },
    { q: '<code>dot</code> 里的数是半径。', a: false,
      why: 'dot 是直径，circle 才是半径。' },
    { q: '随机大小写在函数里，每次按都变。', a: true,
      why: '函数里每次都抽。' },
    { q: '随机大小和随机位置可以一起用。', a: true,
      why: '两件事互不冲突。' },
    { q: '<code>randint(5, 30)</code> 能抽到 4。', a: false,
      why: '最小是 5。' },
    { q: '点的颜色不能随机，只能固定。', a: false,
      why: '颜色也能随机（上一课就是）。' },
    { q: '随机大小的点永远一样大。', a: false,
      why: '每次可能不同。' },
    { q: '每次按空格，点的大小可能不同。', a: true,
      why: '随机的。' }
  ],

  mc: [
    { q: '随机大小是抽什么？',
      opts: ['<code>dot</code> 的大小', '颜色'], a: 0,
      why: '抽大小。' },
    { q: '<code>randint(5, 30)</code> 的范围是？',
      opts: ['5 到 30', '0 到 30'], a: 0,
      why: '从 5 开始。' },
    { q: '<code>dot</code> 里的是半径还是直径？',
      opts: ['半径', '直径'], a: 1,
      why: 'dot 是直径。' },
    { q: '范围是 5~30，抽到 4 合法吗？',
      opts: ['合法', '不合法'], a: 1,
      why: '4 小于 5。' },
    { q: '随机大小写在哪才能每次按都变？',
      opts: ['函数外面', '函数里面'], a: 1,
      why: '函数里每次都跑。' },
    { q: '每次按，点的大小一样吗？',
      opts: ['一样', '可能不同'], a: 1,
      why: '随机的。' },
    { q: '随机大小和随机位置能一起用吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '颜色能随机吗？',
      opts: ['能', '不能'], a: 0,
      why: '能。' },
    { q: '<code>s = randint(5, 30)</code> 之后写什么画点？',
      opts: ['<code>dot(30)</code>', '<code>dot(s)</code>'], a: 1,
      why: '要用抽到的 s。' },
    { q: '点的大小由什么决定？',
      opts: ['抽到的数 s', '画布大小'], a: 0,
      why: 's 决定大小。' }
  ],

  fill: [
    { ask: '大小在 5 到 30 之间',
      code: 'import random\ns = random.randint(____, 30)\nprint(s)',
      answers: ['5'], hint: '最小是几' },
    { ask: '大小在 5 到 30 之间',
      code: 'import random\ns = random.randint(5, ____)\nprint(s)',
      answers: ['30'], hint: '最大是几' },
    { ask: '按 s 的大小画点',
      code: 'import random\nimport turtle\ns = random.randint(5, 30)\nturtle.dot(____)\nturtle.done()',
      answers: ['s'], hint: '写盒子名' },
    { ask: '抽一个随机整数',
      code: 'import turtle\nimport random\ns = random.____(5, 30)\nturtle.dot(s)',
      answers: ['randint'], hint: '七个字母' },
    { ask: '按空格',
      code: 'import random\nimport turtle\ndef draw():\n    s = random.randint(5, 30)\n    turtle.dot(s)\nturtle.onkey(draw, "____")\nturtle.listen()\nturtle.done()',
      answers: ['space'], hint: '空格的英文' },
    { ask: '3 到 12',
      code: 'import random\ns = random.randint(3, ____)\nprint(s)',
      answers: ['12'], hint: '最大是几' },
    { ask: '25 到 45',
      code: 'import random\ns = random.randint(25, ____)\nprint(s)',
      answers: ['45'], hint: '最大是几' },
    { ask: '20 到 25',
      code: 'import random\ns = random.randint(20, ____)\nprint(s)',
      answers: ['25'], hint: '最大是几' },
    { ask: '2 到 6',
      code: 'import random\ns = random.randint(2, ____)\nprint(s)',
      answers: ['6'], hint: '最大是几' },
    { ask: '屏幕出现 大小 几',
      code: 'import random\nimport turtle\ns = random.randint(5, 30)\nturtle.dot(s)\nprint("大小", ____)\nturtle.done()',
      answers: ['s'], hint: '显示哪个盒子' }
  ],

  program: {
    title: '按空格：随机大小 + 随机位置画一个点',
    note: '执行后连点「空格」按钮 —— 每个点的大小和位置都是随机抽的，所以有大有小、有高有低。控制台还会打出每次抽到的大小。',
    code: 'import random\nimport turtle\ndef draw():\n    s = random.randint(5, 30)\n    x = random.randint(-140, 140)\n    y = random.randint(-90, 90)\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    turtle.dot(s)\n    print("大小", s)\nturtle.onkey(draw, "space")\nturtle.listen()\nturtle.done()'
  }
};
