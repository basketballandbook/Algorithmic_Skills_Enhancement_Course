/* 进阶篇 第 3 课 · 把标志装进函数 —— 全局第 123 课 */
window.LESSON_123 = {
  id: 'L123',
  g: 123,
  no: '进阶篇 第 3 课',
  title: '把标志装进函数',
  desc: 'def right / def wrong',
  animal: 'skybear',

  teach: {
    pages: [
      {
        t: '勾和叉都是一大段',
        p: [
          '上一课画叉用了十二行，再上一课画勾用了九行。',
          '如果答题游戏有十道题，难道每道题都抄一遍？',
          '<b>装进函数</b> —— 这是唯一合理的做法。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <rect x="16" y="12" width="130" height="38" rx="7" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
      <text x="28" y="36" font-size="10" font-family="Consolas,monospace" fill="#3f8a2f">def right(): 画勾</text>
      <rect x="164" y="12" width="130" height="38" rx="7" fill="#ffedeb" stroke="#f5b3ae" stroke-width="2"/>
      <text x="176" y="36" font-size="10" font-family="Consolas,monospace" fill="#a3332c">def wrong(): 画叉</text>
      <text x="16" y="76" font-size="12" font-family="Consolas,monospace" fill="#3f8a2f">right()</text>
      <text x="164" y="76" font-size="12" font-family="Consolas,monospace" fill="#a3332c">wrong()</text>
      <text x="16" y="100" font-size="10" font-weight="700" fill="#78907c">以后一句话就能画一个</text>
    </svg>`,
        note: '一个函数管一个标志'
      },
      {
        t: '两个函数，各装一个标志',
        p: [
          '<b><code>def right():</code></b> 里面放<b>画勾的全部代码</b>（颜色、粗细、抬笔、跳、两段 goto）',
          '<b><code>def wrong():</code></b> 里面放<b>画叉的全部代码</b>',
          '<b>注意：颜色和粗细也写进函数里了</b> —— 这样调用时不用再设。',
          '<b>一个函数 = 一个完整的「画标志」动作。</b>'
        ],
        tip: '把「颜色、粗细」也包进去，调用就更省事。'
      },
      {
        t: '调用：一句话一个标志',
        p: [
          '以后画勾只要 <b><code>right()</code></b>，画叉只要 <b><code>wrong()</code></b>。',
          '<b>主程序从几十行变成几句话。</b>',
          '这就是第 55 课那句话：「def 只是造，喊一声才画」。',
          '想画三个勾？喊三次就行。'
        ],
        tip: '定义一次，用无数次 —— 函数最大的价值。'
      },
      {
        t: '坑：goto 是绝对坐标',
        p: [
          '注意函数里用的是 <b><code>goto(-40, 0)</code></b> 这种<b>绝对坐标</b>。',
          '所以<b>不管海龟原来在哪，每次画都落在同一个位置</b> —— 精确地重叠。',
          '想让标志画在别处，就得<b>先挪海龟再调函数</b>（这一课的程序就是这么做的：先 goto 到 120，再喊 wrong）。',
          '更好的办法是<b>把位置做成参数</b>，但那是后面的事。'
        ],
        tip: '绝对坐标 = 每次都画在同一个地方。'
      },
      {
        t: '为什么这一课的挪动在外面',
        p: [
          '看主程序：<code>right()</code> → <b>抬笔 goto(120,0)</b> → <code>wrong()</code>',
          '挪动写在<b>两个调用之间</b>，不在函数里面。',
          '因为<b>「画什么」是函数的责任，「画在哪」是调用者的责任</b> —— 分工清楚。',
          '<b>函数管形状，外面管位置。</b>这是好设计。'
        ],
        tip: '这种分工让函数更通用 —— 换个位置不用改函数。'
      },
      {
        t: '这样写有什么好处',
        p: [
          '<b>① 主程序短了</b>：三句话就能看懂在干什么',
          '<b>② 好改</b>：想让勾变粗，只改 right 里那个 6',
          '<b>③ 能复用</b>：十道题都喊 right() 或 wrong()，不用抄十遍',
          '<b>这就是「重复三次以上，就该包成函数」的实际意义。</b>',
          '下一课就用它们做一道真正的题。'
        ],
        tip: '函数是「把复杂藏起来」的过程。'
      }
    ]
  },

  walk: {
    lead: '这段程序三十二行：两个函数各装一个标志，主程序三句话画两个标志。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef right():\n    turtle.color("green")\n    turtle.width(6)\n    turtle.pu()\n    turtle.goto(-40, 0)\n    turtle.pd()\n    turtle.goto(0, -40)\n    turtle.goto(60, 40)\ndef wrong():\n    turtle.color("red")\n    turtle.width(6)\n    turtle.pu()\n    turtle.goto(-40, -40)\n    turtle.pd()\n    turtle.goto(40, 40)\n    turtle.pu()\n    turtle.goto(-40, 40)\n    turtle.pd()\n    turtle.goto(40, -40)\nright()\nturtle.pu()\nturtle.goto(120, 0)\nturtle.pd()\nwrong()\nturtle.done()',
        note: '<b>前两个函数是「工具」，最后四行是「使用」。</b>'
      },
      {
        t: '第 2~9 行：画勾的工具',
        code: 'def right():\n    turtle.color("green")\n    turtle.width(6)\n    turtle.pu()\n    turtle.goto(-40, 0)\n    turtle.pd()\n    turtle.goto(0, -40)\n    turtle.goto(60, 40)',
        note: '<b>绿色、6 号粗、跳到起点、两段线</b> —— 把第 121 课整个搬进来，只多加了颜色和粗细。'
      },
      {
        t: '第 10~21 行：画叉的工具',
        code: 'def wrong():\n    turtle.color("red")\n    turtle.width(6)\n    turtle.pu()\n    turtle.goto(-40, -40)\n    turtle.pd()\n    turtle.goto(40, 40)\n    turtle.pu()\n    turtle.goto(-40, 40)\n    turtle.pd()\n    turtle.goto(40, -40)',
        note: '<b>红色、6 号粗、两笔中间抬笔</b> —— 就是第 122 课的内容。'
      },
      {
        t: '这一段：主程序 ／ 收尾',
        code: 'right()\nturtle.pu()\nturtle.goto(120, 0)\nturtle.pd()\nwrong()\nturtle.done()',
        note: '<b>三句话：画勾 → 挪到右边 → 画叉。</b>挪动写在外面，因为「位置」不属于「画标志」这件事。<br><br>停住窗口。<b>三十二行的程序，主程序只有四行</b> —— 剩下的都在函数里，需要时才看。'
      }
    ]
  },

  tf: [
    { q: '把勾和叉各装进一个函数。', a: true,
      why: '一段代码一个函数。' },
    { q: '函数名可以叫 <code>right</code> / <code>wrong</code>。', a: true,
      why: '看得懂就行。' },
    { q: '定义函数用 <code>def</code>。', a: true,
      why: 'define 的缩写。' },
    { q: '调用时写 <code>right()</code>。', a: true,
      why: '括号才是喊。' },
    { q: '函数里不能改颜色和粗细。', a: false,
      why: '能，函数里爱写什么都行。' },
    { q: '定义函数时函数体不用缩进。', a: false,
      why: '函数体要缩进四格。' },
    { q: '一次只能调一个函数。', a: false,
      why: '想调几次调几次。' },
    { q: '调用函数要写括号。', a: true,
      why: '不写括号就不是调用。' },
    { q: '函数里的 <code>goto</code> 坐标是相对当前位置的。', a: false,
      why: 'goto 是绝对坐标。' },
    { q: '装进函数后，画十个勾只要写十次 <code>right()</code>。', a: true,
      why: '不用复制一大段。' }
  ],

  mc: [
    { q: '定义函数用哪个词？',
      opts: ['<code>def</code>', '<code>goto</code>'], a: 0,
      why: 'def。' },
    { q: '调用 <code>right</code> 怎么写？',
      opts: ['<code>right()</code>', '<code>right</code>'], a: 0,
      why: '要写括号。' },
    { q: '函数名可以叫 right 吗？',
      opts: ['可以', '不可以'], a: 0,
      why: '可以。' },
    { q: '函数体要缩进吗？',
      opts: ['不要', '要'], a: 1,
      why: '要缩进四格。' },
    { q: '一次只能调一个函数吗？',
      opts: ['是', '不是'], a: 1,
      why: '想调几次都行。' },
    { q: '函数里能改颜色吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '函数里的 <code>goto</code> 是绝对坐标吗？',
      opts: ['不是', '是'], a: 1,
      why: '是绝对的，所以每次画在同一处。' },
    { q: '装进函数有什么好处？',
      opts: ['写一次能用很多次', '程序变慢'], a: 0,
      why: '省事。' },
    { q: '调用函数要写括号吗？',
      opts: ['要', '不要'], a: 0,
      why: '要。' },
    { q: '定义和调用谁在前？',
      opts: ['调用在前', '定义在前'], a: 1,
      why: '先定义。' }
  ],

  fill: [
    { ask: '函数名叫 right',
      code: 'import turtle\ndef ____():\n    turtle.color("green")\n    turtle.fd(50)',
      answers: ['right'], hint: '五个字母' },
    { ask: '函数名叫 wrong',
      code: 'import turtle\ndef ____():\n    turtle.color("red")\n    turtle.fd(50)',
      answers: ['wrong'], hint: '五个字母' },
    { ask: '定义函数要用哪个词',
      code: 'import turtle\n____ right():\n    turtle.color("green")',
      answers: ['def'], hint: '三个字母' },
    { ask: '调用 right',
      code: 'import turtle\ndef right():\n    turtle.color("green")\n    turtle.fd(50)\n____',
      answers: ['right()'], hint: '连括号一起写' },
    { ask: '调用 wrong',
      code: 'import turtle\ndef wrong():\n    turtle.color("red")\n    turtle.fd(50)\n____',
      answers: ['wrong()'], hint: '连括号一起写' },
    { ask: '勾是绿色',
      code: 'import turtle\ndef right():\n    turtle.color("____")\nturtle.done()',
      answers: ['green'], hint: '只要引号里的字' },
    { ask: '叉是红色',
      code: 'import turtle\ndef wrong():\n    turtle.color("____")\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '从左上方开始',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, 40)\nturtle.pd()',
      answers: ['-40'], hint: '负数，带减号' },
    { ask: '从左下画到右上',
      code: 'import turtle\nturtle.goto(-40, -40)\nturtle.goto(____, 40)',
      answers: ['40'], hint: '正数' },
    { ask: '先勾后叉',
      code: 'import turtle\ndef right():\n    print("勾")\ndef wrong():\n    print("叉")\nright()\n____()',
      answers: ['wrong'], hint: '后画的是哪个' }
  ],

  program: {
    title: '先画一个勾，再画一个叉',
    note: '点执行：先喊 right() 画绿勾，挪到右边，再喊 wrong() 画红叉。\n两个标志各是一个函数，主程序只剩三句话 —— 这就是函数的好处。',
    code: 'import turtle\ndef right():\n    turtle.color("green")\n    turtle.width(6)\n    turtle.pu()\n    turtle.goto(-40, 0)\n    turtle.pd()\n    turtle.goto(0, -40)\n    turtle.goto(60, 40)\ndef wrong():\n    turtle.color("red")\n    turtle.width(6)\n    turtle.pu()\n    turtle.goto(-40, -40)\n    turtle.pd()\n    turtle.goto(40, 40)\n    turtle.pu()\n    turtle.goto(-40, 40)\n    turtle.pd()\n    turtle.goto(40, -40)\nright()\nturtle.pu()\nturtle.goto(120, 0)\nturtle.pd()\nwrong()\nturtle.done()'
  }
};
