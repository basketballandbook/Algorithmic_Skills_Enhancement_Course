/* 第 3 课 · 注释与 #include —— 场景：热气球 */
window.LESSON_03 = {
  id: 'L03',
  no: '第 3 课',
  title: '注释与 #include',
  desc: '// 与 /* */ / 头文件',
  scene: 'balloon',

  teach: [
  {
    tag: '第 3 课 · 注释是写给人看的',
    lead: '代码是写给电脑看的，<b>注释</b>是写给人看的。电脑读到注释，直接当它不存在。',
    body: [
      '单行注释用 <code>//</code>，从它开始到这一行末尾，全部作废。多行注释用 <code>/*</code> 开头、<code>*/</code> 结尾，可以跨很多行。',
      '一个限制要记牢：<b>多行注释不能嵌套</b>。编译器碰到第一个 <code>*/</code> 就收工，后面那半截会被当成代码，报一堆莫名其妙的错。'
    ]
  },
  {
    tag: '第 3 课 · 注释掉一行，看看少了什么',
    demo: `
      <svg viewBox="0 0 540 178">
        <g class="sl" style="animation-delay:.05s">
          <rect x="6" y="16" width="322" height="140" rx="12" fill="#1e2a35"/>
          <text x="22" y="44" font-family="Consolas,Menlo,monospace" font-size="14" fill="#e6f1f7">cout &lt;&lt; "A" &lt;&lt; endl;</text>
          <g class="ap" style="animation-delay:.5s">
            <text x="22" y="78" font-family="Consolas,Menlo,monospace" font-size="14" fill="#7d97a8">
              <tspan fill="#ffd166">// </tspan>cout &lt;&lt; "B" &lt;&lt; endl;
            </text>
          </g>
          <text x="22" y="112" font-family="Consolas,Menlo,monospace" font-size="14" fill="#e6f1f7">cout &lt;&lt; "C" &lt;&lt; endl;</text>
          <text class="ap" style="animation-delay:1s" x="22" y="140" font-size="11.5" fill="#7d97a8">↑ 这一行被 // 注释掉了，不执行</text>
        </g>
        <g class="ap" style="animation-delay:1.3s">
          <rect x="346" y="42" width="182" height="96" rx="10" fill="#fff" stroke="#d6e2ea" stroke-width="2.5"/>
          <text x="364" y="74" font-family="Consolas,Menlo,monospace" font-size="14" fill="#22303c">A</text>
          <text x="364" y="102" font-family="Consolas,Menlo,monospace" font-size="14" fill="#22303c">C</text>
          <text x="404" y="90" font-size="12.5" font-weight="700" fill="#b03a5c">屏幕上没有 B</text>
        </g>
      </svg>`,
    note: '被注释掉的那一句不执行，输出里就没有 B',
    body: ['注释不拖慢程序——它在预处理阶段就被删掉了，一个字节都不会进程序。所以放心写，写清楚“为什么这么算”。']
  },
  {
    tag: '第 3 课 · #include 是搬运指令',
    body: ['<code>#include</code> 是一句<b>搬运指令</b>：把那个文件的内容原样抄到这一行。它不是 C++ 语句，所以<b>结尾没有分号</b>。用到谁就 include 谁。'],
    keys: [
      '<span>//</span>　注释到这一行末尾',
      '<span>/* */</span>　注释到 */ 为止，可跨行，不能嵌套',
      '<span>#include &lt;iostream&gt;</span>　抄进“说明书”，结尾不加分号',
      '<span>&lt; &gt; 找系统目录，" " 找自己目录</span>'
    ],
    tip: '注释写“为什么这么做”，不写“这行在做什么”。'
  }
  ],

  tf: [
    { q: '<code>//</code> 注释，从它开始到这行末尾，全都不执行。',
      a: true, why: '单行注释只管到回车为止，下一行照常执行。' },
    { q: '<code>/* */</code> 这种注释可以跨很多行。',
      a: true, why: '它从 /* 一直管到 */，中间多少行都算注释。' },
    { q: '多行注释可以嵌套，里面再写一对 <code>/* */</code> 也没问题。',
      a: false, why: '编译器遇到第一个 */ 就认为注释结束了，后面那半截会变成代码，直接报错。' },
    { q: '注释太多，程序运行会变慢。',
      a: false, why: '注释在预处理阶段就被删掉了，一个字节都不会进程序。' },
    { q: '<code>#include &lt;iostream&gt;</code> 这一行后面也要加分号。',
      a: false, why: '它是预处理指令，不是语句。加了多数编译器只警告，但属于错写法。' },
    { q: '想用 <code>cout</code>，之前必须写 <code>#include &lt;iostream&gt;</code>。',
      a: true, why: 'cout 的声明在 iostream 里。不抄进来，编译器就不认识它。' },
    { q: '<code>&lt; &gt;</code> 是到系统目录找头文件，<code>" "</code> 是先找自己文件所在的目录。',
      a: true, why: '标准库用尖括号；自己写的头文件用双引号。' },
    { q: '字符串里的 <code>//</code> 也算注释，后面的内容不会被输出。',
      a: false, why: '在引号里面它只是普通文字。cout &lt;&lt; "http://example.com" 会原样输出。' },
    { q: '被注释掉的代码，不会被编译进程序。',
      a: true, why: '编译器直接跳过，等于没写。' },
    { q: '<code>#include</code> 的作用，是把那个文件的内容原样抄到这一行。',
      a: true, why: '所以它才叫“搬运指令”，发生在编译之前。' }
  ],

  review: {
    title: '换个说法：#include 就是“抄说明书”',
    body: [
      '<code>#include &lt;iostream&gt;</code> 相当于把 iostream 这份说明书整本抄到你文件开头。抄过来，你才知道 <code>cout</code> 长什么样、怎么用。',
      '它发生在<b>编译之前</b>（叫预处理），所以既不花运行时间，也不该带分号。'
    ],
    demo: `
      <svg viewBox="0 0 540 150">
        <g class="sl" style="animation-delay:.05s">
          <rect x="24" y="30" width="122" height="86" rx="10" fill="#fff6dc" stroke="#e8cf94" stroke-width="2.5"/>
          <text x="85" y="58" font-size="13" text-anchor="middle" font-weight="800" fill="#8a6a00">iostream</text>
          <text x="85" y="78" font-size="11" text-anchor="middle" font-family="Consolas,monospace" fill="#a9946f">cout</text>
          <text x="85" y="96" font-size="11" text-anchor="middle" font-family="Consolas,monospace" fill="#a9946f">endl</text>
        </g>
        <g class="ap" style="animation-delay:.7s" stroke="#b03a5c" stroke-width="3" fill="none" stroke-linecap="round">
          <line class="flow" x1="156" y1="74" x2="236" y2="74"/>
          <path d="M236 68 l10 6 l-10 6 Z" fill="#b03a5c" stroke="none"/>
        </g>
        <text class="ap" style="animation-delay:1s" x="196" y="56" font-size="12" font-weight="700" text-anchor="middle" fill="#b03a5c">原样抄过去</text>
        <g class="sl" style="animation-delay:1.1s">
          <rect x="248" y="22" width="268" height="104" rx="10" fill="#1e2a35"/>
          <text x="264" y="48" font-family="Consolas,monospace" font-size="12.5" fill="#ffd166">#include &lt;iostream&gt;</text>
          <text x="264" y="70" font-family="Consolas,monospace" font-size="12.5" fill="#7d97a8">（抄进来的一大堆声明…）</text>
          <text x="264" y="92" font-family="Consolas,monospace" font-size="12.5" fill="#e6f1f7">int main()</text>
          <text x="264" y="112" font-family="Consolas,monospace" font-size="12.5" fill="#e6f1f7">{ … }</text>
        </g>
      </svg>`,
    note: '抄进来的是声明，真正的实现等链接时才拼上'
  },

  mc: [
    { q: '单行注释用哪个符号？',
      opts: ['<code>/* */</code>', '<code>//</code>'],
      a: 1, why: '两个斜杠，管到这一行末尾。' },
    { q: '多行注释由哪两个符号配对组成？',
      opts: ['<code>/*</code> 开头，<code>*/</code> 结尾', '<code>//</code> 开头，换行结尾'],
      a: 0, why: '斜杠星号开始，星号斜杠结束，两头都要有。' },
    { q: '用了 <code>sqrt</code>，要 include 哪个头文件？',
      opts: ['<code>&lt;cmath&gt;</code>', '<code>&lt;iostream&gt;</code>', '<code>&lt;cstring&gt;</code>'],
      a: 0, why: 'sqrt、pow、fabs 这些数学函数都在 cmath 里。' },
    { q: '用了 <code>scanf</code> 和 <code>printf</code>，要 include 哪个？',
      opts: ['<code>&lt;cstring&gt;</code>', '<code>&lt;cstdio&gt;</code>'],
      a: 1, why: 'C 风格的输入输出都在 cstdio（也可以写 stdio.h）。' },
    { q: '用了 <code>fixed</code> 和 <code>setprecision</code>，要 include 哪个？',
      opts: ['<code>&lt;cmath&gt;</code>', '<code>&lt;iomanip&gt;</code>'],
      a: 1, why: '控制输出格式的工具在 iomanip 里。' },
    { q: '<code>#include</code> 结尾为什么不加分号？',
      opts: ['因为它是预处理指令，不是 C++ 语句', '因为加不加都行，无所谓'],
      a: 0, why: '预处理指令给预处理器看，C++ 语句才用分号。' },
    { q: '自己写的头文件 <code>mycode.h</code>，用哪种写法？',
      opts: ['<code>#include &lt;mycode.h&gt;</code>', '<code>#include "mycode.h"</code>'],
      a: 1, why: '双引号会先在你自己的目录里找。' },
    { q: '想让第二行代码暂时不执行，最简单的改法？',
      opts: ['在那一行最前面加 <code>//</code>', '把那一行整行删掉'],
      a: 0, why: '加注释可以随时恢复，删掉就找不回来了。' },
    { q: '注释里应该写什么？',
      opts: ['把代码翻译一遍，比如“给 a 加 1”', '写“为什么这么算”，比如“3.14 是圆周率的近似”'],
      a: 1, why: '代码本身已经说明了“做什么”，注释要解释“为什么”。' },
    { q: '<code>#include &lt;iostream&gt;</code> 和 <code>#include "iostream"</code> 比？',
      opts: ['前者去系统目录找，后者先找自己文件所在目录', '完全一样，随便写'],
      a: 0, why: '标准库用尖括号，省得在自己目录里瞎找。' }
  ],

  fill: [
    { ask: '给这一行加上单行注释',
      code: '____ 这是单行注释\nint a = 5;',
      answers: ['//'],
      hint: '两个斜杠，键盘上在问号那个键' },

    { ask: '在语句后面补一句说明（注释）',
      code: 'cout << "hi" << endl; ____ 输出一行 hi',
      answers: ['//'],
      hint: '注释也可以写在语句后面' },

    { ask: '多行注释从这里开始',
      code: '____\n    这段说明\n    可以写好几行\n*/\nint a = 5;',
      answers: ['/*'],
      hint: '斜杠在前，星号在后' },

    { ask: '给多行注释收尾',
      code: '/*\n    这段说明忘了收尾\n____\ncout << "ok" << endl;',
      answers: ['*/'],
      hint: '星号在前，斜杠在后。不收尾，后面全被吃掉' },

    { ask: '把 iostream 抄进来',
      code: '____ <iostream>',
      answers: ['#include'],
      hint: '# 开头，跟 include' },

    { ask: '想用 scanf 和 printf，补上头文件名',
      code: '#include <____>',
      answers: ['cstdio'],
      hint: 'C 的 standard input output，六个字母' },

    { ask: '想用 sqrt 开平方，补上头文件名',
      code: '#include <____>',
      answers: ['cmath'],
      hint: 'C 的 math，五个字母' },

    { ask: '想用 fixed 和 setprecision 控制小数位',
      code: '#include <____>',
      answers: ['iomanip'],
      hint: 'input/output manipulators，七个字母' },

    { ask: '让第二行不执行（把它注释掉）',
      code: 'int main()\n{\n    cout << "A" << endl;\n    ____ cout << "B" << endl;\n    return 0;\n}',
      answers: ['//'],
      hint: '在行首加两个斜杠' },

    { ask: 'using 要写在 include 后面',
      code: '#include <iostream>\n____ namespace std;\n\nint main()\n{\n    cout << 1 << endl;\n    return 0;\n}',
      answers: ['using'],
      hint: '五个字母，和 namespace std; 连用' }
  ]
};
