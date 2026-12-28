/* 第 14 课 · else-if 多分支与悬挂 else —— 场景：高铁 */
window.LESSON_14 = {
  id: 'L14',
  no: '第 14 课',
  title: 'else-if 与悬挂 else',
  desc: '命中即停 / else 就近配对',
  scene: 'bullet',

  teach: [
  {
    tag: '第 14 课 · 一句话先说清',
    lead: '<code>else if</code> 是一串排队的分支：从上往下问，第一个点头的答完就走，后面的不再看。',
    body: [
      '写法是 <code>if</code> 打头，中间接几个 <code>else if</code>，最后可以用一个 <code>else</code> 兜底。',
      '顺序最要命：区间判断要从<b>最严</b>的一头开始问，宽的那档排在前面，后面的档就永远轮不到。'
    ],
    code: 'if (score >= 90)       cout << "优";\nelse if (score >= 80)  cout << "良";\nelse if (score >= 60)  cout << "及格";\nelse                   cout << "不及格";'
  },
  {
    tag: '第 14 课 · 看它怎么停',
    demo: `
      <svg viewBox="0 0 540 170">
        <g class="ap" style="animation-delay:.05s">
          <rect x="10" y="10" width="300" height="30" rx="8" fill="#1e2a35"/>
          <text x="24" y="30" font-family="Consolas,monospace" font-size="13" fill="#e6f1f7">if (score &gt;= 90)</text>
          <text x="322" y="30" font-size="12.5" font-weight="700" fill="#a3332c">85 不够</text>
        </g>
        <g class="ap" style="animation-delay:.6s">
          <rect x="10" y="48" width="300" height="30" rx="8" fill="#1e2a35"/>
          <text x="24" y="68" font-family="Consolas,monospace" font-size="13" fill="#ffd166">else if (score &gt;= 80)</text>
          <text x="322" y="68" font-size="12.5" font-weight="700" fill="#2f6b2f">命中，输出「良」</text>
        </g>
        <g class="ap" style="animation-delay:1.05s">
          <rect x="10" y="86" width="300" height="30" rx="8" fill="#1e2a35" opacity=".4"/>
          <text x="24" y="106" font-family="Consolas,monospace" font-size="13" fill="#7d97a8">else if (score &gt;= 60)</text>
          <text x="322" y="106" font-size="12.5" font-weight="700" fill="#8aa1b0">跳过了</text>
        </g>
        <g class="ap" style="animation-delay:1.4s">
          <rect x="10" y="124" width="300" height="30" rx="8" fill="#1e2a35" opacity=".4"/>
          <text x="24" y="144" font-family="Consolas,monospace" font-size="13" fill="#7d97a8">else</text>
          <text x="322" y="144" font-size="12.5" font-weight="700" fill="#8aa1b0">也跳过了</text>
        </g>
      </svg>`,
    note: 'score 是 85：第一问不成立，第二问成立，答完「良」整串就出去了',
    body: ['所以档位要从高往低排。反过来把 <code>&gt;= 60</code> 放最前面，95 分也会被答成「及格」。']
  },
  {
    tag: '第 14 课 · 记这几句',
    body: ['嵌套时 <code>else</code> 只认<b>最近</b>那个还没配对的 <code>if</code>，缩进写得再像外层也不算数。想让 <code>else</code> 配外层，就给内层 <code>if</code> 套上花括号。'],
    keys: [
      '<span>if / else if / else</span>　一条链，从上往下问',
      '<span>命中即停</span>　第一个成立的执行完就跳出，后面不再判断',
      '<span>区间从最严到最宽</span>　宽档在前会把窄档全挡住',
      '<span>else 就近匹配</span>　配最近的未配对 if；嵌套要加花括号'
    ],
    tip: '先问最严的档，嵌套就加花括号。'
  }
  ],

  tf: [
    { q: '<code>else if</code> 链从上往下判断，第一个成立的分支执行完就跳出整条链。',
      a: true, why: '命中即停，后面即使也成立也不会再执行。' },
    { q: '链里后面的分支，条件已经自带「前面都不成立」这个前提。',
      a: true, why: '所以写 <code>&gt;= 80</code> 就等于自带「不到 90」。' },
    { q: '<code>if (score &gt;= 60)</code> 写在 <code>else if (score &gt;= 90)</code> 前面，95 分仍输出「优」。',
      a: false, why: '95 先过 60，输出「及格」就跳出了，后面那支永远走不到。' },
    { q: '<code>else</code> 是必须写的，不写就编译不过。',
      a: false, why: 'else 只是兜底，可以省；省了就可能一个分支都不执行。' },
    { q: '嵌套时靠缩进决定 <code>else</code> 跟哪个 <code>if</code> 配对。',
      a: false, why: '编译器只看结构，不看空格；配对的是最近的未配对 if。' },
    { q: '「悬挂 else」说的是嵌套时一个 <code>else</code> 可能配里层、也可能配外层这种情况。',
      a: true, why: '名字形象：else 悬在两层 if 中间，得按规则认领。' },
    { q: '给内层 <code>if</code> 套上花括号，外面的 <code>else</code> 就配外层 <code>if</code> 了。',
      a: true, why: '内层成了完整一块，没法和 else 配对，只剩外层可选。' },
    { q: '「是不是正数」和「是不是偶数」这两个判断，应该写成 <code>else-if</code> 链。',
      a: false, why: '这是两个维度，该用嵌套或两个独立 if；链只能多选一。' },
    { q: '<code>if (a &gt; 0) if (b &gt; 0) cout &lt;&lt; "都正"; else cout &lt;&lt; "?";</code> 里，a 是负数时会执行那个 else。',
      a: false, why: 'else 配内层 if，外层 a &gt; 0 不成立，整块都不执行。' },
    { q: '三数取最大写成 <code>if (a&gt;b &amp;&amp; a&gt;c) mx=a; else if (b&gt;c) mx=b; else mx=c;</code>，第二支只写 <code>b &gt; c</code> 就够。',
      a: true, why: 'a 最大的情况已被第一支排除，第二支不用再比 a。' }
  ],

  review: {
    title: '换个说法：else 认最近的那扇门',
    body: [
      '把嵌套的 if 想成两层门：外层一道，里层一道，<code>else</code> 只会去拉<b>离它最近</b>的那扇门。',
      '所以别用缩进骗自己。<b>嵌套就给外层加花括号</b>，等于给里层门装了门框，else 只能配外层。'
    ],
    demo: `
      <svg viewBox="0 0 540 176">
        <g class="ap" style="animation-delay:.05s">
          <rect x="10" y="12" width="250" height="30" rx="8" fill="#1e2a35"/>
          <text x="24" y="32" font-family="Consolas,monospace" font-size="12.5" fill="#e6f1f7">if (a &gt; 0)</text>
          <text x="272" y="32" font-size="12" fill="#7b93a3">外层</text>
        </g>
        <g class="ap" style="animation-delay:.45s">
          <rect x="34" y="50" width="250" height="30" rx="8" fill="#1e2a35"/>
          <text x="48" y="70" font-family="Consolas,monospace" font-size="12.5" fill="#ffd166">if (b &gt; 0) cout &lt;&lt; "都正";</text>
          <text x="296" y="70" font-size="12" fill="#7b93a3">内层</text>
        </g>
        <g class="ap" style="animation-delay:.9s">
          <rect x="34" y="88" width="250" height="30" rx="8" fill="#1e2a35"/>
          <text x="48" y="108" font-family="Consolas,monospace" font-size="12.5" fill="#8ec9f0">else cout &lt;&lt; "?";</text>
          <text x="296" y="108" font-size="12" font-weight="700" fill="#a3332c">→ 配的是内层</text>
        </g>
        <g class="ap" style="animation-delay:1.35s">
          <path class="draw" d="M34 103 h-13 v-38 h13" stroke="#d43a3a" stroke-width="2.5" fill="none"/>
          <path d="M34 60 l9 5 l-9 5 Z" fill="#d43a3a"/>
          <text x="8" y="152" font-size="12.5" fill="#8a6a00">想让 else 配外层：把内层 if 整块塞进 { } 里</text>
        </g>
      </svg>`,
    note: '红色那条就是 else 往上找门的路，它只走最近的一步'
  },

  mc: [
    { q: '分数分成优 / 良 / 及格 / 不及格四档，链里条件该怎么排？',
      opts: ['从高到低：<code>&gt;= 90</code>、<code>&gt;= 80</code>、<code>&gt;= 60</code>', '从低到高：<code>&gt;= 60</code>、<code>&gt;= 80</code>、<code>&gt;= 90</code>'],
      a: 0, why: '最严的排最前面，否则宽条件会把后面几档全挡住。' },
    { q: '<code>score = 85</code>，链是 <code>&gt;=90</code> 优 / <code>&gt;=80</code> 良 / <code>&gt;=60</code> 及格 / else 不及格，输出？',
      opts: ['优', '良', '及格'],
      a: 1, why: '85 没过 90，过了 80，所以是良。' },
    { q: '嵌套 <code>if (a &gt; 0) if (b &gt; 0) ... else ...</code> 里，这个 <code>else</code> 配哪个 if？',
      opts: ['内层 <code>if (b &gt; 0)</code>', '外层 <code>if (a &gt; 0)</code>'],
      a: 0, why: 'else 配最近的、还没配对的 if，也就是内层那个。' },
    { q: '接上题，a 是 0 时屏幕上出现什么？',
      opts: ['什么都不输出', '输出 else 后面那句'],
      a: 0, why: '外层不成立，里层连看都不看，else 也轮不到执行。' },
    { q: '想让那个 <code>else</code> 去配外层 if，怎么改结构？',
      opts: ['给内层 if 套上花括号 <code>{ }</code>', '把 else 往前挪一行', '把缩进改深一点'],
      a: 0, why: '花括号让内层成为完整一块，else 就只剩外层可配。' },
    { q: '<code>int a = 5;</code> 执行 <code>if (a &gt; 10) "大"; else if (a &gt; 3) "中"; else "小";</code> 输出？',
      opts: ['大', '中', '小'],
      a: 1, why: '5 不大于 10，但大于 3，命中第二档。' },
    { q: '<code>else</code> 可以省略吗？',
      opts: ['不可以，少写 else 编译报错', '可以，这时可能一个分支都不执行'],
      a: 1, why: 'else 只是兜底，不需要兜底就省掉，编译器不介意。' },
    { q: '<code>if (score &gt;= 60) "及格"; else if (score &gt;= 90) "优";</code>，<code>score = 95</code> 输出？',
      opts: ['及格', '优'],
      a: 0, why: '95 先过 60，答完就跳出，「优」那支永远走不到。' },
    { q: '<code>if (x &gt; 0) "正"; else if (x == 0) "零"; else "负";</code>，x = -1 输出？',
      opts: ['负', '正', '零'],
      a: 0, why: '两个条件都不成立，才轮到最后的兜底分支。' },
    { q: '<code>if (n % 3 == 0) "3 的倍数"; else if (n % 2 == 0) "偶数"; else "其它";</code>，n = 7 输出？',
      opts: ['偶数', '其它', '3 的倍数'],
      a: 1, why: '7 不能被 3 整除，也不是偶数，落到兜底分支。' }
  ],

  fill: [
    { ask: '补全这条链的中间那档',
      code: 'if (score >= 90) cout << "优";\n____ if (score >= 60) cout << "及格";\nelse cout << "不及格";',
      answers: ['else'],
      hint: '四个字母的关键字，后面还得再接一个 if 才算中间档' },

    { ask: 'score 是 85，屏幕输出什么',
      code: 'int score = 85;\nif (score >= 90) cout << "优";\nelse if (score >= 80) cout << "良";\nelse if (score >= 60) cout << "及格";\n// 输出 ____',
      answers: ['良'],
      hint: '85 没过 90，但过了 80，落第二档，一个字' },

    { ask: 'score 是 55，屏幕输出什么',
      code: 'int score = 55;\nif (score >= 90) cout << "优";\nelse if (score >= 60) cout << "及格";\nelse cout << "____";',
      answers: ['不及格'],
      hint: '前三档都没过，只能走兜底那句，三个字' },

    { ask: 'a = 5，屏幕输出什么',
      code: 'int a = 5;\nif (a > 10) cout << "大";\nelse if (a > 3) cout << "中";\nelse cout << "小";\n// 输出 ____',
      answers: ['中'],
      hint: '5 没到 10，但比 3 大，第二档，一个字' },

    { ask: 'x = 0，补全第二条分支',
      code: 'int x = 0;\nif (x > 0) cout << "正";\nelse if (x == 0) cout << "____";\nelse cout << "负";',
      answers: ['零'],
      hint: '0 既不是正也不是负，等号那条分支，一个字' },

    { ask: '补全三数取最大的兜底分支',
      code: 'if (a > b && a > c) mx = a;\nelse if (b > c) mx = b;\n____ mx = c;',
      answers: ['else'],
      hint: '前两支都不成立时走的那句，四个字母' },

    { ask: 'a = 5、b = -1，这个 else 输出什么',
      code: 'int a = 5, b = -1;\nif (a > 0)\n    if (b > 0) cout << "都正";\n    else cout << "____";',
      answers: ['a 正 b 非正'],
      hint: 'a 是正的、b 不是，走内层那个分支，原样写输出内容' },

    { ask: '补全第三档的条件（60 分以上）',
      code: 'if (score >= 90) cout << "A";\nelse if (score >= 80) cout << "B";\nelse if (score ____ 60) cout << "C";\nelse cout << "D";',
      answers: ['>='],
      hint: '大于号后面再跟一个等号，两个字符' },

    { ask: 'x = 5，屏幕输出什么',
      code: 'int x = 5;\nif (x > 10) cout << "A";\nelse if (x > 4) cout << "B";\nelse if (x > 1) cout << "C";\n// 输出 ____',
      answers: ['B'],
      hint: '5 没过 10，可它过了 4，第三档轮不到，一个字' },

    { ask: 'a = 2、b = 2，屏幕输出什么',
      code: 'int a = 2, b = 2;\nif (a > b) cout << "a 大";\nelse if (a == b) cout << "一样";\nelse cout << "b 大";\n// 输出 ____',
      answers: ['一样'],
      hint: '两个数相等，走中间那条分支，两个字' }
  ]
};
