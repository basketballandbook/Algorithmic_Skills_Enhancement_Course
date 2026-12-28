/* 第 4 课 · cout 输出与链式写法 —— 场景：潜水艇 */
window.LESSON_04 = {
  id: 'L04',
  no: '第 4 课',
  title: 'cout 输出与链式写法',
  desc: '<< 的方向 / 不加空格',
  scene: 'sub',

  teach: [
  {
    tag: '第 4 课 · 方向别写反',
    lead: '<code>cout</code> 是电脑的嘴，<code>&lt;&lt;</code> 是把话往嘴里送的那个箭头。',
    body: [
      '方向别写反：<code>cout &lt;&lt; 数据;</code>。<code>&gt;&gt;</code> 是给 <code>cin</code> 用的，数据从键盘往里流。',
      '箭头可以一路接下去：<code>cout &lt;&lt; "x = " &lt;&lt; 5 &lt;&lt; endl;</code>。从左往右依次送出，最后 <code>endl</code> 换行。'
    ]
  },
  {
    tag: '第 4 课 · 一个接一个送出去',
    demo: `
      <svg viewBox="0 0 540 178">
        <g class="sl" style="animation-delay:.05s">
          <rect x="16" y="56" width="46" height="46" rx="10" fill="#e8f5fa" stroke="#a9d3e0" stroke-width="2.5"/>
          <text x="39" y="86" font-family="Consolas,monospace" font-size="17" text-anchor="middle" fill="#14678a" font-weight="700">3</text>
          <text x="39" y="122" font-size="11.5" text-anchor="middle" fill="#7b93a3">变量 a</text>
        </g>
        <g class="sl" style="animation-delay:.35s">
          <rect x="72" y="56" width="46" height="46" rx="10" fill="#fff6dc" stroke="#e8cf94" stroke-width="2.5"/>
          <text x="95" y="86" font-family="Consolas,monospace" font-size="13" text-anchor="middle" fill="#8a6a00" font-weight="700">" "</text>
          <text x="95" y="122" font-size="11.5" text-anchor="middle" fill="#a9946f">空格</text>
        </g>
        <g class="sl" style="animation-delay:.65s">
          <rect x="128" y="56" width="46" height="46" rx="10" fill="#e8f5fa" stroke="#a9d3e0" stroke-width="2.5"/>
          <text x="151" y="86" font-family="Consolas,monospace" font-size="17" text-anchor="middle" fill="#14678a" font-weight="700">5</text>
          <text x="151" y="122" font-size="11.5" text-anchor="middle" fill="#7b93a3">变量 b</text>
        </g>
        <g class="ap" style="animation-delay:.85s" stroke="#1f8fb5" stroke-width="3" fill="none" stroke-linecap="round">
          <line class="flow" x1="184" y1="79" x2="286" y2="79"/>
          <path d="M286 73 l10 6 l-10 6 Z" fill="#1f8fb5" stroke="none"/>
        </g>
        <text class="ap" style="animation-delay:.95s" x="236" y="62" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1f8fb5">一个一个送过去</text>
        <g class="ap" style="animation-delay:1.25s">
          <rect x="300" y="40" width="222" height="92" rx="10" fill="#1e2a35"/>
          <text x="318" y="88" font-family="Consolas,monospace" font-size="24" fill="#8ee08e">3 5</text>
          <text x="318" y="114" font-size="11.5" fill="#7d97a8">屏幕上就是这个，中间的空格也是送的</text>
        </g>
      </svg>`,
    note: '三个数据排着队进屏幕，中间那个空格是 " " 送进去的',
    body: ['两个“不会”必须记住：<b>不会自动加空格</b>，<b>不会自动换行</b>。<code>cout &lt;&lt; 1 &lt;&lt; 2 &lt;&lt; 3;</code> 屏幕上就是 <code>123</code>。']
  },
  {
    tag: '第 4 课 · 引号决定“吐字”还是“算数”',
    body: ['引号决定“原样吐出”还是“先算再吐”：<code>cout &lt;&lt; "1 + 2"</code> 输出 <code>1 + 2</code>；<code>cout &lt;&lt; 1 + 2</code> 输出 <code>3</code>。单个字符用单引号，字符串用双引号。'],
    keys: [
      '<span>cout &lt;&lt; 数据;</span>　往屏幕送',
      '<span>cout &lt;&lt; a &lt;&lt; b &lt;&lt; endl;</span>　链式，从左往右',
      '<span>不自动加空格，不自动换行</span>',
      '<span>引号里原样输出，引号外先算再输出</span>'
    ],
    tip: '要空格就自己写 " "，要换行就自己写 endl。'
  }
  ],

  tf: [
    { q: '<code>cout</code> 配 <code>&lt;&lt;</code>，<code>cin</code> 配 <code>&gt;&gt;</code>。',
      a: true, why: '箭头方向就是数据的流向：往 cout 那边流用 &lt;&lt;，往变量那边流用 &gt;&gt;。' },
    { q: '<code>cout &lt;&lt; a &lt;&lt; b;</code> 输出的时候，中间会自动补一个空格。',
      a: false, why: 'cout 什么都不会补。a 是 3、b 是 5，输出就是 35。' },
    { q: '<code>cout &lt;&lt; 1 &lt;&lt; 2 &lt;&lt; 3;</code> 屏幕上显示 <code>123</code>。',
      a: true, why: '一个接一个推出去，中间没有分隔，就黏在一起了。' },
    { q: '<code>cout &lt;&lt; 1 + 2;</code> 输出的是 <code>1+2</code> 这三个字符。',
      a: false, why: '引号外是表达式，先算成 3 再输出。想输出 1+2 要写成 "1 + 2"。' },
    { q: '<code>endl</code> 的作用是换行。',
      a: true, why: 'end line 的缩写，送到屏幕就是“换到下一行”。' },
    { q: '把 <code>endl</code> 写进引号里，变成 <code>"endl"</code>，也会换行。',
      a: false, why: '引号里是字符串，屏幕上就出现 e n d l 四个字母。' },
    { q: '单个字符用单引号，比如 <code>\'a\'</code>；字符串用双引号，比如 <code>"a"</code>。',
      a: true, why: '这是 C++ 的规矩。屏幕上看着一样，但字符长度是 1，字符串末尾还多一个 \\0。' },
    { q: '链式输出是从左往右，一个接一个往屏幕上送。',
      a: true, why: '所以 cout &lt;&lt; "x = " &lt;&lt; 5 先出“x = ”再出 5。' },
    { q: '<code>cout &gt;&gt; "hi";</code> 也能正常输出。',
      a: false, why: '方向写反了，编译直接报错。永远是 cout &lt;&lt;。' },
    { q: '表达式会先算出结果，再把结果输出。',
      a: true, why: 'cout &lt;&lt; 7 / 2 输出 3；cout &lt;&lt; 10 / 4.0 输出 2.5。' }
  ],

  review: {
    title: '换个说法：cout 是传送带，只管推不管排版',
    body: [
      '把 cout 想成一条传送带：你放什么它推什么，一个接一个，中间<b>不夹带任何东西</b>。',
      '所以要空格就塞一个空格 <code>" "</code>，要换行就塞一个 <code>endl</code>。排版全是你自己的事。'
    ],
    demo: `
      <svg viewBox="0 0 540 168">
        <g class="sl" style="animation-delay:.05s">
          <rect x="10" y="24" width="240" height="34" rx="8" fill="#1e2a35"/>
          <text x="24" y="47" font-family="Consolas,monospace" font-size="12.5" fill="#e6f1f7">cout &lt;&lt; a &lt;&lt; b &lt;&lt; endl;</text>
          <rect x="30" y="72" width="200" height="56" rx="8" fill="#fff" stroke="#d6e2ea" stroke-width="2.5"/>
          <text x="48" y="108" font-family="Consolas,monospace" font-size="20" fill="#a3332c">35</text>
          <text x="120" y="108" font-size="12" fill="#8aa1b0">黏在一起了</text>
        </g>
        <g class="sl" style="animation-delay:.55s">
          <rect x="290" y="24" width="240" height="34" rx="8" fill="#1e2a35"/>
          <text x="304" y="47" font-family="Consolas,monospace" font-size="12.5" fill="#e6f1f7">cout &lt;&lt; a &lt;&lt; " " &lt;&lt; b;</text>
          <rect x="310" y="72" width="200" height="56" rx="8" fill="#fff" stroke="#a9d3a0" stroke-width="2.5"/>
          <text x="328" y="108" font-family="Consolas,monospace" font-size="20" fill="#2f6b2f">3 5</text>
          <text x="410" y="108" font-size="12" fill="#5c7d5c">中间有空格</text>
        </g>
        <text class="ap" style="animation-delay:1.1s" x="272" y="106" font-size="13" font-weight="800" text-anchor="middle" fill="#8aa1b0">VS</text>
      </svg>`,
    note: '差的只是中间那句 " "，其它一个字都没改'
  },

  mc: [
    { q: '想让 a 和 b 之间有一个空格，写哪一句？',
      opts: ['<code>cout &lt;&lt; a &lt;&lt; " " &lt;&lt; b;</code>', '<code>cout &lt;&lt; a &lt;&lt; b;</code>'],
      a: 0, why: '空格要自己送，cout 不会替你加。' },
    { q: '<code>cout &lt;&lt; 7 / 2;</code> 输出什么？',
      opts: ['3.5', '3'],
      a: 1, why: '两个整数相除，小数部分直接丢掉。' },
    { q: '<code>cout &lt;&lt; 10 / 4.0;</code> 输出什么？',
      opts: ['2', '2.5'],
      a: 1, why: '4.0 是小数，于是按小数除法算，结果是 2.5。' },
    { q: '想输出两行数字，中间怎么断开？',
      opts: ['只要写一个 endl 就够了', '每行末尾各写一个 endl'],
      a: 1, why: 'endl 只换一次行，两行就要两个。' },
    { q: '<code>cout &lt;&lt; \'a\';</code> 和 <code>cout &lt;&lt; "a";</code> 的区别是？',
      opts: ['完全没区别', '单引号是字符，双引号是字符串（末尾多一个 \\0）'],
      a: 1, why: '屏幕上一样，但类型不同：字符长 1，字符串多一个结束符。' },
    { q: '<code>cout &lt;&lt; "x = " &lt;&lt; 5 &lt;&lt; endl;</code> 输出什么？',
      opts: ['x = 5', 'x = 5 endl'],
      a: 0, why: 'endl 是换行指令，不会把字母印出来。' },
    { q: '想让“姓名”和“分数”两列对齐，用什么？',
      opts: ['<code>\\t</code>：制表符', '空格：多按几下'],
      a: 0, why: '制表符会自动跳到下一个对齐位置，比一串空格整齐。' },
    { q: '<code>cout &lt;&lt; "1 + 2 = " &lt;&lt; 1 + 2;</code> 输出什么？',
      opts: ['1 + 2 = 1 + 2', '1 + 2 = 3'],
      a: 1, why: '引号里的原样输出，引号外的先算成 3。' },
    { q: '<code>endl</code> 误写成 <code>end1</code>（数字 1）会怎样？',
      opts: ['照样换行', '编译报错，说 end1 没有声明'],
      a: 1, why: '一个字之差，就是另一个名字了，编译器不认识。' },
    { q: '<code>cout &lt;&lt; "a" &lt;&lt; "b" &lt;&lt; "c";</code> 输出什么？',
      opts: ['abc', 'a b c'],
      a: 0, why: '三段字符串一个接一个，中间没有东西，所以是 abc。' }
  ],

  fill: [
    { ask: '让屏幕输出 hi',
      code: 'cout ____ "hi";',
      answers: ['<<'],
      hint: '两个小于号，方向朝 cout' },

    { ask: '先算 1 + 2，再换行',
      code: 'cout << 1 + 2 ____ endl;',
      answers: ['<<'],
      hint: '接在 endl 前面，还是那两个小于号' },

    { ask: '输完 b 之后换行',
      code: 'cout << a << " " << b << ____;',
      answers: ['endl'],
      hint: '四个字母，意思是一行结束' },

    { ask: '输出 <code>a=1</code>（中间没有空格）',
      code: 'cout << "a=" ____ 1 << endl;',
      answers: ['<<'],
      hint: '把字符串和数字接起来' },

    { ask: '把 1 2 3 用空格隔开，输出完换行',
      code: "cout << 1 << ' ' << 2 << ' ' << 3 << ____;",
      answers: ['endl'],
      hint: '最后要换一行' },

    { ask: '让“姓名”和“分数”两列对齐',
      code: 'cout << "姓名" << ____ << "分数" << endl;',
      answers: ["'\\t'"],
      hint: '制表符：单引号里面写反斜杠 t' },

    { ask: '输出单个字符 a',
      code: 'cout << ____ << endl;',
      answers: ["'a'"],
      hint: '单个字符用单引号包起来' },

    { ask: '让 7 除以它，结果输出 3',
      code: 'cout << 7 / ____ << endl;',
      answers: ['2'],
      hint: '整数除法，7 除以几得 3' },

    { ask: '原样输出字符串 hello',
      code: 'cout << ____ << endl;',
      answers: ['"hello"'],
      hint: '字符串要带一对双引号' },

    { ask: '让 10 除以它，结果输出 2.5',
      code: 'cout << 10 / ____ << endl;',
      answers: ['4.0'],
      hint: '写成小数，才会按小数除法算' }
  ]
};
