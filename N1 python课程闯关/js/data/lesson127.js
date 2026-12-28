/* 进阶篇 第 7 课 · 出一个除法题 —— 全局第 127 课 */
window.LESSON_127 = {
  id: 'L127',
  g: 127,
  no: '进阶篇 第 7 课',
  title: '出一个除法题',
  desc: '保证整除的技巧',
  animal: 'alpaca',

  teach: {
    pages: [
      {
        t: '做除法题，第一个难题',
        p: [
          '想做一个除法答题游戏，最直接的做法是「抽两个数，让玩家算」。',
          '但立刻遇到一个问题：<b>7 ÷ 2 = 3.5</b> —— 答案是小数，小朋友没法按小数点。',
          '所以关键不是「怎么算除法」，而是<b>「怎么出题才能保证答案是整数」</b>。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="24" y="10" width="272" height="40" rx="7" fill="#ffedeb" stroke="#f5b3ae" stroke-width="2"/>
      <text x="38" y="36" font-size="11.5" font-family="Consolas,monospace" fill="#a3332c">7 ÷ 2 = 3.5  ✗ 有小数</text>
      <rect x="24" y="58" width="272" height="40" rx="7" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
      <text x="38" y="84" font-size="11.5" font-family="Consolas,monospace" fill="#3f8a2f">42 ÷ 7 = 6  ✓ 一定是整数</text>
      <text x="24" y="112" font-size="9.5" font-weight="700" fill="#78907c">区别在于出题顺序</text>
    </svg>`,
        note: '出题顺序决定答案有没有小数'
      },
      {
        t: '办法：倒过来算',
        p: [
          '<b>不要先定被除数</b>，而是先定「答案」和「除数」：',
          '<b><code>n = random.randint(1, 9)</code></b> —— 这就是答案',
          '<b><code>b = random.randint(1, 9)</code></b> —— 这是除数',
          '然后 <b><code>a = n * b</code></b> —— 被除数由它们乘出来。',
          '<b>于是 a ÷ b 一定正好等于 n，全是整数。</b>'
        ],
        tip: '「答案 × 除数 = 被除数」—— 这一句话就是全部技巧。'
      },
      {
        t: '为什么这样一定整除',
        p: [
          '因为 a 是「n 乘以 b」得来的 —— <b>a 里正好有 b 的整数倍</b>。',
          '反过来想：如果你先抽 a = 7、b = 2，那就没法保证 7 能被 2 整除。',
          '所以不是「抽完再检查」，而是<b>「构造一个一定能整除的题」</b>。',
          '<b>这叫「从答案倒推题目」—— 出题程序的常用思路。</b>'
        ],
        tip: '与其事后检查，不如一开始就构造对。'
      },
      {
        t: '把题目印出来',
        p: [
          '<b><code>print(a, "÷", b, "=")</code></b>',
          '用<b>逗号</b>分隔几个部分，自动加空格，显示成「42 ÷ 7 =」。',
          '注意那个除号 <b>÷</b> 是个文字符号，加了引号。',
          '（用 <code>/</code> 也行，但 ÷ 更像小学课本。）'
        ],
        tip: '多个东西一起打印，逗号最省心。'
      },
      {
        t: '还要写到画布上',
        p: [
          '只 print 在控制台不够，玩家看不见。',
          '所以还要 <b><code>turtle.write(...)</code></b> 写到画布上。',
          '但 write 只收文字，所以要把数字用 <b><code>str()</code></b> 转一下 —— 这就是<b>下一课</b>的内容。',
          '这一课的程序已经提前用上了：<code>str(a) + " ÷ " + str(b) + " = ?"</code>。'
        ],
        tip: 'print 给人看控制台，write 给人看画布 —— 两个都要。'
      },
      {
        t: '这个思路还能用在哪儿',
        p: [
          '凡是「出题」的程序，都要考虑<b>答案合不合理</b>：',
          '<b>加法</b>：随便抽，和总是整数 ✅',
          '<b>减法</b>：先抽大的再抽小的，保证不出现负数',
          '<b>除法</b>：先定答案，乘出被除数（这一课）',
          '<b>分数</b>：先定分子分母，再算约分',
          '<b>「出题顺序」是出题程序的核心设计。</b>'
        ],
        tip: '每种运算都有它的「出题陷阱」，要提前想。'
      }
    ]
  },

  walk: {
    lead: '这段程序十二行：先定答案和除数，乘出被除数，然后印题并写到画布上。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nn = random.randint(1, 9)\nb = random.randint(1, 9)\na = n * b\nprint(a, "÷", b, "=")\nturtle.pu()\nturtle.goto(-140, 40)\nturtle.pd()\nturtle.write(str(a) + " ÷ " + str(b) + " = ?")\nturtle.done()',
        note: '<b>抽答案 → 抽除数 → 乘出被除数 → 出题</b>，注意顺序。'
      },
      {
        t: '第 3~5 行：倒过来算出被除数',
        code: 'n = random.randint(1, 9)\nb = random.randint(1, 9)\na = n * b',
        note: '<b>n 是答案、b 是除数、a 是被除数</b>。关键就在 <code>a = n * b</code> —— <b>a 一定能被 b 整除。</b>'
      },
      {
        t: '第 6 行：印到控制台',
        code: 'print(a, "÷", b, "=")',
        note: '用逗号分隔，显示成「42 ÷ 7 =」。<b>这是给控制的台看，玩家不一定看得到。</b>'
      },
      {
        t: '这一段：跳过去，写到画布 ／ 收尾',
        code: 'turtle.pu()\nturtle.goto(-140, 40)\nturtle.pd()\nturtle.write(str(a) + " ÷ " + str(b) + " = ?")\nturtle.done()',
        note: '抬笔跳到左边、落笔，然后 <b><code>write</code> 写字</b>。注意用了 <code>str()</code> 把数字变成文字才能拼接。<br><br>停住窗口。每次重跑，题目都会变，但<b>永远不会出现小数</b>。'
      }
    ]
  },

  tf: [
    { q: '除法题要保证答案是整数。', a: true,
      why: '小朋友按不了小数点。' },
    { q: '先抽答案 n 和除数 b，再算被除数 <code>a = n * b</code>。', a: true,
      why: '倒过来算。' },
    { q: '<code>a / b</code> 得到的是小数。', a: true,
      why: 'Python 的 / 总是给浮点数。' },
    { q: '题目可以用 <code>print(a, "÷", b, "=")</code> 印出来。', a: true,
      why: '逗号隔开依次显示。' },
    { q: '<code>a = n * b</code> 保证 a ÷ b 正好等于 n。', a: true,
      why: '乘和除互为逆运算。' },
    { q: '<code>randint(1, 9)</code> 能抽到 0。', a: false,
      why: '最小是 1。' },
    { q: '除法题的答案只能是 1。', a: false,
      why: '1 到 9 都可能。' },
    { q: '要让答案是整数，就得自己算被除数。', a: true,
      why: '这是这课的核心技巧。' },
    { q: '<code>a / b</code> 和 <code>a // b</code> 结果一样。', a: false,
      why: '/ 给小数，// 是整除取整（会丢掉余数）。' },
    { q: '随便抽两个随机数就能保证整除。', a: false,
      why: '大部分情况除不尽。' }
  ],

  mc: [
    { q: '怎么保证答案是整数？',
      opts: ['先抽答案再乘除数', '直接抽被除数'], a: 0,
      why: '倒过来算。' },
    { q: '<code>a / b</code> 得到什么？',
      opts: ['小数', '整数'], a: 0,
      why: '总是浮点数。' },
    { q: '<code>randint(1, 9)</code> 能抽到 0 吗？',
      opts: ['能', '不能'], a: 1,
      why: '最小 1。' },
    { q: '被除数怎么算？',
      opts: ['<code>n + b</code>', '<code>n * b</code>'], a: 1,
      why: '答案乘除数。' },
    { q: '题目用什么印出来？',
      opts: ['<code>print</code>', '<code>input</code>'], a: 0,
      why: 'print 显示。' },
    { q: '除号用一个什么符号表示？',
      opts: ['<code>*</code>', '<code>÷</code>'], a: 1,
      why: '÷ 是除号。' },
    { q: '答案的范围是几到几？',
      opts: ['1 到 9', '0 到 9'], a: 0,
      why: '从 1 开始。' },
    { q: '直接抽两个数就能整除吗？',
      opts: ['能', '不能'], a: 1,
      why: '多半除不尽。' },
    { q: '<code>a / b</code> 和 <code>a // b</code> 一样吗？',
      opts: ['一样', '不一样'], a: 1,
      why: '一个给小数一个取整。' },
    { q: '这一课的核心技巧是什么？',
      opts: ['随便抽两个数', '答案 × 除数 = 被除数'], a: 1,
      why: '倒着算。' }
  ],

  fill: [
    { ask: '直接除会得到小数',
      code: 'a = 7\nb = 2\nprint(a ____ b)',
      answers: ['/'], hint: '一个符号：除号' },
    { ask: '两个数都是随机整数',
      code: 'import random\nn = random.____(1, 9)',
      answers: ['randint'], hint: '七个字母' },
    { ask: '随机抽一个 1 到 100 的数',
      code: 'import random\na = random.randint(1, ____)\nprint(a)',
      answers: ['100'], hint: '到几为止' },
    { ask: '屏幕出现 a ÷ b =',
      code: 'a = 42\nb = 7\nprint(a, "____", b, "=")',
      answers: ['÷'], hint: '只要引号里那个符号' },
    { ask: '把答案印出来',
      code: 'a = 42\nb = 7\nprint(a ____ b)',
      answers: ['/'], hint: '一个符号' },
    { ask: '答案在 1 到 9 之间',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['9'], hint: '到几为止' },
    { ask: '答案从 1 开始',
      code: 'import random\nn = random.randint(____, 9)\nprint(n)',
      answers: ['1'], hint: '从几开始' },
    { ask: '除数在 1 到 9 之间',
      code: 'import random\nb = random.randint(1, ____)\nprint(b)',
      answers: ['9'], hint: '到几为止' },
    { ask: '被除数 = 答案 × 除数',
      code: 'n = 6\nb = 7\na = n ____ b\nprint(a)',
      answers: ['*'], hint: '一个符号：乘号' },
    { ask: '屏幕出现 42 ÷ 7 = 6 这种（用哪个变量当答案）',
      code: 'n = 6\nb = 7\na = n * b\nprint(a, "/", b, "=", ____)',
      answers: ['n'], hint: '答案存在哪个盒子' }
  ],

  program: {
    title: '出一道一定能整除的除法题',
    note: '点执行会随机出一道除法题，而且答案保证是 1 到 9 的整数。\n每点一次「再跑一次」，题目都会变 —— 但永远不会出现小数。',
    code: 'import random\nimport turtle\nn = random.randint(1, 9)\nb = random.randint(1, 9)\na = n * b\nprint(a, "÷", b, "=")\nturtle.pu()\nturtle.goto(-140, 40)\nturtle.pd()\nturtle.write(str(a) + " ÷ " + str(b) + " = ?")\nturtle.done()'
  }
};
