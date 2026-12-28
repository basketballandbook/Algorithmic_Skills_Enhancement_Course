/* ============================================================
   js/problems.js  ——  题目闯关（拆解式讲解）

   一道题的流程：
     ① 看题目       题面 + 输入输出格式 + 样例
     ② 拆子问题   每个子问题一屏：这个子问题在讲什么 → 这个子问题的代码 → 跑一下
     ③ 拼起来       完整程序，每行标出「属于第几个子问题」
     ④ 跑样例       真运行，和样例输出比对
     ⑤ 完成         回顾：这道题是用哪几个子问题拼出来的

   数据从哪来：
     · 题里有 steps 就用 steps（手写的精讲，一题一套）
     · 没有 steps 的老题，用 parts + lines 自动拼成子问题
       （老数据里的判断题、选择题不再出现）
   ============================================================ */

/* 所有 window.PROBLEM_XXX 自动收集，按题号排序 */
const PROBLEMS = Object.keys(window)
  .filter(k => /^PROBLEM_/.test(k))
  .map(k => window[k])
  .filter(p => p && p.no && p.title && p.statement && (p.steps || p.parts))
  .sort((a, b) => String(a.no).localeCompare(String(b.no)));

/* 手写的「代码填空」练习放在 js/data/quiz_bank*.js 里（window.QUIZ_BANK）：
   按题意写的理解 / 逻辑错法，题库优先。
   只有 J001–J016（入门那几道）允许自动出的「语法」题；其余题目要手写逻辑题，
   没写的题暂时不显示练习按钮（不拿语法题凑数）。 */
const QUIZ_AUTO_OK = /^J0(0[1-9]|1[0-6])$/;
if (window.QUIZ_BANK) {
  PROBLEMS.forEach(P => {
    const hand = window.QUIZ_BANK[P.no];
    if (hand && hand.length) P.quiz = hand;
  });
}
function quizOf(P) {
  if (Array.isArray(P.quiz) && P.quiz.length) return P.quiz;
  return QUIZ_AUTO_OK.test(P.no) ? autoQuiz(P) : [];
}

/* 首页上的分类（数组顺序就是显示顺序） */
const PROBLEM_GROUPS = [
  {
    key: 'demo',
    title: '★ 精讲样板 · J010',
    desc: '所有题目都按这个讲法改写；J010 是手写样板，可以对照着看',
    test: p => p.featured
  },
  {
    key: 'seq1',
    title: '入门题 · 拿真题练手',
    desc: '看题目 → 拆子问题 → 每个子问题一段代码，跑一下看结果 → 拼成完整程序 → 跑样例',
    test: p => !p.group || p.group === 'seq1'
  },
  {
    key: 'seq2',
    title: '顺序执行 2 · 月赛 / GESP / JOI 入门',
    desc: '同样的拆法，题目换成 2023–2026 的语言月赛、GESP 一级、JOI 预选和小学组比赛',
    test: p => p.group === 'seq2'
  },
  {
    key: 'branch1',
    title: '分支结构 1 · 判断与选择',
    desc: '程序开始拐弯：正负、奇偶、闰年、分段函数……每个子问题都讲清楚「条件成立时走哪条路」',
    test: p => p.group === 'branch1'
  },
  {
    key: 'loop1',
    title: '循环 1 · 重复的事让程序做',
    desc: '求和、求平均、数个数、找质数……把重复的动作拆成几个子问题，每个都能单独跑一跑',
    test: p => p.group === 'loop1'
  },
  {
    key: 'loop2',
    title: '循环 2 · 多层循环与枚举',
    desc: '双重循环、画图形、枚举答案……一层一层往里拆，每个子问题只看一层',
    test: p => p.group === 'loop2'
  }
];

/* 每个子问题一个颜色，拼代码时按颜色对上号 */
const STEP_COLORS = ['#2f86c9', '#3f9d4e', '#d99400', '#d8557f', '#7a5bd0', '#1f8fb5', '#8a5a00', '#3f7d8c'];

const PS = {
  i: 0,
  phase: 'stmt',
  step: 0,          // 现在是第几个子问题（新格式）
  input: '',
  outs: {},         // 每个子问题跑过的结果：{ [step]: {text, error} }
  pass: false,      // 最后跑样例有没有对上
  demoInput: '',    // 「看题目」下面那块小样机的输入框
  demoOut: null,    // 那块小样机跑出来的结果：{text, error} 或 null
  peek: false,      // 子问题屏的「📖 题目」是不是展开着
  sort: null,       // 拼起来屏的「排一排」小游戏：{ no, pick:[第几个子问题], checked, ok }
  quiz: null,       // 拼起来屏的「代码填空」练习：{ no, on, i, pick, score, fin }
  /* 老九步流程用的状态 */
  q: 0,
  answered: false,
  okCount: 0,
  totalQ: 0,
  pool: [],
  order: [],
  orderChecked: false,
  orderRight: false,
  built: [],
  out: null,
  outErr: null,
  page: 0
};

function curProblem() { return PROBLEMS[PS.i]; }

/* ------------------------------------------------------------ 把题目变成子问题 */
function normStep(s, i) {
  const code = (s.code || []).map(x => (typeof x === 'string' ? { c: x, note: '' } : { c: x.c == null ? '' : x.c, note: x.note || '' }));
  const list = (s.list || []).map(x => (typeof x === 'string' ? { icon: '🔹', text: x } : { icon: x.icon || '🔹', text: x.text || '' }));
  return {
    title: s.title || ('第 ' + (i + 1) + ' 个子问题'),
    lead: s.lead || '',
    trace: s.trace || '',
    body: Array.isArray(s.body) ? s.body : (s.body ? [s.body] : []),
    list,
    icon: s.icon || (list[0] && list[0].icon) || '📌',
    code,
    after: s.after || '',
    think: Array.isArray(s.think)
      ? s.think.filter(x => x && x.q)
      : (s.think && s.think.q ? [s.think] : []),
    gotcha: s.gotcha || ''
  };
}

function stepList(P) {
  if (Array.isArray(P.steps) && P.steps.length) return P.steps.map(normStep);
  return deriveSteps(P);
}

/* 老题：把 parts + lines 自动折成子问题。
   原来那行「故意写错的代码」不再让学生判断对错，而是直接把正确写法放进代码里，
   错法移到这个子问题的「坑」里讲。

   不能简单按 part 分组：有的 part 是「循环里的某一行」，它和循环骨架交错在一起，
   按 part 重排会把 if 挪到循环外面，程序就错了。所以按**代码顺序**切块：
   只有在「不在任何代码块里」（深度 0）换 part 时才另起子问题。 */
function deriveSteps(P) {
  const parts = (P.parts && P.parts.list) || [];
  const lines = P.lines || [];
  const out = [];

  /* 1. 按代码顺序切块（块一定在深度 0 结束，保证每个子问题的程序都能跑） */
  const chunks = [];
  let cur = null;
  let depth = 0;
  lines.forEach(l => {
    if (!cur || (l.part !== cur.pid && depth === 0)) {
      cur = { pid: l.part, lines: [] };
      chunks.push(cur);
    }
    cur.lines.push(l);
    depth += braceDelta(l.code);
  });

  /* 2. 每块 = 子问题 */
  let seenOut = false;
  chunks.forEach((ch, i) => {
    const pids = [];
    ch.lines.forEach(l => { if (pids.indexOf(l.part) < 0) pids.push(l.part); });
    const texts = pids.map(id => ((parts[id] || {}).text || '')).filter(Boolean);
    let title = texts[0] || ('第 ' + (i + 1) + ' 个子问题');
    if (title.length > 30) title = title.slice(0, 30) + '…';

    const code = ch.lines.map(l => ({
      c: l.ok === false ? (l.fix || l.code) : l.code,
      note: l.note || ''
    }));

    if (ch.lines.some(l => /cout\s*<<|printf\s*\(/.test(String(l.code)))) seenOut = true;

    const list = [];
    if (texts.length === 1) {
      list.push({ icon: '🎯', text: '这个子问题只做一件事：<b>' + texts[0] + '</b>。' });
    } else if (texts.length > 1) {
      list.push({ icon: '🧩', text: '这个子问题把几件事写在一起：<b>' + texts.join('</b>、<b>') + '</b>。' });
    }

    ch.lines.forEach(l => {
      const src = String(l.code).trim();
      if (l.ok === false) {
        list.push({
          icon: '🕳️',
          text: '<code>' + esc(src) + '</code>　这里是坑：' + l.why +
            ' 正确写法是 <code>' + esc(String(l.fix || l.code).trim()) + '</code>。'
        });
      } else {
        list.push({ icon: lineIcon(src), text: '<code>' + esc(src) + '</code>　' + l.why });
      }
    });

    out.push({
      title,
      lead: texts.length === 1 ? ('这个子问题只做一件事：' + texts[0] + '。') : '',
      body: [],
      list,
      icon: stepIcon(ch.lines),
      code,
      after: seenOut ? '' : '到这个子问题为止，程序还不会输出，屏幕空着是正常的。',
      think: null,
      gotcha: ''
    });
  });

  if (!out.length) {
    out.push({
      title: '把程序写出来',
      lead: '这道题还没有拆解内容。',
      body: ['先看题目和样例，想一想该分几步。'],
      code: [],
      after: '',
      think: null,
      gotcha: ''
    });
  }
  return out;
}

/* 数一数这段代码多了几层没关的 { */
function braceDelta(s) {
  const t = String(s)
    .replace(/"(\\.|[^"\\])*"/g, '""')
    .replace(/'(\\.|[^'\\])*'/g, "''");
  let d = 0;
  for (let i = 0; i < t.length; i++) {
    if (t[i] === '{') d++;
    else if (t[i] === '}') d--;
  }
  return d;
}

/* 按这一行代码在干什么，挑一个小图标（老题自动拆解时用） */
function lineIcon(c) {
  const s = String(c);
  if (/\bcin\s*>>/.test(s)) return '📥';
  if (/cout\s*<<|printf\s*\(/.test(s)) return '🖨️';
  if (/\bfor\b|\bwhile\b/.test(s)) return '🔁';
  if (/\bif\b|\belse\b/.test(s)) return '🚪';
  if (/^\s*\}/.test(s)) return '🧱';
  if (/\breturn\b/.test(s)) return '📤';
  if (/\b(int|long|short|unsigned|double|float|char|bool)\b/.test(s)) return '📦';
  return '🔹';
}

/* 「看题目」里 1、2、3 后面配的小图标：挑这个子问题最像的那个表情 */
function stepIcon(lines) {
  let best = '';
  lines.forEach(l => {
    const c = String(l.ok === false ? (l.fix || l.code) : l.code);
    const ic = lineIcon(c);
    if (!best && ic !== '📦' && ic !== '🔹' && ic !== '🧱' && ic !== '📤') best = ic;
  });
  return best || (lines.length ? lineIcon(String(lines[0].code)) : '📌');
}

/* 想一想每条问题前面的小表情：先按问题内容挑，挑不出来就轮着来 */
function thinkIcon(q, i) {
  const s = String(q);
  if (/为什么|为何|怎么回/.test(s)) return '🤔';
  if (/如果|假如|要是|不成立/.test(s)) return '🔀';
  if (/区别|不同|一样/.test(s)) return '⚖️';
  if (/多少|几圈|几位|几个/.test(s)) return '🔢';
  if (/能不能|可以|会不会|行不行/.test(s)) return '🧐';
  if (/错|坑|漏|不对/.test(s)) return '🕳️';
  if (/怎么写|怎样|如何/.test(s)) return '🛠️';
  return ['💡', '🔍', '🎯'][i % 3];
}

/* 把带标签的问题文本量成大概的像素宽，用来对齐「看答案」 */
function textWidth(html) {
  const s = String(html).replace(/<[^>]*>/g, '').replace(/&[a-z]+;/g, 'x');
  let w = 0;
  for (let i = 0; i < s.length; i++) w += /[\u4e00-\u9fa5]/.test(s[i]) ? 15 : 8;
  return w;
}

/* 一行数据代码 → 屏幕上的几行。
   数据里可能有「int a[5] = {}; for (...) cin >> a[i];」这种一行塞两条语句的写法，
   这里交给 CPP.prettyCode 断成好几行（只插换行和缩进，不改任何字符），
   数据里那句 note 挂在第一行上。 */
function pushCodeRow(rows, c, note, step, extra) {
  const parts = CPP.prettyCode(c);
  parts.forEach((t, k) => {
    const row = { c: t, note: k === 0 ? (note || '') : '', step: step };
    if (extra) Object.keys(extra).forEach(key => { row[key] = extra[key]; });
    rows.push(row);
  });
}

/* 骨架 + 第 1~upto 个子问题的代码 = 一个能跑的程序
   opts.close：这个子问题正好停在半个 if / for 里，先补一个 } 让它能跑 */
function assemble(P, upto, opts) {
  const list = stepList(P);
  const n = Math.max(0, Math.min(upto == null ? list.length : upto, list.length));
  const rows = [];
  (P.skeleton.before || []).forEach(x => pushCodeRow(rows, x.c, x.note, -1));

  let depth = 0;
  for (let i = 0; i < n; i++) {
    list[i].code.forEach(x => {
      pushCodeRow(rows, x.c, x.note, i);
      depth += braceDelta(x.c);
    });
  }
  if (opts && opts.close) {
    while (depth > 0) {
      rows.push({ c: '    }', note: '先补一个 } 收尾，这个子问题才能跑（最后一个子问题会真正写完）', step: -1, temp: true });
      depth--;
    }
  }

  (P.skeleton.after || []).forEach(x => pushCodeRow(rows, x.c, x.note, -1));
  return { rows, code: rows.map(r => r.c).join('\n'), list };
}

