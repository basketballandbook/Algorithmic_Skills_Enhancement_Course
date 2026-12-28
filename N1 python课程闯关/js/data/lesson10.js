/* 第 10 课 · 回家与清屏 —— 小考拉 */
window.LESSON_10 = {
  id: 'L10',
  no: '第 10 课',
  title: '回家与清屏',
  desc: 'home / clear',
  animal: 'koala',

  teach: {
    pages: [
      {
        t: '画乱了，怎么收拾？',
        p: [
          '画错位置、画得满屏都是、想重新来一遍 —— 这时候需要两个救命命令。',
          '一个管<b>海龟</b>（让它回老家），一个管<b>画布</b>（把线擦掉）。',
          '它们是 <code>turtle.home()</code> 和 <code>turtle.clear()</code>，很容易搞混，所以要分清楚。'
        ],
        note: '一个动海龟，一个动画面 —— 完全两回事',
        demo: `<svg viewBox="0 0 320 108">
      <rect x="20" y="14" width="128" height="80" rx="9" fill="#eef6e9" stroke="#a9d68f" stroke-width="2.5"/>
      <text x="34" y="40" font-size="11" font-family="Consolas,monospace" fill="#3f8a2f">home()</text>
      <circle cx="84" cy="66" r="13" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <text x="34" y="88" font-size="9.5" font-weight="700" fill="#78907c">海龟回老家</text>
      <rect x="172" y="14" width="128" height="80" rx="9" fill="#ffedeb" stroke="#f5b3ae" stroke-width="2.5"/>
      <text x="186" y="40" font-size="11" font-family="Consolas,monospace" fill="#a3332c">clear()</text>
      <path d="M196 66 h80" stroke="#d8dee3" stroke-width="4" stroke-dasharray="6 5"/>
      <text x="186" y="88" font-size="9.5" font-weight="700" fill="#78907c">把线全擦掉</text>
    </svg>`
      },
      {
        t: 'home()：回老家',
        p: [
          '<code>turtle.home()</code> 让海龟回到<b>出发点 (0, 0)</b>，同时<b>方向变成朝右</b>。',
          '就像游戏里的「回到出生点」—— 位置和朝向全都重置成一开始的样子。',
          '<b>但它不会擦掉任何线。</b>画过的东西还在。'
        ],
        tip: 'home 重置的是「海龟」，不是「画布」。'
      },
      {
        t: '坑：home 是瞬移，笔落着会画线',
        p: [
          '海龟画完在 (0, 100)，你一写 <code>home()</code>，它会<b>直接连一条线回到原点</b>。',
          '因为它不是「走」回去的，是瞬移 —— 但笔还落着，所以那一段会被画出来。',
          '<b>不想留这条线，就在 home 前面写一句 <code>pu()</code>。</b>'
        ],
        tip: 'home 前面加 pu()，就等于「收拾东西瞬移回家，不留痕迹」。'
      },
      {
        t: 'clear()：扫地',
        p: [
          '<code>turtle.clear()</code> 把画布上<b>所有画过的线全擦掉</b>。',
          '但海龟<b>留在原地不动</b> —— 位置不变、方向不变、笔的状态也不变。',
          '所以它俩的分工很清楚：<b>home 管「海龟在哪」，clear 管「有没有线」。</b>'
        ],
        tip: 'clear 之后海龟还站在原地，这一点最容易记错。'
      },
      {
        t: '一句话记住差别',
        p: [
          '<b>home 是回家，clear 是扫地。</b>',
          '回家 = 人回去（位置变、方向变，画布不变）。',
          '扫地 = 地干净了（线全没了，人还在原地）。',
          '判断题就爱拿这两个对调着考。'
        ],
        tip: '两个都是无参数的 —— 括号里什么都不填。'
      },
      {
        t: '配合起来用：重画一遍',
        p: [
          '想「全部重来」的时候，两个一起写：',
          '<code>clear()</code> 先把线擦掉 → <code>home()</code> 再把海龟送回起点。',
          '顺序其实无所谓，但<b>先 clear 再 home 更符合直觉</b>：先扫地，再回家。',
          '后面的游戏（比如按空格清屏重画）用的就是这个组合。'
        ],
        tip: '清屏重画的固定写法：clear() 然后 home()。'
      }
    ]
  },

  walk: {
    lead: '这段程序画一个直角，然后用 home() 回家。重点看最后那条斜线是怎么来的。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.fd(100)\nturtle.rt(90)\nturtle.fd(80)\nturtle.home()\nturtle.done()',
        note: '前四行画一个直角（往右 100，转 90 度，往下 80），第五行 <code>home()</code> 回家。'
      },
      {
        t: '第 1~4 行：画一个直角',
        code: 'turtle.fd(100)\nturtle.rt(90)\nturtle.fd(80)',
        note: '老套路：走 → 转 → 走。画完海龟停在 (0, 80) 附近 —— 因为它朝下走了 80 步（画布上 y 变小）。'
      },
      {
        t: '第 5 行：home() 回家，顺便画出一条斜线',
        code: 'turtle.home()',
        note: '这一句做了两件事：<b>把海龟瞬移到 (0,0)、方向朝右</b>；同时因为笔还落着，<b>它从终点直接连一条线回到原点</b> —— 于是你看到一个直角三角形。',
        tip: '把这一行改成 pu() 换行 home()，那条斜线就没了。'
      },
      {
        t: '第 6 行：收尾',
        code: 'turtle.done()',
        note: '停住窗口。想验证「clear 不擦海龟」的话，可以在最后再加一句 <code>turtle.clear()</code> —— 线会全消失，但海龟还站在原点。'
      }
    ]
  },

  tf: [
    { q: '<code>turtle.home()</code> 让海龟回到原点，方向变成朝右。', a: true,
      why: 'home 就是“回老家”，连方向也归位。' },
    { q: '<code>turtle.clear()</code> 会把海龟也送回原点。', a: false,
      why: 'clear 只擦掉线，海龟还在原地。' },
    { q: 'home 和 clear 是一回事，写哪个都行。', a: false,
      why: 'home 让海龟挪位置，clear 只擦画面，两回事。' },
    { q: 'clear 之后，海龟的位置没有变。', a: true,
      why: '扫地不挪窝。' },
    { q: 'home 是把海龟“瞬移”回去的，不是慢慢走。', a: true,
      why: '一下子就到原点。不过笔落着的话还是会留下线。' },
    { q: 'clear 之后继续写 fd，会从原点开始画。', a: false,
      why: '海龟还在擦屏前的那个位置，从那里接着画。' },
    { q: '想“重新来一遍”，可以先 clear 再画。', a: true,
      why: '擦干净再画，画面就清爽了。' },
    { q: 'home 之后海龟的方向是朝上。', a: false,
      why: '方向回到最初的朝右，不是朝上。' },
    { q: 'clear 会把 turtle.write 写的字也擦掉。', a: true,
      why: '屏幕上画的东西都擦掉，字也是画出来的。' },
    { q: '画了两条线，用 clear 可以一次全擦掉。', a: true,
      why: 'clear 是全清，一擦就干净。' }
  ],

  mc: [
    { q: '想让海龟回到原点，用哪一句？',
      opts: ['<code>turtle.home()</code>', '<code>turtle.clear()</code>'], a: 0,
      why: 'home 是回家，clear 是扫地。' },
    { q: '想把画好的线全擦掉，用哪一句？',
      opts: ['<code>turtle.home()</code>', '<code>turtle.clear()</code>'], a: 1,
      why: 'clear 是擦画面。' },
    { q: 'clear 之后，海龟在哪里？',
      opts: ['还在原来的地方', '回到原点'], a: 0,
      why: 'clear 不动海龟。' },
    { q: 'home 之后，海龟朝哪个方向？',
      opts: ['朝右', '朝上'], a: 0,
      why: '方向回到最初的朝右。' },
    { q: 'home 是怎么回去的？',
      opts: ['瞬移回去', '慢慢爬回去'], a: 0,
      why: '一下子就到，不是一步步走。' },
    { q: '画完一个直角，想把海龟送回起点、方向也归位，用哪句？',
      opts: ['<code>turtle.home()</code>', '<code>turtle.pu()</code>'], a: 0,
      why: 'home 一次搞定位置和方向。' },
    { q: '擦掉线以后想接着画，会从哪里开始？',
      opts: ['从原点开始', '从海龟现在站的地方开始'], a: 1,
      why: 'clear 不挪海龟。' },
    { q: '下面哪一句会把画面擦干净？',
      opts: ['<code>turtle.clear()</code>', '<code>turtle.home()</code>'], a: 0,
      why: 'clear 擦画面。' },
    { q: '“回家”和“扫地”，哪个会让海龟改变位置？',
      opts: ['扫地（clear）', '回家（home）'], a: 1,
      why: 'home 会挪位置，clear 不会。' },
    { q: 'clear 出来以后，屏幕上画的字还在吗？',
      opts: ['还在', '也被擦掉了'], a: 1,
      why: '字也是画上去的，一起擦掉。' }
  ],

  fill: [
    { ask: '走 100 步，然后回家',
      code: 'import turtle\nturtle.fd(100)\nturtle.____()\nturtle.done()',
      answers: ['home'], hint: '回家的那个词，四个字母' },
    { ask: '画一个直角，再回家',
      code: 'import turtle\nturtle.fd(100)\nturtle.rt(90)\nturtle.fd(100)\nturtle.____()\nturtle.done()',
      answers: ['home'], hint: '回家的那个词' },
    { ask: '回家之后往前画 60 步',
      code: 'import turtle\nturtle.fd(100)\nturtle.home()\nturtle.fd(____)\nturtle.done()',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '先往上走，回家后再往前走 80 步',
      code: 'import turtle\nturtle.lt(90)\nturtle.fd(80)\nturtle.home()\nturtle.fd(____)\nturtle.done()',
      answers: ['80'], hint: '题目里写的 80' },
    { ask: '每走一次就回家',
      code: 'import turtle\nturtle.fd(60)\nturtle.home()\nturtle.rt(90)\nturtle.fd(60)\nturtle.____()\nturtle.done()',
      answers: ['home'], hint: '回家的那个词' },
    { ask: '画完把线擦掉',
      code: 'import turtle\nturtle.fd(100)\nturtle.____()\nturtle.done()',
      answers: ['clear'], hint: '擦画面的那个词，五个字母' },
    { ask: '擦掉之后继续往前画 100 步',
      code: 'import turtle\nturtle.fd(100)\nturtle.clear()\nturtle.fd(____)\nturtle.done()',
      answers: ['100'], hint: '题目里写的 100' },
    { ask: '擦完线，再退回来',
      code: 'import turtle\nturtle.fd(100)\nturtle.clear()\nturtle.bk(____)\nturtle.done()',
      answers: ['100'], hint: '要走回来，退多少才够' },
    { ask: '画两条线，然后全擦掉',
      code: 'import turtle\nturtle.fd(80)\nturtle.rt(90)\nturtle.fd(80)\nturtle.____()\nturtle.fd(40)\nturtle.done()',
      answers: ['clear'], hint: '擦画面的那个词' },
    { ask: '擦屏前先说一句“要清屏了”，擦完再报一句“清好了”',
      code: 'import turtle\nturtle.fd(100)\nprint("要清屏了")\nturtle.clear()\n____("清好了")\nturtle.done()',
      answers: ['print'], hint: '在屏幕上说话的那个词' }
  ],

  program: {
    title: '画一个直角，然后 home 回家',
    note: '注意最后那条斜线：home 是瞬移，但笔还落着，所以会从终点直接连回原点。想在 home 时不画线，就先写一句 pu()。',
    code: 'import turtle\nturtle.fd(100)\nturtle.rt(90)\nturtle.fd(80)\nturtle.home()\nturtle.done()'
  }
};
