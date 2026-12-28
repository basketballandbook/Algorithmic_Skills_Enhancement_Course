/* 游戏篇 第 37 课 · 猜数字（限五次机会） —— 全局第 97 课 */
window.LESSON_97 = {
  id: 'L97',
  g: 97,
  no: '游戏篇 第 37 课',
  title: '猜数字（限五次机会）',
  desc: 'while + break + win 标记',
  animal: 'coralseal',

  teach: {
    pages: [
      {
        t: '一直猜太宽容了',
        p: [
          '第 96 课是「猜不对就一直猜」—— 理论上可以猜一百次。',
          '太宽容了，没有紧张感。',
          '这一课改成<b>只给五次</b>：五次没中就输了。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <g>
        <circle cx="50" cy="46" r="14" fill="#9ad863" stroke="#4f8f2f" stroke-width="2.5"/>
        <circle cx="90" cy="46" r="14" fill="#9ad863" stroke="#4f8f2f" stroke-width="2.5"/>
        <circle cx="130" cy="46" r="14" fill="#9ad863" stroke="#4f8f2f" stroke-width="2.5"/>
        <circle cx="170" cy="46" r="14" fill="#fff" stroke="#9ad863" stroke-width="2.5" stroke-dasharray="4 3"/>
        <circle cx="210" cy="46" r="14" fill="#fff" stroke="#9ad863" stroke-width="2.5" stroke-dasharray="4 3"/>
      </g>
      <text x="50" y="94" font-size="10" font-weight="700" fill="#78907c">用掉 3 次</text>
      <text x="164" y="94" font-size="10" font-weight="700" fill="#b0bfb4">剩 2 次</text>
    </svg>`,
        note: '五次机会，用一次少一次'
      },
      {
        t: '写法：while ci < 5:',
        p: [
          '<b><code>while ci &lt; 5:</code></b> —— 次数还没到 5 就继续。',
          '循环里每轮 <code>ci = ci + 1</code>。',
          '于是 ci 变成 0、1、2、3、4，第五轮之后 ci 到 5，循环停。',
          '<b>这次的控制条件是「次数」，不是「猜对没」。</b>'
        ],
        tip: '和第 96 课的 while g != n 换了个控制目标。'
      },
      {
        t: '猜中了怎么办：break',
        p: [
          '五次机会是<b>上限</b>，不是「必须猜五次」。',
          '猜中就要<b>立刻跳出循环</b>，别再问了 —— 用 <code>break</code>。',
          '不写 break 的话，猜中了它还会继续问，只是每次都「猜对啦」，很怪。',
          '<b>break = 提前下班，后面的圈数不干了。</b>'
        ],
        tip: '这是第 49 课学的 break，第一次用在真实游戏里。'
      },
      {
        t: 'win 小旗子：记住有没有赢过',
        p: [
          '循环结束后，怎么知道「是猜中了跳出来的」还是「五次用完了」？',
          '用一个小旗子 <b><code>win = 0</code></b>，猜中时改成 <b><code>win = 1</code></b>。',
          '循环结束后判断 <b><code>if win == 0:</code></b> —— 还是 0，说明<b>一次都没猜中</b>。',
          '<b>这叫「状态标记」，是游戏里最常用的技巧之一。</b>'
        ],
        tip: '小旗子一开始是 0，赢了才立起来变 1。'
      },
      {
        t: '为什么不用 else 判断',
        p: [
          '你可能会想：能不能用 <code>while...else</code> 直接判断「循环是不是正常结束」？',
          'Python 确实有这种写法，但<b>小孩子很难理解</b>。',
          '用 <code>win</code> 小旗子更直白：<b>「赢了没？看旗子立起来没。」</b>',
          '这一招后面第 133 课（密码锁）还会再用一次。'
        ],
        tip: '能用简单办法，就别用巧办法。'
      },
      {
        t: '跳出来了之后呢',
        p: [
          '不管怎么出来的（break 或者次数用完），循环后面的代码都会执行。',
          '所以 <code>if win == 0:</code> 这一段，<b>只在「输了」的时候打印</b>。',
          '赢了的话，猜中那一下已经打过「猜对啦」了，不需要再打。',
          '<b>收尾逻辑要想清楚：什么时候该说、什么时候不该说。</b>'
        ],
        tip: '收尾信息要「只说一次」，别重复也别漏。'
      }
    ]
  },

  walk: {
    lead: '这段程序十九行：最多五次机会，猜中立刻停，五次用完就告诉你答案。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import random\nn = random.randint(1, 20)\nci = 0\nwin = 0\nwhile ci < 5:\n    g = int(input("猜一个 1 到 20 的数："))\n    ci = ci + 1\n    if g == n:\n        print("猜对啦！你用了", ci, "次")\n        win = 1\n        break\n    elif g > n:\n        print("猜大了")\n    else:\n        print("猜小了")\nif win == 0:\n    print("五次用完了，答案是", n)',
        note: '<b>两个盒子（ci、win）+ 循环 + 收尾判断</b>。'
      },
      {
        t: '第 3~5 行：两个盒子，一个循环头',
        code: 'ci = 0\nwin = 0\nwhile ci < 5:',
        note: '<b>ci 数用了几次、win 记有没有赢</b>。条件 <code>ci &lt; 5</code> 表示「还没到五次」就继续。'
      },
      {
        t: '第 6~8 行：问一次，次数加一',
        code: '    g = int(input("猜一个 1 到 20 的数："))\n    ci = ci + 1',
        note: '每轮重新问一次，并把 ci 加一。<b>注意 ci 加一的位置：在判断之前加</b>，这样「猜对啦，你用了 N 次」的 N 才对。'
      },
      {
        t: '这一段：猜中就收工 ／ 最后两行：输了才说答案',
        code: '    if g == n:\n        print("猜对啦！你用了", ci, "次")\n        win = 1\n        break\n    elif g > n:\n        print("猜大了")\n    else:\n        print("猜小了")\nif win == 0:\n    print("五次用完了，答案是", n)',
        note: '<b>三件事：报告、立旗子、跳出。</b><code>break</code> 让后面的机会全部作废 —— 这就是「猜中就别再问」。<br><br>这两行<b>没缩进</b>，在循环外面。<code>win</code> 还是 0 说明一次都没中 —— <b>这时候才告诉答案</b>。'
      }
    ]
  },

  tf: [
    { q: '限五次就用 <code>while ci &lt; 5</code>。', a: true,
      why: '少于 5 就继续。' },
    { q: '猜中要 <code>break</code>，不然还会继续问。', a: true,
      why: 'break 立刻跳出。' },
    { q: '<code>win = 1</code> 用来记“赢了”。', a: true,
      why: '小旗子标记。' },
    { q: '次数一开始是 0。', a: true,
      why: '从零开始数。' },
    { q: '没赢才说机会用完，用 <code>if win == 0</code>。', a: true,
      why: '一次都没中。' },
    { q: '<code>while ci &lt; 5</code> 会执行 6 次。', a: false,
      why: '是 5 次（0、1、2、3、4）。' },
    { q: '猜中了用 <code>continue</code> 也能跳出循环。', a: false,
      why: 'continue 只是跳过这一轮，要用 break。' },
    { q: '五次的限制靠计数器控制。', a: true,
      why: 'ci 数到 5 就停。' },
    { q: '没猜中就不用告诉答案了。', a: false,
      why: '要告诉，玩的人才有反馈。' },
    { q: '<code>ci = ci + 1</code> 写在循环外面。', a: false,
      why: '要写在循环里，每猜一次加一。' }
  ],

  mc: [
    { q: '限五次用哪个条件？',
      opts: ['<code>ci &lt; 5</code>', '<code>ci &lt; 6</code>'], a: 0,
      why: '不到 5 就继续。' },
    { q: '猜中后要做什么？',
      opts: ['<code>continue</code>', '<code>break</code>'], a: 1,
      why: 'break 才跳出。' },
    { q: '计数器一开始是几？',
      opts: ['<code>0</code>', '<code>1</code>'], a: 0,
      why: '从 0 开始。' },
    { q: '<code>while ci &lt; 5</code> 执行几次？',
      opts: ['6 次', '5 次'], a: 1,
      why: '5 次。' },
    { q: '猜中了怎么记？',
      opts: ['<code>win = 0</code>', '<code>win = 1</code>'], a: 1,
      why: '1 表示赢了。' },
    { q: '没赢怎么判断？',
      opts: ['<code>if win == 0</code>', '<code>if win == 1</code>'], a: 0,
      why: '0 表示没赢。' },
    { q: '<code>continue</code> 能跳出循环吗？',
      opts: ['能', '不能'], a: 1,
      why: '它只跳过这一轮。' },
    { q: '<code>ci = ci + 1</code> 写在哪？',
      opts: ['循环里', '循环外'], a: 0,
      why: '每猜一次加一。' },
    { q: '没猜中要告诉答案吗？',
      opts: ['不要', '要'], a: 1,
      why: '要告诉。' },
    { q: 'break 和 continue 谁真正跳出循环？',
      opts: ['<code>break</code>', '<code>continue</code>'], a: 0,
      why: 'break。' }
  ],

  fill: [
    { ask: '不到五次就继续',
      code: 'import random\nn = random.randint(1, 20)\nci = 0\nwhile ci ____ 5:\n    g = int(input("猜一个："))\n    ci = ci + 1',
      answers: ['<'], hint: '一个符号：小于号' },
    { ask: '猜中了就别再问',
      code: 'import random\nn = random.randint(1, 20)\nci = 0\nwhile ci < 5:\n    g = int(input("猜一个："))\n    ci = ci + 1\n    if g == n:\n        ____',
      answers: ['break'], hint: '五个字母，跳出循环' },
    { ask: '猜中了把 win 改成 1',
      code: 'import random\nn = random.randint(1, 20)\nwin = 0\nci = 0\nwhile ci < 5:\n    g = int(input("猜一个："))\n    ci = ci + 1\n    if g == n:\n        win = ____\n        break',
      answers: ['1'], hint: '赢写成几' },
    { ask: '一开始 win 是 0',
      code: 'import random\nn = random.randint(1, 20)\nwin = ____\nci = 0\nwhile ci < 5:\n    g = int(input("猜一个："))',
      answers: ['0'], hint: '一开始赢了吗' },
    { ask: '没赢才说机会用完了',
      code: 'import random\nn = random.randint(1, 20)\nwin = 0\nif win ____ 0:\n    print("机会用完了，答案是", n)',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '猜一次加一次',
      code: 'import random\nn = random.randint(1, 20)\nci = 0\nwhile ci < 5:\n    g = int(input("猜一个："))\n    ci = ci + ____',
      answers: ['1'], hint: '加多少' },
    { ask: '次数一开始是 0',
      code: 'import random\nn = random.randint(1, 20)\nci = ____\nwhile ci < 5:\n    g = int(input("猜一个："))\n    ci = ci + 1',
      answers: ['0'], hint: '从几开始数' },
    { ask: '只给三次',
      code: 'import random\nn = random.randint(1, 20)\nci = 0\nwhile ci < ____:\n    g = int(input("猜一个："))\n    ci = ci + 1',
      answers: ['3'], hint: '给几次' },
    { ask: '给十次',
      code: 'import random\nn = random.randint(1, 20)\nci = 0\nwhile ci < ____:\n    g = int(input("猜一个："))\n    ci = ci + 1',
      answers: ['10'], hint: '给几次' },
    { ask: '屏幕出现 你用了 几 次',
      code: 'import random\nn = random.randint(1, 20)\nci = 0\nprint("你用了", ____, "次")',
      answers: ['ci'], hint: '计数器叫什么' }
  ],

  program: {
    title: '五次机会，猜 1 到 20',
    note: '点执行会最多问你五次（答案在 1 到 20 之间）。猜中了立刻停（break，后面的机会不要了）；五次都没中就告诉你答案。\n注意 win 这个“小旗子”：它记住你有没有赢过。',
    inputs: ['5', '10', '15', '18', '20'],
    code: 'import random\nn = random.randint(1, 20)\nci = 0\nwin = 0\nwhile ci < 5:\n    g = int(input("猜一个 1 到 20 的数："))\n    ci = ci + 1\n    if g == n:\n        print("猜对啦！你用了", ci, "次")\n        win = 1\n        break\n    elif g > n:\n        print("猜大了")\n    else:\n        print("猜小了")\nif win == 0:\n    print("五次用完了，答案是", n)\n'
  }
};
