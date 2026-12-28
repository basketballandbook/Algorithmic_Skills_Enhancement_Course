/* 第 9 课 · 点一点 —— 小鸭子 */
window.LESSON_09 = {
  id: 'L09',
  no: '第 9 课',
  title: '点一点',
  desc: 'dot / 原地盖一个点',
  animal: 'duck',

  teach: {
    pages: [
      {
        t: '除了线，还能盖点',
        p: [
          '海龟不只会画线，还能在画布上<b>盖一个实心圆点</b>。',
          '用 <code>turtle.dot(大小)</code>。',
          '点和线最大的不同：<b>点在原地盖，海龟一步都不走。</b>'
        ],
        demo: `<svg viewBox="0 0 320 100">
      <circle cx="70" cy="50" r="10" fill="#3f8a2f"/>
      <circle cx="150" cy="50" r="18" fill="#3f8a2f"/>
      <circle cx="238" cy="50" r="27" fill="#3f8a2f"/>
      <text x="52" y="94" font-size="11" font-weight="700" fill="#78907c">dot(20)</text>
      <text x="124" y="94" font-size="11" font-weight="700" fill="#78907c">dot(36)</text>
      <text x="206" y="94" font-size="11" font-weight="700" fill="#78907c">dot(54)</text>
    </svg>`,
        note: '数字越大，点越大'
      },
      {
        t: 'dot 里填的是「直径」',
        p: [
          '<code>turtle.dot(30)</code> 盖一个直径 30 的点。',
          '<b>这里是直径，不是半径</b> —— 圆的宽度就是 30。',
          '这一点和 <code>circle</code> 正好相反：<b>circle 填半径，dot 填直径。</b>这是最容易混的一对。'
        ],
        tip: '记法：dot「点」的宽度直接给（直径），circle「圈」的宽度给一半（半径）。'
      },
      {
        t: '点在原地盖，不走路',
        p: [
          '写 <code>dot(30)</code>，海龟<b>不动</b> —— 位置没变，方向没变，什么都不变，只是画布上多了一个圆点。',
          '所以想点一串，必须自己在两个点之间<b>挪一段</b>。',
          '套路是：<b>点一个 → 抬笔 → 挪一段 → 落笔 → 再点一个</b>。'
        ],
        tip: '不抬笔直接挪，点之间会连出一条线。'
      },
      {
        t: '颜色要写在 dot 前面',
        p: [
          '和画线一样：<b>先把笔换成想要的颜色，再盖点。</b>',
          '<code>color("red")</code> → <code>dot(30)</code>，出来的是红点。',
          '反过来写（先 dot 再 color），点还是原来的颜色，改不了。'
        ],
        tip: '颜色、粗细都只影响「之后」画的东西。'
      },
      {
        t: 'dot 和 circle 到底差在哪',
        p: [
          '<b>dot</b>：原地盖一个点，你给的是<b>直径</b>，海龟不动。',
          '<b>circle</b>：绕着走一圈，你给的是<b>半径</b>，海龟会移动。',
          '一句话：<b>dot 是「盖个印章」，circle 是「走一圈」。</b>'
        ],
        tip: '判断题最爱考「dot 里是半径还是直径」—— 是直径。'
      },
      {
        t: '为什么游戏里老用 dot',
        p: [
          '因为点<b>又简单又醒目</b>：一个数字就画完，还比 circle 快。',
          '后面的骰子点数、记分点、随机点、点击画的点，全是用 <code>dot</code> 做的。',
          '只要记住三件事：<b>直径、原地、颜色在前。</b>'
        ],
        tip: '想画一个圆环（空心），才用 circle；实心点一律用 dot。'
      }
    ]
  },

  walk: {
    lead: '这段程序十四行，画红、蓝、绿三个点排成一排。看起来长，其实是同一组动作重复三遍。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.color("red")\nturtle.dot(30)\nturtle.pu()\nturtle.fd(60)\nturtle.pd()\nturtle.color("blue")\nturtle.dot(30)\nturtle.pu()\nturtle.fd(60)\nturtle.pd()\nturtle.color("green")\nturtle.dot(30)\nturtle.done()',
        note: '结构是<b>「换色 → 点 → 抬笔走 60 → 落笔」重复三遍</b>，最后一遍不用再走。'
      },
      {
        t: '第 1~3 行：第一个红点',
        code: 'import turtle\nturtle.color("red")\nturtle.dot(30)',
        note: '<b>color 在前、dot 在后</b>，所以第一个点是红的。<code>dot(30)</code> 是直径 30 的点，海龟原地不动。'
      },
      {
        t: '第 4~6 行：抬笔挪到下一个位置',
        code: 'turtle.pu()\nturtle.fd(60)\nturtle.pd()',
        note: '「抬笔 → 走 60 → 落笔」是两点之间的标准搬家动作。<b>少了抬笔，两个点之间就会连出一条线。</b>',
        tip: '这一组在程序里出现了两次，一模一样。'
      },
      {
        t: '剩下三行：第三个绿点，收尾',
        code: 'turtle.color("green")\nturtle.dot(30)\nturtle.done()',
        note: '第三次换色、第三次盖点。因为已经是最后一个点，不用再挪位置了，直接 <code>done()</code> 停住窗口。'
      }
    ]
  },

  tf: [
    { q: '<code>turtle.dot(20)</code> 是盖一个大小 20 的点。', a: true,
      why: 'dot 就是盖点，括号里是大小。' },
    { q: '画一个点的时候，海龟会往前走一段。', a: false,
      why: '点在原地盖，海龟一步都不动。' },
    { q: '<code>turtle.dot(50)</code> 的比 <code>turtle.dot(10)</code> 的点大。', a: true,
      why: '数字越大点越大。' },
    { q: '想让点是蓝色的，颜色要写在 dot 后面。', a: false,
      why: '颜色要写在 dot 前面。写后面就影响下一次了。' },
    { q: 'dot 画出来的是实心圆，不是空心圈。', a: true,
      why: 'dot 盖出来是实心的。' },
    { q: '想点一串点，每点一个之后要抬笔走过去，再落笔。', a: true,
      why: '不抬笔就走，会拖出一条连线。' },
    { q: '<code>turtle.dot()</code> 括号里不写数字，也能盖出一个点。', a: true,
      why: '不写数字会用一个默认大小，能盖出来。不过写清楚更好。' },
    { q: '点在原地盖，所以海龟的位置不会变。', a: true,
      why: '这正是 dot 和 fd 最大的区别。' },
    { q: 'dot 和 circle 完全一样，画出来也是一个圆。', a: false,
      why: 'dot 是实心点，原地盖；circle 是画一圈线，海龟要绕一圈。' },
    { q: '点的大小可以用 width 改。', a: false,
      why: '改点的大小要写在 dot 的括号里。width 管的是线。' }
  ],

  mc: [
    { q: '想盖一个点，用哪一句？',
      opts: ['<code>turtle.dot(20)</code>', '<code>turtle.circle(20)</code>'], a: 0,
      why: 'dot 盖点，circle 画圆圈。' },
    { q: 'dot 括号里的数字越大，点会……',
      opts: ['越大', '越小'], a: 0,
      why: '那是点的大小。' },
    { q: '画点的时候，海龟会怎么样？',
      opts: ['往前走一段', '原地不动'], a: 1,
      why: '点在原地盖。' },
    { q: '想让点是红色的，颜色写在哪里？',
      opts: ['dot 后面', 'dot 前面'], a: 1,
      why: '先换色，再盖点。' },
    { q: 'dot 画出来的是什么形状？',
      opts: ['空心圈', '实心圆'], a: 1,
      why: 'dot 盖出来是实心的。' },
    { q: '想点一排点，每两个之间要做什么？',
      opts: ['抬笔走过去再落笔', '直接写很多次 dot'], a: 0,
      why: '不抬笔就走会拖线。' },
    { q: '下面哪个点更大？',
      opts: ['<code>dot(10)</code>', '<code>dot(40)</code>'], a: 1,
      why: '40 比 10 大。' },
    { q: '改“点的大小”和改“线的粗细”，用的是同一个词吗？',
      opts: ['不是，点的写在 dot 括号里', '是，都用 width'], a: 0,
      why: '点的大小在 dot 里写，width 管线。' },
    { q: '盖一个点用的词是哪个？',
      opts: ['point', 'dot'], a: 1,
      why: '就是 dot。' },
    { q: '先写 <code>color("blue")</code> 再写 <code>dot(20)</code>，这个点是什么颜色？',
      opts: ['黑色', '蓝色'], a: 1,
      why: '颜色写在前面就生效。' }
  ],

  fill: [
    { ask: '盖一个大小 10 的点',
      code: 'import turtle\nturtle.____(10)\nturtle.done()',
      answers: ['dot'], hint: '盖点那个词，三个字母' },
    { ask: '大小 30 的点',
      code: 'import turtle\nturtle.dot(____)\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '小一点，大小 5',
      code: 'import turtle\nturtle.dot(____)\nturtle.done()',
      answers: ['5'], hint: '题目里写的 5' },
    { ask: '大小 50 的大点',
      code: 'import turtle\nturtle.dot(____)\nturtle.done()',
      answers: ['50'], hint: '题目里写的 50' },
    { ask: '红色的点，大小 20',
      code: 'import turtle\nturtle.color("red")\nturtle.dot(____)\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '点一个，挪 50 步，再点一个一样大的',
      code: 'import turtle\nturtle.dot(15)\nturtle.pu()\nturtle.fd(50)\nturtle.pd()\nturtle.dot(____)\nturtle.done()',
      answers: ['15'], hint: '和第一个一样大' },
    { ask: '每两个点之间隔 40 步，一共点三个',
      code: 'import turtle\nturtle.dot(10)\nturtle.pu()\nturtle.fd(40)\nturtle.pd()\nturtle.dot(10)\nturtle.pu()\nturtle.fd(40)\nturtle.pd()\nturtle.dot(____)\nturtle.done()',
      answers: ['10'], hint: '和前两个一样大' },
    { ask: '先小后大：5 号之后点一个 15 号',
      code: 'import turtle\nturtle.dot(5)\nturtle.pu()\nturtle.fd(50)\nturtle.pd()\nturtle.dot(____)\nturtle.done()',
      answers: ['15'], hint: '题目里写的 15' },
    { ask: '先红点，再蓝点',
      code: 'import turtle\nturtle.color("red")\nturtle.dot(20)\nturtle.pu()\nturtle.fd(60)\nturtle.pd()\nturtle.color("____")\nturtle.dot(20)\nturtle.done()',
      answers: ['blue'], hint: '蓝色的英文' },
    { ask: '最后再挪 30 步，好点第四个点',
      code: 'import turtle\nturtle.dot(10)\nturtle.pu()\nturtle.fd(30)\nturtle.pd()\nturtle.dot(10)\nturtle.pu()\nturtle.fd(30)\nturtle.pd()\nturtle.dot(10)\nturtle.pu()\nturtle.fd(____)\nturtle.pd()\nturtle.dot(10)\nturtle.done()',
      answers: ['30'], hint: '和前两段一样远' }
  ],

  program: {
    title: '红、蓝、绿三个点，排成一排',
    note: '看重点：每次盖点之前都先换颜色，每次挪位置之前都先抬笔。两句配合，才有三个分开的彩色点。',
    code: 'import turtle\nturtle.color("red")\nturtle.dot(30)\nturtle.pu()\nturtle.fd(60)\nturtle.pd()\nturtle.color("blue")\nturtle.dot(30)\nturtle.pu()\nturtle.fd(60)\nturtle.pd()\nturtle.color("green")\nturtle.dot(30)\nturtle.done()'
  }
};
