/* 游戏篇 第 39 课 · 猜拳（石头剪刀布） —— 全局第 99 课 */
window.LESSON_99 = {
  id: 'L99',
  g: 99,
  no: '游戏篇 第 39 课',
  title: '猜拳（石头剪刀布）',
  desc: 'and / or 组合判断',
  animal: 'mintmouse',

  teach: {
    pages: [
      {
        t: '石头剪刀布：三种手势三种结果',
        p: [
          '猜数字是「比大小」，猜拳是「比谁赢」。',
          '电脑抽 <b><code>c = random.randint(1, 3)</code></b>：',
          '<b>1 石头、2 剪刀、3 布</b>　你出的用 <code>u = int(input(...))</code> 收。',
          '然后判断谁赢 —— 这次规则是「<b>循环相克</b>」，不是比大小。'
        ],
        demo: `<svg viewBox="0 0 320 106">
      <circle cx="70" cy="46" r="26" fill="#eef6e9" stroke="#5fb84a" stroke-width="3"/>
      <text x="58" y="52" font-size="13" font-weight="900" fill="#3f8a2f">石头</text>
      <circle cx="160" cy="46" r="26" fill="#eef6e9" stroke="#5fb84a" stroke-width="3"/>
      <text x="148" y="52" font-size="13" font-weight="900" fill="#3f8a2f">剪刀</text>
      <circle cx="250" cy="46" r="26" fill="#eef6e9" stroke="#5fb84a" stroke-width="3"/>
      <text x="242" y="52" font-size="13" font-weight="900" fill="#3f8a2f">布</text>
      <g stroke="#c03a34" stroke-width="2.5" fill="none" marker-end="url(#a99)">
        <path d="M96 32 Q115 14 134 32"/><path d="M186 32 Q205 14 224 32"/>
      </g>
      <defs><marker id="a99" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
        <path d="M0 0 L7 3.5 L0 7 Z" fill="#c03a34"/></marker></defs>
      <text x="16" y="96" font-size="10" font-weight="700" fill="#c03a34">石头→剪刀→布→石头（绕一圈）</text>
    </svg>`,
        note: '三种手势循环相克'
      },
      {
        t: '第一步：电脑出拳，翻成文字',
        p: [
          '抽一个 1~3，然后用 if / elif / else 说出它是什么：',
          '<code>if c == 1: print("电脑出：石头")</code> …',
          '这一步不是必须的，但<b>能让玩家看懂</b> —— 不然只显示「电脑出：2」，谁知道 2 是什么？',
          '<b>「把内部编号翻成人话」是界面设计的基本功。</b>'
        ],
        tip: '编号给人看没用，翻成名字才有意义。'
      },
      {
        t: '平局：u == c',
        p: [
          '最简单的情况：<b>两人出的一样，平局</b>。',
          '<code>if u == c:</code> → <code>print("平局")</code>',
          '所以判断顺序是：<b>先看平局，再看输赢</b>。',
          '因为平局最特殊（既不是赢也不是输），先排除掉，后面就好判断了。'
        ],
        tip: '先处理「特殊情况」，再处理一般情况。'
      },
      {
        t: '赢：三种情况用 or 连起来',
        p: [
          '赢的情况有三种：',
          '<b>石头赢剪刀</b>（u=1, c=2）　<b>剪刀赢布</b>（u=2, c=3）　<b>布赢石头</b>（u=3, c=1）',
          '每一种都是「两个条件同时成立」，所以用 <b><code>and</code></b>：',
          '<code>(u == 1 and c == 2) or (u == 2 and c == 3) or (u == 3 and c == 1)</code>',
          '<b>and 连一对，or 连三种。</b>'
        ],
        tip: '括号很重要 —— 用括号把每对括起来，一眼就看懂。'
      },
      {
        t: '剩下的就是输',
        p: [
          '不是平局、也不是赢 —— <b>那只能是输</b>。',
          '所以用 <code>else:</code> 兜底，不用再写一遍条件。',
          '这样三条路覆盖所有情况：<b>平 / 赢 / 输</b>，一种不漏。',
          '<b>「剩下的必然是什么」，就交给 else</b> —— 这条规律在猜数字那课也用过。'
        ],
        tip: 'else 兜底，能保证「一定有结果」。'
      },
      {
        t: '为什么这课不能比大小',
        p: [
          '猜数字可以 <code>g &gt; n</code>，因为数字有大小。',
          '猜拳的石头剪刀布<b>没有大小</b> —— 谁说石头比剪刀「大」？',
          '它们的关系是<b>「循环相克」</b>：石头赢剪刀、剪刀赢布、布赢石头。',
          '<b>所以只能一条条列出来，不能用一个 &gt; 解决。</b>',
          '这就是为什么这课的判断写这么长。'
        ],
        tip: '不是所有规则都能用大小表示，有的只能列出来。'
      }
    ]
  },

  walk: {
    lead: '这段程序十六行：电脑出拳、翻成文字，你出拳，然后判断平/赢/输。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nc = random.randint(1, 3)\nif c == 1:\n    print("电脑出：石头")\nelif c == 2:\n    print("电脑出：剪刀")\nelse:\n    print("电脑出：布")\nu = int(input("你出（1石头 2剪刀 3布）："))\nif u == c:\n    print("平局")\nelif (u == 1 and c == 2) or (u == 2 and c == 3) or (u == 3 and c == 1):\n    print("你赢了！")\nelse:\n    print("你输了")',
        note: '<b>电脑出拳 → 翻译 → 你出拳 → 判断</b>。'
      },
      {
        t: '第 2~8 行：电脑出拳并翻译',
        code: 'c = random.randint(1, 3)\nif c == 1:\n    print("电脑出：石头")',
        note: '抽 1~3，然后用 if/elif/else <b>把编号翻成人话</b>。三步一一对应。'
      },
      {
        t: '第 9~11 行：你出拳，先判平局',
        code: 'u = int(input("你出（1石头 2剪刀 3布）："))\nif u == c:\n    print("平局")',
        note: '<code>int(input())</code> 收你的选择（要套 int，因为要和数字比）。<b>先判断平局</b> —— 最特殊的情况先排除。'
      },
      {
        t: '这一段：第 12、13 行：赢的三种情况 ／ 最后两行：剩下的就是输',
        code: 'elif (u == 1 and c == 2) or (u == 2 and c == 3) or (u == 3 and c == 1):\n    print("你赢了！")\nelse:\n    print("你输了")',
        note: '<b>三对括号，各是一组「你赢」的组合</b>：石头赢剪刀、剪刀赢布、布赢石头。用 or 连起来 —— <b>中任意一组就赢。</b><br><br>不是平、也不是赢 → <b>只能是输</b>。用 else 兜底，三条路覆盖全部情况。'
      }
    ]
  },

  tf: [
    { q: '猜拳用 <code>randint(1, 3)</code>，1 石头、2 剪刀、3 布。', a: true,
      why: '三种手势。' },
    { q: '你出的用 <code>int(input(...))</code> 收。', a: true,
      why: '你输入 1/2/3。' },
    { q: '一样就是平局。', a: true,
      why: 'u == c。' },
    { q: '石头赢剪刀。', a: true,
      why: '1 赢 2。' },
    { q: '剪刀赢布。', a: true,
      why: '2 赢 3。' },
    { q: '布输给石头。', a: false,
      why: '布赢石头（3 赢 1）。' },
    { q: '判断输赢要用 <code>and</code> 把两个条件连起来。', a: true,
      why: '既要你出什么、又要电脑出什么。' },
    { q: '一样的时候是有人赢。', a: false,
      why: '一样是平局。' },
    { q: '石头赢布。', a: false,
      why: '石头输给布。' },
    { q: '猜拳只需要一个条件就能判断输赢。', a: false,
      why: '要同时看你和电脑出的。' }
  ],

  mc: [
    { q: '电脑出拳怎么抽？',
      opts: ['<code>randint(1, 3)</code>', '<code>randint(1, 6)</code>'], a: 0,
      why: '三种手势。' },
    { q: '1 代表什么？',
      opts: ['剪刀', '石头'], a: 1,
      why: '1 是石头。' },
    { q: '一样的时候是什么？',
      opts: ['平局', '你赢'], a: 0,
      why: '一样是平局。' },
    { q: '石头赢什么？',
      opts: ['布', '剪刀'], a: 1,
      why: '石头赢剪刀。' },
    { q: '判断输赢要用什么连两个条件？',
      opts: ['<code>and</code>', '<code>or</code> 就行'], a: 0,
      why: 'and 表示“同时”。' },
    { q: '布赢石头吗？',
      opts: ['输', '赢'], a: 1,
      why: '布赢石头。' },
    { q: '你出的怎么收？',
      opts: ['<code>int(input(...))</code>', '<code>randint</code>'], a: 0,
      why: '你输入。' },
    { q: '平局是谁赢？',
      opts: ['没人赢', '你赢'], a: 0,
      why: '平局没输赢。' },
    { q: '猜拳只有一个条件就能判断吗？',
      opts: ['能', '不能'], a: 1,
      why: '要看双方。' },
    { q: '剪刀赢什么？',
      opts: ['布', '石头'], a: 0,
      why: '剪刀赢布。' }
  ],

  fill: [
    { ask: '抽 1 到 3',
      code: 'import random\nc = random.randint(1, ____)\nprint(c)',
      answers: ['3'], hint: '三种手势' },
    { ask: '1 是石头',
      code: 'import random\nc = random.randint(1, 3)\nif c == ____:\n    print("石头")',
      answers: ['1'], hint: '石头是几号' },
    { ask: '2 是剪刀',
      code: 'import random\nc = random.randint(1, 3)\nif c == 1:\n    print("石头")\nelif c == ____:\n    print("剪刀")',
      answers: ['2'], hint: '剪刀是几号' },
    { ask: '不是 1 也不是 2 就是布',
      code: 'import random\nc = random.randint(1, 3)\nif c == 1:\n    print("石头")\nelif c == 2:\n    print("剪刀")\n____:\n    print("布")',
      answers: ['else'], hint: '剩下的情况' },
    { ask: '收一个整数',
      code: 'import random\nu = ____(input("你出："))',
      answers: ['int'], hint: '变成整数的那个词' },
    { ask: '一样就是平局',
      code: 'import random\nc = random.randint(1, 3)\nu = int(input("你出："))\nif u ____ c:\n    print("平局")',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '你出 1，电脑出 2',
      code: 'import random\nc = random.randint(1, 3)\nu = int(input("你出："))\nif u == 1 ____ c == 2:\n    print("你赢了")',
      answers: ['and'], hint: '三个字母，连接两个条件' },
    { ask: '你出 2，电脑出 3',
      code: 'import random\nc = random.randint(1, 3)\nu = int(input("你出："))\nif u == ____ and c == 3:\n    print("你赢了")',
      answers: ['2'], hint: '剪刀是几号' },
    { ask: '你出 3，电脑出 1',
      code: 'import random\nc = random.randint(1, 3)\nu = int(input("你出："))\nif u == 3 and c == ____:\n    print("你赢了")',
      answers: ['1'], hint: '石头是几号' },
    { ask: '两个条件都要成立',
      code: 'import random\nc = random.randint(1, 3)\nu = int(input("你出："))\nif u == 1 ____ c == 2:\n    print("你赢了")\nelse:\n    print("你输了")',
      answers: ['and'], hint: '三个字母' }
  ],

  program: {
    title: '石头剪刀布：你出 1、2 或 3',
    note: '点执行先看电脑出了什么，再问你出什么（1 石头、2 剪刀、3 布）。你会看到平局 / 你赢了 / 你输了三种结果之一。多跑几次，各种结果都能遇到。',
    inputs: ['1'],
    code: 'import random\nc = random.randint(1, 3)\nif c == 1:\n    print("电脑出：石头")\nelif c == 2:\n    print("电脑出：剪刀")\nelse:\n    print("电脑出：布")\nu = int(input("你出（1石头 2剪刀 3布）："))\nif u == c:\n    print("平局")\nelif (u == 1 and c == 2) or (u == 2 and c == 3) or (u == 3 and c == 1):\n    print("你赢了！")\nelse:\n    print("你输了")\n'
  }
};
