/* 进阶篇 第 22 课 · 合起来：一局完整的博饼 —— 全局第 142 课 */
window.LESSON_142 = {
  id: 'L142',
  g: 142,
  no: '进阶篇 第 22 课',
  title: '合起来：一局完整的博饼',
  desc: '博饼收官 / 全流程',
  animal: 'coralseal',
  teach: {
  pages: [
      {
        t: '拼起来，才是一整局',
        p: [
          '前面六课学的都是零件：扔骰子、数四、分档、画星、画杯、画叉。',
          '这一课<b>全部拼起来</b> —— 这才是一局完整的博饼。',
          '四步：<b>扔六个骰子 → 数有几个四 → 分五档 → 画对应画面。</b>'
        ],
        demo: `<svg viewBox="0 0 320 118">
      <g font-size="9.5" font-weight="800">
        <rect x="14" y="14" width="66" height="34" rx="7" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
        <text x="24" y="35" fill="#3f8a2f">① 扔骰子</text>
        <rect x="90" y="14" width="66" height="34" rx="7" fill="#fff6cf" stroke="#e8a600" stroke-width="2"/>
        <text x="102" y="35" fill="#b37f00">② 数四</text>
        <rect x="166" y="14" width="66" height="34" rx="7" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2"/>
        <text x="178" y="35" fill="#2f78a8">③ 分档</text>
        <rect x="242" y="14" width="66" height="34" rx="7" fill="#ffedeb" stroke="#f5b3ae" stroke-width="2"/>
        <text x="254" y="35" fill="#a3332c">④ 画画面</text>
      </g>
      <g stroke="#a8b8a6" stroke-width="2" fill="none" marker-end="url(#a142)">
        <path d="M80 31 H86"/><path d="M156 31 H162"/><path d="M232 31 H238"/>
      </g>
      <defs><marker id="a142" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#a8b8a6"/></marker></defs>
      <text x="14" y="76" font-size="10" font-weight="700" fill="#78907c">前四步和第 136 课一样，</text>
      <text x="14" y="94" font-size="10" font-weight="700" fill="#78907c">只是第四步从「写字」变成了「排星星」。</text>
      <text x="14" y="112" font-size="9.5" font-weight="800" fill="#c03a34">画面越丰富，越要看清楚四步的边界</text>
    </svg>`,
        note: '四步走完，一局结束'
      },
      {
        t: '新东西：show_stars 多了 y',
        p: [
          '上一课是 <code>show_stars(x, n)</code> —— 起点和颗数。',
          '这一课变成 <b><code>show_stars(x, y, n)</code></b> —— <b>多了 y 管高度</b>。',
          '为什么要加 y？因为星星要摆在<b>画面偏上（y = 90）</b>，不是固定在 -50。',
          '<b>「多一个需求，就多一个参数」</b> —— 参数是这样长出来的。'
        ],
        tip: '参数不是预先设计全的，是被需求逼出来的。'
      },
      {
        t: '三档的星星位置不一样',
        p: [
          '注意五档的调用：',
          '<b>状元</b> <code>show_stars(-150, 90, 5)</code>　<b>探花</b> <code>(-112, 90, 3)</code>',
          '<b>举人</b> <code>(-38, 90, 2)</code>　<b>秀才</b> <code>(0, 90, 1)</code>',
          '<b>y 都是 90（同一高度），只有 x 和 n 在变。</b>',
          '<b>x 都在「让这几颗居中」的位置</b> —— 颗数越多，x 越小。'
        ],
        tip: '同一行排星星，所以 y 相同、x 和 n 不同。'
      },
      {
        t: 'title(t)：把写字也包成函数',
        p: [
          '<b><code>def title(t):</code></b> 里：抬笔 → <code>goto(-150, -120)</code> → 落笔 → 换黑笔 → <code>write(t)</code>',
          '<b>t 就是要写的字</b>（状元、探花、没中……）。',
          '这样五档只要 <code>title("探花")</code> 一句，<b>不用每次都写那五行</b>。',
          '<b>「同一个动作，只换内容」→ 就该包成带参数的函数。</b>'
        ],
        tip: '写字的位置固定，内容变化 —— 正适合做成参数。'
      },
      {
        t: '五档的完整组合',
        p: [
          '<b>状元</b>：title("状元！") + 五颗星',
          '<b>探花</b>：title("探花") + 三颗星',
          '<b>举人</b>：title("举人") + 两颗星',
          '<b>秀才</b>：title("秀才") + 一颗星',
          '<b>没中</b>：只有 title("没中，再来一次")',
          '<b>注意「没中」没有星星</b> —— 因为没中就什么都得不到。'
        ],
        tip: '每一档都有标题，但有星没星不同。'
      },
      {
        t: '这就是「一局」的完整结构',
        p: [
          '回头看一下整个程序的分工：',
          '<b>star / show_stars / title</b> —— 三个工具，管「怎么画」',
          '<b>扔骰子 + 数四 + 分档</b> —— 主逻辑，管「画什么」',
          '<b>六个课时的零件，在这里拼成一台机器。</b>',
          '<b>这就是为什么前面要一课一课地学 —— 每一课都是这台机器的一个齿轮。</b>',
          '下一课开始做新游戏（看图数数）。'
        ],
        tip: '「零件 → 工具 → 主逻辑」是程序长成的样子。'
      }
    ]
  },

  walk: {
    lead: '这段程序五十二行：三个工具函数，加上扔骰子、数四、分档的主逻辑。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\ndef star(size):\n    turtle.color("gold")\n    turtle.width(2)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)\ndef show_stars(x, y, n):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    for i in range(n):\n        star(24)\n        turtle.pu()\n        turtle.fd(75)\n        turtle.pd()\ndef title(t):\n    turtle.pu()\n    turtle.goto(-150, -120)\n    turtle.pd()\n    turtle.color("black")\n    turtle.write(t)\nn4 = 0\nfor i in range(6):\n    d = random.randint(1, 6)\n    print("第", i + 1, "个是", d)\n    if d == 4:\n        n4 = n4 + 1\nprint("有", n4, "个四")\nif n4 >= 4:\n    title("状元！")\n    show_stars(-150, 90, 5)\nelif n4 == 3:\n    title("探花")\n    show_stars(-112, 90, 3)\nelif n4 == 2:\n    title("举人")\n    show_stars(-38, 90, 2)\nelif n4 == 1:\n    title("秀才")\n    show_stars(0, 90, 1)\nelse:\n    title("没中，再来一次")\nturtle.done()',
        note: '<b>三个工具 + 主逻辑</b>，结构一目了然。'
      },
      {
        t: '第 9~18 行：show_stars 多了 y',
        code: 'def show_stars(x, y, n):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    for i in range(n):\n        star(24)\n        turtle.pu()\n        turtle.fd(75)\n        turtle.pd()',
        note: '<b>三个参数：x 起点、y 高度、n 颗数。</b>星星尺寸 24、间距 75 —— 因为要排五颗，得小一点、紧一点。'
      },
      {
        t: '第 19~26 行：title 写字',
        code: 'def title(t):\n    turtle.pu()\n    turtle.goto(-150, -120)\n    turtle.pd()\n    turtle.color("black")\n    turtle.write(t)',
        note: '<b>固定位置 (-150, -120) 写 t。</b>换黑笔是为了保证文字看得清。'
      },
      {
        t: '这一段：扔骰子，数四 ／ 五档各自画',
        code: 'n4 = 0\nfor i in range(6):\n    d = random.randint(1, 6)\n    print("第", i + 1, "个是", d)\n    if d == 4:\n        n4 = n4 + 1\nprint("有", n4, "个四")\nif n4 >= 4:\n    title("状元！")\n    show_stars(-150, 90, 5)\nelif n4 == 3:\n    title("探花")\n    show_stars(-112, 90, 3)',
        note: '<b>和第 136 课完全一样</b>：循环六次、每次抽、是 4 就加一。<br><br><b>每档就两句话：写标题 + 排星星。</b>从大到小排，第一档用 <code>&gt;=</code>。<b>「没中」那档只有标题，没有星星。</b>'
      }
    ]
  },

  tf: [
    { q: '<code>show_stars</code> 加了 <code>y</code> 参数，表示「多高」。', a: true, why: '管星星排在第几行。' },
    { q: '三颗星放在画布上方那一行。', a: true, why: '上面是显示区。' },
    { q: '<code>title</code> 函数接收一段文字并写出来。', a: true, why: '写标题用。' },
    { q: '一局博饼 = 扔骰子 + 数四 + 分档 + 画画面。', a: true, why: '四步。' },
    { q: '标题要居中写才好看。', a: true, why: '居中整齐。' },
    { q: '星星的 <code>y</code> 可以随便给，不影响画面。', a: false, why: '太大会跑出画布。' },
    { q: '状元和秀才的画法完全一样。', a: false, why: '状元五颗星加大奖杯，秀才一颗星。' },
    { q: '<code>title</code> 里不用 <code>goto</code> 也能自动写在中间。', a: false, why: '要先 goto 到指定位置。' },
    { q: '五颗星要分散在不同高度。', a: false, why: '同一行排开才整齐。' },
    { q: '<code>write</code> 只能写英文。', a: false, why: '中文也能写。' }
  ],

  mc: [
    { q: '<code>show_stars</code> 里的 <code>y</code> 表示什么？',
      opts: ['多高', '画几颗'], a: 0, why: '管高度。' },
    { q: '星星一般排在画面的哪边？',
      opts: ['上方', '下方'], a: 0, why: '上方是显示区。' },
    { q: '<code>title</code> 函数干什么？',
      opts: ['写标题', '画星星'], a: 0, why: '写文字。' },
    { q: '一局博饼分几步？',
      opts: ['四步（扔/数/分档/画）', '一步'], a: 0, why: '四步。' },
    { q: '五颗星放在同一行吗？',
      opts: ['是', '不是'], a: 0, why: '同一行排开。' },
    { q: '星星的 <code>y</code> 能随便给吗？',
      opts: ['能', '不能'], a: 1, why: '太大会出画布。' },
    { q: '状元和秀才画法一样吗？',
      opts: ['一样', '不一样'], a: 1, why: '差距很大。' },
    { q: '不 <code>goto</code> 也能写在中间吗？',
      opts: ['能', '不能'], a: 1, why: '要先挪过去。' },
    { q: '<code>write</code> 能写中文吗？',
      opts: ['能', '不能'], a: 0, why: '能。' },
    { q: '标题要居中写吗？',
      opts: ['不用', '要'], a: 1, why: '居中好看。' }
  ],

  fill: [
    { ask: '接收"多高"',
      code: 'import turtle\ndef show_stars(x, ____, n):\n    turtle.goto(x, y)\nturtle.done()',
      answers: ['y'], hint: '一个字母' },
    { ask: '跳到 (x, y)',
      code: 'import turtle\ndef show_stars(x, y, n):\n    turtle.goto(____, y)\nturtle.done()',
      answers: ['x'], hint: '参数名' },
    { ask: '三颗星那一档（n4 是几）',
      code: 'n4 = 3\nif n4 == ____:\n    print("探花")\n    show_stars(-120, 100, 3)',
      answers: ['3'], hint: '一个数字' },
    { ask: '放在 0（一个四的档）',
      code: 'n4 = 1\nif n4 == ____:\n    print("秀才")\n    show_stars(0, 100, 1)',
      answers: ['1'], hint: '一个数字' },
    { ask: '五颗星放在 150（状元几颗星）',
      code: 'n4 = 5\nif n4 >= 4:\n    print("状元！")\n    show_stars(-150, 100, ____)',
      answers: ['5'], hint: '状元画几颗' },
    { ask: '函数叫 title',
      code: 'import turtle\ndef ____(t):\n    turtle.write(t)\nturtle.done()',
      answers: ['title'], hint: '五个字母' },
    { ask: '把参数写出来',
      code: 'import turtle\ndef title(____):\n    turtle.goto(-150, -120)\n    turtle.write(t)\nturtle.done()',
      answers: ['t'], hint: '一个字母' },
    { ask: '写"状元！"',
      code: 'n4 = 5\nif n4 >= 4:\n    print("____")',
      answers: ['状元！'], hint: '两个汉字加感叹号' },
    { ask: '写在 -150',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, -120)\nturtle.pd()\nturtle.write("状元！")',
      answers: ['-150'], hint: '负数，带减号' },
    { ask: '标题居中',
      code: 'import turtle\nturtle.write("状元！", align="____")\nturtle.done()',
      answers: ['center'], hint: '六个字母' }
  ],

  program: {
    title: '完整一局博饼：扔骰子、数四、分档、画画面',
    note: '点执行就是一整局：扔六个骰子（控制台会打出点数），数有几个四，按档位在上方排星星，在下方写标题。\n多跑几次，五种结果都能遇到。',
    code: 'import random\nimport turtle\ndef star(size):\n    turtle.color("gold")\n    turtle.width(2)\n    for i in range(5):\n        turtle.fd(size)\n        turtle.rt(144)\ndef show_stars(x, y, n):\n    turtle.pu()\n    turtle.goto(x, y)\n    turtle.pd()\n    for i in range(n):\n        star(24)\n        turtle.pu()\n        turtle.fd(75)\n        turtle.pd()\ndef title(t):\n    turtle.pu()\n    turtle.goto(-150, -120)\n    turtle.pd()\n    turtle.color("black")\n    turtle.write(t)\nn4 = 0\nfor i in range(6):\n    d = random.randint(1, 6)\n    print("第", i + 1, "个是", d)\n    if d == 4:\n        n4 = n4 + 1\nprint("有", n4, "个四")\nif n4 >= 4:\n    title("状元！")\n    show_stars(-150, 90, 5)\nelif n4 == 3:\n    title("探花")\n    show_stars(-112, 90, 3)\nelif n4 == 2:\n    title("举人")\n    show_stars(-38, 90, 2)\nelif n4 == 1:\n    title("秀才")\n    show_stars(0, 90, 1)\nelse:\n    title("没中，再来一次")\nturtle.done()'
  }
};
