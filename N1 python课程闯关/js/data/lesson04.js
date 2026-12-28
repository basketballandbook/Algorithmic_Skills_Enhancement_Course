/* 第 4 课 · 抬笔与落笔 —— 小企鹅 */
window.LESSON_04 = {
  id: 'L04',
  no: '第 4 课',
  title: '抬笔与落笔',
  desc: 'pu / pd / 搬家不留线',
  animal: 'penguin',

  teach: {
    pages: [
      {
        t: '一个问题：怎么搬家又不留线',
        p: [
          '到现在为止，海龟只要一动，就在纸上留一条线 —— 因为它背上的笔一直贴着纸。',
          '可有时候我们想<b>换个地方接着画</b>：比如画完一条横线，想去下方再画一条，中间那段路很不想留痕。',
          '解决办法：把笔<b>抬起来</b>，走过去，再<b>放下去</b>。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <path d="M40 64 H150" stroke="#3f8a2f" stroke-width="5" stroke-linecap="round"/>
      <path d="M150 64 H240" stroke="#cfe3c6" stroke-width="4" stroke-dasharray="7 9"/>
      <path d="M240 64 H290" stroke="#3e9cd6" stroke-width="5" stroke-linecap="round"/>
      <text x="150" y="44" font-size="12" font-weight="700" fill="#78907c">中间这段不想留线</text>
    </svg>`,
        note: '希望的效果：一段线、一段空白、再一段线'
      },
      {
        t: '抬笔：turtle.pu()',
        p: [
          '<code>turtle.pu()</code> —— <b>pu</b> 是 <b>penup</b> 的缩写，意思是「把笔拿起来」。',
          '抬笔之后，海龟还是会走，但<b>笔尖离开了纸</b>，所以走多远都不留痕迹。',
          '你可以把它想成：<b>搬家，不画</b>。'
        ],
        tip: 'pu 只改笔的状态，不改变位置，也不改变方向。'
      },
      {
        t: '落笔：turtle.pd()',
        p: [
          '<code>turtle.pd()</code> —— <b>pd</b> 是 <b>pendown</b> 的缩写，「把笔放下」。',
          '放下之后，海龟一动就又开始画线了。',
          '<b>pu 和 pd 是一对</b>，就像按下和松开。抬起来之后，早晚要放下去。'
        ],
        tip: 'pu = 笔抬起，pd = 笔落下。两个字母刚好反过来。'
      },
      {
        t: '最大的坑：抬笔后忘了落笔',
        p: [
          '这是初学者最常犯的错 —— 写了 <code>pu()</code>，走了一段，<b>却忘了写 <code>pd()</code></b>。',
          '结果后面的所有命令都在「抬着笔」的状态下执行，屏幕上一片空白。',
          '程序没报错，但什么都看不见 —— <b>这种「不报错的错」最难找。</b>'
        ],
        tip: '画不出东西的时候，第一件事就是检查：是不是忘了 pd()？'
      },
      {
        t: '抬笔走的那一段是什么样',
        p: [
          '画布上什么都不会出现 —— 但海龟的位置<b>真的变了</b>。',
          '所以下一次落笔画线，会从新的位置开始，而不是接着刚才的断点。',
          '这就是「断开的线」是怎么来的：<b>抬笔的那一段，把两段线隔开了。</b>'
        ],
        tip: '抬笔不影响位置，只影响「有没有痕迹」。'
      },
      {
        t: '什么时候用抬笔',
        p: [
          '三种常见情况：',
          '① <b>画分离的图形</b> —— 画完一个正方形，抬笔挪远，再画第二个。',
          '② <b>回到中心重画</b> —— 抬笔走回 (0,0)，再画新的图案。',
          '③ <b>写字或画点</b> —— 挪到对应位置再 dot，中间不能连起来。',
          '后面几乎每一课都会用到它。<b>默认状态是「落笔」</b> —— 一开头笔就贴在纸上。'
        ],
        tip: '从 (0,0) 出发时笔是落着的，所以要「先抬笔再搬家」。'
      }
    ]
  },

  walk: {
    lead: '这段程序七行，中间那两句 pu / pd 就是「抬起笔走一段，再放下笔」。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.fd(100)\nturtle.pu()\nturtle.fd(50)\nturtle.pd()\nturtle.fd(100)\nturtle.done()',
        note: '画一条 100 的线 → 抬笔走 50 → 落笔再画 100。<b>中间那 50 步是空着的。</b>'
      },
      {
        t: '第 1、2 行：先画第一段',
        code: 'import turtle\nturtle.fd(100)',
        note: '老规矩先 import，然后往前 100 步 —— 这时候笔是落着的，所以画出一条 100 的实线。'
      },
      {
        t: '第 3~5 行：抬笔走 50，再落笔',
        code: 'turtle.pu()\nturtle.fd(50)\nturtle.pd()',
        note: '这三行是全课的重点：<b>pu() 抬起 → fd(50) 走 50 步（不留线）→ pd() 放下。</b>海龟确实往前移了 50，但那 50 步没有痕迹。',
        tip: '把中间的 pu() 删掉试试 —— 那 50 步会变成一条线，两段就接成 250 的长线了。'
      },
      {
        t: '第 6、7 行：画第二段，收尾',
        code: 'turtle.fd(100)\nturtle.done()',
        note: '笔已经放下了，所以这 100 步又画出实线。<b>于是一条线、一段空白、一条线。</b>最后 done() 把窗口停住。'
      }
    ]
  },

  tf: [
    { q: '<code>turtle.pu()</code> 是抬笔，之后走路不会留下线。', a: true,
      why: 'pu 是 penup，笔抬起来了，划不到纸。' },
    { q: '抬笔之后忘了落笔，后面画什么都画不出来。', a: true,
      why: '笔一直抬着，怎么走都没有线。' },
    { q: '<code>turtle.pd()</code> 是“往前走”的意思。', a: false,
      why: 'pd 是 pendown，落笔。往前走是 fd。' },
    { q: '要画两条分开的线，中间要抬笔挪位置，然后落笔。', a: true,
      why: '抬笔挪过去不留线，落笔之后才开始画。' },
    { q: '抬笔的时候写 <code>fd(100)</code>，海龟完全不动。', a: false,
      why: '海龟还是走了 100 步，位置变了，只是没留线。' },
    { q: 'pu 是 pendown 的缩写。', a: false,
      why: 'pu 是 penup（抬笔），pd 才是 pendown（落笔）。' },
    { q: '抬笔和落笔的括号里要填一个数字。', a: false,
      why: '括号里是空的，什么都不用填。' },
    { q: '画完第一段线，不抬笔直接跳到别处，中间会多出一条连线。', a: true,
      why: '笔还是落着的，走过去就会画出来。' },
    { q: '程序刚开始的时候，笔是抬起来的，要先写 pd 才能画线。', a: false,
      why: '一开始笔就是落下的，直接写 fd 就会画线。' },
    { q: '抬笔挪动之后，落笔再写 fd，就能画出一条新线。', a: true,
      why: '这就是“分开画两笔”的固定套路。' }
  ],

  mc: [
    { q: '想让海龟走路不留线，用哪一句？',
      opts: ['<code>turtle.pu()</code>', '<code>turtle.pd()</code>'], a: 0,
      why: 'pu 是抬笔，笔抬起来就不留线了。' },
    { q: 'pu 是哪个英文词的缩写？',
      opts: ['penup', 'pendown'], a: 0,
      why: 'penup 是抬笔。' },
    { q: '抬笔之后忘了落笔，会出现什么情况？',
      opts: ['线变得更粗', '什么都画不出来'], a: 1,
      why: '笔一直抬着，走多远都是空白。' },
    { q: 'pd 是哪个英文词的缩写？',
      opts: ['penup', 'pendown'], a: 1,
      why: 'pendown 是落笔。' },
    { q: '抬笔的时候写 <code>fd(100)</code>，海龟会怎么样？',
      opts: ['一步也没动', '走了 100 步，只是没留线'], a: 1,
      why: '位置是会变的，只是不画线。' },
    { q: '要画两条分开的线，中间应该怎么做？',
      opts: ['抬笔挪过去，再落笔', '直接挪过去就行'], a: 0,
      why: '不抬笔就走过去，会拖出一条连线。' },
    { q: '下面哪一句是落笔？',
      opts: ['<code>turtle.pd()</code>', '<code>turtle.pu()</code>'], a: 0,
      why: 'pd 是落笔。' },
    { q: '程序刚开始的时候，笔是什么状态？',
      opts: ['落下的，一写 fd 就画线', '抬起的，要先 pd 才画线'], a: 0,
      why: '默认就是落笔状态。' },
    { q: '抬笔走 50 步，再落笔走 50 步，屏幕上有几条线？',
      opts: ['两条', '一条，只有后 50 步那一段'], a: 1,
      why: '前 50 步笔是抬着的，不画线。' },
    { q: '想画出“虚线”的效果，用哪两个命令配合？',
      opts: ['fd 和 bk', 'pu 和 pd'], a: 1,
      why: '画一段、抬笔跳过一段、再落笔接着画。' }
  ],

  fill: [
    { ask: '把笔抬起来，走路不留线',
      code: 'import turtle\nturtle.____()\nturtle.fd(100)\nturtle.done()',
      answers: ['pu', 'penup'], hint: '抬笔的两个字母' },
    { ask: '把笔放下来，接着画',
      code: 'import turtle\nturtle.pu()\nturtle.fd(50)\nturtle.____()\nturtle.fd(100)\nturtle.done()',
      answers: ['pd', 'pendown'], hint: '落笔的两个字母' },
    { ask: '先画一段，然后抬笔跳过去',
      code: 'import turtle\nturtle.fd(100)\nturtle.____()\nturtle.fd(60)\nturtle.pd()\nturtle.fd(100)\nturtle.done()',
      answers: ['pu', 'penup'], hint: '想让中间那段不画线' },
    { ask: '落笔之后继续往前走 100 步',
      code: 'import turtle\nturtle.pu()\nturtle.fd(50)\nturtle.pd()\nturtle.____(100)\nturtle.done()',
      answers: ['fd', 'forward'], hint: '往前走' },
    { ask: '补上最后一句，窗口不闪退',
      code: 'import turtle\nturtle.pu()\nturtle.fd(80)\nturtle.pd()\nturtle.fd(80)\nturtle.____()',
      answers: ['done'], hint: '收尾的四个字母' },
    { ask: '抬笔跳过 60 步',
      code: 'import turtle\nturtle.fd(100)\nturtle.pu()\nturtle.fd(____)\nturtle.pd()\nturtle.fd(100)\nturtle.done()',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '画虚线：画 20、空 20、再画 20',
      code: 'import turtle\nturtle.fd(20)\nturtle.pu()\nturtle.fd(20)\nturtle.pd()\nturtle.fd(____)\nturtle.done()',
      answers: ['20'], hint: '和前两段一样长' },
    { ask: '画完一段，把笔抬起来',
      code: 'import turtle\nturtle.fd(80)\nturtle.____()\nturtle.fd(40)\nturtle.pd()\nturtle.fd(80)\nturtle.done()',
      answers: ['pu', 'penup'], hint: '抬笔的两个字母' },
    { ask: '落笔之后才能画出线',
      code: 'import turtle\nturtle.pu()\nturtle.fd(40)\nturtle.____()\nturtle.fd(120)\nturtle.done()',
      answers: ['pd', 'pendown'], hint: '落笔的两个字母' },
    { ask: '最后再往前走 60 步',
      code: 'import turtle\nturtle.fd(60)\nturtle.pu()\nturtle.fd(30)\nturtle.pd()\nturtle.fd(____)\nturtle.done()',
      answers: ['60'], hint: '题目里写的 60' }
  ],

  program: {
    title: '两段线，中间断开 —— 抬笔跳过去的效果',
    note: '中间那 50 步是"抬着笔"走的，所以屏幕上没有线。如果忘了 pu，你就会看到一条连续的线。',
    code: 'import turtle\nturtle.fd(100)\nturtle.pu()\nturtle.fd(50)\nturtle.pd()\nturtle.fd(100)\nturtle.done()'
  }
};
