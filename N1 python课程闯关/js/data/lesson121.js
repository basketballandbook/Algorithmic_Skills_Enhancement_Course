/* 进阶篇 第 1 课 · 画一个勾 —— 全局第 121 课 */
window.LESSON_121 = {
  id: 'L121',
  g: 121,
  no: '进阶篇 第 1 课',
  title: '画一个勾',
  desc: 'goto 画折线',
  animal: 'hamster',

  teach: {
  pages: [
      {
        t: '进阶篇开始：答题游戏里的勾',
        p: [
          '一百二十课学完了画图和游戏。从这一课起是<b>进阶篇</b>。',
          '第一个项目：<b>做答题游戏里的那个绿勾。</b>',
          '一个勾其实就是<b>两段线</b> —— 短的一段往右下，长的一段往右上。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <g fill="none" stroke="#3ea62d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M110 52 L150 92 L240 12"/>
      </g>
      <circle cx="110" cy="52" r="5" fill="#c03a34"/>
      <circle cx="150" cy="92" r="5" fill="#c03a34"/>
      <circle cx="240" cy="12" r="5" fill="#c03a34"/>
      <text x="24" y="104" font-size="10" font-weight="700" fill="#78907c">三个点，两段线，就是勾的三段</text>
    </svg>`,
        note: '三个点连两下，就是一个勾'
      },
      {
        t: '用 goto 直接跳到点上',
        p: [
          '画勾可以「走 + 转身」，但那样要算角度，很麻烦。',
          '更省事的办法：<b>直接告诉海龟「跳到这个点」</b> —— <code>goto</code>。',
          '<b><code>goto(-40, 0)</code></b> 起点　<b><code>goto(0, -40)</code></b> 勾的底　<b><code>goto(60, 40)</code></b> 勾的尖',
          '<b>三段 path，两个折线 —— 一个勾就出来了。</b>'
        ],
        tip: '三个点就是一个勾的关键坐标，记住它们就够。'
      },
      {
        t: '关键：跳过去之前要抬笔',
        p: [
          '这是这一课唯一的新坑：',
          '<b>不抬笔就 goto，会从当前位置画一条线到起点</b> —— 画面上多一条莫名其妙的斜线。',
          '所以顺序是：<b><code>pu()</code> → <code>goto(起点)</code> → <code>pd()</code></b>',
          '抬笔、跳、落笔 —— 这三行你已经用了几十次了。'
        ],
        tip: '这是「跳过去不留线」的三件套，画勾必用。'
      },
      {
        t: '先设颜色和粗细',
        p: [
          '<b><code>turtle.color("green")</code></b> —— 绿色才像「对」',
          '<b><code>turtle.width(6)</code></b> —— 6 号粗，才看得清',
          '这两句写在<b>所有画线之前</b>。',
          '<b>设置在前、动作在后</b> —— 这条规律你从第 8 课听到现在。'
        ],
        tip: '宽度 6 是「比较粗」；改成 2 就变成细线了。'
      },
      {
        t: '为什么 goto 比 fd 更适合画勾',
        p: [
          '<b>用 fd + rt</b>：要算每个转角。勾的角度不是 90 度，是大概 45 度和 100 多度 —— <b>很难算准</b>。',
          '<b>用 goto</b>：只要知道三个点的坐标，<b>角度完全不用管</b>，海龟自己会过去。',
          '<b>所以画不规则图形（勾、星星、字母）用 goto 更省事。</b>',
          '画规则图形（正方形、六边形）才用 fd + rt。'
        ],
        tip: '规则图形用循环，不规则图形用 goto —— 这是取舍。'
      },
      {
        t: '这个勾能用在哪儿',
        p: [
          '进阶篇会做<b>答题游戏</b>：答对了就在题目旁边画个勾。',
          '所以这个勾会被做进一个函数 <code>def yes():</code>，随时喊它。',
          '而「画不出来」的时候，就画个叉 —— 叉也是两个 goto。',
          '<b>一个勾、一个叉，就是判断题的全部视觉反馈。</b>'
        ],
        tip: '下一课就把这个勾包成函数。'
      }
    ]
  },

  walk: {
    lead: '这段程序九行：设颜色粗细，抬笔跳到起点，然后跳两下画出一个勾。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.color("green")\nturtle.width(6)\nturtle.pu()\nturtle.goto(-40, 0)\nturtle.pd()\nturtle.goto(0, -40)\nturtle.goto(60, 40)\nturtle.done()',
        note: '<b>两句设置 + 抬笔跳 + 两段线</b>，就九行。'
      },
      {
        t: '第 2、3 行：颜色和粗细',
        code: 'turtle.color("green")\nturtle.width(6)',
        note: '<b>绿色（表示「对」）+ 6 号粗</b>。写在最前面，因为「设置在前」。'
      },
      {
        t: '第 4~6 行：抬笔跳到起点',
        code: 'turtle.pu()\nturtle.goto(-40, 0)\nturtle.pd()',
        note: '<b>抬笔 → 跳到 (-40, 0) → 落笔。</b>不抬笔的话，会从原点画一条线过来。'
      },
      {
        t: '第 7、8 行：跳两下，画出折线',
        code: 'turtle.goto(0, -40)\nturtle.goto(60, 40)',
        note: '<b>先往右下跳到 (0, -40)（勾的底），再往右上跳到 (60, 40)（勾的尖）。</b>两段线连起来就是勾。'
      }
    ]
  },

  tf: [
    { q: '画勾靠 <code>goto</code> 直接跳到各个点。', a: true,
      why: '三段点连成一个勾。' },
    { q: '跳之前要先抬笔，不然会拖线。', a: true,
      why: '从原点跳过去会留一条线。' },
    { q: '勾是两段：先往右下，再往右上。', a: true,
      why: '一个角朝下。' },
    { q: '站到起点后要落笔才能画。', a: true,
      why: '落笔才画得出来。' },
    { q: '<code>goto(-40, 0)</code> 里的 -40 是纵坐标。', a: false,
      why: '第一个数是横坐标。' },
    { q: '画勾不需要抬笔落笔。', a: false,
      why: '要抬笔跳到起点，再落笔。' },
    { q: '勾的颜色用 <code>color("green")</code>。', a: true,
      why: '绿色表示对。' },
    { q: '<code>goto</code> 只移动不画线，和抬笔落笔没关系。', a: false,
      why: '落笔时 goto 会画线，抬笔时不画。' },
    { q: '粗细用 <code>width</code> 改。', a: true,
      why: 'width 是笔宽。' },
    { q: '勾只能画成一条直线。', a: false,
      why: '勾是折线，有两段。' }
  ],

  mc: [
    { q: '画勾主要用哪个指令？',
      opts: ['<code>goto</code>', '<code>fd</code>'], a: 0,
      why: '直接跳到各点。' },
    { q: '跳之前要做什么？',
      opts: ['抬笔', '落笔'], a: 0,
      why: '不抬笔会拖线。' },
    { q: '站好之后要做什么？',
      opts: ['抬笔', '落笔'], a: 1,
      why: '落笔才画。' },
    { q: '<code>goto(-40, 0)</code> 里的 -40 是什么？',
      opts: ['纵坐标', '横坐标'], a: 1,
      why: '第一个数是横坐标。' },
    { q: '勾的第二步往哪走？',
      opts: ['右上', '右下'], a: 0,
      why: '先右下再右上。' },
    { q: '颜色用哪个指令？',
      opts: ['<code>color</code>', '<code>width</code>'], a: 0,
      why: 'color 是颜色。' },
    { q: '粗细用哪个指令？',
      opts: ['<code>color</code>', '<code>width</code>'], a: 1,
      why: 'width 是笔宽。' },
    { q: '不抬笔 <code>goto</code> 会怎么样？',
      opts: ['没事', '拖一条线'], a: 1,
      why: '会留线。' },
    { q: '勾有几个角？',
      opts: ['一个', '两个'], a: 0,
      why: '一个拐弯，两段线。' },
    { q: '画完要写什么？',
      opts: ['不用写', '<code>done()</code>'], a: 1,
      why: '不写窗口闪退。' }
  ],

  fill: [
    { ask: '跳之前先抬笔',
      code: 'import turtle\nturtle.____()\nturtle.goto(-40, 0)\nturtle.pd()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '站到左边 -40 的地方',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, 0)\nturtle.pd()',
      answers: ['-40'], hint: '负数，带减号' },
    { ask: '站好了才能开始画',
      code: 'import turtle\nturtle.pu()\nturtle.goto(-40, 0)\nturtle.____()\nturtle.goto(0, -40)',
      answers: ['pd'], hint: '落笔的两个字母' },
    { ask: '往右下画',
      code: 'import turtle\nturtle.goto(-40, 0)\nturtle.goto(0, ____)\nturtle.goto(60, 40)',
      answers: ['-40'], hint: '纵坐标是负的' },
    { ask: '往右上画',
      code: 'import turtle\nturtle.goto(0, -40)\nturtle.goto(____, 40)',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '勾是绿色的',
      code: 'import turtle\nturtle.color("____")\nturtle.width(6)',
      answers: ['green'], hint: '只要引号里的字' },
    { ask: '6 号粗',
      code: 'import turtle\nturtle.color("green")\nturtle.width(____)',
      answers: ['6'], hint: '题目里写的 6' },
    { ask: '3 号粗',
      code: 'import turtle\nturtle.width(____)',
      answers: ['3'], hint: '题目里写的 3' },
    { ask: '用蓝色画',
      code: 'import turtle\nturtle.color("____")\nturtle.fd(50)',
      answers: ['blue'], hint: '只要引号里的字' },
    { ask: '画完停住',
      code: 'import turtle\nturtle.fd(50)\nturtle.____()',
      answers: ['done'], hint: '四个字母' }
  ],

  program: {
    title: '画一个绿色的勾',
    note: '点执行，海龟先抬笔跳到左下的起点，落笔后连跳两下 —— 一个绿色的勾就出来了。\n注意第一段 goto 之前必须抬笔，否则从原点跳过去会多出一条线。',
    code: 'import turtle\nturtle.color("green")\nturtle.width(6)\nturtle.pu()\nturtle.goto(-40, 0)\nturtle.pd()\nturtle.goto(0, -40)\nturtle.goto(60, 40)\nturtle.done()'
  }
};
