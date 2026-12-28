/* 游戏篇 第 49 课 · 猜年龄 —— 全局第 109 课 */
window.LESSON_109 = {
  id: 'L109',
  g: 109,
  no: '游戏篇 第 49 课',
  title: '猜年龄',
  desc: '中 / 大 / 小 + 接近提示',
  animal: 'roseowl',

  teach: {
    pages: [
      {
        t: '猜年龄，还要会说「快猜到了」',
        p: [
          '第 95 课「猜数字」只会说「猜大了 / 猜小了」。',
          '这一课加一点温度：<b>如果只差 1 岁，就多说一句「不过很接近了」。</b>',
          '技术上这叫<b>嵌套判断</b> —— 在「猜大了」这个分支里<b>再判断一次</b>。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="26" y="12" width="270" height="88" rx="8" fill="#24302a"/>
      <text x="36" y="34" font-size="10.5" font-family="Consolas,monospace" fill="#ffe066">elif g &gt; n:  猜大了</text>
      <text x="36" y="56" font-size="10.5" font-family="Consolas,monospace" fill="#9ad863">····if g == n + 1:</text>
      <text x="48" y="78" font-size="10.5" font-family="Consolas,monospace" fill="#b9e6a0">········print("很接近了")</text>
      <text x="36" y="96" font-size="9" font-weight="700" fill="#7fa07f">分支里面再套一层分支</text>
    </svg>`,
        note: '猜大了的分支里，再判断一次「是不是只差 1」'
      },
      {
        t: '第一步：答案在 8 到 15 之间',
        p: [
          '<b><code>n = random.randint(8, 15)</code></b>',
          '年龄嘛，范围小一点更合理（不像猜数字 1~100）。',
          '你猜：<b><code>g = int(input(...))</code></b> —— <b>必须套 int</b>，因为要比大小。',
          '（和第 102、108 课不同：那两课是文字，这一课是数字。）'
        ],
        tip: '又要比大小了，所以 int 又回来了。'
      },
      {
        t: '第二步：先分中 / 大 / 小',
        p: [
          '<code>if g == n:</code> 猜对了',
          '<code>elif g &gt; n:</code> 猜大了',
          '<code>else:</code> 猜小了',
          '<b>这就是第 95 课那个三路结构，一字不改。</b>',
          '新东西加在「大」和「小」这两条分支<b>里面</b>。'
        ],
        tip: '外层框架不变，只在分支内部加内容。'
      },
      {
        t: '第三步：在「猜大了」里再判断',
        p: [
          '<code>elif g &gt; n:</code> 里面：',
          '<code>print("猜大了")</code> —— 先说结论',
          '<b><code>if g == n + 1:</code></b> —— 再判断「是不是只差 1」',
          '<code>print("不过很接近了")</code> —— 是的话再补一句',
          '<b>为什么是 <code>n + 1</code>？因为你猜的比答案大 1，也就是 g = n + 1。</b>'
        ],
        tip: 'g 比答案大 1 → g == n + 1，这是个等式变形。'
      },
      {
        t: '第四步：猜小了那边是 n - 1',
        p: [
          '<code>else:</code>（猜小了）里面：',
          '<code>print("猜小了")</code>',
          '<b><code>if g == n - 1:</code></b> —— 你猜的比答案小 1',
          '<code>print("不过很接近了")</code>',
          '<b>注意符号反过来了：猜大了是 n + 1，猜小了是 n - 1。</b>'
        ],
        tip: '一个大一个小，加减号别写反。'
      },
      {
        t: '缩进：里层 if 要再退四格',
        p: [
          '外层 <code>elif g &gt; n:</code> 在 0 格。',
          '它里面的内容（print、里层 if）在 <b>4 格</b>。',
          '里层 if 里面的 print 在 <b>8 格</b>。',
          '<b>写成 4 格的话，那个 if 就跑出分支了</b> —— 不管猜大猜小都会判断，逻辑就错了。'
        ],
        tip: '嵌套判断，缩进就是它的骨架。'
      }
    ]
  },

  walk: {
    lead: '这段程序十四行：猜年龄，猜大猜小时还会判断「是不是只差 1」。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nn = random.randint(8, 15)\ng = int(input("猜猜我几岁（8 到 15）："))\nif g == n:\n    print("猜对了！")\nelif g > n:\n    print("猜大了")\n    if g == n + 1:\n        print("不过很接近了")\nelse:\n    print("猜小了")\n    if g == n - 1:\n        print("不过很接近了")\nprint("答案是", n)',
        note: '<b>三路结构 + 两条分支里各套一个判断</b>。'
      },
      {
        t: '第 2、3 行：答案和你猜的数',
        code: 'n = random.randint(8, 15)\ng = int(input("猜猜我几岁（8 到 15）："))',
        note: '答案 8~15。<b>套 int</b>，因为后面要 <code>&gt;</code>、<code>&lt;</code> 比大小。'
      },
      {
        t: '第 4、5 行：猜中',
        code: 'if g == n:\n    print("猜对了！")',
        note: '最简单的一路：猜中就恭喜。'
      },
      {
        t: '这一段：猜大了 + 接近提示 ／ 猜小了 + 收尾',
        code: 'elif g > n:\n    print("猜大了")\n    if g == n + 1:\n        print("不过很接近了")\nelse:\n    print("猜小了")\n    if g == n - 1:\n        print("不过很接近了")\nprint("答案是", n)',
        note: '<b>先 print「猜大了」，再用里层 if 判断是不是只差 1。</b><code>n + 1</code> 表示「你猜的比答案大 1」。<br><br>对称的结构，只是 <code>n + 1</code> 变成 <code>n - 1</code>。最后那句 <code>print</code> <b>没缩进</b>，所以三条路都会报答案。'
      }
    ]
  },

  tf: [
    { q: '猜年龄的答案在 8 到 15 之间。', a: true,
      why: '题目这么定的。' },
    { q: '猜中就说「猜对了」。', a: true,
      why: 'g == n 时。' },
    { q: '猜大了和猜小了要分开说。', a: true,
      why: '给的信息更准。' },
    { q: '只差 1 岁可以说「不过很接近了」。', a: true,
      why: '鼓励一下。' },
    { q: '猜年龄不用套 <code>int</code>。', a: false,
      why: '要比大小，必须套。' },
    { q: '<code>g &gt; n</code> 是猜大了。', a: true,
      why: 'g 大就是猜大了。' },
    { q: '「附近两个之内」用 <code>and</code> 连两个条件。', a: true,
      why: '同时满足两个不等式。' },
    { q: '猜年龄的答案每次都一样。', a: false,
      why: '每次重新抽。' },
    { q: '差很多也可以说「很接近了」。', a: false,
      why: '差很多就不是接近了。' },
    { q: '接近提示写在循环外面。', a: false,
      why: '要写在猜大 / 猜小的分支里面。' }
  ],

  mc: [
    { q: '答案的范围是多少？',
      opts: ['8 到 15', '1 到 15'], a: 0,
      why: '题目里写的 8~15。' },
    { q: '猜中了说什么？',
      opts: ['猜对了', '猜错了'], a: 0,
      why: '当然是猜对了。' },
    { q: '猜年龄要套 <code>int</code> 吗？',
      opts: ['不要', '要'], a: 1,
      why: '比大小必须套。' },
    { q: '只差 1 岁说什么？',
      opts: ['很接近了', '完全不对'], a: 0,
      why: '差一点点。' },
    { q: '「附近两个之内」用哪个连？',
      opts: ['<code>or</code>', '<code>and</code>'], a: 1,
      why: '两个都要满足。' },
    { q: '答案每次一样吗？',
      opts: ['一样', '不一样'], a: 1,
      why: '随机的。' },
    { q: '猜大了用什么判断？',
      opts: ['<code>g &gt; n</code>', '<code>g &lt; n</code>'], a: 0,
      why: 'g 大。' },
    { q: '差很多也能说「很接近」吗？',
      opts: ['能', '不能'], a: 1,
      why: '不能。' },
    { q: '接近提示写在哪？',
      opts: ['猜大/猜小的分支里', '程序最后'], a: 0,
      why: '要在分支里。' },
    { q: '猜年龄需要 <code>import random</code> 吗？',
      opts: ['不要', '要'], a: 1,
      why: '要。' }
  ],

  fill: [
    { ask: '抽 8 到 15',
      code: 'import random\nn = random.randint(8, ____)\nprint(n)',
      answers: ['15'], hint: '最大是几' },
    { ask: '猜中就说猜对了',
      code: 'import random\nn = random.randint(8, 15)\ng = int(input("猜："))\nif g == n:\n    print("____")',
      answers: ['猜对了！'], hint: '四个汉字加感叹号' },
    { ask: '猜的比答案大',
      code: 'import random\nn = random.randint(8, 15)\ng = int(input("猜："))\nif g == n:\n    print("猜对了！")\nelif g ____ n:\n    print("猜大了")',
      answers: ['>'], hint: '一个符号：大于号' },
    { ask: '猜的比答案小',
      code: 'import random\nn = random.randint(8, 15)\ng = int(input("猜："))\nif g == n:\n    print("猜对了！")\nelif g > n:\n    print("猜大了")\nelse:\n    print("____")',
      answers: ['猜小了'], hint: '三个汉字' },
    { ask: '要比大小，套 int',
      code: 'import random\nn = random.randint(8, 15)\ng = ____(input("猜："))',
      answers: ['int'], hint: '变成整数的那个词' },
    { ask: '比答案大一',
      code: 'import random\nn = 10\ng = 11\nif g == n + ____:\n    print("不过很接近了")',
      answers: ['1'], hint: '差几岁' },
    { ask: '比答案小一',
      code: 'import random\nn = 10\ng = 9\nif g == n ____ 1:\n    print("不过很接近了")',
      answers: ['-'], hint: '一个符号：减号' },
    { ask: '两种都算接近',
      code: 'import random\nn = 10\ng = 9\nif g == n + 1 ____ g == n - 1:\n    print("不过很接近了")',
      answers: ['or'], hint: '两个字母' },
    { ask: '第一段判断完，第二段再说一句',
      code: 'import random\nn = 10\ng = 11\nif g > n:\n    print("猜大了")\n    print("____")',
      answers: ['不过很接近了'], hint: '六个汉字' },
    { ask: '在答案附近两个之内',
      code: 'import random\nn = 10\ng = 9\nif g > n - 2 ____ g < n + 2:\n    print("就在附近")',
      answers: ['and'], hint: '三个字母' }
  ],

  program: {
    title: '猜年龄：猜完还告诉你「接近了」',
    note: '点执行会问你猜几岁（预填 10），答案在 8 到 15 之间。猜中了恭喜，猜大猜小会提示，\n而且只差 1 岁会加一句「不过很接近了」—— 这就是分支里面再套一层判断。',
    inputs: ['11'],
    code: 'import random\nn = random.randint(8, 15)\ng = int(input("猜猜我几岁（8 到 15）："))\nif g == n:\n    print("猜对了！")\nelif g > n:\n    print("猜大了")\n    if g == n + 1:\n        print("不过很接近了")\nelse:\n    print("猜小了")\n    if g == n - 1:\n        print("不过很接近了")\nprint("答案是", n)\n'
  }
};