function stepColor(i) { return STEP_COLORS[i % STEP_COLORS.length]; }

/* 代码行右边那句解释；空行也补一句，做到「每行都有注释」 */
function rowNote(r) {
  if (!r.c || !String(r.c).trim()) return r.note || '空一行，分段用（不影响运行）';
  return r.note || '';
}

/* 右边那句解释 → 干净的纯文字（去掉可能夹带的标签/多余空白） */
function plainNote(s) {
  return String(s || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/* 代码那一列排多宽：按最长的一行对齐，这样右边的 // 注释能排成一竖列（太长的行长就被截在 34 格） */
function codeWidth(rows) {
  return Math.min(34, rows.reduce((m, r) => Math.max(m, String(r.c || '').length), 0));
}

/* 拼起来屏的「排一排」：同一道题每次进来都洗成同一种乱序（种子取自题号），不会一刷新就变 */
function seedOf(s) {
  let h = 2166136261;
  const str = String(s);
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = (h * 16777619) >>> 0;
  }
  return h >>> 0;
}
function seededShuffle(arr, seed) {
  const a = arr.slice();
  let s = seed >>> 0;
  for (let i = a.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

/* ============================================================
   代码填空题库：题目要是没手写 quiz，就按下面的规则从程序里自动出题。
   每条规则只改「一处」，改完的效果都是真的（这套规则都拿 Dev-C++ 的 g++ 试过）：
     · 少分号 / 箭头写反 / 头文件拼错 / main 多分号 / return 不带值 → 编译不过
     · 少 endl / 少空格 / 数字差 1 / 循环边界差 1 / = 写成 == / 字符串大小写变了 → 跑出来不对
     · 单引号包一串字 → 能编译，但屏幕上出现一个奇怪的整数
   选中的题目手写 quiz 优先（J137 是手写样板）。
   ============================================================ */
function quizTypo(name) {
  return name.length > 4 ? name.slice(0, 3) + name.slice(4) : name + 'x';
}

function autoQuiz(P) {
  if (P._autoQuiz) return P._autoQuiz;

  const list = stepList(P);
  const prog = assemble(P, list.length);
  const rows = [];
  prog.rows.forEach((r, i) => {
    const code = String(r.c || '');
    const t = code.trim();
    if (!t) return;
    rows.push({ i: i, code: code, t: t, note: rowNote(r) });
  });

  const strIn = t => (t.match(/"([^"]{2,})"/) || [])[1] || '';

  /* 找这一行里第一个「长度 ≥2、真的带字的」双引号字符串（按引号成对扫，别把两串之间的代码当成一串） */
  function strLit(t) {
    const re = /"([^"]*)"/g;
    let m;
    while ((m = re.exec(t))) {
      if (m[1].length >= 2 && /[A-Za-z\u4e00-\u9fa5]/.test(m[1])) {
        return { s: m[1], at: m.index, len: m[0].length };
      }
    }
    return null;
  }
  function strLitAny(t) {
    const re = /"([^"]*)"/g;
    let m;
    while ((m = re.exec(t))) {
      if (m[1].length >= 2) return { s: m[1], at: m.index, len: m[0].length };
    }
    return null;
  }
  function splice(t, at, len, into) {
    return t.slice(0, at) + into + t.slice(at + len);
  }

  /* 把字符串换成等长空白，方便在字符串外面找运算符 */
  const mask = s => s.replace(/"[^"]*"/g, m => '"' + ' '.repeat(Math.max(0, m.length - 2)) + '"');

  const RULES = [
    /* 1 头文件拼错 */
    x => {
      const m = x.t.match(/^#include\s*<([A-Za-z_]+)>$/);
      if (!m) return null;
      return {
        wrong: x.t.replace(m[1], quizTypo(m[1])),
        ask: '这一行要把「' + m[1] + '」这个工具箱打开，哪个写法能过编译？',
        yes: '头文件名字一个字母都不能错。',
        no: '文件名写错一个字母，编译器就找不到这个头文件，里面准备好的东西全都用不了。'
      };
    },
    /* 2 using 少分号 */
    x => (/^using\s+namespace\s+std\s*;$/.test(x.t) ? {
      wrong: x.t.replace(/;\s*$/, ''),
      ask: '这一行让后面的 cout 不用写 std::，哪个写法对？',
      yes: '整句也是一条语句，末尾必须有分号。',
      no: '少了分号，编译器会把下一行当成这句的一部分，一路报错。'
    } : null),
    /* 3 int main() 多了分号 */
    x => (/^int\s+main\s*\(\s*\)$/.test(x.t) ? {
      wrong: x.t + ';',
      ask: '这一行是程序入口，哪个写法对？',
      yes: 'main() 后面直接跟大括号，才是函数体。',
      no: '多了一个分号就变成「只是声明」，后面的大括号没人管，编译直接报错。'
    } : null),
    /* 4 cin 箭头写反 */
    x => (/\bcin\s*>>/.test(x.t) ? {
      wrong: x.t.replace('>>', '<<'),
      ask: '这一行要从键盘把数收进来，箭头往哪边？',
      yes: 'cin 是「收进来」，箭头指向变量，数就流进盒子。',
      no: 'cin 只配 >>，<< 是 cout 用的；写反了编译不过，一个数也读不进来。'
    } : null),
    /* 5 平方写成只乘一次 */
    x => {
      const m = x.t.match(/\(\s*([A-Za-z_][\w\s]*?)\s*\)\s*\*\s*\(\s*\1\s*\)/);
      if (!m) return null;
      return {
        wrong: x.t.replace(m[0], '(' + m[1] + ')'),
        ask: '这一行要算一个数的平方（' + (x.note || '自己乘自己') + '），哪个写法对？',
        yes: '平方就是自己乘自己，要乘两次。',
        no: '只乘了一次，等于把平方写成了原来那个数；n 一大，答案差得很远。'
      };
    },
    /* 6 累加写成直接赋值 */
    x => {
      const m = x.t.match(/^([A-Za-z_]\w*)\s*\+=\s*(.+);$/);
      if (!m) return null;
      return {
        wrong: m[1] + ' = ' + m[2] + ';',
        ask: '这一行要把新的一项加进「' + (x.note || m[1]) + '」里，哪个写法对？',
        yes: '+= 是在原来的基础上再加，累加必须用它。',
        no: '写成 = 就每次都把旧的和冲掉，最后只剩最后一项，前面都白加了。'
      };
    },
    /* 7 数组下标差 1 */
    x => {
      const m = x.t.match(/\[([A-Za-z_]\w*)\]/);
      if (!m) return null;
      return {
        wrong: x.t.replace(m[0], '[' + m[1] + ' - 1]'),
        ask: '这一行要用数组里「当前位置」的那个数，哪个写法对？',
        yes: '下标就是当前位置，不要自己挪。',
        no: '下标差 1 就取到了隔壁的格子；第一个位置还会越界，读到乱七八糟的数。'
      };
    },
    /* 8 加减乘除写错一个 */
    x => {
      const mk = mask(x.t);
      const m = mk.match(/([\w\)\]])\s+([+\-*\/%])\s+([\w\(])/);
      if (!m) return null;
      const pos = m.index + m[0].indexOf(m[2], m[1].length);
      const flip = m[2] === '+' ? '-' : m[2] === '-' ? '+' : m[2] === '*' ? '/' : m[2] === '/' ? '*' : '/';
      return {
        wrong: x.t.slice(0, pos) + flip + x.t.slice(pos + 1),
        ask: '这一行要算「' + (x.note || '这个式子') + '」，哪个写法对？',
        yes: '运算符照题目的意思写：加就是加、乘就是乘。',
        no: '运算符换了一个，算出来的数就不是题目要的了。'
      };
    },
    /* 9 比较的方向写反 */
    x => {
      const m = x.t.match(/\b(if|while)\s*\(([^()]*)\)/);
      if (!m) return null;
      const cond = m[2];
      const cm = cond.match(/<=|>=|==|!=|<|>/);
      if (!cm) return null;
      const op = cm[0];
      const flip = { '<': '>', '>': '<', '<=': '>=', '>=': '<=', '==': '!=', '!=': '==' }[op];
      const pos = m.index + m[0].indexOf('(') + 1 + cond.indexOf(op);
      return {
        wrong: x.t.slice(0, pos) + flip + x.t.slice(pos + op.length),
        ask: '这一行的条件要判断「' + (x.note || '成立不成立') + '」，哪个写法对？',
        yes: '条件的比较方向照题目写，别弄反。',
        no: '方向换了，该进去的不进去、不该进去的进去了，答案就变了。'
      };
    },
    /* 10 「并且」和「或者」写混 */
    x => {
      const m = x.t.match(/&&|\|\|/);
      if (!m) return null;
      const flip = m[0] === '&&' ? '||' : '&&';
      return {
        wrong: x.t.slice(0, m.index) + flip + x.t.slice(m.index + 2),
        ask: '这一行要判断的条件是「' + (x.note || '两个条件一起看') + '」，哪个写法对？',
        yes: '「并且」用 &&，「或者」用 ||，别混。',
        no: '&& 和 || 换一个，条件就松了或者紧了，会多算、少算。'
      };
    },
    /* 11 输出里的字大小写变了 */
    x => {
      const lit = strLit(x.t);
      if (!lit) return null;
      const k = [...lit.s].findIndex(ch => /[A-Za-z]/.test(ch));
      if (k < 0) return null;
      const ch = lit.s[k];
      const swapped = /[a-z]/.test(ch) ? ch.toUpperCase() : ch.toLowerCase();
      const ns = lit.s.slice(0, k) + swapped + lit.s.slice(k + 1);
      return {
        wrong: splice(x.t, lit.at, lit.len, '"' + ns + '"'),
        ask: '这一行要把「' + lit.s + '」原样送到屏幕上，哪个写法对？',
        yes: '题目要求原样输出，一个字母、一处大小写都不能差。',
        no: '大小写变了，屏幕上出现的字就和题目要求的不一样了。'
      };
    },
    /* 12 双引号写成单引号 */
    x => {
      const lit = strLitAny(x.t);
      if (!lit) return null;
      return {
        wrong: splice(x.t, lit.at, lit.len, "'" + lit.s + "'"),
        ask: '这一行要把「' + lit.s + '」送到屏幕上，用哪种引号？',
        yes: '一串字要用双引号包起来。',
        no: '单引号只能包一个字符。包一串编译器虽然不报错，但屏幕上会出现一个奇怪的整数，不是你要的字。'
      };
    },
    /* 13 少了 endl（只有后面还要继续输出时才算错） */
    x => {
      if (!/\bcout\b/.test(x.t) || !/<<\s*endl\s*;\s*$/.test(x.t)) return null;
      if (!rows.slice(x.i + 1).some(r => /\bcout\b/.test(r.c))) return null;
      return {
        wrong: x.t.replace(/\s*<<\s*endl\s*;\s*$/, ';'),
        ask: '这一行说完还要换行，哪个写法对？',
        yes: 'endl 送一个换行，这一行才算收尾。',
        no: '少了 endl，后面的输出会接在同一行上，格式就不对了。'
      };
    },
    /* 14 cout 箭头写反 */
    x => (/\bcout\s*<</.test(x.t) ? {
      wrong: x.t.replace('<<', '>>'),
      ask: '这一行要把东西送到屏幕上，箭头往哪边？',
      yes: 'cout 是「送出去」，箭头就写在 cout 这一侧。',
      no: '换成 >> 就变成「收进来」的方向了，编译器找不到这种写法，直接报错。'
    } : null),
    /* 15 for 的边界差一个 */
    x => {
      const m = x.t.match(/for\s*\([^;]*;[^;]*?(<=|<|>=|>)[^;]*;/);
      if (!m) return null;
      const op = m[1];
      const flip = op === '<' ? '<=' : op === '<=' ? '<' : op === '>' ? '>=' : '>';
      const at = m.index + m[0].lastIndexOf(op);
      return {
        wrong: x.t.slice(0, at) + flip + x.t.slice(at + op.length),
        ask: '这一行的循环要跑几圈（' + (x.note || '看条件') + '），哪个写法对？',
        yes: '边界照题意写，圈数才不多不少。',
        no: '边界差一个，循环就多跑一圈或者少跑一圈，答案跟着差一个。'
      };
    },
    /* 16 数字差 1 */
    x => {
      if (!/[+\-*\/]/.test(x.t.replace(/"[^"]*"/g, ''))) return null;
      const bare = x.t.replace(/"[^"]*"/g, '""');
      const re = /(\D|\^)(\d+)/g;
      let m, hit = null;
      while ((m = re.exec(bare))) {
        const v = +m[2];
        const pos = m.index + m[1].length;
        const before = bare.slice(0, pos).slice(-1);
        if (v < 2 || before === '[' || /[A-Za-z_0-9.]/.test(before)) continue;
        hit = { pos: pos, len: m[2].length, v: v };
        break;
      }
      if (!hit) return null;
      return {
        wrong: x.t.slice(0, hit.pos) + (hit.v + 1) + x.t.slice(hit.pos + hit.len),
        ask: '这一行要用到题目里的那个数，哪个写法对？',
        yes: '题里的数就是这么多，照抄，别自己改。',
        no: '数字差 1，算出来就不是题目要的答案了。'
      };
    },
    /* 17 赋值写成比较 */
    x => {
      if (/^(int|long|short|double|float|char|bool|string|unsigned)\b/.test(x.t)) return null;
      if (!/^[A-Za-z_]\w*(\s*\[[^\]]*\])?\s*=[^=]/.test(x.t)) return null;
      return {
        wrong: x.t.replace('=', '=='),
        ask: '这一行要把右边算出来的值放进左边的盒子，哪个写法对？',
        yes: '一个 = 是赋值：把右边的值放进左边。',
        no: '两个 = 是比较，只是在问「相等吗」；盒子里的值一点没变，后面全跟着错。'
      };
    },
    /* 18 return 不带值 */
    x => (/^return\s+0\s*;$/.test(x.t) ? {
      wrong: x.t.replace(/return\s+0\s*;/, 'return;'),
      ask: '这一行给 main 交报告，哪个写法对？',
      yes: 'main 声明成 int，返回时要带一个整数；0 表示一切正常。',
      no: 'main 是要返回 int 的，光写 return; 编译器会说「没有返回值」，编译不过。'
    } : null),
    /* 19 通用的少分号 */
    x => {
      if (!/;\s*$/.test(x.t) || x.t.length < 3) return null;
      if (/^(for|while|if|else|do)\b/.test(x.t)) return null;
      return {
        wrong: x.t.replace(/;\s*$/, ''),
        ask: '这一行是「' + (x.note || '一句语句') + '」，哪个写法能过编译？',
        yes: '每一句语句都要用分号收尾，这一行也不例外。',
        no: '少了末尾的分号，编译器会把下一行接在这句后面读，直接报错。'
      };
    }
  ];

  /* 说「跑出来不对」的错法，先用解释器拿样例输入跑一遍：
     输出没变就说明这个错法在这道题上根本不露馅，直接不要 */
  const sampleIn = (P.full && P.full.input != null) ? P.full.input : (P.statement.sampleIn || '');
  const baseOut = CPP.run(prog.code, sampleIn).text;
  function mutCode(atText, wrongText) {
    return prog.rows.map(r => {
      const c = String(r.c || '');
      if (c.trim() !== String(atText).trim()) return c;
      return (c.match(/^\s*/)[0]) + String(wrongText).trim();
    }).join('\n');
  }
  function stillWrong(x, wrongText, why) {
    if (/编译|报错|找不到|过不了/.test(why)) return true;      // 这类不用跑，真编译过不去
    const r = CPP.run(mutCode(x.t, wrongText), sampleIn);
    return !!r.error || r.text !== baseOut;
  }

  const withCands = [];
  rows.forEach(x => {
    const cands = [];
    RULES.forEach((fn, pi) => {
      let c = null;
      try { c = fn(x); } catch (e) { c = null; }
      if (!c || !c.wrong) return;
      const w = String(c.wrong).trim();
      if (!w || w === x.t || cands.some(y => y.wrong === w)) return;
      let alive = false;
      try { alive = stillWrong(x, w, c.no || ''); } catch (e) { alive = false; }
      if (!alive) return;
      cands.push({ row: x, wrong: w, ask: c.ask, yes: c.yes, no: c.no, prio: pi });
    });
    if (cands.length) withCands.push({ row: x, cands: cands });
  });

  const MAX = 10;
  const picked = [];

  /* 第一轮：一行挑一道；行数比 10 多就均匀挑 10 行，让题目从头铺到尾 */
  let rowsPick = withCands;
  if (rowsPick.length > MAX) {
    const spread = [];
    for (let k = 0; k < MAX; k++) {
      spread.push(rowsPick[Math.round(k * (rowsPick.length - 1) / (MAX - 1))]);
    }
    rowsPick = spread.filter((v, i) => spread.indexOf(v) === i);
  }
  rowsPick.forEach(x => { if (picked.length < MAX) picked.push(x.cands[0]); });

  /* 第二轮起：剩下的一起排队，先挑「算错 / 少 endl / 边界差 1」这类有意思的，
     同一条规则最多 3 道；还不够才放开上限 */
  const usedPrio = {};
  picked.forEach(c => { usedPrio[c.prio] = (usedPrio[c.prio] || 0) + 1; });
  const rest = [];
  withCands.forEach(x => x.cands.forEach(c => { if (picked.indexOf(c) < 0) rest.push(c); }));
  rest.sort((a, b) => (a.prio - b.prio) || (a.row.i - b.row.i));
  rest.forEach(c => {
    if (picked.length >= MAX) return;
    if ((usedPrio[c.prio] || 0) >= 3) return;
    picked.push(c);
    usedPrio[c.prio] = (usedPrio[c.prio] || 0) + 1;
  });
  rest.forEach(c => {
    if (picked.length >= MAX || picked.indexOf(c) >= 0) return;
    picked.push(c);
  });

  picked.sort((a, b) => (a.row.i - b.row.i) || (a.prio - b.prio));

  P._autoQuiz = picked.map(c => ({
    at: c.row.code,
    right: c.row.t,
    wrong: c.wrong,
    ask: c.ask,
    yes: c.yes,
    no: c.no
  }));
  return P._autoQuiz;
}

/* 行号是不进代码的；每行右边那句解释写成 // 注释，
   「空一行」这种空行也补一句注释——复制过去就是标准 C++，粘进 Dev-C++ 就能编译 */
function cppCopyText(rows) {
  const pad = codeWidth(rows);
  return rows.map(r => {
    const c = String(r.c || '').replace(/\s+$/, '');
    const n = plainNote(rowNote(r));
    if (!c) return n ? '// ' + n : '';
    if (!n) return c;
    return c + ' '.repeat(Math.max(2, pad - c.length + 3)) + '// ' + n;
  }).join('\n');
}

/* 复制到剪贴板：先试正路，打不开就退回 textarea + execCommand（双击 file:// 打开时也能用） */
function copyToClipboard(text) {
  return new Promise(resolve => {
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;left:-1000px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      resolve(ok);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => resolve(true), fallback);
    } else {
      fallback();
    }
  });
}

