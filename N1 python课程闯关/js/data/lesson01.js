/* 第 1 课 · 让画笔动起来 —— 小海龟 */
window.LESSON_01 = {
  id: 'L01',
  no: '第 1 课',
  title: '让画笔动起来',
  desc: 'import turtle / fd / done',
  animal: 'turtle',

  teach: {
    pages: [
      {
        t: '画布上住着一只小海龟',
        p: [
          '打开程序，画布正中间蹲着一只小海龟 —— 它背上驮着一支笔。',
          '你让它走，它就<b>一边走一边画线</b>：走到哪儿，线就画到哪儿。它就是我们的画笔。'
        ],
        demo: `<svg viewBox="0 0 320 128">
      <rect x="16" y="12" width="288" height="104" rx="10" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
      <circle cx="160" cy="62" r="13" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <path d="M173 62 h18" stroke="#4f8f2f" stroke-width="4" stroke-linecap="round"/>
      <text x="108" y="102" font-size="11.5" font-weight="700" fill="#78907c">画布正中间，还没动</text>
    </svg>`,
        note: '这就是开场画面 —— 一只等着你下命令的小海龟',
        tip: '它不动，是因为你还没下命令。'
      },
      {
        t: '它站在哪儿？',
        p: [
          '正中间那个点，坐标是 <b>(0, 0)</b>。',
          '往右走，横坐标变大（正数）；往左走，横坐标变小（负数）。往上走，纵坐标变大；往下走，纵坐标变小。',
          '<b>每只海龟都从这里出发、朝向右边</b> —— 记住这一点，后面画正方形时你会用上。'
        ],
        demo: `<svg viewBox="0 0 320 142">
      <rect x="16" y="12" width="288" height="118" rx="10" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
      <line x1="30" y1="71" x2="290" y2="71" stroke="#cfe3c6" stroke-width="2" stroke-dasharray="6 6"/>
      <line x1="160" y1="20" x2="160" y2="122" stroke="#cfe3c6" stroke-width="2" stroke-dasharray="6 6"/>
      <circle cx="160" cy="71" r="6" fill="#4f8f2f"/>
      <text x="168" y="88" font-size="11.5" font-weight="800" fill="#3f8a2f">(0, 0)</text>
      <text x="246" y="62" font-size="11" font-weight="700" fill="#78907c">x 变大 →</text>
      <text x="166" y="32" font-size="11" font-weight="700" fill="#78907c">↑ y 变大</text>
      <text x="30" y="88" font-size="11" font-weight="700" fill="#b0bfb4">← x 变小</text>
    </svg>`,
        note: '正中间是 (0, 0)，往右 x 变大，往上 y 变大',
        tip: '先记住 (0, 0) 这个起点，后面所有课都从这儿出发。'
      },
      {
        t: '第一步：把工具箱拿来',
        p: [
          '想用海龟，第一句话必须是 <code>import turtle</code>。',
          '<b>import</b> 是「导入」的意思 —— 把海龟的工具箱搬进你的程序。',
          '<b>不写这句，电脑根本不认识 <code>turtle</code> 这个名字</b>，后面每一行都会报错。'
        ],
        tip: '一整个程序只写一次 import，写在最前面。'
      },
      {
        t: '第二步：让它往前走',
        p: [
          '<code>turtle.fd(100)</code> —— <b>fd</b> 是 <b>forward</b> 的缩写，意思是「向前走」。',
          '括号里的 <b>100</b> 是「走多少步」。改成 200 就走得远一倍，改成 50 就走一半。',
          '海龟一开始朝右，所以 <code>fd</code> 就是往右走。它走到哪，线就画到哪。'
        ],
        demo: `<svg viewBox="0 0 320 100">
      <line x1="40" y1="60" x2="284" y2="60" stroke="#cfe3c6" stroke-width="3" stroke-dasharray="7 9"/>
      <path class="draw" pathLength="100" d="M40 60 H252"/>
      <circle cx="40" cy="60" r="8" fill="#9ad863" stroke="#4f8f2f" stroke-width="3"/>
      <circle cx="252" cy="60" r="8" fill="#4f8f2f"/>
      <text x="40" y="36" font-size="12" font-weight="700" fill="#6d8473">出发</text>
      <text x="206" y="90" font-size="12" font-weight="700" fill="#3f8a2f">fd(100)</text>
    </svg>`,
        note: '海龟往前爬，身后留下一条线',
        tip: '括号里写步数。数字越大，走得越远。'
      },
      {
        t: '为什么会有线？',
        p: [
          '因为海龟的笔是<b>落下</b>的状态 —— 笔尖贴着纸。',
          '它一移动，笔就跟着划过去，于是留下痕迹。<b>走多远，线就有多长。</b>',
          '（海龟其实还能「抬笔」，抬起来走就不留线了 —— 那是后面几课的事。）'
        ],
        tip: '线不是「画」出来的，是「走」出来的。'
      },
      {
        t: '第三步：别让它一溜烟跑了',
        p: [
          '程序跑完，如果马上就结束，窗口会<b>一闪就关</b>，你根本来不及看自己画了什么。',
          '<code>turtle.done()</code> 的意思是「<b>画完了，停住</b>」。窗口就会一直开着等你。',
          '所以一个最简单的海龟程序，永远是这三段：<b>import → 走路 → done</b>。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <rect x="16" y="14" width="288" height="76" rx="10" fill="#fff6cf" stroke="#e8a600" stroke-width="2"/>
      <text x="34" y="46" font-size="13" font-weight="800" fill="#b37f00">画完了，窗口先别关</text>
      <text x="34" y="72" font-size="12.5" font-family="Consolas,monospace" fill="#b37f00">turtle.done()</text>
    </svg>`,
        note: 'done() 就是「收尾，别关窗口」',
        tip: '少了它，你只看得到黑屏一闪。'
      }
    ]
  },

  walk: {
    lead: '这一课的程序只有四行，但少一行都跑不起来。我们一段一段看。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.fd(100)\nturtle.fd(100)\nturtle.done()',
        note: '四行代码，做三件事：<b>打开工具箱 → 走两次 → 收尾停住。</b>下面一行一行拆开讲。'
      },
      {
        t: '第 1 行：打开工具箱',
        code: 'import turtle',
        note: '把海龟工具搬进来。<b>这是「整本说明书」，不是「画一笔」</b> —— 它一个动作都不做，只是让电脑认识 <code>turtle</code> 这个名字。',
        tip: '删掉这一行试试，你会看到 NameError: name &#39;turtle&#39; is not defined。'
      },
      {
        t: '第 2、3 行：走两次，接成一条长线',
        code: 'turtle.fd(100)\nturtle.fd(100)',
        note: '第一次走 100 步，线长 100。第二次<b>从当前位置接着走</b>，方向没变，所以两段接起来正好是一条 <b>200 步</b>的直线。',
        tip: '写两行 fd(100) 和写一行 fd(200)，画出来的线一模一样。'
      },
      {
        t: '第 4 行：收尾',
        code: 'turtle.done()',
        note: '把窗口「钉住」。没有它，程序一跑完窗口立刻关闭，你连那条线都看不见。',
        tip: '这三段（import / 画 / done）是后面所有海龟程序的骨架。'
      }
    ]
  },

  tf: [
    { q: '<code>turtle.fd(100)</code> 里的 fd 是 forward 的缩写。', a: true,
      why: 'fd 就是 forward 的前两个字母，向前走。' },
    { q: '<code>turtle.fd(50)</code> 画的线，比 <code>turtle.fd(200)</code> 画的线更长。', a: false,
      why: '50 比 200 小，走得近，线更短。' },
    { q: '程序最后写 <code>turtle.done()</code>，窗口才不会一闪就关掉。', a: true,
      why: 'done 是收尾，少了它你看不见画了什么。' },
    { q: '不写 <code>import turtle</code>，也能直接用 <code>turtle.fd(100)</code>。', a: false,
      why: 'import 是“打开工具箱”。不写它，电脑不认识 turtle 这个名字。' },
    { q: '<code>fd</code> 后面括号里的数字，意思是“走多少步”。', a: true,
      why: '括号里写步数，数字越大走得越远。' },
    { q: '连写两次 <code>turtle.fd(100)</code>，方向没变的话，看起来是一条 200 步的长线。', a: true,
      why: '方向没变，第二段接着第一段的尾巴画。' },
    { q: '把 <code>turtle.fd(100)</code> 改成 <code>turtle.fd(300)</code>，线会变短。', a: false,
      why: '数字变大，线变长。300 比 100 长。' },
    { q: '<code>turtle.fd()</code> 括号里什么都不填，也能画出一条线。', a: false,
      why: '括号里必须写步数，不写会报错。' },
    { q: '<code>import turtle</code> 的意思是“把海龟请出来”。', a: true,
      why: 'import 是导入，把海龟的工具箱拿过来用。' },
    { q: '一个程序里要写好几遍 <code>import turtle</code> 才管用。', a: false,
      why: '开头写一次就够了。' }
  ],

  mc: [
    { q: '想让海龟往前走，用哪一句？',
      opts: ['<code>turtle.fd(100)</code>', '<code>turtle.bk(100)</code>'], a: 0,
      why: 'fd 是向前，bk 是后退。' },
    { q: '想让画出来的线更长，应该怎么办？',
      opts: ['把括号里的数字改小', '把括号里的数字改大'], a: 1,
      why: '数字是步数，越大走得越远。' },
    { q: '程序最后一句应该写什么？',
      opts: ['<code>turtle.fd()</code>', '<code>turtle.done()</code>'], a: 1,
      why: 'done 是收尾，不然窗口一闪就关。' },
    { q: '把海龟请出来，用哪一句？',
      opts: ['<code>import turtle</code>', '<code>turtle.import</code>'], a: 0,
      why: 'import 写在前面，是 Python 的固定写法。' },
    { q: '<code>turtle.fd(50)</code> 画出来的线有多长？',
      opts: ['5 步', '50 步'], a: 1,
      why: '括号里写的是 50，就走 50 步。' },
    { q: '少了 <code>turtle.done()</code> 会出现什么情况？',
      opts: ['窗口一闪就关，看不见画', '线画不出来'], a: 0,
      why: '线是画上了，但窗口马上关掉，你来不及看。' },
    { q: '下面哪一句写法是对的？',
      opts: ['<code>turtle.fd 100</code>', '<code>turtle.fd(100)</code>'], a: 1,
      why: 'fd 后面要用圆括号把数字包起来。' },
    { q: '想画一条 200 步的线，写哪一句？',
      opts: ['<code>turtle.fd(200)</code>', '<code>turtle.fd(20)</code>'], a: 0,
      why: '200 步就写 200。' },
    { q: '<code>fd</code> 是哪个英文词的缩写？',
      opts: ['back', 'forward'], a: 1,
      why: 'forward 是向前，bk 才是 back。' },
    { q: '写程序的顺序应该是？',
      opts: ['先 import，再 fd，最后 done', '先 done，再 import，最后 fd'], a: 0,
      why: '先请出海龟，再画，最后停住。顺序不能反。' }
  ],

  fill: [
    { ask: '让小海龟往前走 100 步',
      code: 'import turtle\nturtle.____(100)\nturtle.done()',
      answers: ['fd', 'forward'], hint: '往前走的缩写，两个字母' },
    { ask: '只走 50 步',
      code: 'import turtle\nturtle.fd(____)\nturtle.done()',
      answers: ['50'], hint: '括号里填数字，就是 50' },
    { ask: '画完后窗口不闪退',
      code: 'import turtle\nturtle.fd(200)\nturtle.____()',
      answers: ['done'], hint: '四个字母，收尾用' },
    { ask: '程序一开头，先把工具箱打开',
      code: '____ turtle\nturtle.fd(80)\nturtle.done()',
      answers: ['import'], hint: '六个字母' },
    { ask: '分两次走完一条 150 步的线',
      code: 'import turtle\nturtle.fd(90)\nturtle.fd(____)\nturtle.done()',
      answers: ['60'], hint: '90 再加多少才是 150' },
    { ask: '只走 5 步',
      code: 'import turtle\nturtle.fd(____)\nturtle.done()',
      answers: ['5'], hint: '一个数字' },
    { ask: '走三次，每次 60 步',
      code: 'import turtle\nturtle.fd(60)\nturtle.fd(60)\nturtle.____(60)\nturtle.done()',
      answers: ['fd', 'forward'], hint: '第三句也是往前走' },
    { ask: '先短后长，两段加起来 250 步',
      code: 'import turtle\nturtle.fd(100)\nturtle.fd(____)\nturtle.done()',
      answers: ['150'], hint: '250 减掉 100' },
    { ask: '只走 1 步',
      code: 'import turtle\nturtle.fd(____)\nturtle.done()',
      answers: ['1'], hint: '最小的正整数' },
    { ask: '分两次走完一条 300 步的长线',
      code: 'import turtle\nturtle.fd(120)\nturtle.fd(____)\nturtle.done()',
      answers: ['180'], hint: '300 减掉 120' }
  ],

  program: {
    title: '两次前进，接成一条 200 步的长线',
    note: '注意看：海龟一直朝同一个方向，所以第二段接着第一段画，看起来就是一条线。',
    code: 'import turtle\nturtle.fd(100)\nturtle.fd(100)\nturtle.done()'
  }
};
