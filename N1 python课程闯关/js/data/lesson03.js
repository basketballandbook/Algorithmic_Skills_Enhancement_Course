/* 第 3 课 · 学会拐弯 —— 小猫咪 */
window.LESSON_03 = {
  id: 'L03',
  no: '第 3 课',
  title: '学会拐弯',
  desc: 'rt / lt / 角度',
  animal: 'cat',

  teach: {
    pages: [
      {
        t: '会走还得会拐弯',
        p: [
          '只会往前和往后，画出来的永远是一条直线。想画方块、画星星、画房子，就得学会<b>拐弯</b>。',
          '拐弯用两个命令：<b><code>turtle.rt(度数)</code></b> 右转，<b><code>turtle.lt(度数)</code></b> 左转。',
          '<b>rt</b> 是 right，<b>lt</b> 是 left。括号里写转多少度。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <line x1="30" y1="80" x2="250" y2="80" stroke="#cfe3c6" stroke-width="3" stroke-dasharray="7 9"/>
      <line x1="250" y1="80" x2="250" y2="18" stroke="#cfe3c6" stroke-width="3" stroke-dasharray="7 9"/>
      <path class="draw" pathLength="100" d="M30 80 H230"/>
      <path class="draw d2" pathLength="100" d="M230 80 V28"/>
      <circle cx="30" cy="80" r="8" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <path d="M230 80 m-24 0 a24 24 0 0 1 24 -24" fill="none" stroke="#e8a600" stroke-width="3.5"/>
      <text x="192" y="98" font-size="12" font-weight="700" fill="#b37f00">rt(90)</text>
    </svg>`,
        note: '走一段、右转 90 度、再走一段 —— 就成了一个直角'
      },
      {
        t: 'rt 和 lt：往哪边转',
        p: [
          '<code>rt(90)</code> 是<b>顺时针</b>转 90 度（从海龟的视角是往右拐）。',
          '<code>lt(90)</code> 是<b>逆时针</b>转 90 度（往左拐）。',
          '海龟一开始朝右。向右转 90 度，它就朝下了；向左转 90 度，它就朝上了。<b>转的方向反了，画出来的图形就是镜像的。</b>'
        ],
        tip: '记不住就看缩写：rt = right（右），lt = left（左）。'
      },
      {
        t: '最容易错的：转弯不走路',
        p: [
          '这是全册最重要的一个坑 —— <b>转命令只改方向，海龟一步都不动</b>。',
          '它不挪位置，也不画线。你写 <code>turtle.rt(90)</code>，画布上什么都不会多出来。',
          '所以想画一个直角，必须写三句：<b>走 → 转 → 走</b>。只写「转」是画不出线的。'
        ],
        tip: '转弯是「原地转身」，不是在「走弯路」。'
      },
      {
        t: '度数怎么算？',
        p: [
          '一圈是 <b>360 度</b>。记住三个常用的：',
          '<b>90 度</b> = 直角（转弯后和原来成直角）　　　<b>180 度</b> = 掉头（往回走）',
          '<b>270 度</b> = 往另一边转 90 度（和 rt(90) 结果差 180）',
          '写 <code>rt(360)</code> 等于没转 —— 转了一整圈又回来了。'
        ],
        tip: '90、180、360 这三个数字，后面每一课都在用。'
      },
      {
        t: '画正方形：走 + 转，重复四次',
        p: [
          '正方形有四条一样长的边，每个角都是直角。所以：',
          '<b>往前走 120 → 右转 90 度 → 再走 120 → 再右转 90 度……</b> 重复四次。',
          '为什么正好回到起点？因为四次转了 <b>4 × 90 = 360 度</b>，方向转了一整圈，正好回到最初的朝向。'
        ],
        tip: '四边形转四次 90 度 = 360 度，图形才会「合上」。三角形就转三次 120 度。'
      },
      {
        t: '转弯和走路配合起来的套路',
        p: [
          '画任何多边形都是同一个套路：<b>「走一段，转一个外角」，重复 N 次</b>。',
          '转的角度 = <b>360 ÷ 边数</b>：正方形 90 度、三角形 120 度、五边形 72 度。',
          '下一课你会学到 <code>for</code> 循环 —— 到时候这四个「走+转」可以压缩成三行代码。'
        ],
        tip: '先用手写四遍跑通，再用循环简化，是最好的顺序。'
      }
    ]
  },

  walk: {
    lead: '这段程序有 12 行，但你只要看懂其中两句 —— 因为有一组句子被重复抄了四次。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.fd(120)\nturtle.rt(90)\nturtle.fd(120)\nturtle.rt(90)\nturtle.fd(120)\nturtle.rt(90)\nturtle.fd(120)\nturtle.rt(90)\nturtle.done()',
        note: '一眼看去很长，其实<b>中间八行就是同一组句子抄了四遍</b>。我们拆开看。',
        tip: '下一课会教你怎么把「抄四遍」变成「循环四次」。'
      },
      {
        t: '第 1 行：打开工具箱',
        code: 'import turtle',
        note: '老规矩，先把海龟工具拿来。这一句永远在最前面。'
      },
      {
        t: '中间八行：走一步、转一下，重复四次',
        code: 'turtle.fd(120)\nturtle.rt(90)',
        note: '这两句是一组：<b>先走 120 步画一条边，再右转 90 度改变方向</b>。整段程序把这一组抄了四遍，于是画出了四条边。',
        tip: '注意「转」这一句不画线 —— 画线的是 fd。'
      },
      {
        t: '最后一行：收尾',
        code: 'turtle.done()',
        note: '停住窗口。另外注意：四次 rt(90) 加起来正好 360 度，<b>所以海龟画完时朝的方向和出发时一样，都是朝右</b> —— 这个「转满一圈」的现象，就是图形能合上的原因。',
        tip: '把最后一次 rt(90) 删掉试试：正方形还是那个正方形，但海龟的朝向会变。'
      }
    ]
  },

  tf: [
    { q: '<code>turtle.rt(90)</code> 是让海龟向右转 90 度。', a: true,
      why: 'rt 是 right，右转。' },
    { q: '只写一句 <code>turtle.rt(90)</code>，海龟会在原地画出一条线。', a: false,
      why: '转弯不走路，只改方向，什么线也不会画。' },
    { q: '<code>turtle.lt(180)</code> 就是掉头。', a: true,
      why: '180 度是半个圈，正好转过来对着相反方向。' },
    { q: '先右转 90 度，再左转 90 度，一共转了 180 度。', a: false,
      why: '一个往右一个往左，正好抵消，回到原来的方向，等于转了 0 度。' },
    { q: '<code>turtle.rt(90)</code> 和 <code>turtle.lt(90)</code> 转完朝着同一个方向。', a: false,
      why: '一个往右一个往左，转完朝着相反的方向。' },
    { q: '转弯的时候，海龟会顺便往前走一段。', a: false,
      why: '转弯不走路。想走还得单独写一句 fd。' },
    { q: '转一圈是 360 度。', a: true,
      why: '一整圈 360 度，回到原来的方向。' },
    { q: 'lt 是 right 的缩写。', a: false,
      why: 'lt 是 left（左），right 是 rt。' },
    { q: '想画一个正方形，要“走一段、转 90 度”重复四次。', a: true,
      why: '四条边、四个直角，转四次正好回到原方向。' },
    { q: '右转 90 度之后，原来朝右的海龟变成朝下。', a: true,
      why: '向右转四分之一圈，方向就从上往下转了一位。' }
  ],

  mc: [
    { q: '想让海龟向右转 90 度，用哪一句？',
      opts: ['<code>turtle.rt(90)</code>', '<code>turtle.lt(90)</code>'], a: 0,
      why: 'rt 是右转。' },
    { q: 'rt 是哪个英文词的缩写？',
      opts: ['left', 'right'], a: 1,
      why: 'right 是右，left 才是 lt。' },
    { q: '只写 <code>rt(90)</code> 不写 fd，屏幕上会多出线吗？',
      opts: ['不会，只是改变方向', '会画出一条短线'], a: 0,
      why: '转弯不走路，不会留下线。' },
    { q: '想画一个正方形，每走完一条边要转多少度？',
      opts: ['90 度', '180 度'], a: 0,
      why: '正方形的角是直角，90 度。' },
    { q: '想让海龟掉头（转过来朝相反方向），转多少度？',
      opts: ['360 度', '180 度'], a: 1,
      why: '180 度是半个圈，正好掉头。' },
    { q: '转一整圈是多少度？',
      opts: ['180 度', '360 度'], a: 1,
      why: '一整圈 360 度。' },
    { q: '下面哪一句是左转 45 度？',
      opts: ['<code>turtle.rt(45)</code>', '<code>turtle.lt(45)</code>'], a: 1,
      why: 'lt 才是左转。' },
    { q: '走 100 步、右转 90 度、再走 100 步，画出来是什么样？',
      opts: ['一个直角', '一条直线'], a: 0,
      why: '中间拐了弯，所以是折线，一个直角。' },
    { q: 'lt 是哪个英文词的缩写？',
      opts: ['right', 'left'], a: 1,
      why: 'left 是左。' },
    { q: '先 <code>rt(90)</code> 再 <code>lt(90)</code>，海龟最后朝哪边？',
      opts: ['和原来相反的方向', '和原来一样的方向'], a: 1,
      why: '一右一左抵消了，方向没变。' }
  ],

  fill: [
    { ask: '向右转 90 度',
      code: 'import turtle\nturtle.____(90)\nturtle.done()',
      answers: ['rt', 'right'], hint: '右转的缩写，两个字母' },
    { ask: '向左转 45 度',
      code: 'import turtle\nturtle.____(45)\nturtle.done()',
      answers: ['lt', 'left'], hint: '左转的缩写，两个字母' },
    { ask: '掉头（转半圈）',
      code: 'import turtle\nturtle.lt(____)\nturtle.done()',
      answers: ['180'], hint: '半个圈是多少度' },
    { ask: '先走 100 步，右转，再走 100 步，画一个直角',
      code: 'import turtle\nturtle.fd(100)\nturtle.rt(____)\nturtle.fd(100)\nturtle.done()',
      answers: ['90'], hint: '直角是 90 度' },
    { ask: '转一整圈',
      code: 'import turtle\nturtle.rt(____)\nturtle.done()',
      answers: ['360'], hint: '一圈是 360 度' },
    { ask: '向右转 45 度',
      code: 'import turtle\nturtle.rt(____)\nturtle.done()',
      answers: ['45'], hint: '题目里写的 45' },
    { ask: '正方形：已经画了三条边，最后再转一次就回到了起点',
      code: 'import turtle\nturtle.fd(80)\nturtle.rt(90)\nturtle.fd(80)\nturtle.rt(90)\nturtle.fd(80)\nturtle.rt(____)\nturtle.done()',
      answers: ['90'], hint: '每条边之后都转 90 度' },
    { ask: '走 100 步，向左转 90 度，再走 100 步',
      code: 'import turtle\nturtle.fd(100)\nturtle.____(90)\nturtle.fd(100)\nturtle.done()',
      answers: ['lt', 'left'], hint: '题目说的是左转' },
    { ask: '掉头之后往前走 60 步',
      code: 'import turtle\nturtle.rt(180)\nturtle.____(60)\nturtle.done()',
      answers: ['fd', 'forward'], hint: '往前走' },
    { ask: '分三次右转 120 度，正好转一圈回到原方向',
      code: 'import turtle\nturtle.rt(120)\nturtle.rt(120)\nturtle.rt(____)\nturtle.done()',
      answers: ['120'], hint: '三次加起来要是 360' }
  ],

  program: {
    title: '走一段、转 90 度，重复四次 —— 一个正方形',
    note: '重点：转弯本身不画线，是"走"在画线；四次转完，方向也回到原样。海龟从屏幕正中出发往右走，所以正方形落在中偏右下 —— 你在 IDLE 里跑，位置一模一样。',
    code: 'import turtle\nturtle.fd(120)\nturtle.rt(90)\nturtle.fd(120)\nturtle.rt(90)\nturtle.fd(120)\nturtle.rt(90)\nturtle.fd(120)\nturtle.rt(90)\nturtle.done()'
  }
};
