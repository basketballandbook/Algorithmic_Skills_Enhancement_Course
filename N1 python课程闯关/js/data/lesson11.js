/* 第 11 课 · 去指定的位置 —— 小老鼠 */
window.LESSON_11 = {
  id: 'L11',
  no: '第 11 课',
  title: '去指定的位置',
  desc: 'goto / 坐标',
  animal: 'mouse',

  teach: {
    pages: [
      {
        t: '想直接跑到某个点',
        p: [
          '前面都是「往前走多少步」—— 你得自己算方向。',
          '如果我想让海龟<b>直接出现在画布右上角</b>呢？算方向太麻烦了。',
          '这时候用坐标：<code>turtle.goto(左右, 上下)</code>，告诉它「去那个点」。'
        ],
        demo: `<svg viewBox="0 0 320 120">
      <rect x="24" y="16" width="272" height="88" rx="8" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
      <circle cx="160" cy="60" r="5" fill="#4f8f2f"/>
      <text x="166" y="76" font-size="10.5" font-weight="800" fill="#3f8a2f">(0,0)</text>
      <circle cx="250" cy="34" r="6" fill="#e5322d"/>
      <text x="204" y="28" font-size="10.5" font-weight="800" fill="#a3332c">(90, 26)</text>
      <path d="M160 60 L250 34" stroke="#9ad863" stroke-width="3" stroke-dasharray="6 5"/>
    </svg>`,
        note: '给一个点，海龟就跑到那个位置'
      },
      {
        t: '坐标怎么看：第一个数管左右',
        p: [
          '<b>画布正中是 (0, 0)。</b>',
          '<b>第一个数</b>管左右：往右变大（正数），往左变小（负数）。',
          '<b>第二个数</b>管上下：往上变大，往下变小。',
          '所以 <code>goto(100, 50)</code> 的意思是「往右 100、往上 50」的那个点。'
        ],
        tip: '先读「左右」再读「上下」，和数学里的 (x, y) 一样。'
      },
      {
        t: 'goto 会画线！',
        p: [
          '这是最要紧的一点 —— <code>goto</code> <b>不是瞬移</b>，它是「从当前位置画一条直线过去」。',
          '所以想让海龟<b>跳过去而不留线</b>，必须先抬笔：',
          '<code>pu()</code> → <code>goto(...)</code> → <code>pd()</code>',
          '这三句是画图形的开场白，后面会一直用。'
        ],
        tip: 'goto 前面没写 pu，就会多出一条从原点出发的斜线。'
      },
      {
        t: 'goto 和 fd 差在哪',
        p: [
          '<b>fd(100)</b>：相对 —— 从我现在的位置，朝着我现在的方向，走 100 步。',
          '<b>goto(100, 0)</b>：绝对 —— 不管我在哪、朝哪，都去坐标 (100, 0) 那个点。',
          '所以 fd 依赖「方向」，goto 不依赖。<b>用 goto 画图不用管海龟朝哪边。</b>'
        ],
        tip: 'fd 是「往前几步」，goto 是「去那个点」。'
      },
      {
        t: '用坐标画图形更省事',
        p: [
          '画长方形，用 fd 得算四条边 + 四次转弯，还得保证方向对。',
          '用 goto 就简单了：<b>把四个角的坐标依次 go 一遍，图形自然就出来了</b>。',
          '画一条边 = 一次 goto。画封闭图形 = 最后回到起点那个坐标。'
        ],
        tip: '用 goto 画图形时，方向完全不用管，省心很多。'
      },
      {
        t: '坐标写在括号里，逗号隔开',
        p: [
          '格式是 <code>goto(左右, 上下)</code>，<b>两个数字用逗号隔开，外面是圆括号</b>。',
          '别写成 <code>goto 100 50</code>（少了括号）或 <code>goto(100; 50)</code>（用了分号）。',
          '负数直接写负号：<code>goto(-100, -80)</code> 是左下角。'
        ],
        tip: '四个角大致是 (右,上) (右,下) (左,下) (左,上)。'
      }
    ]
  },

  walk: {
    lead: '这段程序九行，用 goto 画一个长方形。它是全册第一个「用坐标画图形」的程序。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.pu()\nturtle.goto(-100, 80)\nturtle.pd()\nturtle.goto(100, 80)\nturtle.goto(100, -80)\nturtle.goto(-100, -80)\nturtle.goto(-100, 80)\nturtle.done()',
        note: '开场三句（抬笔 → 跳到左上角 → 落笔），然后<b>四次 goto 各画一条边</b>。'
      },
      {
        t: '第 1~4 行：抬笔跳到起点',
        code: 'import turtle\nturtle.pu()\nturtle.goto(-100, 80)\nturtle.pd()',
        note: '<b>pu 一定在 goto 前面</b>，否则从原点跳过去会多画一条斜线。到位之后 pd 落笔，准备开始画。'
      },
      {
        t: '第 5~7 行：三条边',
        code: 'turtle.goto(100, 80)\nturtle.goto(100, -80)\nturtle.goto(-100, -80)',
        note: '每次 goto 都画一条边：<b>左上→右上、右上→右下、右下→左下</b>。<b>注意方向完全不用管</b> —— goto 只看坐标，不看海龟朝哪。',
        tip: '这三句的顺序不能乱，乱了就是交叉的线，不是长方形。'
      },
      {
        t: '最后两行：回到起点，闭合图形',
        code: 'turtle.goto(-100, 80)\nturtle.done()',
        note: '最后再 goto 回左上角 —— <b>图形要「闭合」才好看</b>，不然会缺一条边。<code>done()</code> 收尾停住窗口。'
      }
    ]
  },

  tf: [
    { q: '<code>turtle.goto(100, 0)</code> 是走到 (100, 0) 这个点。', a: true,
      why: 'goto 括号里就是目标坐标。' },
    { q: '屏幕正中的位置是 (0, 0)。', a: true,
      why: '海龟一开始就站在正中，那就是原点。' },
    { q: '往右边走，x 会变小。', a: false,
      why: '往右 x 变大，往左才变小。' },
    { q: '往上边走，y 会变大。', a: true,
      why: '上 y 大，下 y 小。' },
    { q: '用 goto 走过去的时候，不会画线。', a: false,
      why: '笔落着的话，goto 会画出一条线。' },
    { q: '不想让 goto 画线，可以先写一句 <code>turtle.pu()</code>。', a: true,
      why: '抬笔走过去不留线，到了再 pd()。' },
    { q: '<code>turtle.goto(0, -100)</code> 是走到原点下方 100 的地方。', a: true,
      why: 'y 是 -100，在原点下面。' },
    { q: '坐标里第一个数管上下，第二个数管左右。', a: false,
      why: '反了。第一个数管左右（x），第二个数管上下（y）。' },
    { q: 'goto 括号里要写两个数，中间用逗号隔开。', a: true,
      why: '先左右后上下，turtle.goto(100, 50)。' },
    { q: '<code>turtle.goto(-80, 80)</code> 走到的位置在右下边。', a: false,
      why: 'x 是负的在左边，y 是正的在上面，所以是左上边。' }
  ],

  mc: [
    { q: '想走到 (100, 0) 这个点，用哪一句？',
      opts: ['<code>turtle.goto(100, 0)</code>', '<code>turtle.goto(0, 100)</code>'], a: 0,
      why: '第一个数是左右，第二个是上下。' },
    { q: '屏幕正中的坐标是多少？',
      opts: ['(0, 0)', '(100, 100)'], a: 0,
      why: '正中就是原点 (0, 0)。' },
    { q: '往右边走，x 会怎么变？',
      opts: ['变小', '变大'], a: 1,
      why: '右边 x 大，左边 x 小。' },
    { q: '往上边走，y 会怎么变？',
      opts: ['变小', '变大'], a: 1,
      why: '上面 y 大，下面 y 小。' },
    { q: '笔落着的时候用 goto，会画线吗？',
      opts: ['不会画线', '会画出一条线'], a: 1,
      why: 'goto 会留线，除非先抬笔。' },
    { q: '不想让 goto 画线，前面先写哪一句？',
      opts: ['<code>turtle.pu()</code>', '<code>turtle.pd()</code>'], a: 0,
      why: '抬笔走过去就不留线。' },
    { q: '坐标里第一个数管什么？',
      opts: ['上下', '左右'], a: 1,
      why: '第一个数是 x，管左右。' },
    { q: '<code>turtle.goto(0, -100)</code> 是往哪个方向走？',
      opts: ['往下', '往上'], a: 0,
      why: 'y 是负数，在下面。' },
    { q: 'goto 括号里要写几个数？',
      opts: ['一个', '两个'], a: 1,
      why: '先左右、后上下，两个数。' },
    { q: '想让海龟跑到屏幕右下角，坐标应该是什么样？',
      opts: ['x 是负的、y 是正的', 'x 是正的、y 是负的'], a: 1,
      why: '右是 x 正，下是 y 负。' }
  ],

  fill: [
    { ask: '走到 (100, 0)',
      code: 'import turtle\nturtle.____(100, 0)\nturtle.done()',
      answers: ['goto'], hint: '走到某个点用的词，四个字母' },
    { ask: '走到 (-120, 0)',
      code: 'import turtle\nturtle.goto(____, 0)\nturtle.done()',
      answers: ['-120'], hint: '负数，要带减号' },
    { ask: '走到 (200, 0)，y 是几',
      code: 'import turtle\nturtle.goto(200, ____)\nturtle.done()',
      answers: ['0'], hint: '在横轴上，y 是多少' },
    { ask: '回到正中',
      code: 'import turtle\nturtle.goto(0, ____)\nturtle.done()',
      answers: ['0'], hint: '正中的纵坐标' },
    { ask: '走到 (0, 120)',
      code: 'import turtle\nturtle.goto(____, 120)\nturtle.done()',
      answers: ['0'], hint: '在竖轴上，x 是多少' },
    { ask: '走到 (0, -100)',
      code: 'import turtle\nturtle.goto(0, ____)\nturtle.done()',
      answers: ['-100'], hint: '负数，要带减号' },
    { ask: '走到 (60, 60)',
      code: 'import turtle\nturtle.goto(60, ____)\nturtle.done()',
      answers: ['60'], hint: '和第一个数一样' },
    { ask: '走到 (-80, 80)',
      code: 'import turtle\nturtle.goto(____, 80)\nturtle.done()',
      answers: ['-80'], hint: '负数，要带减号' },
    { ask: '抬笔走到 (100, 100)，落笔再画到右下',
      code: 'import turtle\nturtle.pu()\nturtle.goto(100, 100)\nturtle.pd()\nturtle.goto(____, -100)\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '先横着走，再竖着走',
      code: 'import turtle\nturtle.goto(100, 0)\nturtle.goto(0, 0)\nturtle.goto(0, ____)\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' }
  ],

  program: {
    title: '抬笔跳过去，用 goto 画一个长方形',
    note: '看重点：一开始先 pu() 跳到一个角，再 pd() 开始画。后面四次 goto 就画出了四条边 —— 用坐标画图形，比"走多远"更直接。',
    code: 'import turtle\nturtle.pu()\nturtle.goto(-100, 80)\nturtle.pd()\nturtle.goto(100, 80)\nturtle.goto(100, -80)\nturtle.goto(-100, -80)\nturtle.goto(-100, 80)\nturtle.done()'
  }
};
