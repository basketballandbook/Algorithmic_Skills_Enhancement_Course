/* 游戏篇 第 18 课 · 按 q 说再见 —— 全局第 78 课 */
window.LESSON_78 = {
  id: 'L78',
  g: 78,
  no: '游戏篇 第 18 课',
  title: '按 q 说再见',
  desc: '退出键',
  animal: 'wolf',

  teach: {
  pages: [
      {
        t: '玩完了，给一个「退出键」',
        p: [
          '一个完整的程序，应该有<b>开始、玩、结束</b>三个阶段。',
          '现在只差「结束」—— 玩完了怎么走？',
          '习惯上把 <b>q 键</b>当退出键（quit 的首字母）。'
        ],
        tips: '',
        tip: 'q = quit，是英文里「退出」的常见约定。',
        demo: `<svg viewBox="0 0 320 104">
      <g font-size="9.5" font-weight="800">
        <rect x="26" y="24" width="74" height="30" rx="7" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
        <text x="44" y="43" fill="#3f8a2f">开始</text>
        <rect x="124" y="24" width="74" height="30" rx="7" fill="#fff6cf" stroke="#e8a600" stroke-width="2"/>
        <text x="142" y="43" fill="#b37f00">玩</text>
        <rect x="222" y="24" width="74" height="30" rx="7" fill="#ffedeb" stroke="#f5b3ae" stroke-width="2"/>
        <text x="240" y="43" fill="#a3332c">结束</text>
      </g>
      <g stroke="#a8b8a6" stroke-width="2" fill="none" marker-end="url(#a78)">
        <path d="M102 39 H120"/><path d="M200 39 H218"/>
      </g>
      <defs><marker id="a78" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#a8b8a6"/></marker></defs>
      <text x="26" y="82" font-size="10" font-weight="800" fill="#c03a34">按 q 说再见</text>
      <text x="26" y="98" font-size="9" font-weight="700" fill="#78907c">一个完整的程序，要有「结束」这一步</text>
    </svg>`
      },
      {
        t: '写一个 bye() 函数',
        p: [
          '<code>def bye():</code> 里做三件事：',
          '<b>① 说句再见</b> <code>print("再见啦")</code>',
          '<b>② 清屏</b> <code>turtle.clear()</code>',
          '<b>③ 回家</b> <code>turtle.home()</code>',
          '然后 <code>onkey(bye, "q")</code> 绑上。<b>字母键名小写，不是 "Q"。</b>'
        ],
        tip: '退出前收拾干净，是个好习惯。'
      },
      {
        t: '为什么退出前要说再见',
        p: [
          '程序直接消失，玩家会一脸懵：「我是不是按错了？」',
          '加一句「再见啦」，就等于<b>告诉玩家「这是你自己按的，程序正常结束了」</b>。',
          '这就是「反馈」的作用 —— 和第 77 课清屏加提示是一样的道理。',
          '<b>好的程序会「告诉你在发生什么」。</b>'
        ],
        tip: '任何「结束」都该有个明确的信号。'
      },
      {
        t: '真正的 Python 用 turtle.bye()',
        p: [
          '在真正的 Python 里，关窗口的指令是 <b><code>turtle.bye()</code></b> —— 它会真的把窗口关掉。',
          '但这个网页<b>关不掉浏览器标签页</b>（浏览器不让网页关自己）。',
          '所以这里的示例程序用的是「清空 + 提示」来<b>代表</b>退出。',
          '<b>知识点是真的，只是演示受网页限制。</b>'
        ],
        tip: '在 IDLE 里跑 turtle.bye()，窗口会真的关闭。'
      },
      {
        t: '坑：为什么不用 "Q"',
        p: [
          '<code>"Q"</code> 是大写，<b>要按住 shift 再按 q 才触发</b> —— 小朋友不会这么按。',
          '所以字母键一律小写：<code>"q"</code>。',
          '顺便记住：<b>方向键大写开头（"Up"），字母键和 space 全小写。</b>',
          '这是第 74 课那张表里的规矩。'
        ],
        tip: '字母键小写，方向键大写 —— 反复练几次就记住了。'
      },
      {
        t: '一个键 = 一段「离场流程」',
        p: [
          '注意 <code>bye()</code> 里做了<b>三件事</b>，而不是一件。',
          '按键函数可以写任意多行 —— <b>「按一下之后要发生的一整串事」，全塞进去。</b>',
          '这就是为什么按键函数有时候会很长：它不是一件事，是<b>一个流程</b>。',
          '<b>bye 就是「离场流程」：告别 → 收拾 → 走人。</b>'
        ],
        tip: '按键函数里可以是完整的流程，不只是一步。'
      }
    ]
  },

  walk: {
    lead: '这段程序十二行：上键画线，q 键说再见并收拾干净。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef up():\n    turtle.seth(90)\n    turtle.fd(50)\ndef bye():\n    print("再见啦")\n    turtle.clear()\n    turtle.home()\nturtle.onkey(up, "Up")\nturtle.onkey(bye, "q")\nturtle.listen()\nturtle.done()',
        note: '和上一课结构一样，<b>只是把「清屏」换成了「退出流程」</b>。'
      },
      {
        t: '第 2~4 行：画线的函数',
        code: 'def up():\n    turtle.seth(90)\n    turtle.fd(50)',
        note: '朝上走 50，和上一课一样。'
      },
      {
        t: '第 5~8 行：离场三件事',
        code: 'def bye():\n    print("再见啦")\n    turtle.clear()\n    turtle.home()',
        note: '<b>告别 → 擦线 → 回家</b>。三行一个流程，按 q 就全做一遍。'
      },
      {
        t: '最后四行：绑键，开听',
        code: 'turtle.onkey(up, "Up")\nturtle.onkey(bye, "q")\nturtle.listen()\nturtle.done()',
        note: '<b><code>"q"</code> 小写加引号。</b>之后先点「↑」画几条线，再点「q」—— 控制台打出「再见啦」，画面清空、海龟回中间。'
      }
    ]
  },

  tf: [
    { q: '按 q 说再见，是把 q 键绑到一个 bye 函数上。', a: true,
      why: '一个键一个函数。' },
    { q: '字母键的名字就是那个字母本身（小写）。', a: true,
      why: '写 "q"。' },
    { q: '说再见之前可以先 print 一句。', a: true,
      why: '先说话再走。' },
    { q: 'q 键的名字要写成 <code>"Q"</code>。', a: false,
      why: '小写 q。' },
    { q: '退出前可以先 clear + home 收拾干净。', a: true,
      why: '留下干净的画面。' },
    { q: '<code>bye()</code> 在网页里会真的关掉浏览器窗口。', a: false,
      why: '网页关不掉，我们做成清空 + 提示。' },
    { q: '绑 q 键也要写 <code>listen()</code>。', a: true,
      why: '不写按了没反应。' },
    { q: '一个程序只能有一个“退出”键。', a: false,
      why: '想绑几个绑几个。' },
    { q: '程序结束前要写 <code>done()</code>。', a: true,
      why: '不然窗口闪退。' },
    { q: '<code>bye</code> 这个函数名必须叫 bye。', a: false,
      why: '随便起，看得懂就行。' }
  ],

  mc: [
    { q: '按 q 退出要绑到哪个函数？',
      opts: ['<code>bye</code>', '<code>done</code>'], a: 0,
      why: 'bye 是再见。' },
    { q: '字母键 q 的名字怎么写？',
      opts: ['<code>q</code>', '<code>Q</code>'], a: 0,
      why: '小写。' },
    { q: '退出前想说话，用什么？',
      opts: ['<code>print</code>', '<code>dot</code>'], a: 0,
      why: 'print 说话。' },
    { q: 'q 键要写成大写 <code>"Q"</code> 吗？',
      opts: ['要', '不要'], a: 1,
      why: '小写。' },
    { q: '退出前收拾干净用哪两句？',
      opts: ['<code>clear</code> + <code>home</code>', '<code>done</code> + <code>bye</code>'], a: 0,
      why: '擦线 + 回家。' },
    { q: '网页里 <code>bye()</code> 会真的关掉浏览器吗？',
      opts: ['会', '不会'], a: 1,
      why: '网页关不掉，做成清空 + 提示。' },
    { q: '绑 q 键要写 <code>listen</code> 吗？',
      opts: ['要', '不要'], a: 0,
      why: '要。' },
    { q: '一个程序只能有一个退出键吗？',
      opts: ['是', '不是'], a: 1,
      why: '想绑几个绑几个。' },
    { q: '函数名必须叫 bye 吗？',
      opts: ['必须', '随便起'], a: 1,
      why: '看得懂就好。' },
    { q: '程序最后要写什么？',
      opts: ['<code>done()</code>', '不用写'], a: 0,
      why: '不写窗口闪退。' }
  ],

  fill: [
    { ask: '按 q 关掉窗口',
      code: 'import turtle\ndef ____():\n    print("再见啦")\nturtle.onkey(bye, "q")\nturtle.listen()\nturtle.done()',
      answers: ['bye'], hint: '三个字母，再见' },
    { ask: '按 q 退出',
      code: 'import turtle\ndef bye():\n    print("再见啦")\nturtle.onkey(bye, "____")\nturtle.listen()\nturtle.done()',
      answers: ['q'], hint: '一个字母' },
    { ask: '退出前说一句',
      code: 'import turtle\ndef bye():\n    print(____)\nturtle.onkey(bye, "q")\nturtle.listen()\nturtle.done()',
      answers: ['"再见啦"'], hint: '连引号一起写' },
    { ask: 'q 键绑到 bye 上',
      code: 'import turtle\ndef bye():\n    print("再见啦")\nturtle.onkey(____, "q")\nturtle.listen()\nturtle.done()',
      answers: ['bye'], hint: '函数叫什么' },
    { ask: '键盘管用',
      code: 'import turtle\ndef bye():\n    print("再见啦")\nturtle.onkey(bye, "q")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '退出前擦干净',
      code: 'import turtle\ndef bye():\n    turtle.____()\nturtle.onkey(bye, "q")\nturtle.listen()\nturtle.done()',
      answers: ['clear'], hint: '擦线的五个字母' },
    { ask: '退出前回到原点',
      code: 'import turtle\ndef bye():\n    turtle.clear()\n    turtle.____()\nturtle.onkey(bye, "q")\nturtle.listen()\nturtle.done()',
      answers: ['home'], hint: '回家的四个字母' },
    { ask: '先谢一句，再说再见',
      code: 'import turtle\ndef bye():\n    print("谢谢你陪我玩")\n    print(____)\nturtle.onkey(bye, "q")\nturtle.listen()\nturtle.done()',
      answers: ['"再见啦"'], hint: '连引号一起写' },
    { ask: '上键画线，q 退出',
      code: 'import turtle\ndef up():\n    turtle.seth(90)\n    turtle.fd(____)\nturtle.onkey(up, "Up")\nturtle.listen()\nturtle.done()',
      answers: ['50'], hint: '题目里写的 50' },
    { ask: '窗口不闪退',
      code: 'import turtle\ndef bye():\n    print("再见啦")\nturtle.onkey(bye, "q")\nturtle.listen()\nturtle.____()',
      answers: ['done'], hint: '四个字母' }
  ],

  program: {
    title: '按 ↑ 画线，按 q 说再见',
    note: '先点「↑」画几条线，再点「q」—— 控制台会打出“再见啦”，画面擦干净、海龟回到中间。网页里不能真关标签页，所以用这个方式代表“程序结束了”。',
    code: 'import turtle\ndef up():\n    turtle.seth(90)\n    turtle.fd(50)\ndef bye():\n    print("再见啦")\n    turtle.clear()\n    turtle.home()\nturtle.onkey(up, "Up")\nturtle.onkey(bye, "q")\nturtle.listen()\nturtle.done()'
  }
};
