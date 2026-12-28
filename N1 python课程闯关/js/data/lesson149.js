/* 进阶篇 第 29 课 · 三个游戏放进一个程序 —— 全局第 149 课 */
window.LESSON_149 = {
  id: 'L149',
  g: 149,
  no: '进阶篇 第 29 课',
  title: '三个游戏放进一个程序',
  desc: '菜单 + 分支调用',
  animal: 'sandcat',
  teach: {
  pages: [
      {
        t: '把几个游戏放进一个程序',
        p: [
          '做了这么多小游戏，能不能<b>装进一个程序</b>，先选再玩？',
          '能 —— 这就是「<b>菜单 + 分支调用</b>」。',
          '结构很简单：<b>打菜单 → 收选择 → 按选择喊对应的函数。</b>'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <rect x="24" y="10" width="272" height="40" rx="7" fill="#fff6cf" stroke="#e8a600" stroke-width="2"/>
      <text x="36" y="30" font-size="9.5" font-weight="800" fill="#b37f00">1 加法　　2 减法</text>
      <text x="36" y="44" font-size="9" fill="#b37f00">选几号？</text>
      <g stroke="#a8b8a6" stroke-width="2.5" fill="none" marker-end="url(#a149)">
        <path d="M80 52 V66"/><path d="M240 52 V66"/>
      </g>
      <defs><marker id="a149" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
        <path d="M0 0 L7 3.5 L0 7 Z" fill="#a8b8a6"/></marker></defs>
      <rect x="34" y="66" width="92" height="26" rx="6" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
      <text x="46" y="83" font-size="9.5" font-weight="800" fill="#3f8a2f">game_a()</text>
      <rect x="194" y="66" width="92" height="26" rx="6" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2"/>
      <text x="206" y="83" font-size="9.5" font-weight="800" fill="#2f78a8">game_b()</text>
      <text x="24" y="104" font-size="9" font-weight="700" fill="#78907c">选 1 玩加法，选 2 玩减法</text>
    </svg>`,
        note: '菜单选号，进对应的游戏'
      },
      {
        t: '第一步：打菜单，收选择',
        p: [
          '<b><code>print("1 加法   2 减法")</code></b> —— 打出菜单',
          '<b><code>k = int(input("选几号？"))</code></b> —— 收选择，<b>套 int</b>（要比数字）',
          '这就是第 107 课「点菜」那个套路：<b>先给选项，再问选哪个。</b>',
          '菜单里的编号要和后面的判断<b>一一对应</b>。'
        ],
        tip: '菜单几号对应哪个游戏，自己定好别搞混。'
      },
      {
        t: '第二步：按选择喊函数',
        p: [
          '<b><code>if k == 1:</code></b> → <b><code>game_a()</code></b>',
          '<b><code>elif k == 2:</code></b> → <b><code>game_b()</code></b>',
          '<b><code>else:</code></b> → <code>print("没有这个选项")</code>',
          '<b>每一路只有一句函数调用</b> —— 主程序干干净净。',
          '<b>这就是把游戏包成函数的好处。</b>'
        ],
        tip: '主程序里只「选」，不「做」—— 做在函数里。'
      },
      {
        t: '为什么最后还是要有 else',
        p: [
          '如果玩家输入 9 或者 0，前两条都不成立。',
          '<b>没有 else 的话，什么都不发生</b> —— 玩家以为程序坏了。',
          '加上 <code>else: print("没有这个选项")</code>，就有回应了。',
          '<b>凡是让用户选的地方，都要兜住「乱输」</b>（第 107 课那条规矩）。'
        ],
        tip: '菜单也必须兜底，这一点和点菜一样。'
      },
      {
        t: '每个游戏各写一个函数',
        p: [
          '<b><code>def game_a():</code></b> —— 加法游戏：抽两个数、出题、收答案、判对错',
          '<b><code>def game_b():</code></b> —— 减法游戏：结构一样，只是符号变 <code>-</code>',
          '两个函数<b>几乎一样</b>，但<b>分开写更清楚</b>（以后想给减法加难度，只改 game_b）。',
          '<b>「看起来像，但以后会不一样」的东西，就该分开。</b>'
        ],
        tip: '不要为了少写几行就把两个游戏合并 —— 会越来越乱。'
      },
      {
        t: '想加第三个游戏怎么办',
        p: [
          '三步：',
          '<b>① 写一个 <code>def game_c():</code></b>',
          '<b>② 菜单里加一句 <code>3 乘法</code></b>',
          '<b>③ 加一条 <code>elif k == 3: game_c()</code></b>',
          '<b>不用动 game_a 和 game_b</b> —— 这就是「一个游戏一个函数」的好处。',
          '<b>好结构：加新东西不用改老代码。</b>'
        ],
        tip: '能「只加不改」，说明结构好。'
      }
    ]
  },

  walk: {
    lead: '这段程序三十四行：两个游戏函数，加上菜单和分支调用。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\ndef game_a():\n    a = random.randint(1, 9)\n    b = random.randint(1, 9)\n    print(a, "+", b, "=")\n    g = int(input("答案："))\n    if g == a + b:\n        print("对了！")\n        turtle.write("对了")\n    else:\n        print("错了，是", a + b)\n        turtle.write("错了")\ndef game_b():\n    a = random.randint(1, 9)\n    b = random.randint(1, 9)\n    print(a, "-", b, "=")\n    g = int(input("答案："))\n    if g == a - b:\n        print("对了！")\n        turtle.write("对了")\n    else:\n        print("错了，是", a - b)\n        turtle.write("错了")\nprint("1 加法   2 减法")\nk = int(input("选几号？"))\nif k == 1:\n    game_a()\nelif k == 2:\n    game_b()\nelse:\n    print("没有这个选项")\nturtle.done()',
        note: '<b>两个游戏函数 + 菜单 + 三路分支</b>。'
      },
      {
        t: '第 3~7 行：加法游戏的开头',
        code: 'def game_a():\n    a = random.randint(1, 9)\n    b = random.randint(1, 9)\n    print(a, "+", b, "=")\n    g = int(input("答案："))',
        note: '<b>抽两个数出题，再收答案</b>（套 int，因为要算加法比数字）。'
      },
      {
        t: '第 8~14 行：加法游戏的判断',
        code: '    if g == a + b:\n        print("对了！")\n        turtle.write("对了")\n    else:\n        print("错了，是", a + b)\n        turtle.write("错了")',
        note: '<b><code>g == a + b</code></b> —— 判断的是「你答的」和「正确的和」。<b>控制台和画布各报一次。</b>'
      },
      {
        t: '这一段：减法游戏 ／ 菜单和三路分支',
        code: 'def game_b():\n    a = random.randint(1, 9)\n    b = random.randint(1, 9)\n    print(a, "-", b, "=")\n    g = int(input("答案："))\n    if g == a - b:\n        print("对了！")\n        turtle.write("对了")\n    else:\n        print("错了，是", a - b)\n        turtle.write("错了")\nprint("1 加法   2 减法")\nk = int(input("选几号？"))\nif k == 1:\n    game_a()\nelif k == 2:\n    game_b()\nelse:\n    print("没有这个选项")',
        note: '和加法<b>一模一样</b>，只是 <code>+</code> 换成 <code>-</code>、判断换成 <code>a - b</code>。<br><br><b>先打菜单、再收选择、然后三路</b>（两路游戏 + 一个兜底）。<b>每一路只有一句调用。</b>'
      }
    ]
  },

  tf: [
    { q: '菜单让别人选几号游戏。', a: true, why: '选号进游戏。' },
    { q: '选 1 玩加法，选 2 玩减法。', a: true, why: '题目这么定的。' },
    { q: '选编号要和数字比，所以套 <code>int</code>。', a: true, why: '数字比较。' },
    { q: '乱输了要用 <code>else</code> 说一句。', a: true, why: '不能没反应。' },
    { q: '每个游戏各写一个函数。', a: true, why: '主程序才短。' },
    { q: '三个游戏必须写在同一段代码里，不能分函数。', a: false, why: '分函数更好维护。' },
    { q: '乱输就不用管。', a: false, why: '要说一句。' },
    { q: '选编号不用套 <code>int</code>。', a: false, why: '要比数字。' },
    { q: '<code>else</code> 里什么都不用说。', a: false, why: '要说「没有这个选项」。' },
    { q: '函数不能互相调用。', a: false, why: '能互相调用。' }
  ],

  mc: [
    { q: '选 1 玩什么？',
      opts: ['加法', '减法'], a: 0, why: '1 是加法。' },
    { q: '选 2 玩什么？',
      opts: ['加法', '减法'], a: 1, why: '2 是减法。' },
    { q: '选编号要套 <code>int</code> 吗？',
      opts: ['要', '不要'], a: 0, why: '要比数字。' },
    { q: '乱输了怎么办？',
      opts: ['不管', '说一句「没有这个选项」'], a: 1, why: '要有回应。' },
    { q: '每个游戏写在哪？',
      opts: ['各写一个函数', '全写一起'], a: 0, why: '分函数。' },
    { q: '乱输不用管吗？',
      opts: ['对', '错'], a: 1, why: '要管。' },
    { q: '选编号不用套 <code>int</code> 吗？',
      opts: ['对', '错，要比数字'], a: 1, why: '一定要套。' },
    { q: '函数能互相调用吗？',
      opts: ['不能', '能'], a: 1, why: '能。' },
    { q: '菜单一般用什么打出来？',
      opts: ['<code>input</code>', '<code>print</code>'], a: 1, why: 'print 显示菜单。' },
    { q: '用哪个语句分情况？',
      opts: ['<code>if/elif/else</code>', '<code>for</code>'], a: 0, why: '分支用 if。' }
  ],

  fill: [
    { ask: '选 1 玩加法',
      code: 'k = 1\nif k == ____:\n    print("加法")',
      answers: ['1'], hint: '一个数字' },
    { ask: '选 2 玩减法',
      code: 'k = 2\nif k == 1:\n    print("加法")\nelif k == ____:\n    print("减法")',
      answers: ['2'], hint: '一个数字' },
    { ask: '收一个整数',
      code: 'k = ____(input("选几号？"))\nprint(k)',
      answers: ['int'], hint: '变成整数的那个词' },
    { ask: '乱输也说话',
      code: 'k = 9\nif k == 1:\n    print("加法")\nelse:\n    print("____")',
      answers: ['没有这个选项'], hint: '六个汉字' },
    { ask: '屏幕出现 1 加法',
      code: 'print(____, "加法")',
      answers: ['1'], hint: '一个数字' },
    { ask: '函数叫 game_a',
      code: 'import turtle\ndef ____():\n    print("加法游戏")\nturtle.done()',
      answers: ['game_a'], hint: '六个字母带下划线' },
    { ask: '调用 game_a',
      code: 'import turtle\ndef game_a():\n    print("加法")\n____()\nturtle.done()',
      answers: ['game_a'], hint: '只写函数名，括号已经有了' },
    { ask: '函数叫 game_b',
      code: 'import turtle\ndef ____():\n    print("减法游戏")\nturtle.done()',
      answers: ['game_b'], hint: '六个字母带下划线' },
    { ask: '选 1 玩 A，选 2 玩 B',
      code: 'import turtle\ndef game_b():\n    print("B")\nk = 2\nif k == 1:\n    print("A")\nelse:\n    ____()\nturtle.done()',
      answers: ['game_b'], hint: '选 2 玩哪个' },
    { ask: '窗口不闪退',
      code: 'import turtle\nprint("菜单")\nturtle.____()',
      answers: ['done'], hint: '四个字母' }
  ],

  program: {
    title: '小游戏集合：先选加法还是减法',
    note: '点执行会先打出菜单问你选几号（预填 1 = 加法），然后出题、你答、判对错。\n试试选 2 玩减法，或者乱输一个 9 —— 会走 else 说「没有这个选项」。',
    inputs: ['1', '5'],
    code: 'import random\nimport turtle\ndef game_a():\n    a = random.randint(1, 9)\n    b = random.randint(1, 9)\n    print(a, "+", b, "=")\n    g = int(input("答案："))\n    if g == a + b:\n        print("对了！")\n        turtle.write("对了")\n    else:\n        print("错了，是", a + b)\n        turtle.write("错了")\ndef game_b():\n    a = random.randint(1, 9)\n    b = random.randint(1, 9)\n    print(a, "-", b, "=")\n    g = int(input("答案："))\n    if g == a - b:\n        print("对了！")\n        turtle.write("对了")\n    else:\n        print("错了，是", a - b)\n        turtle.write("错了")\nprint("1 加法   2 减法")\nk = int(input("选几号？"))\nif k == 1:\n    game_a()\nelif k == 2:\n    game_b()\nelse:\n    print("没有这个选项")\nturtle.done()'
  }
};
