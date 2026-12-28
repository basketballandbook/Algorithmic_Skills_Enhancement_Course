/* 游戏篇 第 35 课 · 猜数字（一次机会） —— 全局第 95 课 */
window.LESSON_95 = {
  id: 'L95',
  g: 95,
  no: '游戏篇 第 35 课',
  title: '猜数字（一次机会）',
  desc: '中 / 大 / 小 三种情况',
  animal: 'skybear',

  teach: {
    pages: [
      {
        t: '正式版：一次机会',
        p: [
          '第 91 课做过「幸运数字」：中 or 不中，两种结果。',
          '这次升级成<b>三种结果</b>：<b>中 / 猜大了 / 猜小了</b>。',
          '这样玩家能知道「该往大猜还是往小猜」—— 游戏立刻有意思多了。'
        ],
        demo: `<svg viewBox="0 0 320 116">
      <rect x="24" y="12" width="272" height="92" rx="8" fill="#24302a"/>
      <text x="34" y="34" font-size="11" font-family="Consolas,monospace" fill="#9ad863">if g == n:      猜中！</text>
      <text x="34" y="56" font-size="11" font-family="Consolas,monospace" fill="#ffe066">elif g &gt; n:    猜大了</text>
      <text x="34" y="78" font-size="11" font-family="Consolas,monospace" fill="#ffb3ae">else:           猜小了</text>
      <text x="34" y="98" font-size="9.5" font-weight="700" fill="#7fa07f">三条路只走一条</text>
    </svg>`,
        note: '中、大、小，三种情况走一条'
      },
      {
        t: '答案范围变大：1 到 20',
        p: [
          '<b><code>n = random.randint(1, 20)</code></b>',
          '范围从 1~10 变成 1~20，<b>蒙中的概率从 1/10 降到 1/20</b>。',
          '范围越大，猜起来越难 —— 这就是「难度」的一个旋钮。',
          '（第 91 课是 1~10，这一课是 1~20，你可以自己再改。）'
        ],
        tip: '改范围就是改难度，一个数字的事。'
      },
      {
        t: '三条路：中 / 大 / 小',
        p: [
          '<b><code>if g == n:</code></b> 一模一样 → 猜中',
          '<b><code>elif g &gt; n:</code></b> 你猜的比答案大 → 猜大了',
          '<b><code>else:</code></b> 既不等于、也不大于 → <b>只能是小于</b> → 猜小了',
          '<b>三种情况只走一条</b>，这就是第 33 课学的 if / elif / else。'
        ],
        tip: '为什么「小」不用写条件？因为剩下的就是它。'
      },
      {
        t: '为什么「小」放在 else',
        p: [
          '三个数一比较，只有三种可能：等于、大于、小于。<b>没有第四种。</b>',
          '前两种都判断过了，剩下的<b>一定是小于</b> —— 所以用 else 就够。',
          '也可以写 <code>elif g &lt; n:</code>，效果一样。但 else 更省事、更不会漏。',
          '<b>「剩下的必然是什么」，就交给 else。</b>'
        ],
        tip: '这是「兜底」的又一处应用。'
      },
      {
        t: '猜错要告诉答案',
        p: [
          '注意这两行：<code>print("猜大了，答案是", n)</code>',
          '明明猜错，为什么还要告诉答案？',
          '因为<b>只给一次机会</b> —— 不告诉答案，玩家永远不知道自己差多少，<b>也没法学习</b>。',
          '如果规则是「一直猜」，那就<b>不能</b>告诉答案了（不然游戏就没意义）。',
          '<b>说不说答案，取决于「给几次机会」。</b>'
        ],
        tip: '一次机会 → 告诉答案；多次机会 → 只提示大小。'
      },
      {
        t: '三种颜色代表三种结果',
        p: [
          '程序里用颜色加强反馈：',
          '<b>猜中</b> → 绿色　<b>猜大</b> → 橙色　<b>猜小</b> → 红色',
          '然后不管哪种情况，最后都<b>画一个同样的圆</b>（在 if 外面）。',
          '于是你一眼就能从颜色看出结果 —— <b>「颜色 + 图形」比纯文字直观得多。</b>',
          '这是游戏界面的基本思路：<b>用视觉代替文字。</b>'
        ],
        tip: '分支决定颜色，画圆是公共动作。'
      }
    ]
  },

  walk: {
    lead: '这段程序十八行：电脑抽 1~20，你猜一次，分中/大/小三种结果。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nn = random.randint(1, 20)\ng = int(input("猜一个 1 到 20 的数："))\nif g == n:\n    print("猜对啦！")\n    turtle.color("green")\nelif g > n:\n    print("猜大了，答案是", n)\n    turtle.color("orange")\nelse:\n    print("猜小了，答案是", n)\n    turtle.color("red")\nturtle.begin_fill()\nturtle.circle(40)\nturtle.end_fill()\nturtle.done()',
        note: '<b>抽答案 → 你猜 → 三种情况 → 画圆</b>。'
      },
      {
        t: '第 3、4 行：抽答案，等你猜',
        code: 'n = random.randint(1, 20)\ng = int(input("猜一个 1 到 20 的数："))',
        note: '<b>先抽答案（只抽一次）</b>，然后 <code>int(input(...))</code> 收你的猜测 —— <b>套 int 才能比大小</b>。'
      },
      {
        t: '第 5~10 行：中 or 大',
        code: 'if g == n:\n    print("猜对啦！")\n    turtle.color("green")\nelif g > n:\n    print("猜大了，答案是", n)\n    turtle.color("orange")',
        note: '<b>两个等号</b>是「等于」，<code>&gt;</code> 是「大于」。<b>两条路各两件事：说一句话 + 定颜色。</b>'
      },
      {
        t: '这一段：剩下的就是小 ／ 画一个填色的圆',
        code: 'else:\n    print("猜小了，答案是", n)\n    turtle.color("red")\nturtle.begin_fill()\nturtle.circle(40)\nturtle.end_fill()\nturtle.done()',
        note: '<b>不是中、也不是大，那就只能是小</b> —— 所以用 else。<b>三条路只走一条。</b><br><br>圆在 if 外面，所以<b>三种情况都会画</b>，只是颜色不同 —— 绿圈赢、橙圈猜大、红圈猜小。'
      }
    ]
  },

  tf: [
    { q: '一次机会就是一猜定输赢。', a: true,
      why: '猜一次就结束。' },
    { q: '答案用 <code>randint(1, 20)</code> 抽。', a: true,
      why: '1 到 20 之间。' },
    { q: '猜完用 if / elif / else 分三种情况：中、大、小。', a: true,
      why: '三种只走一条。' },
    { q: '猜错了不能告诉你大了还是小了。', a: false,
      why: '能，用 g > n 判断。' },
    { q: '<code>g &gt; n</code> 说明猜大了。', a: true,
      why: 'g 大就是猜大了。' },
    { q: '猜的数不用套 <code>int</code>。', a: false,
      why: '不套就是文字，没法比大小。' },
    { q: '猜错时告诉答案更友好。', a: true,
      why: '不然玩的人没反馈。' },
    { q: '答案每次运行都一样。', a: false,
      why: '每次重新抽。' },
    { q: '<code>g == n</code> 是猜对了。', a: true,
      why: '相等就是中了。' },
    { q: '三种情况里，else 管“猜大了”。', a: false,
      why: 'else 管“不大也不中”，也就是猜小了。' }
  ],

  mc: [
    { q: '一次机会是几次？',
      opts: ['一次', '三次'], a: 0,
      why: '一猜定输赢。' },
    { q: '答案怎么抽？',
      opts: ['<code>randint(1, 20)</code>', '<code>input</code>'], a: 0,
      why: '答案由电脑抽。' },
    { q: '猜完分几种情况？',
      opts: ['三种（中/大/小）', '一种'], a: 0,
      why: '中、大、小。' },
    { q: '猜的数要套 <code>int</code> 吗？',
      opts: ['不要', '要'], a: 1,
      why: '要，不然不能比。' },
    { q: '<code>g &gt; n</code> 说明什么？',
      opts: ['猜小了', '猜大了'], a: 1,
      why: 'g 大就是猜大了。' },
    { q: '猜错时能告诉答案吗？',
      opts: ['不能', '能'], a: 1,
      why: '能，而且应该告诉。' },
    { q: '答案每次一样吗？',
      opts: ['一样', '不一样'], a: 1,
      why: '每次重新抽。' },
    { q: '<code>g == n</code> 表示什么？',
      opts: ['猜错了', '猜对了'], a: 1,
      why: '相等就是中了。' },
    { q: 'else 管哪种情况？',
      opts: ['猜大了', '不大也不中（猜小了）'], a: 1,
      why: '剩下的就是小。' },
    { q: '这个程序需要 <code>import random</code> 吗？',
      opts: ['要', '不要'], a: 0,
      why: '要。' }
  ],

  fill: [
    { ask: '抽 1 到 20',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['20'], hint: '到几为止' },
    { ask: '用 input 收整数',
      code: 'import random\nn = random.randint(1, 20)\ng = ____(input("猜一个："))',
      answers: ['int'], hint: '变成整数的那个词' },
    { ask: '猜的和答案一样',
      code: 'import random\nn = random.randint(1, 20)\ng = int(input("猜一个："))\nif g ____ n:\n    print("猜对啦！")',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '猜的比答案大',
      code: 'import random\nn = random.randint(1, 20)\ng = int(input("猜一个："))\nif g == n:\n    print("猜对啦！")\nelif g ____ n:\n    print("猜大了")',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: '不是中也不是大，就是小',
      code: 'import random\nn = random.randint(1, 20)\ng = int(input("猜一个："))\nif g == n:\n    print("猜对啦！")\nelif g > n:\n    print("猜大了")\n____:\n    print("猜小了")',
      answers: ['else'], hint: '剩下的情况' },
    { ask: '1 到 5',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['5'], hint: '到几为止' },
    { ask: '1 到 100',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['100'], hint: '到几为止' },
    { ask: '1 到 3',
      code: 'import random\nn = random.randint(____, 3)\nprint(n)',
      answers: ['1'], hint: '从几开始' },
    { ask: '1 到 10',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['10'], hint: '到几为止' },
    { ask: '用 randint 抽',
      code: 'import random\nn = random.____(1, 20)\nprint(n)',
      answers: ['randint'], hint: '七个字母' }
  ],

  program: {
    title: '一次机会：猜中了还是差多少',
    note: '点执行会问你猜几（预填 10），然后电脑抽答案比一比：猜中说“猜对啦”，猜大猜小都会告诉你答案。多跑几次，20 个数里蒙中的机会不大哦。',
    inputs: ['10'],
    code: 'import random\nimport turtle\nn = random.randint(1, 20)\ng = int(input("猜一个 1 到 20 的数："))\nif g == n:\n    print("猜对啦！")\n    turtle.color("green")\nelif g > n:\n    print("猜大了，答案是", n)\n    turtle.color("orange")\nelse:\n    print("猜小了，答案是", n)\n    turtle.color("red")\nturtle.begin_fill()\nturtle.circle(40)\nturtle.end_fill()\nturtle.done()'
  }
};
