/* 第 6 课 · 整型家族与取值范围 —— 场景：叉车 */
window.LESSON_06 = {
  id: 'L06',
  no: '第 6 课',
  title: '整型家族与取值范围',
  desc: '四个宽度 / 两种符号',
  scene: 'forklift',

  teach: [
  {
    tag: '第 6 课 · 一句话先说清',
    lead: '整型不是一种，是一家人：能装的数越大，占的地方也越大。',
    body: [
      '常用的三个宽度记住：<code>short</code> 2 字节、<code>int</code> 4 字节、<code>long long</code> 8 字节。',
      '<code>int</code> 大约装 ±21 亿，<code>long long</code> 能装 ±9.2×10¹⁸，大得几乎用不完。'
    ],
    code: 'short s = 100;\nint a = 100000;\nlong long b = 10000000000LL;'
  },
  {
    tag: '第 6 课 · 看它怎么动',
    demo: `
      <svg viewBox="0 0 520 196">
        <g class="ap" style="animation-delay:.05s">
          <text x="14" y="28" font-size="12" font-weight="700" fill="#31607d">short　2 字节</text>
          <rect x="150" y="15" width="56" height="18" rx="4" fill="#cfe4f0" stroke="#a9c6d8" stroke-width="2"/>
          <text x="216" y="30" font-size="12" fill="#7b93a3">约 ±3.2 万</text>
        </g>
        <g class="ap" style="animation-delay:.45s">
          <text x="14" y="74" font-size="12" font-weight="700" fill="#31607d">int　4 字节</text>
          <rect x="150" y="61" width="164" height="18" rx="4" fill="#9fd0e8" stroke="#6fb1cf" stroke-width="2"/>
          <text x="324" y="76" font-size="12" fill="#7b93a3">约 ±21 亿</text>
        </g>
        <g class="ap" style="animation-delay:.85s">
          <text x="14" y="120" font-size="12" font-weight="700" fill="#31607d">long long　8 字节</text>
          <rect x="150" y="107" width="330" height="18" rx="4" fill="#1f8fb5" stroke="#14678a" stroke-width="2"/>
          <text x="14" y="152" font-size="12" fill="#7b93a3">约 ±9.2×10¹⁸，框都画不下了</text>
        </g>
        <text class="ap" style="animation-delay:1.25s" x="14" y="180" font-size="12.5" fill="#8a6a00" font-weight="700">盒子越大越能装，但也越占地方</text>
      </svg>`,
    note: '三个宽度摆在一起看，就知道为什么要选 long long',
    body: ['口诀：10⁴、10⁹ 以内的单个值用 <code>int</code>；要算「和」和「积」，或者数到 10¹⁸，一律 <code>long long</code>。']
  },
  {
    tag: '第 6 课 · 记这几句',
    body: ['每个宽度还分有符号和无符号：<code>unsigned int</code> 存不了负数，但上限翻到 42.9 亿。竞赛里默认用 <code>int</code>，不够就 <code>long long</code>，别轻易用 unsigned。'],
    keys: [
      '<span>short 2 / int 4 / long long 8</span>　字节数按这个记',
      '<span>int 约 ±21 亿</span>　两个 10 亿相加就顶到天花板',
      '<span>unsigned 不能存负数</span>　上限翻倍，0 ~ 42.9 亿',
      '<span>存大数一律 long long</span>　long 在 Windows 上只有 4 字节'
    ],
    tip: '竞赛默认 int，装不下换 long long，unsigned 少碰。'
  }
  ],

  tf: [
    { q: '<code>int</code> 一般占 4 个字节，上限约 21 亿。',
      a: true, why: '32 位有符号整数，范围是 -2147483648 ~ 2147483647。' },
    { q: '<code>short</code> 是 2 字节，能存 10 万。',
      a: false, why: 'short 上限只有 32767，10 万早就溢出了。' },
    { q: '<code>unsigned int</code> 能存负数，范围比 int 还大一圈。',
      a: false, why: 'unsigned 只能存非负数，只是上限翻倍到约 42.9 亿。' },
    { q: '两个 10 亿的 int 相加，结果可能变成负数。',
      a: true, why: '和超过 21 亿的上限就回绕，绕到负数那边去了。' },
    { q: '用 unsigned 算 <code>0 - 1</code>，得到 4294967295。',
      a: true, why: '-1 的二进制全是 1，按无符号读就是最大值。' },
    { q: '在 Windows 上 <code>long</code> 和 <code>int</code> 一样是 4 字节。',
      a: true, why: '所以 Windows 上 long 存不了 10¹⁰，要换成 long long。' },
    { q: '<code>short</code> 的上限是 65535。',
      a: false, why: '65535 是 unsigned short 的上限，short 只有 32767。' },
    { q: '写 <code>int a = 3000000000;</code> 也能正常输出 30 亿。',
      a: false, why: '30 亿超过 int 上限，会溢出成一个负数，要用 long long。' },
    { q: '<code>int</code> 默认就是 <code>signed int</code>，不用特意写 signed。',
      a: true, why: '只有想强调、或者写 unsigned 时才提符号。' },
    { q: '题目要给的值可能是 10¹⁸，选 <code>int</code> 就够了。',
      a: false, why: 'int 只到 21 亿，10¹⁸ 必须用 long long。' }
  ],

  review: {
    title: '换个说法：整型是一排大小不同的饭盒',
    body: [
      '<code>short</code> 是小饭盒，<code>int</code> 是常用的中号，<code>long long</code> 是大号。',
      '菜装不进小盒子，就会溢出来洒一地——程序里不报错，只是值悄悄绕成一个奇怪的数。'
    ],
    demo: `
      <svg viewBox="0 0 520 178">
        <g class="sl" style="animation-delay:.05s">
          <rect x="14" y="16" width="212" height="34" rx="8" fill="#1e2a35"/>
          <text x="26" y="39" font-family="Consolas,monospace" font-size="12" fill="#e6f1f7">int a = 3000000000;</text>
          <text x="14" y="70" font-size="11.5" fill="#7b93a3">30 亿，中号盒子装不下</text>
          <rect x="14" y="82" width="212" height="42" rx="8" fill="#fff" stroke="#e8b0ab" stroke-width="2.5"/>
          <text x="26" y="110" font-family="Consolas,monospace" font-size="15" fill="#a3332c">-1294967296</text>
        </g>
        <text class="ap" style="animation-delay:.4s" x="248" y="106" font-size="12" font-weight="800" text-anchor="middle" fill="#8aa1b0">VS</text>
        <g class="sl" style="animation-delay:.55s">
          <rect x="284" y="16" width="222" height="34" rx="8" fill="#1e2a35"/>
          <text x="296" y="39" font-family="Consolas,monospace" font-size="12" fill="#e6f1f7">long long b = 3000000000LL;</text>
          <text x="284" y="70" font-size="11.5" fill="#7b93a3">同一个数，大号盒子装得下</text>
          <rect x="284" y="82" width="222" height="42" rx="8" fill="#fff" stroke="#a9d3a0" stroke-width="2.5"/>
          <text x="296" y="110" font-family="Consolas,monospace" font-size="15" fill="#2f6b2f">3000000000</text>
        </g>
        <text class="ap" style="animation-delay:1s" x="256" y="152" font-size="12.5" text-anchor="middle" fill="#8a6a00" font-weight="700">装不下不会报错，只会得到一个错的数</text>
      </svg>`,
    note: '同样的数，换个更大的类型就对了'
  },

  mc: [
    { q: '要存 10¹⁰ 这个数，该用哪个类型？',
      opts: ['<code>long long</code>', '<code>int</code>', '<code>short</code>'],
      a: 0, why: '10¹⁰ 超过 int 的 21 亿上限，得用 8 字节的 long long。' },
    { q: '<code>int</code> 在主流平台上占几个字节？',
      opts: ['2', '4', '8'],
      a: 1, why: 'int 是 32 位，也就是 4 字节。' },
    { q: '<code>short</code> 的上限是多少？',
      opts: ['32767', '65535', '2147483647'],
      a: 0, why: 'short 是 16 位有符号，上限 32767；65535 是无符号版。' },
    { q: '<code>unsigned int</code> 能存下面哪个数？',
      opts: ['4294967295', '-1', '-100'],
      a: 0, why: 'unsigned 不能存负数，但上限翻到 4294967295。' },
    { q: '自己定义变量时最常用的整型是哪个？',
      opts: ['<code>int</code>', '<code>short</code>', '<code>unsigned</code>'],
      a: 0, why: 'int 4 字节、约 ±21 亿，绝大多数题都够用。' },
    { q: '<code>int a = 2147483647; a = a + 1;</code> 常见平台上 a 变成？',
      opts: ['2147483648', '-2147483648', '0'],
      a: 1, why: '最大值加 1 会绕到最小值，这是溢出，不能依赖。' },
    { q: '为什么竞赛里不建议用 <code>long</code> 存大数？',
      opts: ['Windows 上它只有 4 字节，Linux 上是 8 字节', '它不能存负数', '它比 long long 慢很多'],
      a: 0, why: '同一个类型在不同平台大小不一样，换台机器就溢出。' },
    { q: '<code>long long</code> 的取值上限约是？',
      opts: ['21 亿', '9.2×10¹⁸', '4.29×10⁹'],
      a: 1, why: '64 位有符号整数，上限 9223372036854775807。' },
    { q: '把 -1 赋给 <code>unsigned int u</code>，u 是多少？',
      opts: ['-1', '4294967295', '0'],
      a: 1, why: '-1 的二进制全是 1，按无符号读就是它的最大值。' },
    { q: '两个 10 亿的 int 相加，最可能发生什么？',
      opts: ['溢出成负数', '自动变成 long long 存下 20 亿', '编译直接报错'],
      a: 0, why: '两个 int 相加结果还是 int，超过上限就回绕成负数。' }
  ],

  fill: [
    { ask: '最常用的整型，存 10',
      code: '____ a = 10;',
      answers: ['int'],
      hint: '三个字母，最常用的那个整型' },

    { ask: '存 10¹⁰ 要用的类型',
      code: '____ b = 10000000000LL;',
      answers: ['long long'],
      hint: '两个单词，最长的那种整型' },

    { ask: '只占 2 字节的整型',
      code: '____ c = 100;',
      answers: ['short'],
      hint: '五个字母，就是「短」的意思' },

    { ask: 'int 占几个字节',
      code: 'cout << sizeof(int) << endl;   // 输出 ____',
      answers: ['4'],
      hint: '32 位是几个字节' },

    { ask: 'long long 占几个字节',
      code: 'cout << sizeof(long long) << endl;   // 输出 ____',
      answers: ['8'],
      hint: '64 位是几个字节' },

    { ask: 'int 的上限大约是几十亿',
      code: 'int a = 2147483647;    // 约 ____ 亿',
      answers: ['21'],
      hint: '二十一出头，填阿拉伯数字' },

    { ask: '上限约 4.29×10⁹ 且不能存负数的类型',
      code: '____ u = 4000000000u;',
      answers: ['unsigned int'],
      hint: '不能存负数的那种整型，两个单词' },

    { ask: 'short 的最大值是多少',
      code: 'short s = 32767;    // 最大值是 ____',
      answers: ['32767'],
      hint: '16 位有符号的上限，三万多' },

    { ask: '用 printf 输出一个 unsigned int',
      code: 'unsigned int u = 4000000000u;\nprintf("____", u);',
      answers: ['%u'],
      hint: '百分号加一个字母，u 就是无符号' },

    { ask: '让 30 亿这个字面量被当成 long long',
      code: 'long long x = 3000000000____;',
      answers: ['LL'],
      hint: '两个大写字母，long long 的缩写' }
  ]
};
