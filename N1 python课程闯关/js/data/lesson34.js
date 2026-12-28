/* 第 34 课 · 奇数还是偶数 —— 薰衣草熊 */
window.LESSON_34 = {
  id: 'L34',
  no: '第 34 课',
  title: '奇数还是偶数',
  desc: '% 取余',
  animal: 'lavbear',

  teach: {
    pages: [
      {
        t: '怎么判断奇偶数',
        p: [
          '偶数就是「能被 2 整除」的数：2、4、6、8……',
          '奇数就是「除以 2 会剩 1」的数：1、3、5、7……',
          '想让电脑判断，得先有个办法「看除完剩下多少」—— 这个办法就是取余。'
        ],
        demo: `<svg viewBox="0 0 320 116">
      <rect x="16" y="14" width="288" height="86" rx="8" fill="#24302a"/>
      <text x="28" y="40" font-size="12" font-family="Consolas,monospace" fill="#9ad863">8 % 2   →  0　（除尽了）</text>
      <text x="28" y="66" font-size="12" font-family="Consolas,monospace" fill="#ffb3ae">7 % 2   →  1　（剩 1）</text>
      <text x="28" y="92" font-size="11" font-weight="700" fill="#7fa07f">% 给的是「零头」，不是商</text>
    </svg>`,
        note: '余 0 是偶数，余 1 是奇数'
      },
      {
        t: '% 是取余，不是除法',
        p: [
          '<code>7 % 2</code> 读作「7 除以 2，剩多少」，答案是 <b>1</b>。',
          '<code>8 % 2</code> 除尽了，剩 <b>0</b>。',
          '<b>% 给的是「零头」</b>，不是商 —— 商是 <code>/</code> 给的。'
        ],
        tip: '% 在键盘上是 shift + 5（数字 5 上面那个符号）。'
      },
      {
        t: '余 0 就说明能整除',
        p: [
          '这是取余最重要的用途：<b>判断能不能整除</b>。',
          '<code>n % 2 == 0</code> → n 能被 2 整除 → <b>偶数</b>',
          '<code>n % 2 == 1</code> → 剩 1 → <b>奇数</b>',
          '同样的道理：<code>n % 3 == 0</code> 就是能被 3 整除。'
        ],
        tip: '「能不能整除」全靠「余数是不是 0」。'
      },
      {
        t: '判断偶数的固定写法',
        p: [
          '<code>if n % 2 == 0:</code> —— 这一句背下来就行。',
          '注意是<b>两个等号</b>（比较），不是赋值。',
          '这个写法后面会反复出现：分左右、分单双、隔一个做一个……'
        ],
        tip: 'n % 2 == 0 是「偶数」的标准判据。'
      },
      {
        t: '坑：/ 和 % 别弄混',
        p: [
          '<code>7 / 2</code> → <b>3.5</b>（商，带小数）',
          '<code>7 % 2</code> → <b>1</b>（余数）',
          '<code>7 // 2</code> → <b>3</b>（整除，只看整数部分）',
          '三个符号很像，但结果完全不同。<b>判断奇偶只能用 %。</b>'
        ],
        tip: '想「剩多少」用 %，想「分几份」用 /。'
      },
      {
        t: '% 还能干别的',
        p: [
          '<b>轮流换颜色</b>：<code>i % 3</code> 会得到 0、1、2、0、1、2……',
          '<b>判断整齐排列</b>：每 5 个换一行 → <code>i % 5 == 0</code>',
          '<b>限制范围</b>：<code>n % 8</code> 的结果永远在 0~7 之间。',
          '取余是个小工具，但用得非常多。'
        ],
        tip: '「循环地取值」都可以用 % 做。'
      }
    ]
  },

  walk: {
    lead: '这段程序八行：是偶数画红线，奇数画蓝线。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nn = 8\nif n % 2 == 0:\n    turtle.color("red")\nelse:\n    turtle.color("blue")\nturtle.fd(100)\nprint(n, "是偶数吗", n % 2 == 0)\nturtle.done()',
        note: '用 <code>n % 2 == 0</code> 判断奇偶，然后二选一上色，最后统一画线。'
      },
      {
        t: '第 2 行：n 是 8',
        code: 'n = 8',
        note: '8 是偶数，所以后面会走 if 那一条。'
      },
      {
        t: '第 3~6 行：判断奇偶，二选一',
        code: 'if n % 2 == 0:\n    turtle.color("red")\nelse:\n    turtle.color("blue")',
        note: '<code>8 % 2</code> 得 0，<code>0 == 0</code> 成立 → 走 if，换成红色。<b>else 那条被跳过。</b>',
        tip: '把 n 改成 7 再跑：7 % 2 得 1，1 == 0 不成立，走 else 变蓝线。'
      },
      {
        t: '最后三行：画线、印结论，收尾',
        code: 'turtle.fd(100)\nprint(n, "是偶数吗", n % 2 == 0)\nturtle.done()',
        note: '画线不缩进，所以两条路都会画。<b>print 里又算了一次 <code>n % 2 == 0</code></b>，显示 True（8 确实是偶数）。'
      }
    ]
  },

  tf: [
    { q: '<code>%</code> 是取余号，算的是“除完剩多少”。', a: true,
      why: '取余就是求余数。' },
    { q: '<code>7 % 2</code> 的结果是 1。', a: true,
      why: '7 除以 2 商 3 余 1。' },
    { q: '<code>%</code> 和 <code>/</code> 是一回事。', a: false,
      why: '/ 给商，% 给余数，不一样。' },
    { q: '余数是 0，就说明能整除。', a: true,
      why: '一点都没剩。' },
    { q: '<code>n % 2 == 0</code> 是用来判断偶数的。', a: true,
      why: '除以 2 余 0 就是偶数。' },
    { q: '<code>8 % 2</code> 的结果是 4。', a: false,
      why: '是 0。8 能被 2 整除。' },
    { q: '奇数的判断是 <code>n % 2 == 1</code>。', a: true,
      why: '除以 2 余 1 就是奇数。' },
    { q: '<code>/</code> 给的是零头，<code>%</code> 给的是商。', a: false,
      why: '反了。/ 给商，% 给零头。' },
    { q: '<code>10 % 3</code> 的结果是 1。', a: true,
      why: '10 除以 3 商 3 余 1。' },
    { q: '<code>%</code> 只能用在偶数上。', a: false,
      why: '任何整数都能取余。' }
  ],

  mc: [
    { q: '取余用哪个符号？',
      opts: ['<code>%</code>', '<code>/</code>'], a: 0,
      why: '% 是取余。' },
    { q: '<code>7 % 2</code> 是多少？',
      opts: ['3', '1'], a: 1,
      why: '商 3 余 1。' },
    { q: '<code>/</code> 和 <code>%</code> 哪个给零头？',
      opts: ['<code>/</code>', '<code>%</code>'], a: 1,
      why: '% 给零头。' },
    { q: '偶数的判断写成什么？',
      opts: ['<code>n % 2 == 0</code>', '<code>n % 2 == 1</code>'], a: 0,
      why: '余 0 是偶数。' },
    { q: '<code>8 % 2</code> 是多少？',
      opts: ['4', '0'], a: 1,
      why: '8 能被 2 整除，余 0。' },
    { q: '奇数的判断写成什么？',
      opts: ['<code>n % 2 == 1</code>', '<code>n / 2 == 1</code>'], a: 0,
      why: '余 1 是奇数。' },
    { q: '余数是 0 说明什么？',
      opts: ['能整除', '不能整除'], a: 0,
      why: '一点没剩。' },
    { q: '<code>10 % 3</code> 是多少？',
      opts: ['3', '1'], a: 1,
      why: '商 3 余 1。' },
    { q: '<code>%</code> 只能用在偶数上吗？',
      opts: ['是', '不是'], a: 1,
      why: '任何整数都行。' },
    { q: '<code>6 % 2</code> 是多少？',
      opts: ['3', '0'], a: 1,
      why: '6 能被 2 整除。' }
  ],

  fill: [
    { ask: '屏幕出现 1（7 除以 2 的余数）',
      code: 'print(7 ____ 2)',
      answers: ['%'], hint: '一个符号：取余号' },
    { ask: '屏幕出现 0（8 能被整除）',
      code: 'print(8 % ____)',
      answers: ['2'], hint: '除以几余 0' },
    { ask: '屏幕出现 1',
      code: 'print(____ % 3)',
      answers: ['10'], hint: '10 除以 3 余 1' },
    { ask: '7 是奇数',
      code: 'n = 7\nif n % 2 == 0:\n    print("偶数")\nelse:\n    print("____")',
      answers: ['奇数'], hint: '两个汉字' },
    { ask: '8 是偶数',
      code: 'n = 8\nif n % 2 == ____:\n    print("偶数")\nelse:\n    print("奇数")',
      answers: ['0'], hint: '余几才是偶数' },
    { ask: '判断奇偶',
      code: 'n = 9\nif n % ____ == 0:\n    print("偶数")\nelse:\n    print("奇数")',
      answers: ['2'], hint: '除以几能分出奇偶' },
    { ask: '20 能被 5 整除',
      code: 'n = 20\nif n % 5 ____ 0:\n    print("能被5整除")',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '15 走“奇数”这一格',
      code: 'n = 15\nif n % 2 == 1:\n    print("____")',
      answers: ['奇数'], hint: '两个汉字' },
    { ask: '是偶数就用红色，否则蓝色',
      code: 'import turtle\nn = 4\nif n % 2 == 0:\n    turtle.color("red")\nelse:\n    turtle.color("____")\nturtle.fd(80)\nturtle.done()',
      answers: ['blue'], hint: '只要引号里的字' },
    { ask: '屏幕出现 1（n 是 7）',
      code: 'n = 7\nprint(n ____ 2)',
      answers: ['%'], hint: '一个符号：取余号' }
  ],

  program: {
    title: '是偶数画红线，奇数画蓝线',
    note: '看重点：n = 8，8 % 2 得 0，所以条件成立，画红线。最后一行 print 会输出 True。把 n 改成 7 再执行，就是蓝线 + False。',
    code: 'import turtle\nn = 8\nif n % 2 == 0:\n    turtle.color("red")\nelse:\n    turtle.color("blue")\nturtle.fd(100)\nprint(n, "是偶数吗", n % 2 == 0)\nturtle.done()'
  }
};
