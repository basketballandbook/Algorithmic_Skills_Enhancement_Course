/* 第 11 课 · 复合赋值运算符 —— 场景：压路机 */
window.LESSON_11 = {
  id: 'L11',
  no: '第 11 课',
  title: '复合赋值运算符',
  desc: '+= 就是 a = a + b',
  scene: 'roller',

  teach: [
  {
    tag: '第 11 课 · 一个符号顶两句',
    lead: '<code>a += b</code> 说的就是 <code>a = a + b</code>：先算，再存回 a 自己。',
    body: [
      '一共五个：<code>+=</code> <code>-=</code> <code>*=</code> <code>/=</code> <code>%=</code>。读法都一样——「加完再存回去」「减完再存回去」。',
      '它不是偷懒的简写，规则和长写法完全一致，连类型都不变：<code>int a = 5; a /= 2;</code> 得到 2，不是 2.5。'
    ]
  },
  {
    tag: '第 11 课 · 看它怎么变',
    demo: `
      <svg viewBox="0 0 540 176">
        <g class="ap" style="animation-delay:.05s">
          <rect x="10" y="10" width="300" height="30" rx="8" fill="#1e2a35"/>
          <text x="24" y="30" font-family="Consolas,monospace" font-size="13" fill="#e6f1f7">int a = 10;</text>
          <text x="330" y="30" font-size="12.5" fill="#5d7385" font-weight="700">a 里面是 10</text>
        </g>
        <g class="ap" style="animation-delay:.4s">
          <rect x="10" y="48" width="300" height="30" rx="8" fill="#1e2a35"/>
          <text x="24" y="68" font-family="Consolas,monospace" font-size="13" fill="#ffd166">a += 5;</text>
          <text x="330" y="68" font-size="12.5" fill="#5d7385" font-weight="700">10 + 5 → a 变 15</text>
        </g>
        <g class="ap" style="animation-delay:.8s">
          <rect x="10" y="86" width="300" height="30" rx="8" fill="#1e2a35"/>
          <text x="24" y="106" font-family="Consolas,monospace" font-size="13" fill="#ffd166">a *= 2;</text>
          <text x="330" y="106" font-size="12.5" fill="#5d7385" font-weight="700">15 * 2 → a 变 30</text>
        </g>
        <g class="ap" style="animation-delay:1.2s">
          <rect x="10" y="124" width="300" height="30" rx="8" fill="#1e2a35"/>
          <text x="24" y="144" font-family="Consolas,monospace" font-size="13" fill="#ffd166">a %= 7;</text>
          <text x="330" y="144" font-size="12.5" fill="#5d7385" font-weight="700">30 % 7 → a 变 2</text>
        </g>
      </svg>`,
    note: '每一步都在 a 自己身上改，右边的数字算完才和 a 见面',
    body: ['累加写 <code>sum += i;</code>，累乘写 <code>fact *= i;</code>，这两个是最常用的地方。']
  },
  {
    tag: '第 11 课 · 记这几句',
    body: ['优先级和 <code>=</code> 一样低，右边会先整个算完：<code>a += 2 * 3</code> 是 <code>a += 6</code>，不是 <code>a + 2</code> 再乘 3。'],
    keys: [
      '<span>a += b</span>　等价于 a = a + b',
      '<span>a -= b　a *= b　a /= b　a %= b</span>　同道理',
      '<span>右边先算完</span>　a += 2 * 3 就是 a += 6',
      '<span>左边必须是变量</span>　a + b += 2 不合法'
    ],
    tip: '看见 +=，脑里就念「等于自己加它」。'
  }
  ],

  tf: [
    { q: '<code>a += b</code> 和 <code>a = a + b</code> 做的事完全一样。',
      a: true, why: '短写法而已，算出来的数和长写法一个字都不差。' },
    { q: '<code>int a = 5; a /= 2;</code> 之后 a 是 2.5。',
      a: false, why: 'a 是 int，还是整数除法，小数部分直接丢掉，a 是 2。' },
    { q: '<code>a += 2 * 3;</code> 是先算 2 * 3，再把 6 加到 a 上。',
      a: true, why: '* 的优先级比 += 高，右边先算完。' },
    { q: '<code>a + b += 2;</code> 是合法的写法。',
      a: false, why: '复合赋值左边只能是一个变量，a + b 是表达式，编译报错。' },
    { q: '<code>sum += i;</code> 常用来累加，<code>fact *= i;</code> 常用来累乘。',
      a: true, why: '一个往和里加，一个往积里乘，是这两个符号最典型的用法。' },
    { q: '用了复合赋值，变量 a 的类型会跟着右边变（int 会变成 double）。',
      a: false, why: 'a 的类型不变，右边算完转成 a 的类型，该截断还是截断。' },
    { q: '<code>int a = 5; a *= 1.5;</code> 之后 a 是 7.5。',
      a: false, why: '5 × 1.5 = 7.5，存进 int 会截断，a 是 7。' },
    { q: '<code>a &lt;&lt;= 1</code> 对非负数来说，等价于 <code>a *= 2</code>。',
      a: true, why: '左移一位就是乘 2，位运算版的复合赋值。' },
    { q: '<code>a += b</code> 写成 <code>a == b</code>，只是变短了，意思不变。',
      a: false, why: '== 是比较，这句根本没改 a，编译能过但完全不是一回事。' },
    { q: '复合赋值的优先级和 <code>=</code> 一样低。',
      a: true, why: '所以右边的表达式会先算完，再交给 +=。' }
  ],

  review: {
    title: '换个说法：五个符号是五台压路机，压完还留在原地',
    body: [
      '把 a 想成一段路：<code>a += b</code> 就是开压路机上去压一遍，压完路还是那段路，只是变厚了。',
      '好处有三个：短、a 只写一遍不容易写错、一眼看出「在累加」。'
    ],
    demo: `
      <svg viewBox="0 0 540 168">
        <g class="sl" style="animation-delay:.05s">
          <text x="112" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#a3332c">长写法</text>
          <rect x="10" y="36" width="204" height="38" rx="8" fill="#1e2a35"/>
          <text x="24" y="60" font-family="Consolas,monospace" font-size="13" fill="#e6f1f7">a = a + b;</text>
          <text x="24" y="98" font-size="12" fill="#7b93a3">a 写了两遍，写错一个就是 bug</text>
        </g>
        <text class="ap" style="animation-delay:.8s" x="270" y="80" font-size="13" font-weight="800" text-anchor="middle" fill="#8aa1b0">VS</text>
        <g class="sl" style="animation-delay:.4s">
          <text x="412" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#2f6b2f">短写法</text>
          <rect x="310" y="36" width="204" height="38" rx="8" fill="#1e2a35"/>
          <text x="324" y="60" font-family="Consolas,monospace" font-size="13" fill="#ffd166">a += b;</text>
          <text x="324" y="98" font-size="12" fill="#5c7d5c">a 只写一遍</text>
        </g>
        <text class="ap" style="animation-delay:1.2s" x="270" y="140" font-size="12.5" text-anchor="middle" fill="#8a6a00" font-weight="700">两边算出来的数一模一样</text>
      </svg>`,
    note: '省下的不只是几个字符，更是「抄错变量名」这种 bug'
  },

  mc: [
    { q: '<code>int a = 10; a -= 3;</code> 之后 a 是多少？',
      opts: ['7', '13', '3'],
      a: 0, why: 'a = 10 - 3，存回 a 就是 7。' },
    { q: '<code>a *= 2;</code> 等价于哪一句？',
      opts: ['<code>a = a * 2;</code>', '<code>a = 2 * 2;</code>', '<code>a * 2 = a;</code>'],
      a: 0, why: '乘完存回自己，右边是 a 乘 2，不是常量乘常量。' },
    { q: '<code>int a = 7; a /= 2;</code> 之后 a 是多少？',
      opts: ['3.5', '3', '4'],
      a: 1, why: 'a 是 int，整数除法，小数丢掉，不是四舍五入。' },
    { q: '<code>int a = 5; a %= 2;</code> 之后 a 是多少？',
      opts: ['2', '1', '2.5'],
      a: 1, why: '5 除以 2 余 1，% 要的是余数。' },
    { q: '<code>int a = 1; a += 2 * 3;</code> 之后 a 是多少？',
      opts: ['6', '7', '9'],
      a: 1, why: '先算 2 * 3 = 6，再加到 1 上，得 7。' },
    { q: '累加 1 到 n，空里该填什么：<code>sum ____ i;</code>',
      opts: ['<code>+=</code>', '<code>=+</code>', '<code>=</code>'],
      a: 0, why: '累加用 +=；=+ 不是复合赋值，只会把 i 存进 sum。' },
    { q: '<code>int a = 5; a *= 1.5;</code> 之后 a 是多少？',
      opts: ['7.5', '7', '8'],
      a: 1, why: '5 × 1.5 = 7.5，a 是 int，小数被截掉，是 7。' },
    { q: '下面哪一句编译会报错？',
      opts: ['<code>a + b += 2;</code>', '<code>a += 2;</code>', '<code>a *= b + 1;</code>'],
      a: 0, why: '复合赋值左边必须是变量，a + b 是表达式，不能用。' },
    { q: '<code>int a = 4; a /= 2; a *= 3;</code> 之后 a 是多少？',
      opts: ['6', '12', '2'],
      a: 0, why: '先 4 / 2 = 2，再 2 * 3 = 6。' },
    { q: '<code>a &lt;&lt;= 1;</code> 等价于哪一句？',
      opts: ['<code>a = a * 2;</code>', '<code>a = a + 1;</code>', '<code>a = a / 2;</code>'],
      a: 0, why: '左移一位就是乘 2（对非负数来说）。' }
  ],

  fill: [
    { ask: '让 a 变成 8',
      code: 'int a = 5;\na ____ 3;',
      answers: ['+='],
      hint: '加号和等号挨着写，两个字符' },

    { ask: '让 a 变成 3',
      code: 'int a = 5;\na ____ 2;',
      answers: ['-='],
      hint: '减号和等号挨着写' },

    { ask: '让 a 变成 10',
      code: 'int a = 5;\na ____ 2;',
      answers: ['*='],
      hint: '乘号和等号挨着写' },

    { ask: '让 a 变成 2（整数除法）',
      code: 'int a = 5;\na ____ 2;',
      answers: ['/='],
      hint: '除号和等号挨着写' },

    { ask: '让 a 变成 1（取余）',
      code: 'int a = 5;\na ____ 2;',
      answers: ['%='],
      hint: '百分号和等号挨着写' },

    { ask: '算出屏幕上打印的数字',
      code: 'int a = 10;\na += 2 * 3;\ncout << a;  // 输出 ____',
      answers: ['16'],
      hint: '先算 2 乘 3 得 6，再加到 10 上' },

    { ask: '算出屏幕上打印的数字',
      code: 'int a = 5;\na *= 1.5;\ncout << a;  // 输出 ____',
      answers: ['7'],
      hint: '乘完是七点五，存进 int 只留整数部分' },

    { ask: '算出屏幕上打印的数字',
      code: 'int a = 7;\na /= 2;\ncout << a;  // 输出 ____',
      answers: ['3'],
      hint: '七除以二，整数除法，小数扔掉' },

    { ask: '累乘出 1 到 10 的乘积',
      code: 'long long f = 1;\nfor (int i = 1; i <= 10; i++) f ____ i;',
      answers: ['*='],
      hint: '往积里乘，用乘号配等号' },

    { ask: '把 a 乘以 2（位运算版）',
      code: 'int a = 5;\na ____ 1;',
      answers: ['<<='],
      hint: '两个小于号后面再跟一个等号' }
  ]
};
