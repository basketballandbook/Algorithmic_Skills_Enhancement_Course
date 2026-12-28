/* 游戏篇 第 45 课 · 加分的秘密 —— 全局第 105 课 */
window.LESSON_105 = {
  id: 'L105',
  g: 105,
  no: '游戏篇 第 45 课',
  title: '加分的秘密',
  desc: '答对 +2 / 答错 -1',
  animal: 'sandcat',

  teach: {
    pages: [
      {
        t: '答对加分不稀奇，答错扣分才刺激',
        p: [
          '前面几课都是「答对加一，答错不加」。',
          '但真正的答题游戏是<b>答错要扣分</b>的 —— 这样才有紧张感。',
          '而且答对可以加<b>更多</b>（比如加 2），让分差拉得开。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <rect x="26" y="16" width="270" height="34" rx="8" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
      <text x="40" y="39" font-size="11.5" font-family="Consolas,monospace" fill="#3f8a2f">fen = fen + 2　← 答对</text>
      <rect x="26" y="58" width="270" height="34" rx="8" fill="#ffedeb" stroke="#f5b3ae" stroke-width="2"/>
      <text x="40" y="81" font-size="11.5" font-family="Consolas,monospace" fill="#a3332c">fen = fen - 1　← 答错</text>
      <text x="26" y="104" font-size="10" font-weight="700" fill="#78907c">同一个盒子，一加一减</text>
    </svg>`,
        note: '答对加 2，答错减 1'
      },
      {
        t: '计分器：fen = 0',
        p: [
          '<b><code>fen = 0</code></b> —— 分数从 0 开始。',
          '它和「计数器」是同一个东西，只是名字（fen = 分）更贴切。',
          '叫 deng 也行、score 也行、fen 也行 —— <b>名字只要看得懂。</b>',
          '<b>写在外面，所有题之前。</b>'
        ],
        tip: '计分器 = 能加能减的计数器。'
      },
      {
        t: '答对加 2：fen = fen + 2',
        p: [
          '<b><code>fen = fen + 2</code></b>',
          '在原来基础上加 2 —— <b>不是设成 2</b>。',
          '所以连着答对两题：0 → 2 → 4，正好 4 分。',
          '<b>写成 <code>fen = 2</code> 就永远只有 2 分</b>，这是最常见的错。'
        ],
        tip: '自增（+= 形式）必须写成「盒子 = 盒子 + 数」。'
      },
      {
        t: '答错扣 1：fen = fen - 1',
        p: [
          '<b><code>fen = fen - 1</code></b>',
          '这就是这一课的新东西：<b>减号也能用在计分器上。</b>',
          '第 72 课「按空格变小」用过减法，这里是用在分数上。',
          '<b>计数器的本质是「盒子 = 盒子 ± 数」，加和减都行。</b>'
        ],
        tip: '别只想着「加」，减也是一种更新方式。'
      },
      {
        t: '分数会变成负数吗',
        p: [
          '<b>会！</b>如果第一题就答错：<code>0 - 1 = -1</code>。',
          '分数变成负数看起来有点怪，但<b>不算错</b> —— 很多游戏就是这样。',
          '如果不想让它变负，可以加一句判断：',
          '<code>if fen &gt; 0: fen = fen - 1</code>',
          '<b>「要不要允许负数」是个设计选择，没有对错。</b>'
        ],
        tip: '想保护分数，就加一个下限判断（和变小那课一样）。'
      },
      {
        t: '为什么加 2 减 1',
        p: [
          '这是一个<b>平衡设计</b>：答对得 2 分，答错扣 1 分。',
          '意味着「答对两题可以抵消答错一题」—— 稍微宽容一点。',
          '如果加 1 减 1，那就是「对一题、错一题，白玩」。',
          '如果加 2 减 2，也一样白玩。<b>加分比扣分多，玩家才愿意冒险答题。</b>',
          '<b>游戏数值设计，就是这么调出来的。</b>'
        ],
        tip: '加分和扣分的比例，决定了游戏的「宽容度」。'
      }
    ]
  },

  walk: {
    lead: '这段程序十七行：答对加 2 分，答错扣 1 分，最后报总分。',
    steps: [
      {
        t: '先看整段程序',
        code: 'fen = 0\na = input("太阳从哪边升起？")\nif a == "东边" or a == "东方":\n    print("对！加 2 分")\n    fen = fen + 2\nelse:\n    print("不对，扣 1 分")\n    fen = fen - 1\nb = input("一年有几个月？")\nif b == "12":\n    print("对！加 2 分")\n    fen = fen + 2\nelse:\n    print("不对，扣 1 分")\n    fen = fen - 1\nprint("你的分数是", fen)',
        note: '<b>两道题，每道题都有「加 2」和「减 1」两条路</b>。'
      },
      {
        t: '第 1、2 行：计分器 + 第一题',
        code: 'fen = 0\na = input("太阳从哪边升起？")',
        note: '<b>分数从 0 开始</b>，然后出题、收答案（文字，不套 int）。'
      },
      {
        t: '第 3~8 行：两条路，一加一减',
        code: 'if a == "东边" or a == "东方":\n    print("对！加 2 分")\n    fen = fen + 2\nelse:\n    print("不对，扣 1 分")\n    fen = fen - 1',
        note: '<b>答对 → <code>fen = fen + 2</code>；答错 → <code>fen = fen - 1</code>。</b>两条路必走一条，所以分数一定会变。'
      },
      {
        t: '这一段：第二题，结构一样 ／ 报总分',
        code: 'b = input("一年有几个月？")\nif b == "12":\n    print("对！加 2 分")\n    fen = fen + 2\nelse:\n    print("不对，扣 1 分")\n    fen = fen - 1\nprint("你的分数是", fen)',
        note: '和第一题完全一样，<b>只是答案只有一个（12）</b>，不用 or。<br><br>两题都做完，分数已经算好，直接显示。<b>两题全对是 4 分；对一错一是 1 分；全错是 -2 分。</b>'
      }
    ]
  },

  tf: [
    { q: '答对加 2 分写 <code>fen = fen + 2</code>。', a: true,
      why: '在原来基础上加 2。' },
    { q: '答错扣 1 分写 <code>fen = fen - 1</code>。', a: true,
      why: '减号就是扣分。' },
    { q: '<code>fen</code> 一开始是 0。', a: true,
      why: '从 0 分开始。' },
    { q: '计分器只能用加号，不能用减号。', a: false,
      why: '减号也能用，就是扣分。' },
    { q: '多个答案都算对，可以用 <code>or</code>。', a: true,
      why: '同上几课。' },
    { q: '答对两题（每题加 2 分）就是 4 分。', a: true,
      why: '2 + 2 = 4。' },
    { q: '分数不会变成负数。', a: false,
      why: '错得多就会变成负数。' },
    { q: '收答案用 <code>input</code>，不用套 <code>int</code>。', a: true,
      why: '答案是文字。' },
    { q: '扣分时要用 <code>fen = 1</code>。', a: false,
      why: '要 <code>fen = fen - 1</code>，在原来基础上减。' },
    { q: '这一课不 print 分数，分数是靠画布上的字显示的。', a: false,
      why: '这一课就是用 print 把分数报出来的。' }
  ],

  mc: [
    { q: '答对加 2 分怎么写？',
      opts: ['<code>fen = fen + 2</code>', '<code>fen = 2</code>'], a: 0,
      why: '在原来基础上加。' },
    { q: '答错扣 1 分怎么写？',
      opts: ['<code>fen = fen + 1</code>', '<code>fen = fen - 1</code>'], a: 1,
      why: '减号扣分。' },
    { q: '<code>fen</code> 一开始是几？',
      opts: ['<code>0</code>', '<code>1</code>'], a: 0,
      why: '从 0 分开始。' },
    { q: '多个答案都算对用哪个？',
      opts: ['<code>and</code>', '<code>or</code>'], a: 1,
      why: 'or 是或。' },
    { q: '答对两题（每题 2 分）是几分？',
      opts: ['<code>2</code>', '<code>4</code>'], a: 1,
      why: '2 + 2 = 4。' },
    { q: '计分器能用减号吗？',
      opts: ['能', '不能'], a: 0,
      why: '能，就是扣分。' },
    { q: '分数会变成负数吗？',
      opts: ['不会', '会'], a: 1,
      why: '错多了会变负。' },
    { q: '收答案用哪个？',
      opts: ['<code>input</code>', '<code>int(input())</code>'], a: 0,
      why: '答案是文字。' },
    { q: '最后能 print 总分吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '答错时怎么写才对？',
      opts: ['<code>fen = 1</code>', '<code>fen = fen - 1</code>'], a: 1,
      why: '在原来基础上减。' }
  ],

  fill: [
    { ask: '答对加 2 分',
      code: 'fen = 0\na = input("太阳从哪边升起？")\nif a == "东边":\n    fen = fen + ____',
      answers: ['2'], hint: '加几分' },
    { ask: '答错扣 1 分（补上符号）',
      code: 'fen = 0\na = input("太阳从哪边升起？")\nif a == "东边":\n    fen = fen + 2\nelse:\n    fen = fen ____ 1',
      answers: ['-'], hint: '一个符号：减号' },
    { ask: 'fen 一开始是 0',
      code: 'fen = ____\na = input("太阳从哪边升起？")\nif a == "东边":\n    fen = fen + 2',
      answers: ['0'], hint: '从几分开始' },
    { ask: '屏幕出现 你的分数是 几',
      code: 'fen = 4\nprint("你的分数是", ____)',
      answers: ['fen'], hint: '分数在哪个盒子' },
    { ask: '答“东”或“东方”都算对',
      code: 'a = input("太阳从哪边升起？")\nif a == "东边" ____ a == "东方":\n    print("对！")',
      answers: ['or'], hint: '两个字母' },
    { ask: '答“12”加 2 分',
      code: 'fen = 0\nb = input("一年有几个月？")\nif b == "____":\n    fen = fen + 2',
      answers: ['12'], hint: '一年几个月' },
    { ask: '答“7”加 2 分',
      code: 'fen = 0\nc = input("一星期有几天？")\nif c == "____":\n    fen = fen + 2',
      answers: ['7'], hint: '一星期几天' },
    { ask: '答“24”加 2 分',
      code: 'fen = 0\nd = input("一天有几小时？")\nif d == "____":\n    fen = fen + 2',
      answers: ['24'], hint: '一天几小时' },
    { ask: '收文字，不套 int',
      code: 'fen = 0\na = ____("太阳从哪边升起？")\nprint(a)',
      answers: ['input'], hint: '五个字母' },
    { ask: '两题都对就是 4 分',
      code: 'fen = 0\nfen = fen + 2\nfen = fen + 2\nprint(____)',
      answers: ['fen'], hint: '分数在哪个盒子' }
  ],

  program: {
    title: '答对加 2 分，答错扣 1 分',
    note: '点执行会问两道题（预填「东边、12」）。你会看到分数一题一题地变：对了两题是 4 分；要是答错一题，就变成 2 减 1 = 1 分。\n试试把答案改错，看分数怎么掉。',
    inputs: ['东边', '12'],
    code: 'fen = 0\na = input("太阳从哪边升起？")\nif a == "东边" or a == "东方":\n    print("对！加 2 分")\n    fen = fen + 2\nelse:\n    print("不对，扣 1 分")\n    fen = fen - 1\nb = input("一年有几个月？")\nif b == "12":\n    print("对！加 2 分")\n    fen = fen + 2\nelse:\n    print("不对，扣 1 分")\n    fen = fen - 1\nprint("你的分数是", fen)\n'
  }
};
