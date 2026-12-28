/* 游戏篇 第 40 课 · 猜拳记分 —— 全局第 100 课 */
window.LESSON_100 = {
  id: 'L100',
  g: 100,
  no: '游戏篇 第 40 课',
  title: '猜拳记分',
  desc: '三个计数器 + 多局',
  animal: 'coralrabbit',

  teach: {
    pages: [
      {
        t: '一局不过瘾，玩五局',
        p: [
          '一局定输赢太靠运气。',
          '改成<b>玩五局，最后看谁赢得多</b> —— 这才像真的比赛。',
          '要做这件事，需要<b>三个计数器</b>：赢、输、平。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <g font-size="10.5" font-weight="800">
        <rect x="26" y="26" width="80" height="44" rx="8" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
        <text x="40" y="45" fill="#3f8a2f">赢 ying</text>
        <text x="44" y="63" font-size="14" fill="#2f5d24">0 → 2</text>
        <rect x="120" y="26" width="80" height="44" rx="8" fill="#ffedeb" stroke="#f5b3ae" stroke-width="2"/>
        <text x="134" y="45" fill="#a3332c">输 shu</text>
        <text x="138" y="63" font-size="14" fill="#a3332c">0 → 1</text>
        <rect x="214" y="26" width="80" height="44" rx="8" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2"/>
        <text x="228" y="45" fill="#2f78a8">平 ping</text>
        <text x="232" y="63" font-size="14" fill="#2f78a8">0 → 2</text>
      </g>
      <text x="26" y="94" font-size="10" font-weight="700" fill="#78907c">三个计数器各数各的</text>
    </svg>`,
        note: '赢、输、平，三个计数器各自加一'
      },
      {
        t: '三个计数器，都从 0 开始',
        p: [
          '<b><code>ying = 0</code></b> 赢了几局',
          '<b><code>shu = 0</code></b> 输了几局',
          '<b><code>ping = 0</code></b> 平了几局',
          '<b>三个都写在循环外面、之前</b> —— 这样它们才能一直累加。'
        ],
        tip: '计数器写在循环外，这是死规矩。'
      },
      {
        t: '每局都要重新抽电脑的出拳',
        p: [
          '<code>c = random.randint(1, 3)</code> —— <b>这一行必须在循环里面</b>。',
          '写在里面 → 每局都换一个出拳，五局五个不同的 c。',
          '写在外面 → 五局电脑都出同一个，那就不是比赛了。',
          '<b>「每局都不一样」= 写在循环里。</b>（第 93 课讲过这个规律。）'
        ],
        tip: '随机写在循环里，才每局都变。'
      },
      {
        t: '每题判定，给对应的计数器加一',
        p: [
          '<b>平局</b> → <code>ping = ping + 1</code>',
          '<b>赢了</b> → <code>ying = ying + 1</code>',
          '<b>输了</b> → <code>shu = shu + 1</code>',
          '注意<b>每局只会加一个</b> —— 因为三条路只走一条。',
          '所以最后 <code>ying + shu + ping</code> 一定等于 5。'
        ],
        tip: '可以验算：三个数加起来应该等于总局数。'
      },
      {
        t: '循环结束后，三个数都还在',
        p: [
          '这是计数器的好处：<b>循环结束了，它们的值还保留着</b>。',
          '所以循环外面可以直接统计：',
          '<code>print("五局结果：赢", ying, "局，输", shu, "局，平", ping, "局")</code>',
          '如果计数器写在循环里，每轮就重置成 0，<b>最后永远是 0</b>。'
        ],
        tip: '计分器能跨局累加，全靠写在循环外。'
      },
      {
        t: '这一课的三个新东西',
        p: [
          '<b>① 三个计数器同时用</b> —— 赢/输/平各一个',
          '<b>② 循环里既有随机又有人工输入</b> —— 每局电脑出、你也出',
          '<b>③ 用 str(i + 1) 做「第几局」的提示</b>',
          '第③点值得一提：<code>"第 " + str(i + 1) + " 局"</code> —— 因为 i 从 0 开始，所以要加一才是「第 1 局」。',
          '<b>把数字拼进提示语，是让输入框更友好的常用手法。</b>'
        ],
        tip: 'i 从 0 开始，所以「第几局」要写 i + 1。'
      }
    ]
  },

  walk: {
    lead: '这段程序十九行：三个计数器 + 五局循环，最后统计。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nying = 0\nshu = 0\nping = 0\nfor i in range(5):\n    c = random.randint(1, 3)\n    u = int(input("第 " + str(i + 1) + " 局，你出："))\n    if u == c:\n        ping = ping + 1\n        print("平局")\n    elif (u == 1 and c == 2) or (u == 2 and c == 3) or (u == 3 and c == 1):\n        ying = ying + 1\n        print("你赢了这局")\n    else:\n        shu = shu + 1\n        print("你输了这局")\nprint("五局结果：赢", ying, "局，输", shu, "局，平", ping, "局")',
        note: '<b>三个计数器 → 五局循环 → 循环外统计</b>。'
      },
      {
        t: '第 2~5 行：三个计数器 + 循环头',
        code: 'ying = 0\nshu = 0\nping = 0\nfor i in range(5):',
        note: '<b>三个计数器都在循环外面</b>，所以能跨局累加。<code>range(5)</code> 就是五局。'
      },
      {
        t: '第 6、7 行：每局重新抽、重新问',
        code: '    c = random.randint(1, 3)\n    u = int(input("第 " + str(i + 1) + " 局，你出："))',
        note: '<b>抽电脑的出拳在循环里</b>，所以每局都不同。提示语用 <code>str(i + 1)</code> 拼出「第几局」。'
      },
      {
        t: '这一段：三条路，各加各的 ／ 循环外的统计',
        code: '    if u == c:\n        ping = ping + 1\n        print("平局")\n    elif (u == 1 and c == 2) or (u == 2 and c == 3) or (u == 3 and c == 1):\n        ying = ying + 1\n        print("你赢了这局")\n    else:\n        shu = shu + 1\n        print("你输了这局")\nprint("五局结果：赢", ying, "局，输", shu, "局，平", ping, "局")',
        note: '平局加 ping，赢了加 ying，输了加 shu。<b>每局只加一个</b>（三选一）。<br><br>没缩进，循环结束后执行一次。<b>三个计数器加起来一定等于 5</b> —— 可以自己验算。'
      }
    ]
  },

  tf: [
    { q: '记分要三个计数器：赢、输、平各一个。', a: true,
      why: '各数各的。' },
    { q: '计数器一开始都是 0。', a: true,
      why: '从零开始数。' },
    { q: '赢了就写 <code>ying = 1</code>。', a: false,
      why: '要 <code>ying = ying + 1</code>，在原来基础上加。' },
    { q: '平局也要数一下。', a: true,
      why: '平局也是一种结果。' },
    { q: '每局都要重新抽电脑的出拳。', a: true,
      why: '抽的那句要写在循环里。' },
    { q: '记分只用 for 循环，不用 input。', a: false,
      why: '还要问你出什么。' },
    { q: '玩五局就写 <code>range(5)</code>。', a: true,
      why: '五就是次数。' },
    { q: '计数器的加法要写在循环里，才会每局都加。', a: true,
      why: '在循环里才重复执行。' },
    { q: '五局之后不用统计，直接结束。', a: false,
      why: '统计才是记分的意义。' },
    { q: '平局不用计数。', a: false,
      why: '要计数。' }
  ],

  mc: [
    { q: '记分要几个计数器？',
      opts: ['三个（赢/输/平）', '一个'], a: 0,
      why: '三种结果。' },
    { q: '计数器一开始是几？',
      opts: ['<code>1</code>', '<code>0</code>'], a: 1,
      why: '从 0 开始。' },
    { q: '赢了怎么记？',
      opts: ['<code>ying = ying + 1</code>', '<code>ying = 1</code>'], a: 0,
      why: '在原来基础上加。' },
    { q: '每局要重新抽什么？',
      opts: ['电脑的出拳', '你的出拳'], a: 0,
      why: '电脑每局重新出。' },
    { q: '玩五局用哪个？',
      opts: ['<code>while</code>', '<code>range(5)</code>'], a: 1,
      why: '固定五次用 for。' },
    { q: '平局要数吗？',
      opts: ['要', '不要'], a: 0,
      why: '要数。' },
    { q: '记分需要问你出什么吗？',
      opts: ['不要', '要'], a: 1,
      why: '要，人手出。' },
    { q: '计数器加一写在哪？',
      opts: ['循环里', '循环外面'], a: 0,
      why: '循环里才每局都加。' },
    { q: '五局之后能统计吗？',
      opts: ['不能', '能'], a: 1,
      why: '计数器一直记着。' },
    { q: '平局不用计数吗？',
      opts: ['对', '错，要计数'], a: 1,
      why: '要计数。' }
  ],

  fill: [
    { ask: '一开始是 0（赢的次数）',
      code: 'import random\nying = ____\nshu = 0\nping = 0',
      answers: ['0'], hint: '从几开始数' },
    { ask: '一开始是 0（输的次数）',
      code: 'import random\nying = 0\nshu = ____\nping = 0',
      answers: ['0'], hint: '从几开始数' },
    { ask: 'ying 加一',
      code: 'import random\nying = 0\nc = random.randint(1, 3)\nu = 1\nif (u == 1 and c == 2):\n    ying = ying + ____',
      answers: ['1'], hint: '加多少' },
    { ask: 'shu 加一',
      code: 'import random\nshu = 0\nc = 1\nu = 3\nif not (u == c):\n    shu = shu + ____',
      answers: ['1'], hint: '加多少' },
    { ask: '屏幕出现 你赢了 几 局',
      code: 'import random\nying = 3\nprint("你赢了", ____, "局")',
      answers: ['ying'], hint: '赢的次数在哪个盒子' },
    { ask: '玩五局',
      code: 'import random\nfor i in range(____):\n    c = random.randint(1, 3)',
      answers: ['5'], hint: '玩几局' },
    { ask: '玩三局',
      code: 'import random\nfor i in range(____):\n    c = random.randint(1, 3)',
      answers: ['3'], hint: '玩几局' },
    { ask: '玩十局',
      code: 'import random\nfor i in range(____):\n    c = random.randint(1, 3)',
      answers: ['10'], hint: '玩几局' },
    { ask: '平局也数一下',
      code: 'import random\nping = 0\nc = 2\nu = 2\nif u == c:\n    ping = ping + ____',
      answers: ['1'], hint: '加多少' },
    { ask: '每局都重新抽',
      code: 'import random\nfor i in range(5):\n    c = random.randint(1, ____)\n    u = int(input("你出："))',
      answers: ['3'], hint: '三种手势' }
  ],

  program: {
    title: '玩五局，最后统计赢了几局',
    note: '点执行会连问你五次出什么（预填 1、2、3、1、2）。五局打完，会告诉你赢几局、输几局、平几局。三个计数器一直在循环外面等着记账。',
    inputs: ['1', '2', '3', '1', '2'],
    code: 'import random\nying = 0\nshu = 0\nping = 0\nfor i in range(5):\n    c = random.randint(1, 3)\n    u = int(input("第 " + str(i + 1) + " 局，你出："))\n    if u == c:\n        ping = ping + 1\n        print("平局")\n    elif (u == 1 and c == 2) or (u == 2 and c == 3) or (u == 3 and c == 1):\n        ying = ying + 1\n        print("你赢了这局")\n    else:\n        shu = shu + 1\n        print("你输了这局")\nprint("五局结果：赢", ying, "局，输", shu, "局，平", ping, "局")\n'
  }
};
