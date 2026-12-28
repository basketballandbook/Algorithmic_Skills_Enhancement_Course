/* 第 7 课 · 让画笔慢一点 —— 小熊 */
window.LESSON_07 = {
  id: 'L07',
  no: '第 7 课',
  title: '让画笔慢一点',
  desc: 'speed / 爬得快慢',
  animal: 'bear',

  teach: {
    pages: [
      {
        t: '它爬得太快了，看不清',
        p: [
          '海龟画得太快 —— 你一按运行，线「唰」一下就出来了，根本没看见它是怎么爬的。',
          '想看过程，就得让它慢下来。',
          '控制快慢用 <code>turtle.speed(数字)</code>。'
        ],
        demo: `<svg viewBox="0 0 320 100">
      <path d="M40 34 H280" stroke="#cfe3c6" stroke-width="6" stroke-linecap="round"/>
      <circle cx="70" cy="34" r="8" fill="#9ad863" stroke="#4f8f2f" stroke-width="2.5"/>
      <text x="96" y="24" font-size="11" font-weight="700" fill="#78907c">慢：一点点挪</text>
      <path d="M40 74 H280" stroke="#9ad863" stroke-width="6" stroke-linecap="round"/>
      <circle cx="270" cy="74" r="8" fill="#4f8f2f"/>
      <text x="96" y="96" font-size="11" font-weight="700" fill="#78907c">快：一下子就到</text>
    </svg>`,
        note: '同样的距离，一个慢慢挪、一个瞬间到'
      },
      {
        t: 'speed(数字)：0 最快，1 最慢',
        p: [
          '<b>0</b> = 最快（几乎瞬间画完）　　<b>1</b> = 最慢（一格一格爬）',
          '<b>10</b> = 很快　　中间的 2~9 是各种过渡速度。',
          '默认速度是「中等」，也就是 3 左右。'
        ],
        tip: '0 是特例：它不是「第 0 档」，而是「不算动画，直接画完」。'
      },
      {
        t: 'speed 只改快慢，不改样子',
        p: [
          '这是最要紧的一句：<b>speed 不影响画出来的线长什么样。</b>',
          '线还是那么长、那个颜色、那个粗细 —— 只是「爬过去的过程」变快或变慢。',
          '所以 <code>speed(1)</code> 和 <code>speed(10)</code> 跑完，画布上的结果<b>一模一样</b>。'
        ],
        tip: '它像视频的播放速度，不改视频内容。'
      },
      {
        t: '什么时候用慢的',
        p: [
          '① <b>想看清它怎么爬</b> —— 比如刚学转弯，想看看「转」到底是怎么转的。',
          '② <b>给别人演示</b> —— 太快了别人看不懂发生了什么。',
          '③ <b>画面复杂时</b> —— 想确认哪一句画了哪一段。',
          '其他时候用默认或 <code>speed(0)</code> 就行，省时间。'
        ],
        tip: '自己调试时用 speed(1)，画最终作品时用 speed(0)。'
      },
      {
        t: '网页里看不出差别（说实话）',
        p: [
          '这个网页里的「执行」是<b>按固定速度回放</b>的，所以你把 <code>speed</code> 改成 1 或 0，看起来差不多 —— 这一课的速度差别在网页上体现不出来。',
          '<b>但在真正的 Python（IDLE）里差别非常明显：</b>speed(1) 你能看着它一点点爬，speed(0) 是瞬间画完。',
          '这一课的知识点是真实的，只是「演示」受网页限制。'
        ],
        tip: '介意的话，在 IDLE 里跑一遍这段程序，就懂了。'
      },
      {
        t: '它是「笔的属性」，和颜色粗细互不干扰',
        p: [
          'speed、color、width 三个都是设置，可以随便混着写：',
          '<code>speed(1)</code> → <code>color("red")</code> → <code>width(8)</code> → <code>fd(100)</code>',
          '它们的先后顺序不影响结果（只要都在画之前）。',
          '<b>但 speed 有个不同：它改完之后一直有效，不会只作用一次。</b>'
        ],
        tip: '三个设置随便排，习惯上是 speed 放最前面。'
      }
    ]
  },

  walk: {
    lead: '这段程序六行：先慢慢爬 100 步，再飞快爬 100 步。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.speed(1)\nturtle.fd(100)\nturtle.speed(0)\nturtle.fd(100)\nturtle.done()',
        note: '结构是<b>「设速度 → 走 100」重复两次</b>，第一次设最慢，第二次设最快。'
      },
      {
        t: '第 1、2 行：请出海龟，先调成最慢',
        code: 'import turtle\nturtle.speed(1)',
        note: '把速度设成 1（最慢）。<b>这句写在 fd 之前</b>，所以后面那一趟会慢慢爬。'
      },
      {
        t: '第 3~5 行：慢慢走一段，然后突然加速',
        code: 'turtle.fd(100)\nturtle.speed(0)\nturtle.fd(100)',
        note: '第一段用最慢的速度爬完 100 步；接着 <code>speed(0)</code> 把速度拉到最快，第二段 100 步瞬间画完。',
        tip: '注意：两段线加起来还是 200 步，长度和速度无关。'
      },
      {
        t: '第 6 行：收尾',
        code: 'turtle.done()',
        note: '停住窗口。这句和速度没关系 —— 无论快慢，画完都要它。'
      }
    ]
  },

  tf: [
    { q: '<code>turtle.speed(1)</code> 是最慢的速度。', a: true,
      why: '1 最慢，能看清海龟怎么爬。' },
    { q: '<code>turtle.speed(0)</code> 是最慢的，比 <code>speed(1)</code> 还慢。', a: false,
      why: '反了。0 最快，1 才最慢。' },
    { q: '速度只影响海龟爬得快慢，画出来的线一样长、一样粗。', a: true,
      why: 'speed 只管快慢，不管形状。' },
    { q: '<code>turtle.speed(10)</code> 比 <code>turtle.speed(1)</code> 快。', a: true,
      why: '10 很快，1 最慢。' },
    { q: 'speed 和 width、color 不能一起用，会打架。', a: false,
      why: '可以一起用，互不影响。' },
    { q: '一条线里可以中途改速度。', a: true,
      why: '多写几次 speed 就行，前面那段的快慢已经定了。' },
    { q: '写 <code>turtle.speed(1)</code> 会让画出来的线变细。', a: false,
      why: '粗细是 width 管的，speed 只管快慢。' },
    { q: '想快点画完，用 <code>speed(0)</code>。', a: true,
      why: '0 是一眨眼就画完。' },
    { q: 'speed 括号里的数字可以是 20。', a: false,
      why: '讲义里说 0 到 10，1 最慢 10 很快。' },
    { q: '上课演示时用 <code>speed(1)</code>，同学才看得清过程。', a: true,
      why: '慢一点，每一步都能看见。' }
  ],

  mc: [
    { q: '想让海龟慢慢爬，让别人看清过程，用哪一句？',
      opts: ['<code>turtle.speed(1)</code>', '<code>turtle.speed(0)</code>'], a: 0,
      why: '1 是最慢的。' },
    { q: '想一眨眼就画完，用哪个数字？',
      opts: ['1', '0'], a: 1,
      why: '0 最快。' },
    { q: 'speed 里的数字越大，海龟爬得……',
      opts: ['越快', '越慢'], a: 0,
      why: '10 很快，1 最慢。' },
    { q: 'speed 只影响什么？',
      opts: ['爬得快慢', '线的粗细'], a: 0,
      why: '粗细是 width 管的。' },
    { q: '最慢的速度是几号？',
      opts: ['10', '1'], a: 1,
      why: '1 最慢。' },
    { q: '下面哪一句是改速度的？',
      opts: ['<code>turtle.speed(5)</code>', '<code>turtle.width(5)</code>'], a: 0,
      why: 'speed 改快慢，width 改粗细。' },
    { q: 'speed 和 color 能一起用吗？',
      opts: ['能，互不影响', '不能，会冲突'], a: 0,
      why: '两类设置互不干扰。' },
    { q: '已经用 speed(1) 画完一段，再写 speed(0)，前面那段会怎么样？',
      opts: ['也变快', '还是慢慢画完的样子'], a: 1,
      why: '速度只影响之后的爬行。' },
    { q: '让海龟最快，写哪一句？',
      opts: ['<code>turtle.speed(10)</code>', '<code>turtle.speed(0)</code>'], a: 1,
      why: '0 才是最快。' },
    { q: '改速度用的词是哪个？',
      opts: ['speed', 'fast'], a: 0,
      why: '就是 speed。' }
  ],

  fill: [
    { ask: '用最慢的速度',
      code: 'import turtle\nturtle.____(1)\nturtle.fd(100)\nturtle.done()',
      answers: ['speed'], hint: '改速度的那个词，五个字母' },
    { ask: '一眨眼就画完',
      code: 'import turtle\nturtle.speed(____)\nturtle.fd(100)\nturtle.done()',
      answers: ['0'], hint: '最快的数字' },
    { ask: '用最慢的速度',
      code: 'import turtle\nturtle.speed(____)\nturtle.fd(100)\nturtle.done()',
      answers: ['1'], hint: '最慢的数字' },
    { ask: '用 5 号速度',
      code: 'import turtle\nturtle.speed(____)\nturtle.fd(150)\nturtle.done()',
      answers: ['5'], hint: '题目里写的 5' },
    { ask: '最快速度，画 120 步',
      code: 'import turtle\nturtle.speed(0)\nturtle.fd(____)\nturtle.done()',
      answers: ['120'], hint: '题目里写的 120' },
    { ask: '慢慢走一段，再飞快走一段',
      code: 'import turtle\nturtle.speed(1)\nturtle.fd(60)\nturtle.speed(____)\nturtle.fd(60)\nturtle.done()',
      answers: ['0'], hint: '飞快是几号' },
    { ask: '三种速度：1 号、5 号、0 号',
      code: 'import turtle\nturtle.speed(1)\nturtle.fd(40)\nturtle.speed(5)\nturtle.fd(40)\nturtle.speed(____)\nturtle.fd(40)\nturtle.done()',
      answers: ['0'], hint: '最后一段是最快' },
    { ask: '慢慢走，转 90 度，再飞快走',
      code: 'import turtle\nturtle.speed(1)\nturtle.fd(80)\nturtle.rt(90)\nturtle.speed(____)\nturtle.fd(80)\nturtle.done()',
      answers: ['0'], hint: '飞快是几号' },
    { ask: '先把 0 存进盒子，再用它设速度',
      code: 'import turtle\ns = 0\nturtle.speed(____)\nturtle.fd(100)\nturtle.done()',
      answers: ['s'], hint: '用盒子的名字' },
    { ask: '把速度换成最快，然后再画 80 步',
      code: 'import turtle\nturtle.speed(1)\nturtle.fd(80)\nturtle.____(0)\nturtle.fd(80)\nturtle.done()',
      answers: ['speed'], hint: '改速度的那个词' }
  ],

  program: {
    title: '先慢慢爬 100 步，再飞快爬 100 步',
    note: '注意：speed 只控制爬得快慢，不影响画出来的线。网页里的回放速度是固定的，所以这段看不出差别；你在 IDLE 里跑一遍，就能明显感到“先慢后快”。',
    code: 'import turtle\nturtle.speed(1)\nturtle.fd(100)\nturtle.speed(0)\nturtle.fd(100)\nturtle.done()'
  }
};
