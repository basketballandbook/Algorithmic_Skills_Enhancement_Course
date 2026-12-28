/* 第 30 课 · 比一比谁大 —— 小水獭 */
window.LESSON_30 = {
  id: 'L30',
  no: '第 30 课',
  title: '比一比谁大',
  desc: '> < >= <= == !=',
  animal: 'otter',

  teach: {
    pages: [
      {
        t: '想「判断」，先得会比较',
        p: [
          '程序要能做决定，第一步是<b>会比较</b>：谁大谁小、一样不一样。',
          '比大小的符号和数学里差不多，但有两个要特别注意。',
          '比出来的结果，只有两种可能：<b>成立</b>或者<b>不成立</b>。'
        ],
        demo: `<svg viewBox="0 0 320 118">
      <rect x="16" y="12" width="288" height="94" rx="8" fill="#24302a"/>
      <text x="28" y="36" font-size="11.5" font-family="Consolas,monospace" fill="#9ad863">120 &gt; 80   →  True</text>
      <text x="28" y="58" font-size="11.5" font-family="Consolas,monospace" fill="#ffb3ae">120 &lt; 80   →  False</text>
      <text x="28" y="80" font-size="11.5" font-family="Consolas,monospace" fill="#9ad863">120 == 120 →  True</text>
      <text x="28" y="100" font-size="11.5" font-family="Consolas,monospace" fill="#ffe066">120 != 80  →  True</text>
    </svg>`,
        note: '比出来的结果只有 True 和 False 两种'
      },
      {
        t: '六个符号，各管一件事',
        p: [
          '<code>&gt;</code> 大于　　<code>&lt;</code> 小于',
          '<code>&gt;=</code> 大于等于　　<code>&lt;=</code> 小于等于',
          '<code>==</code> 等于　　<code>!=</code> 不等于',
          '<b>大于等于写成 &gt;=</b>，两个符号紧挨着，中间不能有空格。'
        ],
        tip: '「大于等于」包括相等的情况：120 >= 120 是成立的（True）。'
      },
      {
        t: '结果只有 True 和 False',
        p: [
          '比较不会算出数字，它只回答一个问题：<b>成不成立？</b>',
          '成立 → <code>True</code>（真）　　不成立 → <code>False</code>（假）',
          '这两个词是固定的英文单词，<b>首字母大写</b>，不用加引号。'
        ],
        tip: 'True 和 False 是「是/否」的答案，不是文字，是特殊的值。'
      },
      {
        t: '最大的坑：一个等号 vs 两个等号',
        p: [
          '<b><code>=</code></b>（一个）→ <b>装进</b>：<code>n = 120</code>',
          '<b><code>==</code></b>（两个）→ <b>比一比</b>：<code>n == 120</code>',
          '写错的话结果完全不同：一个是在赋值，一个是在提问。',
          '<b>判断题最爱考这个，一定要分清。</b>'
        ],
        tip: '看到两个等号，脑子里就要响起「是不是相等？」'
      },
      {
        t: '!= 是不等于',
        p: [
          '<code>!=</code> 读作「不等于」：两边不一样时为 True。',
          '<code>120 != 80</code> → True（它们确实不相等）',
          '<code>120 != 120</code> → False',
          '这个符号后面猜数字游戏会天天用：「只要还没猜对，就一直猜」。'
        ],
        tip: '!= 里的 ! 可以理解为「不」，= 是「等」，合起来「不等」。'
      },
      {
        t: '比较不会改变任何东西',
        p: [
          '写 <code>a > b</code>，a 和 b 的值<b>不会变</b>，位置也不会变。',
          '它只是「问一句」然后「得到答案」。',
          '所以可以放心地把比较放进 <code>print</code> 里去看结果，也可以在 <code>if</code> 里用它做决定。'
        ],
        tip: '比较是「问」，不是「做」—— 下一课的 if 才是「做」。'
      }
    ]
  },

  walk: {
    lead: '这段程序九行：先比了四次大小，然后照两个数画一个直角。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\na = 120\nb = 80\nprint("a 比 b 大吗", a > b)\nprint("a 比 b 小吗", a < b)\nprint("a 等于 b 吗", a == b)\nprint("a 不等于 b 吗", a != b)\nturtle.fd(a)\nturtle.rt(90)\nturtle.fd(b)\nturtle.done()',
        note: '前六行全是「问」，最后四行才是「画」。<b>比较和画图是两件独立的事。</b>'
      },
      {
        t: '第 2、3 行：两个数',
        code: 'a = 120\nb = 80',
        note: '两个盒子装两个数，后面既用来比较，也用来当边长。'
      },
      {
        t: '第 4~7 行：四种比较',
        code: 'print("a 比 b 大吗", a > b)\nprint("a 比 b 小吗", a < b)\nprint("a 等于 b 吗", a == b)\nprint("a 不等于 b 吗", a != b)',
        note: '屏幕上依次显示 <b>True / False / False / True</b>。注意第三句用的是<b>两个等号</b> —— 一个等号就变成重新赋值了。',
        tip: '把 a 改成 80 试试：四个答案会全变。'
      },
      {
        t: '最后四行：照两个数画直角，收尾',
        code: 'turtle.fd(a)\nturtle.rt(90)\nturtle.fd(b)\nturtle.done()',
        note: '比较只是「问」，画图还是要靠 fd。<b>a 和 b 从头到尾没被改动过</b> —— 这就是上一页说的「比较不改变任何东西」。'
      }
    ]
  },

  tf: [
    { q: '<code>&gt;</code> 是“大于”，<code>&lt;</code> 是“小于”。', a: true,
      why: '开口那边是大的。' },
    { q: '<code>==</code> 是“比一比是否相等”。', a: true,
      why: '两个等号是比较。' },
    { q: '<code>=</code> 和 <code>==</code> 是一回事。', a: false,
      why: '一个等号是装进，两个等号才是比一比。' },
    { q: '比较的结果只有 True 和 False 两种。', a: true,
      why: '成立就是 True，不成立就是 False。' },
    { q: '<code>10 &gt; 3</code> 的结果是 True。', a: true,
      why: '10 确实比 3 大。' },
    { q: '<code>10 &lt; 3</code> 的结果是 True。', a: false,
      why: '10 不比 3 小，结果是 False。' },
    { q: '<code>&gt;=</code> 读作“大于”。', a: false,
      why: '读作“大于等于”，等于也算。' },
    { q: '<code>!=</code> 是“不等于”。', a: true,
      why: '感叹号表示“不”。' },
    { q: '<code>10 &gt;= 10</code> 的结果是 True。', a: true,
      why: '大于等于，相等也成立。' },
    { q: '比较的结果是一个数字，比如 1 或 0。', a: false,
      why: '是 True 或 False，不是数字。' }
  ],

  mc: [
    { q: '判断两个东西是否相等，用哪个符号？',
      opts: ['<code>==</code>', '<code>=</code>'], a: 0,
      why: '两个等号才是比较。' },
    { q: '“大于等于”写成什么？',
      opts: ['<code>=&gt;</code>', '<code>&gt;=</code>'], a: 1,
      why: '先大于号再等号。' },
    { q: '“不等于”写成什么？',
      opts: ['<code>&lt;&gt;</code>', '<code>!=</code>'], a: 1,
      why: '用感叹号。' },
    { q: '<code>10 &gt; 3</code> 的结果是什么？',
      opts: ['True', 'False'], a: 0,
      why: '10 比 3 大，成立。' },
    { q: '<code>10 &lt; 3</code> 的结果是什么？',
      opts: ['True', 'False'], a: 1,
      why: '不成立。' },
    { q: '比较的结果有几种？',
      opts: ['两种：True 和 False', '很多种'], a: 0,
      why: '只有成立和不成立两种。' },
    { q: '<code>=</code> 是什么意思？',
      opts: ['装进', '比一比'], a: 0,
      why: '一个等号是赋值。' },
    { q: '<code>8 &gt;= 8</code> 的结果是什么？',
      opts: ['True', 'False'], a: 0,
      why: '相等也算大于等于。' },
    { q: '<code>7 &lt;= 6</code> 的结果是什么？',
      opts: ['True', 'False'], a: 1,
      why: '7 不比 6 小也不等于。' },
    { q: '<code>!=</code> 读作什么？',
      opts: ['不小于', '不等于'], a: 1,
      why: '读作“不等于”。' }
  ],

  fill: [
    { ask: '屏幕出现 True（8 比 5 大）',
      code: 'print(8 ____ 5)',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: '屏幕出现 True（5 比 8 小）',
      code: 'print(5 ____ 8)',
      answers: ['<'], hint: '一个符号：小于号' },
    { ask: '屏幕出现 True（两个 8 相等）',
      code: 'print(8 ____ 8)',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '屏幕出现 False（两个 8 相等，所以“不等于”不成立）',
      code: 'print(8 ____ 8)',
      answers: ['!='], hint: '两个符号：不等于' },
    { ask: '屏幕出现 False（a 比 b 大不成立）',
      code: 'a = 10\nb = 20\nprint(a ____ b)',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: '屏幕出现 False（3 比 5 大不成立）',
      code: 'print(3 ____ 5)',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: '屏幕出现 True（10 和 10 比，大于等于成立）',
      code: 'print(10 ____ 10)',
      answers: ['>='], hint: '两个符号：大于等于' },
    { ask: '屏幕出现 False（7 小于等于 6 不成立）',
      code: 'print(7 ____ 6)',
      answers: ['<='], hint: '两个符号：小于等于' },
    { ask: '屏幕出现 True（a 和 b 相等）',
      code: 'a = 5\nb = 5\nprint(a ____ b)',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '屏幕出现 True（a 和 b 不相等）',
      code: 'a = 9\nb = 4\nprint(a ____ b)',
      answers: ['!='], hint: '两个符号：不等于' }
  ],

  program: {
    title: '比一比 a 和 b，再照它们的长度画个直角',
    note: '看重点：四个 print 输出的都是 True 或 False —— 这就是“比较”的结果。比较只是问一句“成不成立”，不会改变任何东西。',
    code: 'import turtle\na = 120\nb = 80\nprint("a 比 b 大吗", a > b)\nprint("a 比 b 小吗", a < b)\nprint("a 等于 b 吗", a == b)\nprint("a 不等于 b 吗", a != b)\nturtle.fd(a)\nturtle.rt(90)\nturtle.fd(b)\nturtle.done()'
  }
};
