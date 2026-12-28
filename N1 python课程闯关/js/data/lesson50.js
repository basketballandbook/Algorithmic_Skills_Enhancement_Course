/* 第 50 课 · 跳过这一次（continue） —— 沙沙熊 */
window.LESSON_50 = {
  id: 'L50',
  no: '第 50 课',
  title: '跳过这一次',
  desc: 'continue / 与 break 的区别',
  animal: 'sandbear',

  teach: {
    pages: [
      {
        t: 'break 是走人，那「这一圈不干」呢',
        p: [
          '<code>break</code> 是「<b>我走了</b>」—— 整个循环都结束。',
          '可有时候我们想「<b>这一圈跳过，下一圈接着来</b>」：比如循环 6 次，但第 3 次什么也不画。',
          '这时候用 <code>continue</code>。'
        ],
        demo: `<svg viewBox="0 0 320 116">
      <rect x="16" y="10" width="288" height="96" rx="8" fill="#24302a"/>
      <text x="26" y="32" font-size="11" font-family="Consolas,monospace" fill="#8fd6ff">for i in range(6):</text>
      <text x="38" y="52" font-size="11" font-family="Consolas,monospace" fill="#ffb3ae">····if i == 3: continue</text>
      <text x="38" y="72" font-size="11" font-family="Consolas,monospace" fill="#ffe066">····画一条边</text>
      <text x="26" y="96" font-size="10.5" font-weight="700" fill="#7fa07f">第 3 圈跳过画画，接着走第 4 圈</text>
    </svg>`,
        note: 'continue 只跳过这一圈，循环还继续'
      },
      {
        t: 'continue：跳过这一圈',
        p: [
          '执行到 <code>continue</code>，程序<b>立刻跳到下一圈</b>。',
          '<b>这一圈剩下的内容全部不做</b>，但循环本身没结束。',
          '所以 <code>range(6)</code> 里如果有一圈被 continue，结果就是<b>做了 5 次</b>。'
        ],
        tip: 'continue = 「这一轮不玩了，下一轮照常」。'
      },
      {
        t: 'break 和 continue 对照',
        p: [
          '<b><code>break</code></b>：<b>整个循环结束</b>，后面的圈数全都不做了。',
          '<b><code>continue</code></b>：<b>只跳过这一圈</b>，后面的圈照常做。',
          '循环 6 次、在第 3 圈触发：',
          'break → 只做了 <b>2</b> 次　　continue → 做了 <b>5</b> 次'
        ],
        tip: '两个词只差一个字母，效果天差地别。'
      },
      {
        t: '陷阱：while 里用 continue 要小心',
        p: [
          '如果 while 循环里把 <code>i = i + 1</code> 写在 <b>continue 后面</b>，那就永远执行不到了。',
          '结果：<b>i 永远不变，条件永远成立 → 死循环</b>。',
          '所以 while 里用 continue，<b>必须把「让条件变」的那一行写在它前面</b>。',
          '（for 循环没这个问题，因为 i 是自动变的。）'
        ],
        tip: 'for 里用 continue 安全，while 里要格外小心。'
      },
      {
        t: 'continue 后面的代码不执行',
        p: [
          '看清缩进：continue 之后、同一层缩进的代码，<b>这一圈都不做</b>。',
          '但如果 continue 在 <code>if</code> 里面，<b>只有 if 成立时</b>才跳。',
          '所以「有时跳、有时不跳」才是它真正的用法 —— 无条件 continue 等于循环白转。'
        ],
        tip: 'continue 通常都包在 if 里，这样才是「有条件的跳过」。'
      },
      {
        t: '实际用途',
        p: [
          '<b>跳过某些特殊值</b>：<code>if i == 0: continue</code>（0 不处理）',
          '<b>跳过不合条件的</b>：<code>if x &lt; 0: continue</code>',
          '<b>画一排时跳过中间那个</b>：这一课就是这样。',
          '它比「用 if 把剩下全部包起来」更清楚，少一层缩进。'
        ],
        tip: '用 continue 能少写一层缩进，代码更好读。'
      }
    ]
  },

  walk: {
    lead: '这段程序六行：循环 6 次，但第 3 圈被 continue 跳过，所以只画了 5 段。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nfor i in range(6):\n    if i == 3:\n        continue\n    turtle.fd(50)\n    turtle.rt(60)\nturtle.done()',
        note: '<b>continue 出现在画图之前</b>，所以 i 等于 3 那一圈，画图的两行都不会执行。'
      },
      {
        t: '第 2 行：循环六次',
        code: 'for i in range(6):',
        note: 'i 依次是 0、1、2、3、4、5 —— <b>六圈</b>。其中第 3 圈会被跳过。'
      },
      {
        t: '第 3、4 行：判断要不要跳过',
        code: '    if i == 3:\n        continue',
        note: '<b>当 i 等于 3 时</b>，执行 continue → 直接跳到下一圈（i = 4），<b>下面两行画图的代码就不做了</b>。',
        tip: '把 continue 换成 break 试试：第 3、4、5 圈全都不会画，只剩 3 段。'
      },
      {
        t: '第 5、6 行：画一条边',
        code: '    turtle.fd(50)\n    turtle.rt(60)',
        note: '没被跳过的圈才会执行这两行：走 50、转 60 度。<b>五次转 60 度 = 300 度，差 60 度没合上</b> —— 因为本来要六次才够 360。'
      }
    ]
  },

  tf: [
    { q: '<code>continue</code> 跳过这一圈，下一圈继续。', a: true,
      why: '循环本身不停。' },
    { q: '<code>break</code> 和 <code>continue</code> 只差一个字，意思完全不同。', a: true,
      why: '一个是走人，一个是跳一格。' },
    { q: '<code>break</code> 是走人，<code>continue</code> 是跳一格。', a: true,
      why: '这是最好记的说法。' },
    { q: 'continue 会把整个循环结束掉。', a: false,
      why: '那是 break。' },
    { q: '<code>for</code> 循环里不能用 continue。', a: false,
      why: 'for 里也能用。' },
    { q: 'while 里用 continue 时，要让条件变的那一行写在它前面，不然会死循环。', a: true,
      why: '条件不变就永远出不去。' },
    { q: '<code>continue</code> 后面的代码，这一轮还会执行。', a: false,
      why: '这一轮剩下的全跳过。' },
    { q: '<code>if i == 2: continue</code> 会把 i 是 2 那一圈跳过。', a: true,
      why: '条件成立就跳。' },
    { q: 'continue 能用来跳过偶数，只打印奇数。', a: true,
      why: 'if i % 2 == 0: continue。' },
    { q: 'continue 和 break 可以互相替代。', a: false,
      why: '作用完全不一样。' }
  ],

  mc: [
    { q: '<code>continue</code> 的作用是什么？',
      opts: ['跳过这一圈', '结束整个循环'], a: 0,
      why: '只跳一圈。' },
    { q: '<code>break</code> 和 <code>continue</code> 的区别是什么？',
      opts: ['break 走人，continue 跳一格', '完全一样'], a: 0,
      why: '差别很大。' },
    { q: 'continue 后面的代码，这一轮还执行吗？',
      opts: ['执行', '不执行'], a: 1,
      why: '这一轮剩下的跳过。' },
    { q: '<code>if i == 2: continue</code> 会跳过哪一圈？',
      opts: ['i 是 2 那一圈', '所有圈'], a: 0,
      why: '只跳条件成立的那圈。' },
    { q: 'for 循环能用 continue 吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: 'while 里用 continue 要注意什么？',
      opts: ['让条件变的那行写在它前面', '什么都不用管'], a: 0,
      why: '不然死循环。' },
    { q: 'continue 能用来只打印奇数吗？',
      opts: ['不能', '能'], a: 1,
      why: '跳过偶数就行。' },
    { q: 'continue 和 break 能互相替代吗？',
      opts: ['能', '不能'], a: 1,
      why: '作用完全不同。' },
    { q: '<code>continue</code> 会结束整个循环吗？',
      opts: ['会', '不会'], a: 1,
      why: '不会，循环继续。' },
    { q: '想跳过偶数，写哪句？',
      opts: ['<code>if i % 2 == 0: continue</code>', '<code>if i % 2 == 0: break</code>'], a: 0,
      why: 'continue 才是跳过。' }
  ],

  fill: [
    { ask: '屏幕出现 0 1 3 4',
      code: 'for i in range(5):\n    if i == 2:\n        ____\n    print(i)',
      answers: ['continue'], hint: '八个字母，跳过这一圈' },
    { ask: '跳过 2',
      code: 'for i in range(5):\n    if i ____ 2:\n        continue\n    print(i)',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '屏幕出现 1 3 4 5',
      code: 'n = 0\nwhile n < 5:\n    n = n + 1\n    if n == 2:\n        continue\n    print(____)',
      answers: ['n'], hint: '显示哪个盒子' },
    { ask: '跳过第二次',
      code: 'n = 0\nwhile n < 4:\n    n = n + 1\n    if n == 2:\n        ____\n    print(n)',
      answers: ['continue'], hint: '八个字母' },
    { ask: '屏幕出现 1 3 5',
      code: 'for i in range(1, 6):\n    if i % 2 == 0:\n        continue\n    print(____)',
      answers: ['i'], hint: '循环变量叫什么' },
    { ask: '方块少一条边',
      code: 'import turtle\nfor i in range(4):\n    if i == 2:\n        ____\n    turtle.fd(50)\n    turtle.rt(90)\nturtle.done()',
      answers: ['continue'], hint: '八个字母' },
    { ask: '只画三个点',
      code: 'import turtle\nn = 0\nwhile n < 4:\n    n = n + 1\n    if n == 3:\n        continue\n    turtle.dot(____)\n    turtle.pu()\n    turtle.fd(40)\n    turtle.pd()\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '少画一个圆',
      code: 'import turtle\nn = 0\nwhile n < 5:\n    n = n + 1\n    if n == 2:\n        ____\n    turtle.circle(20)\n    turtle.pu()\n    turtle.fd(50)\n    turtle.pd()\nturtle.done()',
      answers: ['continue'], hint: '八个字母' },
    { ask: '屏幕出现 2 3 4 5',
      code: 'for i in range(6):\n    if i < 2:\n        continue\n    print(____)',
      answers: ['i'], hint: '循环变量叫什么' },
    { ask: '屏幕出现 2 4 6',
      code: 'for i in range(1, 8):\n    if i % 2 == 1:\n        ____\n    print(i)',
      answers: ['continue'], hint: '八个字母' }
  ],

  program: {
    title: '循环 6 次，跳过第 3 圈',
    note: '看重点：range(6) 本来画 6 段，但 i 等于 3 那一圈被 continue 跳过了，所以只画了 5 段。和上一课的 break 一比就清楚了 —— 换成 break，后面的第 4、5 圈也不会画。',
    code: 'import turtle\nfor i in range(6):\n    if i == 3:\n        continue\n    turtle.fd(50)\n    turtle.rt(60)\nturtle.done()'
  }
};
