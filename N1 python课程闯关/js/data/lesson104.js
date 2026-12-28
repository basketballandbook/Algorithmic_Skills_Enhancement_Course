/* 游戏篇 第 44 课 · 判断对错 —— 全局第 104 课 */
window.LESSON_104 = {
  id: 'L104',
  g: 104,
  no: '游戏篇 第 44 课',
  title: '判断对错',
  desc: '对/错 二选一',
  animal: 'creamsheep',

  teach: {
    pages: [
      {
        t: '换个玩法：判断对错',
        p: [
          '前两课是「问一个问题，答一个词」。',
          '这一课是「<b>给你一句话，你说对还是错</b>」—— 答案只有两个字。',
          '这种题的好处是：<b>不用想答案怎么写，只要判断</b>，对小朋友更友好。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <rect x="26" y="16" width="270" height="34" rx="8" fill="#fff6cf" stroke="#e8a600" stroke-width="2"/>
      <text x="38" y="39" font-size="12" font-family="Consolas,monospace" fill="#b37f00">1 + 1 = 3，对吗？</text>
      <rect x="26" y="58" width="120" height="34" rx="8" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
      <text x="66" y="81" font-size="12" font-weight="800" fill="#3f8a2f">对</text>
      <rect x="176" y="58" width="120" height="34" rx="8" fill="#ffedeb" stroke="#f5b3ae" stroke-width="2"/>
      <text x="216" y="81" font-size="12" font-weight="800" fill="#a3332c">错</text>
    </svg>`,
        note: '答案只有「对」或「错」两个字'
      },
      {
        t: '写法：先 print 题目，再 input',
        p: [
          '<b><code>print("第 1 题：1 + 1 = 3")</code></b> —— 把题面打到屏幕上。',
          '<b><code>q = input("对还是错？")</code></b> —— 收答案（不套 int，因为是文字）。',
          '答案约定是「<b>对</b>」或「<b>错</b>」这两个字。',
          '<b>print 出题面 + input 收答案，是判断题的固定套路。</b>'
        ],
        tip: '为什么用 print 出题面？因为 input 的提示语太短，放不下整道题。'
      },
      {
        t: '关键：if 里写的是「正确答案」',
        p: [
          '这是最容易想歪的一点：',
          '第 1 题「1+1=3」<b>本身是错的</b>，所以<b>正确答案是「错」</b>。',
          '于是写 <b><code>if q == "错":</code></b> —— 答「错」才算对，才加分。',
          '<b>if 里比的是「这道题的正确答案」，不是「你答了什么」。</b>'
        ],
        tip: '这句话理解错了，整课就全反了。'
      },
      {
        t: '题目是对的，就写 if q == "对"',
        p: [
          '第 2 题「4+5=9」<b>本身是对的</b>，所以正确答案是「对」。',
          '于是写 <b><code>if q == "对":</code></b>',
          '<b>题目和 if 里的答案必须一致</b>：',
          '题目错的 → if 写 "错"　　题目对的 → if 写 "对"',
          '<b>写反了的话，答对的人反而得不到分。</b>'
        ],
        tip: '每道题都要先想清楚「这题到底对不对」。'
      },
      {
        t: '答错也要说清楚',
        p: [
          'else 分支里要<b>告诉人家正确答案</b>：',
          '<code>print("不对，这题是错的")</code> / <code>print("不对，这题是对的")</code>',
          '这样答错的人也知道「原来是我判断错了」，不是「我打错字了」。',
          '<b>反馈要具体：是「答案错」还是「格式错」，不一样。</b>'
        ],
        tip: '好反馈能让人学到东西，坏反馈只会让人困惑。'
      },
      {
        t: '三道题 = 三段一样的结构',
        p: [
          '每一段都是：<b>print 题面 → input → if/else → 加分</b>。',
          '三道题就是三段抄下来，<b>只是题面和答案不同</b>。',
          '这样写很啰嗦，但<b>现在只能这样</b> —— 等学了「列表 + 循环」就能简化。',
          '<b>先写对，再写短</b> —— 这是学编程的正常顺序。'
        ],
        tip: '啰嗦但正确的代码，比短但错的代码好一百倍。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十七行：三道判断题，答对一题加一分。',
    steps: [
      {
        t: '先看整段程序',
        code: 'deng = 0\nprint("第 1 题：1 + 1 = 3")\nq = input("对还是错？")\nif q == "错":\n    print("对！这题是错的")\n    deng = deng + 1\nelse:\n    print("不对，这题是错的")\nprint("第 2 题：4 + 5 = 9")\nq = input("对还是错？")\nif q == "对":\n    print("对！这题是对的")\n    deng = deng + 1\nelse:\n    print("不对，这题是对的")\nprint("第 3 题：2 比 5 大")\nq = input("对还是错？")\nif q == "错":\n    print("对！这题是错的")\n    deng = deng + 1\nelse:\n    print("不对，这题是错的")\nprint("你答对了", deng, "题")',
        note: '<b>三段结构一样</b>，只有题面和正确答案不同。'
      },
      {
        t: '第 1~3 行：计数器 + 第一题',
        code: 'deng = 0\nprint("第 1 题：1 + 1 = 3")\nq = input("对还是错？")',
        note: '<b>计数器在最前</b>。然后 print 出题面、input 收答案（不套 int）。'
      },
      {
        t: '第 4~8 行：判断第一题',
        code: 'if q == "错":\n    print("对！这题是错的")\n    deng = deng + 1',
        note: '<b>「1+1=3」本身是错的，所以正确答案是「错」</b> —— 答「错」才加分。这就是「if 里写正确答案」。'
      },
      {
        t: '这一段：第二、三题 ／ 统计',
        code: 'print("第 2 题：4 + 5 = 9")\nq = input("对还是错？")\nif q == "对":\n    print("对！这题是对的")\n    deng = deng + 1\nelse:\n    print("不对，这题是对的")\nprint("第 3 题：2 比 5 大")\nq = input("对还是错？")\nif q == "错":\n    print("对！这题是错的")\n    deng = deng + 1\nelse:\n    print("不对，这题是错的")\nprint("你答对了", deng, "题")',
        note: '第二题<b>本身是对的</b>，所以 if 里写 <code>"对"</code>；第三题「2 比 5 大」<b>是错的</b>，if 里写 <code>"错"</code>。<br><br>三题之后显示总分。'
      }
    ]
  },

  tf: [
    { q: '判断题的答案只有「对」和「错」两种。', a: true,
      why: '二选一。' },
    { q: '题目说错了，要答「错」才算对。', a: true,
      why: '答案要和题目一致。' },
    { q: '答对就加一。', a: true,
      why: 'deng = deng + 1。' },
    { q: '答错不用告诉正确答案。', a: false,
      why: '要告诉，玩的人才知道错在哪。' },
    { q: '计数器一开始是 0。', a: true,
      why: '从零开始。' },
    { q: '判断题可以有好几道。', a: true,
      why: '一道一道问。' },
    { q: '答案不用完全一样，沾边就算对。', a: false,
      why: '要完全一样（对 / 错）。' },
    { q: '答「对」和答「错」都算对。', a: false,
      why: '要看题目本身对不对。' },
    { q: '判断题不需要计数器。', a: false,
      why: '要，不然不知道答对几题。' },
    { q: '最后可以统计答对几题。', a: true,
      why: 'print 总分。' }
  ],

  mc: [
    { q: '判断题答案有几种？',
      opts: ['两种', '三种'], a: 0,
      why: '对或错。' },
    { q: '题目说错了，答什么才对？',
      opts: ['对', '错'], a: 1,
      why: '答错才对。' },
    { q: '答对怎么记？',
      opts: ['<code>deng = deng + 1</code>', '<code>deng = 1</code>'], a: 0,
      why: '在原来基础上加。' },
    { q: '计数器一开始是几？',
      opts: ['<code>1</code>', '<code>0</code>'], a: 1,
      why: '从 0 开始。' },
    { q: '答错时告诉正确答案吗？',
      opts: ['要', '不要'], a: 0,
      why: '要告诉。' },
    { q: '答案比较用哪个符号？',
      opts: ['<code>=</code>', '<code>==</code>'], a: 1,
      why: '两个等号是比较。' },
    { q: '判断题能有好几道吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '答「对」和答「错」都算对吗？',
      opts: ['是', '不是'], a: 1,
      why: '要看题目。' },
    { q: '判断题要计数器吗？',
      opts: ['不要', '要'], a: 1,
      why: '要统计。' },
    { q: '最后能统计答对几题吗？',
      opts: ['能', '不能'], a: 0,
      why: '能。' }
  ],

  fill: [
    { ask: '题目说错了，答“错”才对',
      code: 'q = input("1+1=3，对吗？")\nif q == "____":\n    print("对！")',
      answers: ['错'], hint: '一个汉字' },
    { ask: '题目说对了，答“对”才对',
      code: 'q = input("1+1=2，对吗？")\nif q == "____":\n    print("对！")',
      answers: ['对'], hint: '一个汉字' },
    { ask: '答对加一',
      code: 'deng = 0\nq = input("1+1=2，对吗？")\nif q == "对":\n    deng = deng + ____',
      answers: ['1'], hint: '加多少' },
    { ask: '不是“对”就是答错了',
      code: 'q = input("1+1=2，对吗？")\nif q == "对":\n    print("对！")\n____:\n    print("不对，这题是对的")',
      answers: ['else'], hint: '剩下的情况' },
    { ask: 'deng 一开始是 0',
      code: 'deng = ____\nq = input("1+1=2，对吗？")\nif q == "对":\n    deng = deng + 1',
      answers: ['0'], hint: '从几开始数' },
    { ask: '这是错的',
      code: 'q = input("1+1=3，对吗？")\nif q == "____":\n    print("对！")',
      answers: ['错'], hint: '1+1 不等于 3' },
    { ask: '这是对的',
      code: 'q = input("1+1=2，对吗？")\nif q == "____":\n    print("对！")',
      answers: ['对'], hint: '1+1 等于 2' },
    { ask: '这是错的（3+3=7）',
      code: 'q = input("3+3=7，对吗？")\nif q == "____":\n    print("对！")',
      answers: ['错'], hint: '3+3 等于几' },
    { ask: '这是错的（2>5）',
      code: 'q = input("2 比 5 大，对吗？")\nif q == "____":\n    print("对！")',
      answers: ['错'], hint: '2 比 5 大吗' },
    { ask: '这是对的（10-4=6）',
      code: 'q = input("10-4=6，对吗？")\nif q == "____":\n    print("对！")',
      answers: ['对'], hint: '10 减 4 等于 6 吗' }
  ],

  program: {
    title: '三道判断题，答对几题？',
    note: '点执行会连出三道判断题（预填「错、对、错」）。每题答对 deng 加一，最后统计。\n注意 if 里写的是「这道题的正确答案」—— 所以第一题本身就是错的，要答「错」才算对。',
    inputs: ['错', '对', '错'],
    code: 'deng = 0\nprint("第 1 题：1 + 1 = 3")\nq = input("对还是错？")\nif q == "错":\n    print("对！这题是错的")\n    deng = deng + 1\nelse:\n    print("不对，这题是错的")\nprint("第 2 题：4 + 5 = 9")\nq = input("对还是错？")\nif q == "对":\n    print("对！这题是对的")\n    deng = deng + 1\nelse:\n    print("不对，这题是对的")\nprint("第 3 题：2 比 5 大")\nq = input("对还是错？")\nif q == "错":\n    print("对！这题是错的")\n    deng = deng + 1\nelse:\n    print("不对，这题是错的")\nprint("你答对了", deng, "题")\n'
  }
};
