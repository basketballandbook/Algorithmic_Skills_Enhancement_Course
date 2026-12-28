/* 第 37 课 · 唱反调（not） —— 小钢狼 */
window.LESSON_37 = {
  id: 'L37',
  no: '第 37 课',
  title: '唱反调',
  desc: 'not / 真假颠倒',
  animal: 'steelwolf',

  teach: {
    pages: [
      {
        t: '想说的正好相反',
        p: [
          '「超过 100 就画」很好写：<code>if n &gt; 100:</code>',
          '可如果想说「<b>没超过 100</b> 才画」呢？',
          '你可以写 <code>if n &lt;= 100:</code>，也可以用一个更直接的词：<code>not</code>。'
        ],
        demo: `<svg viewBox="0 0 320 106">
      <rect x="16" y="14" width="288" height="78" rx="8" fill="#24302a"/>
      <text x="28" y="40" font-size="12" font-family="Consolas,monospace" fill="#9ad863">not True   →  False</text>
      <text x="28" y="66" font-size="12" font-family="Consolas,monospace" fill="#9ad863">not False  →  True</text>
      <text x="28" y="88" font-size="10.5" font-weight="700" fill="#7fa07f">真假颠倒过来</text>
    </svg>`,
        note: 'not 把真变假、假变真'
      },
      {
        t: 'not 就是「不」',
        p: [
          '<code>not</code> 加在一个条件前面，<b>把结果反过来</b>：',
          '<code>not True</code> → <code>False</code>　　<code>not False</code> → <code>True</code>',
          '所以 <code>not n &gt; 100</code> 就是「n <b>不</b>大于 100」，也就是 <code>n &lt;= 100</code>。'
        ],
        tip: 'not 是英文单词，直接写，不加引号。'
      },
      {
        t: 'not 的两种等价写法',
        p: [
          '<code>not n &gt; 100</code> 和 <code>n &lt;= 100</code> <b>完全等价</b>，写哪个都行。',
          '<code>not x == y</code> 和 <code>x != y</code> 也等价。',
          '一般建议：<b>能用符号写清楚的就别用 not</b>，因为 not 容易看漏。'
        ],
        tip: 'not 是工具，不是必须 —— 读起来更清楚优先。'
      },
      {
        t: '坑：优先级，加括号最保险',
        p: [
          '<code>not a == b</code> 里，<code>not</code> 会怎么作用？容易让人犹豫。',
          '拿不准就<b>加括号</b>：<code>not (a == b)</code>，意思清清楚楚。',
          '同样地，<code>not a and b</code> 最好是 <code>not (a and b)</code> 或者 <code>(not a) and b</code> —— <b>把你想的写出来，别让电脑猜。</b>'
        ],
        tip: '括号永远不亏：它让意思变明确，还能防止逻辑错。'
      },
      {
        t: 'not 和 != 别混',
        p: [
          '<code>!=</code> 是「两个东西不相等」，是<b>比较符号</b>。',
          '<code>not</code> 是「把一个真假反过来」，是<b>逻辑词</b>。',
          '<code>x != y</code> 和 <code>not (x == y)</code> 效果一样，但前者更常用。',
          '<b>符号用来比较，not 用来翻转。</b>'
        ],
        tip: 'not 放在条件前面，!= 放在两个东西中间。'
      },
      {
        t: '什么时候用 not',
        p: [
          '① 原来的条件写起来很别扭，反过来更顺（「不等于」vs「等于」）。',
          '② 判断「还没结束」：<code>not over</code>。',
          '③ 判断「没中奖」：<code>not win</code>。',
          '后面第 48 课「密码锁」判断「还没开锁」，就会用到 <code>not</code> 的思路。'
        ],
        tip: '凡是想说「还没 / 不是 / 未」的地方，都可以想到 not。'
      }
    ]
  },

  walk: {
    lead: '这段程序十行：n 没超过 100 才画绿线，超过了就画红线。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 80\nif not n > 100:\n    turtle.color("green")\n    turtle.fd(n)\n    print("没超一百，可以画")\nelse:\n    turtle.color("red")\n    turtle.fd(50)\nturtle.done()',
        note: '关键在第 3 行：<code>not n &gt; 100</code> —— 把「超过 100」翻成「没超过」。'
      },
      {
        t: '第 2、3 行：算一遍真假',
        code: 'n = 80\nif not n > 100:',
        note: 'n 是 80。<code>80 &gt; 100</code> 是 <b>False</b>；<code>not False</code> 变成 <b>True</b> → 走 if。<b>两步：先比，再翻。</b>'
      },
      {
        t: '第 4~6 行：成立时做的事',
        code: '    turtle.color("green")\n    turtle.fd(n)\n    print("没超一百，可以画")',
        note: '换绿笔、走 80 步、印一句说明。三行都缩进，都归 if 管。'
      },
      {
        t: '最后四行：超过 100 时的处理，收尾',
        code: 'else:\n    turtle.color("red")\n    turtle.fd(50)\nturtle.done()',
        note: '<b>把 n 改成 150 试试</b>：<code>150 &gt; 100</code> 是 True，<code>not True</code> 变成 False → 走 else 画红线。'
      }
    ]
  },

  tf: [
    { q: '<code>not</code> 是“唱反调”，把真假颠倒过来。', a: true,
      why: 'not 就是“非”。' },
    { q: '<code>not True</code> 的结果是 False。', a: true,
      why: '真变假。' },
    { q: '<code>not False</code> 的结果是 True。', a: true,
      why: '假变真。' },
    { q: '<code>not</code> 后面可以不写条件。', a: false,
      why: '必须跟一个条件或值。' },
    { q: '<code>not n &gt; 100</code> 和 <code>n &lt;= 100</code> 意思一样。', a: true,
      why: '“不大于”就是“小于等于”。' },
    { q: '拿不准优先级的时候，加括号最保险。', a: true,
      why: '括号里的一定先算。' },
    { q: '<code>not not True</code> 的结果是 False。', a: false,
      why: '翻两次就翻回来了，是 True。' },
    { q: '<code>not</code> 只能用在 True / False 上，不能用在比较上。', a: false,
      why: '比较的结果也是 True/False，当然能用。' },
    { q: '<code>not a == b</code> 和 <code>a == b</code> 意思一样。', a: false,
      why: 'not 把结果反过来了，意思正好相反。' },
    { q: '<code>not</code> 能让成立的变不成立，不成立的变成立。', a: true,
      why: '这就是“颠倒”。' }
  ],

  mc: [
    { q: '<code>not True</code> 的结果是什么？',
      opts: ['False', 'True'], a: 0,
      why: '真变假。' },
    { q: '<code>not False</code> 的结果是什么？',
      opts: ['False', 'True'], a: 1,
      why: '假变真。' },
    { q: '<code>not</code> 的作用是什么？',
      opts: ['连接两个条件', '真假颠倒'], a: 1,
      why: 'not 是取反。' },
    { q: '<code>not n &gt; 100</code> 和哪个意思一样？',
      opts: ['<code>n &lt;= 100</code>', '<code>n &gt; 100</code>'], a: 0,
      why: '不大于就是小于等于。' },
    { q: '拿不准优先级的时候怎么办？',
      opts: ['加括号', '不用管'], a: 0,
      why: '括号最保险。' },
    { q: '<code>not</code> 后面要写条件吗？',
      opts: ['不要', '要'], a: 1,
      why: '要跟一个条件。' },
    { q: '<code>not not True</code> 的结果是什么？',
      opts: ['True', 'False'], a: 0,
      why: '翻两次回来了。' },
    { q: '<code>not</code> 只能用在 True / False 上吗？',
      opts: ['是', '不是，比较也能用'], a: 1,
      why: '比较结果也是 True/False。' },
    { q: '<code>not a == b</code> 和 <code>a != b</code> 意思相近吗？',
      opts: ['相近', '相反'], a: 0,
      why: '都表示不相等。' },
    { q: '<code>not</code> 能让成立变不成立吗？',
      opts: ['不能', '能'], a: 1,
      why: '能，这正是它的作用。' }
  ],

  fill: [
    { ask: '屏幕出现 False',
      code: 'print(____ True)',
      answers: ['not'], hint: '三个字母，唱反调' },
    { ask: '屏幕出现 True',
      code: 'print(not ____)',
      answers: ['False'], hint: 'F 开头，五个字母' },
    { ask: '第一行 False，第二行 True',
      code: 'print(not True)\nprint(____ False)',
      answers: ['not'], hint: '三个字母' },
    { ask: '屏幕出现 True（n 是 10）',
      code: 'n = 10\nprint(not n > ____)',
      answers: ['20'], hint: 'n 不大于多少，结果才是 True' },
    { ask: '屏幕出现 True（a 是 False）',
      code: 'a = False\nprint(____ a)',
      answers: ['not'], hint: '三个字母' },
    { ask: '50 没超过 100',
      code: 'n = 50\nif not n > 100:\n    print("____")',
      answers: ['没过一百'], hint: '四个汉字' },
    { ask: '说“不一样”或“一样”（a 和 b 不相等，要走到“不一样”）',
      code: 'a = 5\nb = 3\nif ____ (a == b):\n    print("不一样")\nelse:\n    print("一样")',
      answers: ['not'], hint: '三个字母' },
    { ask: '不超过 100 才画',
      code: 'import turtle\nn = 80\nif not n > 100:\n    turtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '没下雨就出门玩',
      code: 'rain = False\nif not rain:\n    print("____")',
      answers: ['出门玩'], hint: '三个汉字' },
    { ask: '不是偶数就是奇数（n 是 15）',
      code: 'n = 15\nif not n % 2 == 0:\n    print("____")',
      answers: ['奇数'], hint: '两个汉字' }
  ],

  program: {
    title: '“没超过 100”就画绿线',
    note: '看重点：n = 80。n > 100 不成立（False），not 一翻就变成 True，所以走进 if 画绿线。把 n 改成 150，n > 100 成立，not 一翻变成 False，就改走 else 画红线。',
    code: 'import turtle\nn = 80\nif not n > 100:\n    turtle.color("green")\n    turtle.fd(n)\n    print("没超一百，可以画")\nelse:\n    turtle.color("red")\n    turtle.fd(50)\nturtle.done()'
  }
};