/* 代码面板的标题栏：左边「标题 + 小字说明」，右上角「复制代码」 */
function codeHead(title, sub) {
  return '<div class="panehd"><span class="phl">' + title +
    (sub ? '<span>' + sub + '</span>' : '') + '</span>' +
    '<span class="hdbtns"><button class="mini copybtn" id="copyBtn" title="复制整段程序：不带行号，每行右边那句解释写成 // 注释，粘进 Dev-C++ 就能编译">📋 复制代码</button></span></div>';
}

/* 给刚画出来的代码面板挂上「复制代码」。
   rows 可以是数组，也可以是个函数（程序演示那种行会随「换写法」变，点的时候再取）*/
function mountCopy(src) {
  const btn = $('copyBtn');
  if (!btn || !src) return;
  btn.onclick = () => {
    beep('tap');
    const text = cppCopyText(typeof src === 'function' ? src() : src);
    copyToClipboard(text).then(ok => {
      btn.textContent = ok ? '✅ 已复制' : '复制失败，请手动选中';
      btn.classList.add(ok ? 'done' : 'fail');
      if (ok) palSay('复制好了！粘到 C++ 里就能编译', 'happy');
      setTimeout(() => {
        btn.textContent = '📋 复制代码';
        btn.classList.remove('done', 'fail');
      }, 1800);
    });
  };
}

/* 代码行。hlStep：把这个子问题新加的行标黄；badge：在行首标出这一行属于第几个子问题 */
function codeRowsHTML(prog, hlStep, badge) {
  const w = codeWidth(prog.rows);
  return prog.rows.map((r, k) => {
    const cls = 'cl' + (hlStep != null && r.step === hlStep ? ' hl' : '') + (r.temp ? ' temp' : '');
    const mark = badge
      ? (r.step >= 0
        ? '<span class="snb" style="background:' + stepColor(r.step) + '">' + (r.step + 1) + '</span>'
        : '<span class="snb none"></span>')
      : '';
    const edge = (badge && r.step >= 0) ? ' style="box-shadow:inset 4px 0 0 ' + stepColor(r.step) + '"' : '';
    const note = rowNote(r);
    return '<div class="' + cls + '"' + edge + '>' +
      '<span class="ln">' + (k + 1) + '</span>' + mark +
      '<span class="cc" style="min-width:' + w + 'ch">' + (r.c ? esc(r.c) : ' ') + '</span>' +
      (note ? '<span class="cn">// ' + esc(note) + '</span>' : '<span class="cn"></span>') +
      '</div>';
  }).join('');
}

/* 不带小方块的代码行（完整代码 / 老流程那几屏用），hlLines 里的行号标黄 */
function codeLinesHTML(rows, hlLines) {
  const w = codeWidth(rows);
  return rows.map((r, k) => {
    const note = rowNote(r);
    const hl = hlLines && hlLines.indexOf(k + 1) >= 0;
    return '<div class="cl' + (hl ? ' hl' : '') + '">' +
      '<span class="ln">' + (k + 1) + '</span>' +
      '<span class="cc" style="min-width:' + w + 'ch">' + (r.c ? esc(r.c) : ' ') + '</span>' +
      (note ? '<span class="cn">// ' + esc(note) + '</span>' : '<span class="cn"></span>') +
      '</div>';
  }).join('');
}

/* ------------------------------------------------------------ 入口 */
const PROBLEM = {
  start(i) {
    PS.i = i;
    PS.phase = 'stmt';
    PS.step = 0;
    PS.outs = {};
    PS.pass = false;
    PS.q = 0;
    PS.answered = false;
    PS.okCount = 0;
    PS.totalQ = 0;
    PS.pool = [];
    PS.order = [];
    PS.orderChecked = false;
    PS.orderRight = false;
    PS.built = [];
    PS.out = null;
    PS.outErr = null;
    PS.page = 0;
    PS.sort = null;
    PS.quiz = null;
    const P = curProblem();
    PS.input = (P.full && P.full.input != null ? P.full.input : P.statement.sampleIn) || '';
    PS.demoInput = demoPickInput(P);
    PS.demoOut = null;
    PS.peek = false;
    state.screen = 'play';
    state.phase = 'pstmt';
    applyScene(P.scene || 'home');
    renderProblem();
  },
  problems: PROBLEMS,
  /* 首页分组：每组带题目和它在 PROBLEMS 里的下标 */
  groups() {
    return PROBLEM_GROUPS.map(g => ({
      key: g.key,
      title: g.title,
      desc: g.desc,
      items: PROBLEMS.map((P, i) => ({ P, i })).filter(x => g.test(x.P))
    })).filter(g => g.items.length);
  },
  hud() {
    if (!PROBLEMS.length) return null;
    const P = curProblem();
    if (!P.steps) {
      const steps = ['pstmt', 'ptf', 'pmc', 'pparts', 'porder', 'pline', 'pasm', 'pcode', 'prun', 'pdone'];
      const idx = Math.max(0, steps.indexOf(state.phase));
      return { title: P.no + ' · ' + P.title, pct: Math.round(idx / (steps.length - 1) * 100) };
    }
    const phases = ['pstmt', 'psteps', 'pcombine', 'prun', 'pdone'];
    const idx = Math.max(0, phases.indexOf(state.phase));
    let pct = Math.round(idx / (phases.length - 1) * 100);
    if (state.phase === 'psteps') {
      const n = Math.max(1, stepList(P).length);
      pct = Math.round(18 + 62 * ((PS.step + 1) / n));
    }
    return { title: P.no + ' · ' + P.title, pct };
  }
};

/* ------------------------------------------------------------ 分派 */
function renderProblem() {
  const P = curProblem();
  if (!P) return renderHome();

  if (P.steps) {
    if (PS.phase === 'steps') renderPSteps(P);
    else if (PS.phase === 'combine') renderPCombine(P);
    else if (PS.phase === 'run') renderPRun(P);
    else if (PS.phase === 'done') renderPDone(P);
    else renderPStmt(P);
  } else {
    if (PS.phase === 'tf') renderPTF(P);
    else if (PS.phase === 'mc') renderPMC(P);
    else if (PS.phase === 'parts') renderPParts(P);
    else if (PS.phase === 'order') renderPOrder(P);
    else if (PS.phase === 'line') renderPLine(P);
    else if (PS.phase === 'asm') renderPAsm(P);
    else if (PS.phase === 'code') renderPCode(P);
    else if (PS.phase === 'run') renderOldRun(P);
    else if (PS.phase === 'done') renderOldDone(P);
    else renderOldStmt(P);
  }

  mountSkip(P);
  updateHud();
}

function pGo(phase, step) {
  PS.phase = phase;
  if (step != null) { PS.step = step; PS.q = step; }
  state.phase = 'p' + phase;
  renderProblem();
}

/* ---- 跳过：按「块」跳，按钮固定在左下角 ---- */
const P_SKIP = {
  stmt: { to: 'steps', label: '跳过看题目' },
  steps: { to: 'combine', label: '直接去拼代码' },
  combine: { to: 'run', label: '跳到跑样例' },
  run: { to: 'done', label: '跳到完成' }
};

/* 老九步流程的跳过表 */
const P_SKIP_OLD = {
  stmt: { to: 'tf', label: '跳过看题目' },
  tf: { to: 'parts', label: '跳过判断题' },
  mc: { to: 'parts', label: '跳过选择题' },
  parts: { to: 'line', label: '跳过拆题目' },
  order: { to: 'line', label: '跳过排序' },
  line: { to: 'code', label: '跳过写代码' },
  asm: { to: 'code', label: '跳过拼接' },
  code: { to: 'run', label: '跳到跑程序' },
  run: { to: 'done', label: '跳到完成' }
};

function skipMap(P) { return (P && P.steps) ? P_SKIP : P_SKIP_OLD; }

