/* 第 1 课 · 第一个程序 —— 场景：小火车 */
window.LESSON_01 = {
  id: 'L01',
  no: '第 1 课',
  title: '第一个程序',
  desc: '五个零件 / 编译运行',
  scene: 'train',

  teach: [
  {
    tag: '第 1 课 · 先看骨架',
    lead: '一个能跑的 C++ 程序，是用<b>五个零件</b>拼起来的。少一个，电脑就罢工。',
    body: [
      '先别急着弄懂每个字。把下面这段当成一个<b>模具</b>：照着抄，只改引号里的字，它就能跑。',
      '五个零件分别是：头文件、using、main、cout、return 0。下一页一个一个看它们干什么。',
      '这一课还要记住一件事：写好的 .cpp 文件，得先<b>编译</b>才能运行——第 3 页说。'
    ]
  },
  {
    tag: '第 1 课 · 五个零件各干什么',
    demo: `
      <svg viewBox="0 0 520 190">
        <g class="ap" style="animation-delay:.05s">
          <rect x="8" y="6" width="330" height="28" rx="8" fill="#1e2a35"/>
          <text x="22" y="25" font-family="Consolas,Menlo,monospace" font-size="14" fill="#e6f1f7">#include &lt;iostream&gt;</text>
          <circle cx="356" cy="20" r="11" fill="#2f86c9"/>
          <text x="356" y="25" font-size="12" fill="#fff" text-anchor="middle" font-weight="700">1</text>
          <text x="376" y="25" font-size="13" fill="#5d7385" font-weight="700">打开工具箱</text>
        </g>
        <g class="ap" style="animation-delay:.32s">
          <rect x="8" y="40" width="330" height="28" rx="8" fill="#1e2a35"/>
          <text x="22" y="59" font-family="Consolas,Menlo,monospace" font-size="14" fill="#e6f1f7">using namespace std;</text>
          <circle cx="356" cy="54" r="11" fill="#2f86c9"/>
          <text x="356" y="59" font-size="12" fill="#fff" text-anchor="middle" font-weight="700">2</text>
          <text x="376" y="59" font-size="13" fill="#5d7385" font-weight="700">免写前缀</text>
        </g>
        <g class="ap" style="animation-delay:.59s">
          <rect x="8" y="74" width="330" height="28" rx="8" fill="#1e2a35"/>
          <text x="22" y="93" font-family="Consolas,Menlo,monospace" font-size="14" fill="#ffd166">int main()</text>
          <circle cx="356" cy="88" r="11" fill="#e0a02a"/>
          <text x="356" y="93" font-size="12" fill="#fff" text-anchor="middle" font-weight="700">3</text>
          <text x="376" y="93" font-size="13" fill="#5d7385" font-weight="700">启动按钮</text>
        </g>
        <g class="ap" style="animation-delay:.86s">
          <rect x="8" y="108" width="330" height="28" rx="8" fill="#1e2a35"/>
          <text x="22" y="127" font-family="Consolas,Menlo,monospace" font-size="14" fill="#8ee08e">cout &lt;&lt; "Hello" &lt;&lt; endl;</text>
          <circle cx="356" cy="122" r="11" fill="#3f9d4e"/>
          <text x="356" y="127" font-size="12" fill="#fff" text-anchor="middle" font-weight="700">4</text>
          <text x="376" y="127" font-size="13" fill="#5d7385" font-weight="700">说话</text>
        </g>
        <g class="ap" style="animation-delay:1.13s">
          <rect x="8" y="142" width="330" height="28" rx="8" fill="#1e2a35"/>
          <text x="22" y="161" font-family="Consolas,Menlo,monospace" font-size="14" fill="#8ec9f0">return 0;</text>
          <circle cx="356" cy="156" r="11" fill="#2f86c9"/>
          <text x="356" y="161" font-size="12" fill="#fff" text-anchor="middle" font-weight="700">5</text>
          <text x="376" y="161" font-size="13" fill="#5d7385" font-weight="700">交报告</text>
        </g>
      </svg>`,
    note: '五个零件一个接一个拼上去，程序才能跑',
    body: ['每一行的活儿：<b>#include</b> 打开工具箱，<b>using</b> 免写 std::，<b>main</b> 是启动按钮，<b>cout</b> 负责说话，<b>return 0</b> 交报告。']
  },
  {
    tag: '第 1 课 · 编译，还有一句口诀',
    body: ['写好的文件叫 <code>hello.cpp</code>。电脑看不懂它，要先<b>编译</b>成 <code>hello.exe</code> 才能运行。<b>改了代码一定要重新编译</b>，不然跑的还是旧的。'],
    keys: [
      '<span>#include &lt;iostream&gt;</span>　打开工具箱',
      '<span>int main()</span>　启动按钮',
      '<span>cout &lt;&lt; 内容 &lt;&lt; endl;</span>　说话',
      '<span>return 0;</span>　交报告'
    ],
    tip: '口诀：要输出，先 iostream；要省事，加 using；必须有 main；要说话，用 cout；要收工，return 0。'
  }
  ],

  tf: [
    { q: '<code>#include &lt;iostream&gt;</code> 的作用，是把 iostream 这个文件的内容抄到这一行。',
      a: true, why: 'include 就是“抄进来”。cout、endl 的名字都写在 iostream 里，不抄进来电脑就不认识。' },
    { q: '一个 C++ 程序可以没有 <code>main</code> 函数。',
      a: false, why: '操作系统运行程序，第一件事就是找 main。找不到就报错（这叫链接错误）。' },
    { q: '<code>return 0;</code> 的意思是“一切正常，我干完了”。',
      a: true, why: '返回 0 是报平安。返回别的数字（比如 1）表示出错，评测机会记一笔。' },
    { q: '<code>cout</code> 负责输入，<code>cin</code> 负责输出。',
      a: false, why: '正好反了：cout 往外说（输出），cin 往里收（输入）。' },
    { q: '写了 <code>using namespace std;</code>，就能直接写 <code>cout</code>；不写它，得写成 <code>std::cout</code>。',
      a: true, why: 'using 的意思是“后面只写名字就行，我知道你指的是 std 里的那个”。' },
    { q: '改完代码忘了重新编译，直接运行，也能看到新结果。',
      a: false, why: '运行的是上一次编译出来的旧 exe。改了代码必须重新编译。' },
    { q: '源文件保存成 <code>hello.txt</code>，编译器一样认。',
      a: false, why: 'C++ 源文件要用 .cpp（或 .cc、.cxx）。存成 .txt，编译器不认。' },
    { q: '字符串要写在双引号里，比如 <code>"Hello"</code>。',
      a: true, why: '引号告诉编译器：这是原样输出的一段字，不是变量名。' },
    { q: '<code>int main()</code> 前面的 <code>int</code>，意思是 main 干完活要交回一个整数。',
      a: true, why: '所以 main 最后要 return 一个整数，通常就是 return 0;' },
    { q: '漏写 <code>#include &lt;iostream&gt;</code>，编译器会说不认识 <code>cout</code>。',
      a: true, why: '报错原文是 \'cout\' was not declared in this scope。' }
  ],

  review: {
    title: '换个说法：五件套 = 一条流水线',
    body: [
      '把五个零件想成流水线上的五个工位：<b>开箱 → 免前缀 → 按启动 → 说话 → 交报告</b>。顺序反了也不行。',
      '还有一件事别混：<code>g++ hello.cpp -o hello</code> 是<b>编译</b>，<code>hello.exe</code> 才是<b>运行</b>。两步，不是一步。'
    ],
    demo: `
      <svg viewBox="0 0 520 130">
        <g class="sl" style="animation-delay:.05s">
          <rect x="6" y="36" width="100" height="56" rx="12" fill="#e8eff5" stroke="#b9cddb" stroke-width="2.5"/>
          <text x="56" y="70" font-size="13" font-family="Consolas,Menlo,monospace" text-anchor="middle" fill="#31607d" font-weight="700">hello.cpp</text>
        </g>
        <g class="sl" style="animation-delay:.55s">
          <rect x="146" y="36" width="92" height="56" rx="12" fill="#fff3d6" stroke="#e8cf94" stroke-width="2.5"/>
          <text x="192" y="63" font-size="13" text-anchor="middle" fill="#8a6a00" font-weight="700">g++ 编译</text>
          <text x="192" y="80" font-size="11" text-anchor="middle" fill="#a98a3a">翻译成机器码</text>
        </g>
        <g class="sl" style="animation-delay:1.05s">
          <rect x="278" y="36" width="100" height="56" rx="12" fill="#e6f5e6" stroke="#a9d3a9" stroke-width="2.5"/>
          <text x="328" y="70" font-size="13" font-family="Consolas,Menlo,monospace" text-anchor="middle" fill="#2f6b2f" font-weight="700">hello.exe</text>
        </g>
        <g class="ap" style="animation-delay:1.55s">
          <rect x="408" y="24" width="106" height="80" rx="10" fill="#1e2a35"/>
          <text x="416" y="52" font-size="12" font-family="Consolas,Menlo,monospace" fill="#8ee08e">Hello,</text>
          <text x="416" y="72" font-size="12" font-family="Consolas,Menlo,monospace" fill="#8ee08e">World!</text>
        </g>
        <g class="ap" style="animation-delay:.95s" stroke="#9fb4c2" stroke-width="3" fill="none" stroke-linecap="round">
          <line class="flow" x1="112" y1="64" x2="138" y2="64"/>
          <path d="M138 58 l10 6 l-10 6 Z" fill="#9fb4c2" stroke="none"/>
        </g>
        <g class="ap" style="animation-delay:1.45s" stroke="#9fb4c2" stroke-width="3" fill="none" stroke-linecap="round">
          <line class="flow" x1="244" y1="64" x2="270" y2="64"/>
          <path d="M270 58 l10 6 l-10 6 Z" fill="#9fb4c2" stroke="none"/>
        </g>
        <g class="ap" style="animation-delay:1.95s" stroke="#9fb4c2" stroke-width="3" fill="none" stroke-linecap="round">
          <line class="flow" x1="384" y1="64" x2="400" y2="64"/>
          <path d="M400 58 l10 6 l-10 6 Z" fill="#9fb4c2" stroke="none"/>
        </g>
      </svg>`,
    note: '写代码 → 编译出 exe → 运行 → 屏幕上出现结果'
  },

  mc: [
    { q: '想让屏幕显示 <b>Hello</b>，写哪一句？',
      opts: ['<code>cout &lt;&lt; "Hello";</code>', '<code>cin &lt;&lt; "Hello";</code>', '<code>cout &gt;&gt; "Hello";</code>'],
      a: 0, why: 'cout 配 &lt;&lt;。cin 是输入，&gt;&gt; 也是给 cin 用的。' },
    { q: '程序是从哪里开始执行的？',
      opts: ['第一行 #include', 'main 函数里', '最后一行 return 0;'],
      a: 1, why: 'main 是启动按钮，程序从它的第一句开始执行。' },
    { q: '想让 <code>cout</code> 和 <code>endl</code> 能用，程序最上面要写什么？',
      opts: ['<code>#include &lt;iostream&gt;</code>', '<code>#include &lt;cmath&gt;</code>'],
      a: 0, why: 'cout 和 endl 都住在 iostream 里。cmath 是数学函数用的。' },
    { q: '<code>return 0;</code> 表示什么？',
      opts: ['程序出错了', '一切正常，程序结束'],
      a: 1, why: '返回 0 是报平安，返回非 0 才表示出错。' },
    { q: 'C++ 源文件正确的扩展名是？',
      opts: ['.txt', '.exe', '.cpp'],
      a: 2, why: '.cpp 才是源文件；.exe 是编译出来的可执行文件。' },
    { q: '把 <code>hello.cpp</code> 变成能运行的程序，用哪条命令？',
      opts: ['<code>g++ hello.cpp -o hello</code>', '<code>hello.exe</code>', '<code>g++ hello</code>'],
      a: 0, why: 'g++ 是编译器，-o 指定生成的文件名。只写 hello.exe 是运行，不是编译。' },
    { q: '不写 <code>using namespace std;</code> 时，<code>cout</code> 要写成？',
      opts: ['<code>cout::std</code>', '<code>std::cout</code>'],
      a: 1, why: '完整名字是 std::cout，两个冒号在前面。' },
    { q: '把引号里的 Hello 改成 Hi，怎么才能看到变化？',
      opts: ['重新编译再运行', '直接再运行一遍旧程序'],
      a: 0, why: '运行的是上次编出来的 exe，不改不会变。' },
    { q: '程序末尾 <code>return 0;</code> 里的 0，能改成 1 吗？',
      opts: ['能改，1 表示“我出错了”', '不能改，会语法错误'],
      a: 0, why: '语法上完全可以。返回非 0 是告诉系统“这次没正常结束”。' },
    { q: '少写了一个 <code>}</code>，会发生什么？',
      opts: ['语法错误，编译就过不去', '能编译，运行时才出错'],
      a: 0, why: '花括号不成对，编译器直接报 expected \'}\' at end of input。' }
  ],

  fill: [
    { ask: '输出 Hello, World! 之后换行',
      code: '#include <iostream>\nusing namespace std;\n\nint main()\n{\n    cout << "Hello, World!" << ____;\n    return 0;\n}',
      answers: ['endl'],
      hint: '“结束这一行”的那个词，四个字母，以 e 开头' },

    { ask: '补上程序入口的名字',
      code: '#include <iostream>\nusing namespace std;\n\nint ____()\n{\n    cout << "ok" << endl;\n    return 0;\n}',
      answers: ['main'],
      hint: '四个字母，操作系统靠它找到程序' },

    { ask: '让程序认识 cout',
      code: '____ <iostream>\nusing namespace std;\n\nint main()\n{\n    cout << 1 << endl;\n    return 0;\n}',
      answers: ['#include'],
      hint: '# 开头，include 一共七个字母' },

    { ask: '省掉 std:: 那个前缀',
      code: '#include <iostream>\n____ namespace std;\n\nint main()\n{\n    cout << 1 << endl;\n    return 0;\n}',
      answers: ['using'],
      hint: '五个字母，意思是“使用”' },

    { ask: '让程序正常结束',
      code: '#include <iostream>\nusing namespace std;\n\nint main()\n{\n    cout << "done" << endl;\n    return ____;\n}',
      answers: ['0'],
      hint: '表示“一切正常”的那个数字' },

    { ask: '原样输出一段文字 Hello',
      code: 'int main()\n{\n    cout << ____ << endl;\n    return 0;\n}',
      answers: ['"Hello"'],
      hint: '字符串两边要带一对双引号，别漏了' },

    { ask: '把 hello.cpp 编译成 hello',
      code: 'g++ hello.cpp ____ hello',
      answers: ['-o'],
      hint: '减号加一个字母，是 output 的缩写' },

    { ask: '输出变量 a 里存的值',
      code: 'int main()\n{\n    int a = 5;\n    cout << ____ << endl;\n    return 0;\n}',
      answers: ['a'],
      hint: '这里要填变量名，不是填 5' },

    { ask: '让算式先算出结果再输出',
      code: 'cout << "1 + 2 = " << ____ << endl;',
      answers: ['1 + 2'],
      hint: '写在引号外面，它会先算成结果再输出' },

    { ask: '把函数体收尾，否则花括号不成对',
      code: 'int main()\n{\n    cout << "hi" << endl;\n    return 0;\n____',
      answers: ['}'],
      hint: '和 main 后面那个 { 配对的符号' }
  ],

  /* ================= 程序演示：5 个程序 ================= */
  programs: [

  {
    title: '先打个招呼',
    note: '第 6 行可以换写法，右边结果会跟着变。',
    lines: [
      { c: '#include <iostream>', note: '零件 1：把 iostream 抄进来，cout 和 endl 都住在里面' },
      { c: 'using namespace std;', note: '零件 2：后面写 cout 就行，不用写 std::cout' },
      { c: '', note: '' },
      { c: 'int main()', note: '零件 3：启动按钮，程序从这里开始跑' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'say' },
      { c: '    return 0;', note: '零件 5：交报告，0 表示一切正常' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      say: {
        label: '第 6 行怎么写？',
        options: [
          { c: '    cout << "Hello" << endl;', note: '零件 4：输出 Hello，endl 负责换行' },
          { c: '    cout << "Hello";', note: '去掉 endl：只往外吐，不换行' },
          { c: '    cout << 100;', note: '没有引号：输出的是数字 100' }
        ]
      }
    }
  },

  {
    title: '把工具箱拿走试试',
    note: '第 1 行改成「注释掉」，看看电脑怎么回答。',
    allowError: true,
    lines: [
      { v: 'inc' },
      { c: 'using namespace std;', note: '这一句只管免写前缀，它不提供 cout' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口还在' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    cout << "hi" << endl;', note: '想说话，可是没人告诉电脑 cout 是什么' },
      { c: '    return 0;', note: '根本走不到这一行' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      inc: {
        label: '第 1 行要不要工具箱？',
        options: [
          { c: '#include <iostream>', note: '把工具箱打开，cout、endl 才认识' },
          { c: '// #include <iostream>', note: '注释掉 = 没写，右边会报错' }
        ]
      }
    }
  },

  {
    title: '引号里，和引号外',
    note: '同一个「1 + 2」，放进引号里和放在引号外，结果完全不同。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'expr' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      expr: {
        label: '第 6 行怎么写？',
        options: [
          { c: '    cout << "1 + 2" << endl;', note: '在引号里：原样吐出 1 + 2' },
          { c: '    cout << 1 + 2 << endl;', note: '在引号外：先算成 3，再输出' },
          { c: '    cout << "1 + 2 = " << 1 + 2 << endl;', note: '一半一半：先吐字，再吐算好的数' }
        ]
      }
    }
  },

  {
    title: '两行之间少个 endl',
    note: '第一行去掉 endl，两行就黏在一起了。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'l1' },
      { c: '    cout << "第二行" << endl;', note: '第二行照常换行' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      l1: {
        label: '第一行怎么写？',
        options: [
          { c: '    cout << "第一行" << endl;', note: '有 endl：第二行从下一行开始' },
          { c: '    cout << "第一行";', note: '没有 endl：第二行接着往后写' }
        ]
      }
    }
  },

  {
    title: '一次输出好几样',
    note: 'cout 后面能一路接下去，中间塞什么，屏幕上就多什么。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int a = 3, b = 5;', note: '定义两个变量：a 是 3，b 是 5' },
      { v: 'out' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      out: {
        label: '第 7 行怎么写？',
        options: [
          { c: '    cout << a << b << endl;', note: '直接连着输出：35' },
          { c: '    cout << a << " " << b << endl;', note: '中间塞一个空格：3 5' },
          { c: '    cout << "a + b = " << a + b << endl;', note: '算式先算好再输出：a + b = 8' }
        ]
      }
    }
  }

  ]
};
