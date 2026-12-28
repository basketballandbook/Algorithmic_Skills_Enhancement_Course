/* 游戏篇 第 43 课 · 问答游戏 —— 全局第 103 课 */
window.LESSON_103 = {
  id: 'L103',
  g: 103,
  no: '游戏篇 第 43 课',
  title: '问答游戏',
  desc: 'or 多答案 + 计数器',
  animal: 'peachpig',

  teach: {
    pages: [
      {
        t: '问几道题，答对一题加一分',
        p: [
          '猜水果是一题。这一课做<b>一套题</b>：问三道，最后算总分。',
          '每道题的流程都一样：',
          '<b>print 题目 → input 收答案 → if 判断 → 答对就加分</b>',
          '三道题就是「同一段流程抄三遍」—— 因为现在还没学循环列表，只能一道道写。'
        ],
        tip: '这是「问答游戏」的标准骨架。',
        demo: `<svg viewBox="0 0 320 108">
      <g font-size="9" fill="#5b6c78">
        <rect x="24" y="14" width="200" height="24" rx="6" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="1.8"/>
        <text x="34" y="30">第 1 题　太阳从哪边升起？</text>
        <rect x="24" y="44" width="200" height="24" rx="6" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="1.8"/>
        <text x="34" y="60">第 2 题　一年有几个月？</text>
        <rect x="24" y="74" width="200" height="24" rx="6" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="1.8"/>
        <text x="34" y="90">第 3 题　一个月大约几天？</text>
      </g>
      <rect x="242" y="34" width="56" height="44" rx="9" fill="#fff6cf" stroke="#e8a600" stroke-width="2.5"/>
      <text x="252" y="52" font-size="9" font-weight="800" fill="#b37f00">答对</text>
      <text x="256" y="70" font-size="14" font-weight="900" fill="#b37f00">3</text>
    </svg>`
      },
      {
        t: '计数器：deng = 0',
        p: [
          '<b><code>deng = 0</code></b> —— 答对几题，从 0 开始。',
          '答对一次就 <b><code>deng = deng + 1</code></b>。',
          '<b>一定要写在最前面（所有题之前）</b>，不然它会被重置。',
          '这和前面所有计数器一样（第 71、100 课）。'
        ],
        tip: '计数器在最前面，加一在每个判断里。'
      },
      {
        t: '有的题有两个正确答案',
        p: [
          '「太阳从哪边升起？」—— 答「东边」对，答「东方」也算对。',
          '这时候用 <b><code>or</code></b> 把两个条件连起来：',
          '<b><code>if a == "东边" or a == "东方":</code></b>',
          '读作「是东边 <b>或者</b> 是东方，都算对」。',
          '<b>or 只要一个成立就够</b>（第 36 课学的）。'
        ],
        tip: '多个正确写法 → 用 or 列出来。'
      },
      {
        t: '题目和答案要一一对应',
        p: [
          '三道题的答案都是<b>文字</b>，所以全部不套 int：',
          '<code>a = input("太阳从哪边升起？")</code>',
          '<code>b = input("一年有几个月？")</code>',
          '<code>c = input("一个月大约有几天？")</code>',
          '<b>注意：即使答案是数字（12、30），也用了引号当文字比</b> —— 这比套 int 更省事。',
          '（因为不用算数，只想知道「写得对不对」。）'
        ],
        tip: '只比较文字的话，数字答案也当文字收，更简单。'
      },
      {
        t: '最后统计总分',
        p: [
          '<b><code>print("你答对了", deng, "题")</code></b>',
          '这一句在<b>所有题之后</b>，所以 deng 已经加完了。',
          '显示出来是「你答对了 3 题」。',
          '<b>「先收集，最后统计」—— 这是所有计分程序的骨架。</b>'
        ],
        tip: '统计放最后，因为它要用到累加完的结果。'
      },
      {
        t: '这一课和「猜数字」的共同点',
        p: [
          '你会发现：<b>问答游戏和猜数字是同一个结构</b>。',
          '<b>猜数字</b>：抽答案 → 你猜 → 比 → 计数',
          '<b>问答</b>：出题 → 你答 → 比 → 计数',
          '区别只是「答案从哪来」（随机 or 写死）和「比什么」（数字 or 文字）。',
          '<b>游戏做多了你会发现：结构就那么几种，玩法千变万化。</b>'
        ],
        tip: '抓住结构，比记住代码更重要。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十七行：三道问答题，每答对一题加一分，最后统计。',
    steps: [
      {
        t: '先看整段程序',
        code: 'deng = 0\na = input("太阳从哪边升起？")\nif a == "东边" or a == "东方":\n    print("对！")\n    deng = deng + 1\nelse:\n    print("不对，是东边")\nb = input("一年有几个月？")\nif b == "12":\n    print("对！")\n    deng = deng + 1\nelse:\n    print("不对，是 12")\nc = input("一个月大约有几天？")\nif c == "30":\n    print("对！")\n    deng = deng + 1\nelse:\n    print("不对，是 30")\nprint("你答对了", deng, "题")',
        note: '<b>三道题结构完全一样</b>，只是题目和答案不同。'
      },
      {
        t: '第 1、2 行：计数器 + 第一题',
        code: 'deng = 0\na = input("太阳从哪边升起？")',
        note: '<b>计数器在最前面</b>，然后出第一题、收答案（文字，不套 int）。'
      },
      {
        t: '第 3~7 行：两个答案都算对',
        code: 'if a == "东边" or a == "东方":\n    print("对！")\n    deng = deng + 1',
        note: '<b>「东边」或「东方」都算对</b>，用 or 连两个条件。答对就加分。'
      },
      {
        t: '这一段：第二、三题 ／ 统计总分',
        code: 'b = input("一年有几个月？")\nif b == "12":\n    print("对！")\n    deng = deng + 1\nelse:\n    print("不对，是 12")\nc = input("一个月大约有几天？")\nif c == "30":\n    print("对！")\n    deng = deng + 1\nelse:\n    print("不对，是 30")\nprint("你答对了", deng, "题")',
        note: '结构和第一题一样，只是答案只有一个（"12"、"30"）。<b>注意答案虽然是数字，但加了引号当文字比。</b><br><br>所有题之后，<b>deng 已经加完了</b>，直接显示。显示「你答对了 3 题」或「2 题」之类。'
      }
    ]
  },

  tf: [
    { q: '问答游戏用计数器记答对几题。', a: true,
      why: 'deng 从 0 开始加。' },
    { q: '多个答案都算对时用 <code>or</code> 连起来。', a: true,
      why: '有一个成立就够。' },
    { q: '<code>deng = deng + 1</code> 是记答对一题。', a: true,
      why: '在原来基础上加。' },
    { q: '答错就不用说了。', a: false,
      why: '要告诉正确答案。' },
    { q: '收答案用 <code>input</code>，不用套 <code>int</code>。', a: true,
      why: '答案是文字。' },
    { q: '计数器一开始是 0。', a: true,
      why: '从零开始数。' },
    { q: '<code>or</code> 表示两个条件都要成立。', a: false,
      why: '那是 and。or 只要一个成立。' },
    { q: '最后可以统计答对几题。', a: true,
      why: 'print 出来。' },
    { q: '答案只要沾边就算对，不用完全一样。', a: false,
      why: '默认要完全一样，除非你用 or 把别的写法也列上。' },
    { q: '问答游戏不能有多个问题。', a: false,
      why: '可以一道一道问下去。' }
  ],

  mc: [
    { q: '记答对几题用什么？',
      opts: ['计数器', '列表'], a: 0,
      why: '一个盒子数数。' },
    { q: '多个答案都算对用什么连？',
      opts: ['<code>and</code>', '<code>or</code>'], a: 1,
      why: 'or 是“或”。' },
    { q: '答对一题怎么写？',
      opts: ['<code>deng = deng + 1</code>', '<code>deng = 1</code>'], a: 0,
      why: '在原来基础上加。' },
    { q: '收答案用哪个？',
      opts: ['<code>input</code>', '<code>int(input())</code>'], a: 0,
      why: '答案是文字。' },
    { q: '计数器一开始是几？',
      opts: ['<code>1</code>', '<code>0</code>'], a: 1,
      why: '从 0 开始。' },
    { q: '<code>or</code> 是什么意思？',
      opts: ['两个有一个成立就行', '两个都要成立'], a: 0,
      why: '或。' },
    { q: '答错时要告诉答案吗？',
      opts: ['不要', '要'], a: 1,
      why: '要告诉。' },
    { q: '最后能统计答对几题吗？',
      opts: ['能', '不能'], a: 0,
      why: '能。' },
    { q: '答案要完全一样才算对吗？',
      opts: ['不用', '要'], a: 1,
      why: '默认要完全一样。' },
    { q: '问答游戏能有多个问题吗？',
      opts: ['不能', '能'], a: 1,
      why: '一道道问下去。' }
  ],

  fill: [
    { ask: '答对时 deng 加一',
      code: 'a = input("太阳从哪边升起？")\ndeng = 0\nif a == "东边":\n    deng = deng + ____',
      answers: ['1'], hint: '加多少' },
    { ask: '答“东”或“东方”都算对',
      code: 'a = input("太阳从哪边升起？")\nif a == "东边" ____ a == "东方":\n    print("对！")',
      answers: ['or'], hint: '两个字母，或者' },
    { ask: '答错说“不对，是东边”',
      code: 'a = input("太阳从哪边升起？")\nif a == "东边":\n    print("对！")\nelse:\n    print("不对，是____")',
      answers: ['东边'], hint: '两个汉字' },
    { ask: 'deng 一开始是 0',
      code: 'deng = ____\na = input("太阳从哪边升起？")\nif a == "东边":\n    deng = deng + 1',
      answers: ['0'], hint: '从几开始数' },
    { ask: '屏幕出现 你答对了 几 题',
      code: 'deng = 3\nprint("你答对了", ____, "题")',
      answers: ['deng'], hint: '计数器叫什么' },
    { ask: '答“12”算对',
      code: 'b = input("一年有几个月？")\nif b == "____":\n    print("对！")',
      answers: ['12'], hint: '一年几个月' },
    { ask: '答“30”算对',
      code: 'c = input("一个月大约几天？")\nif c == "____":\n    print("对！")',
      answers: ['30'], hint: '大约几天' },
    { ask: '收文字，不要套 int',
      code: 'a = ____("太阳从哪边升起？")\nprint(a)',
      answers: ['input'], hint: '五个字母' },
    { ask: '答错说“不对，是 12”',
      code: 'b = input("一年有几个月？")\nif b == "12":\n    print("对！")\n____:\n    print("不对，是 12")',
      answers: ['else'], hint: '剩下的情况' },
    { ask: '屏幕出现 你答对了 几 题（补上那个词）',
      code: 'deng = 2\nprint("你答对了", deng, "____")',
      answers: ['题'], hint: '一个汉字' }
  ],

  program: {
    title: '三道问答题，看你答对几题',
    note: '点执行会连问三道题（预填「东边、12、30」）。答对一题 deng 加一，最后统计总分。第一题答「东方」也算对 —— 因为用了 or 把两种写法都列上了。',
    inputs: ['东边', '12', '30'],
    code: 'deng = 0\na = input("太阳从哪边升起？")\nif a == "东边" or a == "东方":\n    print("对！")\n    deng = deng + 1\nelse:\n    print("不对，是东边")\nb = input("一年有几个月？")\nif b == "12":\n    print("对！")\n    deng = deng + 1\nelse:\n    print("不对，是 12")\nc = input("一个月大约有几天？")\nif c == "30":\n    print("对！")\n    deng = deng + 1\nelse:\n    print("不对，是 30")\nprint("你答对了", deng, "题")\n'
  }
};
