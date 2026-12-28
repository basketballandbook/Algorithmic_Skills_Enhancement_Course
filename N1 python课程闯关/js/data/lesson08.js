/* 第 8 课 · 画一个圆 —— 小青蛙 */
window.LESSON_08 = {
  id: 'L08',
  no: '第 8 课',
  title: '画一个圆',
  desc: 'circle / 半径和角度',
  animal: 'frog',

  teach: {
    pages: [
      {
        t: '直线会了，圆呢？',
        p: [
          '前面画的都是直线 —— 因为海龟只会「朝一个方向一直走」。',
          '要画圆，不能靠转弯拼出来，海龟有专门的命令：<code>turtle.circle()</code>。',
          '括号里填一个数字，就是圆的<b>半径</b>。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <circle cx="86" cy="58" r="40" fill="none" stroke="#3f8a2f" stroke-width="5"/>
      <circle cx="86" cy="58" r="4" fill="#4f8f2f"/>
      <text x="62" y="108" font-size="11" font-weight="700" fill="#78907c">circle(40)</text>
      <circle cx="232" cy="58" r="24" fill="none" stroke="#3e9cd6" stroke-width="5"/>
      <text x="208" y="108" font-size="11" font-weight="700" fill="#78907c">circle(24)</text>
    </svg>`,
        note: '半径越大，圆越大'
      },
      {
        t: 'circle(半径)：数字越大，圆越大',
        p: [
          '<code>turtle.circle(40)</code> 画一个半径 40 的圆。改成 80 就大一倍。',
          '<b>注意 circle 里是「半径」，不是直径。</b>半径 40，圆的宽度就是 80。',
          '（这一点和 <code>dot</code> 不一样 —— dot 里填的是直径，下一课会讲。）'
        ],
        tip: 'circle 填半径，dot 填直径，别混。'
      },
      {
        t: '只画一段：circle(半径, 角度)',
        p: [
          '加第二个数字，就能只画一段弧：<code>turtle.circle(40, 180)</code>。',
          '<b>不写角度 = 360 度整圈</b>；180 = 半圆；90 = 四分之一圆。',
          '课里的笑脸、哭脸，嘴巴就是用 <code>circle(60, 120)</code> 画的。'
        ],
        tip: '角度写 180 就是半个圆，写 90 就是四分之一的弯。'
      },
      {
        t: '它是绕着哪儿画的？',
        p: [
          '海龟不是站在圆心上画 —— 它<b>站在圆周上</b>，绕着<b>自己的左边</b>转一圈。',
          '所以画完一个整圆，海龟<b>正好回到出发点，方向也变回原样</b>。',
          '这一点很实用：画完圆之后，你可以直接接着画别的，不用「回家」。'
        ],
        tip: '圆心在海龟左边，离它「半径」那么远。'
      },
      {
        t: '画两个圆之间要抬笔',
        p: [
          '画完第一个圆，想画第二个 —— 直接走 120 步的话，<b>会留下一条横线</b>。',
          '正确写法：<code>pu()</code> → <code>fd(120)</code> → <code>pd()</code> → 再画圆。',
          '这是**画分离图形的标准套路**，后面每一课都用。'
        ],
        tip: '两个图形之间一定记得「抬笔 → 走 → 落笔」。'
      },
      {
        t: '圆能拼出很多东西',
        p: [
          '画一个整圆 → 太阳、脸、眼睛（配 dot）。',
          '画半圆 → 拱门、彩虹、拱桥。',
          '画两个四分之一 → 花瓣、叶子。',
          '后面几课的笑脸、烟花、奖杯装饰，都是 circle 换不同的半径和角度拼出来的。'
        ],
        tip: '先把 circle(40) 和 circle(40, 90) 各跑一遍，看看差别。'
      }
    ]
  },

  walk: {
    lead: '这段程序七行：画一个圆，抬笔搬家，再画一个圆。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.circle(40)\nturtle.pu()\nturtle.fd(120)\nturtle.pd()\nturtle.circle(40)\nturtle.done()',
        note: '三段：<b>画第一个圆 → 抬笔过去 → 画第二个圆</b>。'
      },
      {
        t: '第 1、2 行：第一个圆',
        code: 'import turtle\nturtle.circle(40)',
        note: '半径 40 的整圆（因为没写第二个数字，默认 360 度）。画完海龟回到起点，方向还是朝右。'
      },
      {
        t: '第 3~5 行：抬笔搬家',
        code: 'turtle.pu()\nturtle.fd(120)\nturtle.pd()',
        note: '这三句是全课的关键：<b>抬笔 → 走 120 → 落笔。</b>不抬笔的话，两个圆之间会多出一条横向的连线，画面上就变成「哑铃」了。',
        tip: '删掉中间的 pu() 跑一次，你就明白为什么必须要它。'
      },
      {
        t: '第 6、7 行：第二个圆，收尾',
        code: 'turtle.circle(40)\nturtle.done()',
        note: '在挪过去的新位置画第二个同样大小的圆，最后 done() 停住窗口。'
      }
    ]
  },

  tf: [
    { q: '<code>turtle.circle(50)</code> 画一个半径 50 的圆。', a: true,
      why: '括号里就是半径。' },
    { q: '<code>turtle.circle(100)</code> 画的圆，比 <code>circle(50)</code> 更大。', a: true,
      why: '半径越大，圆越大。' },
    { q: '<code>turtle.circle(60, 180)</code> 画的是半个圆。', a: true,
      why: '180 度是半个圈。' },
    { q: '<code>turtle.circle(60, 90)</code> 画的是四分之一圆。', a: true,
      why: '90 度是四分之一圈。' },
    { q: 'circle 括号里不写角度，就画不出东西。', a: false,
      why: '不写角度就是 360 度，画一个整圆。' },
    { q: '角度写 90 画出来的弧，比角度写 270 画的更长。', a: false,
      why: '反了。同一半径下角度越大弧越长，270 度比 90 度长。' },
    { q: 'circle 括号里的数字是“直径”。', a: false,
      why: '是半径。半径 = 直径的一半。' },
    { q: '画圆的时候，海龟会离开它原来站的地方，停在很远的地方。', a: false,
      why: '画完一整圈，海龟回到出发点。' },
    { q: '画完一个圆，可以用 <code>pu()</code> 抬笔挪远，再画第二个。', a: true,
      why: '不抬笔直接走，会拖出一条连线。' },
    { q: '<code>turtle.circle(-50)</code> 会画到另一边去。', a: true,
      why: '半径写负数，海龟就绕右边画。这也是 turtle 允许的。' }
  ],

  mc: [
    { q: '想画一个圆，用哪一句？',
      opts: ['<code>turtle.circle(50)</code>', '<code>turtle.dot(50)</code>'], a: 0,
      why: 'circle 画圆，dot 是画一个实心点。' },
    { q: '括号里的数字越大，圆会……',
      opts: ['越小', '越大'], a: 1,
      why: '那是半径，越大圆越大。' },
    { q: '想只画半个圆，写哪个角度？',
      opts: ['180', '90'], a: 0,
      why: '180 度是半圈。' },
    { q: '想只画四分之一圆，写哪个角度？',
      opts: ['180', '90'], a: 1,
      why: '90 度是四分之一圈。' },
    { q: 'circle 括号里不写角度，会画什么？',
      opts: ['画不出东西', '一个整圆'], a: 1,
      why: '默认就是 360 度。' },
    { q: '<code>circle(100)</code> 和 <code>circle(50)</code> 哪个圆大？',
      opts: ['<code>circle(100)</code>', '<code>circle(50)</code>'], a: 0,
      why: '半径 100 更大。' },
    { q: 'circle 括号里的数字是什么？',
      opts: ['直径', '半径'], a: 1,
      why: '是半径。' },
    { q: '画完一个圆，想换个地方再画一个，中间要写什么？',
      opts: ['<code>pu()</code> 和 <code>pd()</code>', '什么都不用写'], a: 0,
      why: '不抬笔，走过去会拖一条线。' },
    { q: '想画一条比较长的弧，角度写哪个？',
      opts: ['270', '90'], a: 0,
      why: '270 度比 90 度长得多。' },
    { q: '画圆用的词是哪个？',
      opts: ['circle', 'round'], a: 0,
      why: '就是 circle。' }
  ],

  fill: [
    { ask: '画一个半径 50 的圆',
      code: 'import turtle\nturtle.____(50)\nturtle.done()',
      answers: ['circle'], hint: '画圆的那个词，六个字母' },
    { ask: '半径 100',
      code: 'import turtle\nturtle.circle(____)\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '半径 20 的小圆',
      code: 'import turtle\nturtle.circle(____)\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '画一个红色的圆，半径 60',
      code: 'import turtle\nturtle.color("red")\nturtle.circle(____)\nturtle.done()',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '画一个，抬笔挪远，再画一个一样大的',
      code: 'import turtle\nturtle.circle(40)\nturtle.pu()\nturtle.fd(100)\nturtle.pd()\nturtle.circle(____)\nturtle.done()',
      answers: ['40'], hint: '和第一个一样大' },
    { ask: '只画一半',
      code: 'import turtle\nturtle.circle(60, ____)\nturtle.done()',
      answers: ['180'], hint: '半个圈是多少度' },
    { ask: '只画四分之一',
      code: 'import turtle\nturtle.circle(80, ____)\nturtle.done()',
      answers: ['90'], hint: '直角是多少度' },
    { ask: '先画圆，抬笔走远，再画一条线',
      code: 'import turtle\nturtle.circle(50)\nturtle.pu()\nturtle.fd(100)\nturtle.pd()\nturtle.fd(____)\nturtle.done()',
      answers: ['80'], hint: '题目里写的 80' },
    { ask: '先画一条 80 的线，再接一个半径 30 的圆',
      code: 'import turtle\nturtle.fd(80)\nturtle.circle(____)\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '画一个半径 200 的大圆',
      code: 'import turtle\nturtle.circle(____)\nturtle.done()',
      answers: ['200'], hint: '题目里写的 200' }
  ],

  program: {
    title: '一个圆，抬笔挪过去，再来一个圆',
    note: '看重点：中间那句 pu() 让海龟“搬家”时不画线。要是忘了 pu，两个圆之间就会多出一条横线。',
    code: 'import turtle\nturtle.circle(40)\nturtle.pu()\nturtle.fd(120)\nturtle.pd()\nturtle.circle(40)\nturtle.done()'
  }
};
