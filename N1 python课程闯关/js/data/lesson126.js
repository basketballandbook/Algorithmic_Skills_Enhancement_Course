/* 进阶篇 第 6 课 · 画完怎么擦掉 —— 全局第 126 课 */
window.LESSON_126 = {
  id: 'L126',
  g: 126,
  no: '进阶篇 第 6 课',
  title: '画完怎么擦掉',
  desc: 'write / clear',
  animal: 'lavfrog',

  teach: {
    pages: [
      {
        t: '一屏只能放一道题',
        p: [
          '答题游戏里，做完一题要换下一题。',
          '那就得<b>把上一题擦掉</b> —— 不然屏幕上全是旧题，没法看。',
          '擦掉用 <code>clear()</code>，但有个细节要注意。'
        ],
        demo: `<svg viewBox="0 0 320 112">
      <rect x="24" y="10" width="272" height="42" rx="7" fill="#fff6cf" stroke="#e8a600" stroke-width="2"/>
      <text x="36" y="36" font-size="11" font-family="Consolas,monospace" fill="#b37f00">12 / 3 = ?</text>
      <path d="M160 54 V70" stroke="#c03a34" stroke-width="3" marker-end="url(#a126)"/>
      <defs><marker id="a126" markerWidth="8" markerHeight="8" refX="4" refY="6" orient="auto">
        <path d="M0 0 L8 0 L4 8 Z" fill="#c03a34"/></marker></defs>
      <text x="176" y="66" font-size="9.5" font-weight="800" fill="#c03a34">clear()</text>
      <rect x="24" y="74" width="272" height="30" rx="7" fill="#eef6e9" stroke="#a9d68f" stroke-width="2"/>
      <text x="36" y="94" font-size="11" font-family="Consolas,monospace" fill="#3f8a2f">答对了！</text>
    </svg>`,
        note: '擦掉旧题，写上新结果'
      },
      {
        t: '在画布上写字：write',
        p: [
          '<b><code>turtle.write("12 / 3 = ?")</code></b>',
          '它在<b>海龟当前位置</b>写一段文字。',
          '<b>注意它不会移动海龟</b> —— 写完之后海龟还在原地。',
          '所以写字之前要先 goto 到合适的位置。'
        ],
        tip: 'write 只写字，不管位置 —— 位置要自己设。'
      },
      {
        t: '先挪到上方，再写字',
        p: [
          '程序开头：<code>pu()</code> → <code>goto(-140, 100)</code> → <code>pd()</code> → <code>write(...)</code>',
          '<b>为什么用 (-140, 100)？</b>因为那是画布的左上角附近 —— 像黑板的开头。',
          '<b>为什么抬笔？</b>因为从原点跳过去会画一条线（老规矩）。',
          '写字本身不需要落笔，但落笔也没坏处 —— 这样以后想接着画线也方便。'
        ],
        tip: '左上角是「文字区」，中间留给图形。'
      },
      {
        t: '关键：clear 不动海龟',
        p: [
          '<b><code>turtle.clear()</code></b> 擦掉所有画的东西，<b>但海龟留在原地。</b>',
          '所以擦完之后，海龟还在刚才写字的那个位置 —— <b>但文字已经没了。</b>',
          '想再写一行，就必须<b>重新 goto 回上方</b>。',
          '<b>这就是「擦完还要自己挪回上方再写」的原因。</b>'
        ],
        tip: 'clear 和 home 的区别又来了：clear 只管擦，不管位置。'
      },
      {
        t: '完整流程',
        p: [
          '<b>① 挪到上方 → write 出题</b>',
          '<b>② input 等你回答</b>',
          '<b>③ clear 擦掉所有东西</b>',
          '<b>④ 再挪回上方 → write 结果</b>',
          '四步，<b>其中第④步的「再挪一次」最容易忘。</b>',
          '忘了的话，结果会写在画布中间（海龟刚才的位置），看起来很奇怪。'
        ],
        tip: '擦完必挪 —— 把这句话记成口诀。'
      },
      {
        t: '这一课的局限',
        p: [
          '注意 <code>clear()</code> 擦的是<b>整个画布</b>，不只是文字。',
          '所以如果你之前画了勾、叉、星星，<b>也会被一起擦掉</b>。',
          '想要「保留画面只换文字」，就得用别的方法（比如把文字画在固定区域，只擦那一块）。',
          '<b>这是「简单但粗暴」的做法 —— 这一阶段够用了。</b>'
        ],
        tip: 'clear 是全局擦除，简单粗暴但好用。'
      }
    ]
  },

  walk: {
    lead: '这段程序二十行：写题、等你答、擦掉、再写结果。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nturtle.pu()\nturtle.goto(-140, 100)\nturtle.pd()\nturtle.write("12 / 3 = ?")\nturtle.pu()\nturtle.goto(-140, 40)\nturtle.pd()\na = input("你的答案：")\nturtle.clear()\nturtle.pu()\nturtle.goto(-140, 100)\nturtle.pd()\nif a == "4":\n    turtle.write("答对了！")\nelse:\n    turtle.write("答案是 4")\nturtle.done()',
        note: '<b>写字 → 收答案 → 擦掉 → 再写</b>，注意那两组 pu/goto/pd 出现两次。'
      },
      {
        t: '第 2~5 行：挪到左上角，写题',
        code: 'turtle.pu()\nturtle.goto(-140, 100)\nturtle.pd()\nturtle.write("12 / 3 = ?")',
        note: '<b>抬笔 → 跳到 (-140, 100) → 落笔 → 写字。</b>这是个「左上角写标题」的模板。'
      },
      {
        t: '第 6~9 行：挪到下面，等你答',
        code: 'turtle.pu()\nturtle.goto(-140, 40)\nturtle.pd()\na = input("你的答案：")',
        note: '先挪下去（方便待会儿画东西），再 <code>input</code> 等你回答。<b>注意答案没套 int</b> —— 因为后面只和文字 "4" 比。'
      },
      {
        t: '这一段：擦掉，挪回上方 ／ 写结果',
        code: 'turtle.clear()\nturtle.pu()\nturtle.goto(-140, 100)\nturtle.pd()\nif a == "4":\n    turtle.write("答对了！")\nelse:\n    turtle.write("答案是 4")',
        note: '<b><code>clear()</code> 擦掉旧题，但它不动海龟</b> —— 所以要<b>再一次 goto 回上方</b>。这四行就是「擦完必挪」。<br><br><b>在同一个位置写结果。</b>答对写「答对了」，答错写正确答案 —— 反馈清楚。'
      }
    ]
  },

  tf: [
    { q: '<code>write</code> 在画布上写字。', a: true,
      why: '写出题目。' },
    { q: '擦掉画的东西用 <code>clear()</code>。', a: true,
      why: 'clear 清屏。' },
    { q: '<code>clear()</code> 之后还能继续写字。', a: true,
      why: '擦完再写就行。' },
    { q: '擦完不用挪，直接在原地写。', a: false,
      why: '原地写会和上一题的位置重叠，要挪回上方。' },
    { q: '<code>clear()</code> 会把海龟也删掉。', a: false,
      why: '海龟留在原地。' },
    { q: '<code>write</code> 可以指定字号。', a: true,
      why: '可以用 font 参数。' },
    { q: '擦了就不能再写了。', a: false,
      why: '擦了照样能再写。' },
    { q: '出题可以用 write 写在画布上。', a: true,
      why: '比 print 更直观。' },
    { q: '<code>clear</code> 和 <code>bye</code> 是一回事。', a: false,
      why: 'clear 只是擦，bye 是退出。' },
    { q: '等玩家按回车可以用 <code>input</code>。', a: true,
      why: 'input 会停下来等。' }
  ],

  mc: [
    { q: '在画布上写字用哪个？',
      opts: ['<code>write</code>', '<code>print</code>'], a: 0,
      why: 'write 写在画布上。' },
    { q: '擦掉画的东西用哪个？',
      opts: ['<code>clear</code>', '<code>bye</code>'], a: 0,
      why: 'clear 擦掉。' },
    { q: '<code>clear()</code> 会把海龟删掉吗？',
      opts: ['会', '不会'], a: 1,
      why: '不会。' },
    { q: '擦完还能再写吗？',
      opts: ['能', '不能'], a: 0,
      why: '能。' },
    { q: '<code>write</code> 和 <code>print</code> 一样吗？',
      opts: ['一样', '不一样'], a: 1,
      why: '一个写字到画布，一个写字到控制台。' },
    { q: '擦完要做什么再写下一行？',
      opts: ['挪到上方', '什么都不用'], a: 0,
      why: '要挪回去。' },
    { q: '等玩家按回车用哪个？',
      opts: ['<code>input</code>', '<code>print</code>'], a: 0,
      why: 'input 会等。' },
    { q: '<code>clear</code> 和 <code>bye</code> 是一回事吗？',
      opts: ['是', '不是'], a: 1,
      why: '不是。' },
    { q: '出题可以写在画布上吗？',
      opts: ['可以', '不可以'], a: 0,
      why: '可以。' },
    { q: '字号能指定吗？',
      opts: ['不能', '能'], a: 1,
      why: '能。' }
  ],

  fill: [
    { ask: '在画布上写"你好"',
      code: 'import turtle\nturtle.____("你好")\nturtle.done()',
      answers: ['write'], hint: '五个字母' },
    { ask: '字号 40',
      code: 'import turtle\nturtle.write("你好", font=("Arial", ____))\nturtle.done()',
      answers: ['40'], hint: '题目里写的 40' },
    { ask: '字号 16',
      code: 'import turtle\nturtle.write("你好", font=("Arial", ____))\nturtle.done()',
      answers: ['16'], hint: '题目里写的 16' },
    { ask: '先挪到上方',
      code: 'import turtle\nturtle.pu()\nturtle.goto(-140, ____)\nturtle.pd()\nturtle.write("12 / 3 = ?")',
      answers: ['100'], hint: '纵坐标' },
    { ask: '屏幕出现 12 ÷ 3 = ?',
      code: 'import turtle\nturtle.write("____")\nturtle.done()',
      answers: ['12 ÷ 3 = ?'], hint: '连空格一起写' },
    { ask: '把画的全擦掉',
      code: 'import turtle\nturtle.fd(50)\nturtle.____()\nturtle.done()',
      answers: ['clear'], hint: '五个字母' },
    { ask: '先写字，再擦',
      code: 'import turtle\nturtle.write("第一行")\nturtle.____()\nturtle.write("第二行")\nturtle.done()',
      answers: ['clear'], hint: '五个字母' },
    { ask: '擦掉之后写第二行',
      code: 'import turtle\nturtle.clear()\nturtle.____("第二行")\nturtle.done()',
      answers: ['write'], hint: '五个字母' },
    { ask: '等玩家按回车',
      code: 'import turtle\nturtle.write("12 / 3 = ?")\na = ____("你的答案：")\nprint(a)',
      answers: ['input'], hint: '五个字母' },
    { ask: '擦完挪回上方',
      code: 'import turtle\nturtle.clear()\nturtle.pu()\nturtle.goto(-140, ____)\nturtle.pd()',
      answers: ['100'], hint: '纵坐标' }
  ],

  program: {
    title: '出一题，擦掉，再写结果',
    note: '点执行会先在画布上方写出「12 ÷ 3 = ?」，然后停下来问你（预填 4）。答完之后旧题被擦掉，同一位置写上结果。\n注意 clear() 只擦掉线，海龟不动，所以擦完还要自己挪回上方。',
    inputs: ['4'],
    code: 'import turtle\nturtle.pu()\nturtle.goto(-140, 100)\nturtle.pd()\nturtle.write("12 / 3 = ?")\nturtle.pu()\nturtle.goto(-140, 40)\nturtle.pd()\na = input("你的答案：")\nturtle.clear()\nturtle.pu()\nturtle.goto(-140, 100)\nturtle.pd()\nif a == "4":\n    turtle.write("答对了！")\nelse:\n    turtle.write("答案是 4")\nturtle.done()'
  }
};