function skipLabel() {
  const s = skipMap(curProblem())[PS.phase];
  return s ? s.label : '';
}

function pSkip() {
  const P = curProblem();
  const s = skipMap(P)[PS.phase];
  if (!s) return;
  if (!P.steps && ['asm', 'code', 'run', 'done'].indexOf(s.to) >= 0) ensureBuilt(P);
  beep('tap');
  pGo(s.to, s.to === 'combine' ? stepList(P).length - 1 : 0);
}

function mountSkip() {
  const dock = document.getElementById('skipDock');
  const btn = document.getElementById('jumpNow');
  if (!dock || !btn) return;
  const label = skipLabel();
  if (!label) { dock.classList.remove('show'); return; }
  btn.textContent = label + ' →';
  btn.onclick = pSkip;
  dock.classList.add('show');
}

/* ------------------------------------------------------------ ① 看题目 */
function renderPStmt(P) {
  const s = P.statement;
  const list = stepList(P);
  card.innerHTML =
    '<span class="tag blue">' + P.no + ' · ' + P.difficulty + ' · 先看题目</span>' +
    '<h2>' + P.title + '</h2>' +

    '<div class="prob">' +
      (s.body || []).map(x => '<p>' + x + '</p>').join('') +
      ((s.io || []).length ? '<ul class="iolist">' + s.io.map(x => '<li>' + x + '</li>').join('') + '</ul>' : '') +
    '</div>' +

    '<div class="samples">' +
      '<div class="sample"><div class="sh">样例输入</div><pre>' + esc(s.sampleIn) + '</pre></div>' +
      '<div class="sample"><div class="sh">样例输出</div><pre>' + esc(s.sampleOut) + '</pre></div>' +
    '</div>' +

    (s.hint ? '<p class="sub" style="margin-top:10px">💡 ' + s.hint + '</p>' : '') +

    ((s.glossary && s.glossary.length)
      ? '<div class="glossbox"><div class="ghd">📖 里面的词，先弄懂</div>' +
          '<ul class="glosslist">' +
            s.glossary.map(g =>
              '<li><span class="gt">' + g.term + '</span>' +
              '<span class="gx">' + (g.text || '') + '</span>' +
              (g.example ? '<span class="ge">🌰 ' + g.example + '</span>' : '') +
              '</li>').join('') +
          '</ul></div>'
      : '') +

    (wantDemoRun(P) ? demoRunHTML(P) : '') +

    '<div class="planline">🧭 这道题我打算拆成 <b>' + list.length + '</b> 个子问题，一个一个来：</div>' +
    '<div class="partlist">' +
      list.map((st, i) =>
        '<div class="part"><span class="pn" style="background:' + stepColor(i) + '">' + (i + 1) + '</span>' +
        '<span class="pe">' + (st.icon || '📌') + '</span>' +
        '<span class="pt">' + st.title + '</span></div>').join('') +
    '</div>' +

    '<div class="row actions">' +
      '<button class="btn primary" id="go">懂了，从第 1 个子问题开始 →</button>' +
      '<button class="btn ghost" id="back">← 回到题目列表</button>' +
    '</div>';

  $('go').onclick = () => pBridge(P, () => pGo('steps', 0));
  $('back').onclick = renderHome;
  if (wantDemoRun(P)) mountDemoRun(P);
  palSay('先看清题目要什么', 'normal');
}

/* ------------------------------------------------ 看题目屏下面的「先拿样例跑一遍」 */
/* 269 道题全部打开；只想给某几道时，把它改成 ['J010', 'J036'] 这样的数组 */
const DEMO_RUN_ON = true;

function wantDemoRun(P) {
  if (DEMO_RUN_ON === true) return true;
  return !!P && DEMO_RUN_ON.indexOf(P.no) >= 0;
}

/* 没跑之前，结果框里那句提示 */
const DEMO_IDLE = '还没有运行 —— 点「▶ 执行」看看';

/* 这道题的样例要不要在输入框里填东西：用到 cin 且有样例输入才显示输入框 */
function demoNeedsInput(P, code) {
  return /\bcin\s*>>/.test(code) && String(P.statement.sampleIn || '').trim() !== '';
}

/* 输入框里默认填什么：
   一般就是样例数据；个别题样例是 32+64 这种不带空格的写法，解释器分不开，
   就退回题目里那份「已经调好的输入」，保证点一次「▶ 执行」一定能对上样例输出。 */
function demoPickInput(P) {
  const sample = P.statement.sampleIn == null ? '' : String(P.statement.sampleIn);
  const alt = (P.full && P.full.input != null) ? String(P.full.input) : '';
  if (!alt || alt === sample) return sample;

  const code = assemble(P, stepList(P).length).code;
  const want = String(P.statement.sampleOut || '').replace(/\s+$/, '');
  const fits = t => {
    const r = CPP.run(code, t);
    return !r.error && String(r.text).replace(/\s+$/, '') === want;
  };
  if (fits(sample)) return sample;
  if (fits(alt)) return alt;
  return sample;
}

/* 这块小样机：只给输入、执行和运行结果，不露一行 C++ */
function demoRunHTML(P) {
  const out = PS.demoOut;
  const code = assemble(P, stepList(P).length).code;
  const withInput = demoNeedsInput(P, code);
  const shown = out
    ? (out.error ? '出错了：' + out.error : (out.text || '（屏幕上什么都没有）'))
    : DEMO_IDLE;
  const cls = 'console' + (!out ? ' empty' : (out.error ? ' haserr' : (out.text ? '' : ' empty')));

  return '<div class="demorun">' +
    '<div class="panehd">🎬 先拿样例跑一遍 <span>不用看代码，点「▶ 执行」看它跑出什么</span></div>' +

    '<div class="runfoot' + (withInput ? '' : ' norun') + '">' +
      (withInput
        ? '<label>输入</label>' +
          '<input id="dInp" value="' + esc(PS.demoInput) + '" placeholder="样例输入">' +
          '<button class="subbtn" id="dEnter">回车 ⏎</button>'
        : '<span class="nohint">这道题不用输入数据，直接点「▶ 执行」</span>') +
      '<button class="runbtn' + (out ? '' : ' blink') + '" id="dRun">▶ 执行</button>' +
    '</div>' +

    '<div class="demores">' +
      '<div class="panehd dark">运行结果 <span class="hdbtns"><button class="mini" id="dClear">清空</button></span></div>' +
      '<pre class="' + cls + '" id="dCons">' + esc(shown) + '</pre>' +
    '</div>' +

    '<div class="demowarn" id="dWarn">' + demoRunFB(P, out) + '</div>' +
    '<div class="expect demoexpect">样例输出应该是：<code>' + esc(P.statement.sampleOut) + '</code></div>' +
    '</div>';
}

/* 跑完之后的 ✅ / ❌ */
function demoRunFB(P, out) {
  if (!out) return '';
  if (out.error) return '<div class="runerr">❌ 程序出错了：' + esc(out.error) + '</div>';
  const got = String(out.text || '').replace(/\s+$/, '');
  const want = String(P.statement.sampleOut || '').replace(/\s+$/, '');
  if (got === want) {
    return '<div class="fb ok">✅ <b>和样例一模一样！</b>' +
      '<span class="why">这就是样例的输出，一会儿自己写程序，就对着这个检查。</span></div>';
  }
  return '<div class="fb bad">❌ <b>和样例不一样。</b>样例应该是 <code>' + esc(want) +
    '</code>，这里是 <code>' + esc(got) + '</code></div>';
}

function mountDemoRun(P) {
  const inp = $('dInp');
  const cons = $('dCons');
  const warn = $('dWarn');
  const btn = $('dRun');
  const enter = $('dEnter');
  const clear = $('dClear');
  if (!cons || !btn) return;
  const code = assemble(P, stepList(P).length).code;
  const want = String(P.statement.sampleOut || '').replace(/\s+$/, '');
  const readInput = () => (inp ? inp.value : (PS.demoInput || ''));

  function idle() {
    cons.textContent = DEMO_IDLE;
    cons.className = 'console empty';
    warn.innerHTML = '';
    if (btn.classList) btn.classList.add('blink');
  }

  function runNow() {
    PS.demoInput = readInput();
    if (btn.classList) btn.classList.remove('blink');
    const r = CPP.run(code, PS.demoInput);
    PS.demoOut = { text: r.text, error: r.error };

    cons.textContent = r.error ? '出错了：' + r.error : (r.text || '（屏幕上什么都没有）');
    cons.className = 'console' + (r.error ? ' haserr' : (r.text ? '' : ' empty'));
    warn.innerHTML = demoRunFB(P, PS.demoOut);

    const ok = !r.error && String(r.text).replace(/\s+$/, '') === want;
    if (r.error) { beep('bad'); palSay('这段程序跑不通，先记住样例的样子', 'sad'); }
    else if (ok) { beep('ok'); palSay('看，跑出来就是这个', 'happy'); }
    else { beep('bad'); palSay('跑出来和样例不一样', 'normal'); }
  }

  btn.onclick = () => { beep('tap'); runNow(); };
  if (enter) enter.onclick = () => { beep('tap'); runNow(); };
  if (clear) clear.onclick = () => {
    beep('tap');
    PS.demoOut = null;
    if (inp) {
      inp.value = P.statement.sampleIn == null ? '' : P.statement.sampleIn;
      PS.demoInput = inp.value;
    }
    idle();
  };
  if (inp) {
    inp.addEventListener('input', () => { PS.demoInput = inp.value; PS.demoOut = null; idle(); });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { beep('tap'); runNow(); } });
  }
}

/* ------------------------------------------------------------ 过场 */
const P_BRIDGE_TEXT = '让我们来分解问题吧';

function pBridge(P, done) {
  const old = document.getElementById('bridge');
  if (old) old.remove();

  const sc = (typeof SCENES !== 'undefined' && (SCENES[P.scene] || SCENES.home)) || null;

  const box = document.createElement('div');
  box.id = 'bridge';
  let h = '';
  if (sc && sc.bg) h += '<div class="bscene">' + sc.bg + '</div>';
  h += '<div class="bwash"></div>';
  if (sc && sc.pal) {
    h += '<div class="actor a1">' + sc.pal + '</div>';
    h += '<div class="actor a2">' + sc.pal + '</div>';
    h += '<div class="actor a3">' + sc.pal + '</div>';
  }
  h += '<div class="btitle">' + P_BRIDGE_TEXT + '</div>';
  h += '<div class="btip">点一下画面，开始动脑</div>';
  box.innerHTML = h;
  document.body.appendChild(box);

  try { beep('ok'); } catch (e) { }

  let gone = false;
  function go() {
    if (gone) return;
    gone = true;
    document.removeEventListener('keydown', onKey);
    try { done && done(); } catch (e) { }
    box.classList.add('out');
    setTimeout(function () { box.remove(); }, 420);
  }
  function onKey(e) {
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); go(); }
  }
  document.addEventListener('keydown', onKey);
  box.addEventListener('click', go);
  try { palSay('准备好，开始拆题目啦', 'happy'); } catch (e) { }
}

/* ------------------------------------------------------------ ② 子问题拆解 */
/* 子问题屏右上角那个「📖 题目」按钮：点一下把题面展开／收起。
   展开的只有题目内容和输入输出格式，不带样例（样例在「看题目」那一屏）。
   269 道题全开；只想给某几道就写成 ['J052', 'J036'] 这样的数组。 */
const STMT_PEEK_ON = true;

function wantStmtPeek(P) {
  if (STMT_PEEK_ON === true) return true;
  return !!P && STMT_PEEK_ON.indexOf(P.no) >= 0;
}

function stmtPeekHTML(P) {
  const s = P.statement || {};
  return (s.body || []).map(x => '<p>' + x + '</p>').join('') +
    ((s.io || []).length
      ? '<ul class="iolist">' + s.io.map(x => '<li>' + x + '</li>').join('') + '</ul>'
      : '');
}

/* 子问题、拼起来、跑样例三屏共用的头部：
   左边是这块的标签，右边是「📖 题目」；展开的那块紧跟在下面 */
function peekHead(P, tagHTML) {
  if (!wantStmtPeek(P)) return tagHTML;
  return '<div class="stephead">' + tagHTML +
      '<button class="peekbtn' + (PS.peek ? ' on' : '') + '" id="peekBtn" type="button">📖 题目</button>' +
    '</div>' +
    '<div class="peekbox" id="peekBox"' + (PS.peek ? '' : ' style="display:none"') + '>' + stmtPeekHTML(P) + '</div>';
}

/* 画完屏以后把「📖 题目」挂上；只切显示，不重画整屏（免得代码框滚回顶部） */
function mountPeek() {
  const btn = $('peekBtn');
  if (!btn) return;
  btn.onclick = () => {
    PS.peek = !PS.peek;
    const box = $('peekBox');
    if (box) box.style.display = PS.peek ? '' : 'none';
    if (btn.classList) {
      if (PS.peek) btn.classList.add('on');
      else btn.classList.remove('on');
    }
    beep('tap');
  };
}

