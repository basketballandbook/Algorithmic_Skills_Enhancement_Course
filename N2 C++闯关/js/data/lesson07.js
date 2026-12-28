/* 第 7 课 · float 与 double 的精度 —— 场景：吊车 */
window.LESSON_07 = {
  id: 'L07',
  no: '第 7 课',
  title: 'float 与 double 的精度',
  desc: '两种浮点 / 0.1+0.2≠0.3',
  scene: 'crane',

  teach: [
  {
    tag: '第 7 课 · 一句话先说清',
    lead: '小数有两种盒子：<code>float</code> 小，<code>double</code> 大。只用大的那个。',
    body: [
      '<code>float</code> 占 4 字节，只保得住 6~7 位有效数字；<code>double</code> 占 8 字节，保得住 15~16 位。',
      '「有效数字」就是从第一个非零数字算起，能保证准确的位数。竞赛里一律用 <code>double</code>，省下那 4 字节一点都不值得。'
    ],
    code: 'double x = 3.14159265358979;\nfloat  y = 3.14159265f;'
  },
  {
    tag: '第 7 课 · 看它怎么动',
    demo: `
      <svg viewBox="0 0 520 186">
        <g class="sl" style="animation-delay:.05s">
          <rect x="14" y="14" width="212" height="34" rx="8" fill="#1e2a35"/>
          <text x="26" y="37" font-family="Consolas,monospace" font-size="12" fill="#e6f1f7">float f = 1.0f / 3;</text>
          <text x="14" y="70" font-size="11.5" fill="#7b93a3">只保 6~7 位</text>
          <rect x="14" y="80" width="212" height="44" rx="8" fill="#fff" stroke="#e8b0ab" stroke-width="2.5"/>
          <text x="26" y="108" font-family="Consolas,monospace" font-size="14" fill="#a3332c">0.3333333433</text>
        </g>
        <text class="ap" style="animation-delay:.4s" x="240" y="104" font-size="12" font-weight="800" fill="#8aa1b0">VS</text>
        <g class="sl" style="animation-delay:.55s">
          <rect x="264" y="14" width="242" height="34" rx="8" fill="#1e2a35"/>
          <text x="276" y="37" font-family="Consolas,monospace" font-size="12" fill="#e6f1f7">double d = 1.0 / 3;</text>
          <text x="264" y="70" font-size="11.5" fill="#7b93a3">保 15~16 位</text>
          <rect x="264" y="80" width="242" height="44" rx="8" fill="#fff" stroke="#a9d3a0" stroke-width="2.5"/>
          <text x="276" y="108" font-family="Consolas,monospace" font-size="14" fill="#2f6b2f">0.33333333333333</text>
        </g>
        <text class="ap" style="animation-delay:1s" x="256" y="152" font-size="12.5" text-anchor="middle" fill="#8a6a00" font-weight="700">第 7 位之后，float 就开始乱了</text>
        <text class="ap" style="animation-delay:1.2s" x="256" y="174" font-size="11.5" text-anchor="middle" fill="#7b93a3">所以竞赛都写 double</text>
      </svg>`,
    note: '同样的算式，盒子越大，后面准确的位数越多',
    body: ['还有个小规矩：<code>3.14</code> 默认是 double，<code>3.14f</code> 才是 float。<code>float x = 3.14;</code> 是拿大盒子的东西往小盒子里塞，会丢精度。']
  },
  {
    tag: '第 7 课 · 记这几句',
    body: ['0.1、0.2 这种十进制小数，在二进制里是无限循环的，存不下，只能近似。所以屏幕上显示 0.3，里面其实可能差一点点。'],
    keys: [
      '<span>double 15~16 位</span>　float 只有 6~7 位',
      '<span>3.14 是 double，3.14f 才是 float</span>',
      '<span>0.1 + 0.2 不等于 0.3</span>　二进制存不准十进制小数',
      '<span>别用 == 比较浮点数</span>　改成 <span>fabs(a - b) &lt; 1e-6</span>'
    ],
    tip: '小数一律用 double，比较一律留误差。'
  }
  ],

  tf: [
    { q: '<code>float</code> 占 4 字节，能保 6~7 位有效数字。',
      a: true, why: '3.14159265 存进 float，只能信到 3.141593。' },
    { q: '<code>double</code> 占 8 字节，能保 15~16 位有效数字。',
      a: true, why: '3.1415926535 存进 double，能信到 15 位。' },
    { q: '<code>3.14</code> 这个字面量是 <code>float</code> 类型。',
      a: false, why: '小数默认是 double，写成 3.14f 才是 float。' },
    { q: '<code>0.1 + 0.2 == 0.3</code> 在 C++ 里成立。',
      a: false, why: '两个数都存不准，加起来是 0.30000000000000004。' },
    { q: '屏幕上输出 0.3，说明变量里存的一定正好是 0.3。',
      a: false, why: '默认只显示 6 位有效数字，后面那串误差看不见。' },
    { q: '<code>scanf("%lf", &amp;x)</code> 才能正确读入 <code>double</code>。',
      a: true, why: '读 double 必须用 %lf，写成 %f 会读出垃圾值。' },
    { q: '价格用「分」存成整数，可以躲开小数误差。',
      a: true, why: '19.99 元存成 1999 分，全程整数运算，一点误差都没有。' },
    { q: '浮点误差只要程序写得对，就完全不会出现。',
      a: false, why: '这是二进制存小数本身的限制，只能回避，消不掉。' },
    { q: '<code>float x = 3.14;</code> 是把 double 转成 float，会丢一点精度。',
      a: true, why: '想写 float 就加 f：float x = 3.14f;' },
    { q: '题目要求「精确到几位小数」时，用 <code>double</code> 算再按格式输出就行。',
      a: true, why: '这种情况允许误差，double 的精度完全够。' }
  ],

  review: {
    title: '换个说法：double 是一把刻度更细的尺子',
    body: [
      '在二进制这把尺子上，0.1 根本没有正好的刻度，只能找到最接近的一格。',
      '所以 0.1 + 0.2 走一趟回来，就差那么一丁点。尺子没算错，是格子不够细。'
    ],
    demo: `
      <svg viewBox="0 0 520 172">
        <g class="ap" style="animation-delay:.05s">
          <rect x="20" y="14" width="480" height="34" rx="8" fill="#1e2a35"/>
          <text x="34" y="37" font-family="Consolas,monospace" font-size="13" fill="#e6f1f7">double x = 0.1, y = 0.2;</text>
        </g>
        <g class="ap" style="animation-delay:.45s">
          <rect x="20" y="60" width="480" height="34" rx="8" fill="#1e2a35"/>
          <text x="34" y="83" font-family="Consolas,monospace" font-size="13" fill="#ffd166">if (x + y == 0.3)   // 不成立</text>
        </g>
        <g class="ap" style="animation-delay:.9s">
          <rect x="20" y="108" width="480" height="48" rx="8" fill="#f5f9fc" stroke="#d6e2ea" stroke-width="2"/>
          <text x="34" y="130" font-size="12" fill="#31607d" font-weight="700">里面真正算出来的是</text>
          <text x="34" y="148" font-family="Consolas,monospace" font-size="14" fill="#a3332c">0.30000000000000004</text>
        </g>
      </svg>`,
    note: '差的是最后几位，看不见，但一比较就露出来了'
  },

  mc: [
    { q: '竞赛里存小数，该用哪个类型？',
      opts: ['<code>double</code>', '<code>float</code>', '<code>int</code>'],
      a: 0, why: 'double 有 15~16 位有效数字，float 的 7 位不够用。' },
    { q: '<code>float</code> 大约能保证几位有效数字？',
      opts: ['6~7 位', '15~16 位', '2~3 位'],
      a: 0, why: 'float 是 4 字节，第 7 位之后就不可信了。' },
    { q: '想让 <code>float x</code> 拿到一个真正的 float 字面量，写哪句？',
      opts: ['<code>float x = 3.14f;</code>', '<code>float x = 3.14;</code>', '<code>float x = "3.14";</code>'],
      a: 0, why: '加 f 后缀才是 float，不加就是 double 再转过来。' },
    { q: '<code>double x = 0.1, y = 0.2;</code> 那 <code>x + y == 0.3</code> 的值是？',
      opts: ['0', '1', '编译报错'],
      a: 0, why: '加起来是 0.30000000000000004，不等于 0.3，所以是 0。' },
    { q: '用 <code>scanf</code> 读一个 double，格式符写什么？',
      opts: ['<code>%f</code>', '<code>%lf</code>', '<code>%d</code>'],
      a: 1, why: '读 double 必须 %lf，用 %f 读到的是垃圾值。' },
    { q: '<code>sizeof(double)</code> 是几？',
      opts: ['4', '8', '16'],
      a: 1, why: 'double 是 64 位，也就是 8 字节。' },
    { q: '比较两个 double 是否相等，稳妥的写法是？',
      opts: ['<code>if (a == b)</code>', '<code>if (fabs(a - b) &lt; 1e-6)</code>', '<code>if (a - b == 0)</code>'],
      a: 1, why: '留一个误差范围，差得比它还小就算相等。' },
    { q: '<code>printf("%f", 3.14159);</code> 默认输出几位小数？',
      opts: ['6 位', '2 位', '15 位'],
      a: 0, why: '%f 不写位数时默认就是 6 位小数。' },
    { q: '算钱的时候最稳的写法是？',
      opts: ['用 <code>double</code> 存元', '用 <code>int</code> 存「分」，最后再换算', '用 <code>float</code> 存元'],
      a: 1, why: '存成分就是整数运算，一点误差都不会有。' },
    { q: '<code>double x = 1e-17;</code> 那 <code>x == 0</code> 的值是？',
      opts: ['0', '1'],
      a: 0, why: '1e-17 只是很小，不等于 0，所以比较结果是 0。' }
  ],

  fill: [
    { ask: '用精度最高的常用类型存 3.14159265',
      code: '____ x = 3.14159265;',
      answers: ['double'],
      hint: '6 个字母，8 字节的那个' },

    { ask: '把 3.14 写成 float 字面量',
      code: 'float y = 3.14____;',
      answers: ['f'],
      hint: '一个小写字母后缀' },

    { ask: '用 scanf 读入一个 double',
      code: 'double x;\nscanf("____", &x);',
      answers: ['%lf'],
      hint: '百分号加两个字母，读 double 专用' },

    { ask: '结果保留 10 位小数输出',
      code: 'double x = 1.0 / 3;\ncout << fixed << setprecision(____) << x;',
      answers: ['10'],
      hint: '题目要求保留的位数' },

    { ask: 'float 占几个字节',
      code: 'cout << sizeof(float) << endl;   // 输出 ____',
      answers: ['4'],
      hint: '比 double 少一半' },

    { ask: 'double 占几个字节',
      code: 'cout << sizeof(double) << endl;   // 输出 ____',
      answers: ['8'],
      hint: '64 位是几个字节' },

    { ask: '和 0.1 + 0.2 比较，输出 0',
      code: 'double x = 0.1, y = 0.2;\ncout << (x + y == ____);',
      answers: ['0.3'],
      hint: '就是那个看起来应该相等的数' },

    { ask: '把 x 输出成两位小数',
      code: 'cout << fixed << ____(2) << x;',
      answers: ['setprecision'],
      hint: '需要 iomanip 的那个函数' },

    { ask: '用误差范围判断两个 double 相等',
      code: 'if (____(a - b) < 1e-9) cout << "相等";',
      answers: ['fabs'],
      hint: 'cmath 里求浮点绝对值的函数' },

    { ask: '把「分」换算回「元」',
      code: 'int total = 1999 * 3;\ncout << total / ____ << "." << total % 100;',
      answers: ['100'],
      hint: '一元等于多少分' }
  ]
};
