/* 第 5 课 · cin 读入的三个行为 —— 场景：校车 */
window.LESSON_05 = {
  id: 'L05',
  no: '第 5 课',
  title: 'cin 读入的三个行为',
  desc: '跳空白 / 按类型解析 / 失败就停',
  scene: 'bus',

  teach: [
  {
    tag: '第 5 课 · 一句话先说清',
    lead: '<code>cin &gt;&gt; a;</code> 就是把手伸向键盘，把敲的东西装进 a。',
    body: [
      '它有固定的三条动作：先跳过空格和回车，再按 a 的类型去读，读不动就停下并记一笔“失败”。',
      '所以敲 <code>3 5</code> 和分两行敲 <code>3</code>、<code>5</code>，对 <code>cin &gt;&gt; a &gt;&gt; b;</code> 来说完全一样。'
    ]
  },
  {
    tag: '第 5 课 · 看它怎么动',
    demo: `
      <svg viewBox="0 0 520 186">
        <g class="sl" style="animation-delay:.05s">
          <rect x="14" y="16" width="196" height="36" rx="8" fill="#1e2a35"/>
          <text x="28" y="40" font-family="Consolas,monospace" font-size="15" fill="#e6f1f7">3 5</text>
          <text x="14" y="70" font-size="11.5" fill="#7b93a3">键盘上敲的是「3 空格 5」</text>
        </g>
        <g class="ap" style="animation-delay:.55s" stroke="#1f8fb5" stroke-width="3" fill="none" stroke-linecap="round">
          <line class="flow" x1="220" y1="34" x2="296" y2="34"/>
          <path d="M296 28 l10 6 l-10 6 Z" fill="#1f8fb5" stroke="none"/>
        </g>
        <text class="ap" style="animation-delay:.65s" x="258" y="24" font-size="11" font-weight="700" text-anchor="middle" fill="#1f8fb5">空格被吃掉</text>
        <g class="ap" style="animation-delay:1s">
          <rect x="312" y="10" width="94" height="44" rx="10" fill="#e8f5fa" stroke="#a9d3e0" stroke-width="2.5"/>
          <text x="359" y="38" font-family="Consolas,monospace" font-size="16" text-anchor="middle" fill="#14678a" font-weight="700">a = 3</text>
          <rect x="312" y="62" width="94" height="44" rx="10" fill="#e8f5fa" stroke="#a9d3e0" stroke-width="2.5"/>
          <text x="359" y="90" font-family="Consolas,monospace" font-size="16" text-anchor="middle" fill="#14678a" font-weight="700">b = 5</text>
        </g>
        <g class="ap" style="animation-delay:1.45s">
          <rect x="14" y="104" width="392" height="66" rx="8" fill="#f5f9fc" stroke="#d6e2ea" stroke-width="2"/>
          <text x="28" y="128" font-size="12.5" fill="#31607d" font-weight="700">敲成三行也一样：3 回车 5</text>
          <text x="28" y="150" font-size="12" fill="#7b93a3">回车也算空白，cin 照样跳过</text>
        </g>
      </svg>`,
    note: '空格、Tab、回车都是空白，cin 读之前先全部吃掉',
    body: ['所以输入分隔符长什么样，你根本不用管。<code>cin &gt;&gt; a &gt;&gt; b;</code> 只管一个数一个数地拿。']
  },
  {
    tag: '第 5 课 · 读不动就变 0',
    body: ['变量是 <code>int</code>，输入里却来了字母：变量被置成 <b>0</b>，cin 进入失败状态，后面写多少遍 <code>cin &gt;&gt;</code> 都不再读东西。'],
    keys: [
      '<span>cin &gt;&gt; a;</span>　把键盘上的东西读进 a',
      '<span>自动跳过空格、Tab、回车</span>　三种都算空白',
      '<span>按变量类型解析</span>　int 读整数，double 读小数，char 读一个字符',
      '<span>读不动就失败</span>　变量变 0，后面的读入全部失效'
    ],
    tip: '先跳空白，按类型吃；吃不下就变 0，而且从此卡住。'
  }
  ],

  tf: [
    { q: '<code>cin &gt;&gt;</code> 会跳过输入里的空格和回车。',
      a: true, why: '空格、Tab、回车都算空白，读之前先被吃掉，所以不用管用户怎么敲。' },
    { q: '<code>cin &gt;&gt; a &gt;&gt; b;</code> 时，输入 <code>3 5</code> 和分两行敲 <code>3</code>、<code>5</code>，结果一样。',
      a: true, why: '换行也是空白，分隔符是空格还是回车没区别。' },
    { q: '<code>int a = 99; cin &gt;&gt; a;</code> 输入 <code>abc</code> 之后，a 还是 99。',
      a: false, why: '读入失败时变量被置为 0（C++11 起），原来的 99 也保不住。' },
    { q: 'cin 进入失败状态以后，后面再写 <code>cin &gt;&gt; b;</code> 还能正常读。',
      a: false, why: '失败状态不清除，后面的读入全部失效，什么也读不进来。' },
    { q: '<code>if (!cin)</code> 可以用来判断刚才的读入有没有失败。',
      a: true, why: 'cin 在需要 bool 的地方表示是否成功，!cin 为真就是失败。' },
    { q: '<code>cin &gt;&gt; ch;</code> 读 <code>char</code> 时，前面的空格也会被读进 ch。',
      a: false, why: 'cin &gt;&gt; 一律跳空白，想读空格字符得用 cin.get()。' },
    { q: '<code>int a; cin &gt;&gt; a;</code> 输入 <code>123abc</code>，a 会得到 123。',
      a: true, why: '变量是 int，读到字母就停，前面已经读进去的 123 保住。' },
    { q: '<code>int x; cin &gt;&gt; x;</code> 输入 <code>-42</code>，x 就是 -42。',
      a: true, why: '整数允许正负号，负号算数字的一部分。' },
    { q: '<code>cin.fail()</code> 返回 true 表示读入成功。',
      a: false, why: '反过来：fail() 返回 true 是失败，成功时返回 false。' },
    { q: '题目给了 3 个数，只读 2 个就开始算，结果也可能对。',
      a: false, why: '没读进来的数不参与计算，结果一定不对。' }
  ],

  review: {
    title: '换个说法：cin 是校车门口的检票员',
    body: [
      '检票员不管你排得多乱，先把挡在前面的空位（空格、回车）清掉，再一个个放人上车。',
      '他只认票的类型：整数票就找数字，一碰到字母就摆手，而且从这一刻起，后面的人一个也不放。'
    ],
    demo: `
      <svg viewBox="0 0 520 176">
        <g class="sl" style="animation-delay:.05s">
          <rect x="14" y="16" width="216" height="34" rx="8" fill="#1e2a35"/>
          <text x="26" y="39" font-family="Consolas,monospace" font-size="12" fill="#e6f1f7">cin &gt;&gt; a;   输入 35</text>
          <rect x="34" y="62" width="180" height="46" rx="8" fill="#fff" stroke="#a9d3a0" stroke-width="2.5"/>
          <text x="52" y="92" font-family="Consolas,monospace" font-size="17" fill="#2f6b2f">a = 35</text>
        </g>
        <text class="ap" style="animation-delay:.4s" x="256" y="106" font-size="13" font-weight="800" text-anchor="middle" fill="#8aa1b0">VS</text>
        <g class="sl" style="animation-delay:.55s">
          <rect x="288" y="16" width="218" height="34" rx="8" fill="#1e2a35"/>
          <text x="300" y="39" font-family="Consolas,monospace" font-size="12" fill="#e6f1f7">cin &gt;&gt; a;   输入 abc</text>
          <rect x="308" y="62" width="180" height="46" rx="8" fill="#fff" stroke="#e8b0ab" stroke-width="2.5"/>
          <text x="324" y="92" font-family="Consolas,monospace" font-size="17" fill="#a3332c">a = 0</text>
        </g>
        <text class="ap" style="animation-delay:1s" x="256" y="146" font-size="12.5" text-anchor="middle" fill="#8a6a00" font-weight="700">吃不下就置 0，而且后面的读入全部不放行</text>
      </svg>`,
    note: '失败不是报错，是悄悄变 0，所以最难查'
  },

  mc: [
    { q: '要让键盘上敲的数进到 a 里，写哪一句？',
      opts: ['<code>cin &gt;&gt; a;</code>', '<code>cin &lt;&lt; a;</code>'],
      a: 0, why: '数据从键盘流进变量，用 &gt;&gt;；&lt;&lt; 是往屏幕送。' },
    { q: '<code>cin &gt;&gt; a &gt;&gt; b;</code> 时输入 <code>3</code> 回车再 <code>5</code>，结果是？',
      opts: ['a=3，b=5', 'a=3，b=0，第二个读不到'],
      a: 0, why: '回车也是空白，cin 跳过它接着找下一个数。' },
    { q: '<code>int a = 99; cin &gt;&gt; a;</code> 用户输入 <code>abc</code>，a 是多少？',
      opts: ['0', '99', '一个随机数'],
      a: 0, why: '读入失败的整数被置为 0，原来的 99 也没了。' },
    { q: '想判断刚才的读入失败了，哪种写法对？',
      opts: ['<code>if (!cin) cout &lt;&lt; "失败";</code>', '<code>if (cin) cout &lt;&lt; "失败";</code>', '<code>if (cin.fail()) cout &lt;&lt; "成功";</code>'],
      a: 0, why: '!cin 为真就是失败；cin 为真反而是成功。' },
    { q: '前面读失败以后，再写 <code>cin &gt;&gt; b;</code> 会怎样？',
      opts: ['b 照样正常读进来', '什么也读不进来，b 也是 0'],
      a: 1, why: '失败状态不清除，后面的读入全部失效。' },
    { q: '<code>char ch; cin &gt;&gt; ch;</code> 输入是「空格 a」，ch 拿到什么？',
      opts: ['那个空格', '字母 a', '读入失败'],
      a: 1, why: 'cin &gt;&gt; 先跳空白，空格被跳过，ch 拿到 a。' },
    { q: '要读入一个浮点数到 x（保留小数点），写哪一句？',
      opts: ['<code>double x; cin &gt;&gt; x;</code>', '<code>int x; cin &gt;&gt; x;</code>'],
      a: 0, why: '按变量类型解析，double 才吃得下小数点。' },
    { q: '<code>int a, b, c; cin &gt;&gt; a &gt;&gt; b &gt;&gt; c;</code> 输入 <code>1 2 3</code>，<code>a + b + c</code> 是？',
      opts: ['6', '123'],
      a: 0, why: '三个变量各装一个数，1 + 2 + 3 就是 6。' },
    { q: '读完一个整数后，想读到那个回车字符，怎么做？',
      opts: ['<code>cin &gt;&gt; ch;</code> 就行', '得用 <code>cin.get()</code>'],
      a: 1, why: 'cin &gt;&gt; 会把回车当空白吃掉，只有 get 才留得住。' },
    { q: '<code>int a; cin &gt;&gt; a;</code> 输入 <code>123abc</code>，a 是？',
      opts: ['0，因为后面有字母', '123'],
      a: 1, why: '读到字母就停，前面的 123 已经成功存进 a 了。' }
  ],

  fill: [
    { ask: '把键盘输入读进变量 a',
      code: 'int a;\n____ >> a;',
      answers: ['cin'],
      hint: '读入用的那个对象，三个字母' },

    { ask: '连着把 b 也读进来',
      code: 'int a, b;\ncin >> a ____ b;',
      answers: ['>>'],
      hint: '两个大于号，数据往变量里流' },

    { ask: '输入 abc 之后，屏幕上 a 显示几',
      code: 'int a = 99;\ncin >> a;    // 输入 abc\ncout << a << endl;   // 输出 ____',
      answers: ['0'],
      hint: '读入失败的整数会被置成几' },

    { ask: '读失败时打印提示',
      code: 'int a;\ncin >> a;\nif (____cin) cout << "失败" << endl;',
      answers: ['!'],
      hint: '一个符号，把真假反过来' },

    { ask: '读入 1.5 之后屏幕输出几',
      code: 'double x;\ncin >> x;    // 输入 1.5\ncout << x * 2 << endl;   // 输出 ____',
      answers: ['3'],
      hint: '一点五乘二' },

    { ask: '检查这次读入有没有失败',
      code: 'int n;\ncin >> n;\nif (cin.____()) cout << "失败" << endl;',
      answers: ['fail'],
      hint: '四个字母，就是「失败」的英文' },

    { ask: '清除失败状态，恢复读入',
      code: 'cin.____();',
      answers: ['clear'],
      hint: '清空、清除的英文单词' },

    { ask: '输入负四十二，屏幕输出几',
      code: 'int x;\ncin >> x;    // 输入 -42\ncout << x << endl;   // 输出 ____',
      answers: ['-42'],
      hint: '负号也是数字的一部分' },

    { ask: '输入「空格 a」，ch 拿到什么',
      code: 'char ch;\ncin >> ch;    // 输入「空格a」\ncout << ch << endl;   // 输出 ____',
      answers: ['a'],
      hint: '前导空格被跳过了，只剩下那个字母' },

    { ask: '读一个整数再读一个小数',
      code: 'int n;\n____ x;\ncin >> n >> x;',
      answers: ['double'],
      hint: '6 个字母，能装小数的那种类型' }
  ],

  /* ================= 程序演示：5 个程序 ================= */
  programs: [

  {
    title: '读进来，再加起来',
    note: '右下的输入框写两个数，按回车或点「回车 ⏎」，程序就会把它们读进去。',
    input: '3 5',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int a, b;', note: '准备两个整数盒子，现在里面什么都还没有' },
      { c: '    cin >> a >> b;', note: '从键盘读两个整数：先给 a，再给 b' },
      { v: 'out' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      out: {
        label: '这一行怎么输出？',
        options: [
          { c: '    cout << a + b << endl;', note: '把读到的两个数加起来输出' },
          { c: '    cout << a << " 和 " << b << endl;', note: '不求和，把读到的原样吐出来' }
        ]
      }
    }
  },

  {
    title: '先读谁，后读谁',
    note: '输入框里是「3 5」，改一下 cin 的读入顺序，看看谁拿到 3。',
    input: '3 5',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int a, b;', note: '两个整数盒子' },
      { v: 'order' },
      { c: '    cout << "a = " << a << endl;', note: '看看 a 拿到的是哪个数' },
      { c: '    cout << "b = " << b << endl;', note: '再看看 b' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      order: {
        label: '按什么顺序读？',
        options: [
          { c: '    cin >> a >> b;', note: '先给 a，再给 b' },
          { c: '    cin >> b >> a;', note: '先给 b，再给 a —— 拿到的数就换了' }
        ]
      }
    }
  },

  {
    title: '整数盒子还是小数盒子',
    note: '输入框里是「2.5」。换个类型去接，结果完全不同。',
    input: '2.5',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'type' },
      { c: '    cin >> x;', note: '按 x 的类型去解析输入：整数盒子只吃整数部分' },
      { c: '    cout << x * 2 << endl;', note: '乘 2 再输出' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      type: {
        label: 'x 是什么类型？',
        options: [
          { c: '    double x;', note: '小数盒子：2.5 能整个装下' },
          { c: '    int x;', note: '整数盒子：只拿到 2，小数点后面被丢掉' }
        ]
      }
    }
  },

  {
    title: '输错了会怎样',
    note: '输入框里是「abc」。cin 读失败以后会怎样？把读入那句注释掉对比一下。',
    input: 'abc',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int a = 100;', note: '先给它一个初值 100，才看得出有没有读到' },
      { v: 'read' },
      { c: '    cout << "a = " << a << endl;', note: '输出 a 现在是多少' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      read: {
        label: '要不要读？',
        options: [
          { c: '    cin >> a;', note: '试着读 abc：读不成就失败，a 变成 0' },
          { c: '    // cin >> a;', note: '干脆不读：a 还是原来的 100' }
        ]
      }
    }
  },

  {
    title: '一次读三个',
    note: '输入框里是「1 2 3」。cin 会自己跳过空格，一个接一个地拿。',
    input: '1 2 3',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int a, b, c;', note: '三个整数盒子' },
      { c: '    cin >> a >> b >> c;', note: '一路读下去，空格和回车都自动跳过' },
      { v: 'out' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      out: {
        label: '这一行怎么输出？',
        options: [
          { c: '    cout << a << b << c << endl;', note: '连着输出，中间什么都没有：123' },
          { c: '    cout << a << " " << b << " " << c << endl;', note: '自己加空格：1 2 3' },
          { c: '    cout << a + b + c << endl;', note: '三个加起来输出：6' }
        ]
      }
    }
  }

  ]
};
