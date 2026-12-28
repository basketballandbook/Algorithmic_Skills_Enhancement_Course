/* 进阶篇 第 2 课 · 画一个叉 —— 全局第 122 课 */
window.LESSON_122 = {
  id: 'L122',
  g: 122,
  no: '进阶篇 第 2 课',
  title: '画一个叉',
  desc: '两笔 + 抬笔再跳',
  animal: 'pinkbear',

  teach: {
    pages: [
      {
        t: '叉就是两条斜线交叉',
        p: [
          '上一课画了勾，这一课画叉。',
          '一个叉 = <b>两条斜线交叉</b>，看起来简单 —— 但有个细节容易错。',
          '<b>两条线不是连着的</b>，画完第一条要「跳」到第二条的起点。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <g fill="none" stroke="#e5322d" stroke-width="7" stroke-linecap="round">
        <path d="M110 14 L190 94"/>
        <path d="M190 14 L110 94"/>
      </g>
      <circle cx="110" cy="14" r="4.5" fill="#c03a34"/><circle cx="190" cy="94" r="4.5" fill="#c03a34"/>
      <circle cx="190" cy="14" r="4.5" fill="#c03a34"/><circle cx="110" cy="94" r="4.5" fill="#c03a34"/>
      <text x="208" y="44" font-size="10" font-weight="800" fill="#a3332c">第一笔</text>
      <text x="208" y="72" font-size="10" font-weight="800" fill="#a3332c">第二笔</text>
    </svg>`,
        note: '两笔，四个端点'
      },
      {
        t: '第一笔：左下 → 右上',
        p: [
          '<b><code>goto(-40, -40)</code></b> 起点（左下）',
          '<b><code>goto(40, 40)</code></b> 终点（右上）',
          '一笔斜着上去。',
          '注意<b>画之前要抬笔跳到起点</b>，否则会从原点画一条线过来。'
        ],
        tip: '四个端点：(−40,−40)、(40,40)、(−40,40)、(40,−40)。'
      },
      {
        t: '关键：两笔之间要抬笔',
        p: [
          '第一笔画完了，海龟停在<b>右上角</b>。',
          '第二笔要从<b>左上角</b>开始 —— 中间得「跳」过去。',
          '所以：<b><code>pu()</code> → <code>goto(-40, 40)</code> → <code>pd()</code></b>',
          '<b>不抬笔的话，会从右上角画一条横线到左上角</b> —— 叉就变成了三角形。'
        ],
        tip: '这一句 pu() 是这一课最重要的东西。'
      },
      {
        t: '第二笔：左上 → 右下',
        p: [
          '<b><code>goto(-40, 40)</code></b> 起点（左上）',
          '<b><code>goto(40, -40)</code></b> 终点（右下）',
          '一笔斜着下来 —— 和第一笔交叉，就成叉了。',
          '<b>两笔的方向正好相反：一笔 ↗，一笔 ↘。</b>'
        ],
        tip: '画完第二笔，海龟停在右下角，可以不回去了。'
      },
      {
        t: '为什么叉要用两个点对',
        p: [
          '叉的四个端点是<b>对称</b>的：<b>(-40,-40) 和 (40,40)</b> 是一对，<b>(-40,40) 和 (40,-40)</b> 是另一对。',
          '两对互为「镜像」—— <b>左上↔右下，左下↔右上。</b>',
          '所以画叉只要记住这四组数字，<b>不需要算任何角度</b>。',
          '<b>这就是 goto 的好处：只管点在哪，不管朝哪。</b>'
        ],
        tip: '四组坐标记住，叉就随便画多大。'
      },
      {
        t: '勾和叉的区别',
        p: [
          '<b>勾</b>：两段线<b>首尾相连</b>（三个点，两个折），一笔画完。',
          '<b>叉</b>：两段线<b>不相连</b>（四个点，两个独立笔画）。',
          '所以画叉时<b>必须中间抬笔</b>，画勾时不用。',
          '<b>一个勾一个叉，就是答题游戏的全部反馈。</b>下一课把它们装进函数。'
        ],
        tip: '勾要连着，叉要断开 —— 这就是抬笔的差别。'
      }
    ]
  },

  walk: {
    lead: '这段程序十二行：画一条斜线，抬笔跳到另一头，再画一条交叉的斜线。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.color("red")\nturtle.width(6)\nturtle.pu()\nturtle.goto(-40, -40)\nturtle.pd()\nturtle.goto(40, 40)\nturtle.pu()\nturtle.goto(-40, 40)\nturtle.pd()\nturtle.goto(40, -40)\nturtle.done()',
        note: '<b>设置 → 第一笔 → 抬笔跳 → 第二笔</b>，注意中间多了一组 pu/pd。'
      },
      {
        t: '第 2~6 行：设置，跳到第一笔起点',
        code: 'turtle.color("red")\nturtle.width(6)\nturtle.pu()\nturtle.goto(-40, -40)\nturtle.pd()',
        note: '<b>红色 + 6 号粗</b>，抬笔跳到左下角 (-40, -40)，落笔准备画。'
      },
      {
        t: '第 7 行：第一笔',
        code: 'turtle.goto(40, 40)',
        note: '从<b>左下</b>斜着画到<b>右上</b>。画完海龟停在右上角。'
      },
      {
        t: '这一段：抬笔跳过去 ／ 最后两行：第二笔',
        code: 'turtle.pu()\nturtle.goto(-40, 40)\nturtle.pd()\nturtle.goto(40, -40)\nturtle.done()',
        note: '<b>关键的三行！</b>抬笔 → 跳到左上角 → 落笔。<b>不抬笔就连出一条横线，叉变成三角形。</b><br><br>从<b>左上</b>斜着画到<b>右下</b> —— 和第一笔交叉，就是一个叉。'
      }
    ]
  },

  tf: [
    { q: '叉是两笔，所以中途要抬笔。', a: true,
      why: '两笔之间不能画线。' },
    { q: '第一笔从 (-40, -40) 画到 (40, 40)。', a: true,
      why: '左下到右上。' },
    { q: '第二笔之前要抬笔。', a: true,
      why: '不然会连出一条线。' },
    { q: '叉用红色表示错。', a: true,
      why: '红叉。' },
    { q: '两笔都要落笔才画得出来。', a: true,
      why: '抬着笔画不了。' },
    { q: '画叉只用一笔。', a: false,
      why: '要两笔。' },
    { q: '<code>width</code> 可以改线条粗细。', a: true,
      why: 'width 是笔宽。' },
    { q: '抬笔之后 <code>goto</code> 也会画线。', a: false,
      why: '抬笔时不画线。' },
    { q: '叉的两笔方向一样。', a: false,
      why: '一笔右下、一笔左下，方向相反。' },
    { q: '叉和勾的画法完全相同。', a: false,
      why: '勾是第一段短、第二段长的折线；叉是两条交叉的斜线。' }
  ],

  mc: [
    { q: '叉有几笔？',
      opts: ['两笔', '一笔'], a: 0,
      why: '两条斜线。' },
    { q: '第一笔从哪开始？',
      opts: ['<code>(-40, -40)</code>', '<code>(-40, 40)</code>'], a: 0,
      why: '左下角。' },
    { q: '第二笔之前要做什么？',
      opts: ['抬笔', '落笔'], a: 0,
      why: '不抬笔会连线。' },
    { q: '叉用什么颜色？',
      opts: ['红色', '绿色'], a: 0,
      why: '红叉。' },
    { q: '改粗细用哪个？',
      opts: ['<code>width</code>', '<code>color</code>'], a: 0,
      why: 'width 是笔宽。' },
    { q: '画叉只用一笔吗？',
      opts: ['是', '不是'], a: 1,
      why: '要两笔。' },
    { q: '抬笔后 <code>goto</code> 会画线吗？',
      opts: ['会', '不会'], a: 1,
      why: '不会。' },
    { q: '叉的两笔方向一样吗？',
      opts: ['一样', '不一样'], a: 1,
      why: '互相交叉。' },
    { q: '叉和勾的画法一样吗？',
      opts: ['一样', '不一样'], a: 1,
      why: '形状完全不同。' },
    { q: '画完写什么？',
      opts: ['<code>done()</code>', '不用写'], a: 0,
      why: '不写窗口闪退。' }
  ],

  fill: [
    { ask: '开始画之前先抬笔',
      code: 'import turtle\nturtle.____()\nturtle.goto(-40, -40)\nturtle.pd()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '从 (-40, -40) 开始',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, -40)\nturtle.pd()',
      answers: ['-40'], hint: '负数，带减号' },
    { ask: '画到 (40, 40)',
      code: 'import turtle\nturtle.goto(-40, -40)\nturtle.goto(40, ____)',
      answers: ['40'], hint: '正数，不带符号' },
    { ask: '第二笔之前要抬笔',
      code: 'import turtle\nturtle.goto(40, 40)\nturtle.____()\nturtle.goto(-40, 40)\nturtle.pd()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '从 (-40, 40) 开始第二笔',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, 40)\nturtle.pd()',
      answers: ['-40'], hint: '负数，带减号' },
    { ask: '叉是红色的',
      code: 'import turtle\nturtle.color("____")\nturtle.width(6)',
      answers: ['red'], hint: '只要引号里的字' },
    { ask: '6 号粗',
      code: 'import turtle\nturtle.color("red")\nturtle.width(____)',
      answers: ['6'], hint: '题目里写的 6' },
    { ask: '4 号粗',
      code: 'import turtle\nturtle.width(____)',
      answers: ['4'], hint: '题目里写的 4' },
    { ask: '用橙色画',
      code: 'import turtle\nturtle.color("____")\nturtle.fd(50)',
      answers: ['orange'], hint: '只要引号里的字' },
    { ask: '画完停住',
      code: 'import turtle\nturtle.fd(50)\nturtle.____()',
      answers: ['done'], hint: '四个字母' }
  ],

  program: {
    title: '画一个红色的叉',
    note: '点执行，海龟先画一条从左下到右上的斜线，抬笔跳到左上角，再画一条从左上到右下的斜线 —— 两条交叉就是叉。\n把中间那句 pu() 删掉试试，两笔会被一条横线连起来。',
    code: 'import turtle\nturtle.color("red")\nturtle.width(6)\nturtle.pu()\nturtle.goto(-40, -40)\nturtle.pd()\nturtle.goto(40, 40)\nturtle.pu()\nturtle.goto(-40, 40)\nturtle.pd()\nturtle.goto(40, -40)\nturtle.done()'
  }
};
