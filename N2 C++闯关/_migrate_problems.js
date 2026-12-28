/* ============================================================
   _migrate_problems.js  ——  把老九步题目数据转成「子问题拆解」

   用法（在 N2 C++闯关 目录下）：
     node _migrate_problems.js

   做的事：
     · 已经有 steps 的题（J010）原样保留
     · 老格式（points / parts / lines）的题，按代码顺序切成 2~4 个子问题
     · 每个子问题补 3 个「想一想」（从原来的要点判断题里挑最相关的 3 条）
     · 拼起来只保留大流程 3 条
     · 删掉 points / mc / parts / lines / full.pages，只留新格式需要的字段

   标准见 _修改标准.md；校验：
     node _check_problems.js / _check_problem_ui.js
   ============================================================ */
const fs = require('fs');
const path = require('path');
const CPP = require(path.join(__dirname, 'js', 'cpp.js'));

const DATA = path.join(__dirname, 'js', 'data');

/* ---------- 小工具 ---------- */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function plain(s) {
  return String(s).replace(/<[^>]*>/g, '').replace(/&[a-z]+;/g, 'x');
}

function bigrams(s) {
  const t = plain(s).replace(/\s+/g, '');
  const set = new Set();
  for (let i = 0; i < t.length - 1; i++) set.add(t.slice(i, i + 2));
  return set;
}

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

/* 给整个子问题挑一个图标：跳过「只是个变量」的行 */
function stepIcon(lines) {
  let best = '';
  lines.forEach(l => {
    const ic = lineIcon(l.code);
    if (!best && ic !== '📦' && ic !== '🔹' && ic !== '🧱' && ic !== '📤') best = ic;
  });
  return best || (lines.length ? lineIcon(lines[0].code) : '📌');
}

/* ---------- 把 lines 按代码顺序切成块（块一定在深度 0 结束） ---------- */
function chunksOf(lines) {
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
  return chunks;
}

/* 只有一块时，尽量在顶层断开，保证至少有 2 个子问题 */
function forceTwo(chunks, lines) {
  if (chunks.length >= 2) return chunks;
  let depth = 0;
  const cuts = [];
  lines.forEach((l, i) => {
    if (depth === 0 && i > 0) cuts.push(i);
    depth += braceDelta(l.code);
  });
  if (!cuts.length) return chunks;
  const mid = cuts[Math.floor(cuts.length / 2)];
  return [
    { pid: chunks[0].pid, lines: lines.slice(0, mid), half: 1 },
    { pid: chunks[0].pid, lines: lines.slice(mid), half: 2 }
  ];
}

/* ---------- 每个子问题 3 个想一想：先问这个子问题自己的代码，再问跑出来的样子 ---------- */
function pickThink(P, stepText, lines, after) {
  const out = [];
  const used = {};

  /* 先问第一行和最后一行：一头一尾，正好是「准备」和「结果」 */
  const idxs = lines.length >= 2 ? [0, lines.length - 1] : [0];
  idxs.forEach(i => {
    const l = lines[i];
    if (!l) return;
    const src = String(l.code).trim();
    if (l.ok === false) {
      out.push({
        q: '<code>' + esc(src) + '</code> 这样写行不行？',
        a: '不行。' + l.why + ' 正确写法：<code>' + esc(String(l.fix || l.code).trim()) + '</code>。'
      });
    } else {
      out.push({
        q: '<code>' + esc(src) + '</code> 这一行在做什么？',
        a: (l.note ? l.note + '。' : '') + l.why
      });
    }
    used[out[out.length - 1].q] = true;
  });

  /* 再问一句「跑出来是什么样」 */
  if (out.length < 3) {
    out.push({
      q: '这个子问题跑完，屏幕上是什么？',
      a: after || '跑一下这个子问题，屏幕上就会出现它的输出。'
    });
  }

  /* 还不够 3 个，用要点判断题里最相关的一条补 */
  if (out.length < 3) {
    const tf = (P.points && P.points.tf) || [];
    const b = bigrams(stepText);
    const scored = tf.map((t, i) => {
      const grams = Array.from(bigrams(t.q + ' ' + t.why));
      let s = 0;
      grams.forEach(g => { if (b.has(g)) s++; });
      return { t, i, s };
    });
    scored.sort((x, y) => (y.s - x.s) || (x.i - y.i));
    if (scored[0] && scored[0].s > 0) {
      const t = scored[0].t;
      out.push({ q: '这句话对吗：' + t.q, a: (t.a ? '对。' : '错。') + t.why });
    }
  }

  /* 最后还没满，就问「跳过会怎样」 */
  if (out.length < 3) {
    out.push({
      q: '如果跳过这个子问题，会怎样？',
      a: '后面的子问题就少了这一步准备好的东西，拼起来可能跑不通。'
    });
  }

  return out.slice(0, 3);
}