function renderPSteps(P) {
  const list = stepList(P);
  PS.step = Math.max(0, Math.min(PS.step || 0, list.length - 1));
  const idx = PS.step;
  const st = list[idx];
  const prog = assemble(P, idx + 1, { close: true });
  const needInput = /\bcin\s*>>/.test(prog.code);
  const last = idx === list.length - 1;
  const out = PS.outs[idx];

  /* 想一想：每条配一个小表情，「看答案」按最长的题对齐 */
  const think = st.think || [];
  const thinkIcons = think.map((t, i) => t.icon || thinkIcon(t.q, i));
  const iconPool = ['💡', '🔍', '🎯', '🧠', '🧩', '🔮'];
  for (let i = 0; i < thinkIcons.length; i++) {
    if (thinkIcons.slice(0, i).indexOf(thinkIcons[i]) >= 0) {
      thinkIcons[i] = iconPool.filter(x => thinkIcons.indexOf(x) < 0)[0] || '💡';
    }
  }
  const thinkW = think.length
    ? Math.min(520, Math.max(240, Math.max.apply(null, think.map(t => textWidth(t.q))) + 18))
    : 340;

  let consText = '还没跑 —— 点下面的「▶ 跑一下这个子问题」';
  let consCls = 'console empty';
  let warnHTML = '';
  if (out) {
    if (out.error) {
      consText = '出错了：' + out.error;
      consCls = 'console haserr';
      warnHTML = '<div class="runerr">❌ 程序出错了：' + esc(out.error) + '</div>';
    } else {
      consText = out.text || '（屏幕上什么都没有）';
      consCls = 'console' + (out.text ? '' : ' empty');
    }
  }

  card.innerHTML =
    peekHead(P, '<span class="tag blue">' + P.no + ' · 子问题 ' + (idx + 1) + ' / ' + list.length + '</span>') +
    '<h2>第 ' + (idx + 1) + ' 个子问题　' + st.title + '</h2>' +
    (st.lead ? '<p class="sub">' + st.lead + '</p>' : '') +

    '<div class="stepnav">' +
      list.map((x, i) =>
        '<button class="stp' + (i === idx ? ' on' : (i < idx ? ' done' : '')) + '" data-s="' + i + '" title="' + esc(x.title) + '">' + (i + 1) + '</button>'
      ).join('') +
      '<span class="stpn">一共 ' + list.length + ' 个子问题</span>' +
    '</div>' +

    (st.trace
      ? '<div class="tracebox"><b>🧠 我在心里这样过一遍：</b><span>' + st.trace + '</span></div>'
      : '') +

    ((st.list && st.list.length) || st.body.length
      ? '<div class="askbox"><h4>🧩 这一步要做什么</h4>' +
        ((st.list && st.list.length)
          ? '<ul class="steplist">' +
            st.list.map(x => '<li><span class="ico">' + (x.icon || '🔹') + '</span><span class="tx">' + (x.text || '') + '</span></li>').join('') +
            '</ul>'
          : st.body.map(x => '<p>' + x + '</p>').join('')) +
        '</div>'
      : '') +

    '<div class="runwrap">' +
      '<div class="codepane">' +
        codeHead('到这个子问题为止的完整程序', '黄色 = 这个子问题新写的') +
        '<div class="codelines codelines-step">' + codeRowsHTML(prog, idx, false) + '</div>' +
        '<div class="runfoot">' +
          (needInput
            ? '<label>输入</label><input id="inp" value="' + esc(PS.input) + '" placeholder="样例输入">' +
              '<button class="subbtn" id="enterBtn">回车 ⏎</button>'
            : '') +
          '<button class="runbtn" id="runBtn">▶ 跑一下这个子问题</button>' +
        '</div>' +
      '</div>' +

      '<div class="consolepane">' +
        '<div class="panehd dark">跑出来的样子 <span class="hdbtns"><button class="mini" id="clearBtn">清空</button></span></div>' +
        '<pre class="' + consCls + '" id="cons">' + esc(consText) + '</pre>' +
        '<div id="warnSlot">' + warnHTML + '</div>' +
        (st.after ? '<div class="stepafter">👀 ' + st.after + '</div>' : '') +
      '</div>' +
    '</div>' +

    (think.length
      ? '<div class="thinkbox">' +
        '<div class="th">🤔 想一想（' + think.length + ' 个）</div>' +
        '<ol class="thinklist" style="--qw:' + thinkW + 'px">' +
        think.map((t, i) =>
          '<li><div class="tq"><span class="ti">' + thinkIcons[i] + '</span>' +
          '<span class="tn">' + (i + 1) + '</span>' +
          '<span class="qt">' + t.q + '</span>' +
          '<button class="btn ghost thinkBtn" type="button">看答案</button></div>' +
          '<div class="ta" style="display:none">' + t.a + '</div></li>').join('') +
        '</ol></div>'
      : '') +

    (st.gotcha ? '<div class="gotcha"><b>🕳️ 这个子问题的坑：</b>' + st.gotcha + '</div>' : '') +

    '<div class="row actions">' +
      (idx > 0 ? '<button class="btn ghost" id="prevStep">← 上一个子问题</button>' : '') +
      '<button class="btn primary" id="nextStep">' + (last ? '都拆完了，拼起来 →' : '下一个子问题 →') + '</button>' +
      '<button class="btn ghost" id="back">← 回到题目列表</button>' +
    '</div>';

  /* 程序太长时，把这个子问题新写的那几行滚进视野 */
  if (typeof card.querySelector === 'function') {
    const box = card.querySelector('.codelines');
    const hl = card.querySelector('.cl.hl');
    if (box && hl && box.scrollHeight > box.clientHeight) {
      box.scrollTop = Math.max(0, hl.offsetTop - box.offsetTop - 48);
    }
  }

  card.querySelectorAll('.stp').forEach(b => {
    b.onclick = () => { PS.step = +b.dataset.s; beep('tap'); renderProblem(); };
  });
  if ($('prevStep')) $('prevStep').onclick = () => { PS.step--; beep('tap'); renderProblem(); };
  $('nextStep').onclick = () => {
    beep('tap');
    if (last) pGo('combine', list.length - 1);
    else { PS.step++; renderProblem(); }
  };
  $('back').onclick = renderHome;

  /* 「📖 题目」：展开／收起题面（不重新画整屏，免得代码框滚回顶部） */
  mountPeek();

  /* 复制：到这一步为止的程序（行号不带，解释写成 // 注释） */
  mountCopy(prog.rows);

  function run() {
    const r = CPP.run(prog.code, PS.input);
    PS.outs[idx] = { text: r.text, error: r.error };
    const cons = $('cons');
    cons.textContent = r.error ? '出错了：' + r.error : (r.text || '（屏幕上什么都没有）');
    cons.className = 'console' + (r.error ? ' haserr' : (r.text ? '' : ' empty'));
    $('warnSlot').innerHTML = r.error ? '<div class="runerr">❌ 程序出错了：' + esc(r.error) + '</div>' : '';
    if (r.error) { beep('bad'); palSay('程序卡住了，看看提示', 'sad'); }
    else if (r.text) { beep('ok'); palSay('看到结果了', 'happy'); }
    else { beep('tap'); palSay('程序跑了，只是还没让它说话', 'normal'); }
  }

  $('runBtn').onclick = () => { beep('tap'); run(); };
  $('clearBtn').onclick = () => { delete PS.outs[idx]; renderProblem(); };
  const inp = $('inp');
  if (inp) {
    inp.addEventListener('input', () => { PS.input = inp.value; PS.outs = {}; });
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') { PS.input = inp.value; PS.outs = {}; run(); }
    });
    $('enterBtn').onclick = () => { PS.input = inp.value; PS.outs = {}; beep('tap'); run(); };
  }

  card.querySelectorAll('.thinkBtn').forEach(btn => {
    btn.onclick = () => {
      const li = btn.parentNode && btn.parentNode.parentNode;
      const ta = (li && li.querySelector) ? li.querySelector('.ta') : null;
      if (!ta) return;
      const show = ta.style.display === 'none';
      ta.style.display = show ? 'block' : 'none';
      btn.textContent = show ? '收起' : '看答案';
      beep('tap');
    };
  });

  palSay('第 ' + (idx + 1) + ' 个子问题，' + (st.think ? '先想一想' : '看清楚再跑'), 'normal');
}

/* 「拼起来」下面那块：不铺大流程，只讲这道题最难的那一个点（最多两处），配一份数据变化的样子。
   combine.hard = { title, lead, list:[{icon,text}], demo:[{at, ok, state}], tip }
   也可以写成数组：combine.hard = [ 上面这个, 另一个 ] */
function hardCombineHTML(hard, i, total) {
  const list = (hard.list || []).map(x =>
    '<li><span class="ico">' + (x.icon || '🔹') + '</span><span class="tx">' + (x.text || '') + '</span></li>').join('');

  const rows = (hard.demo || []).map(r => {
    const cls = r.ok === true ? ' ok' : (r.ok === false ? ' bad' : ' end');
    const mark = r.ok === true ? '✅' : (r.ok === false ? '❌' : '🏁');
    return '<div class="dtr' + cls + '">' +
      '<span class="dc">' + mark + ' ' + esc(r.at || '') + '</span>' +
      '<span class="ds">' + (r.state || '') + '</span></div>';
  }).join('');

  const head = total > 1
    ? '🎯 这题最难的地方 ' + (i + 1) + ' / ' + total
    : '🎯 这题最难的地方';

  return '<div class="hardbox">' +
    '<div class="hhd">' + head + '</div>' +
    (hard.title ? '<h4>' + hard.title + '</h4>' : '') +
    (hard.lead ? '<p class="hlead">' + hard.lead + '</p>' : '') +
    (list ? '<ul class="steplist">' + list + '</ul>' : '') +
    (rows ? '<div class="demotbl"><div class="dth">拿样例一步一步走一遍</div>' + rows + '</div>' : '') +
    (hard.tip ? '<div class="htip">💡 ' + hard.tip + '</div>' : '') +
  '</div>';
}

