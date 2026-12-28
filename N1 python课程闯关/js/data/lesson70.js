/* 游戏篇 第 10 课 · 按空格回家 —— 全局第 70 课 */
window.LESSON_70 = {
  id: 'L70',
  g: 70,
  no: '游戏篇 第 10 课',
  title: '按空格回家',
  desc: 'home / clear',
  animal: 'koala',

  teach: {
    pages: [
      {
        t: '走远了，想重来',
        p: [
          '键盘控制海龟跑了一会儿，画布上一条条线，海龟也跑到边上了。',
          '想「重新开始」怎么办？',
          '需要一个键，按一下就<b>回到最初的样子</b>。'
        ],
        tip: '游戏里几乎都有「重来」键，这一课就是做它。',
        demo: `<svg viewBox="0 0 320 104">
      <rect x="20" y="14" width="280" height="76" rx="9" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
      <circle cx="70" cy="52" r="9" fill="#d8dee3"/>
      <path d="M70 52 H226" stroke="#9ad863" stroke-width="3" stroke-dasharray="6 4" marker-end="url(#a70)"/>
      <defs><marker id="a70" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
        <path d="M0 0 L8 4 L0 8 Z" fill="#9ad863"/></marker></defs>
      <circle cx="244" cy="52" r="11" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <text x="34" y="30" font-size="9.5" font-weight="800" fill="#3f8a2f">起点</text>
      <text x="212" y="30" font-size="9.5" font-weight="800" fill="#78907c">跑远了</text>
      <text x="96" y="80" font-size="9.5" font-weight="800" fill="#c03a34">按空格 → 回家</text>
    </svg>`
      },
      {
        t: 'home()：回老家',
        p: [
          '<code>turtle.home()</code> 让海龟<b>回到原点 (0,0)，头也朝回右边</b>。',
          '就像角色的「出生点」—— 位置和朝向全重置。',
          '<b>但它不会擦掉画过的线。</b>线还在，只是海龟回去了。',
          '所以只按 home，画面上看起来就是「一堆线还在，海龟跑回中间」。'
        ],
        tip: 'home 动的是海龟，不是画布。'
      },
      {
        t: 'clear()：擦掉所有线',
        p: [
          '<code>turtle.clear()</code> 把画布上<b>所有线全擦掉</b>。',
          '但海龟<b>留在原地不动</b> —— 位置不变、方向不变。',
          '所以它俩分工很清楚：<b>home 管「海龟在哪」，clear 管「有没有线」。</b>',
          '这一条第 10 课讲过，这里用在按键里。'
        ],
        tip: '和第 10 课完全一样，只是这次绑在键上。'
      },
      {
        t: '重来 = clear + home，两句都要',
        p: [
          '想彻底「重新开始」，两句都要写：',
          '<b><code>turtle.clear()</code></b> 先擦线 → <b><code>turtle.home()</code></b> 再回家',
          '少一句会怎样？',
          '<b>只 home</b> → 线还在，画面脏<br><b>只 clear</b> → 画面干净了，但海龟还在边上',
          '<b>两句配对，才是「重来」。</b>'
        ],
        tip: '顺序无所谓，但习惯上「先扫地，再回家」。'
      },
      {
        t: '空格键的名字是小写 space',
        p: [
          '<code>turtle.onkey(gohome, "space")</code>',
          '<b>注意是小写！</b>方向键是 <code>"Up"</code> 大写开头，空格却是小写 <code>"space"</code>。',
          '这是个很容易记错的地方：',
          '<b>方向键首字母大写，空格键全小写。</b>'
        ],
        tip: 'space 小写 —— 这一点反复考。'
      },
      {
        t: '为什么回家要单独写一个函数',
        p: [
          '因为 onkey 只执行「无参数的函数」，而且<b>一个键对应一个函数</b>。',
          '所以「清屏回家」得自己变成一个函数 <code>gohome()</code>。',
          '函数里可以写好几行 —— 这里就写了三行（clear、home、print）。',
          '<b>一个按键触发的一串动作，全塞进那个函数里。</b>'
        ],
        tip: '按键函数可以很长，想做什么都行。'
      }
    ]
  },

  walk: {
    lead: '这段程序十行：右键往前走，空格键清屏回家。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ndef right():\n    turtle.seth(0)\n    turtle.fd(60)\ndef gohome():\n    turtle.clear()\n    turtle.home()\n    print("回到起点了")\nturtle.onkey(right, "Right")\nturtle.onkey(gohome, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>两个函数各管一个键</b>：right 管走，gohome 管重来。'
      },
      {
        t: '第 2~4 行：往前走',
        code: 'def right():\n    turtle.seth(0)\n    turtle.fd(60)',
        note: '老套路：朝右、走 60。<b>每按一次右键就走一段。</b>'
      },
      {
        t: '第 5~8 行：清屏 + 回家',
        code: 'def gohome():\n    turtle.clear()\n    turtle.home()\n    print("回到起点了")',
        note: '<b>三行做三件事</b>：擦掉所有线 → 海龟回原点朝右 → 印一句提示。<b>clear 和 home 缺一不可。</b>',
        tip: '把 clear 那行删掉试试：线还在，只是海龟回去了。'
      },
      {
        t: '最后四行：绑两个键，开听',
        code: 'turtle.onkey(right, "Right")\nturtle.onkey(gohome, "space")\nturtle.listen()\nturtle.done()',
        note: '<code>"Right"</code> 大写开头，<b><code>"space"</code> 全小写</b> —— 别弄混。之后「→」和「空格」两个按钮都能用。'
      }
    ]
  },

  tf: [
    { q: '<code>home()</code> 让海龟回到原点、头朝右。', a: true,
      why: '位置和方向都复原。' },
    { q: '空格键的名字是 <code>"space"</code>。', a: true,
      why: '全小写。' },
    { q: '<code>clear()</code> 是擦掉画的线。', a: true,
      why: '清屏。' },
    { q: '<code>home()</code> 会把线也擦掉。', a: false,
      why: 'home 只管海龟自己。' },
    { q: '按空格先清屏再回家，画面就干净了。', a: true,
      why: '两句配合。' },
    { q: '空格键的名字是 <code>"Space"</code>（大写 S）。', a: false,
      why: '全小写 space。' },
    { q: '<code>home()</code> 之后位置是 (0,0)。', a: true,
      why: '原点。' },
    { q: '清屏用 <code>home()</code>，回家用 <code>clear()</code>。', a: false,
      why: '反了。' },
    { q: '可以给空格绑一个“回家”的函数。', a: true,
      why: 'onkey(gohome, "space")。' },
    { q: '回家之后就不能再画了。', a: false,
      why: '还能接着画。' }
  ],

  mc: [
    { q: '回原点用什么？',
      opts: ['<code>home</code>', '<code>clear</code>'], a: 0,
      why: 'home 是回家。' },
    { q: '擦线用什么？',
      opts: ['<code>home</code>', '<code>clear</code>'], a: 1,
      why: 'clear 是清屏。' },
    { q: '空格键的名字是什么？',
      opts: ['<code>space</code>', '<code>Space</code>'], a: 0,
      why: '全小写。' },
    { q: '<code>home()</code> 会擦线吗？',
      opts: ['会', '不会'], a: 1,
      why: '不会，只管海龟。' },
    { q: '先清屏再回家，效果是什么？',
      opts: ['线还在', '画面干净了'], a: 1,
      why: '线擦掉了。' },
    { q: '<code>home()</code> 之后位置在哪？',
      opts: ['(0,0)', '原地不动'], a: 0,
      why: '回到原点。' },
    { q: '清了屏之后还能画吗？',
      opts: ['不能', '能'], a: 1,
      why: '能接着画。' },
    { q: '空格键名字是 <code>"Space"</code> 吗？',
      opts: ['是', '不是'], a: 1,
      why: '是小写 space。' },
    { q: '<code>clear()</code> 之后海龟在哪？',
      opts: ['回原点', '原地不动'], a: 1,
      why: 'clear 不动海龟。' },
    { q: '想让画面干净地重来，写哪两句？',
      opts: ['<code>clear()</code> 再 <code>home()</code>', '<code>home()</code> 再 <code>clear()</code>'], a: 0,
      why: '先擦再回。' }
  ],

  fill: [
    { ask: '按空格回到原点',
      code: 'import turtle\ndef gohome():\n    turtle.____()\nturtle.onkey(gohome, "space")\nturtle.listen()\nturtle.done()',
      answers: ['home'], hint: '回家的四个字母' },
    { ask: '按空格回原点（带清屏）',
      code: 'import turtle\ndef gohome():\n    turtle.clear()\n    turtle.____()\nturtle.onkey(gohome, "space")\nturtle.listen()\nturtle.done()',
      answers: ['home'], hint: '回家的四个字母' },
    { ask: '按空格',
      code: 'import turtle\ndef gohome():\n    turtle.home()\nturtle.onkey(gohome, "____")\nturtle.listen()\nturtle.done()',
      answers: ['space'], hint: '空格的英文' },
    { ask: '先擦线再回家',
      code: 'import turtle\ndef gohome():\n    turtle.____()\n    turtle.home()\nturtle.onkey(gohome, "space")\nturtle.listen()\nturtle.done()',
      answers: ['clear'], hint: '擦线的五个字母' },
    { ask: '按右键走 60 步',
      code: 'import turtle\ndef right():\n    turtle.seth(0)\n    turtle.fd(____)\nturtle.onkey(right, "Right")\nturtle.listen()\nturtle.done()',
      answers: ['60'], hint: '题目里写的 60' },
    { ask: '空格先清屏再回家',
      code: 'import turtle\ndef gohome():\n    turtle.clear()\n    turtle.home()\nturtle.onkey(gohome, "____")\nturtle.listen()\nturtle.done()',
      answers: ['space'], hint: '空格的英文' },
    { ask: '回家后点一个大小 20 的点',
      code: 'import turtle\ndef gohome():\n    turtle.clear()\n    turtle.home()\n    turtle.dot(____)\nturtle.onkey(gohome, "space")\nturtle.listen()\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '右键走，空格回家',
      code: 'import turtle\ndef right():\n    turtle.seth(0)\n    turtle.fd(60)\ndef gohome():\n    turtle.home()\nturtle.onkey(right, "____")\nturtle.onkey(gohome, "space")\nturtle.listen()\nturtle.done()',
      answers: ['Right'], hint: '右键的英文' },
    { ask: '空格回家（只回家）',
      code: 'import turtle\ndef gohome():\n    turtle.home()\nturtle.onkey(gohome, "____")\nturtle.listen()\nturtle.done()',
      answers: ['space'], hint: '空格的英文' },
    { ask: '回家后说一句',
      code: 'import turtle\ndef gohome():\n    turtle.clear()\n    turtle.home()\n    print(____)\nturtle.onkey(gohome, "space")\nturtle.listen()\nturtle.done()',
      answers: ['"回到起点了"'], hint: '连引号一起写' }
  ],

  program: {
    title: '右键走，空格清屏回家',
    note: '先点「→」走几段，再点「空格」—— 你会发现画面一下子干净了，海龟也回到正中间。试试把 clear() 删掉再跑，就会看到线还在、只是海龟回去了。',
    code: 'import turtle\ndef right():\n    turtle.seth(0)\n    turtle.fd(60)\ndef gohome():\n    turtle.clear()\n    turtle.home()\n    print("回到起点了")\nturtle.onkey(right, "Right")\nturtle.onkey(gohome, "space")\nturtle.listen()\nturtle.done()'
  }
};
