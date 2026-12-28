/* 游戏篇 第 1 课 · 让按键说话 —— 全局第 61 课 */
window.LESSON_61 = {
  id: 'L61',
  g: 61,
  no: '游戏篇 第 1 课',
  title: '让按键说话',
  desc: 'onkey / listen',
  animal: 'turtle',

  teach: {
    pages: [
      {
        t: '六十课，你只能看',
        p: [
          '画图篇六十课，程序一跑就自己画完了 —— <b>你只能看着，插不上手。</b>',
          '从今天开始不一样：<b>你按一下，它才动一下。</b>',
          '这就是「游戏」和「画图」的区别：<b>游戏要听人的。</b>'
        ],
        demo: `<svg viewBox="0 0 320 118">
      <rect x="26" y="18" width="90" height="40" rx="8" fill="#24302a"/>
      <text x="36" y="43" font-size="10.5" font-family="Consolas,monospace" fill="#8fd6ff">def go():</text>
      <text x="126" y="43" font-size="14" font-weight="900" fill="#c03a34">→</text>
      <rect x="152" y="18" width="140" height="40" rx="8" fill="#eef6e9" stroke="#a9d68f" stroke-width="2.5"/>
      <text x="162" y="43" font-size="10" font-family="Consolas,monospace" fill="#3f8a2f">onkey(go, "Right")</text>
      <text x="26" y="82" font-size="10.5" font-weight="800" fill="#b37f00">再写 listen() 才开始听键盘</text>
      <text x="26" y="104" font-size="10.5" font-weight="700" fill="#78907c">三样缺一不可：函数 + onkey + listen</text>
    </svg>`,
        note: '函数当口令，onkey 绑定，listen 开始听'
      },
      {
        t: '第一步：造一个「口令」函数',
        p: [
          '<code>def go():</code> 里面写要做的动作，比如 <code>turtle.fd(20)</code>。',
          '这个函数<b>就是一个口令</b> —— 按一下执行一次的「一段动作」。',
          '<b>注意它和以前的函数一样，光定义不会执行。</b>',
          '名字随便起：go、move、step 都行。'
        ],
        tip: '口令函数通常很短 —— 就一件事。'
      },
      {
        t: '第二步：绑到键上 onkey',
        p: [
          '<code>turtle.onkey(go, "Right")</code>',
          '读作「<b>当有人按下右键，就去执行 go</b>」。',
          '两个参数：<b>第一是函数名，第二是键名（要加引号）</b>。',
          '常用键名：<code>"Right"</code> 右、<code>"Left"</code> 左、<code>"Up"</code> 上、<code>"Down"</code> 下、<code>"space"</code> 空格。'
        ],
        tip: '键名是字符串，必须加引号；方向键首字母大写。'
      },
      {
        t: '最要紧：onkey 里函数名不加括号',
        p: [
          '<code>onkey(go, "Right")</code> ✅ <b>这是「把 go 这个口令登记上去」</b>。',
          '<code>onkey(go(), "Right")</code> ❌ 加了括号就<b>立刻执行</b>了，登记上去的是「执行结果」（空的），不是口令本身。',
          '<b>这是最关键的一处：这里是「告诉它做什么」，不是「现在就做」。</b>',
          '（和 <code>box()</code> 调用时相反 —— 那里要括号，这里不要。）'
        ],
        tip: 'onkey 里不加括号，调用时加括号 —— 记反了就出不来。'
      },
      {
        t: '第三步：listen 开始听',
        p: [
          '<code>turtle.listen()</code> 的意思是「<b>开始听键盘</b>」。',
          '<b>没有这一句，按什么都没反应。</b>这是最常见的「为什么我的按键没反应」的原因。',
          '它一般写在所有 onkey 的<b>后面</b> —— 先把键都登记好，再开始听。'
        ],
        tip: '记住顺序：先 onkey 登记，最后 listen 开听。'
      },
      {
        t: '游戏和画图的最大区别',
        p: [
          '<b>画图程序</b>：从上往下跑完就结束，画完就完了。',
          '<b>游戏程序</b>：跑完之后<b>还在等</b> —— 等你按键、等你点击。',
          '所以 <code>done()</code> 之后程序并没有「死掉」，而是<b>进入等待状态</b>。',
          '后面每一课都是这个模式：<b>准备好工具 → 绑好按键 → 等玩家动手。</b>'
        ],
        tip: '游戏 = 程序在等，玩家在动。'
      }
    ]
  },

  walk: {
    lead: '这段程序六行：造一个口令，绑到右键，开始听键盘。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef go():\n    turtle.fd(20)\nturtle.onkey(go, "Right")\nturtle.listen()\nturtle.done()',
        note: '只有六行，但<b>「造口令 → 绑定 → 开听」</b>三件事齐全，少一件都不行。'
      },
      {
        t: '第 2、3 行：造口令',
        code: 'def go():\n    turtle.fd(20)',
        note: '这个函数只做一件事：往前走 20 步。<b>它自己不会执行</b>，等着被按键触发。'
      },
      {
        t: '第 4 行：绑到右键',
        code: 'turtle.onkey(go, "Right")',
        note: '<code>go</code> <b>不加括号</b> —— 这里是「登记口令」，不是「现在执行」。<code>"Right"</code> 加引号，是右键的键名。',
        tip: '写成 go() 就会在这里立刻走一步，然后什么都没登记上。'
      },
      {
        t: '第 5、6 行：开始听，然后停住',
        code: 'turtle.listen()\nturtle.done()',
        note: '<code>listen()</code> 开始接收键盘。<code>done()</code> 让窗口停住 <b>并进入等待状态</b> —— 之后每按一次右键，go 就执行一次。',
        tip: '网页里会出现一个「→」按钮，点它就等于按右键。'
      }
    ]
  },

  tf: [
    { q: '<code>onkey(go, "Right")</code> 的意思是“按下右键时执行 go”。', a: true,
      why: 'onkey 读作“按键时”。' },
    { q: '<code>listen()</code> 是“开始听键盘”，没有它按什么都没反应。', a: true,
      why: '这一句不能漏。' },
    { q: '按键的名字不用加引号。', a: false,
      why: '按键名是文字，要加引号。' },
    { q: '上和下的名字分别是 <code>"Up"</code>、<code>"Down"</code>。', a: true,
      why: '四个方向是 Up / Down / Left / Right。' },
    { q: '<code>done()</code> 可以不写。', a: false,
      why: '不写窗口会一闪就关。' },
    { q: '有了 <code>onkey</code> 就不用写 <code>listen()</code>。', a: false,
      why: '两个都要，一个绑键一个开听。' },
    { q: '一个键可以绑定一个函数。', a: true,
      why: '绑上之后按它就跑那个函数。' },
    { q: '<code>onkey</code> 里的 go 要加括号写成 <code>go()</code>。', a: false,
      why: '写函数名就行，加了括号就变成“立刻执行”了。' },
    { q: '程序跑起来会停在那儿等你按键。', a: true,
      why: '它一直在听着。' },
    { q: '同一个函数可以绑到两个键上。', a: true,
      why: '绑两次就行。' }
  ],

  mc: [
    { q: '“按下某个键时执行函数”用哪个指令？',
      opts: ['<code>onkey</code>', '<code>listen</code>'], a: 0,
      why: 'onkey 负责绑键。' },
    { q: '少了哪一句，按什么都没反应？',
      opts: ['<code>done</code>', '<code>listen</code>'], a: 1,
      why: 'listen 才开始听。' },
    { q: '按键名字要加引号吗？',
      opts: ['要', '不要'], a: 0,
      why: '它是文字。' },
    { q: '空格键的名字是什么？',
      opts: ['<code>"空格"</code>', '<code>space</code>'], a: 1,
      why: '写 space。' },
    { q: '<code>onkey</code> 第一个参数写什么？',
      opts: ['函数名加括号', '函数名（不加括号）'], a: 1,
      why: '不加括号。' },
    { q: '上键的名字是什么？',
      opts: ['<code>Up</code>', '<code>Top</code>'], a: 0,
      why: 'Up。' },
    { q: '右键的名字是什么？',
      opts: ['<code>R</code>', '<code>Right</code>'], a: 1,
      why: 'Right。' },
    { q: '同一个函数能绑到两个键上吗？',
      opts: ['不能', '能'], a: 1,
      why: '绑两次就行。' },
    { q: '<code>done()</code> 的作用是什么？',
      opts: ['让窗口停住不关', '开始听键盘'], a: 0,
      why: '不然一闪就关。' },
    { q: '<code>onkey</code> 和 <code>listen</code> 的先后顺序？',
      opts: ['必须在后面', '前后都行，一般写在前面'], a: 1,
      why: '一般先绑键再 listen。' }
  ],

  fill: [
    { ask: '定义一个叫 go 的口令',
      code: 'import turtle\n____ go():\n    turtle.fd(20)\nturtle.onkey(go, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['def'], hint: '三个字母' },
    { ask: '按一下走 20 步',
      code: 'import turtle\ndef go():\n    turtle.fd(____)\nturtle.onkey(go, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '把 go 绑到按键上',
      code: 'import turtle\ndef go():\n    turtle.fd(20)\nturtle.____(go, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['onkey'], hint: '五个字母，按键时' },
    { ask: '按右键',
      code: 'import turtle\ndef go():\n    turtle.fd(20)\nturtle.onkey(go, "____")\nturtle.listen()\nturtle.done()',
      answers: ['Right'], hint: '右键的英文' },
    { ask: '按键时执行 go',
      code: 'import turtle\ndef go():\n    turtle.fd(20)\nturtle.onkey(____, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['go'], hint: '函数叫什么' },
    { ask: '按右键走 30 步',
      code: 'import turtle\ndef go():\n    turtle.seth(0)\n    turtle.fd(____)\nturtle.onkey(go, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '确保朝右再走',
      code: 'import turtle\ndef go():\n    turtle.seth(____)\n    turtle.fd(50)\nturtle.onkey(go, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['0'], hint: '朝右是几度' },
    { ask: '按空格走',
      code: 'import turtle\ndef go():\n    turtle.fd(40)\nturtle.onkey(go, "____")\nturtle.listen()\nturtle.done()',
      answers: ['space'], hint: '空格的英文' },
    { ask: '按上键走 40 步',
      code: 'import turtle\ndef go():\n    turtle.fd(____)\nturtle.onkey(go, "Up")\nturtle.listen()\nturtle.done()',
      answers: ['40'], hint: '题目里写的 40' },
    { ask: '按上键，头朝上走',
      code: 'import turtle\ndef go():\n    turtle.seth(90)\n    turtle.fd(40)\nturtle.onkey(go, "____")\nturtle.listen()\nturtle.done()',
      answers: ['Up'], hint: '上键的英文' }
  ],

  program: {
    title: '按右键，海龟往前走 20 步',
    note: '点「▶ 执行」之后，下面会出现一个「→」按钮 —— 点它一次，海龟就走一步，就和你按键盘右键一模一样。多按几次，它就一直往右走。',
    code: 'import turtle\ndef go():\n    turtle.fd(20)\nturtle.onkey(go, "Right")\nturtle.listen()\nturtle.done()'
  }
};