/* ------------------------------------------------------------ ③ 拼起来 */
function renderPCombine(P) {
  const list = stepList(P);
  const prog = assemble(P, list.length);

  const rangeText = list.map((_, i) => {
    const hit = prog.rows.map((r, k) => (r.step === i ? k + 1 : 0)).filter(Boolean);
    if (!hit.length) return '';
    return hit[0] === hit[hit.length - 1] ? ('第 ' + hit[0] + ' 行') : ('第 ' + hit[0] + '~' + hit[hit.length - 1] + ' 行');
  });

  const hardRaw = (P.combine && P.combine.hard) || null;
  const hards = !hardRaw ? [] : (Array.isArray(hardRaw) ? hardRaw : [hardRaw]);
  const clist = (P.combine && Array.isArray(P.combine.list) && P.combine.list.length) ? P.combine.list : null;

  const items = (clist || []).map(x => (typeof x === 'string'
    ? { icon: '🧩', text: x }
    : { icon: x.icon || '🧩', text: x.text || '' }));

  /* 没有手写 combine.list 的题：只给大流程，不铺细节 */
  if (!items.length) {
    const flow = list.map((s, i) => '第 ' + (i + 1) + ' 个子问题 ' + s.title).join(' → ');
    items.push({ icon: '🧩', text: flow });
    items.push({ icon: '🔗', text: '每个子问题只写自己那一段，按这个顺序放进 <code>main</code> 里，就是完整程序。' });
    items.push({ icon: '🚦', text: '前一个子问题准备好的东西正好给下一个子问题用，顺序换了就跑不通。' });
  }

  /* ---- 拼起来之前先排一排：把每个子问题按「程序从上到下的顺序」点进格子里 ---- */
  if (!PS.sort || PS.sort.no !== P.no) PS.sort = { no: P.no, pick: [], checked: false, ok: false };
  const S = PS.sort;
  const seed = seedOf(P.no + '|' + list.length);
  let pool = seededShuffle(list.map((_, i) => i), seed);
  if (pool.length > 1 && pool.every((v, k) => v === k)) pool = seededShuffle(pool, (seed ^ 0x9e3779b9) >>> 0);

  function judgeSort() {
    S.checked = S.pick.length === list.length;
    S.ok = S.checked && S.pick.every((v, k) => v === k);
  }

  function sortBoxHTML() {
    const slots = list.map((st, k) => {
      const si = S.pick[k];
      const has = si != null;
      const step = has ? list[si] : null;
      const good = has && S.checked && si === k;
      let cls = 'slot';
      if (has && !S.ok) cls += ' on';
      if (good || (has && S.ok)) cls += ' ok';
      if (has && S.checked && !S.ok && si !== k) cls += ' bad';
      const bg = (good || (has && S.ok)) ? stepColor(si) : '#cfd8de';
      return '<div class="' + cls + '" data-k="' + k + '">' +
        '<span class="dot" style="background:' + bg + '">' + (k + 1) + '</span>' +
        '<span class="stt">' + (has ? step.icon + ' ' + step.title : '点下面的卡片，放进第 ' + (k + 1) + ' 个') + '</span>' +
        ((has && S.ok) ? '<span class="lr">' + rangeText[si] + '</span>' : '') +
        '</div>';
    }).join('');

    const cards = pool.map(s => {
      const used = S.pick.indexOf(s) >= 0;
      return '<button type="button" class="sortcard' + (used ? ' used' : '') + '" data-s="' + s + '">' +
        list[s].icon + ' ' + list[s].title + '</button>';
    }).join('');

    const fb = !S.checked
      ? '<span class="sortfb">按你觉得的顺序，一张一张点下面的卡片</span>'
      : (S.ok
        ? '<span class="sortfb ok">✅ 排对了！程序从上到下就是这个顺序</span>'
        : '<span class="sortfb bad">❌ 有格子放错了，点那个格子可以拿回来</span>');

    return '<div class="sortlead">🔀 先排一排：这 ' + list.length + ' 个子问题，谁先谁后？</div>' +
      '<div class="sortslots">' + slots + '</div>' +
      '<div class="sortpool">' + cards + '</div>' +
      '<div class="sortrow">' +
        (S.ok ? '' : '<button type="button" class="subbtn" id="revealBtn">看答案</button>') +
        '<button type="button" class="subbtn" id="resetBtn">重排</button>' +
        fb +
      '</div>';
  }

  function bindSort() {
    card.querySelectorAll('.sortcard').forEach(btn => {
      btn.onclick = () => {
        const s = +btn.dataset.s;
        if (S.pick.indexOf(s) >= 0 || S.pick.length >= list.length) return;
        S.pick.push(s);
        judgeSort();
        beep(S.checked ? (S.ok ? 'ok' : 'bad') : 'tap');
        if (S.ok) { palSay('排对了！这就是程序的顺序', 'happy'); sparks(); }
        else if (S.checked) palSay('有格子放错了，点那个格子拿回来', 'sad');
        syncSort();
      };
    });
    card.querySelectorAll('.slot.on').forEach(sl => {
      sl.onclick = () => {
        if (S.ok) return;
        S.pick.splice(+sl.dataset.k, 1);
        judgeSort();
        beep('tap');
        syncSort();
      };
    });
    if ($('revealBtn')) $('revealBtn').onclick = () => {
      S.pick = list.map((_, k) => k);
      judgeSort();
      beep('ok'); palSay('这就是正确顺序', 'normal');
      syncSort();
    };
    $('resetBtn').onclick = () => {
      S.pick = []; S.checked = false; S.ok = false;
      beep('tap');
      syncSort();
    };
  }

  function syncSort() {
    const box = $('sortBox');
    if (!box) return;
    box.innerHTML = sortBoxHTML();
    bindSort();
  }

  /* ---- 代码填空练习：整段程序里挖掉一行，两选一（手写题库优先，J001–J016 才用自动语法题） ---- */
  const quizAll = quizOf(P);
  const quizRows = quizAll.map((q, qi) => {
    const k = prog.rows.findIndex(r => String(r.c || '').trim() === String(q.at || '').trim());
    return k >= 0 ? { q, k, i: qi } : null;
  }).filter(Boolean);

  if (!PS.quiz || PS.quiz.no !== P.no) {
    PS.quiz = { no: P.no, on: false, i: 0, pick: null, score: 0, fin: false };
  }
  const Q = PS.quiz;
  if (!quizRows.length) Q.on = false;
  const qOn = Q.on && quizRows.length > 0;

  function curQ() { return quizRows[Math.min(Q.i, quizRows.length - 1)]; }

  function quizCodeHTML() {
    const c = curQ();
    const w = codeWidth(prog.rows);
    const answered = Q.pick != null;

    /* 只露到「这一题那一行」为止：下面的行先藏着，免得偷看到后面几题的答案。
       做完（或点过看答案）以后才整段露出来。 */
    let visEnd = c.k;
    quizRows.slice(0, Q.i).forEach(x => { if (x.k > visEnd) visEnd = x.k; });
    if (Q.fin) visEnd = prog.rows.length - 1;

    const shown = prog.rows.slice(0, visEnd + 1).map((r, idx) => {
      const target = idx === c.k;
      const note = rowNote(r);
      const code = (target && !answered && !Q.fin)
        ? '<span class="qblankTxt">▁▁▁ 这一行填什么 ▁▁▁</span>'
        : (r.c ? esc(r.c) : ' ');
      return '<div class="cl' + (target && !answered && !Q.fin ? ' qblank' : '') + '">' +
        '<span class="ln">' + (idx + 1) + '</span>' +
        '<span class="cc" style="min-width:' + w + 'ch">' + code + '</span>' +
        ((note && (!target || answered || Q.fin)) ? '<span class="cn">// ' + esc(note) + '</span>' : '<span class="cn"></span>') +
        '</div>';
    }).join('');

    const rest = prog.rows.length - visEnd - 1;
    return shown + (rest > 0
      ? '<div class="cl qhidden"><span class="ln">…</span>' +
        '<span class="cc">后面还有 ' + rest + ' 行，答完这一题再往下看</span></div>'
      : '');
  }

  function quizBoxHTML() {
    const c = curQ();
    const q = c.q;
    const n = quizRows.length;
    const answered = Q.pick != null;
    const note = rowNote(prog.rows[c.k]);
    const rowStep = prog.rows[c.k].step;

    if (Q.fin) {
      return '<div class="quizbox">' +
        '<div class="quizhd">练习做完了</div>' +
        '<div class="quizscore">答对 ' + Q.score + ' / ' + n + ' 题' +
          (Q.score === n ? '　满分，太棒了！' : (Q.score >= n - 2 ? '　不错，再练一遍就熟了' : '　再练一遍吧')) + '</div>' +
        '<div class="quiznav"><button type="button" class="subbtn" id="quizAgain">再练一遍</button></div>' +
        '</div>';
    }

    const opts = [String(q.right || ''), String(q.wrong || '')];
    const order = seededShuffle([0, 1], seedOf(P.no + '#' + c.i));
    const btns = order.map((oi, kk) => {
      let cls = 'qopt';
      if (answered) cls += (oi === Q.pick ? (oi === 0 ? ' pick-ok' : ' pick-bad') : ' dim');
      return '<button type="button" class="' + cls + '" data-o="' + oi + '"' + (answered ? ' disabled' : '') + '>' +
        '<span class="k">' + 'AB'.charAt(kk) + '</span>' +
        '<span class="qcode">' + esc(opts[oi]) + '</span></button>';
    }).join('');

    const fb = !answered ? '' :
      (Q.pick === 0
        ? '<div class="quizfb ok">✅ <b>对了！</b>' + (q.yes || '') +
          (note ? '<span class="ln">// ' + esc(note) + '</span>' : '') + '</div>'
        : '<div class="quizfb bad">❌ <b>不对。</b>' + (q.no || '') +
          '<span class="ln">正确写法：' + esc(opts[0]) + '</span>' +
          (note ? '<span class="ln">// ' + esc(note) + '</span>' : '') + '</div>');

    return '<div class="quizbox">' +
      '<div class="quizhd">练习 ' + (Q.i + 1) + ' / ' + n + ' · 第 ' + (c.k + 1) + ' 行' +
        (rowStep >= 0 ? '（第 ' + (rowStep + 1) + ' 个子问题写的）' : '') +
        (Q.pick === 0 ? ' · ✅ 答对' : (Q.pick != null ? ' · ❌ 答错' : '')) + '</div>' +
      '<p class="quizq">' + (q.ask || '这一行该写什么？') + '</p>' +
      '<div class="quizopts">' + btns + '</div>' +
      fb +
      (answered ? '' : '<div class="quizhint">先选一个写法，对完答案就能点「下一题」往下走。</div>') +
      '<div class="quiznav">' +
        '<button type="button" class="btn primary" id="quizNext"' + (answered ? '' : ' disabled') + '>' +
          (Q.i + 1 >= n ? '看成绩 →' : '下一题 →') +
        '</button>' +
      '</div>' +
      '</div>';
  }

  function syncQuiz() {
    if ($('quizCode')) $('quizCode').innerHTML = quizCodeHTML();
    if ($('quizSlot')) $('quizSlot').innerHTML = quizBoxHTML();
    bindQuiz();
  }

  function bindQuiz() {
    card.querySelectorAll('.qopt').forEach(btn => {
      btn.onclick = () => {
        if (Q.pick != null) return;
        Q.pick = +btn.dataset.o;
        if (Q.pick === 0) Q.score++;
        beep(Q.pick === 0 ? 'ok' : 'bad');
        palSay(Q.pick === 0 ? '对了！' : '看看为什么不对', Q.pick === 0 ? 'happy' : 'sad');
        if (Q.pick === 0) sparks();
        syncQuiz();
      };
    });
    if ($('quizNext')) $('quizNext').onclick = () => {
      beep('tap');
      if (Q.i + 1 >= quizRows.length) Q.fin = true;
      else { Q.i++; Q.pick = null; }
      syncQuiz();
    };
    if ($('quizAgain')) $('quizAgain').onclick = () => {
      Q.i = 0; Q.pick = null; Q.score = 0; Q.fin = false;
      beep('tap');
      syncQuiz();
    };
  }

  if (qOn) {
    card.innerHTML =
      peekHead(P, '<span class="tag violet">拼起来 · 练习</span>') +
      '<h2>代码填空：这一行该写什么？</h2>' +
      '<p class="sub">程序一行一行往下露：先只看得到这一题那一行，答完再往下看；两个写法里只有一个是对的。</p>' +

      '<div class="codepane">' +
        '<div class="panehd"><span class="phl">到这行为止 <span>第 ' + (curQ().k + 1) + ' 行空着，选完就对答案</span></span></div>' +
        '<div class="codelines codelines-lg" id="quizCode">' + quizCodeHTML() + '</div>' +
      '</div>' +

      '<div id="quizSlot">' + quizBoxHTML() + '</div>' +

      '<div class="row actions">' +
        '<button class="btn ghost" id="quizExit">← 回到拼好的程序</button>' +
        '<button class="btn primary" id="go">拼好了，跑样例 →</button>' +
        '<button class="btn ghost" id="back">← 回到题目列表</button>' +
      '</div>';

    $('quizExit').onclick = () => { Q.on = false; beep('tap'); renderProblem(); };
    $('go').onclick = () => pGo('run', 0);
    $('back').onclick = renderHome;
    mountPeek();
    bindQuiz();
    if (!Q.fin && Q.pick == null) palSay('选一个，看看哪个能过编译', 'normal');
    return;
  }

  card.innerHTML =
    peekHead(P, '<span class="tag violet">拼起来</span>') +
    '<h2>' + list.length + ' 个子问题拼成一个程序</h2>' +
    '<p class="sub">把这几个子问题按顺序做下来，就是这道题的完整写法。</p>' +

    '<div class="sortbox" id="sortBox">' + sortBoxHTML() + '</div>' +

    '<div class="codepane">' +
      codeHead('完整程序', '左边的小方块 = 这一行是第几个子问题写的') +
      '<div class="codelines codelines-lg">' + codeRowsHTML(prog, null, true) + '</div>' +
    '</div>' +

    (hards.length
      ? hards.map((h, k) => hardCombineHTML(h, k, hards.length)).join('')
      : '<div class="combinebox"><h4>🔧 拼起来的整体思路</h4>' +
        (clist ? '<p class="combinelead">细节在每一个子问题里，这里只看大流程。</p>' : '') +
        '<ul class="steplist">' +
          items.map(x => '<li><span class="ico">' + x.icon + '</span><span class="tx">' + x.text + '</span></li>').join('') +
        '</ul>' +
      '</div>') +

    '<div class="row actions">' +
      '<button class="btn ghost" id="prev">← 回去看拆解</button>' +
      (quizRows.length
        ? '<button class="btn quiz" id="quizGo">✏️ 练习 · 代码填空（' + quizRows.length + ' 题）</button>'
        : '') +
      '<button class="btn primary" id="go">拼好了，跑样例 →</button>' +
      '<button class="btn ghost" id="back">← 回到题目列表</button>' +
    '</div>';

  $('prev').onclick = () => pGo('steps', list.length - 1);
  if ($('quizGo')) $('quizGo').onclick = () => {
    Q.on = true;
    if (Q.fin) { Q.i = 0; Q.pick = null; Q.score = 0; Q.fin = false; }
    beep('tap');
    renderProblem();
  };
  $('go').onclick = () => pGo('run', 0);
  $('back').onclick = renderHome;
  mountPeek();
  mountCopy(prog.rows);
  bindSort();
  palSay(S.ok ? '排对了，看看代码' : '先排一排，谁先谁后？', 'normal');
}

/* ------------------------------------------------------------ ④ 跑一遍 */
function renderPRun(P) {
  const prog = assemble(P, stepList(P).length);
  const code = prog.code;

  card.innerHTML =
    peekHead(P, '<span class="tag green">跑样例</span>') +
    '<h2>拿样例跑一遍</h2>' +
    '<p class="sub">输入框里是样例数据，点「▶ 执行」看看输出对不对。</p>' +

    '<div class="runwrap">' +
      '<div class="codepane">' +
        codeHead('程序', '右边灰字：每一行在干什么') +
        '<div class="codelines codelines-lg">' + codeRowsHTML(prog, null, false) + '</div>' +
        '<div class="runfoot">' +
          '<label>输入</label>' +
          '<input id="inp" value="' + esc(PS.input) + '" placeholder="样例输入">' +
          '<button class="subbtn" id="enterBtn">回车 ⏎</button>' +
          '<button class="runbtn" id="runBtn">▶ 执行</button>' +
        '</div>' +
      '</div>' +

      '<div class="consolepane">' +
        '<div class="panehd dark">运行结果 <span class="hdbtns"><button class="mini" id="clearBtn">清空</button></span></div>' +
        '<pre class="console" id="cons"></pre>' +
        '<div id="warnSlot"></div>' +
        '<div class="expect">样例输出应该是：<code>' + esc(P.statement.sampleOut) + '</code></div>' +
      '</div>' +
    '</div>' +

    '<div class="row actions">' +
      '<button class="btn primary" id="go">做完了，收下这道题 →</button>' +
      '<button class="btn ghost" id="back">← 回到题目列表</button>' +
    '</div>';

  function showHint() {
    const cons = $('cons');
    cons.textContent = '还没有运行 —— 点「▶ 执行」看看';
    cons.className = 'console empty';
    $('warnSlot').innerHTML = '';
    $('runBtn').classList.add('blink');
  }

  function runNow() {
    $('runBtn').classList.remove('blink');
    PS.pass = false;
    const r = CPP.run(code, PS.input);
    const cons = $('cons');
    cons.textContent = r.text.length ? r.text : '（没有输出）';
    cons.className = 'console' + (r.error ? ' haserr' : '') + (r.text.length ? '' : ' empty');

    let html = '';
    if (r.error) html += '<div class="runerr">❌ 程序出错：' + esc(r.error) + '</div>';

    const got = r.text.replace(/\s+$/g, '');
    const want = String(P.statement.sampleOut).replace(/\s+$/g, '');
    if (!r.error && got === want) {
      PS.pass = true;
      html += '<div class="fb ok" style="margin-top:8px">✅ <b>和样例一模一样！</b>' +
        '<span class="why">每个子问题都对，拼起来自然就对。</span></div>';
      beep('ok'); sparks(); palSay('对了！和样例一样', 'happy');
    } else if (!r.error) {
      html += '<div class="fb bad" style="margin-top:8px">❌ <b>和样例不一样。</b>样例应该是 <code>' +
        esc(want) + '</code>，你这里是 <code>' + esc(got) + '</code></div>';
      beep('bad');
    }
    $('warnSlot').innerHTML = html;
  }

  $('runBtn').onclick = () => { beep('tap'); runNow(); };
  $('clearBtn').onclick = () => { beep('tap'); showHint(); };
  const inp = $('inp');
  inp.addEventListener('input', () => { PS.input = inp.value; PS.pass = false; });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { PS.input = inp.value; beep('tap'); runNow(); } });
  $('enterBtn').onclick = () => { PS.input = inp.value; beep('tap'); runNow(); };

  /* 复制：屏幕上每一行右边都是 // 注释，复制出来的和看到的一模一样 */
  mountCopy(prog.rows);

  $('go').onclick = () => pGo('done', 0);
  $('back').onclick = renderHome;

  mountPeek();
  showHint();
  palSay('跑到样例就成功了', 'normal');
}

