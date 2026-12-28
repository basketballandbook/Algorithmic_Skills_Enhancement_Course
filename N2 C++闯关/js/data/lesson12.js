/* 第 12 课 · == 与 = —— 场景：有轨电车 */
window.LESSON_12 = {
  id: 'L12',
  no: '第 12 课',
  title: '== 与 =',
  desc: '一个动作，一个判断',
  scene: 'tram',

  teach: [
  {
    tag: '第 12 课 · 一个动作，一个判断',
    lead: '<code>=</code> 是「把右边的值放进去」，<code>==</code> 是「问一句相等吗」。',
    body: [
      '<code>a = 1;</code> 把 1 放进 a，a 真的变了，整个表达式的值也是 1。',
      '<code>a == 1;</code> 只是问「a 是不是 1」，答案是 <code>true</code> 或 <code>false</code>，a 一点没动。',
      '在 if 里写错最要命：<code>if (a = 1)</code> 先把 a 改成 1，再拿这个 1 去当条件。'
    ]
  },
  {
    tag: '第 12 课 · 差一个等号，差很远',
    demo: `
      <svg viewBox="0 0 540 180">
        <g class="sl" style="animation-delay:.05s">
          <text x="120" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#2f6b2f">比较：只问，不改</text>
          <rect x="14" y="36" width="212" height="38" rx="8" fill="#1e2a35"/>
          <text x="30" y="60" font-family="Consolas,monospace" font-size="13" fill="#8ee08e">if (a == 1)</text>
          <rect x="14" y="86" width="212" height="52" rx="8" fill="#fff" stroke="#a9d3a0" stroke-width="2.5"/>
          <text x="34" y="118" font-size="13" fill="#2f6b2f" font-weight="700">a 还是原来的 5</text>
        </g>
        <text class="ap" style="animation-delay:.85s" x="270" y="80" font-size="13" font-weight="800" text-anchor="middle" fill="#8aa1b0">VS</text>
        <g class="sl" style="animation-delay:.4s">
          <text x="414" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#a3332c">赋值：把 a 改了</text>
          <rect x="308" y="36" width="212" height="38" rx="8" fill="#1e2a35"/>
          <text x="324" y="60" font-family="Consolas,monospace" font-size="13" fill="#ffd166">if (a = 1)</text>
          <rect x="308" y="86" width="212" height="52" rx="8" fill="#fff" stroke="#e8b4b0" stroke-width="2.5"/>
          <text x="328" y="118" font-size="13" fill="#a3332c" font-weight="700">a 变成 1，条件恒真</text>
        </g>
      </svg>`,
    note: '只差一个等号，a 的下场完全不同：一个没动，一个被改掉了',
    body: ['为什么恒真？因为赋值表达式的值就是「赋进去的那个数」，1 不是零，条件就算成立。']
  },
  {
    tag: '第 12 课 · 记这几句',
    body: ['编译器其实会提醒你：开 <code>-Wall</code> 会警告「你在把赋值当条件用」。看到这句话，八成是把 <code>==</code> 写成了 <code>=</code>。'],
    keys: [
      '<span>= 赋值</span>　a = 1; 把 1 放进 a，a 变了',
      '<span>== 比较</span>　a == 1 只问不改，值是 true / false',
      '<span>if (a = 0) 恒假，if (a = 1) 恒真</span>',
      '<span>防法：常量放左边</span>　写 0 == a，误写成 0 = a 直接报错'
    ],
    tip: 'if 的括号里看见孤零零一个等号，先当成 bug 查一遍。'
  }
  ],

  tf: [
    { q: '<code>=</code> 是赋值，<code>==</code> 是比较。',
      a: true, why: '一个是「放进去」的动作，一个是「相等吗」的判断。' },
    { q: '<code>if (a = 0)</code> 这个分支的条件永远成立。',
      a: false, why: '赋值表达式的值是 0，0 当条件就是假，分支永远不执行。' },
    { q: '<code>if (a = 1)</code> 会把 a 改成 1，而且分支一定执行。',
      a: true, why: 'a 被赋成 1，这个 1 又拿来当条件，非零为真。' },
    { q: '<code>while (x = 0)</code> 里的循环一次都跑不起来。',
      a: true, why: '条件是 0，恒假，循环体一次都不进。' },
    { q: '<code>cout &lt;&lt; (a == 5);</code> 屏幕上打印的是 1 或 0。',
      a: true, why: 'bool 默认按数字打印，true 出 1，false 出 0。' },
    { q: '<code>a == 1;</code> 这句会把 a 变成 1。',
      a: false, why: '这是比较，只算出一个 true/false 就扔掉了，a 不变。' },
    { q: '赋值表达式的值，就是被赋进去的那个数。',
      a: true, why: '所以 a = 7 的值是 7，cout 出来也是 7。' },
    { q: '编译器看到 <code>if (a = 1)</code> 这种写法，不会给任何提示。',
      a: false, why: '开 -Wall 会警告 suggest parentheses around assignment，就是提醒你这里可疑。' },
    { q: '两个浮点数可以直接用 <code>==</code> 判断相等。',
      a: false, why: '浮点有误差，0.1 + 0.2 就不等于 0.3，要用相减小于 EPS 的办法。' },
    { q: '<code>if (a = 1)</code> 和 <code>if (a == 1)</code> 效果完全一样。',
      a: false, why: '前者恒真且改掉 a，后者才是真的在判断 a 是不是 1。' }
  ],

  review: {
    title: '换个说法：= 是充钱，== 是查余额',
    body: [
      '<code>a = 1</code> 像往饭卡里充钱——卡里的数真的变了，这就是赋值。',
      '<code>a == 1</code> 像刷卡查一下余额够不够——只得到一个「够 / 不够」的回答，卡里的钱一分没动。'
    ],
    demo: `
      <svg viewBox="0 0 540 170">
        <g class="sl" style="animation-delay:.05s">
          <rect x="16" y="34" width="204" height="46" rx="10" fill="#1e2a35"/>
          <text x="32" y="63" font-family="Consolas,monospace" font-size="13" fill="#e6f1f7">a = 1;</text>
          <text x="16" y="108" font-size="12.5" font-weight="700" fill="#2f6b2f">充钱：a 真的变成 1</text>
        </g>
        <text class="ap" style="animation-delay:.8s" x="270" y="66" font-size="13" font-weight="800" text-anchor="middle" fill="#8aa1b0">VS</text>
        <g class="sl" style="animation-delay:.4s">
          <rect x="310" y="34" width="204" height="46" rx="10" fill="#1e2a35"/>
          <text x="326" y="63" font-family="Consolas,monospace" font-size="13" fill="#ffd166">a == 1;</text>
          <text x="310" y="108" font-size="12.5" font-weight="700" fill="#7b93a3">查余额：只回 true / false</text>
        </g>
      </svg>`,
    note: '查完余额，卡里的数一点没变——这就是 == 和 = 的分水岭'
  },

  mc: [
    { q: '<code>if (a == 1)</code> 这句在做什么？',
      opts: ['问 a 是不是 1', '把 a 改成 1', '把 1 改成 a'],
      a: 0, why: '两个等号是比较，只得到一个 true/false 的回答。' },
    { q: '<code>int a = 5;</code> 之后执行 <code>if (a = 0)</code>，分支会执行吗？',
      opts: ['不会，条件是假', '会，条件是真'],
      a: 0, why: '赋进去的是 0，0 当条件就是假。' },
    { q: 'a 是 5 时，<code>cout &lt;&lt; (a == 5);</code> 打印什么？',
      opts: ['true', '1', '5'],
      a: 1, why: 'bool 默认按数字打印，true 出来是 1。' },
    { q: '<code>int a = 3;</code> 之后执行 <code>cout &lt;&lt; (a = 5);</code>，打印什么？',
      opts: ['3', '5', 'true'],
      a: 1, why: '赋值表达式的值就是赋进去的 5。' },
    { q: '想判断 a 等于 1，该写哪一句？',
      opts: ['<code>if (a = 1)</code>', '<code>if (a == 1)</code>', '<code>if (a === 1)</code>'],
      a: 1, why: '比较用两个等号；C++ 里没有三个等号这种东西。' },
    { q: '哪一种写法能防住「把 == 写成 =」？',
      opts: ['<code>if (0 == a)</code>', '<code>if (a == 0)</code>', '<code>if (a = 0)</code>'],
      a: 0, why: '常量放左边（Yoda 写法），万一写成 0 = a 编译器直接报错。' },
    { q: '<code>if (a = -1)</code> 的条件是真是假？',
      opts: ['假，值是负数', '真，-1 不是零'],
      a: 1, why: 'if 只看「是不是零」，负数也算真。' },
    { q: '<code>a = 7</code> 这个表达式的值是多少？',
      opts: ['7', 'true', 'a 原来那个值'],
      a: 0, why: '赋值表达式的值就是赋进去的数。' },
    { q: 'x 是 0 时，<code>while (x = 0)</code> 的循环跑几次？',
      opts: ['一次', '零次', '死循环'],
      a: 1, why: '条件是 0，一进去就是假，循环体一次都不跑。' },
    { q: '哪一句是「故意赋值又比较」，靠外面的括号保护？',
      opts: ['<code>if ((c = cin.get()) != EOF)</code>', '<code>if (c = cin.get() != EOF)</code>', '<code>if (c == cin.get())</code>'],
      a: 0, why: '先赋值再比较，赋值那部分必须自己加一层括号。' }
  ],

  fill: [
    { ask: '判断 a 是不是 5',
      code: 'int a = 5;\nif (a ____ 5) cout << "是 5";',
      answers: ['=='],
      hint: '要问相不相等，得写两个等号' },

    { ask: '把 a 改成 10',
      code: 'int a = 5;\na ____ 10;',
      answers: ['='],
      hint: '只放一个等号，把右边的数存进 a' },

    { ask: '算出屏幕上打印的数字',
      code: 'int a = 5;\ncout << (a == 5);  // 输出 ____',
      answers: ['1'],
      hint: '比较结果是 true，默认打印它对应的数字' },

    { ask: '算出屏幕上打印的数字',
      code: 'int a = 5;\ncout << (a = 5);  // 输出 ____',
      answers: ['5'],
      hint: '赋值表达式的值就是赋进去的那个数' },

    { ask: '用 Yoda 写法判断 a 是不是 0',
      code: 'int a = 0;\nif (____ == a) cout << "零";',
      answers: ['0'],
      hint: '零放在左边，这就是 Yoda 写法' },

    { ask: '说出屏幕上打印的字',
      code: 'int a = 3;\nif (a = 3) cout << "真"; else cout << "假";  // 输出 ____',
      answers: ['真'],
      hint: '非零当条件，就走 if 那一条分支' },

    { ask: '循环执行几次？填数字',
      code: 'int x = 0;\nwhile (x = 0) cout << "循环";  // 执行 ____ 次',
      answers: ['0'],
      hint: 'x 被赋成零，条件为假，一次都不跑' },

    { ask: '两个条件都成立才算真',
      code: 'int a = 1, b = 2;\nbool r = (a == 1) ____ (b == 2);\ncout << r;  // 输出 1',
      answers: ['&&'],
      hint: '两个条件都要成立，用两个 & 连起来' },

    { ask: '读入 n，判断它是不是 0',
      code: 'int n;\ncin >> n;\nif (n ____ 0) cout << "zero";\nelse cout << "other";',
      answers: ['=='],
      hint: '判断是否等于零，用两个等号' },

    { ask: '读一个字符，判断它不是 EOF',
      code: 'int c;\nif ((c = cin.get()) ____ EOF) cout << "读到";',
      answers: ['!='],
      hint: '不等于号：一个感叹号后面跟一个等号' }
  ]
};
