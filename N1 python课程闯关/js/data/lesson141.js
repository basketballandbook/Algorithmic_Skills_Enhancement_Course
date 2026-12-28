/* 进阶篇 第 21 课 · 没中：也要有画面 —— 全局第 141 课 */
window.LESSON_141 = {
  id: 'L141',
  g: 141,
  no: '进阶篇 第 21 课',
  title: '没中：也要有画面',
  desc: '灰叉 + 安慰一句',
  animal: 'plumowl',
  teach: {
  pages: [
      {
        t: '没中，也得有画面',
        p: [
          '六个骰子一个四都没有 —— 没中。',
          '最容易犯的错是：<b>什么都不做。</b>',
          '玩家会以为程序坏了。<b>没中也要有反应</b> —— 画个灰叉，说句话。'
        ],
        demo: `<svg viewBox="0 0 320 108">
      <g fill="none" stroke="#9aa7b0" stroke-width="9" stroke-linecap="round">
        <path d="M120 20 L200 88"/><path d="M200 20 L120 88"/>
      </g>
      <text x="216" y="58" font-size="11" font-weight="800" fill="#6b7c88">灰叉</text>
      <text x="24" y="102" font-size="10.5" font-weight="800" fill="#78907c">没中，再来一次</text>
    </svg>`,
        note: '灰色表示「不算」，但不是「出错」'
      },
      {
        t: '为什么用灰色',
        p: [
          '<b>金色</b> = 中了（奖励）',
          '<b>红色</b> = 错了（答错）',
          '<b>灰色</b> = 没中（但不算错）',
          '<b>颜色是有含义的</b> —— 金色让人高兴，红色让人警觉，灰色表示「平平淡淡、没有」。',
          '<b>选颜色就是在传递情绪。</b>'
        ],
        tip: '没中用灰色不用红色 —— 因为没中是运气问题，不是做错事。'
      },
      {
        t: '画叉：两笔，中间抬笔',
        p: [
          '<b>第一笔</b>：<code>goto(-60, -40)</code> → <code>goto(60, 40)</code>  左下到右上',
          '<b>抬笔</b>：<code>pu()</code> → <code>goto(-60, 40)</code> → <code>pd()</code>',
          '<b>第二笔</b>：<code>goto(60, -40)</code>  左上到右下',
          '<b>这就是第 122 课那个叉，只是坐标变大了。</b>'
        ],
        tip: '两笔之间必须抬笔，不然会连出一条横线。'
      },
      {
        t: '写一句安慰话',
        p: [
          '画完叉，跳到左上角写 <b><code>"没中，再来一次"</code></b>。',
          '<b>为什么加「再来一次」？</b>因为这句话有鼓励作用 —— 输了不代表结束。',
          '如果只写「没中」，会让人觉得扫兴。',
          '<b>措辞也是设计的一部分。</b>'
        ],
        tip: '好的失败提示会让人想再玩一次。'
      },
      {
        t: '别忘了换回黑笔',
        p: [
          '写文字之前要 <b><code>color("black")</code></b>。',
          '不然文字会是灰色的（和叉一样），<b>对比度太低，看不清</b>。',
          '这是第 137 课那个坑的第二次出现 —— <b>画完图形要换回黑笔再写字。</b>',
          '<b>「画图形用彩色，写字用黑色」，记成习惯。</b>'
        ],
        tip: '每次 write 之前想一下：现在的颜色适合写字吗？'
      },
      {
        t: '五档画面终于齐了',
        p: [
          '<b>秀才</b> → 一颗星　<b>举人</b> → 两颗星　<b>探花</b> → 三颗星',
          '<b>状元</b> → 奖杯 + 五颗星　<b>没中</b> → 灰叉 + 安慰',
          '五档各有画面，<b>每一档都有明确反馈</b> —— 游戏才完整。',
          '<b>「每种结果都要有回应」是游戏设计的基本原则。</b>',
          '下一课把这些拼成一个完整的博饼程序。'
        ],
        tip: '好游戏不会让你「什么都没发生」。'
      }
    ]
  },

  walk: {
    lead: '这段程序十八行：画一个灰色粗叉，再写一句「没中，再来一次」。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.color("gray")\nturtle.width(6)\nturtle.pu()\nturtle.goto(-60, -40)\nturtle.pd()\nturtle.goto(60, 40)\nturtle.pu()\nturtle.goto(-60, 40)\nturtle.pd()\nturtle.goto(60, -40)\nturtle.pu()\nturtle.goto(-150, 100)\nturtle.pd()\nturtle.color("black")\nturtle.write("没中，再来一次")\nturtle.done()',
        note: '<b>设置 → 第一笔 → 抬笔 → 第二笔 → 写字</b>。'
      },
      {
        t: '第 2~6 行：灰色粗笔，跳到起点',
        code: 'turtle.color("gray")\nturtle.width(6)\nturtle.pu()\nturtle.goto(-60, -40)\nturtle.pd()',
        note: '<b>灰色 + 6 号粗</b>，抬笔跳到左下角 (-60, -40)，落笔准备第一笔。'
      },
      {
        t: '第 7~11 行：两笔，中间抬笔',
        code: 'turtle.goto(60, 40)\nturtle.pu()\nturtle.goto(-60, 40)\nturtle.pd()\nturtle.goto(60, -40)',
        note: '<b>第一笔 ↗ 到右上，然后抬笔跳到左上，第二笔 ↘ 到右下。</b>中间那句 <code>pu()</code> 不能删。'
      },
      {
        t: '这一段：跳到左上角，换黑笔 ／ 最后两行：写安慰话',
        code: 'turtle.pu()\nturtle.goto(-150, 100)\nturtle.pd()\nturtle.color("black")\nturtle.write("没中，再来一次")\nturtle.done()',
        note: '<b>抬笔跳到左上角</b>（写字的固定位置），再<b>换回黑色</b> —— 不然文字是灰的看不清。<br><br><b>写一句带鼓励的话</b>，不是冷冰冰的「没中」。'
      }
    ]
  },

  tf: [
    { q: '没中也要有画面。', a: true, why: '不然玩家不知道结束了。' },
    { q: '画个灰色叉表示没中。', a: true, why: '灰色代表没中。' },
    { q: '线宽用 <code>width(6)</code>。', a: true, why: '加粗更明显。' },
    { q: '跳之前要抬笔。', a: true, why: '不抬会拖线。' },
    { q: '可以写一句「没中，再来一次」。', a: true, why: '安慰一下。' },
    { q: '没中什么都不用画。', a: false, why: '要有画面。' },
    { q: '没中应该画金星。', a: false, why: '金星是中奖的画法。' },
    { q: '抬笔后 <code>goto</code> 会画线。', a: false, why: '抬笔不画线。' },
    { q: '写字前必须落笔。', a: false, why: 'write 不受抬笔落笔影响。' },
    { q: '灰色不能用 <code>color("gray")</code> 设。', a: false, why: '就是用它设的。' }
  ],

  mc: [
    { q: '没中要画什么？',
      opts: ['灰色叉', '金星'], a: 0, why: '灰叉。' },
    { q: '线宽用哪个？',
      opts: ['<code>width</code>', '<code>color</code>'], a: 0, why: 'width 加粗。' },
    { q: '跳之前要做什么？',
      opts: ['抬笔', '落笔'], a: 0, why: '不抬会拖线。' },
    { q: '可以写什么话？',
      opts: ['没中，再来一次', '状元'], a: 0, why: '安慰一句。' },
    { q: '灰色怎么设？',
      opts: ['<code>color("gray")</code>', '<code>width("gray")</code>'], a: 0, why: 'color 设色。' },
    { q: '没中什么都不用画吗？',
      opts: ['是', '不是'], a: 1, why: '要有画面。' },
    { q: '抬笔后 <code>goto</code> 会画线吗？',
      opts: ['会', '不会'], a: 1, why: '不会。' },
    { q: '写字前必须落笔吗？',
      opts: ['要', '不用'], a: 1, why: 'write 不看抬笔落笔。' },
    { q: '叉由几条线组成？',
      opts: ['两条', '一条'], a: 0, why: '两条斜线。' },
    { q: '写字的字号能指定吗？',
      opts: ['不能', '能'], a: 1, why: '能。' }
  ],

  fill: [
    { ask: '从 -60 开始',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, -40)\nturtle.pd()',
      answers: ['-60'], hint: '负数，带减号' },
    { ask: '画到 60',
      code: 'import turtle\nturtle.goto(-60, -40)\nturtle.goto(____, 40)',
      answers: ['60'], hint: '正数' },
    { ask: '用灰色',
      code: 'import turtle\nturtle.color("____")\nturtle.width(6)',
      answers: ['gray'], hint: '只要引号里的字' },
    { ask: '6 号粗',
      code: 'import turtle\nturtle.color("gray")\nturtle.width(____)',
      answers: ['6'], hint: '题目里写的 6' },
    { ask: '跳之前抬笔',
      code: 'import turtle\nturtle.____()\nturtle.goto(-60, -40)\nturtle.pd()',
      answers: ['pu'], hint: '抬笔的两个字母' },
    { ask: '屏幕出现 没中，再来一次',
      code: 'import turtle\nturtle.write("____")\nturtle.done()',
      answers: ['没中，再来一次'], hint: '连逗号一起写' },
    { ask: '字写在 -150',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, 100)\nturtle.write("没中，再来一次")\nturtle.done()',
      answers: ['-150'], hint: '负数，带减号' },
    { ask: '字居中',
      code: 'import turtle\nturtle.write("没中", align="____")\nturtle.done()',
      answers: ['center'], hint: '六个字母' },
    { ask: '用 30 号字',
      code: 'import turtle\nturtle.write("没中", font=("Arial", ____))\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' },
    { ask: '写之前落笔',
      code: 'import turtle\nturtle.pu()\nturtle.goto(-150, 100)\nturtle.____()\nturtle.write("没中")\nturtle.done()',
      answers: ['pd'], hint: '落笔的两个字母' }
  ],

  program: {
    title: '没中：画个灰叉，写一句「没中，再来一次」',
    note: '点执行会画一个灰色粗叉，然后在左上方写出安慰的话。\n两笔之间一定要抬笔 —— 删掉中间那句 pu() 试试，两条斜线会被一条横线连起来。',
    code: 'import turtle\nturtle.color("gray")\nturtle.width(6)\nturtle.pu()\nturtle.goto(-60, -40)\nturtle.pd()\nturtle.goto(60, 40)\nturtle.pu()\nturtle.goto(-60, 40)\nturtle.pd()\nturtle.goto(60, -40)\nturtle.pu()\nturtle.goto(-150, 100)\nturtle.pd()\nturtle.color("black")\nturtle.write("没中，再来一次")\nturtle.done()'
  }
};