/* ------------------------------------------------------------ ⑤ 完成 */
function renderPDone(P) {
  const list = stepList(P);
  const lineCount = list.reduce((a, s) => a + s.code.length, 0);

  card.innerHTML =
    '<div class="final">' +
      '<span class="tag">' + P.no + ' · 完成</span>' +
      '<div class="big-star">🏅</div>' +
      '<h2>这道题你会了</h2>' +
      '<div class="score">拆成 <b>' + list.length + '</b> 个子问题　·　写了 <b>' + lineCount + '</b> 行代码<br>' +
        '样例：' + (PS.pass ? '跑通了 ✅' : '还没跑（回去跑一下更踏实）') + '</div>' +

      '<div class="recap">' +
        list.map((st, i) =>
          '<div class="rc"><span class="dot" style="background:' + stepColor(i) + '">' + (i + 1) + '</span>' +
          '<span class="rt">' + st.title + '</span></div>').join('') +
      '</div>' +

      '<p class="sub" style="margin-top:14px">' +
        '下次遇到新题，先别急着写代码：<b>读题 → 想清楚分几步 → 每一步写一小段、跑一下 → 拼起来跑样例</b>。' +
      '</p>' +

      '<div class="row" style="justify-content:center;margin-top:18px">' +
        '<button class="btn primary" id="again">再拆一遍</button>' +
        '<button class="btn ghost" id="home">回到题目列表</button>' +
      '</div>' +
    '</div>';

  if (PS.pass) { beep('ok'); sparks(); palSay('太棒了！', 'happy'); }
  else palSay('收下这道题', 'normal');
  $('again').onclick = () => PROBLEM.start(PS.i);
  $('home').onclick = renderHome;
}

