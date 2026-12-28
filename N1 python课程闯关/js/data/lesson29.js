/* 第 29 课 · 做个小小问卷 —— 小粉熊 */
window.LESSON_29 = {
  id: 'L29',
  no: '第 29 课',
  title: '做个小小问卷',
  desc: '连着问好几个',
  animal: 'pinkbear',

  teach: {
    pages: [
      {
        t: '连问好几句话',
        p: [
          '一次只问一句太冷清了。能不能像问卷一样，连着问好几句？',
          '当然能 —— <b>一行一句 input，想问多少句就问多少句。</b>',
          '每个答案装进自己的盒子，最后一起用。'
        ],
        demo: `<svg viewBox="0 0 320 118">
      <rect x="16" y="10" width="288" height="96" rx="8" fill="#24302a"/>
      <text x="28" y="34" font-size="11.5" font-family="Consolas,monospace" fill="#9ad863">名字： 小明</text>
      <text x="28" y="58" font-size="11.5" font-family="Consolas,monospace" fill="#9ad863">画多长？ 100</text>
      <text x="28" y="82" font-size="11.5" font-family="Consolas,monospace" fill="#9ad863">颜色： red</text>
      <text x="200" y="34" font-size="9.5" fill="#8fd6ff">→ name</text>
      <text x="200" y="58" font-size="9.5" fill="#8fd6ff">→ n</text>
      <text x="200" y="82" font-size="9.5" fill="#8fd6ff">→ c</text>
    </svg>`,
        note: '三个问题，三个答案，各进各的盒子'
      },
      {
        t: '一行一句，别挤在一起',
        p: [
          '正确的写法是每行一个：',
          '<code>name = input("名字：")</code>',
          '<code>n = int(input("画多长？"))</code>',
          '<code>c = input("颜色：")</code>',
          '三行三问，程序会依次停下来等你。<b>挤在一行会很难读</b>，也容易出错。'
        ],
        tip: '一句一行，写代码和显示都更清楚。'
      },
      {
        t: '规则还是那一条',
        p: [
          '<b>要文字 → 不套 int</b>：名字、颜色。',
          '<b>要数字 → 套 int</b>：长度、年龄、题数。',
          '混合着问也没问题，只要每一句自己判断该不该套。'
        ],
        tip: '上面三句里，只有「画多长」套了 int。'
      },
      {
        t: '问完了一起用',
        p: [
          '两种用法，可以同时上：',
          '<b>① 拼成一段话</b>：<code>print("你好，" + name)</code>',
          '<b>② 拿去画图</b>：<code>turtle.fd(n)</code>、<code>turtle.color(c)</code>',
          '这就是「<b>问一串、用一串</b>」—— 后面做游戏全是这个套路。'
        ],
        tip: '问卷的意义就在这：先收集，再统一处理。'
      },
      {
        t: '顺序要安排好',
        p: [
          '提问的顺序决定用户填的顺序 —— <b>先问名字还是先问长度，由你决定。</b>',
          '但要注意：<b>用到某个答案的地方，一定在它被问之后。</b>',
          '所以通常先把所有问题问完，再开始画图 —— 这样最不容易出错。'
        ],
        tip: '排查 bug 时先看顺序：是不是用了还没问到的盒子？'
      },
      {
        t: '这就是游戏的开场白',
        p: [
          '后面所有的游戏，开场几乎都是这样：',
          '<b>问名字 → 问难度 / 问范围 → 说一句「开始吧」</b>',
          '比如第 91 课的猜数字、第 102 课的问答游戏，开场都是几行 input。',
          '你现在学的就是它们的前身。'
        ],
        tip: '会问、会用，程序就开始「像样」了。'
      }
    ]
  },

  walk: {
    lead: '这段程序九行：连问三句，然后把答案既说一遍、又画一遍。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nname = input("名字：")\nn = int(input("画多长？"))\nc = input("颜色：")\nprint("你好，" + name)\nprint("画一条", n, "步的", c, "线")\nturtle.color(c)\nturtle.fd(n)\nturtle.circle(n / 2)\nturtle.done()',
        note: '前三行连问三句，后五行「用一串」。<b>注意只有 n 套了 int。</b>'
      },
      {
        t: '第 2~4 行：三连问',
        code: 'name = input("名字：")\nn = int(input("画多长？"))\nc = input("颜色：")',
        note: '名字和颜色是文字，<b>不套 int</b>；长度要算（n/2），<b>套 int</b>。网页里预填「小明 / 100 / red」。',
        tip: '三句的提示语都写清楚了，用户不会不知道要填什么。'
      },
      {
        t: '第 5、6 行：把答案说一遍',
        code: 'print("你好，" + name)\nprint("画一条", n, "步的", c, "线")',
        note: '第一句用 <b>+ 拼接</b>（两边都是文字）；第二句用<b>逗号</b>隔开（因为中间夹了个数字 n）。<b>两种混着用的写法都出现了。</b>'
      },
      {
        t: '第 7~10 行：拿答案去画图，收尾',
        code: 'turtle.color(c)\nturtle.fd(n)\nturtle.circle(n / 2)',
        note: '颜色用输入的 c，长度用输入的 n，圆的半径是 n/2。<b>三个答案全用上了</b>，最后 done() 收尾。'
      }
    ]
  },

  tf: [
    { q: '一个程序里只能问一次问题。', a: false,
      why: '想问几次问几次。' },
    { q: '问名字（文字）不用套 int，问长度（数字）要套 int。', a: true,
      why: '看答案是什么类型。' },
    { q: '问卷里的问题都要套 int。', a: false,
      why: '文字答案不套。' },
    { q: '可以先问完几个问题，再一起用。', a: true,
      why: '答案先装在盒子里，后面再用。' },
    { q: '输入的名字不能用 <code>+</code> 拼到别的话里。', a: false,
      why: '文字拼文字没问题。' },
    { q: '<code>print("我叫", name, "今年", age, "岁")</code> 能把答案拼成一句话。', a: true,
      why: '逗号隔开，一样一样显示。' },
    { q: '问卷类的程序，问了必须马上用，不能留到后面。', a: false,
      why: '可以先问完，后面再用。' },
    { q: '输入的数字要先套 int 才能参与运算。', a: true,
      why: '不套就是文字。' },
    { q: '问两次名字装进同一个盒子，后一次会覆盖前一次。', a: true,
      why: '一个盒子只装一样东西。' },
    { q: '问了几个问题，就可以用几个盒子。', a: true,
      why: '一个答案一个盒子，起不同名字。' }
  ],

  mc: [
    { q: '问名字（文字）要不要套 int？',
      opts: ['不要', '要'], a: 0,
      why: '文字不套 int。' },
    { q: '问长度（数字）要不要套 int？',
      opts: ['不要', '要'], a: 1,
      why: '数字要套。' },
    { q: '能不能在一个程序里连问三个问题？',
      opts: ['不能', '能'], a: 1,
      why: '一行一句，想问几行问几行。' },
    { q: '<code>print("我叫", name, "今年", age, "岁")</code> 用的是什么方式拼接？',
      opts: ['逗号隔开', '加号连接'], a: 0,
      why: '逗号隔开，各自显示。' },
    { q: '问完的问题可以留到后面用吗？',
      opts: ['可以', '不行'], a: 0,
      why: '答案就装在盒子里等你去用。' },
    { q: '忘了给数字答案套 int 会怎样？',
      opts: ['没问题', '报错'], a: 1,
      why: '文字不能参与运算。' },
    { q: '问两次名字装进同一个盒子，会怎样？',
      opts: ['后面覆盖前面', '两个都留着'], a: 0,
      why: '一个盒子只装一样。' },
    { q: '文字答案能直接用 <code>+</code> 拼吗？',
      opts: ['不能', '能'], a: 1,
      why: '文字拼文字可以。' },
    { q: '问卷程序是先问完再用，还是边问边用？',
      opts: ['都可以', '只能边问边用'], a: 0,
      why: '两种写法都行。' },
    { q: '输入 100，<code>n / 2</code> 是多少？',
      opts: ['100', '50.0'], a: 1,
      why: '除法的结果带小数。' }
  ],

  fill: [
    { ask: '屏幕出现 我叫 小明 今年 几 岁',
      code: 'name = input("你叫什么？")\nage = input("你几岁？")\nprint("我叫", name, "今年", ____, "岁")',
      answers: ['age'], hint: '年龄装在哪个盒子' },
    { ask: '屏幕出现 你好，小明',
      code: 'name = input("名字：")\nprint("你好，" + ____)',
      answers: ['name'], hint: '接上哪个盒子' },
    { ask: '屏幕出现 喜欢 红色 和 小猫',
      code: 'a = input("喜欢什么颜色？")\nb = input("喜欢什么动物？")\nprint("喜欢", a, "和", ____)',
      answers: ['b'], hint: '第二个答案在哪个盒子' },
    { ask: '输入两个词，拼在一起',
      code: 'a = input("第一个：")\nb = input("第二个：")\nprint(a + ____)',
      answers: ['b'], hint: '接上第二个盒子' },
    { ask: '输入一个名字，说两遍',
      code: 'name = input("名字：")\nprint(name)\nprint(____)',
      answers: ['name'], hint: '再说一遍同一个盒子' },
    { ask: '输入三个词，一起说出来',
      code: 'a = input("第一个：")\nb = input("第二个：")\nc = input("第三个：")\nprint(a, b, ____)',
      answers: ['c'], hint: '第三个答案在哪个盒子' },
    { ask: '屏幕出现 我叫 名字 / 喜欢 颜色 和 食物',
      code: 'name = input("名字：")\ncolor = input("颜色：")\nfood = input("喜欢的食物：")\nprint("我叫", name)\nprint("喜欢", color, "和", ____)',
      answers: ['food'], hint: '食物装在哪个盒子' },
    { ask: '输入两句，分别说出来',
      code: 'a = input("第一句：")\nb = input("第二句：")\nprint(a)\nprint(____)',
      answers: ['b'], hint: '第二句在哪个盒子' },
    { ask: '屏幕出现 大家好，我是… 和 我喜欢…',
      code: 'a = input("名字：")\nb = input("爱好：")\nprint("大家好，我是" + a)\nprint("我喜欢" + ____)',
      answers: ['b'], hint: '爱好在哪个盒子' },
    { ask: '输入三个词，一次拼起来',
      code: 'a = input("第一个词：")\nb = input("第二个词：")\nc = input("第三个词：")\nprint(a + b + ____)',
      answers: ['c'], hint: '第三个盒子' }
  ],

  program: {
    title: '问卷三连问：名字、长度、颜色',
    note: '看重点：点执行会连着问你三次（已预填 小明 / 100 / red）。问完之后，答案既拼成了一句话，也拿去画了线段和圆 —— 这就是“问一串、用一串”。',
    inputs: ['小明', '100', 'red'],
    code: 'import turtle\nname = input("名字：")\nn = int(input("画多长？"))\nc = input("颜色：")\nprint("你好，" + name)\nprint("画一条", n, "步的", c, "线")\nturtle.color(c)\nturtle.fd(n)\nturtle.circle(n / 2)\nturtle.done()'
  }
};
