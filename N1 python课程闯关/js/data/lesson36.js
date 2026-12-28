/* 第 36 课 · 满足一个就行（or） —— 奶油羊 */
window.LESSON_36 = {
  id: 'L36',
  no: '第 36 课',
  title: '满足一个就行',
  desc: 'or',
  animal: 'creamsheep',

  teach: {
    pages: [
      {
        t: '满足一个就行',
        p: [
          '「小于 0」或者「大于 100」—— 这两个条件<b>满足任意一个</b>，就说明这个数「不在范围里」。',
          '这时候不能用 and（那要求两个都成立，不可能）。要用 <code>or</code>。',
          '<code>n &lt; 0 or n &gt; 100</code>'
        ],
        demo: `<svg viewBox="0 0 320 110">
      <rect x="40" y="42" width="240" height="26" rx="6" fill="#f2f2f2" stroke="#d6d6d6" stroke-width="1.5"/>
      <rect x="40" y="42" width="70" height="26" rx="6" fill="#f5b3ae" stroke="#e8615a" stroke-width="2"/>
      <rect x="210" y="42" width="70" height="26" rx="6" fill="#f5b3ae" stroke="#e8615a" stroke-width="2"/>
      <text x="58" y="34" font-size="10" font-weight="700" fill="#8a8a8a">0</text>
      <text x="246" y="34" font-size="10" font-weight="700" fill="#8a8a8a">100</text>
      <text x="116" y="90" font-size="11" font-weight="800" fill="#78907c">中间这段算「在范围里」</text>
      <text x="46" y="90" font-size="10" font-weight="800" fill="#c03a34" opacity="0">·</text>
    </svg>`,
        note: '落在两头（红色）就算「不在范围里」，中间不算'
      },
      {
        t: '写法：条件1 or 条件2',
        p: [
          '<code>n &lt; 0 or n &gt; 100</code>',
          '读作「n 小于 0 <b>或者</b> n 大于 100」。',
          '同样地，<b>两边各写一个完整条件</b>，or 两边留空格。'
        ],
        tip: 'or 就是「或者」。'
      },
      {
        t: '规则：一个真就真',
        p: [
          '<b>只要有一个成立 → 整体成立</b>',
          '<b>两个都不成立 → 整体才不成立</b>',
          '所以 n = 150 成立（虽然 150&lt;0 是假，但 150&gt;100 是真）。',
          '<b>中一个就够了。</b>'
        ],
        tip: 'or 是最宽松的：有一个中就行。'
      },
      {
        t: 'and 和 or 对着记',
        p: [
          '<b>and</b>：两个都真才真　→「而且」，要求高',
          '<b>or</b>：一个真就真　　→「或者」，要求低',
          '最快记法：<b>and 找茬（一个坏就不行），or 找好（一个好就行）。</b>'
        ],
        tip: '判断题最爱考这两个的规则互换。'
      },
      {
        t: '范围判断：里用 and，外用 or',
        p: [
          '<b>在范围里</b>（0 到 100）：<code>x &gt; 0 and x &lt; 100</code>',
          '<b>不在范围里</b>：<code>x &lt; 0 or x &gt; 100</code>',
          '注意不等式方向也变了 —— 一个夹在中间，一个甩到两头。',
          '<b>这两句是死对头，一定要分清。</b>'
        ],
        tip: '记法：中间用 and 夹住，两头用 or 分开。'
      },
      {
        t: '常见错误',
        p: [
          '❌ <code>x &lt; 0 and x &gt; 100</code> —— 这不可能成立（没有数同时小于 0 又大于 100），永远为假。',
          '❌ <code>x &gt; 0 or x &lt; 100</code> —— 这永远为真（几乎所有数都符合其中一条）。',
          '看逻辑对不对，可以代几个数进去试：<b>0、50、150</b> 各试一遍。'
        ],
        tip: '代三个数验证，是检查条件对不对最快的办法。'
      }
    ]
  },

  walk: {
    lead: '这段程序十行：不在 0 到 100 之间就画红线警告，在范围内就画绿线。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 150\nif n < 0 or n > 100:\n    turtle.color("red")\n    turtle.fd(120)\n    print("不在范围里")\nelse:\n    turtle.color("green")\n    turtle.fd(n)\nturtle.done()',
        note: '核心是第 3 行的 <code>or</code> —— <b>两个条件满足一个就够</b>。'
      },
      {
        t: '第 2、3 行：两个条件用 or 连',
        code: 'n = 150\nif n < 0 or n > 100:',
        note: 'n 是 150。<code>150 &lt; 0</code> 不成立，<b>但</b> <code>150 &gt; 100</code> 成立 → or 只要一个成立就够 → 整体真，走 if。'
      },
      {
        t: '第 4~6 行：越界时的处理',
        code: '    turtle.color("red")\n    turtle.fd(120)\n    print("不在范围里")',
        note: '换红笔、固定走 120 步（不按 n 走，因为 n 越界了不能信）、并印一句警告。'
      },
      {
        t: '最后四行：在范围内的处理，收尾',
        code: 'else:\n    turtle.color("green")\n    turtle.fd(n)\nturtle.done()',
        note: '在范围内才敢用 n 当长度。<b>把 n 改成 50 试试</b>：两个条件都不成立，整体变假，走 else 画绿线。'
      }
    ]
  },

  tf: [
    { q: '<code>or</code> 是“或者”，满足一个就行。', a: true,
      why: 'or 就是“或”。' },
    { q: '<code>True or False</code> 的结果是 True。', a: true,
      why: '有一个真就是真。' },
    { q: '<code>False or False</code> 的结果是 True。', a: false,
      why: '两个都假，结果才假。' },
    { q: '<code>x &lt; 0 or x &gt; 100</code> 表示“不在 0 到 100 之间”。', a: true,
      why: '两头都算不在范围里。' },
    { q: '<code>or</code> 要两个都成立才算成立。', a: false,
      why: '那是 and 的规则。' },
    { q: '<code>and</code> 要全真，<code>or</code> 只要一个真。', a: true,
      why: '这是两个词最大的区别。' },
    { q: '<code>1 &gt; 0 or 1 &gt; 100</code> 的结果是 True。', a: true,
      why: '第一个条件成立就够了。' },
    { q: '<code>or</code> 两边都要各写一个完整的条件。', a: true,
      why: '和 and 一样。' },
    { q: '<code>False or True</code> 的结果是 False。', a: false,
      why: '有一个真，结果是 True。' },
    { q: '<code>or</code> 可以用逗号代替。', a: false,
      why: '必须写 or。' }
  ],

  mc: [
    { q: '“或者”用哪个词？',
      opts: ['<code>or</code>', '<code>and</code>'], a: 0,
      why: 'or 是或者。' },
    { q: '<code>True or False</code> 的结果是什么？',
      opts: ['True', 'False'], a: 0,
      why: '有一个真就够了。' },
    { q: '<code>False or False</code> 的结果是什么？',
      opts: ['True', 'False'], a: 1,
      why: '两个都假。' },
    { q: '<code>or</code> 要几个条件成立？',
      opts: ['一个就行', '两个都要'], a: 0,
      why: '一个就够。' },
    { q: '<code>x &lt; 0 or x &gt; 100</code> 表示什么？',
      opts: ['在 0 到 100 之间', '不在 0 到 100 之间'], a: 1,
      why: '两头都算不在范围里。' },
    { q: '<code>and</code> 和 <code>or</code> 的区别是什么？',
      opts: ['and 要全真，or 一个就行', '两个完全一样'], a: 0,
      why: '规则相反。' },
    { q: '<code>False or True</code> 的结果是什么？',
      opts: ['False', 'True'], a: 1,
      why: '有一个真。' },
    { q: '<code>or</code> 两边要写完整的条件吗？',
      opts: ['不要', '要'], a: 1,
      why: '两边都要完整。' },
    { q: '<code>1 &gt; 0 or 1 &gt; 100</code> 的结果是什么？',
      opts: ['False', 'True'], a: 1,
      why: '第一个成立。' },
    { q: '<code>or</code> 能用逗号代替吗？',
      opts: ['能', '不能'], a: 1,
      why: '必须写 or。' }
  ],

  fill: [
    { ask: '屏幕出现 True',
      code: 'print(True ____ False)',
      answers: ['or'], hint: '两个字母，或者' },
    { ask: '屏幕出现 False（两个都假）',
      code: 'print(False ____ False)',
      answers: ['or'], hint: '两个字母，或者' },
    { ask: '周六或周日都放假',
      code: 'day = "六"\nif day == "六" ____ day == "日":\n    print("放假")',
      answers: ['or'], hint: '两个字母，或者' },
    { ask: '屏幕出现 是红或蓝',
      code: 'color = "red"\nif color == "red" or color == "____":\n    print("是红或蓝")',
      answers: ['blue'], hint: '只要引号里的字' },
    { ask: '低于 10 或高于 35 都不适合出门',
      code: 'temp = 30\nif temp < 10 ____ temp > 35:\n    print("不适合出门")',
      answers: ['or'], hint: '两个字母，或者' },
    { ask: '小于 30 就画',
      code: 'import turtle\nn = 20\nif n < 30 or n > 200:\n    turtle.fd(____)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '不是 0 就说一句',
      code: 'a = 5\nif a < 0 or a > 0:\n    print("____")',
      answers: ['不是零'], hint: '三个汉字' },
    { ask: '小于 2 或大于 15 都不合适',
      code: 'w = 20\nif w < 2 ____ w > 15:\n    print("粗细不合适")',
      answers: ['or'], hint: '两个字母，或者' },
    { ask: '是 1 或 0 就说一句',
      code: 'n = 0\nif n == 1 or n == 0:\n    print("____")',
      answers: ['是 1 或 0'], hint: '五个字，注意空格' },
    { ask: '下雨或下雪都要带伞',
      code: 'weather = "雨"\nif weather == "雨" or weather == "雪":\n    print("____")',
      answers: ['带伞'], hint: '两个汉字' }
  ],

  program: {
    title: '不在 0 到 100 之间，就用红线警告',
    note: '看重点：n = 150。第一个条件 n < 0 不成立，但第二个 n > 100 成立，or 只要一个成立就够，所以走 if 画红线。把 n 改成 50 再执行，两个都不成立，才走 else。',
    code: 'import turtle\nn = 150\nif n < 0 or n > 100:\n    turtle.color("red")\n    turtle.fd(120)\n    print("不在范围里")\nelse:\n    turtle.color("green")\n    turtle.fd(n)\nturtle.done()'
  }
};
