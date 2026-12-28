/* ============================================================
   N2.7 循环 / _deep2/apply.js —— 写回三遍打磨结果（steps + hard）
   用法：node _deep2/apply.js [--dry]
   ============================================================ */
const fs = require('fs');
const path = require('path');
const { single } = require('./check.js');

const ROOT = path.join(__dirname, '..');
const DATA = path.join(ROOT, 'js', 'data');
const IN = path.join(__dirname, 'in');
const OUT = path.join(__dirname, 'out');
const DRY = process.argv.indexOf('--dry') >= 0;

const FILE_OF = { loop1: 'problems_n1.js', loop2: 'problems_n2.js', loop3: 'problems_n3.js', loop4: 'problems_n4.js' };
const TITLE_OF = {
  loop1: '第 1 组 · 循环入门（边读边算）',
  loop2: '第 2 组 · 计数与统计',
  loop3: '第 3 组 · 嵌套与图形',
  loop4: '第 4 组 · 数组与综合'
};

const map = new Map();
fs.readdirSync(DATA).filter(f => /^problems_n\d\.js$/.test(f)).forEach(f => {
  const win = {};
  new Function('window', fs.readFileSync(path.join(DATA, f), 'utf8'))(win);
  Object.keys(win).filter(k => /^PROBLEM_/.test(k)).forEach(k => { if (win[k] && win[k].no) map.set(win[k].no, win[k]); });
});

let done = 0, delta = 0;
const skipped = [];

(fs.existsSync(OUT) ? fs.readdirSync(OUT).filter(f => /^batch_\d+\.json$/.test(f)).sort() : []).forEach(of => {
  const inFile = path.join(IN, of);
  if (!fs.existsSync(inFile)) return;
  let outData;
  try { outData = JSON.parse(fs.readFileSync(path.join(OUT, of), 'utf8')); } catch (e) { skipped.push(of + '：JSON 坏'); return; }
  const inData = JSON.parse(fs.readFileSync(inFile, 'utf8'));

  (outData.problems || []).forEach(op => {
    const src = (inData.problems || []).find(x => x.no === op.no);
    const P = map.get(op.no);
    if (!src || !P) { skipped.push(of + ' ' + op.no + '：找不到'); return; }
    const r = single(src, op);
    if (r.errors.length) { skipped.push(of + ' ' + op.no + '：' + r.errors.slice(0, 2).join('；')); return; }

    const before = P.steps.length;
    P.steps = op.steps.map(s => ({
      title: s.title,
      lead: s.lead,
      trace: s.trace,
      icon: s.icon || (s.list[0] && s.list[0].icon) || '📌',
      list: s.list.map(x => ({ icon: x.icon, text: x.text })),
      code: s.code.map(x => ({ c: x.c, note: x.note })),
      after: s.after,
      think: s.think.map(x => ({ q: x.q, a: x.a })),
      gotcha: s.gotcha
    }));
    delta += P.steps.length - before;
    P.combine = Object.assign({}, P.combine || {}, {
      hard: op.hard.map(h => ({
        title: h.title, lead: h.lead,
        list: h.list.map(x => ({ icon: x.icon, text: x.text })),
        demo: h.demo.map(d => ({ at: d.at, ok: d.ok, state: d.state })),
        tip: h.tip
      }))
    });
    done++;
  });
});

const byGroup = { loop1: [], loop2: [], loop3: [], loop4: [] };
map.forEach(P => { const g = FILE_OF[P.group] ? P.group : 'loop1'; byGroup[g].push(P); });
Object.keys(byGroup).forEach(g => byGroup[g].sort((a, b) => String(a.no).localeCompare(String(b.no))));

if (!DRY) {
  Object.keys(FILE_OF).forEach(g => {
    const body = byGroup[g].map(P => 'window.PROBLEM_' + P.no + ' = ' + JSON.stringify(P, null, 2) + ';\n').join('\n');
    fs.writeFileSync(path.join(DATA, FILE_OF[g]), '/* N2.7 循环 · ' + TITLE_OF[g] + ' · 共 ' + byGroup[g].length + ' 道 */\n\n' + body, 'utf8');
  });
}

console.log((DRY ? '【只校验】' : '【已写回】') + ' 打磨 ' + done + ' 道（步数变化 ' + (delta >= 0 ? '+' : '') + delta + '）；' +
  Object.keys(byGroup).map(g => g + ' ' + byGroup[g].length).join(' · '));
if (skipped.length) {
  console.log('！跳过 ' + skipped.length + ' 条：');
  skipped.slice(0, 20).forEach(s => console.log('   ' + s));
}
