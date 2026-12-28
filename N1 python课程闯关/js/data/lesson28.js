/* 第 28 课 · 两个输入一起算 —— 小蓝狐 */
window.LESSON_28 = {
  id: 'L28',
  no: '第 28 课',
  title: '两个输入一起算',
  desc: '两个 input 做算术',
  animal: 'bluefox',

  teach: {
    pages: [
      {
        t: '问两个数，再算一算',
        p: [
          '一个数能问，两个数也能问 —— 那就什么都能算了。',
          '两个盒子，两句话，各问一个数：',
          '<code>a = int(input("第一段："))</code>　<code>b = int(input("第二段："))</code>',
          '有了 a 和 b，加减乘除随便来。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <rect x="24" y="16" width="76" height="38" rx="8" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
      <text x="42" y="41" font-size="12" font-weight="900" fill="#3f8a2f">a</text>
      <rect x="112" y="16" width="76" height="38" rx="8" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2"/>
      <text x="130" y="41" font-size="12" font-weight="900" fill="#2f78a8">b</text>
      <text x="200" y="41" font-size="12" font-weight="800" fill="#b37f00">→ 随便算</text>
      <text x="24" y="80" font-size="11" font-family="Consolas,monospace" fill="#78907c">a + b　a - b　a * b　a / b</text>
      <text x="24" y="100" font-size="10.5" font-weight="800" fill="#c03a34">(a + b) / 2 要加括号！</text>
    </svg>`,
        note: '两个数，四种算法，结果直接交给海龟'
      },
      {
        t: '两个盒子，两句 input',
        p: [
          '一行一个 input，程序会<b>先问一个，再问第二个</b>。',
          '两个答案各自装进自己的盒子，互不干扰。',
          '<b>顺序就是提问顺序</b>：先问 a 就先填 a。'
        ],
        tip: '两个 input 写在两行上，别挤一行。'
      },
      {
        t: '四则运算随便用',
        p: [
          '<code>a + b</code> 和　　<code>a - b</code> 差',
          '<code>a * b</code> 积　　<code>a / b</code> 商（结果带小数）',
          '结果可以直接当步数：<code>turtle.fd(a + b)</code>。',
          '<b>你一个数都不用手算。</b>'
        ],
        tip: '这和第 19、20 课学的完全一样，只是数从「写死的」变成「问来的」。'
      },
      {
        t: '最大的坑：先加后除要加括号',
        p: [
          '想要「两段的平均值」，应该写 <code>(a + b) / 2</code>。',
          '如果写成 <code>a + b / 2</code>，电脑会<b>先算 b/2，再加 a</b> —— 结果完全不同。',
          '<b>因为除法比加法优先</b>，就像数学里的「先乘除后加减」。'
        ],
        tip: '拿不准顺序就加括号，加括号永远不亏。'
      },
      {
        t: '验证一下差多少',
        p: [
          '设 a = 120，b = 40：',
          '<code>(a + b) / 2</code> = 80　　（正确：平均值）',
          '<code>a + b / 2</code> = 140　　（错误：120 加 20）',
          '差了 60 —— 图形会画得完全不一样。'
        ],
        tip: '这两种写法都「不报错」，但结果天差地别，最难查。'
      },
      {
        t: '让电脑算，你别插手',
        p: [
          '输入 120 和 40，你根本不用心算 160、80、80。',
          '全写算式，电脑会算。',
          '<b>好处：以后用户输入别的数，结果自动对。</b>手算的数字只能对那一次。'
        ],
        tip: '凡是能写成算式的，就别写死数字。'
      }
    ]
  },

  walk: {
    lead: '这段程序八行：问两段长度，画出和、差，再印出平均值。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\na = int(input("第一段："))\nb = int(input("第二段："))\nturtle.fd(a + b)\nturtle.rt(90)\nturtle.fd(a - b)\nprint("和", a + b, "差", a - b)\nprint("平均", (a + b) / 2)\nturtle.done()',
        note: '前两行问两个数，后面全是用它们算出来的。<b>注意最后那行有括号。</b>'
      },
      {
        t: '第 2、3 行：连问两个数',
        code: 'a = int(input("第一段："))\nb = int(input("第二段："))',
        note: '两句话，两个盒子，都套了 int（因为要拿来做算术）。网页里预填 120 和 40。',
        tip: '两个 input 的执行顺序就是从上到下，先填 a 再填 b。'
      },
      {
        t: '第 4~6 行：用两个数当边长',
        code: 'turtle.fd(a + b)\nturtle.rt(90)\nturtle.fd(a - b)',
        note: '<code>fd(a + b)</code> 走 160，转 90 度后 <code>fd(a - b)</code> 走 80。<b>你只输了两个数，边长全是算出来的。</b>'
      },
      {
        t: '最后三行：印和差、印平均，收尾',
        code: 'print("和", a + b, "差", a - b)\nprint("平均", (a + b) / 2)\nturtle.done()',
        note: '注意第二句的 <code>(a + b) / 2</code> —— <b>括号让它先加后除</b>，结果是 80.0（除法给小数）。去掉括号就变成 140 了。'
      }
    ]
  },

  tf: [
    { q: '<code>a + b</code> 是两个输入的数相加。', a: true,
      why: '两个盒子里的数加起来。' },
    { q: '<code>a - b</code> 是第一个数减第二个数。', a: true,
      why: '前面减后面。' },
    { q: '输入来的数不能相加，因为它们都是文字。', a: false,
      why: '套了 int 就是数字，能算。' },
    { q: '<code>(a + b) / 2</code> 是先加再除以 2。', a: true,
      why: '括号里的先算。' },
    { q: '<code>a + b / 2</code> 和 <code>(a + b) / 2</code> 结果一样。', a: false,
      why: '没有括号就先算除法，结果完全不同。' },
    { q: '<code>a * b</code> 是乘法。', a: true,
      why: '星号是乘号。' },
    { q: '括号在算式里能改变先算哪一步。', a: true,
      why: '这就是括号的作用。' },
    { q: '输入 70 和 30，<code>a + b</code> 是 100。', a: true,
      why: '70 + 30 = 100。' },
    { q: '两个输入的数算出来的结果，不能直接给 fd 用。', a: false,
      why: '能，turtle.fd(a + b) 就行。' },
    { q: '<code>a / b</code> 的结果一定是整数。', a: false,
      why: '除法给小数。' }
  ],

  mc: [
    { q: '输入两个数，<code>a + b</code> 是求什么？',
      opts: ['和', '差'], a: 0,
      why: '加号求和。' },
    { q: '<code>a - b</code> 是先算谁？',
      opts: ['a 减 b', 'b 减 a'], a: 0,
      why: '前面减后面。' },
    { q: '<code>(a + b) / 2</code> 是先做什么？',
      opts: ['先加再除', '先除再加'], a: 0,
      why: '括号里的先算。' },
    { q: '<code>a + b / 2</code> 和 <code>(a + b) / 2</code> 一样吗？',
      opts: ['不一样', '一样'], a: 0,
      why: '没有括号先算除法。' },
    { q: '输入来的数能相乘吗？',
      opts: ['不能', '能'], a: 1,
      why: '是数字，能乘。' },
    { q: '输入 70 和 30，<code>a + b</code> 是多少？',
      opts: ['100', '7030'], a: 0,
      why: '是加法，不是拼接。' },
    { q: '括号的作用是什么？',
      opts: ['改变先算哪一步', '只是好看'], a: 0,
      why: '括号里的先算。' },
    { q: '算出来的结果能直接给 fd 吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '<code>a / b</code> 的结果是什么类型？',
      opts: ['整数', '小数'], a: 1,
      why: '除法给小数。' },
    { q: '输入 40 和 10，<code>a * b</code> 是多少？',
      opts: ['50', '400'], a: 1,
      why: '40 乘 10 是 400。' }
  ],

  fill: [
    { ask: '输入两个数，屏幕出现 和是 几',
      code: 'a = int(input("第一个数："))\nb = int(input("第二个数："))\nprint("和是", ____)',
      answers: ['a + b'], hint: '写成 a 加 b' },
    { ask: '输入两段，一次走完',
      code: 'a = int(input("第一段："))\nb = int(input("第二段："))\nimport turtle\nturtle.fd(a + ____)\nturtle.done()',
      answers: ['b'], hint: '加上哪个盒子' },
    { ask: '输入三个数，报总数',
      code: 'a = int(input("第一个："))\nb = int(input("第二个："))\nc = int(input("第三个："))\nprint("一共", ____)',
      answers: ['a + b + c'], hint: '三个盒子连续相加' },
    { ask: '输入两个数，屏幕出现 还剩 几',
      code: 'a = int(input("总数："))\nb = int(input("用掉："))\nprint("还剩", ____)',
      answers: ['a - b'], hint: '总数减用掉的' },
    { ask: '输入每段长度和段数',
      code: 'a = int(input("每段："))\nb = int(input("几段："))\nprint("一共", ____)',
      answers: ['a * b'], hint: '每段乘段数' },
    { ask: '输入长度，报出加 50 以后是多少',
      code: 'a = int(input("长度："))\nprint("加 50 就是", ____)',
      answers: ['a + 50'], hint: 'a 加 50' },
    { ask: '输入 40，走 120',
      code: 'a = int(input("长度："))\nimport turtle\nturtle.fd(a * ____)\nturtle.done()',
      answers: ['3'], hint: '40 乘多少是 120' },
    { ask: '输入 100，走 50',
      code: 'a = int(input("长度："))\nimport turtle\nturtle.fd(a / ____)\nturtle.done()',
      answers: ['2'], hint: '除以多少是一半' },
    { ask: '输入总数和份数，报每份多少',
      code: 'a = int(input("总数："))\nb = int(input("分几份："))\nprint("每份", ____)',
      answers: ['a / b'], hint: '总数除以份数' },
    { ask: '输入两科分数，报平均分',
      code: 'a = int(input("第一科："))\nb = int(input("第二科："))\nprint("平均", ____)',
      answers: ['(a + b) / 2'], hint: '先加，加括号，再除以 2' }
  ],

  program: {
    title: '问两段长度，算出边长和平均',
    note: '看重点：输入 120 和 40（已预填）。第一条边是 a + b = 160，第二条边是 a - b = 80，平均也是 (a + b) / 2。一个都没用手算。',
    inputs: ['120', '40'],
    code: 'import turtle\na = int(input("第一段："))\nb = int(input("第二段："))\nturtle.fd(a + b)\nturtle.rt(90)\nturtle.fd(a - b)\nprint("和", a + b, "差", a - b)\nprint("平均", (a + b) / 2)\nturtle.done()'
  }
};
