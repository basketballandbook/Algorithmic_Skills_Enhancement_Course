/* 游戏篇 第 48 课 · 密码锁 —— 全局第 108 课 */
window.LESSON_108 = {
  id: 'L108',
  g: 108,
  no: '游戏篇 第 48 课',
  title: '密码锁',
  desc: '固定密码 + 三次机会',
  animal: 'goldchick',

  teach: {
    pages: [
      {
        t: '密码锁：固定密码 + 三次机会',
        p: [
          '这个程序的结构你<b>完全见过</b>：就是第 97 课「猜数字限五次」。',
          '只改了一处：<b>答案不是随机的，而是固定的</b>。',
          '这就是「换个数据，同一套骨架」—— 好程序都长这样。'
        ],
        demo: `<svg viewBox="0 0 320 114">
      <rect x="90" y="16" width="140" height="46" rx="9" fill="#24302a"/>
      <text x="112" y="46" font-size="17" font-family="Consolas,monospace" fill="#9ad863">1 2 3 4</text>
      <g>
        <circle cx="132" cy="86" r="9" fill="#e5322d"/><circle cx="160" cy="86" r="9" fill="#e5322d"/>
        <circle cx="188" cy="86" r="9" fill="#d8dee3"/>
      </g>
      <text x="26" y="110" font-size="10" font-weight="700" fill="#78907c">三次机会，用掉两个了</text>
    </svg>`,
        note: '密码是固定的 1234，最多试三次'
      },
      {
        t: '第一步：把答案写死',
        p: [
          '<b><code>pass_word = "1234"</code></b>',
          '不用 <code>random</code> 了 —— <b>密码是我们定的。</b>',
          '注意它<b>加了引号</b>，是文字。因为真实密码是一串字符，不一定全是数字。',
          '这也决定了下一步：<b>收密码的时候不能套 int</b>。'
        ],
        tip: '答案是什么类型，输入就得是什么类型。'
      },
      {
        t: '第二步：收密码，不套 int',
        p: [
          '<b><code>p = input("输入密码：")</code></b>',
          '<b>不套 int</b> —— 因为 pass_word 是文字 "1234"，要和它比就得同类型。',
          '而且如果玩家输错个字母（比如 "abcd"），套 int 会直接报错崩溃。',
          '<b>密码类输入一律当文字处理，最安全。</b>'
        ],
        tip: '套 int 的输入，遇到非数字就崩；密码不该这样。'
      },
      {
        t: '第三步：while ci < 3 控制次数',
        p: [
          '<b><code>while ci &lt; 3:</code></b> —— 最多三次。',
          '每轮 <code>ci = ci + 1</code>。',
          '和第 97 课一模一样，<b>只是 5 变成了 3。</b>',
          '<b>次数控制是循环变量的事，和「猜什么」无关。</b>'
        ],
        tip: '改难度 = 改这个数字。'
      },
      {
        t: '第四步：对了就 break + 立旗子',
        p: [
          '<code>if p == pass_word:</code> → 正确',
          '然后三件事：<b>print 欢迎 → win = 1 → break</b>',
          '错了就 <code>else:</code> 提示还剩几次。',
          '<b>win 旗子用来区分「成功退出」和「次数用完退出」</b> —— 和第 97 课完全一样。'
        ],
        tip: '这个「三件事」的顺序也和第 97 课一样：报告、立旗、跳出。'
      },
      {
        t: '第五步：还剩几次怎么算',
        p: [
          '程序里写的是 <b><code>3 - ci</code></b> —— 用总数减去已用次数。',
          '第一次错（ci 已经是 1）：<code>3 - 1 = 2</code>，还剩 2 次。',
          '第二次错：<code>3 - 2 = 1</code>，还剩 1 次。',
          '<b>「总数 - 已用」是算剩余量的通用算式。</b>'
        ],
        tip: '不要写死「还剩 2 次」—— 那样第二次错也会说剩 2 次。'
      }
    ]
  },

  walk: {
    lead: '这段程序十四行：固定密码 1234，最多试三次，对了就立刻停。',
    steps: [
      {
        t: '先看整段程序',
        code: 'pass_word = "1234"\nci = 0\nwin = 0\nwhile ci < 3:\n    p = input("输入密码：")\n    ci = ci + 1\n    if p == pass_word:\n        print("密码正确，欢迎！")\n        win = 1\n        break\n    else:\n        print("密码错误，还能试", 3 - ci, "次")\nif win == 0:\n    print("三次都错了，锁住了")',
        note: '<b>和第 97 课骨架完全一样</b>，只是答案固定、次数是 3。'
      },
      {
        t: '第 1~4 行：密码和两个盒子',
        code: 'pass_word = "1234"\nci = 0\nwin = 0\nwhile ci < 3:',
        note: '<b>密码写死</b>（加引号，是文字）<b>ci 数次数、win 记成功</b>。<code>ci &lt; 3</code> 表示最多三次。'
      },
      {
        t: '第 5~7 行：收密码，次数加一',
        code: '    p = input("输入密码：")\n    ci = ci + 1',
        note: '<b>不套 int</b> —— 密码当文字处理。<code>ci</code> 先加一，这样后面算「还剩几次」才对。'
      },
      {
        t: '这一段：对了就收工 ／ 错了提示，三次用完就锁',
        code: '    if p == pass_word:\n        print("密码正确，欢迎！")\n        win = 1\n        break\n    else:\n        print("密码错误，还能试", 3 - ci, "次")\nif win == 0:\n    print("三次都错了，锁住了")',
        note: '<b>文字比文字</b>。<b>三件事：报告、立旗子、跳出循环。</b><br><br>else 里用 <b><code>3 - ci</code></b> 算剩余次数。循环外的 <code>if win == 0</code> 只在「三次都错」时执行。'
      }
    ]
  },

  tf: [
    { q: '密码是固定的字符串。', a: true,
      why: 'pass_word = "1234"。' },
    { q: '输入和密码完全一样才开。', a: true,
      why: '用 == 比较。' },
    { q: '收密码用 <code>input</code>，不套 <code>int</code>。', a: true,
      why: '密码是文字。' },
    { q: '最多试三次用 <code>while ci &lt; 3</code>。', a: true,
      why: '不到 3 就继续。' },
    { q: '密码正确要 <code>break</code> 跳出。', a: true,
      why: '不然还会问下去。' },
    { q: '密码输错程序就崩了。', a: false,
      why: '不会崩，会提示错误。' },
    { q: '<code>win = 1</code> 记“开了”。', a: true,
      why: '小旗子。' },
    { q: '三次都错就什么都不说。', a: false,
      why: '要说一句「锁住了」。' },
    { q: '密码比较用 <code>=</code>。', a: false,
      why: '要用 <code>==</code>。' },
    { q: '密码锁不能用循环。', a: false,
      why: '能，用 while 限制次数。' }
  ],

  mc: [
    { q: '密码是文字还是数字？',
      opts: ['文字', '数字'], a: 0,
      why: '"1234" 加了引号就是文字。' },
    { q: '比较密码用哪个？',
      opts: ['<code>=</code>', '<code>==</code>'], a: 1,
      why: '两个等号。' },
    { q: '收密码用哪个？',
      opts: ['<code>input</code>', '<code>int(input())</code>'], a: 0,
      why: '不套 int。' },
    { q: '最多三次用哪个条件？',
      opts: ['<code>ci &lt; 3</code>', '<code>ci &lt; 4</code>'], a: 0,
      why: '不到 3 就继续。' },
    { q: '密码正确要做什么？',
      opts: ['<code>continue</code>', '<code>break</code>'], a: 1,
      why: 'break 跳出。' },
    { q: '<code>win = 1</code> 表示什么？',
      opts: ['开了', '没开'], a: 0,
      why: '1 表示成功。' },
    { q: '输错密码会崩吗？',
      opts: ['会', '不会'], a: 1,
      why: '不会，有 else 提示。' },
    { q: '三次都错要说话吗？',
      opts: ['不要', '要'], a: 1,
      why: '要说锁住了。' },
    { q: '密码锁能用循环吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' },
    { q: '收密码要套 <code>int</code> 吗？',
      opts: ['要', '不要'], a: 1,
      why: '不套。' }
  ],

  fill: [
    { ask: '密码是"1234"',
      code: 'pass_word = "____"\nci = 0\nwin = 0\nwhile ci < 3:\n    p = input("输入密码：")',
      answers: ['1234'], hint: '四位数字' },
    { ask: '输入和密码一样才开',
      code: 'pass_word = "1234"\np = input("输入密码：")\nif p ____ pass_word:\n    print("密码正确，欢迎！")',
      answers: ['=='], hint: '两个符号：等于' },
    { ask: '收文字，不套 int',
      code: 'pass_word = "1234"\np = ____("输入密码：")\nprint(p)',
      answers: ['input'], hint: '五个字母' },
    { ask: '对了就说密码正确',
      code: 'pass_word = "1234"\np = input("输入密码：")\nif p == pass_word:\n    print("____")',
      answers: ['密码正确，欢迎！'], hint: '连逗号和感叹号一起写' },
    { ask: '不对就说密码错误',
      code: 'pass_word = "1234"\np = input("输入密码：")\nif p == pass_word:\n    print("密码正确，欢迎！")\n____:\n    print("密码错误")',
      answers: ['else'], hint: '剩下的情况' },
    { ask: '最多试三次',
      code: 'pass_word = "1234"\nci = 0\nwhile ci ____ 3:\n    p = input("输入密码：")',
      answers: ['<'], hint: '一个符号：小于号' },
    { ask: 'ci 加一',
      code: 'pass_word = "1234"\nci = 0\nwhile ci < 3:\n    p = input("输入密码：")\n    ci = ci + ____',
      answers: ['1'], hint: '加多少' },
    { ask: '密码正确就跳出循环',
      code: 'pass_word = "1234"\nwhile ci < 3:\n    p = input("输入密码：")\n    if p == pass_word:\n        ____',
      answers: ['break'], hint: '五个字母' },
    { ask: '开了就把 win 改成 1',
      code: 'pass_word = "1234"\nwin = 0\np = input("输入密码：")\nif p == pass_word:\n    win = ____',
      answers: ['1'], hint: '成功写成几' },
    { ask: '还没开，win 是 0',
      code: 'pass_word = "1234"\nwin = ____\np = input("输入密码：")\nprint(p)',
      answers: ['0'], hint: '一开始开了吗' }
  ],

  program: {
    title: '密码锁：三次机会，密码是 1234',
    note: '点执行会问你密码（预填 1234），对了就说「密码正确，欢迎！」并立刻停。\n改成别的数字试试 —— 会提示错误，三次机会用完就说锁住了。',
    inputs: ['1234'],
    code: 'pass_word = "1234"\nci = 0\nwin = 0\nwhile ci < 3:\n    p = input("输入密码：")\n    ci = ci + 1\n    if p == pass_word:\n        print("密码正确，欢迎！")\n        win = 1\n        break\n    else:\n        print("密码错误，还能试", 3 - ci, "次")\nif win == 0:\n    print("三次都错了，锁住了")\n'
  }
};
