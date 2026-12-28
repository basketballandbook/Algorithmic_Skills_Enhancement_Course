/* 游戏篇 第 42 课 · 猜水果 —— 全局第 102 课 */
window.LESSON_102 = {
  id: 'L102',
  g: 102,
  no: '游戏篇 第 42 课',
  title: '猜水果',
  desc: '文字比较 / 不套 int',
  animal: 'steelwolf',

  teach: {
    pages: [
      {
        t: '猜过的都是数字，这次猜水果',
        p: [
          '猜数字用 <code>int(input())</code>，因为答案要拿来比大小。',
          '猜水果就不同了 —— <b>答案是文字</b>，没法比大小。',
          '所以有几处要改，改错就报错。'
        ],
        demo: `<svg viewBox="0 0 320 106">
      <circle cx="70" cy="46" r="22" fill="#e5322d"/>
      <text x="52" y="98" font-size="10.5" font-weight="700" fill="#78907c">苹果</text>
      <circle cx="150" cy="46" r="22" fill="#f0c419"/>
      <text x="132" y="98" font-size="10.5" font-weight="700" fill="#78907c">香蕉</text>
      <circle cx="230" cy="46" r="22" fill="#7b4fa0"/>
      <text x="212" y="98" font-size="10.5" font-weight="700" fill="#78907c">葡萄</text>
      <text x="284" y="52" font-size="11" font-weight="800" fill="#3f8a2f">…</text>
    </svg>`,
        note: '答案是一段文字，不是一个数'
      },
      {
        t: '第一步：抽编号，翻成名字',
        p: [
          '<code>c = random.randint(1, 4)</code> 抽一个 1~4 的编号。',
          '然后用 if / elif / else <b>把编号翻成水果名</b>：',
          '<code>if c == 1: name = "苹果"</code> …',
          '<b>注意 "苹果" 加了引号</b> —— 它是文字，要装进 name 这个盒子里。'
        ],
        tip: '随机只能抽数字，名字得自己对应（第 52、90 课的老套路）。'
      },
      {
        t: '第二步：收答案，但不套 int',
        p: [
          '<b><code>g = input("猜一个水果：")</code></b>',
          '<b>这里故意不套 int</b> —— 因为答案是文字，套了反而报错。',
          '第 24 课学「要数字就套 int」，这里就是反面：<b>要文字就别套。</b>',
          '<b>判断标准：后面要拿它算数吗？不算 → 不套。</b>'
        ],
        tip: '这是「什么时候不套 int」最典型的例子。'
      },
      {
        t: '第三步：文字比较，要完全一样',
        p: [
          '<b><code>if g == name:</code></b>',
          '文字比较用 <code>==</code>，<b>但必须一个字不差</b>：',
          '<b>"苹果"</b> ✅　<b>"苹"</b> ❌　<b>"苹果 "</b>（多个空格）❌',
          '而且<b>文字不能用 <code>&gt;</code> 或 <code>&lt;</code> 比大小</b> —— 谁说苹果比香蕉大？'
        ],
        tip: '文字只有「一样」和「不一样」，没有大小。'
      },
      {
        t: '第四个坑：单引号和双引号',
        p: [
          'Python 里 <code>"苹果"</code> 和 <code>&#39;苹果&#39;</code> <b>是一样的</b>。',
          '但<b>你输入的答案里不会带引号</b> —— 所以 <code>input()</code> 收到的是 <code>苹果</code>（没有引号），',
          '而 <code>name</code> 里存的是 <code>"苹果"</code>（代码里有引号，但值就是苹果两个字）。',
          '<b>值一样，所以能比较 —— 引号只是「写法」，不是内容。</b>'
        ],
        tip: '引号是给电脑看的标记，不会进到值里面。'
      },
      {
        t: '猜错要告诉答案',
        p: [
          '这一课只有一次机会，所以猜错要告诉你答案：',
          '<code>print("不对，是", name)</code>',
          '<b>注意这里用逗号，不是加号</b> —— 因为 name 是文字、前面也是文字，其实加号也行，',
          '但逗号会自动加空格，显示更清楚：<b>「不对，是 苹果」</b>。',
          '<b>「显示用逗号，拼接用加号」—— 第 22 课讲过。</b>'
        ],
        tip: '文字和文字其实也能用 +，但逗号更省事、还能自动空格。'
      }
    ]
  },

  walk: {
    lead: '这段程序十五行：抽一个水果，给出提示，你猜一次。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nc = random.randint(1, 4)\nif c == 1:\n    name = "苹果"\nelif c == 2:\n    name = "香蕉"\nelif c == 3:\n    name = "葡萄"\nelse:\n    name = "西瓜"\nprint("提示：两个字")\ng = input("猜一个水果：")\nif g == name:\n    print("猜对啦！")\nelse:\n    print("不对，是", name)',
        note: '<b>抽编号 → 翻成名字 → 给提示 → 你猜 → 判断</b>。'
      },
      {
        t: '第 2~10 行：抽编号，翻成水果名',
        code: 'c = random.randint(1, 4)\nif c == 1:\n    name = "苹果"',
        note: '<b>四路对应四种水果</b>，注意名字都加了引号。<code>else</code> 兜住西瓜。'
      },
      {
        t: '第 11、12 行：给提示，收答案',
        code: 'print("提示：两个字")\ng = input("猜一个水果：")',
        note: '先给一点提示（不然没法猜），再用 <b><code>input()</code> 收答案 —— 注意没套 int</b>。'
      },
      {
        t: '第 13~16 行：文字比较',
        code: 'if g == name:\n    print("猜对啦！")\nelse:\n    print("不对，是", name)',
        note: '<b><code>g == name</code> 是文字比文字</b>，要完全一样才算对。猜错就把 name 报出来。'
      }
    ]
  },

  tf: [
    { q: '猜水果先抽一个编号，再对应名字。', a: true,
      why: '抽编号 → 变成名字。' },
    { q: '收文字用 <code>input</code>，不要套 <code>int</code>。', a: true,
      why: '答案是文字。' },
    { q: '比较水果名用 <code>==</code>，要完全一样。', a: true,
      why: '差一个字都不算。' },
    { q: '猜错时不用告诉答案。', a: false,
      why: '要告诉，玩的人才有反馈。' },
    { q: '<code>randint(1, 4)</code> 能出 4 种水果。', a: true,
      why: '四个编号。' },
    { q: '文字能直接和数字比大小。', a: false,
      why: '类型不同，比不了。' },
    { q: '水果名可以随便写。', a: false,
      why: '要和编号对应好。' },
    { q: '<code>input</code> 收到的是文字，可以直接和水果名比。', a: true,
      why: '都是文字，能比。' },
    { q: '猜水果的答案只能有一个字。', a: false,
      why: '两个字也行（苹果、香蕉）。' },
    { q: '猜错时把正确答案 print 出来更友好。', a: true,
      why: '有反馈才好继续。' }
  ],

  mc: [
    { q: '猜水果先抽什么？',
      opts: ['编号', '名字'], a: 0,
      why: '抽编号再对应。' },
    { q: '收文字用哪个？',
      opts: ['<code>int(input())</code>', '<code>input()</code>'], a: 1,
      why: '文字不套 int。' },
    { q: '比较水果名用哪个符号？',
      opts: ['<code>==</code>', '<code>=</code>'], a: 0,
      why: '两个等号是比较。' },
    { q: '猜错时告诉答案吗？',
      opts: ['要', '不要'], a: 0,
      why: '要告诉。' },
    { q: '<code>randint(1, 4)</code> 有几种水果？',
      opts: ['3 种', '4 种'], a: 1,
      why: '四个编号。' },
    { q: '<code>input</code> 收到的能直接和水果名比吗？',
      opts: ['能', '不能'], a: 0,
      why: '都是文字。' },
    { q: '水果名可以随便写吗？',
      opts: ['可以', '不可以，要和编号对应'], a: 1,
      why: '接错就说不出来。' },
    { q: '猜水果的答案只能有一个字吗？',
      opts: ['是', '不是'], a: 1,
      why: '苹果就是两个。' },
    { q: '文字比较用哪个符号？',
      opts: ['<code>&gt;</code>', '<code>==</code>'], a: 1,
      why: '文字用 ==。' },
    { q: '猜水果要不要 <code>import random</code>？',
      opts: ['要', '不要'], a: 0,
      why: '要抽编号。' }
  ],

  fill: [
    { ask: '抽 1 到 4',
      code: 'import random\nc = random.randint(1, ____)\nprint(c)',
      answers: ['4'], hint: '几种水果' },
    { ask: '1 号是苹果',
      code: 'import random\nc = random.randint(1, 4)\nif c == ____:\n    name = "苹果"',
      answers: ['1'], hint: '苹果是几号' },
    { ask: '2 号是香蕉',
      code: 'import random\nc = random.randint(1, 4)\nif c == 1:\n    name = "苹果"\nelif c == ____:\n    name = "香蕉"',
      answers: ['2'], hint: '香蕉是几号' },
    { ask: '收一个词，不要套 int',
      code: 'import random\nc = random.randint(1, 4)\nname = "苹果"\ng = ____("猜一个水果：")\nprint(g)',
      answers: ['input'], hint: '五个字母' },
    { ask: '完全一样才算对',
      code: 'import random\nname = "苹果"\ng = input("猜一个水果：")\nif g ____ name:\n    print("猜对啦！")',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '不是就告诉你答案',
      code: 'import random\nname = "苹果"\ng = input("猜一个水果：")\nif g == name:\n    print("猜对啦！")\n____:\n    print("不对，是", name)',
      answers: ['else'], hint: '剩下的情况' },
    { ask: '屏幕出现 猜对啦！',
      code: 'import random\nname = "苹果"\ng = input("猜一个水果：")\nif g == name:\n    print("____")',
      answers: ['猜对啦！'], hint: '四个汉字加感叹号' },
    { ask: '屏幕出现 不对，是 苹果',
      code: 'import random\nname = "苹果"\ng = input("猜一个水果：")\nif g == name:\n    print("猜对啦！")\nelse:\n    print("不对，是", ____)',
      answers: ['name'], hint: '水果名装在哪个盒子' },
    { ask: '抽一个随机整数',
      code: 'import random\nc = random.____(1, 4)\nprint(c)',
      answers: ['randint'], hint: '七个字母' },
    { ask: '屏幕出现 提示：两个字',
      code: 'import random\nname = "苹果"\nprint("____")\ng = input("猜一个水果：")',
      answers: ['提示：两个字'], hint: '只要引号里的字' }
  ],

  program: {
    title: '电脑想了一个水果，你来猜',
    note: '点执行会先给你提示（题目里固定是「两个字」），然后问你猜什么水果。答对了说「猜对啦」，答错就告诉你是哪种。\n注意这里收答案用的是 input，没有套 int —— 因为水果名是文字。',
    inputs: ['苹果'],
    code: 'import random\nc = random.randint(1, 4)\nif c == 1:\n    name = "苹果"\nelif c == 2:\n    name = "香蕉"\nelif c == 3:\n    name = "葡萄"\nelse:\n    name = "西瓜"\nprint("提示：两个字")\ng = input("猜一个水果：")\nif g == name:\n    print("猜对啦！")\nelse:\n    print("不对，是", name)\n'
  }
};
