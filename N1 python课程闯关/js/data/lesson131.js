/* 进阶篇 第 11 课 · 判断对错 —— 全局第 131 课 */
window.LESSON_131 = {
  id: 'L131',
  g: 131,
  no: '进阶篇 第 11 课',
  title: '判断对错',
  desc: 'check 里调 right / wrong',
  animal: 'coralseal',

  teach: {
  pages: [
      {
        t: '把「按了几」和答案比一比',
        p: [
          '上一课的 check 里只有「按 5 对、按别的错」（答案写死 5）。',
          '这一课把它变成<b>真正的答题</b>：<b>按键 → 交数字 → 判断 → 画标志</b>。',
          '而且分工比上一课更清楚：<b>三层，一层只做一件事。</b>'
        ],
        demo: `<svg viewBox="0 0 320 116">
      <rect x="16" y="12" width="92" height="34" rx="7" fill="#eef6f4" stroke="#a8d8d0" stroke-width="2"/>
      <text x="28" y="34" font-size="9.5" font-weight="800" fill="#2f7a70">key1 → check(1)</text>
      <rect x="122" y="12" width="80" height="34" rx="7" fill="#fff6cf" stroke="#e8a600" stroke-width="2"/>
      <text x="134" y="34" font-size="9.5" font-weight="800" fill="#b37f00">check 判断</text>
      <rect x="216" y="12" width="90" height="34" rx="7" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
      <text x="226" y="34" font-size="9.5" font-weight="800" fill="#3f8a2f">right/wrong</text>
      <g stroke="#a8b8a6" stroke-width="2.5" fill="none" marker-end="url(#a131)">
        <path d="M108 29 H118"/><path d="M202 29 H212"/>
      </g>
      <defs><marker id="a131" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
        <path d="M0 0 L7 3.5 L0 7 Z" fill="#a8b8a6"/></marker></defs>
      <text x="16" y="76" font-size="10" font-weight="700" fill="#78907c">① 键交数字</text>
      <text x="122" y="76" font-size="10" font-weight="700" fill="#78907c">② 判断</text>
      <text x="216" y="76" font-size="10" font-weight="700" fill="#78907c">③ 画</text>
      <text x="16" y="102" font-size="10" font-weight="800" fill="#c03a34">一层只做一件事，谁也不抢别人的活</text>
    </svg>`,
        note: '三层分工：交数字 → 判断 → 画'
      },
      {
        t: '第一层：键函数只交数字',
        p: [
          '<b><code>def key1(): check(1)</code></b>',
          '<b><code>def key2(): check(2)</code></b> …',
          '<b>它不知道答案是什么，也不知道要画什么</b> —— 只负责「把玩家按的数字送出去」。',
          '<b>这叫「只做一件事」。</b>'
        ],
        tip: '键函数越简单越好，因为它要重复很多次。'
      },
      {
        t: '第二层：check 做判断',
        p: [
          '<b><code>def check(g):</code></b> 里：',
          '<code>if g == n:</code> → <b><code>right()</code></b>',
          '<code>else:</code> → <b><code>wrong()</code></b>',
          '<b>它只管「对还是错」，不管怎么画。</b>',
          '<b>注意：它喊的是函数，不是自己画。</b>'
        ],
        tip: 'check 是「裁判」，只吹哨，不亲自上场。'
      },
      {
        t: '第三层：right / wrong 负责画',
        p: [
          '<b><code>def right():</code></b> → 绿色点 + print「答对了！」',
          '<b><code>def wrong():</code></b> → 红色点 + print「答错了」',
          '<b>它们不知道是谁答的、答了什么</b> —— 只知道「该画绿点还是红点」。',
          '<b>这就是「画」的部分被独立出来了。</b>'
        ],
        tip: '标志的样子以后想改（换个勾、加个星星），只改这两个函数。'
      },
      {
        t: '为什么这样分层好',
        p: [
          '对比一下「全写在一个函数里」：',
          '<b>分开的好处：</b>',
          '<b>① 改判断逻辑</b>只改 check；<b>② 改标志样式</b>只改 right/wrong；<b>③ 加新键</b>只加一个转接头。',
          '三种改动互不影响 —— <b>这叫「各管一摊」。</b>',
          '<b>程序越大，这种分层的价值越明显。</b>'
        ],
        tip: '分层的标准：改 A 的时候，不用碰 B。'
      },
      {
        t: '画完之后挪开',
        p: [
          '注意 check 最后还有四行：<b>抬笔 → 挪 50 → 落笔</b>。',
          '为什么？因为不挪的话，<b>每按一次新的点会盖在旧点上</b>，看不出按了几次。',
          '挪开之后，就变成<b>一排点</b>，能看出答题的轨迹。',
          '<b>「画完挪开」是让连续操作可见的关键。</b>'
        ],
        tip: '连续画东西时，记得挪开，不然全叠在一起。'
      }
    ]
  },

  walk: {
    lead: '这段程序四十四行：三层分工 —— 键交数字、check 判断、right/wrong 画。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 6\ndef right():\n    turtle.color("green")\n    turtle.dot(30)\n    print("答对了！")\ndef wrong():\n    turtle.color("red")\n    turtle.dot(30)\n    print("答错了")\ndef check(g):\n    print("你按了", g, "答案是", n)\n    if g == n:\n        right()\n    else:\n        wrong()\n    turtle.pu()\n    turtle.fd(50)\n    turtle.pd()\ndef key1():\n    check(1)\n\ndef key6():\n    check(6)\nturtle.onkey(key1, "1")\nturtle.onkey(key6, "6")\nturtle.listen()\nturtle.done()',
        note: '<b>四个函数 + 六个转接头 + 六行绑定</b>，结构非常清楚。'
      },
      {
        t: '第 3~9 行：画标志的两个函数',
        code: 'def right():\n    turtle.color("green")\n    turtle.dot(30)\n    print("答对了！")',
        note: '<b>绿点 + 一句恭喜</b>。下面的 <code>wrong</code> 是红点 + 「答错了」。<b>它们只管画，不管判断。</b>'
      },
      {
        t: '第 10~17 行：判断',
        code: 'def check(g):\n    print("你按了", g, "答案是", n)\n    if g == n:\n        right()\n    else:\n        wrong()',
        note: '<b>比一比 g 和 n</b>，然后<b>喊 right() 或 wrong()</b>。<b>先 print 出按了什么、答案是什么</b>，方便你核对。'
      },
      {
        t: '这一段：画完挪开 ／ 最后：转接头和绑定',
        code: '    turtle.pu()\n    turtle.fd(50)\n    turtle.pd()\ndef key1():\n    check(1)',
        note: '挪 50 步，<b>这样下一次的点不会盖住这一次的</b> —— 能看出按了几次、对了几次。<br><br><b>每个 key 只有一句 check(数字)。</b>然后十行 onkey（这里 1~6 六个键）各绑一个，最后 listen。'
      }
    ]
  },

  tf: [
    { q: '<code>check</code> 里用 <code>g == n</code> 判断对错。', a: true,
      why: '按的数等于答案就对。' },
    { q: '答对调 <code>right()</code>。', a: true,
      why: '画绿点。' },
    { q: '答错调 <code>wrong()</code>。', a: true,
      why: '画红点。' },
    { q: '<code>right</code> 里画绿点。', a: true,
      why: '绿表示对。' },
    { q: '键函数要自己判断对错，不能交给 check。', a: false,
      why: '判断统一放在 check 里，键只交数字。' },
    { q: '判断要写十个键十个地方。', a: false,
      why: '只写在 check 里一处。' },
    { q: '<code>n</code> 是正确答案。', a: true,
      why: '拿它来比。' },
    { q: '三层分工是：键交数字 → check 判断 → right/wrong 画。', a: true,
      why: '一层一件事。' },
    { q: '答错时不用画任何东西。', a: false,
      why: '要画红点。' },
    { q: '绑完键不用写 listen。', a: false,
      why: '要 listen。' }
  ],

  mc: [
    { q: '判断对错写什么？',
      opts: ['<code>g = n</code>', '<code>g == n</code>'], a: 1,
      why: '两个等号。' },
    { q: '答对调哪个？',
      opts: ['<code>right()</code>', '<code>wrong()</code>'], a: 0,
      why: '画绿点。' },
    { q: '答错调哪个？',
      opts: ['<code>right()</code>', '<code>wrong()</code>'], a: 1,
      why: '画红点。' },
    { q: '<code>right</code> 里画什么色？',
      opts: ['红', '绿'], a: 1,
      why: '绿表示对。' },
    { q: '判断写几处？',
      opts: ['一处（在 check 里）', '十处（每个键一处）'], a: 0,
      why: '写一处就够。' },
    { q: '键函数负责什么？',
      opts: ['自己判断', '把数字交给 check'], a: 1,
      why: '只交数字。' },
    { q: '<code>n</code> 是什么？',
      opts: ['按键次数', '正确答案'], a: 1,
      why: '答案。' },
    { q: '答错要画东西吗？',
      opts: ['要', '不要'], a: 0,
      why: '要画红点。' },
    { q: '绑完键要写 listen 吗？',
      opts: ['不要', '要'], a: 1,
      why: '要。' },
    { q: '这一课分了几层？',
      opts: ['三层', '一层'], a: 0,
      why: '交数字、判断、画。' }
  ],

  fill: [
    { ask: '按的数和答案一样',
      code: 'import turtle\nn = 6\ndef check(g):\n    if g ____ n:\n        print("对")\nturtle.listen()\nturtle.done()',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '答对调用 right',
      code: 'import turtle\ndef right():\n    print("对")\nn = 6\ndef check(g):\n    if g == n:\n        ____()\nturtle.listen()\nturtle.done()',
      answers: ['right'], hint: '画对的标志那个函数' },
    { ask: '答错调用 wrong',
      code: 'import turtle\ndef wrong():\n    print("错")\nn = 6\ndef check(g):\n    if g == n:\n        print("对")\n    else:\n        ____()\nturtle.listen()\nturtle.done()',
      answers: ['wrong'], hint: '画错的标志那个函数' },
    { ask: 'right 里画绿点',
      code: 'import turtle\ndef right():\n    turtle.color("____")\n    turtle.dot(30)',
      answers: ['green'], hint: '只要引号里的字' },
    { ask: 'wrong 里画红点',
      code: 'import turtle\ndef wrong():\n    turtle.color("____")\n    turtle.dot(30)',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: 'key1 交出 1',
      code: 'import turtle\ndef check(g):\n    print(g)\ndef key1():\n    check(____)\nturtle.onkey(key1, "1")\nturtle.listen()\nturtle.done()',
      answers: ['1'], hint: '一个数字' },
    { ask: 'key2 交出 2',
      code: 'import turtle\ndef check(g):\n    print(g)\ndef key2():\n    check(____)\nturtle.onkey(key2, "2")\nturtle.listen()\nturtle.done()',
      answers: ['2'], hint: '一个数字' },
    { ask: 'key3 交出 3',
      code: 'import turtle\ndef check(g):\n    print(g)\ndef key3():\n    check(____)\nturtle.onkey(key3, "3")\nturtle.listen()\nturtle.done()',
      answers: ['3'], hint: '一个数字' },
    { ask: '三个键都绑上',
      code: 'import turtle\ndef check(g):\n    print(g)\ndef key1():\n    check(1)\nturtle.onkey(key1, "1")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '屏幕出现 你按了 几 答案 几',
      code: 'import turtle\nn = 6\ndef check(g):\n    print("你按了", g, "答案", ____)\nturtle.listen()\nturtle.done()',
      answers: ['n'], hint: '答案在哪个盒子' }
  ],

  program: {
    title: '按数字键答题，答对绿点、答错红点',
    note: '执行后出现 1 到 6 六个按钮，正确答案是 6。按对画绿点、按错画红点，控制台还会打出你按了几。\n判断只写在 check 里一处，六个键各自只写一句 check(数字)。',
    code: 'import turtle\nn = 6\ndef right():\n    turtle.color("green")\n    turtle.dot(30)\n    print("答对了！")\ndef wrong():\n    turtle.color("red")\n    turtle.dot(30)\n    print("答错了")\ndef check(g):\n    print("你按了", g, "答案是", n)\n    if g == n:\n        right()\n    else:\n        wrong()\n    turtle.pu()\n    turtle.fd(50)\n    turtle.pd()\ndef key1():\n    check(1)\ndef key2():\n    check(2)\ndef key3():\n    check(3)\ndef key4():\n    check(4)\ndef key5():\n    check(5)\ndef key6():\n    check(6)\nturtle.onkey(key1, "1")\nturtle.onkey(key2, "2")\nturtle.onkey(key3, "3")\nturtle.onkey(key4, "4")\nturtle.onkey(key5, "5")\nturtle.onkey(key6, "6")\nturtle.listen()\nturtle.done()'
  }
};
