/* 第 12 课 · 把图形涂满 —— 小鹿 */
window.LESSON_12 = {
  id: 'L12',
  no: '第 12 课',
  title: '把图形涂满',
  desc: 'begin_fill / end_fill',
  animal: 'deer',

  teach: {
    pages: [
      {
        t: '画出来都是空心的',
        p: [
          '前面画的正方形、圆，都只有一条轮廓线 —— <b>里面是空的</b>。',
          '能不能像涂色书一样把它涂满？能，需要两句配合：<code>begin_fill()</code> 和 <code>end_fill()</code>。',
          '它们像一对括号：<b>中间的图形，全被涂上颜色。</b>'
        ],
        demo: `<svg viewBox="0 0 320 110">
      <rect x="30" y="24" width="70" height="70" fill="none" stroke="#3f8a2f" stroke-width="4"/>
      <text x="34" y="108" font-size="10.5" font-weight="700" fill="#78907c">空心</text>
      <rect x="170" y="24" width="70" height="70" fill="#f0a020" stroke="#3f8a2f" stroke-width="4"/>
      <text x="174" y="108" font-size="10.5" font-weight="700" fill="#78907c">涂满</text>
    </svg>`,
        note: '同一个正方形，右边加了 begin_fill / end_fill 就变成实心'
      },
      {
        t: '两句分工：开始涂 / 涂到这里',
        p: [
          '<code>turtle.begin_fill()</code> —— <b>开始涂</b>，从这儿起记下你画的路线。',
          '<code>turtle.end_fill()</code> —— <b>涂到这里</b>，把中间围住的区域全部填色。',
          '两句必须<b>成对出现</b>，单独一句是没用的。'
        ],
        tip: '记法：begin 是开始，end 是结束，两个都得写。'
      },
      {
        t: '顺序：颜色 → begin_fill → 画 → end_fill',
        p: [
          '完整的四步：',
          '<b>① <code>color("orange")</code></b> —— 先定颜色（它同时也是填充色）',
          '<b>② <code>begin_fill()</code></b> —— 开始记路线',
          '<b>③ 画图形</b> —— 走、转，把形状围出来',
          '<b>④ <code>end_fill()</code></b> —— 填色',
          '颜色一定要在最前面，否则填出来是默认的黑色。'
        ],
        tip: '填充色和线色是同一个颜色，改 color 两个都变。'
      },
      {
        t: '坑：图形要「围起来」',
        p: [
          '填充的原理是「把这条路围住的区域涂满」。',
          '所以<b>图形必须闭合</b> —— 画正方形要把四条边走完，画三角形要把三条边走完。',
          '如果只画了三条边就 end_fill，它会把「缺口」直接连起来填，涂出来就是一块歪七扭八的形状。'
        ],
        tip: '涂出来难看，八成是图形没走完就 end_fill 了。'
      },
      {
        t: '忘了 end_fill 会怎样',
        p: [
          '程序<b>不会报错</b>，但<b>一点颜色都填不上</b> —— 你只会看到空心的线。',
          '这是典型的「不报错的错」：程序跑得好好的，结果就是不对。',
          '所以画完发现「怎么没颜色」，先查两件事：<b>begin_fill 写了吗？end_fill 写了吗？</b>'
        ],
        tip: '两个 fill 都要有，缺一个就填不上。'
      },
      {
        t: '什么图形都能填',
        p: [
          '正方形、三角形、圆、星星、多边形 —— 只要是<b>闭合</b>的，都能填。',
          '后面几课里的大奖杯、笑脸的脸、房子的墙，都是用这一对命令涂出来的。',
          '连 <code>circle(80)</code> 画的圆也能填 —— 它本来就是闭合的。'
        ],
        tip: '圆不用手动闭合，它自己就是个整圈。'
      }
    ]
  },

  walk: {
    lead: '这段程序十四行，画一个涂满橙色的正方形。多出来的两句就是 begin_fill 和 end_fill。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.color("orange")\nturtle.begin_fill()\nturtle.fd(120)\nturtle.rt(90)\nturtle.fd(120)\nturtle.rt(90)\nturtle.fd(120)\nturtle.rt(90)\nturtle.fd(120)\nturtle.rt(90)\nturtle.end_fill()\nturtle.done()',
        note: '结构是<b>「设颜色 → 开始涂 → 画四条边 → 结束涂」</b>。中间八行还是那个「走+转」重复四次。'
      },
      {
        t: '第 1~3 行：定颜色，开始涂',
        code: 'import turtle\nturtle.color("orange")\nturtle.begin_fill()',
        note: '<b>color 必须在 begin_fill 之前或同时</b> —— 填充用的是当前的颜色。<code>begin_fill()</code> 只是打个记号：从现在起，我画的路线都要记住。'
      },
      {
        t: '第 4~11 行：把正方形走完',
        code: 'turtle.fd(120)\nturtle.rt(90)',
        note: '这一组重复四次，把四条边走完，<b>图形正好闭合</b>。填充要的就是这个闭合的区域。',
        tip: '少走一条边，填出来的形状会多出一块三角形。'
      },
      {
        t: '第 12、13 行：结束涂色，收尾',
        code: 'turtle.end_fill()\nturtle.done()',
        note: '<code>end_fill()</code> 一执行，中间围住的区域立刻被涂上橙色。<b>然后</b>才 <code>done()</code> —— 顺序反了（先 done）就涂不上了。'
      }
    ]
  },

  tf: [
    { q: '<code>turtle.begin_fill()</code> 是“开始涂颜色”。', a: true,
      why: 'begin 是开始，fill 是涂满。' },
    { q: '只写 <code>begin_fill()</code> 不写 <code>end_fill()</code>，图形也能涂满。', a: false,
      why: '两句要配成一对，少了 end_fill 就不涂。' },
    { q: '顺序应该是：颜色 → begin_fill → 画图 → end_fill。', a: true,
      why: '先把颜色定好，再开始涂，画完再收尾。' },
    { q: '<code>end_fill()</code> 要写在画图形的前面。', a: false,
      why: 'end 是结束，当然写在画完之后。' },
    { q: '涂色之前要先写 <code>color("red")</code>，涂出来才是红的。', a: true,
      why: '涂的颜色就是当时设定的颜色。' },
    { q: '空心圆和实心圆，用同样的代码就能画出来。', a: false,
      why: '实心要加 begin_fill 和 end_fill 两句。' },
    { q: '图形必须是“围起来”的，涂色才好看。', a: true,
      why: '开口的图形涂出来会是一块奇怪的形状。' },
    { q: '<code>begin_fill()</code> 后面不写 <code>color()</code>，涂出来是黑色的。', a: true,
      why: '没换颜色就是默认的黑色。' },
    { q: '一个 begin_fill 和 end_fill 中间，可以画好几个图形，会一起被涂上。', a: true,
      why: '中间画的东西都算在这一个填充区域里。' },
    { q: '<code>end_fill()</code> 括号里要填颜色名。', a: false,
      why: '括号里什么都不用填。' }
  ],

  mc: [
    { q: '想把图形涂满颜色，需要哪两句配合？',
      opts: ['<code>begin_fill()</code> 和 <code>end_fill()</code>', '<code>color()</code> 和 <code>width()</code>'], a: 0,
      why: '一句开始涂，一句结束涂。' },
    { q: '正确的顺序是哪一个？',
      opts: ['begin_fill → 画图 → end_fill', 'end_fill → 画图 → begin_fill'], a: 0,
      why: '先开始，再画，最后收尾。' },
    { q: '只写 <code>begin_fill()</code> 忘了 <code>end_fill()</code>，会怎样？',
      opts: ['图形会变成黑色', '图形涂不上色'], a: 1,
      why: '两句要配对，缺一句就不涂。' },
    { q: '想让涂出来的颜色是红色，<code>color("red")</code> 写在哪里？',
      opts: ['写在 end_fill 后面', '写在 begin_fill 前面'], a: 1,
      why: '先定颜色，再开始涂。' },
    { q: '下面哪一个画出来是实心的？',
      opts: ['只有轮廓的', '加了 begin_fill 和 end_fill 的'], a: 1,
      why: '加了两句才会涂满。' },
    { q: '涂色对图形有什么要求？',
      opts: ['要围起来，不能开口', '什么样的都行'], a: 0,
      why: '开口的图形涂出来是一块奇怪的形状。' },
    { q: '<code>end_fill()</code> 括号里写什么？',
      opts: ['要写颜色名', '什么都不用写'], a: 1,
      why: '括号是空的。' },
    { q: '<code>begin_fill()</code> 写在哪？',
      opts: ['画图形之前', '画图形之后'], a: 0,
      why: '先开始涂，再画。' },
    { q: '没写 <code>color()</code> 就涂色，涂出来是什么颜色？',
      opts: ['白色', '黑色'], a: 1,
      why: '默认是黑色。' },
    { q: '画一个实心圆，代码里除了 circle 还要有哪两句？',
      opts: ['<code>begin_fill()</code> 和 <code>end_fill()</code>', '<code>pu()</code> 和 <code>pd()</code>'], a: 0,
      why: '涂满靠的是这两句。' }
  ],

  fill: [
    { ask: '红色的实心三角形，最后要收尾',
      code: 'import turtle\nturtle.color("red")\nturtle.begin_fill()\nturtle.fd(100)\nturtle.rt(120)\nturtle.fd(100)\nturtle.rt(120)\nturtle.fd(100)\nturtle.____()\nturtle.done()',
      answers: ['end_fill'], hint: '结束涂色的那句，八个字母加下划线' },
    { ask: '蓝色的实心圆',
      code: 'import turtle\nturtle.color("blue")\nturtle.____()\nturtle.circle(50)\nturtle.end_fill()\nturtle.done()',
      answers: ['begin_fill'], hint: '开始涂色的那句' },
    { ask: '绿色的实心正方形，最后一条边多长',
      code: 'import turtle\nturtle.color("green")\nturtle.begin_fill()\nturtle.fd(100)\nturtle.rt(90)\nturtle.fd(100)\nturtle.rt(90)\nturtle.fd(100)\nturtle.rt(90)\nturtle.fd(____)\nturtle.end_fill()\nturtle.done()',
      answers: ['100'], hint: '正方形的边长都一样' },
    { ask: '黄色的实心圆',
      code: 'import turtle\nturtle.color("____")\nturtle.begin_fill()\nturtle.circle(60)\nturtle.end_fill()\nturtle.done()',
      answers: ['yellow'], hint: '黄色的英文' },
    { ask: '三边一样长的实心三角形，每次转 120 度',
      code: 'import turtle\nturtle.color("purple")\nturtle.begin_fill()\nturtle.fd(120)\nturtle.rt(120)\nturtle.fd(120)\nturtle.rt(120)\nturtle.fd(____)\nturtle.end_fill()\nturtle.done()',
      answers: ['120'], hint: '和前两条边一样长' },
    { ask: '一个红一个蓝，大小一样',
      code: 'import turtle\nturtle.color("red")\nturtle.begin_fill()\nturtle.circle(30)\nturtle.end_fill()\nturtle.pu()\nturtle.fd(100)\nturtle.pd()\nturtle.color("blue")\nturtle.begin_fill()\nturtle.circle(____)\nturtle.end_fill()\nturtle.done()',
      answers: ['30'], hint: '和红圆一样大' },
    { ask: '左边空心圆，右边实心圆',
      code: 'import turtle\nturtle.circle(40)\nturtle.pu()\nturtle.fd(120)\nturtle.pd()\nturtle.color("orange")\nturtle.____()\nturtle.circle(40)\nturtle.end_fill()\nturtle.done()',
      answers: ['begin_fill'], hint: '开始涂色的那句' },
    { ask: '粉色的实心正方形',
      code: 'import turtle\nturtle.color("pink")\nturtle.begin_fill()\nturtle.fd(80)\nturtle.rt(90)\nturtle.fd(____)\nturtle.rt(90)\nturtle.fd(80)\nturtle.rt(90)\nturtle.fd(80)\nturtle.end_fill()\nturtle.done()',
      answers: ['80'], hint: '正方形的边长都一样' },
    { ask: '半径 100 的实心圆',
      code: 'import turtle\nturtle.color("yellow")\nturtle.begin_fill()\nturtle.circle(____)\nturtle.end_fill()\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '涂完要结束',
      code: 'import turtle\nturtle.color("green")\nturtle.begin_fill()\nturtle.circle(50)\nturtle.____()\nturtle.done()',
      answers: ['end_fill'], hint: '结束涂色的那句' }
  ],

  program: {
    title: '一个涂满橙色的正方形',
    note: '看重点：颜色在前，begin_fill 在画之前，end_fill 在画完之后。四方都走完、图形围起来了，颜色才涂得满。',
    code: 'import turtle\nturtle.color("orange")\nturtle.begin_fill()\nturtle.fd(120)\nturtle.rt(90)\nturtle.fd(120)\nturtle.rt(90)\nturtle.fd(120)\nturtle.rt(90)\nturtle.fd(120)\nturtle.rt(90)\nturtle.end_fill()\nturtle.done()'
  }
};
