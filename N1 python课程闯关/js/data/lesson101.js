/* 游戏篇 第 41 课 · 猜拳三局两胜 —— 全局第 101 课 */
window.LESSON_101 = {
  id: 'L101',
  g: 101,
  no: '游戏篇 第 41 课',
  title: '猜拳三局两胜',
  desc: 'while + and 双条件',
  animal: 'plumfox',

  teach: {
    pages: [
      {
        t: '三局两胜：谁先赢两局',
        p: [
          '五局定胜负有点长。比赛常见的规则是<b>「三局两胜」</b>：',
          '<b>谁先赢两局，比赛就结束。</b>',
          '这个规则有个特点：<b>不一定打满三局</b> —— 2:0 就结束了。',
          '所以控制的不是「打几次」，而是「<b>什么时候该停</b>」→ 用 while。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <rect x="24" y="14" width="272" height="78" rx="8" fill="#24302a"/>
      <text x="34" y="38" font-size="10.5" font-family="Consolas,monospace" fill="#b9e6a0">while win &lt; 2 and lose &lt; 2:</text>
      <text x="46" y="60" font-size="10" font-family="Consolas,monospace" fill="#ffe066">····再打一局</text>
      <text x="34" y="82" font-size="9.5" font-weight="700" fill="#7fa07f">两个都没到 2，才继续</text>
      <text x="24" y="104" font-size="10" font-weight="800" fill="#c03a34">可能打 2 局，也可能打 5 局</text>
    </svg>`,
        note: '谁先到 2 就停'
      },
      {
        t: '写法：while win < 2 and lose < 2:',
        p: [
          '<b><code>while win &lt; 2 and lose &lt; 2:</code></b>',
          '读作「<b>你还没赢两局，而且电脑也还没赢两局，才继续打</b>」。',
          '两个条件用 <b><code>and</code></b> 连 —— 两个都要成立才继续。',
          '<b>只要有一方到了 2，条件不成立，比赛立刻结束。</b>'
        ],
        tip: '用 and 连，不是 or —— 用 or 就永远停不下来了。'
      },
      {
        t: '为什么不能写 while win < 2',
        p: [
          '如果只写 <code>while win &lt; 2:</code>：',
          '那「电脑连赢两局」的时候，<code>win</code> 还是 0，<b>循环会继续</b> —— 比赛停不下来。',
          '所以必须<b>两个条件都写</b>：谁能赢到 2，都得停。',
          '<b>少了 lose 那半边，电脑赢了也不停。</b>'
        ],
        tip: '双方都要能触发结束，所以两个条件都得写。'
      },
      {
        t: '平局怎么算',
        p: [
          '<b>平局不加分也不扣分</b> —— 谁的分都不加。',
          '所以平局那一局「白打了」，下一局重新来。',
          '这也是为什么<b>可能打很久</b>：如果一直平局，就永远到不了 2。',
          '（真实比赛通常也会限制局数，但这一课先不加。）'
        ],
        tip: '平局不加分，这是规则设计的选择。'
      },
      {
        t: '循环外的判断：谁赢了',
        p: [
          '循环结束有两种可能：<b>win 到了 2</b>，或者 <b>lose 到了 2</b>。',
          '所以循环外面判断：<code>if win == 2:</code> → 你赢；<code>else:</code> → 电脑赢。',
          '<b>不可能两个都到 2</b>（谁先到就停了），所以用 if/else 就够。',
          '<b>收尾判断要「覆盖所有可能」，别漏。'
        ],
        tip: '循环结束后，状态只有两种，if/else 正好。'
      },
      {
        t: '和「五局制」的区别',
        p: [
          '<b>五局制</b>：<code>for i in range(5)</code> —— <b>次数固定</b>，打满五局。',
          '<b>三局两胜</b>：<code>while win &lt; 2 and lose &lt; 2</code> —— <b>次数不定</b>，看谁先到 2。',
          '这就是 for 和 while 的典型分工：',
          '<b>次数已知 → for；次数未知、只知道什么时候停 → while。</b>'
        ],
        tip: '「谁先到 N 就结束」这类规则，一律用 while。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十行：两个计数器 + while 双条件，打到一方赢两局为止。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nwin = 0\nlose = 0\nwhile win < 2 and lose < 2:\n    c = random.randint(1, 3)\n    u = int(input("你出（1石头 2剪刀 3布）："))\n    if u == c:\n        print("这局平")\n    elif (u == 1 and c == 2) or (u == 2 and c == 3) or (u == 3 and c == 1):\n        win = win + 1\n        print("这局你赢")\n    else:\n        lose = lose + 1\n        print("这局你输")\nif win == 2:\n    print("你赢了这场比赛！")\nelse:\n    print("电脑赢了这场比赛")',
        note: '<b>两个计数器 + while + 循环外宣布结果</b>。'
      },
      {
        t: '第 2~4 行：两个计数器，双条件循环',
        code: 'win = 0\nlose = 0\nwhile win < 2 and lose < 2:',
        note: '<b>win 和 lose 都从 0 开始</b>。<code>while ... and ...</code> 表示「<b>两个都没到 2</b>才继续」—— 只要一方到 2 就停。'
      },
      {
        t: '第 5、6 行：每局重新抽、重新问',
        code: '    c = random.randint(1, 3)\n    u = int(input("你出（1石头 2剪刀 3布）："))',
        note: '抽电脑出拳在循环里，所以每局都变。<b>注意没有「第几局」的提示了</b> —— 因为不知道会打几局。'
      },
      {
        t: '这一段：三条路，各加各的分 ／ 循环外宣布结果',
        code: '    elif (u == 1 and c == 2) or (u == 2 and c == 3) or (u == 3 and c == 1):\n        win = win + 1\n        print("这局你赢")\n    else:\n        lose = lose + 1\n        print("这局你输")\nif win == 2:\n    print("你赢了这场比赛！")\nelse:\n    print("电脑赢了这场比赛")',
        note: '平局什么都不加；赢了 win 加一；输了 lose 加一。<b>和上一课的记分结构一样，只是少了一个计数器。</b><br><br><b>只可能有一方到 2</b>（谁先到就停了），所以 if/else 就够。<b>这两行没缩进，只在比赛结束后执行一次。</b>'
      }
    ]
  },

  tf: [
    { q: '三局两胜 = 谁先赢两局。', a: true,
      why: '先到 2 就赢。' },
    { q: '<code>while win &lt; 2 and lose &lt; 2:</code> 两个都没到 2 就继续。', a: true,
      why: 'and 表示同时。' },
    { q: '平局要加一分。', a: false,
      why: '平局不加分也不扣分。' },
    { q: '两个条件用 <code>and</code> 连接。', a: true,
      why: '都要成立才继续。' },
    { q: '三局两胜一定刚好打三局。', a: false,
      why: '可能 2:0 就结束。' },
    { q: '<code>win</code> 和 <code>lose</code> 一开始都是 0。', a: true,
      why: '从零开始。' },
    { q: '赢了写 <code>win = win + 1</code>。', a: true,
      why: '在原来基础上加。' },
    { q: '循环结束后还要看谁先到 2 才知道谁赢。', a: true,
      why: '判断 win == 2 还是 lose == 2。' },
    { q: '平局也算赢。', a: false,
      why: '平局就只是平局。' },
    { q: '这个循环一定打满三局。', a: false,
      why: '谁先到 2 就停。' }
  ],

  mc: [
    { q: '三局两胜是谁先赢？',
      opts: ['两局', '三局'], a: 0,
      why: '先到 2。' },
    { q: '循环条件是什么？',
      opts: ['<code>win &lt; 2 and lose &lt; 2</code>', '<code>win &lt; 3</code>'], a: 0,
      why: '两个都没到 2。' },
    { q: '平局怎么算？',
      opts: ['加分', '不加分'], a: 1,
      why: '平局不加。' },
    { q: '<code>win</code> 和 <code>lose</code> 一开始是几？',
      opts: ['<code>0</code>', '<code>1</code>'], a: 0,
      why: '从 0 开始。' },
    { q: '赢了怎么记？',
      opts: ['<code>win = 1</code>', '<code>win = win + 1</code>'], a: 1,
      why: '在原来基础上加。' },
    { q: '三局两胜一定打三局吗？',
      opts: ['一定', '不一定'], a: 1,
      why: '可能 2:0 结束。' },
    { q: '用 <code>and</code> 还是 <code>or</code> 连两个条件？',
      opts: ['<code>or</code>', '<code>and</code>'], a: 1,
      why: '两个都要满足才继续。' },
    { q: '循环结束后要判断谁赢吗？',
      opts: ['要', '不要'], a: 0,
      why: '看 win 还是 lose 到 2。' },
    { q: '平局算赢吗？',
      opts: ['算', '不算'], a: 1,
      why: '不算。' },
    { q: '可能打两局就结束吗？',
      opts: ['可能', '不可能'], a: 0,
      why: '2:0 就两局。' }
  ],

  fill: [
    { ask: '你还没赢两局',
      code: 'import random\nwin = 0\nlose = 0\nwhile win ____ 2 and lose < 2:\n    c = random.randint(1, 3)',
      answers: ['<'], hint: '一个符号：小于号' },
    { ask: '电脑也还没赢两局',
      code: 'import random\nwin = 0\nlose = 0\nwhile win < 2 and lose ____ 2:\n    c = random.randint(1, 3)',
      answers: ['<'], hint: '一个符号：小于号' },
    { ask: '两个都没到 2 才继续',
      code: 'import random\nwin = 0\nlose = 0\nwhile win < 2 ____ lose < 2:\n    c = random.randint(1, 3)',
      answers: ['and'], hint: '三个字母' },
    { ask: '一开始是 0（赢）',
      code: 'import random\nwin = ____\nlose = 0\nwhile win < 2 and lose < 2:\n    c = random.randint(1, 3)',
      answers: ['0'], hint: '从几开始' },
    { ask: '一开始是 0（输）',
      code: 'import random\nwin = 0\nlose = ____\nwhile win < 2 and lose < 2:\n    c = random.randint(1, 3)',
      answers: ['0'], hint: '从几开始' },
    { ask: 'win 加一',
      code: 'import random\nwin = 0\nlose = 0\nwhile win < 2 and lose < 2:\n    c = 2\n    u = 1\n    if u == 1 and c == 2:\n        win = win + ____',
      answers: ['1'], hint: '加多少' },
    { ask: 'lose 加一',
      code: 'import random\nwin = 0\nlose = 0\nwhile win < 2 and lose < 2:\n    c = 1\n    u = 2\n    if not (u == c) and not (u == 1 and c == 2):\n        lose = lose + ____',
      answers: ['1'], hint: '加多少' },
    { ask: '你出 1，电脑出 2（赢）',
      code: 'import random\nwin = 0\nc = 2\nu = ____\nif u == 1 and c == 2:\n    win = win + 1',
      answers: ['1'], hint: '石头是几号' },
    { ask: '你出 2，电脑出 3（赢）',
      code: 'import random\nwin = 0\nc = 3\nu = ____\nif u == 2 and c == 3:\n    win = win + 1',
      answers: ['2'], hint: '剪刀是几号' },
    { ask: '你出 3，电脑出 1（赢）',
      code: 'import random\nwin = 0\nc = ____\nu = 3\nif u == 3 and c == 1:\n    win = win + 1',
      answers: ['1'], hint: '石头是几号' }
  ],

  program: {
    title: '三局两胜：谁先赢两局',
    note: '点执行会一直问到你或电脑先赢两局为止（预填一串 1、2、3）。可能两局就结束，也可能打四五局 —— 因为平局不加分。打完会宣布谁赢了这场比赛。',
    inputs: ['1', '2', '3', '1', '2', '3', '1', '2', '3', '1',
             '2', '3', '1', '2', '3', '1', '2', '3', '1', '2'],
    code: 'import random\nwin = 0\nlose = 0\nwhile win < 2 and lose < 2:\n    c = random.randint(1, 3)\n    u = int(input("你出（1石头 2剪刀 3布）："))\n    if u == c:\n        print("这局平")\n    elif (u == 1 and c == 2) or (u == 2 and c == 3) or (u == 3 and c == 1):\n        win = win + 1\n        print("这局你赢")\n    else:\n        lose = lose + 1\n        print("这局你输")\nif win == 2:\n    print("你赢了这场比赛！")\nelse:\n    print("电脑赢了这场比赛")\n'
  }
};