/* ---------- 老题 → 新格式 ---------- */
function convert(P) {
  const parts = (P.parts && P.parts.list) || [];
  const lines = P.lines || [];
  let chunks = forceTwo(chunksOf(lines), lines);

  let seenOut = false;
  const steps = chunks.map((ch, idx) => {
    const pids = [];
    ch.lines.forEach(l => { if (pids.indexOf(l.part) < 0) pids.push(l.part); });
    const texts = pids.map(id => ((parts[id] || {}).text || '')).filter(Boolean);
    let title = texts[0] || ('第 ' + (idx + 1) + ' 个子问题');
    if (ch.half) title += ch.half === 1 ? '（前半）' : '（后半）';
    if (title.length > 30) title = title.slice(0, 30) + '…';

    const code = ch.lines.map(l => ({
      c: l.ok === false ? (l.fix || l.code) : l.code,
      note: l.note || ''
    }));

    if (ch.lines.some(l => /cout\s*<<|printf\s*\(/.test(String(l.code)))) seenOut = true;
    const afterText = seenOut ? '' : '到这个子问题为止，程序还不会输出，屏幕空着是正常的。';

    const list = [];
    if (texts.length === 1) {
      list.push({ icon: '🎯', text: '这个子问题只做一件事：<b>' + title + '</b>。' });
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

    /* 只有一行代码的子问题，补一句「跑完是什么样」，避免列表太单薄 */
    if (list.length < 3) {
      list.push({ icon: '👀', text: afterText || '跑一下这个子问题，看看屏幕上的变化。' });
    }

    const stepText = texts.join(' ') + ' ' + ch.lines.map(l => l.why + ' ' + srcNote(l)).join(' ');

    return {
      title,
      lead: texts.length === 1 ? ('这个子问题只做一件事：' + texts[0] + '。') : '',
      list,
      icon: stepIcon(ch.lines),
      code,
      after: afterText,
      think: pickThink(P, stepText, ch.lines, afterText),
      gotcha: ''
    };
  });

  const flow = steps.map((s, i) => '第 ' + (i + 1) + ' 个子问题 ' + s.title).join(' → ');
  const combine = {
    list: [
      { icon: '🧩', text: flow },
      { icon: '🔗', text: '每个子问题只写自己那一段，按这个顺序放进 <code>main</code> 里，就是完整程序。' },
      { icon: '🚦', text: '前一个子问题准备好的东西正好给下一个子问题用，顺序换了就跑不通。' }
    ]
  };

  const full0 = P.full || {};
  const pages = full0.pages || [];
  let explain = Array.isArray(full0.explain) ? full0.explain.slice() : [];
  if (!explain.length && pages.length) {
    explain = pages.slice(0, 3).map(pg => ((pg.title ? pg.title + '：' : '') + (pg.body || []).join(' ')));
  }
  if (!explain.length) explain = ['整段程序把每个子问题的代码按顺序拼起来，读数据、算结果、再输出。'];

  return {
    no: P.no,
    title: P.title,
    difficulty: P.difficulty,
    group: P.group,
    scene: P.scene,
    featured: P.featured,
    statement: P.statement,
    steps,
    combine,
    skeleton: P.skeleton,
    full: {
      input: full0.input != null ? full0.input : P.statement.sampleIn,
      explain
    }
  };
}

function srcNote(l) { return l.note || ''; }

/* ---------- 走一遍所有数据文件 ---------- */
const files = fs.readdirSync(DATA)
  .filter(f => /^problems?_.*\.js$/.test(f))
  .sort();

let total = 0;
let converted = 0;
let errors = [];

files.forEach(f => {
  const src = fs.readFileSync(path.join(DATA, f), 'utf8');
  const win = {};
  try {
    new Function('window', src)(win);
  } catch (e) {
    errors.push(f + ' 解析失败：' + e.message);
    return;
  }
  const keys = Object.keys(win).filter(k => /^PROBLEM_/.test(k));
  const blocks = [];
  keys.forEach(k => {
    const P = win[k];
    total++;
    let Q;
    if (Array.isArray(P.steps) && P.steps.length) {
      Q = P;                        // 已经是新格式（J010）
    } else {
      Q = convert(P);               // 老九步 → 子问题
      converted++;
    }
    /* 简单校验：拼出来的代码要跑得通、输出对得上 */
    const rows = [];
    (Q.skeleton.before || []).forEach(x => rows.push(x.c));
    (Q.steps || []).forEach(st => (st.code || []).forEach(x => rows.push(x.c)));
    (Q.skeleton.after || []).forEach(x => rows.push(x.c));
    const code = rows.join('\n');
    const input = (Q.full && Q.full.input != null) ? Q.full.input : Q.statement.sampleIn;
    const r = CPP.run(code, input);
    if (r.error) errors.push(Q.no + ' 跑不通：' + r.error);
    else {
      const got = String(r.text).replace(/\s+$/, '');
      const want = String(Q.statement.sampleOut).replace(/\s+$/, '');
      if (got !== want) errors.push(Q.no + ' 样例不对：期望「' + want + '」，实际「' + got + '」');
    }
    blocks.push('window.' + k + ' = ' + JSON.stringify(Q, null, 2) + ';');
  });
  fs.writeFileSync(path.join(DATA, f),
    '/* 由 _migrate_problems.js 自动转换：老九步 → 子问题拆解 */\n\n' + blocks.join('\n\n') + '\n',
    'utf8');
});

console.log('共 ' + total + ' 道题，转换 ' + converted + ' 道，保留新格式 ' + (total - converted) + ' 道');
if (errors.length) {
  console.log('有 ' + errors.length + ' 个问题：');
  errors.slice(0, 30).forEach(e => console.log('  ✗ ' + e));
  process.exit(1);
} else {
  console.log('全部拼起来跑通样例 ✅');
}