function renderOldStmt(P) {
  const s = P.statement;
  card.innerHTML = `
    <span class="tag blue">${P.no} · ${P.difficulty} · 先看题目</span>
    <h2>${P.title}</h2>

    <div class="prob">
      ${(s.body || []).map(x => `<p>${x}</p>`).join('')}
      ${(s.io || []).length ? `<ul class="iolist">${s.io.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
    </div>

    <div class="samples">
      <div class="sample">
        <div class="sh">样例输入</div>
        <pre>${esc(s.sampleIn)}</pre>
      </div>
      <div class="sample">
        <div class="sh">样例输出</div>
        <pre>${esc(s.sampleOut)}</pre>
      </div>
    </div>

    ${s.hint ? `<p class="sub" style="margin-top:10px">💡 ${s.hint}</p>` : ''}

    <div class="row actions">
      <button class="btn primary" id="go">看懂了，抠要点 →</button>
      <button class="btn ghost" id="back">← 回到题目列表</button>
    </div>
  `;
  $('go').onclick = () => pBridge(P, () => pGo('tf', 0));
  $('back').onclick = renderHome;
  palSay('先看清题目要什么', 'normal');
  updateHud();
}


/* ------------------------------------------------------------ ② 抠要点（5 判断题） */
function renderPTF(P) {
  const list = P.points.tf;
  const item = list[PS.q];
  const n = PS.q + 1;

  card.innerHTML = `
    <span class="tag yellow">抠要点 ${n} / ${list.length}</span>
    <h2>这道题，这几个要点你抓住了吗？</h2>
    <div class="qbox"><p>${item.q}</p></div>
    <div class="tf">
      <button class="yes" id="yes">⭕ 对</button>
      <button class="no"  id="no">❌ 错</button>
    </div>
    <div id="fbSlot"></div>
  `;

  const yes = $('yes'), no = $('no');
  function answer(val) {
    if (PS.answered) return;
    PS.answered = true;
    PS.totalQ++;
    yes.disabled = true; no.disabled = true;
    if (val) yes.classList.add('pick-yes'); else no.classList.add('pick-no');

    const right = (val === item.a);
    if (right) { PS.okCount++; beep('ok'); sparks(); palSay('要点抓得准！', 'happy'); }
    else { beep('bad'); palSay('再看一眼题目', 'sad'); }

    $('fbSlot').innerHTML = `
      <div class="fb ${right ? 'ok' : 'bad'}">
        ${right ? '✅ <b>对！</b>' : `❌ <b>不对。</b>正确答案是「${item.a ? '对' : '错'}」`}
        <span class="why">${item.why}</span>
      </div>
      <div class="row">
        <button class="btn primary" id="next">
          ${PS.q < list.length - 1 ? '下一个要点 →' : '要点清楚了，看程序选一选 →'}
        </button>
      </div>
    `;
    $('next').onclick = () => {
      if (PS.q < list.length - 1) { PS.q++; PS.answered = false; renderProblem(); }
      else pGo(P.mc && P.mc.length ? 'mc' : 'parts', 0);
    };
    updateHud();
  }
  yes.onclick = () => answer(true);
  no.onclick = () => answer(false);
  palSay(`第 ${n} 个要点`, 'normal');
  updateHud();
}

/* ------------------------------------------------------------ ②b 选择题（读程序，5 道） */
function renderPMC(P) {
  const list = P.mc || [];
  if (!list.length) return pGo('parts', 0);
  const item = list[PS.q];
  const n = PS.q + 1;
  const keys = ['A', 'B', 'C', 'D'];

  card.innerHTML = `
    <span class="tag pink">选择题 ${n} / ${list.length}</span>
    <h2>读懂这段程序，选一个</h2>
    <div class="qbox"><p>${item.q}</p></div>
    <div class="mc" id="mcBox">
      ${item.opts.map((o, i) => `<button data-i="${i}"><span class="k">${keys[i]}</span><span>${o}</span></button>`).join('')}
    </div>
    <div id="fbSlot"></div>
  `;

  const btns = Array.from(card.querySelectorAll('#mcBox button'));

  function answer(pick) {
    if (PS.answered) return;
    PS.answered = true;
    PS.totalQ++;
    const right = (pick === item.a);
    if (right) { PS.okCount++; beep('ok'); sparks(); palSay('选对了！', 'happy'); }
    else { beep('bad'); palSay('再想想这段代码', 'sad'); }

    btns.forEach((b, i) => {
      b.disabled = true;
      if (i === item.a) b.classList.add('good');
      else if (i === pick) b.classList.add('bad');
    });

    $('fbSlot').innerHTML = `
      <div class="fb ${right ? 'ok' : 'bad'}">
        ${right ? '✅ <b>选对了！</b>' : `❌ <b>选错了。</b>正确答案是 ${keys[item.a]}`}
        <span class="why">${item.why}</span>
      </div>
      <div class="row">
        <button class="btn primary" id="next">
          ${PS.q < list.length - 1 ? '下一题 →' : '读懂了，拆题目 →'}
        </button>
      </div>
    `;
    $('next').onclick = () => {
      if (PS.q < list.length - 1) { PS.q++; PS.answered = false; renderProblem(); }
      else pGo('parts', 0);
    };
  }

  btns.forEach((b, i) => { b.onclick = () => answer(i); });
  palSay(`第 ${n} 题，看清代码`, 'normal');
}

/* ------------------------------------------------------------ ③ 拆子问题 */
function renderPParts(P) {
  const parts = P.parts.list;
  card.innerHTML = `
    <span class="tag blue">拆题目</span>
    <h2>这道题，其实是这几件小事</h2>
    <p class="sub">${P.parts.lead || '把一件事拆成几件小事，每件写一行代码就行。'}</p>

    <div class="partlist">
      ${parts.map((x, i) => `
        <div class="part">
          <span class="pn">${i + 1}</span>
          <span class="pt">${x.text}</span>
        </div>`).join('')}
    </div>

    <div class="row actions">
      <button class="btn primary" id="go">那它们先做哪个？排个序 →</button>
      <button class="btn ghost" id="back">← 回到题目列表</button>
    </div>
  `;
  $('go').onclick = () => {
    PS.order = [];
    PS.orderChecked = false;
    // 打乱（固定一种打乱，重进也不会变）
    const ids = parts.map((_, i) => i);
    PS.pool = ids.slice().sort((a, b) => ((a * 7 + 3) % 5) - ((b * 7 + 3) % 5) || b - a);
    pGo('order', 0);
  };
  $('back').onclick = renderHome;
  palSay('想想先做什么', 'normal');
  updateHud();
}

/* ------------------------------------------------------------ ④ 排序 */
function renderPOrder(P) {
  const parts = P.parts.list;
  const right = P.parts.order || parts.map((_, i) => i);

  // 池子没准备好就补一份（防止从别处跳进来时是空的）
  if (!Array.isArray(PS.pool) || PS.pool.length !== parts.length) {
    PS.pool = parts.map((_, i) => i)
      .sort((a, b) => ((a * 7 + 3) % 5) - ((b * 7 + 3) % 5) || b - a);
  }

  const placed = PS.order.filter(i => i != null);
  const left = PS.pool.filter(i => !placed.includes(i));

  function chip(i, cls) {
    return `<button class="chip ${cls || ''}" data-i="${i}">${parts[i].text}</button>`;
  }

  card.innerHTML = `
    <span class="tag blue">排顺序</span>
    <h2>这几件事，谁先谁后？</h2>
    <p class="sub">按顺序点下面的卡片，点错了可以点上面已经放好的取消。</p>

    <div class="slots" id="slots">
      ${parts.map((_, s) => {
        const i = placed[s];
        return i == null
          ? `<div class="slot empty"><span class="sn">${s + 1}</span><span class="st">点下面选…</span></div>`
          : `<div class="slot"><span class="sn">${s + 1}</span><span class="st">${parts[i].text}</span><button class="drop" data-s="${s}">×</button></div>`;
      }).join('')}
    </div>

    <div class="chiprow" id="pool">
      ${left.map(i => chip(i)).join('') || '<span class="sub" style="margin:0">都放上去了</span>'}
    </div>

    <div class="row actions">
      <button class="btn primary" id="chk"${placed.length === parts.length ? '' : ' disabled'}>检查顺序 ✔</button>
      <button class="btn ghost" id="reset">重排</button>
      <button class="btn ghost" id="back">← 回到题目列表</button>
    </div>
    <div id="fbSlot"></div>
  `;

  card.querySelectorAll('#pool .chip').forEach(b => {
    b.onclick = () => {
      if (PS.order.length >= parts.length) return;
      PS.order.push(+b.dataset.i);
      beep('tap');
      renderProblem();
    };
  });
  card.querySelectorAll('.drop').forEach(b => {
    b.onclick = () => {
      PS.order.splice(+b.dataset.s, 1);
      beep('tap');
      renderProblem();
    };
  });

  $('reset').onclick = () => { PS.order = []; PS.orderChecked = false; renderProblem(); };
  $('back').onclick = renderHome;

  $('chk').onclick = () => {
    const got = PS.order.join(',');
    const want = right.join(',');
    PS.orderChecked = true;
    PS.orderRight = (got === want);
    if (PS.orderRight) { beep('ok'); sparks(); palSay('顺序对了！', 'happy'); }
    else { beep('bad'); palSay('再看看先后', 'sad'); }

    $('fbSlot').innerHTML = `
      <div class="fb ${PS.orderRight ? 'ok' : 'bad'}">
        ${PS.orderRight
          ? '✅ <b>顺序正确！</b>'
          : `❌ <b>顺序不太对。</b>正确顺序是：${right.map((i, k) => (k + 1) + '. ' + parts[i].text).join('　')}`}
        <span class="why">${PS.orderRight ? '先有变量才能读，读进来才能算，算完才能输出。' : '想想：数据是从哪里来的？没有它，后面的活干不了。'}</span>
      </div>
      <div class="row">
        <button class="btn primary" id="next">${PS.orderRight ? '开始一行一行写代码 →' : '再排一次'}</button>
      </div>
    `;
    $('next').onclick = () => {
      if (PS.orderRight) { PS.built = []; pGo('line', 0); }
      else { PS.order = []; renderProblem(); }
    };
  };

  palSay('想想数据的流向', 'normal');
  updateHud();
}

/* ------------------------------------------------------------ ⑤ 一行一行写 */
function renderPLine(P) {
  const step = P.lines[PS.q];
  const part = P.parts.list[step.part] || { text: '' };
  const n = PS.q + 1;
  const total = P.lines.length;
  const finalLine = step.ok ? step.code : (step.fix || step.code);

  card.innerHTML = `
    <span class="tag green">写代码 ${n} / ${total}</span>
    <h2>这一步：${part.text}</h2>
    <p class="sub">现在已经写到这儿了：</p>

    <div class="mini-sofar">
      ${PS.built.length
        ? PS.built.map((x, i) => `<div class="cl"><span class="ln">${i + 1}</span><span class="cc">${esc(x)}</span></div>`).join('')
        : '<div class="cl"><span class="cc" style="color:#9aafbc">（还空着）</span></div>'}
    </div>

    <p style="margin-top:12px;font-weight:800">这一行，准备这么写：</p>
    <div class="candline"><code>${esc(step.code)}</code></div>

    <p style="margin-top:12px;font-weight:800">这样写对吗？</p>
    <div class="tf">
      <button class="yes" id="yes">⭕ 对</button>
      <button class="no"  id="no">❌ 错</button>
    </div>
    <div id="fbSlot"></div>
  `;

  const yes = $('yes'), no = $('no');

  function answer(val) {
    if (PS.answered) return;
    PS.answered = true;
    PS.totalQ++;
    yes.disabled = true; no.disabled = true;
    if (val) yes.classList.add('pick-yes'); else no.classList.add('pick-no');

    const right = (val === step.ok);
    if (right) { PS.okCount++; beep('ok'); sparks(); palSay('这一行对了！', 'happy'); }
    else { beep('bad'); palSay('差一点，看看解释', 'sad'); }

    PS.built.push(finalLine);

    $('fbSlot').innerHTML = `
      <div class="fb ${right ? 'ok' : 'bad'}">
        ${right ? '✅ <b>答对了！</b>' : `❌ <b>不对哦。</b>这一行${step.ok ? '其实是<strong>对的</strong>' : '<strong>写错了</strong>'}`}
        <span class="why">${step.why}</span>
        ${step.ok ? '' : `<span class="why">正确写法：<code>${esc(finalLine.trim())}</code></span>`}
      </div>
      <div class="row">
        <button class="btn primary" id="next">
          ${PS.q < total - 1 ? '下一行 →' : '都写好了，拼起来 →'}
        </button>
      </div>
    `;
    $('next').onclick = () => {
      if (PS.q < total - 1) { PS.q++; PS.answered = false; renderProblem(); }
      else pGo('asm', 0);
    };
    updateHud();
  }

  yes.onclick = () => answer(true);
  no.onclick = () => answer(false);
  palSay(`第 ${n} 行，想想再答`, 'normal');
  updateHud();
}

/* ------------------------------------------------------------ ⑥ 动画拼接 */
function renderPAsm(P) {
  const sk = P.skeleton;
  const rows = [];
  sk.before.forEach(x => rows.push({ c: x.c, note: x.note, fixed: true }));
  PS.built.forEach((c, i) => rows.push({ c, note: P.lines[i].note, fixed: false }));
  sk.after.forEach(x => rows.push({ c: x.c, note: x.note, fixed: true }));

  card.innerHTML = `
    <span class="tag violet">拼起来</span>
    <h2>${PS.built.length} 行代码，装进程序骨架</h2>
    <p class="sub">骨架（头文件、main、return 0）是固定的，你写的三行正好嵌进去。</p>

    <div class="codepane">
      ${codeHead('完整程序', '灰色的是骨架，黄色的是你写的')}
      <div class="codelines">
        ${rows.map((r, i) => `
          <div class="cl ${r.fixed ? '' : 'mine'} ap" style="animation-delay:${(i * 0.16).toFixed(2)}s">
            <span class="ln">${i + 1}</span>
            <span class="cc" style="min-width:${codeWidth(rows)}ch">${r.c ? esc(r.c) : ' '}</span>
            <span class="cn">${r.note ? '// ' + esc(r.note) : ''}</span>
          </div>`).join('')}
      </div>
    </div>

    <div class="row actions">
      <button class="btn primary" id="go">看完整代码和解释 →</button>
      <button class="btn ghost" id="back">← 回到题目列表</button>
    </div>
  `;
  $('go').onclick = () => pGo('code', 0);
  $('back').onclick = renderHome;
  mountCopy(rows);
  palSay('拼好了！', 'happy');
  updateHud();
}

/* ------------------------------------------------------------ ⑦ 完整代码 + 5 页讲解 */
function renderPCode(P) {
  const sk = P.skeleton;
  const rows = [];
  sk.before.forEach(x => rows.push({ c: x.c, note: x.note }));
  PS.built.forEach((c, i) => rows.push({ c, note: (P.lines[i] || {}).note || '' }));
  sk.after.forEach(x => rows.push({ c: x.c, note: x.note }));

  const pages = (P.full && P.full.pages) || [];

  /* 没有分页讲解的老题目：保持原样 */
  if (!pages.length) {
    card.innerHTML = `
      <span class="tag green">完整代码</span>
      <h2>${P.title}：整段代码</h2>

      <div class="codepane">
        ${codeHead('程序', '右边的灰字：这一行在干什么')}
        <div class="codelines">
          ${codeLinesHTML(rows)}
        </div>
      </div>

      <div class="explain">
        ${((P.full && P.full.explain) || []).map(x => `<p>${x}</p>`).join('')}
      </div>

      <div class="row actions">
        <button class="btn primary" id="go">拿样例跑一遍 →</button>
        <button class="btn ghost" id="back">← 回到题目列表</button>
      </div>
    `;
    $('go').onclick = () => pGo('run', 0);
    $('back').onclick = renderHome;
    mountCopy(rows);
    palSay('这段代码你能自己写出来了', 'normal');
    return;
  }

  /* 分页讲解 */
  if (PS.page == null || PS.page >= pages.length) PS.page = Math.max(0, Math.min(PS.page || 0, pages.length - 1));
  const page = pages[PS.page] || { title: '', body: [] };
  const hl = page.hl || [];
  const last = PS.page === pages.length - 1;

  card.innerHTML = `
    <span class="tag green">完整代码 · 讲解 ${PS.page + 1} / ${pages.length}</span>
    <h2>${P.title}：一行一行讲明白</h2>

    <div class="runwrap">
      <div class="codepane">
        ${codeHead('程序', '黄色的是这一页正在讲的行')}
        <div class="codelines">
          ${codeLinesHTML(rows, hl)}
        </div>
      </div>

      <div class="explainpane">
        <div class="panehd dark">讲解 ${PS.page + 1} / ${pages.length}</div>
        <div class="explainbody">
          <h4>${page.title || ''}</h4>
          ${(page.body || []).map(x => `<p>${x}</p>`).join('')}
        </div>
        <div class="pager">
          <button class="btn ghost" id="prevPg"${PS.page === 0 ? ' disabled' : ''}>← 上一页</button>
          <span class="dots">${pages.map((_, i) => `<i class="${i === PS.page ? 'on' : ''}"></i>`).join('')}</span>
          <button class="btn primary" id="nextPg">${last ? '去跑样例 →' : '下一页 →'}</button>
        </div>
      </div>
    </div>

    <div class="row actions">
      <button class="btn ghost" id="back">← 回到题目列表</button>
    </div>
  `;

  $('prevPg').onclick = () => { if (PS.page > 0) { PS.page--; beep('tap'); renderProblem(); } };
  $('nextPg').onclick = () => {
    beep('tap');
    if (last) pGo('run', 0);
    else { PS.page++; renderProblem(); }
  };
  $('back').onclick = renderHome;
  mountCopy(rows);
  palSay(`第 ${PS.page + 1} 页`, 'normal');
}

/* ------------------------------------------------------------ ⑧ 跑一遍 */
function renderOldRun(P) {
  const sk = P.skeleton;
  const src = [];
  sk.before.forEach(x => src.push(x.c));
  PS.built.forEach(c => src.push(c));
  sk.after.forEach(x => src.push(x.c));
  const code = src.join('\n');
  const rows = src.map(c => ({ c }));

  card.innerHTML = `
    <span class="tag green">运行</span>
    <h2>拿样例跑一遍</h2>
    <p class="sub">输入框里是样例数据，点「▶ 执行」看看输出对不对。</p>

    <div class="runwrap">
      <div class="codepane">
        ${codeHead('程序', '就是你刚拼出来的那段')}
        <div class="codelines">
          ${codeLinesHTML(rows)}
        </div>
        <div class="runfoot">
          <label>输入</label>
          <input id="inp" value="${esc(PS.input)}" placeholder="样例输入">
          <button class="subbtn" id="enterBtn">回车 ⏎</button>
          <button class="runbtn" id="runBtn">▶ 执行</button>
        </div>
      </div>

      <div class="consolepane">
        <div class="panehd dark">运行结果 <span class="hdbtns"><button class="mini" id="clearBtn">清空</button></span></div>
        <pre class="console" id="cons"></pre>
        <div id="warnSlot"></div>
        <div class="expect">样例输出应该是：<code>${esc(P.statement.sampleOut)}</code></div>
      </div>
    </div>

    <div class="row actions">
      <button class="btn primary" id="go">做完了，收下这道题 →</button>
      <button class="btn ghost" id="back">← 回到题目列表</button>
    </div>
  `;

  function showHint() {
    const cons = $('cons');
    cons.textContent = '还没有运行 —— 点「▶ 执行」看看';
    cons.className = 'console empty';
    $('warnSlot').innerHTML = '';
    $('runBtn').classList.add('blink');
  }

  function runNow() {
    $('runBtn').classList.remove('blink');
    const r = CPP.run(code, PS.input);
    const cons = $('cons');
    cons.textContent = r.text.length ? r.text : '（没有输出）';
    cons.className = 'console' + (r.error ? ' haserr' : '') + (r.text.length ? '' : ' empty');

    let html = '';
    if (r.error) html += `<div class="runerr">❌ 程序出错：${esc(r.error)}</div>`;
    if (r.warnings && r.warnings.length) html += `<div class="runwarn">⚠ ${esc(r.warnings.join('；'))}</div>`;

    const got = r.text.replace(/\s+$/g, '');
    const want = String(P.statement.sampleOut).replace(/\s+$/g, '');
    if (!r.error && got === want) {
      html += `<div class="fb ok" style="margin-top:8px">✅ <b>和样例一模一样！</b><span class="why">这道题的核心就是：读进来 → 算一下 → 输出。</span></div>`;
      beep('ok'); sparks(); palSay('对了！和样例一样', 'happy');
    } else if (!r.error) {
      html += `<div class="fb bad" style="margin-top:8px">❌ <b>和样例不一样。</b>样例应该是 <code>${esc(want)}</code>，你这里是 <code>${esc(got)}</code></div>`;
    }
    $('warnSlot').innerHTML = html;
  }

  $('runBtn').onclick = () => { beep('tap'); runNow(); };
  $('clearBtn').onclick = () => { beep('tap'); showHint(); };
  const inp = $('inp');
  function submit() { PS.input = inp.value; beep('tap'); runNow(); }
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
  $('enterBtn').onclick = submit;

  $('go').onclick = () => pGo('done', 0);
  $('back').onclick = renderHome;
  mountCopy(rows);

  showHint();
  palSay('跑到样例就成功了', 'normal');
  updateHud();
}

/* ------------------------------------------------------------ ⑨ 完成 */
function renderOldDone(P) {
  const acc = PS.totalQ ? Math.round(PS.okCount / PS.totalQ * 100) : 100;
  card.innerHTML = `
    <div class="final">
      <span class="tag">${P.no} · 完成</span>
      <div class="big-star">🏅</div>
      <h2>这道题你会了</h2>
      <div class="score">
        判断做对　${PS.okCount} / ${PS.totalQ}　（${acc}%）<br>
        代码　${PS.built.length} 行 · 一次跑通
      </div>
      <p class="sub" style="margin-top:14px">
        下次遇到「读两个数、输出点什么」的题，就是这三步：<b>准备变量 → 读进来 → 算并输出</b>。
      </p>
      <div class="row" style="justify-content:center;margin-top:20px">
        <button class="btn primary" id="again">再做一遍</button>
        <button class="btn ghost" id="home">回到题目列表</button>
      </div>
    </div>
  `;
  if (acc >= 80) { beep('ok'); sparks(); palSay('太棒了！', 'happy'); }
  else palSay('再过一遍就熟了', 'normal');
  $('again').onclick = () => PROBLEM.start(PS.i);
  $('home').onclick = renderHome;
  updateHud();
}

function ensureBuilt(P) {
  if (!Array.isArray(PS.built) || PS.built.length !== (P.lines || []).length) {
    PS.built = (P.lines || []).map(l => (l.ok ? l.code : (l.fix || l.code)));
  }
}


/* 键盘：拆题时 ← → 翻子问题 */
document.addEventListener('keydown', e => {
  if (state.screen !== 'play' || PS.phase !== 'steps') return;
  if (e.key === 'ArrowRight' && $('nextStep')) { e.preventDefault(); $('nextStep').click(); }
  if (e.key === 'ArrowLeft' && $('prevStep')) { e.preventDefault(); $('prevStep').click(); }
});

/* 顶栏那个「跳过这一步」 */
(function bindSkip() {
  const b = document.getElementById('btnSkipP');
  if (b) b.onclick = pSkip;
})();
