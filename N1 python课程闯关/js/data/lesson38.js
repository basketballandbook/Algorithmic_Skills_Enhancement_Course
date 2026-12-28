/* 第 38 课 · 判断加画图（大串烧） —— 蜜桃猪 */
window.LESSON_38 = {
  id: 'L38',
  no: '第 38 课',
  title: '判断加画图',
  desc: '判断决定怎么画',
  animal: 'peachpig',

  teach: {
    pages: [
      {
        t: '七课判断，全用上',
        p: [
          '这一章学了：比较符号、<code>if</code>、<code>else</code>、<code>elif</code>、取余 <code>%</code>、<code>and</code>、<code>or</code>、<code>not</code>。',
          '这一课把它们串起来做一件事：<b>看数字是奇还是偶，决定画圆还是画线。</b>',
          '你会发现：<b>每一块都学过，拼起来就有点样子了。</b>'
        ],
        tip: '复杂程序不是新知识，是旧知识的组合。',
        demo: `<svg viewBox="0 0 320 104">
      <g font-size="9.5" font-weight="800" font-family="Consolas,monospace">
        <rect x="18" y="16" width="52" height="28" rx="6" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/><text x="28" y="34" fill="#3f8a2f">&gt; &lt;</text>
        <rect x="78" y="16" width="40" height="28" rx="6" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/><text x="90" y="34" fill="#3f8a2f">if</text>
        <rect x="126" y="16" width="56" height="28" rx="6" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/><text x="134" y="34" fill="#3f8a2f">else</text>
        <rect x="190" y="16" width="52" height="28" rx="6" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/><text x="198" y="34" fill="#3f8a2f">elif</text>
        <rect x="250" y="16" width="40" height="28" rx="6" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/><text x="262" y="34" fill="#3f8a2f">%</text>
        <rect x="18" y="52" width="52" height="28" rx="6" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2"/><text x="26" y="70" fill="#2f78a8">and</text>
        <rect x="78" y="52" width="40" height="28" rx="6" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2"/><text x="92" y="70" fill="#2f78a8">or</text>
        <rect x="126" y="52" width="56" height="28" rx="6" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2"/><text x="138" y="70" fill="#2f78a8">not</text>
      </g>
      <text x="18" y="98" font-size="10" font-weight="700" fill="#78907c">七课判断，这一课一起用上</text>
    </svg>`
      },
      {
        t: '核心：判断决定怎么画',
        p: [
          '注意一件事：<b>画图的指令完全没变</b> —— 还是 <code>color</code>、<code>circle</code>、<code>fd</code> 那几个。',
          '变的是<b>「画哪个、怎么画」由判断决定</b>。',
          '所以写这类程序的思路是：<b>先把「什么时候画什么」想清楚，再动手写。</b>'
        ],
        tip: '判断负责「选」，画图负责「画」。'
      },
      {
        t: '复杂程序 = 判断 + 画图，反复组合',
        p: [
          '看起来很长的一段程序，拆开都是同一个小套路：',
          '<b>判断一下 → 画一样 → 再判断一下 → 再画一样</b>',
          '所以别被长度吓到。找「判断」和「画图」的交界处，一段一段读。',
          '这也是为什么「程序详解」那一栏要一段一段讲 —— 长程序本来就是拼出来的。'
        ],
        tip: '读长程序的诀窍：先找缩进块，一块一块看。'
      },
      {
        t: '动手前的三问',
        p: [
          '写这类程序之前，先问自己三句：',
          '<b>① 要判断什么？</b>（奇偶？大小？在不在范围？）',
          '<b>② 成立时画什么？</b>',
          '<b>③ 不成立时画什么？</b>',
          '三句想清楚了，代码几乎是照着念出来的。'
        ],
        tip: '先想清楚再写，比写完再改快得多。'
      },
      {
        t: '把这个程序拆成三层',
        p: [
          '第 1 层：<b>拿到一个数字</b>　<code>n = int(input("数字："))</code>',
          '第 2 层：<b>判断奇偶</b>　<code>if n % 2 == 0:</code>',
          '第 3 层：<b>两条分支各画一样</b>　偶数画红圆 / 奇数画蓝线',
          '最后再加一句 <code>print</code> 把结论说出来。'
        ],
        tip: '三层拆开看，一下就懂了。'
      },
      {
        t: '自己动手改一改',
        p: [
          '看懂之后，试着改：',
          '<b>把红圆改成红方块</b>（用 fd + rt(90) 四次）',
          '<b>把「偶数画圆」改成「大于 50 画圆」</b>',
          '<b>加一个 elif</b>，让 0 单独画一样东西',
          '改得越多，理解越深 —— 这比光看有效得多。'
        ],
        tip: '能改得动，才算真懂了。'
      }
    ]
  },

  walk: {
    lead: '这段程序九行：问一个数字，偶数画红圆、奇数画蓝线，最后把结论印出来。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = int(input("数字："))\nif n % 2 == 0:\n    turtle.color("red")\n    turtle.circle(60)\nelse:\n    turtle.color("blue")\n    turtle.fd(n)\nprint(n, "是偶数吗", n % 2 == 0)\nturtle.done()',
        note: '四块内容：<b>输入 → 判断 → 两条分支 → 统一的结论</b>。'
      },
      {
        t: '第 2 行：问一个数字',
        code: 'n = int(input("数字："))',
        note: '要拿它算奇偶，所以<b>必须套 int</b>。网页里预填 6，你也可以改成 7 试试。'
      },
      {
        t: '第 3~8 行：判断奇偶，两条分支各画一样',
        code: 'if n % 2 == 0:\n    turtle.color("red")\n    turtle.circle(60)',
        note: '偶数：换红笔、画半径 60 的圆。不成立时走 else：换蓝笔、画一条长 n 的线。<b>两条只走一条。</b>',
        tip: '注意两条分支画的东西完全不同 —— 一个是圆，一个是线。'
      },
      {
        t: '最后两行：统一的结论，收尾',
        code: 'print(n, "是偶数吗", n % 2 == 0)\nturtle.done()',
        note: '这句<b>没缩进</b>，所以不管走哪条分支都会执行。它把判断结果直接印出来（True 或 False），让你能自己核对。<b>这是个好习惯：让程序说出它的判断依据。</b>'
      }
    ]
  },

  tf: [
    { q: '判断决定怎么画，画图的指令还是原来那些。', a: true,
      why: 'fd、circle、color 没有变。' },
    { q: '复杂一点的程序，就是“判断 + 画图”反复组合。', a: true,
      why: '拆开看每一块都很简单。' },
    { q: '一个程序里判断和画图不能混着写。', a: false,
      why: '判断里画图，是最常见的写法。' },
    { q: '<code>if</code> 里能画圆，<code>else</code> 里能画线。', a: true,
      why: '每个分支爱画什么都行。' },
    { q: '判断里的画图指令和平常一样，只是执行时机不同。', a: true,
      why: '条件成立才执行。' },
    { q: '一个 if 里只能写一条画图指令。', a: false,
      why: '想写几条写几条。' },
    { q: '用 elif 分三档，可以每档画不同的东西。', a: true,
      why: '这正是 if-elif-else 的用处。' },
    { q: '<code>not</code>、<code>and</code>、<code>or</code> 和取余不能写在同一条件里。', a: false,
      why: '可以混着用，比如 n > 100 and n % 2 == 0。' },
    { q: '判断只能用在打印上，不能用在画图上。', a: false,
      why: '画图一样能用。' },
    { q: '把几个判断串起来，就能画出“按条件变化”的图。', a: true,
      why: '这是这一章的总结。' }
  ],

  mc: [
    { q: '判断在画图程序里起什么作用？',
      opts: ['决定怎么画', '替代画图'], a: 0,
      why: '判断负责选。' },
    { q: '一个 if 里能写几条画图指令？',
      opts: ['只能一条', '想几条都行'], a: 1,
      why: '想写几条写几条。' },
    { q: 'if 和 else 里能画不一样的东西吗？',
      opts: ['能', '不能'], a: 0,
      why: '能，按条件画不同的图。' },
    { q: '复杂程序是怎么来的？',
      opts: ['判断和画图反复组合', '一次写完整'], a: 0,
      why: '拆成小块，一块块搭起来。' },
    { q: '条件里能同时用 <code>and</code> 和取余吗？',
      opts: ['不能', '能'], a: 1,
      why: '能，比如 n > 100 and n % 2 == 0。' },
    { q: 'elif 分三档，每档画的东西可以不同吗？',
      opts: ['不能', '可以'], a: 1,
      why: '可以。' },
    { q: '判断只能用在打印上吗？',
      opts: ['是', '不是'], a: 1,
      why: '画图、算数都能用。' },
    { q: '画图指令在 if 里和在 if 外，最大区别是什么？',
      opts: ['执行时机不同', '写法不一样'], a: 0,
      why: 'if 里的要看条件。' },
    { q: '<code>n % 2 == 0</code> 判断的是什么？',
      opts: ['偶数', '大于 0'], a: 0,
      why: '余 0 就是偶数。' },
    { q: '想让程序“按条件画不同的图”，需要哪两样？',
      opts: ['判断 + 画图', '只要画图'], a: 0,
      why: '判断负责选，画图负责画。' }
  ],

  fill: [
    { ask: '超过 100 画圆，否则画线',
      code: 'import turtle\nn = 150\nif n ____ 100:\n    turtle.circle(50)\nelse:\n    turtle.fd(n)\nturtle.done()',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: '偶数红，奇数蓝',
      code: 'import turtle\nn = 7\nif n % 2 == 0:\n    turtle.color("red")\nelse:\n    turtle.color("____")\nturtle.fd(80)\nturtle.done()',
      answers: ['blue'], hint: '只要引号里的字' },
    { ask: '85 分出现“及格”',
      code: 'score = 85\nif score >= 90:\n    print("优秀")\nelif score >= 60:\n    print("____")\nelse:\n    print("不及格")',
      answers: ['及格'], hint: '两个汉字' },
    { ask: 'a 和 b 都够条件才画',
      code: 'import turtle\na = 50\nb = 150\nif a > 0 and b > 100:\n    turtle.fd(____)\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '太短太长都画圆',
      code: 'import turtle\nn = 30\nif n < 50 or n > 200:\n    turtle.circle(____)\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '等级 3 用 10 号',
      code: 'import turtle\nlevel = int(input("等级 1-3："))\nif level == 1:\n    turtle.width(1)\nelif level == 2:\n    turtle.width(5)\nelse:\n    turtle.width(____)\nturtle.fd(80)\nturtle.done()',
      answers: ['10'], hint: '题目里写的 10' },
    { ask: '不满足条件就用蓝色',
      code: 'import turtle\nn = int(input("长度："))\nif n > 100 and n % 2 == 0:\n    turtle.color("red")\nelse:\n    turtle.color("____")\nturtle.fd(n)\nturtle.done()',
      answers: ['blue'], hint: '只要引号里的字' },
    { ask: '半径 10 说“小圆”',
      code: 'import turtle\nr = int(input("半径："))\nif r > 50:\n    print("大圆")\nelif r > 20:\n    print("中圆")\nelse:\n    print(____)\nturtle.circle(r)\nturtle.done()',
      answers: ['"小圆"'], hint: '连引号一起写' },
    { ask: '不超过 100 才画出来',
      code: 'import turtle\nn = int(input("长度："))\nif not n > 100:\n    print("短")\n    turtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '不是红蓝就说“不能用”',
      code: 'color = input("颜色：")\nif color == "red" or color == "blue":\n    print("能用")\nelse:\n    print(____)',
      answers: ['"不能用"'], hint: '连引号一起写' }
  ],

  program: {
    title: '偶数画红圆，奇数画蓝线',
    note: '看重点：这一课把比较、取余、if-else、print 全用上了，但每一块你都学过。输入 6 画红圆，输入 7 画蓝线 —— 试试看。',
    inputs: ['6'],
    code: 'import turtle\nn = int(input("数字："))\nif n % 2 == 0:\n    turtle.color("red")\n    turtle.circle(60)\nelse:\n    turtle.color("blue")\n    turtle.fd(n)\nprint(n, "是偶数吗", n % 2 == 0)\nturtle.done()'
  }
};
