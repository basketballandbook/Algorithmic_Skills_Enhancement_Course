/* 第 10 课 · 自增自减：前缀与后缀 —— 场景：搅拌车 */
window.LESSON_10 = {
  id: 'L10',
  no: '第 10 课',
  title: '自增自减：前缀与后缀',
  desc: '先加再用 / 先用再加',
  scene: 'mixer',

  teach: [
  {
    tag: '第 10 课 · 都加 1，差别在“值”',
    lead: '<code>++x</code> 先加再用，<code>x++</code> 先用再加 —— 两个都会让变量加 1。',
    body: [
      '<code>int a = 2; int b = ++a;</code>　a 先变 3，b 拿到 3。',
      '<code>int a = 2; int b = a++;</code>　b 先拿到旧值 2，a 再变 3。'
    ],
    code: 'int a = 2, b = ++a;   // a = 3, b = 3\nint c = 2, d = c++;   // c = 3, d = 2'
  },
  {
    tag: '第 10 课 · 放进 cout 里看',
    demo: `
      <svg viewBox="0 0 520 168">
        <g class="sl" style="animation-delay:.05s">
          <rect x="8" y="14" width="234" height="40" rx="8" fill="#1e2a35"/>
          <text x="22" y="40" font-family="Consolas,monospace" font-size="13" fill="#e6f1f7">int x = 3;</text>
          <rect x="22" y="64" width="200" height="34" rx="8" fill="#1e2a35"/>
          <text x="34" y="87" font-family="Consolas,monospace" font-size="13" fill="#e6f1f7">cout &lt;&lt; x++;</text>
          <rect x="22" y="106" width="200" height="42" rx="8" fill="#fff" stroke="#d6e2ea" stroke-width="2.5"/>
          <text x="40" y="134" font-family="Consolas,monospace" font-size="20" fill="#d43a3a">3</text>
          <text x="76" y="134" font-size="11.5" fill="#8aa1b0">先交旧值，x 才变 4</text>
        </g>
        <text class="ap" style="animation-delay:.7s" x="260" y="100" font-size="13" font-weight="800" fill="#8aa1b0">VS</text>
        <g class="sl" style="animation-delay:.4s">
          <rect x="280" y="14" width="232" height="40" rx="8" fill="#1e2a35"/>
          <text x="294" y="40" font-family="Consolas,monospace" font-size="13" fill="#ffd166">int y = 3;</text>
          <rect x="294" y="64" width="200" height="34" rx="8" fill="#1e2a35"/>
          <text x="306" y="87" font-family="Consolas,monospace" font-size="13" fill="#ffd166">cout &lt;&lt; ++y;</text>
          <rect x="294" y="106" width="200" height="42" rx="8" fill="#fff" stroke="#a9d3a0" stroke-width="2.5"/>
          <text x="312" y="134" font-family="Consolas,monospace" font-size="20" fill="#2f6b2f">4</text>
          <text x="348" y="134" font-size="11.5" fill="#5c7d5c">先加 1，再交新值</text>
        </g>
      </svg>`,
    note: '同样从 3 开始：加号在后面，交出去的是 3；加号在前面，交出去的是 4',
    body: ['自减完全同理：<code>--x</code> 先减再用，<code>x--</code> 先用再减。']
  },
  {
    tag: '第 10 课 · 记这几句',
    body: ['单独写成一句的时候，<code>x++;</code> 和 <code>++x;</code> 效果完全一样，<b>没人看它的值</b>。'],
    keys: [
      '<span>++x</span>　先加 1，表达式的值是新的',
      '<span>x++</span>　表达式先交旧值，然后 x 加 1',
      '<span>单独成句没区别</span>　x++ 和 ++x 一样',
      '<span>一个式子里别自增两次</span>　i = i++ 是未定义行为'
    ],
    tip: '看加号站哪边：站前面先干活，站后面先交旧值。'
  }
  ],

  tf: [
    { q: '<code>++x</code> 先把 x 加 1，再用加完的新值。',
      a: true, why: '前缀就是“先干活再说话”，所以表达式的值是新值。' },
    { q: '<code>x++</code> 这个表达式的值是 x 加完之后的值。',
      a: false, why: '后缀先交旧值，加 1 发生在后面。' },
    { q: '单独写成一句 <code>x++;</code> 和 <code>++x;</code>，效果完全一样。',
      a: true, why: '没参与任何表达式，就只是让 x 加 1，两种写法等价。' },
    { q: '<code>int a = 2; int b = a++;</code> 之后 b 是 2，a 是 3。',
      a: true, why: 'b 先拿到旧值 2，然后 a 才加 1 变成 3。' },
    { q: '<code>int a = 2; int b = ++a;</code> 之后 b 是 2。',
      a: false, why: 'a 先变成 3，b 拿到的是 3，两个都是 3。' },
    { q: 'x 是 3 的时候，<code>cout &lt;&lt; x++;</code> 输出 4。',
      a: false, why: '先输出旧值 3，然后 x 才变 4。' },
    { q: '<code>i = i++;</code> 属于未定义行为，结果不确定。',
      a: true, why: '一个表达式里对同一变量改了又改，标准没说该听谁的。' },
    { q: '<code>cout &lt;&lt; x++ &lt;&lt; x++;</code> 的求值顺序是确定的。',
      a: false, why: '同一句里自增两次，顺序不确定，也属于未定义行为。' },
    { q: '对 int 来说，<code>++x</code> 比 <code>x++</code> 快很多。',
      a: false, why: '整数上两者几乎没差别，别在这种地方纠结性能。' },
    { q: 'for 循环第三段写 <code>i++</code> 还是 <code>++i</code>，结果一样。',
      a: true, why: '那里只需要“加 1”，没人用它的返回值，习惯写 i++。' }
  ],

  review: {
    title: '换个说法：前缀先加油再出发，后缀先出发再加油',
    body: [
      '把“加 1”想成加油，把“表达式的值”想成出发时的油表读数。',
      '前缀先加油再出发，油表读数已经是新的；后缀先出发，油表读数还是旧的，回头才去加油。'
    ],
    demo: `
      <svg viewBox="0 0 520 160">
        <g class="sl" style="animation-delay:.05s">
          <rect x="12" y="26" width="236" height="106" rx="10" fill="#f5f9fc" stroke="#d6e2ea" stroke-width="2"/>
          <text x="30" y="56" font-size="12.5" font-weight="800" fill="#31607d">++x：先加 1</text>
          <text x="30" y="82" font-family="Consolas,monospace" font-size="13" fill="#1e2a35">x: 3 &#8594; 4</text>
          <text x="30" y="110" font-family="Consolas,monospace" font-size="13" fill="#2f6b2f">值：4</text>
        </g>
        <g class="sl" style="animation-delay:.5s">
          <rect x="272" y="26" width="236" height="106" rx="10" fill="#f5f9fc" stroke="#d6e2ea" stroke-width="2"/>
          <text x="290" y="56" font-size="12.5" font-weight="800" fill="#8a6a00">x++：先用旧值</text>
          <text x="290" y="82" font-family="Consolas,monospace" font-size="13" fill="#1e2a35">值：3</text>
          <text x="290" y="110" font-family="Consolas,monospace" font-size="13" fill="#a3332c">x: 3 &#8594; 4（后补）</text>
        </g>
      </svg>`,
    note: '两条路的终点都是 x 变成 4，只有“交出去的那个数”不一样'
  },

  mc: [
    { q: '<code>int a = 2; int b = a++;</code> 之后 a 和 b 分别是几？',
      opts: ['a=3, b=2', 'a=3, b=3', 'a=2, b=2'], a: 0,
      why: '后缀先用旧值：b 拿 2，然后 a 才变 3。' },
    { q: '<code>int a = 2; int b = ++a;</code> 之后 b 是几？',
      opts: ['2', '3'], a: 1,
      why: '前缀先加 1，a 变 3，b 拿到的就是 3。' },
    { q: '<code>int x = 3; cout &lt;&lt; x++;</code> 输出什么？',
      opts: ['3', '4'], a: 0,
      why: '先输出旧值 3，输出完 x 才变 4。' },
    { q: '<code>int x = 3; cout &lt;&lt; ++x;</code> 输出什么？',
      opts: ['3', '4'], a: 1,
      why: '先加 1 变成 4，再输出 4。' },
    { q: '<code>int x = 7, y = 8; int a = y - (x++);</code> 之后 a 是几？',
      opts: ['1', '0', '-1'], a: 0,
      why: 'x 先按 7 参与运算：8 - 7 = 1，算完 x 才变 8。' },
    { q: '<code>int x = 7, y = 8; int a = y - (++x);</code> 之后 a 是几？',
      opts: ['1', '0', '-1'], a: 1,
      why: 'x 先加 1 变成 8，再参与减法：8 - 8 = 0。和上一题只差加号的位置。' },
    { q: '<code>int a = 4; cout &lt;&lt; a--;</code> 输出什么？',
      opts: ['4', '3'], a: 0,
      why: '后缀先交旧值 4，输出完 a 才变 3。' },
    { q: '<code>int a = 4; int b = --a;</code> 之后 b 是几？',
      opts: ['4', '3'], a: 1,
      why: '前缀先减 1，a 变 3，b 拿到 3。' },
    { q: '下面哪一句是未定义行为？',
      opts: ['<code>i = i++;</code>', '<code>x++;</code>', '<code>int b = a++;</code>'], a: 0,
      why: '同一句里既赋值又自增同一个变量，结果不确定。' },
    { q: '<code>int n = 10; n--; n--; cout &lt;&lt; n;</code> 输出什么？',
      opts: ['8', '9', '7'], a: 0,
      why: '两句各自减 1，10 先变 9 再变 8。' }
  ],

  fill: [
    { ask: '让 b 等于 a 加 1 之后的 3（前缀）',
      code: 'int a = 2;\nint b = ____a;',
      answers: ['++'],
      hint: '两个加号写在变量前面' },

    { ask: '让 b 拿到旧值 2（后缀）',
      code: 'int a = 2;\nint b = a____;',
      answers: ['++'],
      hint: '两个加号写在变量后面' },

    { ask: 'a 是 4，让 b 先减 1 再用，b 等于 3',
      code: 'int a = 4;\nint b = ____a;',
      answers: ['--'],
      hint: '先减再用，两个减号写在变量前面' },

    { ask: 'x 是 3，先输出旧值，之后 x 变 4',
      code: 'int x = 3;\ncout << ____;   // 输出 3，之后 x 变 4',
      answers: ['x++'],
      hint: '后缀写法：变量名在前，两个加号在后' },

    { ask: 'y 是 3，先加 1 再输出 4',
      code: 'int y = 3;\ncout << ____;   // 输出 4',
      answers: ['++y'],
      hint: '前缀写法：两个加号在变量名前面' },

    { ask: 'x 是 6，先输出旧值，之后 x 变 5',
      code: 'int x = 6;\ncout << ____;   // 输出 6，之后 x 变 5',
      answers: ['x--'],
      hint: '后缀自减：变量名在前，两个减号在后' },

    { ask: 'x 是 6，先减 1 再输出 5',
      code: 'int x = 6;\ncout << ____;   // 输出 5',
      answers: ['--x'],
      hint: '前缀自减：两个减号在变量名前面' },

    { ask: 'a 是 4，一句话输出 4 和 5',
      code: "int a = 4;\ncout << ____ << ' ' << a;   // 输出 4 5",
      answers: ['a++'],
      hint: '要先交旧值 4，所以用后缀，变量叫 a' },

    { ask: 'for 循环里让 i 每次加 1',
      code: 'for (int i = 0; i <= 5; i____)\n    sum += i;',
      answers: ['++'],
      hint: '循环第三段，两个加号接在变量后面' },

    { ask: 'a 是 4，先输出再减 1，屏幕上出现 4 和 3',
      code: "int a = 4;\ncout << ____ << ' ' << a;   // 输出 4 3",
      answers: ['a--'],
      hint: '后缀自减，变量叫 a，两个减号在后' }
  ]
};
