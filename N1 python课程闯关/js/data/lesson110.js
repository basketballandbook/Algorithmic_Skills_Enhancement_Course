/* 游戏篇 第 50 课 · 我的名片 —— 全局第 110 课 */
window.LESSON_110 = {
  id: 'L110',
  g: 110,
  no: '游戏篇 第 50 课',
  title: '我的名片',
  desc: '多个 input + 排版输出',
  animal: 'iceduck',

  teach: {
    pages: [
      {
        t: '做一张自己的名片',
        p: [
          '前面都是「程序问你、你回答」。',
          '这一课做点实用的事：<b>问几个问题，然后打出一张排版好的名片。</b>',
          '用到的全是老东西：<code>input</code> 收信息、<code>print</code> 排版 —— <b>只有「排版」是新的思路。</b>'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="60" y="12" width="200" height="88" rx="10" fill="#fffdf5" stroke="#e8d9a8" stroke-width="2.5"/>
      <text x="76" y="34" font-size="10" font-weight="900" fill="#b37f00">=== 我的名片 ===</text>
      <text x="76" y="54" font-size="10" fill="#5b4a1a">姓名： 小明</text>
      <text x="76" y="72" font-size="10" fill="#5b4a1a">年龄： 10 岁</text>
      <text x="76" y="90" font-size="10" fill="#5b4a1a">城市： 北京</text>
    </svg>`,
        note: '问几句，排成一张名片'
      },
      {
        t: '第一步：一个答案一个盒子',
        p: [
          '<b><code>name = input("你叫什么名字：")</code></b>',
          '<b><code>age = input("你几岁：")</code></b>',
          '<b><code>city = input("你住在哪个城市：")</code></b>',
          '<b><code>school = input("你在哪个学校：")</code></b>',
          '<b>一个答案装一个盒子，盒子名要看得懂。</b>'
        ],
        tip: '信息多的时候，命名清楚比什么都重要。'
      },
      {
        t: '重点：年龄不用套 int',
        p: [
          '注意 <code>age = input("你几岁：")</code> —— <b>没有套 int！</b>',
          '因为<b>年龄只是打出来看，不用算数</b>。',
          '如果后面要算「你比我大几岁」，那就得套。',
          '<b>标准很简单：后面要拿它算数吗？要 → 套；不要 → 不套。</b>',
          '这是第 102、107、108、109 课反复出现的那条判断。'
        ],
        tip: '只是显示的话，一切都可以当文字处理。'
      },
      {
        t: 'print() 空括号打一个空行',
        p: [
          '<b><code>print()</code></b> —— 括号里什么都没有。',
          '它的作用就是<b>打一个空行</b>，让输出好看一点。',
          '在名片前面空一行，卡片就不会贴着上一句话。',
          '<b>排版小技巧：空行是最便宜的「呼吸空间」。</b>'
        ],
        tip: 'print() 什么也不打印，只换一行。'
      },
      {
        t: '用 ==== 做边框',
        p: [
          '<code>print("=== 我的名片 ===")</code>　顶部',
          '<code>print("===================")</code>　底部',
          '用一排等号当上下边框，<b>中间的几行就像卡片里的内容</b>。',
          '这种「用字符画框架」的做法，在终端程序里非常常见。',
          '<b>想法很简单：没有图形界面，就用字符摆出结构。</b>'
        ],
        tip: '注意两行等号要一样长，不然边框会歪。'
      },
      {
        t: '标签 + 内容：用逗号',
        p: [
          '<code>print("姓名：", name)</code> → 显示「姓名： 小明」',
          '<code>print("年龄：", age, "岁")</code> → 显示「年龄： 10 岁」',
          '<b>逗号会自动加空格</b>，所以不用手动敲空格。',
          '<b>「标签」+ 内容 +（单位），这是排版输出的固定写法。</b>',
          '如果用加号拼，就得自己补空格，麻烦还容易漏。'
        ],
        tip: '多个东西一起 print，用逗号分隔最省心。'
      }
    ]
  },

  walk: {
    lead: '这段程序十二行：问四个问题，然后打一张排版好的名片。',
    steps: [
      {
        t: '先看整段程序',
        code: 'name = input("你叫什么名字：")\nage = input("你几岁：")\ncity = input("你住在哪个城市：")\nschool = input("你在哪个学校：")\nprint()\nprint("=== 我的名片 ===")\nprint("姓名：", name)\nprint("年龄：", age, "岁")\nprint("城市：", city)\nprint("学校：", school)\nprint("===================")',
        note: '<b>前四行收信息，后七行排版打印</b>。'
      },
      {
        t: '第 1~4 行：四个问题，四个盒子',
        code: 'name = input("你叫什么名字：")\nage = input("你几岁：")\ncity = input("你住在哪个城市：")\nschool = input("你在哪个学校：")',
        note: '<b>一个答案一个盒子</b>，名字都看得懂。<b>全部没套 int</b> —— 因为只用来显示。'
      },
      {
        t: '第 5、6 行：空一行，打标题',
        code: 'print()\nprint("=== 我的名片 ===")',
        note: '<code>print()</code> 打空行，让名片不贴着上面的输入。<b>标题用等号包起来，像个卡片头。</b>'
      },
      {
        t: '这一段：四行内容 ／ 底部边框',
        code: 'print("姓名：", name)\nprint("年龄：", age, "岁")\nprint("城市：", city)\nprint("学校：", school)\nprint("===================")',
        note: '<b>逗号分隔标签和内容</b>，自动带空格。「年龄」那行还加了「岁」当单位。<br><br>和标题那行的等号<b>长度差不多</b>，看起来就是个完整的框。'
      }
    ]
  },

  tf: [
    { q: '名片要先问几个问题，再一起打出来。', a: true,
      why: '先收再排。' },
    { q: '收名字用 <code>input</code>，不套 <code>int</code>。', a: true,
      why: '名字是文字。' },
    { q: '收年龄必须套 <code>int</code>，不然显示不了。', a: false,
      why: '只是显示的话不用套。' },
    { q: '<code>print()</code> 空括号是打一个空行。', a: true,
      why: '用来空一行。' },
    { q: '名片只能问一个问题。', a: false,
      why: '想几样问几样。' },
    { q: '排版可以用 <code>===</code> 这样的分隔线。', a: true,
      why: '看起来整齐。' },
    { q: '姓名和年龄可以装在同一个盒子里。', a: false,
      why: '一样一个盒子，才分得清。' },
    { q: '<code>print("年龄：", age, "岁")</code> 会打出「年龄： 10 岁」。', a: true,
      why: '逗号隔开，一样一样显示。' },
    { q: '名片必须用 turtle 画出来。', a: false,
      why: '用 print 打到控制台就够了。' },
    { q: '收学校信息也要一个 <code>input</code>。', a: true,
      why: '一个答案一个 input。' }
  ],

  mc: [
    { q: '名片先做什么？',
      opts: ['先问几个问题', '先画一个框'], a: 0,
      why: '先收集信息。' },
    { q: '收名字用哪个？',
      opts: ['<code>input</code>', '<code>int(input())</code>'], a: 0,
      why: '名字是文字。' },
    { q: '<code>print()</code> 空括号做什么？',
      opts: ['打一个空行', '报错'], a: 0,
      why: '空一行。' },
    { q: '分隔线怎么写最简单？',
      opts: ['画一条线', '<code>print("===")</code>'], a: 1,
      why: '打一串等号就行。' },
    { q: '名片只能问一个问题吗？',
      opts: ['是', '不是'], a: 1,
      why: '可以问好几个。' },
    { q: '姓名和年龄要几个盒子？',
      opts: ['一个', '两个'], a: 1,
      why: '一人一个。' },
    { q: '<code>print("年龄：", age, "岁")</code> 会打出什么？',
      opts: ['年龄： 10 岁', '报错'], a: 0,
      why: '逗号隔开依次显示。' },
    { q: '名片必须用 turtle 画吗？',
      opts: ['是', '不是'], a: 1,
      why: 'print 就够了。' },
    { q: '收学校要 <code>input</code> 吗？',
      opts: ['不要', '要'], a: 1,
      why: '要。' },
    { q: '收年龄必须套 <code>int</code> 吗？',
      opts: ['必须', '不必，只是显示'], a: 1,
      why: '不算数就不用。' }
  ],

  fill: [
    { ask: '用 input 收名字',
      code: 'name = ____("你叫什么名字：")\nprint(name)',
      answers: ['input'], hint: '五个字母' },
    { ask: '收年龄，不套 int',
      code: 'name = input("你叫什么名字：")\nage = ____("你几岁：")\nprint(age)',
      answers: ['input'], hint: '五个字母' },
    { ask: '收城市',
      code: 'city = input("____")\nprint(city)',
      answers: ['你住在哪个城市：'], hint: '只要引号里的字' },
    { ask: '屏幕出现 姓名： 小明',
      code: 'name = "小明"\nprint("姓名：", ____)',
      answers: ['name'], hint: '名字在哪个盒子' },
    { ask: '屏幕出现 年龄： 10 岁',
      code: 'age = "10"\nprint("年龄：", age, "____")',
      answers: ['岁'], hint: '一个汉字' },
    { ask: '打一条分隔线',
      code: 'print("____")',
      answers: ['==================='], hint: '一串等号（19 个）' },
    { ask: '输入和名片之间空一行',
      code: 'name = input("你叫什么名字：")\n____()\nprint("=== 我的名片 ===")',
      answers: ['print'], hint: '五个字母，空括号' },
    { ask: '三样都打出来',
      code: 'name = "小明"\nage = "10"\ncity = "北京"\nprint("姓名：", name)\nprint("年龄：", age)\nprint("城市：", ____)',
      answers: ['city'], hint: '城市在哪个盒子' },
    { ask: '屏幕出现 === 我的名片 ===',
      code: 'print("____")',
      answers: ['=== 我的名片 ==='], hint: '连等号和空格一起写' },
    { ask: '收学校信息（盒子名也要你填）',
      code: 'name = "小明"\ncity = "北京"\n____ = input("你在哪个学校：")\nprint(name, city, school)',
      answers: ['school'], hint: '后面 print 用到的那个名字' }
  ],

  program: {
    title: '问四句，打一张名片出来',
    note: '点执行会连问你四个问题（预填 小明 / 10 / 北京 / 实验小学），然后打出一张排版好的名片。\n注意 age 没有套 int —— 因为只是打出来看，不用算数。',
    inputs: ['小明', '10', '北京', '实验小学'],
    code: 'name = input("你叫什么名字：")\nage = input("你几岁：")\ncity = input("你住在哪个城市：")\nschool = input("你在哪个学校：")\nprint()\nprint("=== 我的名片 ===")\nprint("姓名：", name)\nprint("年龄：", age, "岁")\nprint("城市：", city)\nprint("学校：", school)\nprint("===================")\n'
  }
};
