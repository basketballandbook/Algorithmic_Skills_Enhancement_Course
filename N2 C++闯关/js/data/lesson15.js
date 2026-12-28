/* 第 15 课 · for 三段式 —— 场景：直升机 */
window.LESSON_15 = {
  id: 'L15',
  no: '第 15 课',
  title: 'for 三段式',
  desc: '分号隔三段，判断→体→增量',
  scene: 'heli',

  teach: [
  {
    tag: '第 15 课 · 一句话先说清',
    lead: '<code>for</code> 后头一对圆括号，里面三段用<b>分号</b>隔开：从哪开始、还能不能继续、每轮加多少。',
    body: [
      '初始化只做一次；然后「判断条件 → 执行循环体 → 执行增量」三步来回转，条件一假就出来。',
      '三段都可以空着不写，但两个分号一个都不能少。'
    ],
    code: 'for (int i = 0; i < 5; i++)\n    cout << i << \' \';\n// 输出：0 1 2 3 4'
  },
  {
    tag: '第 15 课 · 看它怎么转',
    demo: `
      <svg viewBox="0 0 540 178">
        <g class="ap" style="animation-delay:.05s">
          <rect x="10" y="8" width="196" height="28" rx="7" fill="#1e2a35"/>
          <text x="24" y="27" font-family="Consolas,monospace" font-size="12.5" fill="#e6f1f7">i = 0</text>
          <text x="222" y="27" font-size="12.5" fill="#5d7385" font-weight="700">0 &lt; 5 真 → 输出 0，i 变 1</text>
        </g>
        <g class="ap" style="animation-delay:.4s">
          <rect x="10" y="44" width="196" height="28" rx="7" fill="#1e2a35"/>
          <text x="24" y="63" font-family="Consolas,monospace" font-size="12.5" fill="#e6f1f7">i = 1</text>
          <text x="222" y="63" font-size="12.5" fill="#5d7385" font-weight="700">1 &lt; 5 真 → 输出 1，i 变 2</text>
        </g>
        <g class="ap" style="animation-delay:.75s">
          <rect x="10" y="80" width="196" height="28" rx="7" fill="#1e2a35"/>
          <text x="24" y="99" font-family="Consolas,monospace" font-size="12.5" fill="#ffd166">i = 2 到 4</text>
          <text x="222" y="99" font-size="12.5" fill="#5d7385" font-weight="700">都真 → 输出 2 3 4，i 变 5</text>
        </g>
        <g class="ap" style="animation-delay:1.15s">
          <rect x="10" y="116" width="196" height="28" rx="7" fill="#1e2a35" opacity=".5"/>
          <text x="24" y="135" font-family="Consolas,monospace" font-size="12.5" fill="#8ec9f0">i = 5</text>
          <text x="222" y="135" font-size="12.5" fill="#a3332c" font-weight="700">5 &lt; 5 假 → 循环结束</text>
        </g>
        <text class="ap" style="animation-delay:1.5s" x="10" y="166" font-size="12" fill="#7b93a3">一共转 5 圈，屏幕上就是 0 1 2 3 4</text>
      </svg>`,
    note: '初始化只在最开头做一次，之后全是「判断 → 循环体 → 增量」在转圈',
    body: ['判断用的条件里写的是 <code>i &lt; 5</code>，等 <code>i</code> 变成 5 就不成立了，所以最后一圈输出的是 4，不是 5。']
  },
  {
    tag: '第 15 课 · 记这几句',
    body: ['<code>i &lt; n</code> 跑 n 次，<code>i &lt;= n</code> 跑 n+1 次，差的就是最末那一趟。数组下标是 0 到 n-1，所以遍历数组一律写 <code>i &lt; n</code>。'],
    keys: [
      '<span>for (初始化; 条件; 增量)</span>　三段用分号隔开',
      '<span>初始化只做一次</span>　之后「判断 → 循环体 → 增量」反复',
      '<span>i &lt; n 跑 n 次，i &lt;= n 跑 n+1 次</span>',
      '<span>循环变量只在 for 里活着</span>　出了循环就没这个变量了'
    ],
    tip: '三段分号隔开：开头只做一次，收尾每圈都要做。'
  }
  ],

  tf: [
    { q: '<code>for (int i = 0; i &lt; 5; i++)</code> 里三段之间是用分号隔开的。',
      a: true, why: '写成逗号就不认识这个 for 了，编译会报错。' },
    { q: '三段之间写逗号也行，分号只是习惯。',
      a: false, why: 'C++ 里 for 的三段必须用分号，逗号是另一个运算符。' },
    { q: '<code>for (int i = 0; i &lt; 5; i++)</code> 的循环体执行 5 次。',
      a: true, why: 'i 取 0、1、2、3、4，每个都让条件成立。' },
    { q: '<code>for (int i = 0; i &lt;= 5; i++)</code> 的循环体也执行 5 次。',
      a: false, why: 'i 取到 5 时还成立，所以是 6 次，比 i &lt; 5 多跑一趟。' },
    { q: '初始化那一段，每一圈都会执行一次。',
      a: false, why: '初始化只在循环开始前做一次，进圈以后就不再碰它了。' },
    { q: '循环体执行完，先做增量，再回头判断条件。',
      a: true, why: '顺序是「判断 → 循环体 → 增量 → 判断」，增量的作用就是让条件早点变假。' },
    { q: '<code>for (int i = 0; i &gt; 5; i++)</code> 会执行 6 次。',
      a: false, why: '一开头判断 0 &gt; 5 就是假，循环体一次都不执行。' },
    { q: '在 <code>for (int i = 0; ...)</code> 里声明的 <code>i</code>，循环结束后还能接着用。',
      a: false, why: '它只在循环里有效，出了循环再用就编译报错。' },
    { q: '增量可以写 <code>i += 2</code>，不必非得是 <code>i++</code>。',
      a: true, why: '增量可以是任意表达式，i += 2 就是每次跨两步。' },
    { q: '两层完全嵌套的循环，总次数等于外层次数乘以内层次数。',
      a: true, why: '外层每转一圈，内层都整套跑完一遍。' }
  ],

  review: {
    title: '换个说法：for 是一台自己数圈的闹钟',
    body: [
      '闹钟只在开头拧一次（初始化），接着不停地「到点了吗 → 响一次 → 拨一格」，到点不成立就停。',
      '所以最该盯的是<b>条件</b>和<b>增量</b>：增量不给力，闹钟就永远停不下来。'
    ],
    demo: `
      <svg viewBox="0 0 540 168">
        <g class="sl" style="animation-delay:.05s">
          <rect x="6" y="30" width="104" height="58" rx="12" fill="#e8eff5" stroke="#b9cddb" stroke-width="2.5"/>
          <text x="58" y="58" font-size="13" text-anchor="middle" fill="#31607d" font-weight="700">初始化</text>
          <text x="58" y="78" font-size="11" text-anchor="middle" fill="#7b93a3">只做一次</text>
        </g>
        <g class="ap" style="animation-delay:.4s" stroke="#9fb4c2" stroke-width="3" stroke-linecap="round">
          <line class="flow" x1="116" y1="59" x2="142" y2="59"/>
          <path d="M142 53 l10 6 l-10 6 Z" fill="#9fb4c2" stroke="none"/>
        </g>
        <g class="sl" style="animation-delay:.7s">
          <rect x="152" y="30" width="112" height="58" rx="12" fill="#fff3d6" stroke="#e8cf94" stroke-width="2.5"/>
          <text x="208" y="58" font-size="13" text-anchor="middle" fill="#8a6a00" font-weight="700">条件真吗</text>
          <text x="208" y="78" font-size="11" text-anchor="middle" fill="#a9946f">假就结束</text>
        </g>
        <g class="ap" style="animation-delay:1.05s" stroke="#9fb4c2" stroke-width="3" stroke-linecap="round">
          <line class="flow" x1="270" y1="59" x2="296" y2="59"/>
          <path d="M296 53 l10 6 l-10 6 Z" fill="#9fb4c2" stroke="none"/>
        </g>
        <g class="sl" style="animation-delay:1.35s">
          <rect x="306" y="30" width="112" height="58" rx="12" fill="#e8f5fa" stroke="#a9d3e0" stroke-width="2.5"/>
          <text x="362" y="58" font-size="13" text-anchor="middle" fill="#14678a" font-weight="700">循环体</text>
          <text x="362" y="78" font-size="11" text-anchor="middle" fill="#7b93a3">跑一次</text>
        </g>
        <g class="ap" style="animation-delay:1.75s">
          <path class="flow" d="M362 92 v34 h-154 v-32" stroke="#1f8fb5" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path d="M202 94 l6 -10 l6 10 Z" fill="#1f8fb5"/>
          <text x="286" y="120" font-size="12" text-anchor="middle" fill="#1f8fb5" font-weight="700">先做增量，再回头判断</text>
        </g>
      </svg>`,
    note: '蓝色的回路每转一圈就走一次，转不动了就下课'
  },

  mc: [
    { q: '<code>for</code> 括号里的三段，用什么隔开？',
      opts: ['分号 <code>;</code>', '逗号 <code>,</code>', '空格'],
      a: 0, why: '逗号在 C++ 里是另一个运算符，for 只认分号。' },
    { q: '<code>for (int i = 1; i &lt;= 5; i++) cout &lt;&lt; i;</code> 输出什么？',
      opts: ['12345', '1234', '012345'],
      a: 0, why: 'i 从 1 取到 5，每个都成立，一共 5 个数。' },
    { q: '<code>for (int i = 5; i &gt;= 1; i--) cout &lt;&lt; i;</code> 输出什么？',
      opts: ['54321', '12345', '5432'],
      a: 0, why: '倒着数，i 到 1 时 1 &gt;= 1 还成立，所以 1 也会输出。' },
    { q: '<code>int sum = 0; for (int i = 1; i &lt;= 10; i++) sum += i;</code> 算完 sum 是几？',
      opts: ['55', '45', '50'],
      a: 0, why: '1 加到 10 是 55，最后一圈加的是 10 自己。' },
    { q: '<code>for (int i = 0; i &lt; 10; i += 3) cout &lt;&lt; i;</code> 输出什么？',
      opts: ['0369', '036', '0123'],
      a: 0, why: '0、3、6、9 都小于 10，下一个 12 就超了。' },
    { q: '要遍历 <code>a[0]</code> 到 <code>a[n-1]</code>，循环条件写哪个？',
      opts: ['<code>i &lt; n</code>', '<code>i &lt;= n</code>'],
      a: 0, why: '下标最大是 n-1，写成 &lt;= n 就多跑一趟，踩到界外。' },
    { q: '<code>for (int i = 0; i &lt;= 5; i++) cnt++;</code> 里 cnt 加了几次？',
      opts: ['5 次', '6 次', '7 次'],
      a: 1, why: 'i 取 0、1、2、3、4、5，一共 6 次。' },
    { q: '<code>for (;;)</code> 是什么效果？',
      opts: ['编译报错', '死循环，等于 while (true)', '只转一圈'],
      a: 1, why: '条件空着就当作永远为真，所以停不下来。' },
    { q: '求 1 到 100 所有偶数的和，增量写哪个最顺？',
      opts: ['<code>i++</code>', '<code>i += 2</code>', '<code>i--</code>'],
      a: 1, why: '每次跨 2，就不会碰到奇数，也不用额外判断。' },
    { q: '<code>for (int i = 0; i &lt; n; i++) for (int j = 0; j &lt; m; j++) cnt++;</code> 里 cnt 加了几次？',
      opts: ['<code>n + m</code> 次', '<code>n * m</code> 次', '<code>n - m</code> 次'],
      a: 1, why: '外层每转一圈，内层整套跑 m 次，一共 n 圈。' }
  ],

  fill: [
    { ask: '补全第三段（每轮让 i 加一）',
      code: 'for (int i = 0; i < 5; ____) cout << i;',
      answers: ['i++'],
      hint: '循环变量自己加一，两个加号' },

    { ask: '补全第二段（条件）',
      code: 'for (int i = 0; ____ < 5; i++) cout << i;',
      answers: ['i'],
      hint: '判断的还是那个循环变量本身，一个字母' },

    { ask: '屏幕输出什么',
      code: 'for (int i = 0; i < 5; i++) cout << i;\n// 输出 ____',
      answers: ['01234'],
      hint: '从 0 数到 4，一位挨一位连起来写' },

    { ask: '屏幕输出什么',
      code: 'for (int i = 1; i <= 5; i++) cout << i;\n// 输出 ____',
      answers: ['12345'],
      hint: '从 1 数到 5，一位挨一位连起来写' },

    { ask: '屏幕输出什么',
      code: 'for (int i = 5; i >= 1; i--) cout << i;\n// 输出 ____',
      answers: ['54321'],
      hint: '从 5 倒着数到 1，连起来写' },

    { ask: 'sum 最后是多少',
      code: 'int sum = 0;\nfor (int i = 1; i <= 10; i++) sum += i;\ncout << sum;   // 输出 ____',
      answers: ['55'],
      hint: '1 加到 10，心算一下总和' },

    { ask: '屏幕输出什么',
      code: 'for (int i = 0; i < 10; i += 2) cout << i;\n// 输出 ____',
      answers: ['02468'],
      hint: '从 0 出发每次跨两步，把踩到的数连起来写' },

    { ask: '补全，求 1 到 100 的偶数和',
      code: 'int sum = 0;\nfor (int i = 2; i <= 100; ____) sum += i;',
      answers: ['i += 2'],
      hint: '每次加 2，用复合赋值写出来' },

    { ask: '让循环在 i 等于 3 时立刻结束',
      code: 'for (int i = 0; i < 5; i++)\n{\n    if (i == 3) ____;\n    cout << i;\n}\n// 输出 012',
      answers: ['break'],
      hint: '五个字母，跳出循环的那个关键字' },

    { ask: 'cnt 加了几次',
      code: 'for (int i = 0; i <= 5; i++) cnt++;\n// cnt 加了 ____ 次',
      answers: ['6'],
      hint: '0 到 5 一共几个整数' }
  ]
};
