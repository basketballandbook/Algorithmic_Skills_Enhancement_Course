/* ============================================================
   N2.7 循环 / _build/pick.js
   从 N3 的 233 道题里挑出「N2 没有的 124 道」，按代码形态分成 4 组，
   重新编号 N001…，并切成批次给改写用。

   用法：node _build/pick.js
   ============================================================ */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const N3 = path.join(ROOT, '..', 'N3 c++循环', 'problems');
const N2DATA = path.join(ROOT, '..', 'N2 C++闯关', 'js', 'data');
const IN = path.join(__dirname, 'in');
const BATCH = 4;

/* ---------- N2 已有的题名（用来去重） ---------- */
const norm = s => String(s || '').replace(/^\[[^\]]*\]\s*/, '').replace(/\s+/g, '').trim();
const n2Titles = new Set();
const win2 = {};
fs.readdirSync(N2DATA).filter(f => /^problems?_.*\.js$/.test(f)).forEach(f => {
  try { new Function('window', fs.readFileSync(path.join(N2DATA, f), 'utf8'))(win2); } catch (e) {}
});
Object.keys(win2).filter(k => /^PROBLEM_/.test(k)).forEach(k => { if (win2[k] && win2[k].title) n2Titles.add(norm(win2[k].title)); });

/* ---------- N3 全部题目 ---------- */
const all = [];
fs.readdirSync(N3).filter(f => /^batch\d+\.json$/.test(f)).sort().forEach(f => {
  const b = JSON.parse(fs.readFileSync(path.join(N3, f), 'utf8'));
  (b.problems || []).forEach(p => all.push(p));
});

const unique = all.filter(p => !n2Titles.has(norm(p.title)));

/* ---------- 按代码形态分组 ---------- */
const codeText = p => (p.code || []).map(c => (c.lines || []).join('\n')).join('\n');

function groupOf(p) {
  const code = codeText(p);
  const loopLines = (code.match(/\b(for|while)\s*\(/g) || []).length;
  const hasArray = /\[\s*[A-Za-z_0-9]/.test(code);
  const hasNested = /for\s*\([^)]*\)\s*\{[\s\S]*?for\s*\(/.test(code) || loopLines >= 2;

  if (hasArray) return 'loop4';
  if (hasNested) return 'loop3';
  if (/\bif\s*\(/.test(code)) return 'loop2';
  return 'loop1';
}

const groups = { loop1: [], loop2: [], loop3: [], loop4: [] };
unique.forEach(p => groups[groupOf(p)].push(p));
Object.keys(groups).forEach(k => groups[k].sort((a, b) => String(a.id).localeCompare(String(b.id))));

/* ---------- 编号 ---------- */
const order = ['loop1', 'loop2', 'loop3', 'loop4'];
let n = 0;
const numbered = [];
order.forEach(g => groups[g].forEach(p => {
  n++;
  numbered.push({ n3id: p.id, no: 'N' + String(n).padStart(3, '0'), group: g, src: p });
}));
console.log('N3 共 ' + all.length + ' 道，去掉和 N2 同名 ' + (all.length - unique.length) + ' 道，剩 ' + unique.length + ' 道');
console.log('分组：loop1 ' + groups.loop1.length + ' · loop2 ' + groups.loop2.length +
  ' · loop3 ' + groups.loop3.length + ' · loop4 ' + groups.loop4.length);

/* ---------- 切批次 ---------- */
if (!fs.existsSync(IN)) fs.mkdirSync(IN, { recursive: true });
fs.readdirSync(IN).forEach(f => fs.unlinkSync(path.join(IN, f)));

const batches = [];
for (let i = 0; i < numbered.length; i += BATCH) {
  const slice = numbered.slice(i, i + BATCH);
  const id = String(batches.length + 1).padStart(3, '0');
  const data = {
    batch: id,
    problems: slice.map(({ n3id, no, group, src }) => ({
      no,
      group,
      n3id,
      title: src.title,
      diff: src.diff || '',
      statement: {
        text: (src.lines && src.lines.statement) || [],
        io: (src.lines && src.lines.io) || [],
        sample: (src.lines && src.lines.sample) || []
      },
      code: (src.code || []).map(c => ({ tag: c.tag, lines: c.lines, note: c.note })),
      codeText: codeText(src)
    }))
  };
  const file = 'batch_' + id + '.json';
  fs.writeFileSync(path.join(IN, file), JSON.stringify(data, null, 2), 'utf8');
  batches.push({ batch: id, file: 'in/' + file, problems: slice.map(x => x.no + '(' + x.n3id + ')'), size: JSON.stringify(data).length });
}
fs.writeFileSync(path.join(__dirname, 'batches.json'), JSON.stringify(batches, null, 2), 'utf8');
console.log('切成 ' + batches.length + ' 批，每批最多 ' + BATCH + ' 道；最大一批 ' + Math.max.apply(null, batches.map(b => b.size)) + ' 字符');
