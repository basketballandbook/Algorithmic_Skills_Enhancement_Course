/* 第 41 课 · 用循环画正方形 —— 橄榄蛙 */
window.LESSON_41 = {
  id: 'L41',
  no: '第 41 课',
  title: '用循环画正方形',
  desc: '循环 + 90 度',
  animal: 'olivefrog',

  teach: {
    pages: [
      {
        t: '正方形正是循环的活儿',
        p: [
          '正方形四条边、四个直角 —— <b>每一条边的动作都一模一样</b>。',
          '这种「同样的事重复几次」，就是循环最擅长的。',
          '<code>for i in range(4):</code> 配「走 + 转 90 度」，就出来了。'
        ],
        demo: `<svg viewBox="0 0 320 118">
      <rect x="16" y="10" width="288" height="100" rx="8" fill="#24302a"/>
      <text x="26" y="32" font-size="11" font-family="Consolas,monospace" fill="#8fd6ff">for i in range(4):</text>
      <text x="38" y="54" font-size="11" font-family="Consolas,monospace" fill="#ffe066">····turtle.fd(100)</text>
      <text x="38" y="76" font-size="11" font-family="Consolas,monospace" fill="#ffe066">····turtle.rt(90)</text>
      <text x="26" y="100" font-size="10.5" font-weight="700" fill="#7fa07f">4 次 × 90 度 = 360 度，正好一圈</text>
    </svg>`,
        note: '4 次 × 90 度 = 360 度，方向回到原样'
      },
      {
        t: '为什么是 4 和 90',
        p: [
          '这两个数字不是随便定的：',
          '<b>4</b> = 正方形有 4 条边',
          '<b>90</b> = 每个角都是直角，要拐 90 度',
          '而且 <b>4 × 90 = 360 度</b> —— 转满一圈，方向回到出发时那样。'
        ],
        tip: '转弯的角度是「外角」，不是「内角」——正方形外角就是 90 度。'
      },
      {
        t: '检查法：次数 × 转角 = 360',
        p: [
          '这是个特别好用的自检公式：',
          '<b>循环次数 × 每次转的角度 = 360</b>',
          '三角形：3 × 120 = 360 ✅',
          '六边形：6 × 60 = 360 ✅',
          '<b>对不上 360，图形就围不起来</b>（会留个缺口或者画过头）。'
        ],
        tip: '写循环画图形前，先算一下这个乘法。'
      },
      {
        t: '循环外 vs 循环里的区别',
        p: [
          '<b>循环外面</b>写的：只执行一次（比如设颜色、设粗细）。',
          '<b>循环里面</b>写的：重复执行（比如画边、转角）。',
          '所以「绿色」「4 号粗」写在 for 之前就行，不用每轮都设一遍。',
          '写错位置也不一定报错，但会让程序白干活。'
        ],
        tip: '设置类的语句放循环外，动作类的放循环里。'
      },
      {
        t: '换成别的图形只要改两个数',
        p: [
          '<b>三角形</b>：<code>range(3)</code> + <code>rt(120)</code>',
          '<b>正方形</b>：<code>range(4)</code> + <code>rt(90)</code>',
          '<b>六边形</b>：<code>range(6)</code> + <code>rt(60)</code>',
          '<b>八边形</b>：<code>range(8)</code> + <code>rt(45)</code>',
          '规律：<b>角度 = 360 ÷ 边数</b>。'
        ],
        tip: '这就是「参数化」的又一个例子：改两个数，换一种图形。'
      },
      {
        t: '为什么这个画法比 goto 好',
        p: [
          '第 11 课用 <code>goto</code> 画长方形，要算四个角的坐标，还得手动闭合。',
          '用循环 + 走转，<b>只要知道边数和角度</b>，不用算任何坐标。',
          '而且改大小只改一个数（边长），改形状只改两个数。',
          '<b>画规则图形，循环永远比坐标省事。</b>'
        ],
        tip: '规则图形用循环，不规则图形用 goto。'
      }
    ]
  },

  walk: {
    lead: '这段程序八行：先设颜色粗细，再用循环画一个带四个角点的正方形。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.color("green")\nturtle.width(4)\nfor i in range(4):\n    turtle.fd(100)\n    turtle.rt(90)\n    turtle.dot(12)\nturtle.done()',
        note: '注意结构：<b>两句设置在循环外，三句动作在循环里。</b>'
      },
      {
        t: '第 2、3 行：设置在循环外面',
        code: 'turtle.color("green")\nturtle.width(4)',
        note: '颜色和粗细<b>只设一次就够了</b>，所以写在 for 之前。如果缩进到循环里，就会每轮都设一遍 —— 结果一样，但白干活。'
      },
      {
        t: '第 4~7 行：循环里画四条边 + 四个点',
        code: 'for i in range(4):\n    turtle.fd(100)\n    turtle.rt(90)\n    turtle.dot(12)',
        note: '每轮做三件事：走 100、转 90 度、<b>点一个 12 号点</b>。因为点是在刚拐完弯的地方盖的，所以四个点正好落在四个角上。',
        tip: '把 dot 那行删掉，就变成普通的正方形了。'
      },
      {
        t: '第 8 行：收尾',
        code: 'turtle.done()',
        note: '停住窗口。回头看：<b>整个正方形只用了两行「动作」代码</b>，剩下全靠循环重复四次。'
      }
    ]
  },

  tf: [
    { q: '画正方形用 <code>range(4)</code>，因为正方形有四条边。', a: true,
      why: '四条边重复四次。' },
    { q: '正方形每次转 90 度。', a: true,
      why: '四个直角。' },
    { q: '<code>range(3)</code> 也能画出正方形。', a: false,
      why: '三次只够三条边。' },
    { q: '4 次 × 90 度 = 360 度，正好转一圈回到原方向。', a: true,
      why: '所以能围起来。' },
    { q: '把 <code>fd(100)</code> 改成 <code>fd(50)</code>，正方形会变小。', a: true,
      why: '边长变短了。' },
    { q: '循环里放什么就重复什么。', a: true,
      why: '缩进在循环里的都会重复。' },
    { q: '<code>turtle.color("red")</code> 写在循环里才管用，写在外面不管用。', a: false,
      why: '写在外面也管用，它管的是之后画的线。' },
    { q: '<code>rt(90)</code> 改成 <code>lt(90)</code> 就画不出正方形了。', a: false,
      why: '照样能画，只是往反方向绕。' },
    { q: '<code>range(4)</code> 里 i 从 1 数到 4。', a: false,
      why: '从 0 数到 3。' },
    { q: '正方形四条边长度一样长。', a: true,
      why: '循环里用的是同一个 fd。' }
  ],

  mc: [
    { q: '画正方形，range 里写几？',
      opts: ['<code>4</code>', '<code>3</code>'], a: 0,
      why: '四条边。' },
    { q: '正方形每次转多少度？',
      opts: ['<code>90</code>', '<code>120</code>'], a: 0,
      why: '直角是 90 度。' },
    { q: '4 次 × 90 度等于多少？',
      opts: ['180 度', '360 度，正好一圈'], a: 1,
      why: '转满一圈。' },
    { q: '把 <code>fd(100)</code> 改成 <code>fd(50)</code>，正方形会怎样？',
      opts: ['变小', '变大'], a: 0,
      why: '边长变短。' },
    { q: '循环里的内容会怎么样？',
      opts: ['只做一次', '重复做'], a: 1,
      why: '重复 range 那么多次。' },
    { q: '<code>rt(90)</code> 改成 <code>lt(90)</code> 会怎样？',
      opts: ['也能画出正方形', '画不出来'], a: 0,
      why: '只是方向反了。' },
    { q: '<code>range(4)</code> 里 i 是哪些值？',
      opts: ['1 到 4', '0 到 3'], a: 1,
      why: '从 0 开始。' },
    { q: 'color 写在循环外面有用吗？',
      opts: ['有用', '没用'], a: 0,
      why: '有用，管之后画的线。' },
    { q: '想让线变粗，用哪个指令？',
      opts: ['<code>color</code>', '<code>width</code>'], a: 1,
      why: 'width 改粗细。' },
    { q: '正方形的边长能改吗？',
      opts: ['不能', '能，改 fd 里的数'], a: 1,
      why: '改成 fd(50) 就是小正方形。' }
  ],

  fill: [
    { ask: '画边长 100 的正方形',
      code: 'import turtle\nfor i in range(4):\n    turtle.fd(____)\n    turtle.rt(90)\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '画正方形',
      code: 'import turtle\nfor i in range(4):\n    turtle.fd(50)\n    turtle.rt(____)\nturtle.done()',
      answers: ['90'], hint: '直角是多少度' },
    { ask: '画边长 200 的正方形',
      code: 'import turtle\nfor i in range(____):\n    turtle.fd(200)\n    turtle.rt(90)\nturtle.done()',
      answers: ['4'], hint: '正方形几条边' },
    { ask: '画边长 80 的正方形',
      code: 'import turtle\nn = 80\nfor i in range(4):\n    turtle.fd(____)\n    turtle.rt(90)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '输入边长',
      code: 'import turtle\nn = int(input("边长："))\nfor i in range(4):\n    turtle.fd(____)\n    turtle.rt(90)\nturtle.done()',
      answers: ['n'], hint: '写盒子名' },
    { ask: '红色的正方形',
      code: 'import turtle\nturtle.color("____")\nfor i in range(4):\n    turtle.fd(100)\n    turtle.rt(90)\nturtle.done()',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '5 号粗',
      code: 'import turtle\nturtle.width(____)\nfor i in range(4):\n    turtle.fd(100)\n    turtle.rt(90)\nturtle.done()',
      answers: ['5'], hint: '题目里写的 5' },
    { ask: '用最慢的速度',
      code: 'import turtle\nturtle.speed(____)\nfor i in range(4):\n    turtle.fd(100)\n    turtle.rt(90)\nturtle.done()',
      answers: ['1'], hint: '最慢是几号' },
    { ask: '反方向（逆时针）画',
      code: 'import turtle\nfor i in range(4):\n    turtle.fd(100)\n    turtle.____(90)\nturtle.done()',
      answers: ['lt'], hint: '左转的缩写' },
    { ask: '每画完一条边点一个大小 10 的点',
      code: 'import turtle\nfor i in range(4):\n    turtle.fd(100)\n    turtle.rt(90)\n    turtle.dot(____)\nturtle.done()',
      answers: ['10'], hint: '题目里写的 10' }
  ],

  program: {
    title: '绿线 4 号粗的正方形，每个角点一个点',
    note: '看重点：颜色和粗细写在循环外面，只设一次；循环里每次画一条边、转 90 度、再点一个点。四个点正好落在四个角上 —— 因为每点一次都在拐弯的地方。',
    code: 'import turtle\nturtle.color("green")\nturtle.width(4)\nfor i in range(4):\n    turtle.fd(100)\n    turtle.rt(90)\n    turtle.dot(12)\nturtle.done()'
  }
};
