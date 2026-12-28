/* 进阶篇 第 8 课 · 把题目写在画布上 —— 全局第 128 课 */
window.LESSON_128 = {
  id: 'L128',
  g: 128,
  no: '进阶篇 第 8 课',
  title: '把题目写在画布上',
  desc: 'str() 与文字拼接',
  animal: 'redpanda',

  teach: {
    pages: [
      {
        t: 'write 只收文字',
        p: [
          '上一课把题目写到了画布上。但有个问题要注意：',
          '<b><code>write</code> 只收文字，不收数字。</b>',
          '<code>turtle.write(42)</code> 会报错或者写成奇怪的东西。',
          '所以<b>数字必须先变成文字</b> —— 用 <code>str()</code>。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="24" y="10" width="272" height="40" rx="7" fill="#24302a"/>
      <text x="36" y="36" font-size="11.5" font-family="Consolas,monospace" fill="#8fd6ff">42　← 数字，不能写</text>
      <rect x="24" y="58" width="272" height="40" rx="7" fill="#24302a"/>
      <text x="36" y="84" font-size="11.5" font-family="Consolas,monospace" fill="#9ad863">"42"　← 文字，能写</text>
      <text x="24" y="112" font-size="9.5" font-weight="700" fill="#78907c">str() 就是把左边变成右边</text>
    </svg>`,
        note: '数字要 str 一下才能写'
      },
      {
        t: 'str() 做什么',
        p: [
          '<b><code>str(42)</code></b> 得到文字 <b><code>"42"</code></b>。',
          '看起来一样，但<b>类型不同</b>：一个是数字（能算加减），一个是文字（能拼接）。',
          '<b>这是「数字和文字是两种东西」的第 N 次登场</b>（第 22 课第一次讲）。',
          '记住：<b><code>str</code></b> 是 string（字符串）的缩写。'
        ],
        tip: 'str = 转成字符串（文字）。'
      },
      {
        t: '为什么需要拼接',
        p: [
          '题目是「42 ÷ 7 = ?」—— 里面有<b>两个会变的数字</b>和<b>几个固定的符号</b>。',
          '要把它们组合成一句话，就得用 <b><code>+</code></b> 拼接：',
          '<b><code>str(a) + " ÷ " + str(b) + " = ?"</code></b>',
          '一段段拼起来：<code>"42"</code> + <code>" ÷ "</code> + <code>"7"</code> + <code>" = ?"</code>。'
        ],
        tip: '每段都是文字，才能用 + 拼。'
      },
      {
        t: '坑：数字 + 文字会报错',
        p: [
          '<b><code>"42" + 7</code></b> ❌ —— 文字加数字，Python 不知道你要干什么（第 22 课那个坑）。',
          '<b><code>"42" + "7"</code></b> ✅ —— 两个文字，拼成 "427"。',
          '<b><code>42 + 7</code></b> ✅ —— 两个数字，加起来 49。',
          '所以你要拼接，<b>两边都得是文字</b> —— 这就是为什么每个数字都要套 str。'
        ],
        tip: '要拼就全转文字；要算就全是数字，不能混。'
      },
      {
        t: '注意空格别漏',
        p: [
          '看这个写法：<b><code>" ÷ " + str(b) + " = ?"</code></b>',
          '除号前后<b>都有空格</b>，等号前后也有 —— 不然会显示成「42÷7=?」，挤在一起。',
          '<b>拼接出来的空格，是自己敲进去的，不会自动加。</b>',
          '（这也是为什么「用逗号 print」更省心 —— 逗号会自动加空格。）'
        ],
        tip: '拼接要自己管空格；print 用逗号会自动加。'
      },
      {
        t: '先拼好，再写',
        p: [
          '程序里先 <b><code>ti = str(a) + " ÷ " + str(b) + " = ?"</code></b> 拼成一个变量。',
          '然后 <b><code>turtle.write(ti)</code></b> 一次写出去。',
          '<b>为什么不直接 write 那一长串？</b>也行，但分开写更清楚，而且 <code>ti</code> 后面还能重复用。',
          '<b>「先算好，再使用」—— 这个习惯让代码更好读。</b>'
        ],
        tip: '长表达式先存进变量，代码更清楚。'
      }
    ]
  },

  walk: {
    lead: '这段程序十二行：和上一课一样出题，但把题目先拼成一个字符串再写。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nn = random.randint(1, 9)\nb = random.randint(1, 9)\na = n * b\nti = str(a) + " ÷ " + str(b) + " = ?"\nturtle.pu()\nturtle.goto(-140, 40)\nturtle.pd()\nturtle.write(ti)\nturtle.done()',
        note: '<b>出题 → 拼字符串 → 写</b>，比上一课多了一个 ti。'
      },
      {
        t: '第 3~5 行：还是倒过来算',
        code: 'n = random.randint(1, 9)\nb = random.randint(1, 9)\na = n * b',
        note: '和上一课完全一样 —— <b>答案 × 除数 = 被除数</b>，保证整除。'
      },
      {
        t: '第 6 行：拼成一句话',
        code: 'ti = str(a) + " ÷ " + str(b) + " = ?"',
        note: '<b>两个 <code>str()</code> 把数字转文字，再用 + 拼上符号。</b>注意两边都有空格。<b>ti 拼出来就是「42 ÷ 7 = ?」</b>。'
      },
      {
        t: '这一段：写到画布上 ／ 收尾',
        code: 'turtle.pu()\nturtle.goto(-140, 40)\nturtle.pd()\nturtle.write(ti)\nturtle.done()',
        note: '<b>直接 write(ti)</b> —— 因为 ti 已经是文字了，不用再 str。<b>这就是「先拼好再写」的方便之处。</b><br><br>每次重跑，题目都换一个，而且题目会出现在<b>画布</b>上（不是控制台）。'
      }
    ]
  },

  tf: [
    { q: '把数字变成文字用 <code>str()</code>。', a: true,
      why: 'string 的缩写。' },
    { q: '文字和文字用 <code>+</code> 接起来。', a: true,
      why: '拼接。' },
    { q: '拼出来的题目可以交给 <code>write</code> 写到画布上。', a: true,
      why: 'write 收文字。' },
    { q: '数字和文字不能直接用 <code>+</code> 连。', a: true,
      why: '类型不同，会出错。' },
    { q: '<code>str(42) + " ÷ "</code> 得到 <code>"42 ÷ "</code>。', a: true,
      why: '接起来就是。' },
    { q: '<code>write</code> 只能写字，不能写数字。', a: false,
      why: '写成文字的 42 也能写。' },
    { q: '<code>+</code> 对数字和文字都是加法。', a: false,
      why: '对文字是拼接。' },
    { q: '题目必须直接写在 write 里，不能先存变量。', a: false,
      why: '可以先存进 ti 再 write(ti)。' },
    { q: '<code>str()</code> 会把文字变成数字。', a: false,
      why: 'str 是数字变文字，反过来的 <code>int</code>。' },
    { q: '不套 str 直接拼接会出错。', a: true,
      why: '数字和文字不能相加。' }
  ],

  mc: [
    { q: '数字变文字用哪个？',
      opts: ['<code>str</code>', '<code>int</code>'], a: 0,
      why: 'str 变文字。' },
    { q: '文字拼接用哪个符号？',
      opts: ['<code>+</code>', '<code>*</code>'], a: 0,
      why: '+ 拼接。' },
    { q: '数字和文字能直接 <code>+</code> 吗？',
      opts: ['能', '不能'], a: 1,
      why: '类型不同。' },
    { q: '<code>str()</code> 把文字变成数字吗？',
      opts: ['会', '不会'], a: 1,
      why: '方向反了。' },
    { q: '拼好的题目交给谁写到画布？',
      opts: ['<code>write</code>', '<code>print</code>'], a: 0,
      why: 'write 写画布。' },
    { q: '<code>+</code> 对数字是什么？',
      opts: ['加法', '拼接'], a: 0,
      why: '数字相加。' },
    { q: '<code>+</code> 对文字是什么？',
      opts: ['加法', '拼接'], a: 1,
      why: '文字拼接。' },
    { q: '可以先存进变量再 write 吗？',
      opts: ['可以', '不可以'], a: 0,
      why: '可以。' },
    { q: '<code>write</code> 只能写字、不能写数字吗？',
      opts: ['是', '不是'], a: 1,
      why: '转成文字就能写。' },
    { q: '不套 str 直接拼接会怎样？',
      opts: ['出错', '没事'], a: 0,
      why: '会报错。' }
  ],

  fill: [
    { ask: '把 42 变成文字',
      code: 'a = 42\nprint(____(a) + " ÷ 7")',
      answers: ['str'], hint: '三个字母' },
    { ask: '把文字和文字接起来',
      code: 'a = "42"\nb = " ÷ 7"\nprint(a ____ b)',
      answers: ['+'], hint: '一个符号：加号' },
    { ask: '数字变文字用哪个',
      code: 'a = 42\nprint(____(a))',
      answers: ['str'], hint: '三个字母' },
    { ask: '拼成 42 ÷ 7 = ?',
      code: 'ti = str(42) + " ÷ 7" + "____"\nprint(ti)',
      answers: ['= ?'], hint: '空格、等号、空格、问号' },
    { ask: '中间是除号',
      code: 'ti = "42" + "____" + "7" + " = ?"\nprint(ti)',
      answers: [' ÷ '], hint: '空格、除号、空格' },
    { ask: '把题目装进 ti',
      code: 'import turtle\n____ = str(42) + " ÷ 7 = ?"\nturtle.write(ti)',
      answers: ['ti'], hint: '题目要存进哪个盒子' },
    { ask: 'a 要变成文字',
      code: 'a = 42\nti = ____(a) + " ÷ 7 = ?"\nprint(ti)',
      answers: ['str'], hint: '三个字母' },
    { ask: 'b 也变成文字',
      code: 'b = 7\nti = "42 ÷ " + ____(b) + " = ?"\nprint(ti)',
      answers: ['str'], hint: '三个字母' },
    { ask: '结尾是 = ?',
      code: 'ti = "42 ÷ 7" + "____"\nprint(ti)',
      answers: ['= ?'], hint: '空格、等号、空格、问号' },
    { ask: '答案在 1 到 9 之间',
      code: 'import random\nn = random.____(1, 9)\nprint(n)',
      answers: ['randint'], hint: '七个字母' }
  ],

  program: {
    title: '把「42 ÷ 7 = ?」写到画布上',
    note: '点执行会随机出一题，并把题目用 write 写在海龟画布上（不是打印在控制台）。\n关键在 str()：数字要先变成文字，才能用 + 和别的文字拼起来。',
    code: 'import random\nimport turtle\nn = random.randint(1, 9)\nb = random.randint(1, 9)\na = n * b\nti = str(a) + " ÷ " + str(b) + " = ?"\nturtle.pu()\nturtle.goto(-140, 40)\nturtle.pd()\nturtle.write(ti)\nturtle.done()'
  }
};
