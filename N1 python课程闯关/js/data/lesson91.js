/* 游戏篇 第 31 课 · 我的幸运数字 —— 全局第 91 课 */
window.LESSON_91 = {
  id: 'L91',
  g: 91,
  no: '游戏篇 第 31 课',
  title: '我的幸运数字',
  desc: '随机答案 + 猜一次',
  animal: 'pinkbear',

  teach: {
    pages: [
      {
        t: '猜数字游戏的雏形',
        p: [
          '前面几课都是「电脑抽，你看着」。',
          '这一课开始<b>互动</b>：<b>电脑抽一个数，你来猜。</b>',
          '这就是猜数字游戏的第一步 —— 后面几课会越做越完整。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <rect x="26" y="16" width="270" height="34" rx="8" fill="#24302a"/>
      <text x="36" y="39" font-size="10.5" font-family="Consolas,monospace" fill="#9ad863">n = randint(1, 10)　← 电脑偷偷抽</text>
      <rect x="26" y="58" width="270" height="34" rx="8" fill="#24302a"/>
      <text x="36" y="81" font-size="10.5" font-family="Consolas,monospace" fill="#8fd6ff">g = int(input("猜："))　← 你来说</text>
    </svg>`,
        note: '电脑抽一个，你猜一个，然后比一比'
      },
      {
        t: '电脑抽答案',
        p: [
          '<b><code>n = random.randint(1, 10)</code></b>',
          '这就是「电脑心里的那个数」。',
          '注意：<b>程序不会显示它</b>（除非你 print）—— 所以玩家不知道答案。',
          '范围 1~10 是这一课定的，你可以改成 1~100 让它更难。'
        ],
        tip: '答案藏在盒子里，玩家看不见 —— 这是游戏的前提。'
      },
      {
        t: '你来猜：int(input())',
        p: [
          '<b><code>g = int(input("猜一个 1 到 10 的数："))</code></b>',
          '程序会停下来等你填。',
          '<b>一定要套 int</b> —— 因为下一步要拿它和答案比大小，文字没法比。',
          '<b>这是第 24 课学的句式，也是所有猜数字游戏的入口。</b>'
        ],
        tip: '不套 int，比大小那一步就会报 TypeError。'
      },
      {
        t: '比一比：g == n',
        p: [
          '<b><code>if g == n:</code></b> 猜对　　<b><code>else:</code></b> 猜错',
          '猜对说「猜对啦」，猜错<b>告诉答案</b>。',
          '<b>注意是两个等号</b> —— 一个等号就变成赋值了。',
          '这一课只给<b>一次机会</b>，猜不中就结束 —— 下一课会做成「一直猜」。'
        ],
        tip: '猜错要告诉答案，不然玩家不知道差多少。'
      },
      {
        t: '为什么答案要「先抽再猜」',
        p: [
          '顺序很重要：<b>先抽答案，再问玩家。</b>',
          '如果反过来（先问再抽），那也没错 —— 但通常习惯「先定答案、再让人猜」。',
          '真正要注意的是：<b>抽答案那一行只执行一次</b>，不能写在循环里。',
          '否则每猜一次答案就变一次，永远猜不中。'
        ],
        tip: '答案只抽一次，猜多少次都是同一个答案。'
      },
      {
        t: '这个游戏的骨架',
        p: [
          '所有猜数字游戏都是这三步：',
          '<b>① 抽一个答案</b>　<b>② 收玩家的猜测</b>　<b>③ 比一比</b>',
          '后面几课只是给第③步加东西：',
          '猜大了/猜小了（第 95 课）　一直猜（第 96 课）　限五次（第 97 课）',
          '<b>骨架不变，只是规则越来越丰富。</b>'
        ],
        tip: '记住这三步，后面十几课都从这里长出来。'
      }
    ]
  },

  walk: {
    lead: '这段程序十四行：电脑抽一个数，你猜一次，然后告诉你中没中。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nn = random.randint(1, 10)\ng = int(input("猜一个 1 到 10 的数："))\nif g == n:\n    print("猜对啦！")\n    turtle.color("green")\nelse:\n    print("猜错啦，答案是", n)\n    turtle.color("red")\nturtle.begin_fill()\nturtle.circle(40)\nturtle.end_fill()\nturtle.done()',
        note: '四段：<b>抽答案 → 你猜 → 比对分色 → 画圆</b>。'
      },
      {
        t: '第 3 行：电脑抽答案',
        code: 'n = random.randint(1, 10)',
        note: '1~10，两头都包含。<b>这一行只执行一次</b>，所以整局游戏答案不会变。'
      },
      {
        t: '第 4 行：你来猜',
        code: 'g = int(input("猜一个 1 到 10 的数："))',
        note: '<b>套了 int</b>，所以 g 是数字，能和 n 比。<b>程序在这里停下来等你填。</b>'
      },
      {
        t: '这一段：比一比，选颜色 ／ 画一个填色的圆',
        code: 'if g == n:\n    print("猜对啦！")\n    turtle.color("green")\nelse:\n    print("猜错啦，答案是", n)\n    turtle.color("red")\nturtle.begin_fill()\nturtle.circle(40)\nturtle.end_fill()\nturtle.done()',
        note: '<b>两个等号是比较</b>。猜对绿、猜错红，<b>猜错还要报出答案</b>。<br><br>圆在 if 外面，所以<b>不管中没中都会画</b>，只是颜色不同 —— 绿圈表示赢，红圈表示输。'
      }
    ]
  },

  tf: [
    { q: '幸运数字就是电脑抽一个，你来猜。', a: true,
      why: '抽 + 猜 + 比。' },
    { q: '<code>random.randint(1, 10)</code> 抽的答案在 1 到 10 之间。', a: true,
      why: '两头都包含。' },
    { q: '猜的数用 <code>int(input(...))</code> 收。', a: true,
      why: '要变成数字才能比。' },
    { q: '猜对了就说“猜对啦”。', a: true,
      why: 'g == n 时恭喜。' },
    { q: '猜错了不能用 <code>&gt;</code> 判断大小。', a: false,
      why: '能，g > n 就是猜大了。' },
    { q: '不套 <code>int</code> 也能比较大小。', a: false,
      why: '文字和数字没法比。' },
    { q: '猜错时要告诉答案，不然玩不下去。', a: true,
      why: '不然不知道差多少。' },
    { q: '答案每次运行都一样。', a: false,
      why: '每次重新抽。' },
    { q: '<code>g &gt; n</code> 说明猜的比答案大。', a: true,
      why: 'g 大就是猜大了。' },
    { q: '猜数字只能用一次机会。', a: false,
      why: '后面几课会教一直猜、限次数。' }
  ],

  mc: [
    { q: '答案用什么抽？',
      opts: ['<code>randint(1, 10)</code>', '<code>input</code>'], a: 0,
      why: '答案由电脑抽。' },
    { q: '猜的数怎么收？',
      opts: ['<code>int(input(...))</code>', '<code>randint</code>'], a: 0,
      why: '人来输入。' },
    { q: '不套 <code>int</code> 能比较大小吗？',
      opts: ['能', '不能'], a: 1,
      why: '文字不能比。' },
    { q: '<code>g &gt; n</code> 说明什么？',
      opts: ['猜小了', '猜大了'], a: 1,
      why: 'g 大就是猜大了。' },
    { q: '答案每次一样吗？',
      opts: ['一样', '不一样'], a: 1,
      why: '每次重新抽。' },
    { q: '猜对了说什么？',
      opts: ['猜错啦', '猜对啦'], a: 1,
      why: 'g == n 就恭喜。' },
    { q: '猜错时要做什么？',
      opts: ['什么都不说', '告诉答案'], a: 1,
      why: '告诉答案。' },
    { q: '猜数字只有一次机会吗？',
      opts: ['是', '不是'], a: 1,
      why: '后面会教多猜几次。' },
    { q: '<code>g == n</code> 表示什么？',
      opts: ['猜对了', '猜错了'], a: 0,
      why: '相等就是对了。' },
    { q: '这个程序要 <code>import random</code> 吗？',
      opts: ['要', '不要'], a: 0,
      why: '要。' }
  ],

  fill: [
    { ask: '抽 1 到 10',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['10'], hint: '到几为止' },
    { ask: '用 input 收一个整数',
      code: 'import random\ng = ____(input("猜一个："))\nn = random.randint(1, 10)',
      answers: ['int'], hint: '变成整数的那个词' },
    { ask: '猜的和答案一样',
      code: 'import random\nn = random.randint(1, 10)\ng = int(input("猜一个："))\nif g ____ n:\n    print("猜对啦！")',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '屏幕出现 猜对啦！',
      code: 'import random\nn = random.randint(1, 10)\ng = int(input("猜一个："))\nif g == n:\n    print("____")',
      answers: ['猜对啦！'], hint: '四个汉字加感叹号' },
    { ask: '猜错时告诉答案',
      code: 'import random\nn = random.randint(1, 10)\ng = int(input("猜一个："))\nif g == n:\n    print("猜对啦！")\nelse:\n    print("答案是", ____)',
      answers: ['n'], hint: '答案在哪个盒子' },
    { ask: '1 到 3',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['3'], hint: '到几为止' },
    { ask: '1 到 100',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['100'], hint: '到几为止' },
    { ask: '猜的比答案大就说大了',
      code: 'import random\nn = random.randint(1, 10)\ng = int(input("猜一个："))\nif g ____ n:\n    print("猜大了")',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: '猜的比答案小就说小了',
      code: 'import random\nn = random.randint(1, 10)\ng = int(input("猜一个："))\nif g < n:\n    print("____")',
      answers: ['猜小了'], hint: '三个汉字' },
    { ask: '猜错也说答案',
      code: 'import random\nn = random.randint(1, 10)\ng = int(input("猜一个："))\nif g == n:\n    print("猜对啦！")\n____:\n    print("答案是", n)',
      answers: ['else'], hint: '剩下的情况' }
  ],

  program: {
    title: '电脑抽一个数，你猜一次',
    note: '点执行会先问你猜几（预填 5），然后电脑抽答案比一比。猜对了说“猜对啦”，猜错了告诉你答案。多跑几次试试运气。',
    inputs: ['5'],
    code: 'import random\nimport turtle\nn = random.randint(1, 10)\ng = int(input("猜一个 1 到 10 的数："))\nif g == n:\n    print("猜对啦！")\n    turtle.color("green")\nelse:\n    print("猜错啦，答案是", n)\n    turtle.color("red")\nturtle.begin_fill()\nturtle.circle(40)\nturtle.end_fill()\nturtle.done()'
  }
};
