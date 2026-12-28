/* 进阶篇 第 4 课 · 答对了画勾答错了画叉 —— 全局第 124 课 */
window.LESSON_124 = {
  id: 'L124',
  g: 124,
  no: '进阶篇 第 4 课',
  title: '答对了画勾答错了画叉',
  desc: 'if 调用不同函数',
  animal: 'sandowl',

  teach: {
  pages: [
      {
        t: '出个题，答对画勾、答错画叉',
        p: [
          '上一课把勾和叉装进了函数。这一课<b>用它们做一道真正的题。</b>',
          '程序结构特别简单：<b>出题 → 收答案 → 判断 → 画标志</b>。',
          '关键在「判断」那一步：<b>里面只写一个函数调用。</b>'
        ],
        tip: '四步走，每步一件事。',
        demo: `<svg viewBox="0 0 320 106">
      <rect x="24" y="14" width="272" height="34" rx="7" fill="#fff6cf" stroke="#e8a600" stroke-width="2"/>
      <text x="38" y="36" font-size="11" font-family="Consolas,monospace" fill="#b37f00">3 + 4 = ?</text>
      <g fill="none" stroke-width="5" stroke-linecap="round">
        <path d="M70 76 L90 94 L118 56" stroke="#3ea62d"/>
        <path d="M206 58 L234 86 M234 58 L206 86" stroke="#e5322d"/>
      </g>
      <text x="46" y="70" font-size="8.5" font-weight="800" fill="#3f8a2f">答对</text>
      <text x="196" y="70" font-size="8.5" font-weight="800" fill="#a3332c">答错</text>
      <text x="140" y="86" font-size="9" font-weight="700" fill="#78907c">判断只喊函数</text>
    </svg>`
      },
      {
        t: '第一步：出题',
        p: [
          '<b><code>print("3 + 4 = ?")</code></b>',
          '出题就用 print —— 把题目打到屏幕上。',
          '简单、直接，不需要任何技巧。',
          '（真正的图形版会用 <code>turtle.write</code> 把题写在画布上，第 126 课会看到。）'
        ],
        tip: 'print 出题，是最省事的做法。'
      },
      {
        t: '第二步：收答案，要套 int',
        p: [
          '<b><code>a = int(input("你的答案："))</code></b>',
          '<b>必须套 int</b> —— 因为下一步要和数字 7 比。',
          '这是那条老规矩：<b>后面要拿它比数字，就套；只比文字，就不套。</b>',
          '（第 107 课点菜套了 int，第 102 课猜水果没套 —— 这一课属于前者。）'
        ],
        tip: '不套 int 的话，比的是文字 "7" 和数字 7，永远不相等。'
      },
      {
        t: '第三步：判断，只喊函数',
        p: [
          '<b><code>if a == 7:</code></b> → <b><code>right()</code></b> → print「答对了」',
          '<b><code>else:</code></b> → <b><code>wrong()</code></b> → print「答错了，答案是 7」',
          '<b>注意这里没有画图的代码</b> —— 全是函数调用。',
          '<b>这就是上一课做函数的价值：判断这一步变得干干净净。</b>'
        ],
        tip: '判断里只写「喊谁」，不写「怎么画」。'
      },
      {
        t: '不用重复设颜色',
        p: [
          '注意主程序里<b>没有 <code>turtle.color(...)</code></b>。',
          '因为颜色已经写在 right 和 wrong 里了 —— <b>勾是绿的、叉是红的，自动的。</b>',
          '如果外面又设一次颜色，反而会被函数里的覆盖掉，白写。',
          '<b>「设置写在最靠近使用的地方」，这样最不容易出错。</b>'
        ],
        tip: '函数里已经设好了，外面就别再设。'
      },
      {
        t: '这就是「答题游戏」的骨架',
        p: [
          '把这一课的流程重复几遍，就是一套测验：',
          '<b>出第一题 → 判断 → 画标志 → 出第二题 → …</b>',
          '后面几课会加上：<b>计分</b>（第 105 课）、<b>清屏换题</b>（第 126 课）、<b>星星奖励</b>（第 125 课）。',
          '<b>骨架不变，只是往里加东西 —— 这是本项目一贯的做法。</b>'
        ],
        tip: '先做出「一题」，再复制成「一套」。'
      }
    ]
  },

  walk: {
    lead: '这段程序三十二行：两个函数（勾和叉）加上一道「3+4=?」的题。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef right():\n    turtle.color("green")\n    turtle.width(6)\n    turtle.pu()\n    turtle.goto(-40, 0)\n    turtle.pd()\n    turtle.goto(0, -40)\n    turtle.goto(60, 40)\ndef wrong():\n    turtle.color("red")\n    turtle.width(6)\n    turtle.pu()\n    turtle.goto(-40, -40)\n    turtle.pd()\n    turtle.goto(40, 40)\n    turtle.pu()\n    turtle.goto(-40, 40)\n    turtle.pd()\n    turtle.goto(40, -40)\nprint("3 + 4 = ?")\na = int(input("你的答案："))\nif a == 7:\n    right()\n    print("答对了！")\nelse:\n    wrong()\n    print("答错了，答案是 7")\nturtle.done()',
        note: '<b>两个工具 + 四步主流程</b>，和上一课比只多了出题和判断。'
      },
      {
        t: '第 2~21 行：两个工具（和上一课一样）',
        code: 'def right():\n    turtle.color("green")\n    turtle.width(6)\n    turtle.pu()\n    turtle.goto(-40, 0)\n    turtle.pd()\n    turtle.goto(0, -40)\n    turtle.goto(60, 40)',
        note: '<b>right 画绿勾，wrong 画红叉</b> —— 颜色和粗细都包在里面了。'
      },
      {
        t: '第 22、23 行：出题、收答案',
        code: 'print("3 + 4 = ?")\na = int(input("你的答案："))',
        note: '<b>print 出题，<code>int(input())</code> 收答案</b>（要套 int，因为要和 7 比）。'
      },
      {
        t: '这一段：答对 ／ 答错，收尾',
        code: 'if a == 7:\n    right()\n    print("答对了！")\nelse:\n    wrong()\n    print("答错了，答案是 7")\nturtle.done()',
        note: '<b>答对就喊 <code>right()</code> 画勾</b>，再说一句恭喜。<b>只喊函数，不写画图代码。</b><br><br>答错就喊 <code>wrong()</code> 画叉，并<b>告诉正确答案</b>（只给一次机会，所以要说）。'
      }
    ]
  },

  tf: [
    { q: '答对调 <code>right()</code>，答错调 <code>wrong()</code>。', a: true,
      why: '两个函数各管一个。' },
    { q: '判断对错用 <code>if a == 7</code>。', a: true,
      why: '和正确答案比。' },
    { q: '收答案要套 <code>int</code>。', a: true,
      why: '要和数字比。' },
    { q: '答错走 <code>else</code> 分支。', a: true,
      why: '不成立就走 else。' },
    { q: '函数里设了颜色，外面还得再设一遍。', a: false,
      why: '函数里设一次就够了。' },
    { q: '答对了应该画叉。', a: false,
      why: '答对画勾。' },
    { q: '勾和叉只能画一次。', a: false,
      why: '想画几次都行。' },
    { q: '<code>right()</code> 和 <code>wrong()</code> 都是调用函数。', a: true,
      why: '带括号就是调用。' },
    { q: '不写 else 程序会报错。', a: false,
      why: '不会报错，只是答错时什么都不做。' },
    { q: '题目可以随便换，比如 9 - 5。', a: true,
      why: '换个算式和答案就行。' }
  ],

  mc: [
    { q: '答对了调用哪个？',
      opts: ['<code>right()</code>', '<code>wrong()</code>'], a: 0,
      why: '画勾。' },
    { q: '答错了调用哪个？',
      opts: ['<code>right()</code>', '<code>wrong()</code>'], a: 1,
      why: '画叉。' },
    { q: '判断答对写什么？',
      opts: ['<code>a == 7</code>', '<code>a = 7</code>'], a: 0,
      why: '两个等号是判断。' },
    { q: '收答案要套 <code>int</code> 吗？',
      opts: ['不要', '要'], a: 1,
      why: '要比大小就得套。' },
    { q: '答错走哪一支？',
      opts: ['<code>else</code>', '<code>if</code>'], a: 0,
      why: 'else 管剩下的。' },
    { q: '答对了应该画什么？',
      opts: ['勾', '叉'], a: 0,
      why: '答对是勾。' },
    { q: '不写 <code>else</code> 会怎样？',
      opts: ['报错', '答错时什么都不做'], a: 1,
      why: '不会报错。' },
    { q: '函数里设了颜色，外面还要设吗？',
      opts: ['要', '不要'], a: 1,
      why: '不用。' },
    { q: '4 × 3 等于几？',
      opts: ['7', '12'], a: 1,
      why: '12。' },
    { q: '6 + 7 等于几？',
      opts: ['13', '12'], a: 0,
      why: '13。' }
  ],

  fill: [
    { ask: '答对了调用 right',
      code: 'import turtle\ndef right():\n    turtle.color("green")\na = 7\nif a == 7:\n    ____()',
      answers: ['right'], hint: '画勾那个函数' },
    { ask: '答错了调用 wrong',
      code: 'import turtle\ndef wrong():\n    turtle.color("red")\na = 5\nif a == 7:\n    print("对了")\nelse:\n    ____()',
      answers: ['wrong'], hint: '画叉那个函数' },
    { ask: '答的是 7 才算对',
      code: 'a = 7\nif a ____ 7:\n    print("对了")',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '收一个整数',
      code: 'a = ____(input("答案："))\nif a == 7:\n    print("对了")',
      answers: ['int'], hint: '变成整数的那个词' },
    { ask: '条件不成立时走哪一支',
      code: 'a = 5\nif a == 7:\n    print("对了")\n____:\n    print("错了")',
      answers: ['else'], hint: '剩下的情况' },
    { ask: '9 - 5 等于 4',
      code: 'print(9 - 5)\n# 结果是 ____',
      answers: ['4'], hint: '算一下' },
    { ask: '3 × 4 等于 12',
      code: 'print(3 * 4)\n# 结果是 ____',
      answers: ['12'], hint: '算一下' },
    { ask: '12 ÷ 3 等于 4',
      code: 'print(12 / 3)\n# 整数部分是 ____',
      answers: ['4'], hint: '算一下' },
    { ask: '6 + 7 等于 13',
      code: 'print(6 + 7)\n# 结果是 ____',
      answers: ['13'], hint: '算一下' },
    { ask: '答对了反而画叉（该调哪个函数才对）',
      code: 'a = 7\nif a == 7:\n    ____()   # 答对了，应该画勾',
      answers: ['right'], hint: '画勾那个函数' }
  ],

  program: {
    title: '出题「3 + 4 = ?」，答对画勾、答错画叉',
    note: '点执行会问你这道题（预填 7）。答对了画绿勾并说「答对了」，答错了画红叉并告诉你答案。\n试试改成 8，看红叉怎么出来。',
    inputs: ['7'],
    code: 'import turtle\ndef right():\n    turtle.color("green")\n    turtle.width(6)\n    turtle.pu()\n    turtle.goto(-40, 0)\n    turtle.pd()\n    turtle.goto(0, -40)\n    turtle.goto(60, 40)\ndef wrong():\n    turtle.color("red")\n    turtle.width(6)\n    turtle.pu()\n    turtle.goto(-40, -40)\n    turtle.pd()\n    turtle.goto(40, 40)\n    turtle.pu()\n    turtle.goto(-40, 40)\n    turtle.pd()\n    turtle.goto(40, -40)\nprint("3 + 4 = ?")\na = int(input("你的答案："))\nif a == 7:\n    right()\n    print("答对了！")\nelse:\n    wrong()\n    print("答错了，答案是 7")\nturtle.done()'
  }
};
