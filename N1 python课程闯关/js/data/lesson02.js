/* 第 2 课 · 会后退的画笔 —— 小兔子 */
window.LESSON_02 = {
  id: 'L02',
  no: '第 2 课',
  title: '会后退的画笔',
  desc: 'bk / 前进与后退配合',
  animal: 'rabbit',

  teach: {
    pages: [
      {
        t: '海龟还会往回走',
        p: [
          '上一课只会往前，这一课学<b>后退</b>：<code>turtle.bk(120)</code>。',
          '<b>bk</b> 是 <b>back</b> 的缩写 —— 后退、回来。和 <code>fd</code> 正好相反。',
          '括号里的数字同样意思是「走多少步」。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <line x1="60" y1="66" x2="290" y2="66" stroke="#cfe3c6" stroke-width="3" stroke-dasharray="7 9"/>
      <path class="draw" pathLength="100" d="M60 66 H250"/>
      <circle cx="60" cy="66" r="8" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <text x="60" y="42" font-size="12" font-weight="700" fill="#6d8473">出发</text>
      <text x="212" y="94" font-size="12" font-weight="700" fill="#3f8a2f">fd 往前</text>
    </svg>`,
        note: 'fd 往前，bk 往后，正好相反'
      },
      {
        t: '最重要的一点：后退不转身',
        p: [
          '这是最容易记错的地方 —— <b>后退的时候海龟不转身</b>。',
          '它的头还朝着原来的方向，只是整个身子往后滑。就像你面对黑板倒着走，脸还朝着黑板。',
          '<b>所以后退也不改变方向</b>，只是位置往后退了这么多步。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <line x1="60" y1="66" x2="290" y2="66" stroke="#cfe3c6" stroke-width="3" stroke-dasharray="7 9"/>
      <path class="draw d2" pathLength="100" d="M250 66 H140"/>
      <circle cx="140" cy="66" r="9" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <path d="M152 66 h16" stroke="#4f8f2f" stroke-width="4" stroke-linecap="round"/>
      <text x="120" y="42" font-size="12" font-weight="700" fill="#2f78a8">bk 退到这儿</text>
      <text x="186" y="94" font-size="12" font-weight="700" fill="#2f78a8">头还朝右 →</text>
    </svg>`,
        note: '滑到左边了，但头还是朝右',
        tip: '「后退」和「掉头」是两回事。掉头要转弯，是下一课的事。'
      },
      {
        t: '前进多少，后退多少，就回到原地',
        p: [
          '<code>turtle.fd(120)</code> 再 <code>turtle.bk(120)</code>，海龟就走回出发点了。',
          '因为两次走的步数一样，方向又没变，一来一回正好抵消。',
          '这也是后面常用的技巧：<b>用 fd 出去、bk 回来，画笔就回到原处</b>，可以接着画别的东西。'
        ],
        tip: '出去多少，就退多少。两个数一样才回得来。'
      },
      {
        t: '可是画面上只有一条线？',
        p: [
          '你可能发现：fd 出去再 bk 回来，画布上<b>看起来还是一条线</b>，只是好像没变长。',
          '因为海龟走的是<b>同一条路</b> —— 去和回完全重叠，第二条线和第一条线画在了同一个位置。',
          '想看清它真的退回来了，可以在程序最后加一句 <code>turtle.dot(20)</code>，画个点告诉你它停在哪儿。'
        ],
        tip: '重叠的线你看不出来，但海龟的位置确实变了。'
      },
      {
        t: 'fd 和 bk 是一对',
        p: [
          '它们写法一模一样：<b>括号里都写步数</b>，都不改变方向。',
          '<code>fd(50)</code> 往前走 50 步；<code>bk(50)</code> 往后退 50 步。',
          '记住这两个缩写：<b>forward = 前，back = 后</b>。判断题最爱考这个。'
        ],
        tip: 'fd 是 forward，bk 是 back，别记反。'
      },
      {
        t: '那 bk 有什么用？',
        p: [
          '既然能画布上退回来，为什么还要后退？因为<b>画笔的位置变了，方向没变</b>。',
          '比如你想让海龟回到原点、但还朝右，<code>bk</code> 就是最省事的办法。',
          '后面画「一条线、退回来、换个高点再画一条」这种图案时，你会天天用到它。'
        ],
        tip: '位置和方向是两件事，bk 只改位置。'
      }
    ]
  },

  walk: {
    lead: '这一课的程序也很短：出去 120 步，再原路退回 120 步。我们看看它是怎么写的。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.fd(120)\nturtle.bk(120)\nturtle.done()',
        note: '四行做三件事：<b>打开工具箱 → 出去再回来 → 收尾停住。</b>'
      },
      {
        t: '第 1 行：打开工具箱',
        code: 'import turtle',
        note: '和上一课一样，先把海龟的工具拿来。<b>所有海龟程序的第一句都是它。</b>'
      },
      {
        t: '第 2、3 行：出去，再退回来',
        code: 'turtle.fd(120)\nturtle.bk(120)',
        note: '先往前 120 步，画出一条长线；再往后 120 步，<b>沿着原路退回去</b>。两次步数一样，所以正好回到起点。',
        tip: '把 bk 里的 120 改成 60，海龟就只退回一半，停在中间。'
      },
      {
        t: '第 4 行：收尾',
        code: 'turtle.done()',
        note: '还是那句「画完了，停住」。<b>少了它，窗口一闪就关</b>，你连那条线都来不及看。',
        tip: 'import 开头、done 收尾 —— 这两句是固定搭配。'
      }
    ]
  },

  tf: [
    { q: '<code>turtle.bk(100)</code> 是让海龟往后退 100 步。', a: true,
      why: 'bk 是 back，后退。' },
    { q: '让海龟后退的时候，它会先转过身来，再往前走。', a: false,
      why: '后退不转身。头还朝着原来的方向，只是身子往回挪。' },
    { q: '先 <code>turtle.fd(100)</code> 再 <code>turtle.bk(100)</code>，海龟会回到出发点。', a: true,
      why: '前进多少、后退多少，正好抵消。' },
    { q: '<code>turtle.bk(30)</code> 画的线，比 <code>turtle.bk(80)</code> 画的线更长。', a: false,
      why: '30 比 80 小，退得近，线更短。' },
    { q: 'bk 是 back 的缩写。', a: true,
      why: 'back 就是“回来、后退”。' },
    { q: '海龟后退的时候，头会朝向相反的方向。', a: false,
      why: '不转身。头朝的方向一直没变，变的是“往哪边挪”。' },
    { q: '<code>turtle.bk(0)</code> 是退 0 步，什么线也不会画出来。', a: true,
      why: '退 0 步就是没动，起点终点是同一个点。' },
    { q: '想回到原地，前进 120 步之后要后退 60 步。', a: false,
      why: '前进多少就要后退多少，应该是 120。' },
    { q: '后退画完也要写 <code>turtle.done()</code> 收尾。', a: true,
      why: '不管画什么，最后都要 done，不然窗口会关掉。' },
    { q: '写 <code>bk</code> 的时候不用加括号，直接写数字。', a: false,
      why: '和 fd 一样，数字要放在圆括号里。' }
  ],

  mc: [
    { q: '想让海龟往后退，用哪一句？',
      opts: ['<code>turtle.bk(100)</code>', '<code>turtle.fd(100)</code>'], a: 0,
      why: 'bk 是后退，fd 是前进。' },
    { q: 'bk 是哪个英文词的缩写？',
      opts: ['back', 'forward'], a: 0,
      why: 'back 是回来、后退。' },
    { q: '先 <code>fd(100)</code> 再 <code>bk(100)</code>，海龟停在哪里？',
      opts: ['回到出发点', '停在前方 200 步的地方'], a: 0,
      why: '去 100、回 100，正好抵消。' },
    { q: '后退的时候，海龟的身体怎么动？',
      opts: ['不转身，只是往后退', '先转过去，再往前走'], a: 0,
      why: '后退不转身，头一直朝着原来的方向。' },
    { q: '想让海龟退 60 步，写哪一句？',
      opts: ['<code>turtle.bk(6)</code>', '<code>turtle.bk(60)</code>'], a: 1,
      why: '括号里填的是 60。' },
    { q: '前进 150 步，再后退 50 步，最后离起点多远？',
      opts: ['200 步', '100 步'], a: 1,
      why: '150 去，退回 50，剩下 100。' },
    { q: '下面哪一句是让海龟后退？',
      opts: ['<code>turtle.fd(80)</code>', '<code>turtle.bk(80)</code>'], a: 1,
      why: 'bk 开头的那一句。' },
    { q: '前进 200 步之后，要退多少才回到原地？',
      opts: ['100', '200'], a: 1,
      why: '前进多少就后退多少。' },
    { q: '先 <code>fd(100)</code> 再 <code>bk(100)</code>，屏幕上那条线有多长？',
      opts: ['还是 100 步长', '变成 200 步长'], a: 0,
      why: '走的是同一条路，来回一趟，线的长度不变。' },
    { q: '后退之后想再往前走，用哪一句？',
      opts: ['<code>turtle.bk(50)</code>', '<code>turtle.fd(50)</code>'], a: 1,
      why: 'fd 才是往前走。' }
  ],

  fill: [
    { ask: '让海龟往后退 100 步',
      code: 'import turtle\nturtle.____(100)\nturtle.done()',
      answers: ['bk', 'back'], hint: '后退的缩写，两个字母' },
    { ask: '往后退 60 步',
      code: 'import turtle\nturtle.bk(____)\nturtle.done()',
      answers: ['60'], hint: '括号里填 60' },
    { ask: '先走 100 步，再退回原地',
      code: 'import turtle\nturtle.fd(100)\nturtle.bk(____)\nturtle.done()',
      answers: ['100'], hint: '要走回来，退多少才够' },
    { ask: '程序一开头，先把工具箱打开',
      code: '____ turtle\nturtle.bk(40)\nturtle.done()',
      answers: ['import'], hint: '六个字母' },
    { ask: '走三步：前进 50、后退 20、再前进 50',
      code: 'import turtle\nturtle.fd(50)\nturtle.bk(20)\nturtle.____(50)\nturtle.done()',
      answers: ['fd', 'forward'], hint: '第三句又是往前走' },
    { ask: '只后退 1 步',
      code: 'import turtle\nturtle.bk(____)\nturtle.done()',
      answers: ['1'], hint: '最小的正整数' },
    { ask: '前进 80 步，再后退 50 步',
      code: 'import turtle\nturtle.fd(80)\nturtle.bk(____)\nturtle.done()',
      answers: ['50'], hint: '题目里写的 50' },
    { ask: '后退 25 步',
      code: 'import turtle\nturtle.bk(____)\nturtle.done()',
      answers: ['25'], hint: '括号里填 25' },
    { ask: '前进 200 步，再退回一半',
      code: 'import turtle\nturtle.fd(200)\nturtle.bk(____)\nturtle.done()',
      answers: ['100'], hint: '200 的一半' },
    { ask: '先退 70 步，再往前走 70 步，正好回到原地',
      code: 'import turtle\nturtle.bk(70)\nturtle.fd(____)\nturtle.done()',
      answers: ['70'], hint: '要抵消掉 70' }
  ],

  program: {
    title: '去 120 步，再退回原点',
    note: '屏幕上只有一条线，因为来回走的是同一条路。但你能看见小海龟真的爬回来 —— 这就是"前进多少，就后退多少"。',
    code: 'import turtle\nturtle.fd(120)\nturtle.bk(120)\nturtle.done()'
  }
};
