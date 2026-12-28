/* 第 9 课 · 整除与取模 —— 场景：拖拉机 */
window.LESSON_09 = {
  id: 'L09',
  no: '第 9 课',
  title: '整除与取模',
  desc: '小数扔掉 / 余数怎么取',
  scene: 'tractor',

  teach: [
  {
    tag: '第 9 课 · 小数直接被扔掉',
    lead: '两个整数相除，结果还是整数：小数部分直接扔掉，不四舍五入。',
    body: [
      '<code>7 / 2</code> 得 3，<code>10 / 4</code> 得 2，<code>1 / 3</code> 得 0。',
      '想让除法出小数，就让其中一边变成小数：<code>7 / 2.0</code> 得 3.5，<code>7.0 / 2</code> 也一样。'
    ],
    code: 'cout << 7 / 2;      // 3\ncout << 7 / 2.0;    // 3.5\ncout << (double)7 / 2;   // 3.5'
  },
  {
    tag: '第 9 课 · 一边变小数，结果就变小数',
    demo: `
      <svg viewBox="0 0 520 168">
        <g class="sl" style="animation-delay:.05s">
          <rect x="8" y="14" width="234" height="40" rx="8" fill="#1e2a35"/>
          <text x="22" y="40" font-family="Consolas,monospace" font-size="14" fill="#e6f1f7">cout &lt;&lt; 7 / 2;</text>
          <rect x="22" y="68" width="200" height="56" rx="8" fill="#fff" stroke="#d6e2ea" stroke-width="2.5"/>
          <text x="40" y="106" font-family="Consolas,monospace" font-size="22" fill="#d43a3a">3</text>
          <text x="76" y="106" font-size="11.5" fill="#8aa1b0">小数被扔掉了</text>
        </g>
        <text class="ap" style="animation-delay:.7s" x="260" y="100" font-size="13" font-weight="800" fill="#8aa1b0">VS</text>
        <g class="sl" style="animation-delay:.4s">
          <rect x="280" y="14" width="232" height="40" rx="8" fill="#1e2a35"/>
          <text x="294" y="40" font-family="Consolas,monospace" font-size="14" fill="#ffd166">cout &lt;&lt; 7 / 2.0;</text>
          <rect x="294" y="68" width="200" height="56" rx="8" fill="#fff" stroke="#a9d3a0" stroke-width="2.5"/>
          <text x="312" y="106" font-family="Consolas,monospace" font-size="22" fill="#2f6b2f">3.5</text>
          <text x="362" y="106" font-size="11.5" fill="#5c7d5c">有一边是小数</text>
        </g>
      </svg>`,
    note: '只要有一边是小数，整个除法就按小数算；两边都是整数，小数就没得留',
    body: ['别指望“先算完再转”：<code>double x = 7 / 2;</code> 里 7 / 2 先算成 3，转完是 3.0。要转就在除之前转。']
  },
  {
    tag: '第 9 课 · 取余数的 %',
    body: ['<code>a % b</code> 求的是 a 除以 b 剩下的余数：<code>7 % 2</code> 得 1，<code>9 % 3</code> 得 0，<code>5 % 10</code> 得 5。'],
    keys: [
      '<span>n % 2 == 0</span>　判偶数；等于 1 就是奇数',
      '<span>n % 3 == 0</span>　判整除，是不是 3 的倍数',
      '<span>n / 10 % 10</span>　拆数字：先除后余，取十位',
      '<span>% 只能用于整数</span>　除数不能是 0'
    ],
    tip: '想取哪一位：先“除掉”低位，再“取余”——顺序反了就永远是 0。'
  }
  ],

  tf: [
    { q: '两个整数相除，<code>7 / 2</code> 的结果是 3。',
      a: true, why: '小数部分被丢掉，也不四舍五入，所以不是 4。' },
    { q: '<code>1 / 3</code> 的结果是 <code>0.333</code>。',
      a: false, why: '两边都是整数，结果是 0。想出小数得写 1.0 / 3。' },
    { q: '<code>7 / 2.0</code> 得到 3.5，因为有一边是小数。',
      a: true, why: '只要一边是 double，整个除法就按小数除法算。' },
    { q: '<code>double x = 7 / 2;</code> 算完之后 x 是 3.5。',
      a: false, why: '7 / 2 先按整数算成 3，再转成 double 只能是 3.0。' },
    { q: '<code>(double)7 / 2</code> 是 3.5，<code>(double)(7 / 2)</code> 是 3.0。',
      a: true, why: '转换放在除法之前才管用，放外面就是把 3 转成 3.0。' },
    { q: '<code>9 % 3</code> 的结果是 3。',
      a: false, why: '9 能被 3 整除，余数是 0。' },
    { q: '<code>5 % 10</code> 的结果是 5。',
      a: true, why: '5 比 10 小，不够除，商 0 余 5。' },
    { q: '想取 386 的十位，写 <code>n % 10 / 10</code> 就行。',
      a: false, why: '顺序反了，n % 10 得 6，6 / 10 得 0。要先除后余：n / 10 % 10。' },
    { q: '除数为 0 会让程序崩，所以做除法前最好确认除数不是 0。',
      a: true, why: '整数除以 0 是运行错误，程序直接挂掉。' },
    { q: '<code>%</code> 两边可以写小数，比如 <code>7.5 % 2</code>。',
      a: false, why: '% 只能用于整数，写小数编译就不过。' }
  ],

  review: {
    title: '换个说法：除法问“分几组”，取模问“剩几个”',
    body: [
      '10 个人 3 人一组：能分成 3 组，还剩 1 个人。<code>10 / 3</code> 回答“几组”，<code>10 % 3</code> 回答“剩几个”。',
      '两个答案合起来才还原原来的数：<code>10 = 3 * 3 + 1</code>，就是“组数 × 每组人数 + 余数”。'
    ],
    demo: `
      <svg viewBox="0 0 520 160">
        <g class="sl" style="animation-delay:.05s">
          <rect x="120" y="18" width="280" height="126" rx="10" fill="#1e2a35"/>
          <text x="140" y="52" font-family="Consolas,monospace" font-size="14" fill="#8ee08e">cout &lt;&lt; n / 10 % 10;</text>
          <text x="140" y="80" font-family="Consolas,monospace" font-size="14" fill="#8ee08e">cout &lt;&lt; n % 10;</text>
          <text x="140" y="108" font-family="Consolas,monospace" font-size="14" fill="#8ee08e">cout &lt;&lt; n / 100 % 10;</text>
          <text x="140" y="132" font-size="11.5" fill="#7d97a8">先除掉低位，再取余 —— 8、6、3 一格不落</text>
        </g>
        <text class="ap" style="animation-delay:.8s" x="60" y="86" font-size="12" text-anchor="middle" fill="#7b93a3">n = 386</text>
      </svg>`,
    note: '拆数字就这一招：先除后余，位数想取哪一位就把除数写大一位'
  },

  mc: [
    { q: '<code>cout &lt;&lt; 7 / 2;</code> 输出什么？',
      opts: ['3', '3.5', '4'], a: 0,
      why: '两个整数相除，小数扔掉，也不四舍五入。' },
    { q: '想让 7 除以 2 得到 3.5，写哪一句？',
      opts: ['<code>cout &lt;&lt; (double)(7 / 2);</code>', '<code>cout &lt;&lt; 7 / 2.0;</code>'], a: 1,
      why: '括号里已经是整数除法了，外面再转只能得到 3.0。' },
    { q: '<code>cout &lt;&lt; 1 / 3;</code> 输出什么？',
      opts: ['0.333', '0'], a: 1,
      why: '两边都是整数，1 除以 3 不够除，商 0 余 1。' },
    { q: '<code>int a = 5, b = 2; cout &lt;&lt; a / b &lt;&lt; \' \' &lt;&lt; a % b;</code> 输出什么？',
      opts: ['2 1', '2.5 1'], a: 0,
      why: '5 除以 2 商 2 余 1，整除和取模各给一半答案。' },
    { q: '判断 n 是偶数，条件怎么写？',
      opts: ['<code>n % 2 == 0</code>', '<code>n % 2 = 0</code>', '<code>n / 2 == 0</code>'], a: 0,
      why: '余数是 0 就是偶数；一个等号是赋值，/ 是求商不是求余。' },
    { q: '想取 386 的个位 6，写哪一句？',
      opts: ['<code>n / 10</code>', '<code>n % 10</code>', '<code>n / 100</code>'], a: 1,
      why: '对 10 取余，留下的就是最后一位。' },
    { q: '想取 386 的十位 8，写哪一句？',
      opts: ['<code>n % 10 / 10</code>', '<code>n / 10 % 10</code>'], a: 1,
      why: '先除以 10 把个位去掉，再对 10 取余，剩下的就是十位。' },
    { q: '<code>cout &lt;&lt; 100 % 7;</code> 输出什么？',
      opts: ['2', '14'], a: 0,
      why: '100 = 7 × 14 + 2，余数是 2，14 是商。' },
    { q: '<code>double x = 7 / 2;</code> 之后 x 里存的是几？',
      opts: ['3.0', '3.5'], a: 0,
      why: '先算整数除法得 3，再转成 double 变成 3.0。' },
    { q: '<code>9 % 3</code> 的结果是？',
      opts: ['0', '3', '1'], a: 0,
      why: '9 正好被 3 除尽，余数是 0。' }
  ],

  fill: [
    { ask: '让 a / b 输出 3.5',
      code: 'int a = 7, b = 2;\ncout << a / ____ << \'\\n\';',
      answers: ['2.0'],
      hint: '把除数写成小数的样子，让它带个小数点' },

    { ask: '判断 n 是偶数',
      code: 'if (n % 2 ____ 0) cout << "偶数";',
      answers: ['=='],
      hint: '判断相等要写两个符号，一个等号是赋值' },

    { ask: '判断 n 是 3 的倍数',
      code: 'if (n % ____ == 0) cout << "是 3 的倍数";',
      answers: ['3'],
      hint: '看题目要求，是几的倍数就填几' },

    { ask: '取 n 的个位（n 是 386）',
      code: 'int n = 386;\ncout << n ____ 10;   // 输出个位 6',
      answers: ['%'],
      hint: '取余符号，键盘上和数字 5 共用一个键' },

    { ask: '取 n 的十位（n 是 386）',
      code: 'int n = 386;\ncout << n / 10 ____ 10;   // 输出十位 8',
      answers: ['%'],
      hint: '先除完，还要再取一次余数，用哪个符号' },

    { ask: '取 n 的百位（n 是 386）',
      code: 'int n = 386;\ncout << n / ____ % 10;',
      answers: ['100'],
      hint: '三位数取百位，先除以它把后两位除掉' },

    { ask: '求平均分，要有小数',
      code: 'double avg = ____sum / n;',
      answers: ['(double)'],
      hint: '强制转换：类型名放括号里，放在 sum 前面' },

    { ask: '把 n 的最低位去掉',
      code: 'n = n ____ 10;',
      answers: ['/'],
      hint: '斜杠，整除用的那个符号' },

    { ask: '让 47 除以它输出 4',
      code: 'cout << 47 / ____;   // 输出 4',
      answers: ['10'],
      hint: '整数除法，47 除以多少得 4' },

    { ask: '让 100 除以它输出余数 2',
      code: 'cout << 100 % ____;   // 输出 2',
      answers: ['7'],
      hint: '100 除以它，商 14 余 2' }
  ]
};
