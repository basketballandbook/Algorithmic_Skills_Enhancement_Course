/* 第 8 课 · 输出精度的两种写法 —— 场景：车床 */
window.LESSON_08 = {
  id: 'L08',
  no: '第 8 课',
  title: '输出精度的两种写法',
  desc: '保留几位小数 / 两种写法',
  scene: 'lathe',

  teach: [
  {
    tag: '第 8 课 · 默认只给 6 位',
    lead: '默认的 <code>cout</code> 只给 6 位有效数字，数字一大就自己变成科学计数法。',
    body: [
      '打 <code>3.14159265</code> 出来是 <code>3.14159</code>；打 <code>1234567.89</code> 出来是 <code>1.23457e+06</code>。',
      '想要“小数点后固定几位”，得请两个帮手：<code>fixed</code> 和 <code>setprecision</code>。'
    ],
    code: '#include <iomanip>          // 少了它，setprecision 不认识\ncout << fixed << setprecision(2) << x;   // 保留 2 位小数'
  },
  {
    tag: '第 8 课 · 看两个帮手的差别',
    demo: `
      <svg viewBox="0 0 520 168">
        <g class="sl" style="animation-delay:.05s">
          <rect x="8" y="14" width="234" height="40" rx="8" fill="#1e2a35"/>
          <text x="20" y="40" font-family="Consolas,monospace" font-size="12" fill="#e6f1f7">setprecision(2) &lt;&lt; x</text>
          <rect x="22" y="68" width="200" height="56" rx="8" fill="#fff" stroke="#d6e2ea" stroke-width="2.5"/>
          <text x="40" y="105" font-family="Consolas,monospace" font-size="20" fill="#d43a3a">3.1</text>
          <text x="100" y="105" font-size="11.5" fill="#8aa1b0">只有 2 位有效数字</text>
        </g>
        <text class="ap" style="animation-delay:.7s" x="260" y="100" font-size="13" font-weight="800" fill="#8aa1b0">VS</text>
        <g class="sl" style="animation-delay:.4s">
          <rect x="280" y="14" width="232" height="40" rx="8" fill="#1e2a35"/>
          <text x="292" y="40" font-family="Consolas,monospace" font-size="12" fill="#ffd166">fixed + setprecision(2)</text>
          <rect x="294" y="68" width="200" height="56" rx="8" fill="#fff" stroke="#a9d3a0" stroke-width="2.5"/>
          <text x="312" y="105" font-family="Consolas,monospace" font-size="20" fill="#2f6b2f">3.14</text>
          <text x="376" y="105" font-size="11.5" fill="#5c7d5c">2 位小数</text>
        </g>
      </svg>`,
    note: '同一个 3.14159265：没 fixed 数的是“有效数字”，有 fixed 数的才是“小数位”',
    body: ['<code>fixed</code> 定规则：按小数位显示，不许再变科学计数法。<code>setprecision(n)</code> 定位数：n 就是小数点后几位。']
  },
  {
    tag: '第 8 课 · 记这几句',
    body: ['这两个设置是<b>粘性</b>的：设一次，后面所有浮点输出都跟着走，所以放在程序开头最省事。'],
    keys: [
      '<span>fixed + setprecision(n)</span>　= 保留 n 位小数',
      '<span>setprecision 要 #include &lt;iomanip&gt;</span>　漏了报“未声明”',
      '<span>printf 用 %.nf</span>　n 是小数位数，输出 double 也是 %f',
      '<span>defaultfloat</span>　改回默认格式'
    ],
    tip: '要几位小数就写 setprecision(几)，前面别忘了 fixed 和 iomanip。'
  }
  ],

  tf: [
    { q: '默认情况下，<code>cout</code> 输出浮点数只给 6 位有效数字。',
      a: true, why: '所以 3.14159265 打出来是 3.14159，后面几位被截掉了。' },
    { q: '<code>cout &lt;&lt; fixed &lt;&lt; setprecision(2) &lt;&lt; 10.0;</code> 输出 <code>10</code>。',
      a: false, why: 'fixed 会补足小数位，输出是 10.00，这才是题目要的格式。' },
    { q: '设置过 <code>fixed</code> 和 <code>setprecision</code> 之后，后面所有浮点输出都按它来。',
      a: true, why: '这两个设置是粘性的，只管一次设置，不用每句都写。' },
    { q: '只写 <code>setprecision(2)</code> 不加 <code>fixed</code>，就是保留 2 位小数。',
      a: false, why: '没有 fixed 时它管的是“2 位有效数字”，3.14 会变成 3.1。' },
    { q: '<code>setprecision</code> 要写上 <code>#include &lt;iomanip&gt;</code> 才能用。',
      a: true, why: '它在 iomanip 里，只 include iostream 会报“未声明”。' },
    { q: 'printf 输出 double 必须用 <code>%lf</code>，写 <code>%f</code> 会出错。',
      a: false, why: '输出一律记 %f。写成 %d 才会输出一个莫名其妙的整数。' },
    { q: '<code>printf("%.0f\\n", 3.6);</code> 输出 <code>3</code>。',
      a: false, why: '输出时会四舍五入到最近，3.6 变成 4。' },
    { q: '<code>cout &lt;&lt; 1234567.89;</code> 默认输出 <code>1234567.890000</code>。',
      a: false, why: '数字一大默认格式就切换成科学计数法，输出 1.23457e+06。' },
    { q: '<code>cout &lt;&lt; defaultfloat;</code> 可以取消 fixed，回到默认格式。',
      a: true, why: 'defaultfloat 就是“恢复默认”的开关。' },
    { q: '在 printf 的格式串里，<code>%%</code> 会输出一个百分号。',
      a: true, why: '% 是格式开关，想打出一个真的 %，就连写两个。' }
  ],

  review: {
    title: '换个说法：fixed 是画框，setprecision 是框里的格数',
    body: [
      '把 fixed 想成给数字画一个“小数位框”：框一旦画好，以后每个浮点数都往里放。',
      'setprecision(n) 就是你伸手把框里的小数格子数调成 n 格。printf 的 %.nf 是同一件事的短写法，n 还是格数。'
    ],
    demo: `
      <svg viewBox="0 0 520 160">
        <g class="sl" style="animation-delay:.05s">
          <rect x="12" y="24" width="236" height="106" rx="10" fill="#1e2a35"/>
          <text x="30" y="56" font-family="Consolas,monospace" font-size="12.5" fill="#8ec9f0">cout &lt;&lt; fixed</text>
          <text x="30" y="78" font-family="Consolas,monospace" font-size="12.5" fill="#8ec9f0">&lt;&lt; setprecision(2) &lt;&lt; x;</text>
          <text x="30" y="112" font-family="Consolas,monospace" font-size="18" fill="#8ee08e">3.14</text>
        </g>
        <g class="sl" style="animation-delay:.5s">
          <rect x="272" y="24" width="236" height="106" rx="10" fill="#1e2a35"/>
          <text x="290" y="56" font-family="Consolas,monospace" font-size="12.5" fill="#ffd166">printf("%.2f\\n", x);</text>
          <text x="290" y="78" font-size="11.5" fill="#7d97a8">同一件事，短一行</text>
          <text x="290" y="112" font-family="Consolas,monospace" font-size="18" fill="#8ee08e">3.14</text>
        </g>
      </svg>`,
    note: '两条路走到同一个结果，一道题里挑一条走到底就行，别混着用'
  },

  mc: [
    { q: '想让 x 输出 2 位小数，写哪一句？',
      opts: ['<code>cout &lt;&lt; fixed &lt;&lt; setprecision(2) &lt;&lt; x;</code>', '<code>cout &lt;&lt; setprecision(2) &lt;&lt; x;</code>'],
      a: 0, why: '少了 fixed，setprecision(2) 数的是有效数字，不是小数位。' },
    { q: '<code>setprecision</code> 在哪个头文件里？',
      opts: ['<code>&lt;iostream&gt;</code>', '<code>&lt;iomanip&gt;</code>', '<code>&lt;cstdio&gt;</code>'],
      a: 1, why: 'iomanip 是“输入输出格式”的头文件，setprecision、setw 都在里面。' },
    { q: '<code>cout &lt;&lt; fixed &lt;&lt; setprecision(2) &lt;&lt; 1.234;</code> 输出什么？',
      opts: ['1.23', '1.234', '1.2'], a: 0,
      why: 'fixed 加 setprecision(2) 就是四舍五入到 2 位小数，1.234 → 1.23。' },
    { q: '用 printf 保留 3 位小数，格式串怎么写？',
      opts: ['<code>"%.3f\\n"</code>', '<code>"%3f\\n"</code>'], a: 0,
      why: '小数点后面的数字才是精度，%3f 的意思是“占 3 格”。' },
    { q: '先设了 <code>fixed</code> 和 <code>setprecision(2)</code>，再写 <code>cout &lt;&lt; 5.678;</code>，输出什么？',
      opts: ['5.68', '5.678', '5.678000'], a: 0,
      why: '设置是粘性的，下一句照样按 2 位小数走。' },
    { q: 'printf 输出一个 double 变量，该用哪个？',
      opts: ['%d', '%f', '%s'], a: 1,
      why: '用 %d 会按整数去读小数，打印出一个莫名其妙的数。' },
    { q: '想让 <code>10.0</code> 显示成 <code>10.00</code>，写哪一句？',
      opts: ['<code>printf("%d", 10.0);</code>', '<code>cout &lt;&lt; fixed &lt;&lt; setprecision(2) &lt;&lt; 10.0;</code>', '<code>cout &lt;&lt; setprecision(2) &lt;&lt; 10.0;</code>'],
      a: 1, why: 'fixed 才会把小数位补齐到 2 位；用 %d 更是完全错的类型。' },
    { q: '<code>cout &lt;&lt; defaultfloat;</code> 是干什么的？',
      opts: ['恢复默认格式，取消 fixed', '清屏', '结束程序'], a: 0,
      why: 'defaultfloat 就是“回到默认”，之后又按 6 位有效数字输出。' },
    { q: '<code>printf("%8.2f\\n", 3.5);</code> 输出什么？（用 . 表示空格）',
      opts: ['....3.50', '3.50....', '3.5'], a: 0,
      why: '8 是总宽度，3.50 占 4 格，右边靠齐，左边补 4 个空格。' },
    { q: '<code>cout &lt;&lt; 3.14159265;</code> 默认输出什么？',
      opts: ['3.142', '3.14159', '3.14159265'], a: 1,
      why: '默认 6 位有效数字，整数部分那位也算一位，所以是 3.14159。' }
  ],

  fill: [
    { ask: '让 setprecision 能被认识，补上头文件',
      code: '#include <____>\ncout << fixed << setprecision(2) << x;',
      answers: ['iomanip'],
      hint: 'include 尖括号里那个管格式的头文件名' },

    { ask: '让 setprecision(2) 管的是小数位',
      code: 'cout << ____ << setprecision(2) << x;',
      answers: ['fixed'],
      hint: '五个字母，表示“固定小数位”的那个词' },

    { ask: '用 printf 保留两位小数',
      code: 'printf("____\\n", x);',
      answers: ['%.2f'],
      hint: '百分号、点、数字、f 依次排好，数字填 2' },

    { ask: '用 printf 占 8 格、保留 2 位小数',
      code: 'printf("____\\n", x);',
      answers: ['%8.2f'],
      hint: '8 是总宽度，2 是小数位，写成“%宽.精f”' },

    { ask: '用 printf 不要小数部分',
      code: 'printf("____\\n", x);',
      answers: ['%.0f'],
      hint: '精度写 0，输出时会四舍五入成整数' },

    { ask: '取消 fixed，把格式改回默认',
      code: 'cout << ____;',
      answers: ['defaultfloat'],
      hint: 'default 开头的那个开关词，意思是“恢复默认”' },

    { ask: '读入一个 double，输出保留三位小数',
      code: '#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main()\n{\n    double x;\n    cin >> x;\n    cout << fixed << ____ << x << endl;\n    return 0;\n}',
      answers: ['setprecision(3)'],
      hint: '设置精度的那个函数，括号里留着小数位数' },

    { ask: '让 1.0 / 3 输出 0.333',
      code: 'cout << fixed << setprecision(____) << 1.0 / 3;',
      answers: ['3'],
      hint: '看这个例子要留三位小数' },

    { ask: '用 printf 输出 50.00%',
      code: 'printf("____\\n", 50.0);',
      answers: ['%.2f%%'],
      hint: '两位小数，最后还要打出一个真的百分号，就写两遍' },

    { ask: '让 x 输出成 3.14',
      code: 'double x = 3.14159265;\ncout << fixed << setprecision(____) << x;',
      answers: ['2'],
      hint: '看目标结果 3.14，小数点后面有几位' }
  ]
};
