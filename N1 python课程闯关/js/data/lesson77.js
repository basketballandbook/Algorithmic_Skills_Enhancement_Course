/* 游戏篇 第 17 课 · 按空格清屏 —— 全局第 77 课 */
window.LESSON_77 = {
  id: 'L77',
  g: 77,
  no: '游戏篇 第 17 课',
  title: '按空格清屏',
  desc: 'clear 不移动海龟',
  animal: 'chick',

  teach: {
    pages: [
      {
        t: '画乱了，一键擦干净',
        p: [
          '玩了一会儿，画布上乱七八糟。<b>想一键恢复成空白。</b>',
          '这就是「清屏」键 —— 几乎每个画图程序都有。',
          '用 <code>turtle.clear()</code>，但它只做了一半的事。'
        ],
        tip: '清屏键是画图类程序的标配，做出来很有成就感。',
        demo: `<svg viewBox="0 0 320 104">
      <rect x="20" y="14" width="124" height="76" rx="9" fill="#fffdf5" stroke="#e8d9a8" stroke-width="2"/>
      <path d="M34 66 L62 32 L92 70 L120 40" fill="none" stroke="#c9b98a" stroke-width="3"/>
      <text x="34" y="30" font-size="9" font-weight="700" fill="#b37f00">乱糟糟</text>
      <path d="M152 52 H182" stroke="#c03a34" stroke-width="3" marker-end="url(#a77)"/>
      <defs><marker id="a77" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
        <path d="M0 0 L8 4 L0 8 Z" fill="#c03a34"/></marker></defs>
      <text x="148" y="44" font-size="9" font-weight="800" fill="#c03a34">clear()</text>
      <rect x="192" y="14" width="108" height="76" rx="9" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
      <circle cx="246" cy="52" r="10" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <text x="212" y="30" font-size="9" font-weight="700" fill="#3f8a2f">干净了</text>
    </svg>`
      },
      {
        t: 'clear()：擦掉所有线',
        p: [
          '<code>turtle.clear()</code> 把画布上<b>所有画过的东西全擦掉</b>。',
          '<b>但海龟的位置不动</b> —— 它停在原地等着你继续画。',
          '这一点很关键：擦完屏幕，海龟还在刚才那个角落。',
          '<b>所以「只 clear」的效果是：画面空白，但海龟不在中间。</b>'
        ],
        tip: 'clear 管画布，不上海龟。'
      },
      {
        t: '要彻底重来：clear + home',
        p: [
          '想让海龟也回到正中间，得再写一句 <code>turtle.home()</code>。',
          '所以「干净地重来」是两句：',
          '<b><code>turtle.clear()</code></b> 擦线　→　<b><code>turtle.home()</code></b> 回家',
          '<b>少写一句，效果就差一半。</b>'
        ],
        tip: '和第 70 课「按空格回家」是同一个组合。'
      },
      {
        t: '顺手加上两句提示',
        p: [
          '清屏这种事，加一句提示会友好很多：',
          '<b>擦之前</b> <code>print("要清屏了")</code>',
          '<b>擦之后</b> <code>print("清好了")</code>',
          '这样玩家知道「我按的键起作用了」—— <b>不然画面一下变空，会以为是出错了。</b>',
          '好程序会给反馈，这是设计意识。'
        ],
        tip: '凡是「一下子变化很大」的操作，都该有个提示。'
      },
      {
        t: '为什么清屏要单独一个键',
        p: [
          '因为<b>清屏是破坏性的</b> —— 一按线就全没了，救不回来。',
          '所以不能和别的功能混在一个键上，必须是<b>专门的、明确的</b>一个键。',
          '而且一般选一个「不容易误按」的键，比如空格或 c。',
          '<b>设计按键，要考虑「按错了会怎样」。</b>'
        ],
        tip: '破坏性操作用单独的键，最好配提示。'
      },
      {
        t: '清屏之后海龟的画还在吗',
        p: [
          '注意：<code>clear()</code> 擦的是<b>画出来的线</b>。',
          '海龟本身的<b>颜色、粗细、大小</b>设置不会重置 —— 清了屏，笔还是刚才那个颜色。',
          '所以如果你想要「完全回到刚打开时」，还得把 color、width 也重设一遍。',
          '<b>clear 只清画面，不清设置。</b>'
        ],
        tip: '想彻底重置：clear + home + 重设颜色粗细。'
      }
    ]
  },

  walk: {
    lead: '这段程序十二行：上键往上画线，空格键清屏回家。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef up():\n    turtle.seth(90)\n    turtle.fd(60)\ndef wipe():\n    print("要清屏了")\n    turtle.clear()\n    turtle.home()\n    print("清好了")\nturtle.onkey(up, "Up")\nturtle.onkey(wipe, "space")\nturtle.listen()\nturtle.done()',
        note: '两个函数：<b>up 管画，wipe 管清</b>。'
      },
      {
        t: '第 2~4 行：往上画线',
        code: 'def up():\n    turtle.seth(90)\n    turtle.fd(60)',
        note: '朝上走 60。连点几次「↑」，画出一条竖线。'
      },
      {
        t: '第 5~9 行：清屏四步',
        code: 'def wipe():\n    print("要清屏了")\n    turtle.clear()\n    turtle.home()\n    print("清好了")',
        note: '<b>提示 → 擦线 → 回家 → 提示</b>。四行各司其职：两句 print 给人反馈，clear 和 home 才是真动作。'
      },
      {
        t: '最后四行：绑键，开听',
        code: 'turtle.onkey(up, "Up")\nturtle.onkey(wipe, "space")\nturtle.listen()\nturtle.done()',
        note: '<code>"Up"</code> 大写，<code>"space"</code> 小写。之后先点「↑」画几条线，再点「空格」—— 画面变干净、海龟回中间。'
      }
    ]
  },

  tf: [
    { q: '<code>clear()</code> 擦掉画的线，但海龟位置不变。', a: true,
      why: '只擦线。' },
    { q: '清屏之后一般还要 <code>home()</code> 回原点。', a: true,
      why: '两句配合。' },
    { q: '<code>clear()</code> 和 <code>home()</code> 干的是一件事。', a: false,
      why: '一个擦线，一个回家。' },
    { q: '空格键的名字是 <code>"space"</code>。', a: true,
      why: '全小写。' },
    { q: '清屏函数里可以先 print 一句再清。', a: true,
      why: '先提醒再动手。' },
    { q: '<code>clear()</code> 会把海龟也挪回原点。', a: false,
      why: '海龟不动。' },
    { q: '一个程序可以有“画”和“清”两个键。', a: true,
      why: '各绑一个函数。' },
    { q: '清了屏之后，之前画的还能找回来。', a: false,
      why: '擦掉就没了。' },
    { q: '<code>clear()</code> 之后必须重新 <code>import turtle</code>。', a: false,
      why: '不用，笔还在。' },
    { q: '清屏后还能接着画。', a: true,
      why: '随时能继续。' }
  ],

  mc: [
    { q: '擦线用哪个？',
      opts: ['<code>clear</code>', '<code>home</code>'], a: 0,
      why: 'clear 擦线。' },
    { q: '<code>clear()</code> 会把海龟挪回原点吗？',
      opts: ['会', '不会'], a: 1,
      why: '海龟不动。' },
    { q: '清屏之后一般还要做什么？',
      opts: ['<code>home</code> 回原点', '重新 import'], a: 0,
      why: '回原点。' },
    { q: '空格键的名字是什么？',
      opts: ['<code>space</code>', '<code>Space</code>'], a: 0,
      why: '全小写。' },
    { q: '<code>clear()</code> 和 <code>home()</code> 是一件事吗？',
      opts: ['是', '不是'], a: 1,
      why: '两个不同作用。' },
    { q: '清了屏，之前画的还能找回来吗？',
      opts: ['能', '不能'], a: 1,
      why: '擦掉就没了。' },
    { q: '清屏后还能接着画吗？',
      opts: ['能', '不能'], a: 0,
      why: '能。' },
    { q: '清屏函数里能先 print 再清吗？',
      opts: ['能', '不能'], a: 0,
      why: '能。' },
    { q: '一个程序能有“画”和“清”两个键吗？',
      opts: ['不能', '能'], a: 1,
      why: '各绑一个就行。' },
    { q: '想画面干净地重来，顺序是？',
      opts: ['<code>clear</code> 再 <code>home</code>', '<code>home</code> 再 <code>clear</code>'], a: 0,
      why: '先擦再回。' }
  ],

  fill: [
    { ask: '按空格擦掉画的线',
      code: 'import turtle\ndef wipe():\n    turtle.____()\nturtle.onkey(wipe, "space")\nturtle.listen()\nturtle.done()',
      answers: ['clear'], hint: '擦线的五个字母' },
    { ask: '按空格清屏',
      code: 'import turtle\ndef wipe():\n    turtle.clear()\n    turtle.home()\nturtle.onkey(wipe, "____")\nturtle.listen()\nturtle.done()',
      answers: ['space'], hint: '空格的英文' },
    { ask: '清屏后回原点',
      code: 'import turtle\ndef wipe():\n    turtle.clear()\n    turtle.____()\nturtle.onkey(wipe, "space")\nturtle.listen()\nturtle.done()',
      answers: ['home'], hint: '回家的四个字母' },
    { ask: '键盘管用',
      code: 'import turtle\ndef wipe():\n    turtle.clear()\nturtle.onkey(wipe, "space")\nturtle.____()\nturtle.done()',
      answers: ['listen'], hint: '开始听键盘' },
    { ask: '空格绑到 wipe 上',
      code: 'import turtle\ndef wipe():\n    turtle.clear()\nturtle.onkey(____, "space")\nturtle.listen()\nturtle.done()',
      answers: ['wipe'], hint: '函数叫什么' },
    { ask: '按上键走 60 步',
      code: 'import turtle\ndef up():\n    turtle.seth(90)\n    turtle.fd(____)\nturtle.onkey(up, "Up")\nturtle.listen()\nturtle.done()',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: 'up 画线，space 清屏',
      code: 'import turtle\ndef up():\n    turtle.seth(90)\n    turtle.fd(60)\nturtle.onkey(up, "____")\nturtle.listen()\nturtle.done()',
      answers: ['Up'], hint: '上键的英文' },
    { ask: '清屏回家后点一个点',
      code: 'import turtle\ndef wipe():\n    turtle.clear()\n    turtle.home()\n    turtle.dot(____)\nturtle.onkey(wipe, "space")\nturtle.listen()\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '屏幕出现 要清屏了',
      code: 'import turtle\ndef wipe():\n    print(____)\n    turtle.clear()\nturtle.onkey(wipe, "space")\nturtle.listen()\nturtle.done()',
      answers: ['"要清屏了"'], hint: '连引号一起写' },
    { ask: '屏幕出现 清好了',
      code: 'import turtle\ndef wipe():\n    turtle.clear()\n    print(____)\nturtle.onkey(wipe, "space")\nturtle.listen()\nturtle.done()',
      answers: ['"清好了"'], hint: '连引号一起写' }
  ],

  program: {
    title: '上键画线，空格清屏',
    note: '先连点「↑」画一条竖线，再点「空格」—— 线没了，海龟也回到中间。把 clear() 删掉只留 home()，你会看到线还在、只是海龟回去了（这正是上一课讲的区别）。',
    code: 'import turtle\ndef up():\n    turtle.seth(90)\n    turtle.fd(60)\ndef wipe():\n    print("要清屏了")\n    turtle.clear()\n    turtle.home()\n    print("清好了")\nturtle.onkey(up, "Up")\nturtle.onkey(wipe, "space")\nturtle.listen()\nturtle.done()'
  }
};
