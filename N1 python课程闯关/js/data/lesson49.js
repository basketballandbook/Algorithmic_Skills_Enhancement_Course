/* 第 49 课 · 画到一半喊停（break） —— 薰衣草兔 */
window.LESSON_49 = {
  id: 'L49',
  no: '第 49 课',
  title: '画到一半喊停',
  desc: 'break / while True',
  animal: 'lavrabbit',

  teach: {
    pages: [
      {
        t: '半路喊停',
        p: [
          '前面都是「条件不成立才停」—— 老老实实数到结束。',
          '能不能<b>画到一半就停</b>？比如「画到第四段就走人」。',
          '能，用 <code>break</code>：它会<b>立刻跳出循环</b>。'
        ],
        demo: `<svg viewBox="0 0 320 116">
      <rect x="16" y="10" width="288" height="96" rx="8" fill="#24302a"/>
      <text x="26" y="32" font-size="11" font-family="Consolas,monospace" fill="#8fd6ff">while True:</text>
      <text x="38" y="52" font-size="11" font-family="Consolas,monospace" fill="#ffe066">····画一条边</text>
      <text x="38" y="72" font-size="11" font-family="Consolas,monospace" fill="#ffe066">····n = n + 1</text>
      <text x="38" y="92" font-size="11" font-family="Consolas,monospace" fill="#ffb3ae">····if n == 3: break</text>
    </svg>`,
        note: 'while True 一直转，靠 break 喊停'
      },
      {
        t: 'break：立刻走人',
        p: [
          '执行到 <code>break</code> 的那一刻，程序<b>马上跳出整个循环</b>。',
          '循环里剩下的内容不做，下一次判断也不做了。',
          '然后直接执行循环<b>后面</b>的代码。',
          '<b>「走人」这个词最贴切 —— 干脆利落。</b>'
        ],
        tip: 'break 后面的循环体内容，这一轮也不会执行。'
      },
      {
        t: 'while True + break 组合',
        p: [
          '<code>while True:</code> 的意思是「<b>条件永远成立</b>」，本来会无限转下去。',
          '靠里面的 <code>if 条件: break</code> 把它喊停。',
          '这正好表达「<b>一直做，直到某件事发生</b>」—— 比如「画到第四条就停」。',
          '<b>这是游戏循环最常用的写法。</b>'
        ],
        tip: '「直到……为止」的需求，就用 while True + break。'
      },
      {
        t: '坑：break 写成小写',
        p: [
          '<code>break</code> 全部小写，<b>不加括号</b>。',
          '写成 <code>Break</code> 或 <code>break()</code> 都会报错。',
          '它是「关键字」，和 <code>if</code>、<code>for</code> 一样是固定写法。'
        ],
        tip: 'if / for / while / break / continue 都是小写关键字。'
      },
      {
        t: '循环后面的代码会继续',
        p: [
          '<code>break</code> 跳出的只是循环，<b>不是整个程序</b>。',
          '循环后面如果还有 <code>print</code>、<code>done()</code>，它们照样会执行。',
          '所以「停了」这句话能正常显示出来 —— 因为它在循环外面。'
        ],
        tip: 'break 跳出循环，不是退出程序。'
      },
      {
        t: '什么时候用 break',
        p: [
          '① <b>次数不确定</b>，只知道「什么时候该停」（猜对了、找到边了）。',
          '② <b>提前结束</b>一个本来要跑很多圈的循环。',
          '③ <b>while True 的循环</b>里必须有它，否则就是死循环。',
          '下一课的 <code>continue</code> 正好相反，是「跳过这一圈，但继续」。'
        ],
        tip: 'break 是「不干了」，continue 是「这次跳过」。'
      }
    ]
  },

  walk: {
    lead: '这段程序九行：while True 一直画，画到第三条被 break 喊停。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 0\nwhile True:\n    turtle.fd(60)\n    turtle.rt(90)\n    n = n + 1\n    if n == 3:\n        break\nprint("停了")\nturtle.done()',
        note: '<code>while True</code> 本来会永远转，是最后那个 <code>break</code> 把它拦住的。'
      },
      {
        t: '第 2、3 行：计数器，无限循环',
        code: 'n = 0\nwhile True:',
        note: '<code>True</code> 是个永远成立的条件 —— <b>所以这个循环不会自己停</b>，必须靠 break。'
      },
      {
        t: '第 4~6 行：画一条，数一下',
        code: '    turtle.fd(60)\n    turtle.rt(90)\n    n = n + 1',
        note: '每轮画一条边（走 60、转 90 度），并把 n 加一。<b>n 就是「已经画了几条」。</b>'
      },
      {
        t: '第 7~9 行：画到第三条就喊停',
        code: '    if n == 3:\n        break',
        note: 'n 变成 3 时，<code>if</code> 成立 → 执行 <code>break</code> → <b>立刻跳出循环</b>。<code>break</code> 前面还有四个空格缩进（属于 if）。',
        tip: '把 3 改成 4 试试：会画四条边，成一个正方形。'
      }
    ]
  },

  tf: [
    { q: '<code>break</code> 会立刻跳出循环。', a: true,
      why: '后面的圈全都不做了。' },
    { q: '<code>while True:</code> 的条件永远成立。', a: true,
      why: 'True 永远是真的。' },
    { q: '<code>while True</code> 里没有 break 会一直转下去。', a: true,
      why: '停不下来。' },
    { q: 'break 后面的代码，这一轮还会执行。', a: false,
      why: 'break 一喊，这一轮剩下的也跳过。' },
    { q: '<code>while True</code> 配 <code>break</code> 的意思是“一直做直到某事发生”。', a: true,
      why: '靠里面的 if 喊停。' },
    { q: 'break 只能放在 if 里面。', a: false,
      why: '循环里哪儿都行，放在 if 里最常用。' },
    { q: 'break 放在 if 里，条件成立时才跳出来。', a: true,
      why: '不成立就继续。' },
    { q: '<code>break</code> 只是跳过这一轮，下一轮照常继续。', a: false,
      why: '那是 continue 干的事。' },
    { q: '用了 <code>while True</code> + <code>break</code>，就不必再写让条件变假的那一行。', a: true,
      why: '靠 break 停。' },
    { q: '<code>break</code> 只能用在 while 里，for 里不能用。', a: false,
      why: 'for 里也能用。' }
  ],

  mc: [
    { q: '<code>break</code> 的作用是什么？',
      opts: ['立刻跳出循环', '跳过这一轮'], a: 0,
      why: 'break 是走人。' },
    { q: '<code>while True:</code> 是什么意思？',
      opts: ['条件永远成立', '条件永远不成立'], a: 0,
      why: 'True 永远真。' },
    { q: '<code>while True</code> 里没有 break 会怎么样？',
      opts: ['一直转下去', '自己停'], a: 0,
      why: '停不下来。' },
    { q: 'break 后面的代码，这一轮还会执行吗？',
      opts: ['会', '不会'], a: 1,
      why: 'break 一喊就跳过。' },
    { q: '<code>while True</code> 配 break 是哪个意思？',
      opts: ['一直做直到某事发生', '一次都不做'], a: 0,
      why: '靠 if 喊停。' },
    { q: 'break 只能放在 if 里吗？',
      opts: ['是', '不是'], a: 1,
      why: '哪儿都行。' },
    { q: 'break 放在 if 里，什么时候跳出？',
      opts: ['条件成立时', '每轮都跳'], a: 0,
      why: '条件成立才跳。' },
    { q: '用了 <code>while True</code> + break，还要写让条件变假的那行吗？',
      opts: ['要', '不用'], a: 1,
      why: 'break 负责停。' },
    { q: 'break 和 continue 一样吗？',
      opts: ['一样', '不一样'], a: 1,
      why: '差别很大。' },
    { q: '<code>if n == 3: break</code>，n 是几的时候跳出？',
      opts: ['3', '2'], a: 0,
      why: '等于 3 时成立。' }
  ],

  fill: [
    { ask: '数到 3 就停',
      code: 'n = 0\nwhile True:\n    print(n)\n    n = n + 1\n    if n == 3:\n        ____',
      answers: ['break'], hint: '五个字母，跳出循环' },
    { ask: '数到 3 就停',
      code: 'n = 0\nwhile True:\n    print(n)\n    n = n + 1\n    if n ____ 3:\n        break',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '数到 3 就停（条件写 n < 100）',
      code: 'n = 0\nwhile n < 100:\n    print(n)\n    n = n + 1\n    if n == 3:\n        ____',
      answers: ['break'], hint: '五个字母' },
    { ask: '只打印 0 1 2',
      code: 'for i in range(10):\n    print(i)\n    if i == 2:\n        ____',
      answers: ['break'], hint: '五个字母' },
    { ask: '屏幕出现 6',
      code: 'n = 0\nwhile True:\n    n = n + 1\n    if n > 5:\n        break\nprint(____)',
      answers: ['n'], hint: '显示哪个盒子' },
    { ask: '画完四条边就停',
      code: 'import turtle\nn = 0\nwhile True:\n    turtle.fd(40)\n    turtle.rt(90)\n    n = n + 1\n    if n == ____:\n        break\nturtle.done()',
      answers: ['4'], hint: '画几条边停' },
    { ask: '画 3 个就停',
      code: 'import turtle\nn = 0\nwhile n < 100:\n    turtle.circle(30)\n    turtle.pu()\n    turtle.fd(60)\n    turtle.pd()\n    n = n + 1\n    if n == ____:\n        break\nturtle.done()',
      answers: ['3'], hint: '画几个停' },
    { ask: '走 20 40 60 就停',
      code: 'import turtle\nn = 20\nwhile True:\n    turtle.fd(n)\n    n = n + 20\n    if n > ____:\n        break\nturtle.done()',
      answers: ['60'], hint: '超过多少就停' },
    { ask: '画完三个点就停',
      code: 'import turtle\nn = 0\nwhile True:\n    turtle.dot(20)\n    turtle.pu()\n    turtle.fd(40)\n    turtle.pd()\n    n = n + 1\n    if n == 3:\n        ____\nturtle.done()',
      answers: ['break'], hint: '五个字母' },
    { ask: '屏幕出现 1 3 5',
      code: 'n = 1\nwhile True:\n    print(n)\n    n = n + 2\n    if n ____ 5:\n        break',
      answers: ['>'], hint: '一个符号：大于号' }
  ],

  program: {
    title: 'while True 一直画，画到第三条喊停',
    note: '看重点：while True 本来会永远转下去，是 if n == 3: break 把它喊停的。所以只画了三段线就停了，最后 print 输出“停了”。把 3 改成 4 就是四边形。',
    code: 'import turtle\nn = 0\nwhile True:\n    turtle.fd(60)\n    turtle.rt(90)\n    n = n + 1\n    if n == 3:\n        break\nprint("停了")\nturtle.done()'
  }
};
