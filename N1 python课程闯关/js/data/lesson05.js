/* 第 5 课 · 给画笔画上颜色 —— 小熊猫 */
window.LESSON_05 = {
  id: 'L05',
  no: '第 5 课',
  title: '给画笔画上颜色',
  desc: 'color / 颜色名',
  animal: 'panda',

  teach: {
    pages: [
      {
        t: '一直画黑线太单调了',
        p: [
          '前面几课画的都是黑线。能不能画彩色的？当然能 —— 给笔换个颜色就行。',
          '换颜色用 <code>turtle.color("red")</code>。',
          '<b>括号里写颜色名，而且必须加引号。</b>引号是「文字的衣服」—— 加了引号电脑才知道那是一个词，不是变量名。'
        ],
        demo: `<svg viewBox="0 0 320 104">
      <path d="M40 40 H280" stroke="#e5322d" stroke-width="6" stroke-linecap="round"/>
      <path d="M40 64 H280" stroke="#3ea62d" stroke-width="6" stroke-linecap="round"/>
      <path d="M40 88 H280" stroke="#1e6fd9" stroke-width="6" stroke-linecap="round"/>
    </svg>`,
        note: '换一次颜色，后面画的线就换一个色'
      },
      {
        t: '海龟听得懂哪些颜色词',
        p: [
          '常用的就这十来个，照着抄就行：',
          '<b>red</b> 红　<b>green</b> 绿　<b>blue</b> 蓝　<b>yellow</b> 黄',
          '<b>black</b> 黑　<b>purple</b> 紫　<b>orange</b> 橙　<b>pink</b> 粉',
          '还有 <b>gray</b> 灰、<b>brown</b> 棕、<b>gold</b> 金。<b>全部用小写字母</b>，别写 RED 或 Red。'
        ],
        tip: '颜色名不是中文，写「红色」电脑不认识。'
      },
      {
        t: '最大的坑：color 要写在 fd 前面',
        p: [
          '<b>先换颜色，再画线</b> —— 顺序不能反。',
          '因为颜色只对「之后」画的线生效。你先画完一条线，再换颜色，那条线<b>早就画好了，颜色不会变</b>。',
          '所以「红色的线」的正确写法是：<code>color("red")</code> 在前，<code>fd(100)</code> 在后。'
        ],
        tip: '把它想成「先蘸颜料，再落笔」。'
      },
      {
        t: '颜色是一段一段地换',
        p: [
          '海龟不会回头改颜色 —— 它只是「从此刻起，用新颜色画」。',
          '所以一条线上可以出现好几种颜色：换一次颜色，后面那一截就变一个色。',
          '已经画好的部分<b>永远是原来那个颜色</b>，改不了。'
        ],
        tip: '想画彩色正方形？每条边之前都写一次 color。'
      },
      {
        t: '两种常见的报错',
        p: [
          '<b>① 忘了引号</b>：<code>turtle.color(red)</code> → 电脑以为 red 是个变量，报 <code>NameError</code>。',
          '<b>② 拼写错了</b>：<code>turtle.color("gren")</code> → 电脑不认识这个词，报错。',
          '所以颜色这一句最容易打错字。<b>打完之后读一遍：引号有没有？字母对不对？</b>'
        ],
        tip: '记住红绿蓝三个：red、green、blue —— 这三个最常考。'
      },
      {
        t: '颜色还能和抬笔配合',
        p: [
          '这一课的正方形是「每条边换一个颜色」，靠的是 <b>color → fd → rt</b> 重复四次。',
          '如果中间还要<b>抬笔搬家</b>，颜色也会跟着过去 —— 因为颜色是笔的属性，不是位置。',
          '下一课讲粗细，你会发现它们的脾气一模一样：<b>都只影响后面画的。</b>'
        ],
        tip: '颜色、粗细都是「笔的属性」，改了就一直是新的。'
      }
    ]
  },

  walk: {
    lead: '这段程序画一个正方形，四条边四种颜色。看它怎么做到的。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.color("red")\nturtle.fd(110)\nturtle.rt(90)\nturtle.color("green")\nturtle.fd(110)\nturtle.rt(90)\nturtle.color("blue")\nturtle.fd(110)\nturtle.rt(90)\nturtle.color("purple")\nturtle.fd(110)\nturtle.rt(90)\nturtle.done()',
        note: '十四行，其实还是<b>「换色 → 走 → 转」重复四遍</b>，只是每次换的颜色不一样。'
      },
      {
        t: '第 1、2 行：请出海龟，第一笔用红色',
        code: 'import turtle\nturtle.color("red")',
        note: 'import 不用多说。<b>color("red") 写在任何 fd 之前</b> —— 这样第一条边才是红色。',
        tip: '如果把它挪到 fd 后面，第一条边就是黑的。'
      },
      {
        t: '第 3、4 行：画一条边，转 90 度',
        code: 'turtle.fd(110)\nturtle.rt(90)',
        note: '走 110 画出第一条边（红），然后右转 90 度准备画下一条。这一组在第 6~9 行、第 10~13 行又各出现一次。',
        tip: '注意每次转之前，颜色已经被换成下一条边的颜色了。'
      },
      {
        t: '最后一组：紫边 + 收尾',
        code: 'turtle.color("purple")\nturtle.fd(110)\nturtle.rt(90)\nturtle.done()',
        note: '第四条边用紫色，画完再转 90 度 —— <b>四次转满 360 度，方向回到朝右</b>。最后 done() 停住窗口。'
      }
    ]
  },

  tf: [
    { q: '<code>turtle.color("red")</code> 是把画笔换成红色。', a: true,
      why: 'color 就是换颜色。' },
    { q: 'color 后面括号里的颜色名要加引号。', a: true,
      why: '颜色名是文字，文字要穿引号这件衣服。' },
    { q: '写 <code>turtle.color("rad")</code> 也能画出红线，海龟听得懂。', a: false,
      why: '拼写要一模一样。rad 是错的，程序会报错说找不到这个颜色。' },
    { q: 'color 要写在 fd 前面，先换色再画。', a: true,
      why: '画完了再换，那条线早就画好了。' },
    { q: '画完一条线再换颜色，前面那条线也会跟着变成新颜色。', a: false,
      why: '颜色只影响“之后”画的线，已经画好的改不了。' },
    { q: '先写 <code>color("blue")</code>，之前画过的线也会变成蓝色。', a: false,
      why: '同上：颜色只往后管，不管前面。' },
    { q: '颜色名可以用中文写，比如 <code>turtle.color("红色")</code>。', a: false,
      why: '海龟只认英文色名，中文它不认识。' },
    { q: '一条线里可以换好几次颜色，接成彩色的线。', a: true,
      why: '多喊几次 color，中间夹着 fd 就行。' },
    { q: '写 <code>turtle.color(red)</code>（不加引号）也可以。', a: false,
      why: '不加引号，Python 会把 red 当成一个变量名，找不到就报错。' },
    { q: '常见颜色名有 red、green、blue、yellow、black、purple、orange、pink。', a: true,
      why: '一共就十来个词，记住这几个就够用了。' }
  ],

  mc: [
    { q: '想把画笔换成红色，用哪一句？',
      opts: ['<code>turtle.color("red")</code>', '<code>turtle.color(red)</code>'], a: 0,
      why: '颜色名要加引号。' },
    { q: '颜色名应该写在哪里？',
      opts: ['圆括号里直接写', '引号里'], a: 1,
      why: '颜色名是文字，要穿引号。' },
    { q: 'color 应该写在 fd 的哪一边？',
      opts: ['前面', '后面'], a: 0,
      why: '先换色再画，画完再换就没用了。' },
    { q: '下面哪个颜色名海龟认识？',
      opts: ['<code>yelow</code>', '<code>yellow</code>'], a: 1,
      why: 'yellow 是两个 l。拼错就报错。' },
    { q: '换完颜色之后，之前画过的线会怎么样？',
      opts: ['保持原来的颜色', '也变成新颜色'], a: 0,
      why: '颜色只管之后画的。' },
    { q: '想画一条蓝线，写哪一句？',
      opts: ['<code>turtle.color("bleu")</code>', '<code>turtle.color("blue")</code>'], a: 1,
      why: 'blue 才是蓝色。' },
    { q: '想在同一条线里换颜色，要怎么做？',
      opts: ['多写几次 color，中间夹 fd', '一种线只能用一种颜色'], a: 0,
      why: '换一次颜色画一段，接起来就是彩色的。' },
    { q: '颜色名拼错了会发生什么？',
      opts: ['自动变成黑色', '程序报错，说找不到这个颜色'], a: 1,
      why: '海龟不认识这个词，会直接报错。' },
    { q: '下面哪一句格式是对的？',
      opts: ['<code>turtle.color("green")</code>', '<code>turtle.color(green)</code>'], a: 0,
      why: '要加引号。' },
    { q: '已经画了红线，接着想画绿线，第二段前面要写哪一句？',
      opts: ['<code>turtle.color("red")</code>', '<code>turtle.color("green")</code>'], a: 1,
      why: '第二段要绿色，就换成 green。' }
  ],

  fill: [
    { ask: '画一条红线',
      code: 'import turtle\nturtle.color("____")\nturtle.fd(100)\nturtle.done()',
      answers: ['red'], hint: '红色的英文' },
    { ask: '画一条绿线',
      code: 'import turtle\nturtle.color("____")\nturtle.fd(120)\nturtle.done()',
      answers: ['green'], hint: '绿色的英文' },
    { ask: '把画笔换成黄色',
      code: 'import turtle\nturtle.____("yellow")\nturtle.fd(100)\nturtle.done()',
      answers: ['color'], hint: '换颜色用的那个词，五个字母' },
    { ask: '画一条蓝线',
      code: 'import turtle\nturtle.color("____")\nturtle.fd(80)\nturtle.done()',
      answers: ['blue'], hint: '蓝色的英文' },
    { ask: '画一条 150 步的紫线',
      code: 'import turtle\nturtle.color("purple")\nturtle.fd(____)\nturtle.done()',
      answers: ['150'], hint: '题目里写的 150' },
    { ask: '红线接蓝线，第二段换成蓝色',
      code: 'import turtle\nturtle.color("red")\nturtle.fd(80)\nturtle.color("____")\nturtle.fd(80)\nturtle.done()',
      answers: ['blue'], hint: '第二段的颜色是蓝' },
    { ask: '红、绿、蓝三种颜色，最后一段是什么色',
      code: 'import turtle\nturtle.color("red")\nturtle.fd(60)\nturtle.color("green")\nturtle.fd(60)\nturtle.color("____")\nturtle.fd(60)\nturtle.done()',
      answers: ['blue'], hint: '红、绿、蓝的最后一个' },
    { ask: '拐个弯之后换成绿色',
      code: 'import turtle\nturtle.color("red")\nturtle.fd(80)\nturtle.rt(90)\nturtle.color("____")\nturtle.fd(80)\nturtle.done()',
      answers: ['green'], hint: '绿色的英文' },
    { ask: '把画笔换成橙色',
      code: 'import turtle\nturtle.____("orange")\nturtle.fd(100)\nturtle.done()',
      answers: ['color'], hint: '换颜色用的那个词' },
    { ask: '画一条粉线',
      code: 'import turtle\nturtle.color("____")\nturtle.fd(100)\nturtle.done()',
      answers: ['pink'], hint: '粉色的英文' }
  ],

  program: {
    title: '四条边、四种颜色 —— 一个彩色正方形',
    note: '颜色是"一段一段"换的：红 → 绿 → 蓝 → 紫，已经画好的线不会变。海龟从屏幕正中出发，所以正方形在中偏右下 —— 和 IDLE 里一模一样。',
    code: 'import turtle\nturtle.color("red")\nturtle.fd(110)\nturtle.rt(90)\nturtle.color("green")\nturtle.fd(110)\nturtle.rt(90)\nturtle.color("blue")\nturtle.fd(110)\nturtle.rt(90)\nturtle.color("purple")\nturtle.fd(110)\nturtle.rt(90)\nturtle.done()'
  }
};
