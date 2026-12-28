/* 第 17 课 · 下标与越界 —— 场景：火箭 */
window.LESSON_17 = {
  id: 'L17',
  no: '第 17 课',
  title: '下标与越界',
  desc: '0 到 n-1，越界不报错',
  scene: 'rocket',

  teach: [
  {
    tag: '第 17 课 · 一句话先说清',
    lead: 'n 个元素的下标是 0 到 n-1，最后一个叫 <code>a[n-1]</code>；再往后一格就不是你的地盘了。',
    body: [
      '遍历数组一律写 <code>for (int i = 0; i &lt; n; i++)</code>。写成 <code>i &lt;= n</code> 会多跑一趟，正好踩到界外。',
      '越界不是「多读一个数」，而是动了不属于你的内存。C++ 不会替你检查下标。'
    ],
    code: 'int a[5] = {10, 20, 30, 40, 50};\nfor (int i = 0; i < 5; i++)\n    cout << a[i] << \' \';\n// 10 20 30 40 50'
  },
  {
    tag: '第 17 课 · 越界会怎样',
    demo: `
      <svg viewBox="0 0 540 176">
        <g class="sl" style="animation-delay:.05s">
          <rect x="10" y="18" width="60" height="34" rx="7" fill="#fff" stroke="#d6e2ea" stroke-width="2"/>
          <text x="40" y="40" font-size="11.5" text-anchor="middle" fill="#7b93a3">a[3]</text>
          <rect x="76" y="18" width="60" height="34" rx="7" fill="#fff" stroke="#d6e2ea" stroke-width="2"/>
          <text x="106" y="40" font-size="11.5" text-anchor="middle" fill="#7b93a3">a[4]</text>
          <rect x="142" y="18" width="60" height="34" rx="7" fill="#fdeaea" stroke="#e8a0a0" stroke-width="2.5"/>
          <text x="172" y="40" font-size="11.5" text-anchor="middle" fill="#a3332c" font-weight="700">a[5]</text>
          <rect x="208" y="18" width="60" height="34" rx="7" fill="#fff" stroke="#d6e2ea" stroke-width="2"/>
          <text x="238" y="40" font-size="11.5" text-anchor="middle" fill="#7b93a3">b</text>
        </g>
        <text class="ap" style="animation-delay:.45s" x="150" y="70" font-size="12" fill="#a3332c" font-weight="700">这一格不属于 a，却正好压着 b</text>
        <g class="ap" style="animation-delay:.9s">
          <rect x="10" y="82" width="300" height="30" rx="8" fill="#1e2a35"/>
          <text x="24" y="102" font-family="Consolas,monospace" font-size="12.5" fill="#ffd166">for (int i = 0; i &lt;= 5; i++) a[i] = i;</text>
          <text x="322" y="102" font-size="12" fill="#5d7385" font-weight="700">i = 5 时出事</text>
        </g>
        <g class="ap" style="animation-delay:1.35s">
          <rect x="10" y="120" width="300" height="30" rx="8" fill="#1e2a35"/>
          <text x="24" y="140" font-family="Consolas,monospace" font-size="12.5" fill="#e6f1f7">int b = 100;</text>
          <text x="322" y="140" font-size="12" fill="#a3332c" font-weight="700">可能变成 5</text>
        </g>
        <text class="ap" style="animation-delay:1.75s" x="10" y="168" font-size="12" fill="#7b93a3">程序不崩，数字悄悄变了——这就是最坑的地方</text>
      </svg>`,
    note: '越界写的那一下没人拦，写坏了谁也没提示，结果只能靠你自己猜',
    body: ['这叫<b>未定义行为</b>：有时正常跑完，有时改坏别的变量，有时直接崩，换个编译器表现又不一样。']
  },
  {
    tag: '第 17 课 · 记这几句',
    body: ['排查先看循环条件里那个 <code>&lt;=</code>，再看数组是不是开得刚好。<code>-Wall</code> 编译和 <code>assert</code> 都能帮你早一点发现。'],
    keys: [
      '<span>n 个元素，下标 0 到 n-1</span>　遍历写 i &lt; n',
      '<span>越界是未定义行为</span>　可能不崩，但悄悄改坏别处',
      '<span>数组开成 MAXN + 5</span>　给自己留几格余量',
      '<span>从 1 开始编号就多开一格</span>　a[n] 也得放得下'
    ],
    tip: '下标从 0 开始数，走到 n 就停。'
  }
  ],

  tf: [
    { q: '<code>int a[5];</code> 里 <code>a[5]</code> 是合法下标。',
      a: false, why: '5 个元素下标只到 4，a[5] 已经越界了。' },
    { q: '<code>int a[5];</code> 里 <code>a[-1]</code> 也算越界。',
      a: true, why: '下标不能是负数，0 往前一格也在数组外面。' },
    { q: '遍历 n 个元素，循环条件写 <code>i &lt; n</code> 才不会越界。',
      a: true, why: '最后一个下标是 n-1，i 刚好取到它。' },
    { q: '越界一定会让程序立刻崩溃，所以很好发现。',
      a: false, why: '常常照常跑完，只是数据被改坏，这才是最坑的。' },
    { q: '越界写入有可能改掉旁边的变量，比如让 <code>b</code> 从 100 变成 5。',
      a: true, why: '相邻内存被占了，写进去的值就落到别的变量身上。' },
    { q: 'C++ 在运行时会自动检查下标有没有越界，越界就报错。',
      a: false, why: '为了速度它不检查，越界属于未定义行为。' },
    { q: '数组开成 <code>MAXN + 5</code> 是给自己留几格余量，防差一。',
      a: true, why: '多开几格，就算条件差一点也不会踩到别人的地盘。' },
    { q: '<code>char s[4] = "abcd";</code> 刚好放得下这 4 个字符。',
      a: false, why: '字符串末尾还要一个 <code>\'\\0\'</code>，得开 5 个。' },
    { q: '<code>int a[2][3];</code> 的合法行下标是 0 到 1。',
      a: true, why: '2 行就是 0 和 1；列那边是 0 到 2。' },
    { q: '<code>for (int i = 0; i &lt;= n; i++)</code> 去访问 <code>a[i]</code>，一次都不会越界。',
      a: false, why: 'i 取到 n 时就越界一次，正好是差一错误的经典样子。' }
  ],

  review: {
    title: '换个说法：下标是火箭的座位号',
    body: [
      '一排座位从 0 号开始贴号牌，n 个座位最后一个是 n-1 号。拿 n 号牌去找座位，那儿根本没有椅子。',
      '更麻烦的是越界时你<b>真的坐下了</b>——坐到别人位置上，还不一定有人告诉你。'
    ],
    demo: `
      <svg viewBox="0 0 540 168">
        <g class="sl" style="animation-delay:.05s">
          <rect x="10" y="30" width="72" height="44" rx="8" fill="#fff" stroke="#d6e2ea" stroke-width="2"/>
          <text x="46" y="58" font-size="12" text-anchor="middle" fill="#7b93a3">a[0]</text>
        </g>
        <g class="sl" style="animation-delay:.25s">
          <rect x="88" y="30" width="72" height="44" rx="8" fill="#fff" stroke="#d6e2ea" stroke-width="2"/>
          <text x="124" y="58" font-size="12" text-anchor="middle" fill="#7b93a3">a[1]</text>
        </g>
        <g class="sl" style="animation-delay:.45s">
          <rect x="166" y="30" width="72" height="44" rx="8" fill="#fff" stroke="#d6e2ea" stroke-width="2"/>
          <text x="202" y="58" font-size="12" text-anchor="middle" fill="#7b93a3">a[2]</text>
        </g>
        <g class="sl" style="animation-delay:.65s">
          <rect x="244" y="30" width="72" height="44" rx="8" fill="#fff" stroke="#a9d3a0" stroke-width="2.5"/>
          <text x="280" y="58" font-size="12" text-anchor="middle" fill="#2f6b2f" font-weight="700">a[3]</text>
        </g>
        <g class="ap" style="animation-delay:1s">
          <rect x="328" y="24" width="72" height="56" rx="8" fill="none" stroke="#d43a3a" stroke-width="2.5" stroke-dasharray="6 5"/>
          <text x="364" y="58" font-size="12" text-anchor="middle" fill="#a3332c" font-weight="700">a[4]?</text>
          <text x="404" y="58" font-size="12" fill="#a3332c" font-weight="700">空的，没人</text>
        </g>
        <text class="ap" style="animation-delay:1.4s" x="10" y="106" font-size="12.5" fill="#8a6a00">n = 4 时，合法的只有 0、1、2、3 这四个座位</text>
        <text class="ap" style="animation-delay:1.6s" x="10" y="132" font-size="12.5" fill="#7b93a3">循环写成 i &lt; n，就是「号牌没发完就继续」</text>
      </svg>`,
    note: '最后那张虚线椅子就是 a[n]，看着在那儿，其实不属于你'
  },

  mc: [
    { q: '<code>int a[5];</code> 的合法下标范围是？',
      opts: ['0 到 4', '1 到 5', '0 到 5'],
      a: 0, why: '5 个元素，从 0 数到 4。' },
    { q: '<code>int a[1000];</code> 合法的最大下标是几？',
      opts: ['999', '1000', '1001'],
      a: 0, why: 'n 个元素最大下标是 n-1，所以 1000 个到 999。' },
    { q: '要把 n 个元素全部遍历一遍，写哪个循环？',
      opts: ['<code>for (int i = 0; i &lt; n; i++)</code>', '<code>for (int i = 0; i &lt;= n; i++)</code>', '<code>for (int i = 1; i &lt;= n; i++)</code>'],
      a: 0, why: 'i &lt;= n 会多跑一趟，从 1 开始又漏掉 a[0]。' },
    { q: '<code>int a[3] = {1, 2, 3};</code> 的 <code>a[3]</code> 是什么？',
      opts: ['第 4 个格子，已经越界', '第 3 个元素，值是 3', '自动是 0'],
      a: 0, why: '只有 a[0]、a[1]、a[2]，a[3] 跑到界外去了。' },
    { q: '越界了会发生什么？',
      opts: ['结果不确定，可能不崩但改坏别处', '一定报错并停下来', '自动变成 0'],
      a: 0, why: '这属于未定义行为，编译器不给任何保证。' },
    { q: '<code>char s[5] = "abcd";</code> 那 5 个位置里，最后一个是？',
      opts: ['空格', "一个 <code>'\\0'</code> 结束符", '空着没用到'],
      a: 1, why: '4 个字符之外还要留一格放字符串结束符。' },
    { q: '题目说 n 最大 1000，数组开多大最稳？',
      opts: ['1000', '1005', '999'],
      a: 1, why: '留几格余量，差一错误也不至于写到外面去。' },
    { q: '<code>int a[5];</code> 配上 <code>for (int i = 0; i &lt;= 5; i++) a[i] = 0;</code> 会怎样？',
      opts: ['只多写一格，不算越界', 'i 到 5 时越界，写到数组外面去了'],
      a: 1, why: 'i &lt;= 5 让 i 取到 5，而 a[5] 已经不存在。' },
    { q: '想用 <code>a[1]</code> 到 <code>a[n]</code> 存 n 个数，数组至少开多大？',
      opts: ['n 个', 'n + 1 个'],
      a: 1, why: 'a[n] 也要放得下，所以要多开一格。' },
    { q: '怀疑程序越界，先看哪里？',
      opts: ['循环条件里的 &lt; 和 &lt;=', '变量名字起得好不好', '注释写得全不全'],
      a: 0, why: '绝大多数越界都是条件多走了一趟，先查那个等号。' }
  ],

  fill: [
    { ask: '输出什么',
      code: 'int a[5] = {1, 2, 3, 4, 5};\ncout << a[4];   // ____',
      answers: ['5'],
      hint: '最后一个元素，花括号里最后那个数' },

    { ask: '这是合法还是越界',
      code: 'int a[5];\ncout << a[5];   // 这是 ____',
      answers: ['越界'],
      hint: '合法下标最大是 4，这个已经出界了，填两个字' },

    { ask: '合法下标最大是几',
      code: 'int a[1000];\n// 合法下标最大是 ____',
      answers: ['999'],
      hint: '从 0 开始数，最后一格不能是 1000' },

    { ask: '补全正确的遍历',
      code: 'for (int i = 0; i ____ n; i++) cout << a[i];',
      answers: ['<'],
      hint: '一个符号，不要带那个等号' },

    { ask: '输出什么',
      code: 'int a[3] = {1, 2, 3};\ncout << a[2];   // ____',
      answers: ['3'],
      hint: '0 号是 1，往后数两个' },

    { ask: '输出什么',
      code: 'int a[10];\ncout << sizeof(a) / sizeof(a[0]);   // ____',
      answers: ['10'],
      hint: '总字节数除以单个元素，算出来是元素个数' },

    { ask: '输出什么',
      code: 'int a[5] = {1, 2, 3, 4, 5};\ncout << a[0] + a[4];   // ____',
      answers: ['6'],
      hint: '头和尾两个元素相加' },

    { ask: '合法的行下标到几',
      code: 'int a[2][3];\n// 合法的行下标是 0 到 ____',
      answers: ['1'],
      hint: '一共两行，行号只有两个，末尾那个最大' },

    { ask: '还留了哪一格给什么',
      code: 'char s[5] = "abcd";\n// 4 个字符之外，还留了 1 个 ____ 的位置',
      answers: ["'\\0'"],
      hint: '字符串的结束符，反斜杠加零，带单引号' },

    { ask: '最多能安全用到哪个下标',
      code: 'const int MAXN = 1000 + 5;\nint a[MAXN];\n// 最多安全用到下标 ____',
      answers: ['1004'],
      hint: '1000 加 5 得多少，再减掉 1' }
  ]
};
