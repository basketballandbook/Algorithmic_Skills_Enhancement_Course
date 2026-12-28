/* 第 13 课 · if 单分支 —— 场景：消防车 */
window.LESSON_13 = {
  id: 'L13',
  no: '第 13 课',
  title: 'if 单分支',
  desc: '条件成立才走那一条',
  scene: 'firetruck',

  teach: [
  {
    tag: '第 13 课 · 条件为真才进去',
    lead: '<code>if (条件)</code> 后面的那一条语句，条件成立才执行，不成立就跳过。',
    body: [
      '条件外面的圆括号是硬性语法，一个都不能省：<code>if a &gt; 0</code> 是语法错误，必须写成 <code>if (a &gt; 0)</code>。',
      '条件只要不是 0 就算成立。<code>if (a)</code> 和 <code>if (a != 0)</code> 是一个意思，写后面那句更清楚。'
    ]
  },
  {
    tag: '第 13 课 · 看它怎么动',
    demo: `
      <svg viewBox="0 0 540 174">
        <g class="sl" style="animation-delay:.05s">
          <rect x="10" y="20" width="70" height="44" rx="8" fill="#e8f5fa" stroke="#a9d3e0" stroke-width="2.5"/>
          <text x="45" y="47" font-family="Consolas,monospace" font-size="13" text-anchor="middle" fill="#14678a" font-weight="700">a = 5</text>
          <rect x="122" y="20" width="160" height="44" rx="10" fill="#e8eff5" stroke="#b9cddb" stroke-width="2.5"/>
          <text x="202" y="47" font-family="Consolas,monospace" font-size="13" text-anchor="middle" fill="#31607d" font-weight="700">if (a &gt; 0)</text>
          <line class="flow" x1="84" y1="42" x2="114" y2="42" stroke="#9fb4c2" stroke-width="3" stroke-linecap="round"/>
          <line class="flow" x1="286" y1="42" x2="326" y2="42" stroke="#1f8fb5" stroke-width="3" stroke-linecap="round"/>
          <text x="306" y="30" font-size="12" text-anchor="middle" fill="#1f8fb5" font-weight="700">真</text>
          <rect x="334" y="14" width="196" height="56" rx="10" fill="#1e2a35"/>
          <text x="354" y="48" font-family="Consolas,monospace" font-size="15" fill="#8ee08e">正数</text>
        </g>
        <g class="sl" style="animation-delay:.7s">
          <rect x="10" y="104" width="70" height="44" rx="8" fill="#e8f5fa" stroke="#a9d3e0" stroke-width="2.5"/>
          <text x="45" y="131" font-family="Consolas,monospace" font-size="13" text-anchor="middle" fill="#14678a" font-weight="700">a = -5</text>
          <rect x="122" y="104" width="160" height="44" rx="10" fill="#e8eff5" stroke="#b9cddb" stroke-width="2.5"/>
          <text x="202" y="131" font-family="Consolas,monospace" font-size="13" text-anchor="middle" fill="#31607d" font-weight="700">if (a &gt; 0)</text>
          <line class="flow" x1="84" y1="126" x2="114" y2="126" stroke="#9fb4c2" stroke-width="3" stroke-linecap="round"/>
          <line class="flow" x1="286" y1="126" x2="326" y2="126" stroke="#b9cddb" stroke-width="3" stroke-linecap="round"/>
          <text x="306" y="114" font-size="12" text-anchor="middle" fill="#8aa1b0" font-weight="700">假</text>
          <rect x="334" y="98" width="196" height="56" rx="10" fill="#f5f9fc" stroke="#d6e2ea" stroke-width="2.5"/>
          <text x="352" y="132" font-size="12.5" fill="#7d97a8" font-weight="700">跳过，这一条不执行</text>
        </g>
      </svg>`,
    note: '同一个条件，a = 5 时走进去打印，a = -5 时整条语句被跳过',
    body: ['条件为假，那一条语句整个跳过，程序接着往下走，不会停下来等你。']
  },
  {
    tag: '第 13 课 · 圆括号、花括号、分号',
    body: [
      '多条语句想一起受 if 管，必须用 <code>{ }</code> 包起来。不包的话只有第一条属于 if，第二条无论如何都会执行。',
      'if 那一行末尾千万别加分号。<code>if (a &gt; 0);</code> 让 if 管了一个空语句，下面的代码不管条件真假都照跑。'
    ],
    keys: [
      '<span>if (条件) 语句;</span>　圆括号必须写',
      '<span>多条语句要用 { } 包起来</span>　不然只有第一条归 if',
      '<span>if 那行末尾别加分号</span>　加了就变成空语句',
      '<span>多个 if 各自判断</span>　不是「选一个」'
    ],
    tip: '圆括号必须有，花括号建议有，if 那行末尾不能有分号。'
  }
  ],

  tf: [
    { q: '<code>if</code> 后面的条件必须用圆括号包起来。',
      a: true, why: '这是硬性语法，if a &gt; 0 这样写直接编译不过。' },
    { q: '<code>if (a &gt; 0)</code> 后面多写一个分号，不影响执行效果。',
      a: false, why: '分号让 if 管了一个空语句，后面的代码就没人管了，无条件执行。' },
    { q: '多条语句要一起受 if 管，必须用花括号包起来。',
      a: true, why: '不包的话只有第一条属于 if，第二条是独立语句。' },
    { q: '<code>if (a)</code> 和 <code>if (a != 0)</code> 的效果一样。',
      a: true, why: '条件只看「是不是零」，a 不为零两种写法都为真。' },
    { q: '多个独立的 if 之间是「选一个执行」。',
      a: false, why: '它们各自判断，条件都成立就都执行。要选一个得用 if-else。' },
    { q: '条件为假时，if 管的那一条语句会被跳过。',
      a: true, why: '这就是 if 的全部工作：真就执行，假就跳过。' },
    { q: '<code>if (a &gt; 0) cout &lt;&lt; "A"; cout &lt;&lt; "B";</code> 里 B 一定执行。',
      a: true, why: '没有花括号，if 只管到第一个分号，B 是独立的语句。' },
    { q: '<code>if a &gt; 0 cout &lt;&lt; "正";</code> 能编译通过。',
      a: false, why: '条件没加圆括号，语法错误。' },
    { q: '即使 if 只管一条语句，也建议加上花括号。',
      a: true, why: '以后要往里加语句时，忘了加括号就是 bug，先加好省心。' },
    { q: '<code>if (a &gt; 0); { cout &lt;&lt; "A"; }</code> 里 A 只在 a 大于 0 时输出。',
      a: false, why: 'if 只管那个空语句，花括号块和条件无关，永远执行。' }
  ],

  review: {
    title: '换个说法：if 是门卫，{ } 是把人圈在一起的绳子',
    body: [
      '<code>if (a &gt; 0)</code> 像门口的门卫：条件成立就放行，可他只放紧跟在他后面的<b>那一条</b>语句。',
      '想让一群人一起进，得用 <code>{ }</code> 把人圈起来。圈漏了，后面的人就自己走进去了。'
    ],
    demo: `
      <svg viewBox="0 0 540 168">
        <g class="sl" style="animation-delay:.05s">
          <text x="112" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#a3332c">多了个分号</text>
          <rect x="10" y="34" width="204" height="36" rx="8" fill="#1e2a35"/>
          <text x="26" y="57" font-family="Consolas,monospace" font-size="13" fill="#ffd166">if (a &gt; 0);</text>
          <rect x="10" y="82" width="204" height="52" rx="8" fill="#fff" stroke="#e8b4b0" stroke-width="2.5"/>
          <text x="28" y="114" font-size="12.5" fill="#a3332c" font-weight="700">后面那句无条件执行</text>
        </g>
        <text class="ap" style="animation-delay:.8s" x="270" y="76" font-size="13" font-weight="800" text-anchor="middle" fill="#8aa1b0">VS</text>
        <g class="sl" style="animation-delay:.4s">
          <text x="414" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#2f6b2f">分号去掉</text>
          <rect x="308" y="34" width="204" height="36" rx="8" fill="#1e2a35"/>
          <text x="324" y="57" font-family="Consolas,monospace" font-size="13" fill="#8ee08e">if (a &gt; 0)</text>
          <rect x="308" y="82" width="204" height="52" rx="8" fill="#fff" stroke="#a9d3a0" stroke-width="2.5"/>
          <text x="326" y="114" font-size="12.5" fill="#2f6b2f" font-weight="700">条件成立才执行</text>
        </g>
      </svg>`,
    note: '两个写法只差一个分号，跑出来的结果却差一整条语句'
  },

  mc: [
    { q: '<code>if (a &gt; 0)</code> 条件为假时，if 管的那条语句会怎样？',
      opts: ['跳过，不执行', '照样执行一次'],
      a: 0, why: '条件为假就绕过那一条语句，接着往下走。' },
    { q: '多条语句想一起受 if 管，要用什么包起来？',
      opts: ['<code>{ }</code>', '<code>( )</code>', '<code>[ ]</code>'],
      a: 0, why: '花括号才是代码块，圆括号是放条件的。' },
    { q: '下面哪一句是语法错误？',
      opts: ['<code>if (a &gt; 0)</code>', '<code>if a &gt; 0</code>', '<code>if (a)</code>'],
      a: 1, why: '条件必须加圆括号，少了就是语法错误。' },
    { q: '<code>int a = -5; if (a &gt; 0); cout &lt;&lt; "B";</code> 输出什么？',
      opts: ['什么都不输出', 'B'],
      a: 1, why: '分号让 if 什么都没管住，cout 是独立语句，照样执行。' },
    { q: '<code>int a = 0; if (a) cout &lt;&lt; "非零"; else cout &lt;&lt; "零";</code> 输出什么？',
      opts: ['非零', '零'],
      a: 1, why: '0 当条件是假，走 else 那一条。' },
    { q: 'if 后面多加一个分号，会怎样？',
      opts: ['变成空语句，后面的代码无条件执行', '编译直接报错'],
      a: 0, why: '语法上没错，所以更危险，开了 -Wall 才会提醒你。' },
    { q: '<code>int a = 5; if (a &gt; 0) cout &lt;&lt; "A"; cout &lt;&lt; "B";</code> 输出什么？',
      opts: ['A', 'AB'],
      a: 1, why: 'if 只管 cout A 那一条，cout B 是独立语句。' },
    { q: '要判断 a 是偶数，条件怎么写？',
      opts: ['<code>a % 2 == 0</code>', '<code>a % 2 == 1</code>', '<code>a / 2 == 0</code>'],
      a: 0, why: '除以 2 余 0 就是偶数，% 要的是余数。' },
    { q: '<code>int a = 7; if (a % 2 != 0) cout &lt;&lt; "奇";</code> 输出什么？',
      opts: ['奇', '什么都不输出'],
      a: 0, why: '7 除以 2 余 1，条件成立。' },
    { q: '<code>int a = 5; if (a &gt; 10) { cout &lt;&lt; "A"; cout &lt;&lt; "B"; }</code> 输出什么？',
      opts: ['AB', '什么都不输出'],
      a: 1, why: '5 不大于 10，整个花括号块一起跳过。' }
  ],

  fill: [
    { ask: '让 5 通过这个判断，打印「正数」',
      code: 'int a = 5;\nif (____) cout << "正数";',
      answers: ['a > 0'],
      hint: '让 5 通过：它比零大' },

    { ask: '条件写成 a 大于 0',
      code: 'int a = 5;\nif (a ____ 0) cout << "正数";',
      answers: ['>'],
      hint: '尖头朝着小的那一边' },

    { ask: '补上代码块的开头，让两条语句都归 if 管',
      code: 'int a = 5;\nif (a > 0)\n____\n    cout << "A";\n    cout << "B";\n}',
      answers: ['{'],
      hint: '左花括号，代码块从这里开始' },

    { ask: '说出屏幕上打印的字',
      code: 'int a = 0;\nif (a) cout << "非零";\nelse cout << "零";  // 输出 ____',
      answers: ['零'],
      hint: '0 当条件是假，走 else 那一条' },

    { ask: '说出屏幕上打印的字',
      code: 'int a = 5;\nif (a > 0 && a < 10) cout << "在区间";  // 输出 ____',
      answers: ['在区间'],
      hint: '5 比 0 大、比 10 小，两个条件都成立' },

    { ask: '说出屏幕上打印的字',
      code: 'int a = 3;\nif (a % 2 == 0) cout << "偶";\nif (a % 2 != 0) cout << "奇";  // 输出 ____',
      answers: ['奇'],
      hint: '3 除以 2 余 1，不是偶数' },

    { ask: '会输出什么？填「空」或内容',
      code: 'int a = 10;\nif (a > 20) cout << "大";  // 输出 ____',
      answers: ['空'],
      hint: '10 不大于 20，那一条语句根本不执行' },

    { ask: '说出屏幕上打印的字母',
      code: 'int a = 5;\nif (a == 5)\n{\n    cout << "A";\n    cout << "B";\n}  // 输出 ____',
      answers: ['AB'],
      hint: '两条语句都在花括号里，会连着输出' },

    { ask: '说出屏幕上打印的字',
      code: 'int a = -1;\nif (a) cout << "真"; else cout << "假";  // 输出 ____',
      answers: ['真'],
      hint: '-1 不是零，条件算成立' },

    { ask: '余数是 0 才算偶数',
      code: 'int a = 6;\nif (a % 2 ____ 0) cout << "偶";',
      answers: ['=='],
      hint: '判断余数是不是等于零，要写两个等号' }
  ]
};
