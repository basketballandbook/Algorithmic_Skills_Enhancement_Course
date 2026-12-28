/* 第 6 课 · 画笔的粗细 —— 小狐狸 */
window.LESSON_06 = {
  id: 'L06',
  no: '第 6 课',
  title: '画笔的粗细',
  desc: 'width / 线条变粗变细',
  animal: 'fox',

  teach: {
    pages: [
      {
        t: '笔还分粗细',
        p: [
          '到现在画的线一直都是「默认粗细」—— 细细的、3 个像素左右。',
          '要画柱子、画框架、写大字，就得用粗笔。',
          '改粗细用 <code>turtle.width(数字)</code>。'
        ],
        demo: `<svg viewBox="0 0 320 100">
      <path d="M40 32 H280" stroke="#3f8a2f" stroke-width="2" stroke-linecap="round"/>
      <path d="M40 56 H280" stroke="#3f8a2f" stroke-width="7" stroke-linecap="round"/>
      <path d="M40 82 H280" stroke="#3f8a2f" stroke-width="14" stroke-linecap="round"/>
      <text x="30" y="88" font-size="11" font-weight="700" fill="#78907c">← 越来越粗</text>
    </svg>`,
        note: '同样长的一条线，width 越大越粗'
      },
      {
        t: 'width(数字)：数字越大越粗',
        p: [
          '<code>turtle.width(5)</code> 就是把笔换成 5 号粗。',
          '<b>1 是最细的</b>，数字越大线越粗。默认大概是 3。',
          '可以记住这几个参考：<b>1 极细、3 普通、8 明显粗、16 很粗</b>。画边框和柱子常用 5~10。'
        ],
        tip: 'width 括号里写数字，不用加引号（不是文字，是数字）。'
      },
      {
        t: '顺序坑：先设粗细，再画线',
        p: [
          '和颜色一模一样 —— <b>width 只影响「之后」画的线</b>。',
          '你先画完一条线，再写 <code>width(16)</code>，那条线<b>不会变粗</b>，因为它早就画好了。',
          '正确的写法永远是：<code>width(16)</code> 在前，<code>fd(...)</code> 在后。'
        ],
        tip: '这一条和 color 完全一样：先设置，再画。'
      },
      {
        t: '一条线里可以换好几次粗细',
        p: [
          '程序可以这样写：<b>width(2) → 走一段 → width(8) → 再走一段 → width(16) → 再走一段</b>。',
          '因为每次改完只影响后面，所以接起来就是「<b>从细到粗</b>」的效果。',
          '很多课里的箭头、柱子，就是这么画出来的。'
        ],
        tip: '粗细一变，同一条直线就会出现台阶状的粗细变化。'
      },
      {
        t: 'width 和 color 是一对好搭档',
        p: [
          '两个都是「笔的属性」，脾气完全一样：<b>改了就一直是新的，直到你再改一次。</b>',
          '所以画彩色粗线时，通常是这样一组：',
          '<code>color("red")</code> → <code>width(8)</code> → <code>fd(100)</code>',
          '<b>先设颜色、再设粗细、最后画</b> —— 顺序怎么排都行，只要都在 fd 前面。'
        ],
        tip: '两句的先后无所谓，但都必须写在走路之前。'
      },
      {
        t: '别忘了：粗细不会自己变回来',
        p: [
          '你把 width 设成 16，它就一直粗着，直到你写下一句 <code>width(...)</code>。',
          '颜色也一样。<b>它们不会「用完自动恢复」。</b>',
          '所以画完粗线想画细线，得<b>主动写一句</b> <code>width(1)</code> 或 <code>width(3)</code> 改回来。'
        ],
        tip: '想让笔回到默认粗细，就写一句 width(3)。'
      }
    ]
  },

  walk: {
    lead: '这段程序只有八行，画三段方向相同、粗细递增的线。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.width(2)\nturtle.fd(60)\nturtle.width(8)\nturtle.fd(60)\nturtle.width(16)\nturtle.fd(60)\nturtle.done()',
        note: '结构很整齐：<b>「设粗细 → 走 60」重复三次</b>，每次的数字是 2、8、16。'
      },
      {
        t: '第 1~3 行：细笔起手',
        code: 'import turtle\nturtle.width(2)\nturtle.fd(60)',
        note: '先把笔设成 2 号（很细），再走 60 步。<b>width 写在 fd 前面</b>，所以这第一段是细的。'
      },
      {
        t: '第 4~7 行：换两次粗一点的笔',
        code: 'turtle.width(8)\nturtle.fd(60)\nturtle.width(16)\nturtle.fd(60)',
        note: '每次都是<b>先 width 后 fd</b>：8 号画第二段，16 号画第三段。前面画好的两段不会被改粗。',
        tip: '把 width(16) 挪到最后一行前面试试，第三段就变回细线了。'
      },
      {
        t: '第 8 行：收尾',
        code: 'turtle.done()',
        note: '停住窗口。另外注意：<b>width 的粗细分界是「刀切」一样的</b> —— 上一段结束的地方，粗细立刻变化。'
      }
    ]
  },

  tf: [
    { q: '<code>turtle.width(10)</code> 是把画笔变粗。', a: true,
      why: 'width 就是改粗细，数字越大越粗。' },
    { q: 'width 括号里的数字越小，线越粗。', a: false,
      why: '反过来了：数字越小线越细，1 是最细的。' },
    { q: '<code>turtle.width(1)</code> 画出来是最细的线。', a: true,
      why: '1 是最细的，再小就没有了。' },
    { q: '先画完线，再写 <code>turtle.width(10)</code>，前面那条线也会变粗。', a: false,
      why: '粗细只往后管。已经画好的线改不了。' },
    { q: 'width 后面括号里要填一个数字。', a: true,
      why: '括号里写几号粗，比如 width(6)。' },
    { q: '一条线里只能有一种粗细，画到一半改不了。', a: false,
      why: '可以中途换。多写几次 width，中间夹 fd，就成了一段比一段粗。' },
    { q: '<code>turtle.width(0)</code> 比 <code>width(1)</code> 更细。', a: false,
      why: '讲义里说 1 就是最细了。width 不写数字也不行。' },
    { q: '粗细和颜色可以一起用，互不影响。', a: true,
      why: 'width 管粗细，color 管颜色，两件事互不干扰。' },
    { q: '写 <code>width(10)</code> 不用加 <code>turtle.</code> 前缀。', a: false,
      why: '要写成 turtle.width(10)，前面那截不能省。' },
    { q: '想画一根很粗的柱子，可以把 width 设成 20。', a: true,
      why: '数字大线就粗，20 号画出来像柱子。' }
  ],

  mc: [
    { q: '想让线变粗，用哪一句？',
      opts: ['<code>turtle.width(1)</code>', '<code>turtle.width(10)</code>'], a: 1,
      why: '数字越大越粗。' },
    { q: 'width 里的数字越小，线会怎么样？',
      opts: ['越细', '越粗'], a: 0,
      why: '1 最细，数字越大越粗。' },
    { q: '最细的线是几号？',
      opts: ['1 号', '10 号'], a: 0,
      why: '1 号最细。' },
    { q: 'width 应该写在 fd 的哪一边？',
      opts: ['后面', '前面'], a: 1,
      why: '先设好粗细，再画线。' },
    { q: '想画一根很粗的柱子，width 填哪个更合适？',
      opts: ['1', '20'], a: 1,
      why: '20 号很粗，画出来像柱子。' },
    { q: '下面哪一句是改粗细的？',
      opts: ['<code>turtle.width(5)</code>', '<code>turtle.fd(5)</code>'], a: 0,
      why: 'width 改粗细，fd 是往前走。' },
    { q: '一条线里能不能中途换粗细？',
      opts: ['可以中途换', '只能开头设一次'], a: 0,
      why: '多写几次 width 就行。' },
    { q: '已经画好一条线，再写 <code>width(20)</code>，那条线会怎么样？',
      opts: ['突然变粗', '保持原来的粗细'], a: 1,
      why: '粗细只影响之后画的线。' },
    { q: '改粗细用的是哪个词？',
      opts: ['width', 'line_width'], a: 0,
      why: '就是 width，五个字母。' },
    { q: '想让线最细，写哪一句？',
      opts: ['<code>turtle.width(8)</code>', '<code>turtle.width(1)</code>'], a: 1,
      why: '1 号最细。' }
  ],

  fill: [
    { ask: '用 5 号粗的笔',
      code: 'import turtle\nturtle.____(5)\nturtle.fd(100)\nturtle.done()',
      answers: ['width'], hint: '改粗细的那个词，五个字母' },
    { ask: '用 10 号粗的笔',
      code: 'import turtle\nturtle.width(____)\nturtle.fd(100)\nturtle.done()',
      answers: ['10'], hint: '题目里写的 10' },
    { ask: '用最细的 1 号',
      code: 'import turtle\nturtle.width(____)\nturtle.fd(100)\nturtle.done()',
      answers: ['1'], hint: '最细是几号' },
    { ask: '画一根柱子，用 20 号',
      code: 'import turtle\nturtle.width(____)\nturtle.fd(120)\nturtle.done()',
      answers: ['20'], hint: '题目里写的 20' },
    { ask: '用 15 号粗的笔画 150 步',
      code: 'import turtle\nturtle.width(15)\nturtle.fd(____)\nturtle.done()',
      answers: ['150'], hint: '题目里写的 150' },
    { ask: '先 2 号画一段，再用 8 号画一段',
      code: 'import turtle\nturtle.width(2)\nturtle.fd(60)\nturtle.width(____)\nturtle.fd(60)\nturtle.done()',
      answers: ['8'], hint: '题目里写的 8' },
    { ask: '三种粗细：1 号、3 号、5 号',
      code: 'import turtle\nturtle.width(1)\nturtle.fd(40)\nturtle.width(3)\nturtle.fd(40)\nturtle.width(____)\nturtle.fd(40)\nturtle.done()',
      answers: ['5'], hint: '题目里写的 5' },
    { ask: '画完一段换粗，再走 80 步',
      code: 'import turtle\nturtle.width(2)\nturtle.fd(80)\nturtle.rt(90)\nturtle.width(____)\nturtle.fd(80)\nturtle.done()',
      answers: ['10'], hint: '题目里写的 10' },
    { ask: '先把 6 存进盒子，再用它设粗细',
      code: 'import turtle\nw = 6\nturtle.width(____)\nturtle.fd(100)\nturtle.done()',
      answers: ['w'], hint: '用盒子的名字' },
    { ask: '用 30 号画一条长线',
      code: 'import turtle\nturtle.width(____)\nturtle.fd(200)\nturtle.done()',
      answers: ['30'], hint: '题目里写的 30' }
  ],

  program: {
    title: '一段比一段粗：2 号 → 8 号 → 16 号',
    note: '看重点：每换一次 width，后面画的线就换一个粗细。已经画好的那两段不会变。',
    code: 'import turtle\nturtle.width(2)\nturtle.fd(60)\nturtle.width(8)\nturtle.fd(60)\nturtle.width(16)\nturtle.fd(60)\nturtle.done()'
  }
};
