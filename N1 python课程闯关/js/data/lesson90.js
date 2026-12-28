/* 游戏篇 第 30 课 · 抽卡片 —— 全局第 90 课 */
window.LESSON_90 = {
  id: 'L90',
  g: 90,
  no: '游戏篇 第 30 课',
  title: '抽卡片',
  desc: 'randint + if/elif/else',
  animal: 'bluefox',

  teach: {
    pages: [
      {
        t: '一叠卡片，随机抽一张',
        p: [
          '抽卡片比猜硬币复杂一点：卡有四张，每张还有名字和颜色。',
          '<b>怎么让电脑知道抽到的是哪张？</b>',
          '办法还是那个：<b>先给每张卡编个号。</b>'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <g>
        <rect x="26" y="24" width="60" height="60" rx="8" fill="#fff6cf" stroke="#e8a600" stroke-width="2.5"/>
        <text x="44" y="60" font-size="11" font-weight="900" fill="#b37f00">太阳</text>
        <text x="48" y="78" font-size="9" fill="#b37f00">1</text>
        <rect x="94" y="24" width="60" height="60" rx="8" fill="#eaf6fd" stroke="#a8d4ee" stroke-width="2.5"/>
        <text x="112" y="60" font-size="11" font-weight="900" fill="#2f78a8">月亮</text>
        <text x="116" y="78" font-size="9" fill="#2f78a8">2</text>
        <rect x="162" y="24" width="60" height="60" rx="8" fill="#f4eefc" stroke="#c9b4e8" stroke-width="2.5"/>
        <text x="180" y="60" font-size="11" font-weight="900" fill="#6b4fa0">星星</text>
        <text x="184" y="78" font-size="9" fill="#6b4fa0">3</text>
        <rect x="230" y="24" width="60" height="60" rx="8" fill="#f2f2f2" stroke="#c8c8c8" stroke-width="2.5"/>
        <text x="248" y="60" font-size="11" font-weight="900" fill="#6b6b6b">云朵</text>
        <text x="252" y="78" font-size="9" fill="#6b6b6b">4</text>
      </g>
      <text x="26" y="104" font-size="10.5" font-weight="700" fill="#78907c">每张卡一个编号，抽到编号就知道是哪张</text>
    </svg>`,
        note: '四张卡，四个编号'
      },
      {
        t: '第一步：给每张卡编号',
        p: [
          '<b>1 号</b>太阳　<b>2 号</b>月亮　<b>3 号</b>星星　<b>4 号</b>云朵',
          '编号和卡名的对应关系<b>是你自己定的</b>，但要「一直按这个来」。',
          '定了就不能中途换 —— 不然抽到 1 一会儿是太阳、一会儿是月亮，就乱套了。',
          '<b>先定规矩，再写代码。</b>'
        ],
        tip: '这种「编号 ↔ 名字」的表，写代码前先在纸上列好。'
      },
      {
        t: '第二步：抽编号',
        p: [
          '<b><code>n = random.randint(1, 4)</code></b>',
          '从 1 到 4 抽一个（两头都包含），<b>正好对应四张卡</b>。',
          '如果写成 <code>randint(1, 3)</code>，那 4 号卡永远抽不到；',
          '写成 <code>randint(1, 5)</code>，抽到 5 时就没有对应 —— <b>会掉进 else。</b>'
        ],
        tip: '范围写几，下面就得有几路对应。'
      },
      {
        t: '第三步：if 一路对应下去',
        p: [
          '<code>if n == 1:</code> → 说「太阳」、用橙色',
          '<code>elif n == 2:</code> → 说「月亮」、用蓝色',
          '<code>elif n == 3:</code> → 说「星星」、用紫色',
          '<code>else:</code> → 说「云朵」、用灰色',
          '<b>每一路里做的事可以有好几件</b>（这里两件：print 和 color）。'
        ],
        tip: '一个编号里能做多件事，全缩进在那一路下面。'
      },
      {
        t: '为什么最后用 else 而不是 elif n == 4',
        p: [
          '两种写法都行，但 <code>else</code> 更好：',
          '<b><code>elif n == 4:</code></b> —— 只有抽到 4 才执行；万一抽到别的（比如你改了范围），什么都不做。',
          '<b><code>else:</code></b> —— 兜住「剩下所有情况」，永远有回应。',
          '<b>兜底更安全</b>：程序不会出现「什么都不发生」的状态。'
        ],
        tip: '最后一路尽量用 else 兜底。'
      },
      {
        t: '和前面几课的关系',
        p: [
          '<b>猜硬币</b>（第 89 课）：两路 + else',
          '<b>换颜色</b>（第 73 课）：三路 + 归零',
          '<b>抽卡片</b>（这一课）：四路',
          '你会发现 <b>路数变多，写法不变</b> —— 全是「抽编号 → 一路对应」。',
          '这可能是整个课程里最通用的一个套路。'
        ],
        tip: '「抽编号 + 查表」是随机游戏的万能公式。'
      }
    ]
  },

  walk: {
    lead: '这段程序十九行：抽一个 1~4 的编号，说出卡名并选一个颜色，最后画个圆。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nimport turtle\nn = random.randint(1, 4)\nif n == 1:\n    print("抽到了：太阳")\n    turtle.color("orange")\nelif n == 2:\n    print("抽到了：月亮")\n    turtle.color("blue")\nelif n == 3:\n    print("抽到了：星星")\n    turtle.color("purple")\nelse:\n    print("抽到了：云朵")\n    turtle.color("gray")\nturtle.circle(40)\nturtle.done()',
        note: '<b>抽编号 → 四路对应 → 公共的画圆</b>，三段结构。'
      },
      {
        t: '第 3 行：抽编号',
        code: 'n = random.randint(1, 4)',
        note: '1~4，两头都包含，<b>正好对应四张卡</b>。'
      },
      {
        t: '第 4~6 行：第一路',
        code: 'if n == 1:\n    print("抽到了：太阳")\n    turtle.color("orange")',
        note: '抽到 1：说「太阳」、用橙色。<b>两件事都缩进在 if 下面。</b>'
      },
      {
        t: '这一段：剩下三路 ／ 最后两行：画圆，收尾',
        code: 'elif n == 2:\n    print("抽到了：月亮")\n    turtle.color("blue")\nelif n == 3:\n    print("抽到了：星星")\n    turtle.color("purple")\nelse:\n    print("抽到了：云朵")\n    turtle.color("gray")\nturtle.circle(40)\nturtle.done()',
        note: '2 号月亮（蓝），3 号星星（紫），<b>其他用 else 兜住云朵（灰）</b>。四路只走一条。<br><br>这句话<b>没缩进</b>，所以不管抽到哪张卡都会画圆 —— <b>只是颜色不同</b>。「分支决定颜色，画圆是公共动作」。'
      }
    ]
  },

  tf: [
    { q: '抽卡片就是先抽一个编号，再用 if 对应哪张卡。', a: true,
      why: '编号 + 对应。' },
    { q: '<code>randint(1, 4)</code> 能抽出 4 张不同的卡。', a: true,
      why: '四个编号。' },
    { q: '<code>elif</code> 可以写好几个。', a: true,
      why: '一张卡一条。' },
    { q: '抽到的编号不在 1 到 4 之间，就用 else 兜住。', a: true,
      why: 'else 管剩下的。' },
    { q: '抽卡片不需要 <code>import random</code>。', a: false,
      why: '要用 randint 就得导入。' },
    { q: '编号和卡名不用对应，随便写。', a: false,
      why: '接错了就抽错卡。' },
    { q: '<code>randint(1, 5)</code> 会抽到 0。', a: false,
      why: '最小是 1。' },
    { q: '每次抽到的卡可能不同。', a: true,
      why: '随机的。' },
    { q: '抽卡片只能有一张卡。', a: false,
      why: '想几张就几张。' },
    { q: '卡片的图案可以用 dot / circle / write 画出来。', a: true,
      why: '想怎么画都行。' }
  ],

  mc: [
    { q: '抽卡片的思路是什么？',
      opts: ['抽编号再对应卡名', '直接抽卡名'], a: 0,
      why: '抽编号再一一对应。' },
    { q: '<code>randint(1, 4)</code> 能抽到几张卡？',
      opts: ['3 张', '4 张'], a: 1,
      why: '四个编号。' },
    { q: '抽到编号之外的情况用哪个？',
      opts: ['<code>else</code>', '<code>elif</code>'], a: 0,
      why: 'else 兜底。' },
    { q: '抽卡片要 <code>import random</code> 吗？',
      opts: ['不要', '要'], a: 1,
      why: '要。' },
    { q: '<code>elif</code> 能写几个？',
      opts: ['只能一个', '想几个都行'], a: 1,
      why: '一张卡一条。' },
    { q: '编号和卡名不用对应吗？',
      opts: ['对', '错，要对应'], a: 1,
      why: '接错就抽错。' },
    { q: '<code>randint(1, 5)</code> 会抽到 0 吗？',
      opts: ['会', '不会'], a: 1,
      why: '最小 1。' },
    { q: '每次抽到的卡一样吗？',
      opts: ['一样', '可能不同'], a: 1,
      why: '随机的。' },
    { q: '卡片的图案能用什么画？',
      opts: ['circle / dot / write 都行', '只能用 print'], a: 0,
      why: '想怎么画都行。' },
    { q: '抽卡片和猜硬币的写法像吗？',
      opts: ['很像', '完全不同'], a: 0,
      why: '同一个套路。' }
  ],

  fill: [
    { ask: '抽 1 到 3',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['3'], hint: '到几为止' },
    { ask: '1 号卡是太阳',
      code: 'import random\nn = random.randint(1, 3)\nif n == 1:\n    print("____")',
      answers: ['太阳'], hint: '两个汉字' },
    { ask: '2 号卡是月亮（补上判断词）',
      code: 'import random\nn = random.randint(1, 3)\nif n == 1:\n    print("太阳")\n____ n == 2:\n    print("月亮")',
      answers: ['elif'], hint: '四个字母' },
    { ask: '剩下的都是星星',
      code: 'import random\nn = random.randint(1, 3)\nif n == 1:\n    print("太阳")\nelif n == 2:\n    print("月亮")\n____:\n    print("星星")',
      answers: ['else'], hint: '剩下的情况' },
    { ask: '用 randint 抽',
      code: 'import random\nn = random.____(1, 4)\nprint(n)',
      answers: ['randint'], hint: '七个字母' },
    { ask: '抽 1 到 5',
      code: 'import random\nn = random.randint(1, ____)\nprint(n)',
      answers: ['5'], hint: '到几为止' },
    { ask: '3 号卡是星星',
      code: 'import random\nn = random.randint(1, 4)\nif n == 1:\n    print("太阳")\nelif n == 2:\n    print("月亮")\nelif n == ____:\n    print("星星")',
      answers: ['3'], hint: '星星是几号' },
    { ask: '4 号卡是云朵',
      code: 'import random\nn = random.randint(1, 4)\nif n == 1:\n    print("太阳")\nelif n == 2:\n    print("月亮")\nelif n == 3:\n    print("星星")\nelif n == 4:\n    print("____")',
      answers: ['云朵'], hint: '两个汉字' },
    { ask: '屏幕出现 抽到了：太阳',
      code: 'import random\nn = random.randint(1, 4)\nif n == 1:\n    print("抽到了：", "____")',
      answers: ['太阳'], hint: '两个汉字' },
    { ask: '4 号卡也接上（补上判断词）',
      code: 'import random\nn = random.randint(1, 4)\nif n == 1:\n    print("太阳")\nelif n == 2:\n    print("月亮")\nelif n == 3:\n    print("星星")\nelif n == ____:\n    print("云朵")',
      answers: ['4'], hint: '云朵是几号' }
  ],

  program: {
    title: '抽一张卡：太阳 / 月亮 / 星星 / 云朵',
    note: '点执行抽一个 1 到 4 的编号，按编号说出卡片名字，还用不同颜色画一个圆代表那张卡。多跑几次，四张卡都能抽到。',
    code: 'import random\nimport turtle\nn = random.randint(1, 4)\nif n == 1:\n    print("抽到了：太阳")\n    turtle.color("orange")\nelif n == 2:\n    print("抽到了：月亮")\n    turtle.color("blue")\nelif n == 3:\n    print("抽到了：星星")\n    turtle.color("purple")\nelse:\n    print("抽到了：云朵")\n    turtle.color("gray")\nturtle.circle(40)\nturtle.done()'
  }
};
