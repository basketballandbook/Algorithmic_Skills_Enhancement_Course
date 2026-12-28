/* 游戏篇 第 38 课 · 猜数字（范围会缩小） —— 全局第 98 课 */
window.LESSON_98 = {
  id: 'L98',
  g: 98,
  no: '游戏篇 第 38 课',
  title: '猜数字（范围会缩小）',
  desc: 'low / high 上下界',
  animal: 'lavrabbit',

  teach: {
    pages: [
      {
        t: '聪明一点：把范围缩一缩',
        p: [
          '猜 1~20，如果每次瞎猜，平均要猜十次。',
          '但人是会推理的：<b>猜大了，答案肯定比它小</b>；猜小了，答案肯定比它大。',
          '这一课就教程序做这件聪明事：<b>每猜一次，把范围缩一缩。</b>'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <rect x="30" y="30" width="260" height="20" rx="8" fill="#9ad863" opacity=".6"/>
      <text x="30" y="24" font-size="10" font-weight="700" fill="#78907c">1</text>
      <text x="278" y="24" font-size="10" font-weight="700" fill="#78907c">20</text>
      <rect x="30" y="62" width="130" height="20" rx="8" fill="#9ad863" opacity=".6"/>
      <text x="164" y="78" font-size="10" font-weight="800" fill="#c03a34">猜了 11 太大 → 右边砍掉</text>
      <text x="30" y="100" font-size="10" font-weight="700" fill="#78907c">范围变成 1~10</text>
    </svg>`,
        note: '猜大了，上界就缩到 10'
      },
      {
        t: '用两个盒子记范围',
        p: [
          '<b><code>low = 1</code></b> —— 下界（最小可能是几）',
          '<b><code>high = 20</code></b> —— 上界（最大可能是几）',
          '每猜一次，就根据结果调整这两个数，<b>范围越来越小</b>。',
          '<b>这就是「二分法」的雏形</b> —— 每次砍一半，二十个数四五次就能猜中。'
        ],
        tip: 'low 和 high 一开始就是整个范围。'
      },
      {
        t: '猜大了：high = g - 1',
        p: [
          '如果 <code>g &gt; n</code>（猜大了），说明<b>答案比 g 小</b>。',
          '那上界就变成 <b><code>g - 1</code></b>。',
          '<b>为什么减 1？因为答案不可能等于 g。</b>你已经知道 g 不是答案了，所以新的上界是 g 的前一个数。',
          '这一点很容易写成 <code>high = g</code> —— 那范围就多算了一个数。'
        ],
        tip: '减 1 的道理：g 已经被排除了。'
      },
      {
        t: '猜小了：low = g + 1',
        p: [
          '如果 <code>g &lt; n</code>（猜小了），说明<b>答案比 g 大</b>。',
          '那下界就变成 <b><code>g + 1</code></b>。',
          '同样加 1，因为 g 已经被排除了。',
          '<b>两句话记住：猜大了压上界，猜小了抬下界。</b>'
        ],
        tip: '一个减、一个加，方向别记反。'
      },
      {
        t: '每次都提示范围',
        p: [
          '程序每轮都打印 <code>print("范围是", low, "到", high)</code>。',
          '这样玩家能看到范围在缩小 —— <b>很有「越来越接近」的感觉</b>。',
          '而且这也是给玩家的提示：<b>在范围中间猜，最快。</b>',
          '（如果你总在边上猜，范围缩得很慢。）'
        ],
        tip: '好游戏会给「有信息的提示」，而不是干等。'
      },
      {
        t: '为什么四五次就能中',
        p: [
          '因为每次砍掉一半：20 → 10 → 5 → 2 → 1。',
          '<b>20 个数，最多 5 次就能锁定。</b>',
          '这就是二分法：<b>比一个个试快得多。</b>',
          '但要注意：<b>这个方法要求你「在范围中间猜」</b>。如果你每次都猜范围的最小值，那就退化成一个个试了。'
        ],
        tip: '二分法快，前提是「每次猜中间」。'
      }
    ]
  },

  walk: {
    lead: '这段程序十八行：一直猜，而且每次都提示范围，猜大了缩上界、猜小了抬下界。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nn = random.randint(1, 20)\nprint("我想了一个 1 到 20 的数")\nlow = 1\nhigh = 20\ng = 0\nwhile g != n:\n    print("范围是", low, "到", high)\n    g = int(input("猜一个数："))\n    if g > n:\n        high = g - 1\n        print("猜大了")\n    elif g < n:\n        low = g + 1\n        print("猜小了")\nprint("猜对啦！答案是", n)',
        note: '<b>两个界 + 循环 + 每轮调界</b>。'
      },
      {
        t: '第 4~6 行：三个盒子的开局',
        code: 'low = 1\nhigh = 20\ng = 0',
        note: '<b>low/high 是范围的上下界</b>，一开始就是整个范围。<b>g = 0 保证能进循环</b>（答案不会是 0）。'
      },
      {
        t: '第 7~9 行：循环头，先报范围',
        code: 'while g != n:\n    print("范围是", low, "到", high)\n    g = int(input("猜一个数："))',
        note: '<b>每轮先打印当前范围</b>，再问一次。<code>g != n</code> 是「还没猜对」就继续。'
      },
      {
        t: '这一段：按结果缩范围 ／ 循环外的收尾',
        code: '    if g > n:\n        high = g - 1\n        print("猜大了")\n    elif g < n:\n        low = g + 1\n        print("猜小了")\nprint("猜对啦！答案是", n)',
        note: '<b>猜大了 → high = g - 1</b>（答案比 g 小）；<b>猜小了 → low = g + 1</b>（答案比 g 大）。<b>两个都减/加 1，因为 g 已被排除。</b><br><br>没缩进，所以只在猜对后打印一次。<b>之后程序就结束了。</b>'
      }
    ]
  },

  tf: [
    { q: '<code>low</code> 和 <code>high</code> 分别记范围的下界和上界。', a: true,
      why: '一个 1 一个 20。' },
    { q: '猜大了就把 <code>high</code> 改成 <code>g - 1</code>。', a: true,
      why: '答案比 g 小。' },
    { q: '猜小了就把 <code>low</code> 改成 <code>g + 1</code>。', a: true,
      why: '答案比 g 大。' },
    { q: '一开始 <code>low</code> 是 1、<code>high</code> 是 20。', a: true,
      why: '范围 1 到 20。' },
    { q: '猜大了说明答案比 g 小，所以 <code>high = g</code>。', a: false,
      why: '是 g - 1，因为答案不可能是 g 本身。' },
    { q: '每次猜完，范围都不变。', a: false,
      why: '会缩小一点。' },
    { q: '<code>while g != n</code> 是猜不对就一直猜。', a: true,
      why: '不相等就继续。' },
    { q: '范围缩小后，猜的数可以不看范围。', a: false,
      why: '在范围里猜才快。' },
    { q: '<code>low</code> 不会超过 <code>high</code>（除非算错了）。', a: true,
      why: '下界不会跑到上界上面。' },
    { q: '缩小范围跟猜几次没关系。', a: false,
      why: '范围小了，猜的次数就少。' }
  ],

  mc: [
    { q: '<code>low</code> 和 <code>high</code> 记什么？',
      opts: ['范围的下界和上界', '猜的次数'], a: 0,
      why: '上下界。' },
    { q: '猜大了 <code>high</code> 怎么变？',
      opts: ['<code>g + 1</code>', '<code>g - 1</code>'], a: 1,
      why: '答案比 g 小。' },
    { q: '猜小了 <code>low</code> 怎么变？',
      opts: ['<code>g - 1</code>', '<code>g + 1</code>'], a: 1,
      why: '答案比 g 大。' },
    { q: '一开始 <code>low</code> 是几？',
      opts: ['<code>0</code>', '<code>1</code>'], a: 1,
      why: '从 1 开始。' },
    { q: '一开始 <code>high</code> 是几？',
      opts: ['<code>20</code>', '<code>1</code>'], a: 0,
      why: '到 20。' },
    { q: '猜大了说明答案比 g 大还是小？',
      opts: ['小', '大'], a: 0,
      why: '你都猜大了，答案更小。' },
    { q: '范围会变小吗？',
      opts: ['不会', '会'], a: 1,
      why: '每次缩一点。' },
    { q: '缩小范围有什么用？',
      opts: ['少猜几次', '好看'], a: 0,
      why: '缩小了就好猜。' },
    { q: '<code>while g != n</code> 是什么意思？',
      opts: ['猜不对就一直猜', '猜一次就停'], a: 0,
      why: '不相等就继续。' },
    { q: '猜的数可以不看范围吗？',
      opts: ['可以', '不可以'], a: 1,
      why: '在范围里猜才快。' }
  ],

  fill: [
    { ask: '一开始是 1（下界）',
      code: 'import random\nn = random.randint(1, 20)\nlow = ____\nhigh = 20',
      answers: ['1'], hint: '从几开始' },
    { ask: '一开始是 20（上界）',
      code: 'import random\nn = random.randint(1, 20)\nlow = 1\nhigh = ____',
      answers: ['20'], hint: '到几为止' },
    { ask: '最大变成 g - 1',
      code: 'import random\nn = random.randint(1, 20)\nlow = 1\nhigh = 20\ng = int(input("猜："))\nif g > n:\n    high = ____',
      answers: ['g - 1'], hint: '写成 g 减 1' },
    { ask: '最小变成 g + 1',
      code: 'import random\nn = random.randint(1, 20)\nlow = 1\nhigh = 20\ng = int(input("猜："))\nif g > n:\n    high = g - 1\nelif g < n:\n    low = ____',
      answers: ['g + 1'], hint: '写成 g 加 1' },
    { ask: '屏幕出现 范围是 几 到 几',
      code: 'import random\nlow = 1\nhigh = 20\nprint("范围是", ____, "到", high)',
      answers: ['low'], hint: '下界在哪个盒子' },
    { ask: 'high 变成 g - 1（补上符号）',
      code: 'import random\nn = 10\nhigh = 20\ng = 15\nif g > n:\n    high = g ____ 1',
      answers: ['-'], hint: '一个符号：减号' },
    { ask: 'low 变成 g + 1（补上符号）',
      code: 'import random\nn = 10\nlow = 1\ng = 5\nif g < n:\n    low = g ____ 1',
      answers: ['+'], hint: '一个符号：加号' },
    { ask: '范围 1 到 100',
      code: 'import random\nn = random.randint(1, 100)\nlow = 1\nhigh = ____',
      answers: ['100'], hint: '到几为止' },
    { ask: 'g 一开始是 0',
      code: 'import random\nn = random.randint(1, 20)\nlow = 1\nhigh = 20\ng = ____\nwhile g != n:\n    g = int(input("猜："))',
      answers: ['0'], hint: '设几才进得去循环' },
    { ask: '猜不对就继续',
      code: 'import random\nn = random.randint(1, 20)\nlow = 1\nhigh = 20\ng = 0\nwhile g ____ n:\n    g = int(input("猜："))',
      answers: ['!='], hint: '两个符号：不等于' }
  ],

  program: {
    title: '猜 1 到 20，电脑会告诉你范围',
    note: '点执行会一直问你，而且每次都提示「范围是几到几」。猜大了上界缩小，猜小了下界抬高 —— 按提示在范围中间猜，一般四五次就中了。',
    inputs: ['10', '5', '2', '1', '3', '4', '6', '7', '8', '9',
             '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'],
    code: 'import random\nn = random.randint(1, 20)\nprint("我想了一个 1 到 20 的数")\nlow = 1\nhigh = 20\ng = 0\nwhile g != n:\n    print("范围是", low, "到", high)\n    g = int(input("猜一个数："))\n    if g > n:\n        high = g - 1\n        print("猜大了")\n    elif g < n:\n        low = g + 1\n        print("猜小了")\nprint("猜对啦！答案是", n)\n'
  }
};
