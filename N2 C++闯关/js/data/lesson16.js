/* 第 16 课 · 一维数组的定义与初始化 —— 场景：集装箱卡车 */
window.LESSON_16 = {
  id: 'L16',
  no: '第 16 课',
  title: '一维数组的定义与初始化',
  desc: '大小写常量，没写的补 0',
  scene: 'container',

  teach: [
  {
    tag: '第 16 课 · 一句话先说清',
    lead: '<code>int a[5];</code> 就是一次订下 5 个连号的盒子，用 <code>a[0]</code> 到 <code>a[4]</code> 去开它们。',
    body: [
      '方括号里写元素个数，必须是常量：<code>const int N = 5; int a[N];</code> 行，写成 <code>int a[n];</code> 不是标准写法。',
      '下标从 0 起，5 个盒子叫 <code>a[0]</code> 到 <code>a[4]</code>，<code>a[5]</code> 已经不存在了。'
    ],
    code: 'int a[5] = {1, 2, 3, 4, 5};\ncout << a[0] << endl;   // 1\ncout << a[4] << endl;   // 5'
  },
  {
    tag: '第 16 课 · 看它怎么填',
    demo: `
      <svg viewBox="0 0 540 168">
        <g class="ap" style="animation-delay:.05s">
          <rect x="10" y="10" width="300" height="32" rx="8" fill="#1e2a35"/>
          <text x="24" y="31" font-family="Consolas,monospace" font-size="13" fill="#e6f1f7">int a[5] = {1, 2, 3, 4, 5};</text>
          <text x="322" y="31" font-size="12.5" font-weight="700" fill="#2f6b2f">→ 1 2 3 4 5</text>
        </g>
        <g class="ap" style="animation-delay:.5s">
          <rect x="10" y="52" width="300" height="32" rx="8" fill="#1e2a35"/>
          <text x="24" y="73" font-family="Consolas,monospace" font-size="13" fill="#ffd166">int a[5] = {1, 2};</text>
          <text x="322" y="73" font-size="12.5" font-weight="700" fill="#2f6b2f">→ 1 2 0 0 0</text>
        </g>
        <g class="ap" style="animation-delay:.95s">
          <rect x="10" y="94" width="300" height="32" rx="8" fill="#1e2a35"/>
          <text x="24" y="115" font-family="Consolas,monospace" font-size="13" fill="#ffd166">int a[5] = {};</text>
          <text x="322" y="115" font-size="12.5" font-weight="700" fill="#2f6b2f">→ 0 0 0 0 0</text>
        </g>
        <text class="ap" style="animation-delay:1.35s" x="10" y="152" font-size="12.5" fill="#7b93a3">花括号里给几个就填几个，剩下的一律补 0</text>
      </svg>`,
    note: '三行只差在花括号里写了几个数，剩下的格子自己变 0',
    body: ['<code>{}</code> 和 <code>{0}</code> 都能把一整排清成 0，后者是先写一个 0，其余的照样补 0。']
  },
  {
    tag: '第 16 课 · 记这几句',
    body: ['写在所有函数外面的数组（全局）自动全是 0；写在 <code>main</code> 里的（局部）不初始化就是内存里的随机值，「结果莫名其妙」常常就是它。'],
    keys: [
      '<span>int a[5];</span>　5 个元素，下标 0 到 4',
      '<span>int a[5] = {1, 2};</span>　没写的自动补 0',
      '<span>int a[5] = {};</span>　整排清零，最常用',
      '<span>全局自动 0，局部是垃圾值</span>　memset 只能清 0 或 -1'
    ],
    tip: '下标从 0 数，没写的补 0，局部数组自己清。'
  }
  ],

  tf: [
    { q: '<code>int a[5];</code> 的合法下标是 0、1、2、3、4。',
      a: true, why: 'n 个元素的下标是 0 到 n-1，5 个就到 4 为止。' },
    { q: '数组大小可以写变量，比如 <code>int a[n];</code>，这是标准 C++ 写法。',
      a: false, why: '这叫变长数组，不是标准 C++；要用常量表达式，或者开一个够大的常量。' },
    { q: '<code>int a[5] = {1, 2};</code> 之后，<code>a[4]</code> 的值是 0。',
      a: true, why: '花括号里没列出来的元素，一律自动补 0。' },
    { q: '<code>int a[5] = {};</code> 会把 5 个元素全变成 0。',
      a: true, why: '空花括号等于一个都没写，于是全部补 0。' },
    { q: '写在 <code>main</code> 里的数组不初始化，里面的值也会自动是 0。',
      a: false, why: '局部数组里是内存上残留的垃圾值，不一定是 0。' },
    { q: '定义在所有函数外面的全局数组，不初始化也自动全是 0。',
      a: true, why: '全局变量有默认初始化，数字类型默认就是 0。' },
    { q: '<code>memset(a, 1, sizeof(a));</code> 能把 int 数组全变成 1。',
      a: false, why: 'memset 是按字节填的，每个 int 会变成 16843009。只能清 0 或 -1。' },
    { q: '<code>sizeof(a)</code> 得到的就是数组的元素个数。',
      a: false, why: '它是整个数组的字节数，要再除以 <code>sizeof(a[0])</code> 才是个数。' },
    { q: '<code>int a[5]</code> 里每个 int 占 4 字节，所以 <code>sizeof(a)</code> 是 20。',
      a: true, why: '5 乘 4 等于 20，这正是「字节数不是个数」的例子。' },
    { q: '十万元素这种大数组，放在全局更稳，还能自动清零。',
      a: true, why: '全局区比栈宽敞，又自带 0 初始化，竞赛里都这么开。' }
  ],

  review: {
    title: '换个说法：数组是一排连号的储物格',
    body: [
      '<code>int a[5]</code> 像一次租下 5 个连号格子，钥匙分别是 <code>a[0]</code> 到 <code>a[4]</code>，没有 5 号。',
      '没往格子里放东西（没初始化），里面还留着上一位客人的存货——这就是垃圾值。'
    ],
    demo: `
      <svg viewBox="0 0 540 166">
        <g class="sl" style="animation-delay:.05s">
          <rect x="28" y="34" width="92" height="58" rx="10" fill="#fff" stroke="#d6e2ea" stroke-width="2.5"/>
          <text x="74" y="58" font-size="12" text-anchor="middle" fill="#7b93a3">a[0]</text>
          <text x="74" y="82" font-family="Consolas,monospace" font-size="20" text-anchor="middle" fill="#14678a" font-weight="700">1</text>
        </g>
        <g class="sl" style="animation-delay:.3s">
          <rect x="126" y="34" width="92" height="58" rx="10" fill="#fff" stroke="#d6e2ea" stroke-width="2.5"/>
          <text x="172" y="58" font-size="12" text-anchor="middle" fill="#7b93a3">a[1]</text>
          <text x="172" y="82" font-family="Consolas,monospace" font-size="20" text-anchor="middle" fill="#14678a" font-weight="700">2</text>
        </g>
        <g class="sl" style="animation-delay:.55s">
          <rect x="224" y="34" width="92" height="58" rx="10" fill="#fff" stroke="#d6e2ea" stroke-width="2.5"/>
          <text x="270" y="58" font-size="12" text-anchor="middle" fill="#7b93a3">a[2]</text>
          <text x="270" y="82" font-family="Consolas,monospace" font-size="20" text-anchor="middle" fill="#14678a" font-weight="700">3</text>
        </g>
        <g class="sl" style="animation-delay:.8s">
          <rect x="322" y="34" width="92" height="58" rx="10" fill="#fff" stroke="#d6e2ea" stroke-width="2.5"/>
          <text x="368" y="58" font-size="12" text-anchor="middle" fill="#7b93a3">a[3]</text>
          <text x="368" y="82" font-family="Consolas,monospace" font-size="20" text-anchor="middle" fill="#14678a" font-weight="700">4</text>
        </g>
        <g class="sl" style="animation-delay:1.05s">
          <rect x="420" y="34" width="92" height="58" rx="10" fill="#fff" stroke="#a9d3a0" stroke-width="2.5"/>
          <text x="466" y="58" font-size="12" text-anchor="middle" fill="#7b93a3">a[4]</text>
          <text x="466" y="82" font-family="Consolas,monospace" font-size="20" text-anchor="middle" fill="#2f6b2f" font-weight="700">5</text>
        </g>
        <text class="ap" style="animation-delay:1.4s" x="28" y="120" font-size="12.5" fill="#8a6a00">5 个格子，号牌是 0 到 4；再往后就没有格子了</text>
      </svg>`,
    note: '号牌从 0 起，所以最后一个永远是 a[n-1]'
  },

  mc: [
    { q: '想定义能装 5 个 int 的数组，写哪一句？',
      opts: ['<code>int a[5];</code>', '<code>int a(5);</code>'],
      a: 0, why: '数组用方括号；圆括号那是在调用函数。' },
    { q: '<code>int a[5] = {1, 2};</code> 里 <code>a[3]</code> 是几？',
      opts: ['0', '2', '不确定的随机数'],
      a: 0, why: '只要写了花括号，没列出的元素一律补 0。' },
    { q: '<code>int a[5];</code> 合法的最大下标是几？',
      opts: ['4', '5', '1'],
      a: 0, why: '5 个元素，下标 0 到 4；写 a[5] 就越界了。' },
    { q: '<code>sizeof(a) / sizeof(a[0])</code> 得到的是？',
      opts: ['元素个数', '总字节数', '最大下标'],
      a: 0, why: '总字节数除以单个元素的字节数，正好是元素个数。' },
    { q: '定义数组时方括号里的东西必须是？',
      opts: ['常量表达式', '任意变量', '小数'],
      a: 0, why: '标准 C++ 要求编译时就知道大小，所以要用常量。' },
    { q: '局部数组写 <code>int a[5];</code> 又不初始化，里面是什么？',
      opts: ['自动全是 0', '内存上的垃圾值'],
      a: 1, why: '局部数组不初始化就是随机的残留数据，必须先清零。' },
    { q: '<code>int a[3] = {1};</code> 之后 <code>a[1] + a[2]</code> 是几？',
      opts: ['2', '0', '1'],
      a: 1, why: '只给了 a[0] = 1，a[1] 和 a[2] 都自动补 0。' },
    { q: '<code>memset</code> 能把 int 数组可靠地变成哪些值？',
      opts: ['任意值都行', '只有 0 和 -1', '只有 0'],
      a: 1, why: '它按字节填充，只有 0 和 -1 每个字节相同，整体才对。' },
    { q: '想一次把整排数组清零，哪种写法最省事？',
      opts: ['<code>int a[5];</code>', '<code>int a[5] = {};</code>'],
      a: 1, why: '定义时给一对空花括号，整排直接是 0。' },
    { q: '<code>int a[5];</code> 里的 <code>a[5]</code> 是什么？',
      opts: ['第 6 个格子，已经越界', '第 5 个元素', '和 a[4] 是同一个'],
      a: 0, why: '只有 a[0] 到 a[4]，a[5] 已经出了数组的地盘。' }
  ],

  fill: [
    { ask: '定义一个能装 5 个 int 的数组',
      code: 'int a[____];   // 5 个 int',
      answers: ['5'],
      hint: '方括号里写元素的个数' },

    { ask: '用上面那个常量当大小',
      code: 'const int N = 5;\nint a[____];',
      answers: ['N'],
      hint: '常量已经定义好了，方括号里直接写它' },

    { ask: '输出什么',
      code: 'int a[5] = {1, 2, 3, 4, 5};\ncout << a[0];   // ____',
      answers: ['1'],
      hint: '0 号格子是花括号里的头一个' },

    { ask: '输出什么',
      code: 'int a[5] = {1, 2};\ncout << a[2];   // ____',
      answers: ['0'],
      hint: '没写进花括号的格子，一律补成几' },

    { ask: '输出什么',
      code: 'int a[5];\ncout << sizeof(a);   // ____',
      answers: ['20'],
      hint: '5 个 int，每个 4 字节，乘一下' },

    { ask: '补全 memset 清零的第三个参数',
      code: '#include <cstring>\nmemset(a, 0, ____);',
      answers: ['sizeof(a)'],
      hint: '要告诉它整块内存有多少字节' },

    { ask: '输出什么',
      code: 'int a[3];\na[0] = 5; a[1] = 6; a[2] = 7;\ncout << a[0] + a[1] + a[2];   // ____',
      answers: ['18'],
      hint: '三个数加起来，心算一下' },

    { ask: '补全求元素个数的写法',
      code: 'int a[10];\ncout << sizeof(a) / ____ << endl;',
      answers: ['sizeof(a[0])'],
      hint: '总字节数除以单个元素的字节数' },

    { ask: '把 1005 个元素一次清零',
      code: 'int a[1005] = ____;',
      answers: ['{}'],
      hint: '一对空的花括号，什么都不用写' },

    { ask: '把第 i 个数读进数组',
      code: 'for (int i = 0; i < n; i++) cin >> ____;',
      answers: ['a[i]'],
      hint: '读进第 i 个盒子里，盒子的名字加方括号' }
  ]
};
