/* 进阶篇 第 14 课 · 玩完了，画个大奖杯 —— 全局第 134 课 */
window.LESSON_134 = {
  id: 'L134',
  g: 134,
  no: '进阶篇 第 14 课',
  title: '玩完了，画个大奖杯',
  desc: 'total / 填色奖杯',
  animal: 'iceduck',

  teach: {
    pages: [
      {
        t: '五题答完，来个大奖杯',
        p: [
          '答题游戏玩到最后，得有个「结束 + 奖励」。',
          '这一课做：<b>答完五题，画一个金色大奖杯。</b>',
          '需要两个盒子：<b>一局几题（total）</b>、<b>已经出到第几题（done）</b>。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <g transform="translate(160,54)">
        <path d="M-38 -34 H38 V-6 C38 22 18 40 0 40 C-18 40 -38 22 -38 -6 Z"
              fill="#ffd84d" stroke="#e8a600" stroke-width="4" stroke-linejoin="round"/>
        <path d="M-38 -28 C-58 -28 -58 6 -34 6" fill="none" stroke="#e8a600" stroke-width="4"/>
        <path d="M38 -28 C58 -28 58 6 34 6" fill="none" stroke="#e8a600" stroke-width="4"/>
        <rect x="-10" y="40" width="20" height="14" fill="#e8a600"/>
        <rect x="-26" y="54" width="52" height="10" rx="3" fill="#e8a600"/>
      </g>
      <text x="24" y="106" font-size="10" font-weight="800" fill="#b37f00">五题答完，发奖杯</text>
    </svg>`,
        note: '题数到了就画奖杯'
      },
      {
        t: '两个盒子：total 和 done',
        p: [
          '<b><code>total = 5</code></b> —— 一局一共几题（写死的）',
          '<b><code>done = 0</code></b> —— 已经出到第几题（会变的）',
          '每出一题，done 加一。',
          '<b>当 done 到了 total，就说明题做完了。</b>'
        ],
        tip: '「总数 + 已完成」是一对经典组合（第 48 课那个「目标 + 进度」）。'
      },
      {
        t: '写法：if done >= total',
        p: [
          '<b><code>if done &gt;= total:</code></b> → 画奖杯 → <b><code>return</code></b>',
          '注意是 <b><code>&gt;=</code></b> 不是 <code>==</code> —— 用大于等于更安全。',
          '为什么？万一 done 因为某种原因超过 total，用 == 就<b>永远不成立</b>，奖杯永远出不来。',
          '<b>「到点就停」的判断，一律用 &gt;=。</b>'
        ],
        tip: '这是第 136 课「第一档用 >=」的同一条经验。'
      },
      {
        t: 'return 让出题停下来',
        p: [
          '画完奖杯后 <b><code>return</code></b> —— 直接结束函数。',
          '后面那句 <code>done = done + 1</code> 和 <code>print("这是第 N 题")</code> 都不执行了。',
          '所以<b>之后无论怎么按空格，都不会再出题</b> —— 一局结束了。',
          '<b>这就是「用 return 结束游戏」。</b>'
        ],
        tip: 'return 不只能交回结果，还能「提前结束流程」。'
      },
      {
        t: '奖杯怎么画：goto 连点 + 填色',
        p: [
          '<b><code>begin_fill()</code></b> 开始填',
          '<code>goto(-40, 60)</code> → <code>goto(40, 60)</code> → <code>goto(20, -20)</code> → <code>goto(-20, -20)</code> → <b>回到起点</b>',
          '<b><code>end_fill()</code></b> 结束填',
          '<b>五个点围成一个杯子形状，中间被金色填满。</b>',
          '<b>注意最后一定要 goto 回起点</b> —— 形状没闭合，填色会出问题。'
        ],
        tip: 'begin_fill 和 end_fill 必须成对；形状必须闭合。'
      },
      {
        t: '这一课在教什么',
        p: [
          '技术上就三样：<b>总数判断、return 结束、填色画奖杯。</b>',
          '但更重要的是<b>「一局」的概念</b>：',
          '<b>开始 → 玩若干题 → 结束 → 发奖励</b>',
          '这就是所有游戏的<b>一局生命周期</b>。以后做「再来一局」，只要把 done 清零、重新调 question() 就行。',
          '<b>想清楚「一局怎么开始、怎么结束」，游戏就有骨架了。</b>'
        ],
        tip: '「一局」是游戏设计的基本单位。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十六行：按空格出题，五题之后画奖杯并停止。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\ntotal = 5\ndone = 0\ndef trophy():\n    turtle.clear()\n    turtle.color("gold")\n    turtle.begin_fill()\n    turtle.pu()\n    turtle.goto(-40, 60)\n    turtle.pd()\n    turtle.goto(40, 60)\n    turtle.goto(20, -20)\n    turtle.goto(-20, -20)\n    turtle.goto(-40, 60)\n    turtle.end_fill()\ndef next_one():\n    global done\n    if done >= total:\n        print("五题答完，发奖杯！")\n        trophy()\n        return\n    done = done + 1\n    print("这是第", done, "题")\nnext_one()\nturtle.onkey(next_one, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>两个盒子 + 画奖杯的函数 + 出题的函数</b>。'
      },
      {
        t: '第 2、3 行：两个盒子',
        code: 'total = 5\ndone = 0',
        note: '<b>一局五题，已经出了 0 题。</b>一个写死不改，一个每轮加一。'
      },
      {
        t: '第 4~16 行：画奖杯',
        code: 'def trophy():\n    turtle.clear()\n    turtle.color("gold")\n    turtle.begin_fill()\n    turtle.pu()\n    turtle.goto(-40, 60)\n    turtle.pd()\n    turtle.goto(40, 60)\n    turtle.goto(20, -20)\n    turtle.goto(-20, -20)\n    turtle.goto(-40, 60)\n    turtle.end_fill()',
        note: '<b>清屏 → 金色 → 开始填 → 抬笔跳到起点 → 落笔 → 五个点围一圈 → 结束填。</b>最后 goto 回起点闭合形状。'
      },
      {
        t: '这一段：出题，到点就发奖杯 ／ 最后：先出第一题，再绑空格',
        code: 'def next_one():\n    global done\n    if done >= total:\n        print("五题答完，发奖杯！")\n        trophy()\n        return\n    done = done + 1\n    print("这是第", done, "题")\nnext_one()\nturtle.onkey(next_one, "space")\nturtle.listen()\nturtle.done()',
        note: '<b>已经五题了就画奖杯然后 return</b> —— 后面的「加一、报第几题」都不执行，<b>一局结束</b>。<br><br><b>先喊一次 next_one() 出第一题</b>，再绑空格。之后每按一次空格出一题，第五次之后画奖杯。'
      }
    ]
  },

  tf: [
    { q: '<code>total</code> 是这一局一共几题。', a: true, why: '总题数。' },
    { q: '题数到了用 <code>done &gt;= total</code> 判断。', a: true, why: '大于等于就到头了。' },
    { q: '结束之后要 <code>return</code>，别再出题。', a: true, why: '提前退出函数。' },
    { q: '出一题 <code>done</code> 要减一。', a: false, why: '要加一，数已经出了几题。' },
    { q: '奖杯用 <code>begin_fill</code> / <code>end_fill</code> 填色。', a: true, why: '成对使用。' },
    { q: '奖杯只能用绿色。', a: false, why: '想什么颜色都行，这一课用 gold。' },
    { q: '<code>begin_fill</code> 之后一定要 <code>end_fill</code>。', a: true, why: '不写填不上。' },
    { q: '不写 <code>end_fill</code> 也能填上色。', a: false, why: '填不上。' },
    { q: '<code>&gt;=</code> 和 <code>&gt;</code> 完全一样。', a: false, why: '>= 包含等于，> 不包含。' },
    { q: '奖杯只能用 <code>circle</code> 画。', a: false, why: '用 goto 连几个点画轮廓就行。' }
  ],

  mc: [
    { q: '<code>total</code> 是什么？',
      opts: ['一共几题', '得分'], a: 0, why: '总题数。' },
    { q: '题数到了用什么判断？',
      opts: ['<code>done &gt;= total</code>', '<code>done &gt; total</code>'], a: 0, why: '大于等于。' },
    { q: '结束之后要做什么？',
      opts: ['继续出题', '<code>return</code>'], a: 1, why: '提前退出。' },
    { q: '出一题 <code>done</code> 怎样？',
      opts: ['加一', '不变'], a: 0, why: '数出了几题。' },
    { q: '填色用哪一对？',
      opts: ['<code>begin_fill</code> / <code>end_fill</code>', '<code>color</code> / <code>width</code>'], a: 0, why: '成对填色。' },
    { q: '不写 <code>end_fill</code> 会怎样？',
      opts: ['正常', '填不上色'], a: 1, why: '填不上。' },
    { q: '<code>&gt;=</code> 和 <code>&gt;</code> 一样吗？',
      opts: ['一样', '不一样'], a: 1, why: '差别在等于。' },
    { q: '奖杯只能用绿色吗？',
      opts: ['是', '不是'], a: 1, why: '什么色都行。' },
    { q: '画奖杯能用 <code>goto</code> 吗？',
      opts: ['不能', '能'], a: 1, why: '能。' },
    { q: '<code>return</code> 在函数里的作用是什么？',
      opts: ['返回值', '提前结束函数'], a: 1, why: '回到调用处。' }
  ],

  fill: [
    { ask: 'total 是 5',
      code: 'import turtle\ntotal = ____\ndone = 0\nprint(total)',
      answers: ['5'], hint: '一共几题' },
    { ask: 'total 是 3',
      code: 'import turtle\ntotal = ____\ndone = 0\nprint(total)',
      answers: ['3'], hint: '一共几题' },
    { ask: '题数到了就结束',
      code: 'import turtle\ntotal = 5\ndone = 5\nif done ____ total:\n    print("结束")',
      answers: ['>='], hint: '两个符号：大于等于' },
    { ask: '结束之后别再出题',
      code: 'import turtle\ntotal = 5\ndone = 5\ndef next_one():\n    if done >= total:\n        ____\nturtle.done()',
      answers: ['return'], hint: '六个字母' },
    { ask: '出一题加一',
      code: 'import turtle\ndone = 0\ndef next_one():\n    global done\n    done = done + ____\nturtle.done()',
      answers: ['1'], hint: '加多少' },
    { ask: '从 (-40, 60) 开始',
      code: 'import turtle\nturtle.pu()\nturtle.goto(____, 60)\nturtle.pd()',
      answers: ['-40'], hint: '负数，带减号' },
    { ask: '画到 (40, 60)',
      code: 'import turtle\nturtle.goto(-40, 60)\nturtle.goto(____, 60)',
      answers: ['40'], hint: '正数' },
    { ask: '画到 (20, -20)',
      code: 'import turtle\nturtle.goto(40, 60)\nturtle.goto(____, -20)',
      answers: ['20'], hint: '正数' },
    { ask: '填上金色',
      code: 'import turtle\nturtle.color("____")\nturtle.begin_fill()\nturtle.end_fill()',
      answers: ['gold'], hint: '只要引号里的字' },
    { ask: '别少了这一句',
      code: 'import turtle\nturtle.begin_fill()\nturtle.fd(50)\nturtle.____()',
      answers: ['end_fill'], hint: '八个字母' }
  ],

  program: {
    title: '五题答完，画一个金色大奖杯',
    note: '执行后出现「空格」和 1 到 5 的按钮。连按五次空格把五题「答完」，第五次之后会画出一个金色奖杯 —— 之后再按也不会出题了。',
    code: 'import turtle\ntotal = 5\ndone = 0\ndef trophy():\n    turtle.clear()\n    turtle.color("gold")\n    turtle.begin_fill()\n    turtle.pu()\n    turtle.goto(-40, 60)\n    turtle.pd()\n    turtle.goto(40, 60)\n    turtle.goto(20, -20)\n    turtle.goto(-20, -20)\n    turtle.goto(-40, 60)\n    turtle.end_fill()\ndef next_one():\n    global done\n    if done >= total:\n        print("五题答完，发奖杯！")\n        trophy()\n        return\n    done = done + 1\n    print("这是第", done, "题")\nnext_one()\nturtle.onkey(next_one, "space")\nturtle.listen()\nturtle.done()'
  }
};
