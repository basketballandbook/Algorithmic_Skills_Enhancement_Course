/* 第 2 课 · 语句、分号与代码块 —— 场景：挖掘机 */
window.LESSON_02 = {
  id: 'L02',
  no: '第 2 课',
  title: '语句、分号与代码块',
  desc: '分号 / 花括号 / 缩进',
  scene: 'digger',

  teach: [
  {
    tag: '第 2 课 · 语句和它的“句号”',
    lead: '程序是一句一句话写出来的。一句话说完，得打个“句号”。C++ 的句号是<b>分号</b> <code>;</code>。',
    body: [
      '一条语句以 <code>;</code> 结束。少了它，编译器就认为这句话还没说完，直接报 <code>expected \';\'</code>。',
      '最容易误会的一点：<b>换行不等于结束</b>。一条语句可以拆成三行写，也可以一行挤两条语句——决定到哪结束的，只有分号。'
    ]
  },
  {
    tag: '第 2 课 · 花括号把语句打包',
    demo: `
      <svg viewBox="0 0 560 180">
        <g class="sl" style="animation-delay:.05s">
          <rect x="140" y="26" width="330" height="36" rx="9" fill="#1e2a35"/>
          <text x="154" y="50" font-family="Consolas,Menlo,monospace" font-size="14" fill="#e6f1f7">int a = 5</text>
          <text class="pulse" x="410" y="51" font-family="Consolas,Menlo,monospace" font-size="19" font-weight="700" fill="#ffd166">;</text>
        </g>
        <g class="sl" style="animation-delay:.42s">
          <rect x="140" y="70" width="330" height="36" rx="9" fill="#1e2a35"/>
          <text x="154" y="94" font-family="Consolas,Menlo,monospace" font-size="14" fill="#e6f1f7">cout &lt;&lt; a &lt;&lt; endl</text>
          <text class="pulse" x="410" y="95" font-family="Consolas,Menlo,monospace" font-size="19" font-weight="700" fill="#ffd166">;</text>
        </g>
        <text class="ap" style="animation-delay:1.1s" x="96" y="106" font-size="92" font-family="Georgia,serif" fill="#c9871a">{</text>
        <text class="ap" style="animation-delay:1.1s" x="470" y="106" font-size="92" font-family="Georgia,serif" fill="#c9871a">}</text>
        <text class="ap" style="animation-delay:1.5s" x="280" y="150" font-size="14" font-weight="700" text-anchor="middle" fill="#8a6138">一对花括号 = 一个代码块</text>
        <text class="ap" style="animation-delay:.6s" x="490" y="47" font-size="13" font-weight="700" fill="#a9946f">句号在这里</text>
      </svg>`,
    note: '每条语句末尾一个分号；一对花括号把它们打包成代码块',
    body: ['若干条语句用一对花括号 <code>{ }</code> 圈起来，就成了<b>代码块</b>。花括号必须成对，缺一个，报错常常出现在文件最后一行。']
  },
  {
    tag: '第 2 课 · 缩进管好看，不管运行',
    body: ['每行前面的空格（缩进）只是给人看的，编译器根本不管。但缩进乱的代码，十个人看有九个找不出错——进了花括号就缩进，一般是 4 个空格。'],
    keys: [
      '<span>;</span>　一条语句的“句号”',
      '<span>{ }</span>　把语句打包成代码块',
      '<span>换行不结束语句，分号才结束</span>',
      '<span>缩进只管好看，不管运行</span>'
    ],
    tip: '漏分号往上看一行，缺右括号往下看结尾。'
  }
  ],

  tf: [
    { q: '每条语句最后都要写一个分号。',
      a: true, why: '分号是语句的句号，少了编译器就说这句话没说完。' },
    { q: '一条语句必须写在同一行里，不能拆成好几行。',
      a: false, why: '拆成三行照样能跑。编译器只认分号，不认换行。' },
    { q: '按一下回车换行，就相当于这条语句结束了。',
      a: false, why: '换行只是排版。结束语句的是分号。' },
    { q: '一行里可以写两条语句，中间用分号隔开。',
      a: true, why: 'int a = 1; int b = 2; 就是两条语句挤在一行。' },
    { q: '花括号 <code>{ }</code> 必须成对出现。',
      a: true, why: '开一个就要关一个。缺一个，报错会跑到文件最后。' },
    { q: '缩进（每行前面的空格）写错了，程序运行结果就不对。',
      a: false, why: '编译器完全不管缩进。缩进只是让人读得舒服。' },
    { q: '<code>#include</code> 这样的预处理指令，后面也要加分号。',
      a: false, why: '预处理指令不是 C++ 语句，不加分号。加了多数编译器只警告，但属于错写法。' },
    { q: '中文的全角分号「；」和英文分号 <code>;</code> 一样，编译器都认。',
      a: false, why: '全角符号编译器不认，会报 stray 之类的错。' },
    { q: '漏了分号，编译器报错时指的行号，有时其实是下一行。',
      a: true, why: '报错行看着没毛病，就去上一行末尾找分号。' },
    { q: '单独一个分号 <code>;</code> 是一条“空语句”，语法上是允许的。',
      a: true, why: '空语句表示“什么也不做”，写在代码块里完全合法。' }
  ],

  review: {
    title: '换个说法：分号是句号，花括号是文件袋',
    body: [
      '分号告诉编译器“这句说完了”，花括号告诉它“这几句是一伙的”。',
      '两条报错线索记牢：<b>漏分号 → 往上看一行</b>；<b>缺右括号 → 往下看文件结尾</b>。'
    ],
    demo: `
      <svg viewBox="0 0 560 160">
        <g class="sl" style="animation-delay:.05s">
          <rect x="30" y="24" width="330" height="34" rx="9" fill="#fdf0e0" stroke="#e8c89a" stroke-width="2.5"/>
          <text x="44" y="47" font-family="Consolas,Menlo,monospace" font-size="14" fill="#8a6138">int a = 5</text>
          <text x="330" y="47" font-size="12" font-weight="700" fill="#c9871a">← 少了分号</text>
        </g>
        <g class="sl" style="animation-delay:.45s">
          <rect x="30" y="66" width="330" height="34" rx="9" fill="#fdeeed" stroke="#f0b3ae" stroke-width="2.5"/>
          <text x="44" y="89" font-family="Consolas,Menlo,monospace" font-size="14" fill="#a3332c">cout &lt;&lt; a &lt;&lt; endl;</text>
          <text x="330" y="89" font-size="12" font-weight="700" fill="#a3332c">← 报错指这儿</text>
        </g>
        <path class="ap" style="animation-delay:1.1s" d="M352 66 q0 -16 -14 -16" fill="none" stroke="#a3332c" stroke-width="3.5" stroke-linecap="round"/>
        <path class="ap" style="animation-delay:1.1s" d="M338 50 l-8 0 l4 8 Z" fill="#a3332c"/>
        <text class="ap" style="animation-delay:1.4s" x="112" y="126" font-size="15" font-weight="800" fill="#8a6138">expected ';' before 'cout'</text>
        <text class="ap" style="animation-delay:1.7s" x="112" y="150" font-size="14" font-weight="700" fill="#a9946f">报错说的是这一行，毛病在上一行</text>
      </svg>`,
    note: '红线是报错行，箭头指的那一行才是真正漏了分号的地方'
  },

  mc: [
    { q: '下面哪一句写对了分号？',
      opts: ['<code>int a = 5</code>', '<code>int a = 5;</code>'],
      a: 1, why: '分号在末尾，一条语句才算说完。' },
    { q: '花括号 <code>{ }</code> 的作用是什么？',
      opts: ['把几条语句打包成一个代码块', '表示这里开始写注释'],
      a: 0, why: '代码块用来“圈地”：圈起来的几句属于同一个整体。' },
    { q: '报错说 <code>expected \';\'</code>，最可能漏在哪儿？',
      opts: ['报错的这一行', '报错行的上一行'],
      a: 1, why: '编译器看到下一行的东西，才发现上一行没结束。' },
    { q: '函数头后面多写一个分号 <code>int main();</code>，会怎样？',
      opts: ['和 <code>int main()</code> 完全一样', '只是一个声明，程序里没有 main 的实现，链接时报错'],
      a: 1, why: '加分号就变成“函数声明”了，等于没写函数体。' },
    { q: '缩进（每行前面的空格）有什么作用？',
      opts: ['只是给人看，不影响运行', '决定这条语句从哪里开始'],
      a: 0, why: '编译器不看缩进，只认分号和花括号。' },
    { q: '少了右花括号，报错常常出现在？',
      opts: ['第一行', '文件最后一行'],
      a: 1, why: 'error: expected \'}\' at end of input —— 文件结束还有括号没关。' },
    { q: '下面哪段是合法的？',
      opts: ['<code>int a = 1; int b = 2;</code>', '<code>int a = 1 int b = 2;</code>'],
      a: 0, why: '两条语句要用分号隔开，一行写两条也行。' },
    { q: '一条语句拆成三行写，可以吗？',
      opts: ['不可以，语句必须写在一行里', '可以，编译器只认分号'],
      a: 1, why: '能跑，但没人愿意读，自己写的时候别这样。' },
    { q: '函数体用什么符号包起来？',
      opts: ['<code>( )</code>', '<code>{ }</code>', '<code>[ ]</code>'],
      a: 1, why: '圆括号是参数，方括号是数组下标，代码块用花括号。' },
    { q: '发现漏了分号，最快的修法是什么？',
      opts: ['去出错的那一行末尾补上分号', '在文件最后加一个花括号'],
      a: 0, why: '按报错提示那就行。如果报错行看着没问题，就看上一行。' }
  ],

  fill: [
    { ask: '给这条语句补上句号',
      code: 'int a = 5____',
      answers: [';'],
      hint: '一个英文半角符号，不是中文的「；」' },

    { ask: '函数体从这里开始',
      code: 'int main()\n____\n    return 0;\n}',
      answers: ['{'],
      hint: '左花括号，键盘上在 [ 的上面' },

    { ask: '把函数体收尾',
      code: 'int main()\n{\n    return 0;\n____',
      answers: ['}'],
      hint: '右花括号，和上面那个 { 配对' },

    { ask: '两条语句挤在一行，中间要断开',
      code: 'int main()\n{\n    int a = 1____ int b = 2;\n    return 0;\n}',
      answers: [';'],
      hint: '分开两条语句用的那个符号' },

    { ask: '一条语句拆成三行，最后补上结束符号',
      code: 'int a\n    =\n    5____',
      answers: [';'],
      hint: '拆多少行都行，就靠它结束' },

    { ask: '输出语句收尾',
      code: 'cout << "你好" << endl____',
      answers: [';'],
      hint: 'cout 那一整句也要句号' },

    { ask: '第二个变量也要声明类型',
      code: 'int a = 1; ____ b = 2;',
      answers: ['int'],
      hint: '三个字母，刚才 a 前面也写了这个' },

    { ask: '内层代码块从这里开始（嵌套）',
      code: 'int main()\n{\n    int a = 5;\n    ____\n        int b = 6;\n        cout << a + b << endl;\n    }\n    return 0;\n}',
      answers: ['{'],
      hint: '大括号里再开一个大括号' },

    { ask: '在代码块里放一条空语句',
      code: 'int main()\n{\n    ____\n    return 0;\n}',
      answers: [';'],
      hint: '什么都不做的一条语句，就一个符号' },

    { ask: '补全函数名后面的括号',
      code: 'int main____\n{\n    return 0;\n}',
      answers: ['()'],
      hint: '没有参数，也要写一对圆括号' }
  ]
};
