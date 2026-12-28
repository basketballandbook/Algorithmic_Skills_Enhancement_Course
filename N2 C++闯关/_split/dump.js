/* ============================================================
   _split/dump.js —— 找出「按执行过程拆」的题（输入 → 算 → 输出），重新按方法拆

   入选条件（任一）：
     · 2 步，且第一步只有读入
     · 3 步以上，但只有 1 个「方法步」，其余是纯读入 / 纯输出
   用法：node _split/dump.js
   ============================================================ */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DATA = path.join(ROOT, 'js', 'data');
const IN = path.join(__dirname, 'in');
const BATCH = 4;

const win = {};
fs.readdirSync(DATA).filter(f => /^problems?_.*\.js$/.test(f)).forEach(f => {
  new Function('window', fs.readFileSync(path.join(DATA, f), 'utf8'))(win);
});
const CPP = require(path.join(ROOT, 'js', 'cpp.js'));

const problems = Object.keys(win).filter(k => /^PROBLEM_/.test(k)).map(k => win[k])
  .filter(p => p && p.no && p.steps && p.statement)
  .sort((a, b) => String(a.no).localeCompare(String(b.no)));

function kind(s) {
  const c = (s.code || []).map(x => (typeof x === 'string' ? x : x.c)).join('\n');
  const loop = /for\s*\(|while\s*\(/.test(c);
  const iff = /if\s*\(/.test(c);
  const read = /cin\s*>>/.test(c);
  const write = /cout\s*<</.test(c);
  const calc = /[+\-*\/%]/.test(c.replace(/"(\\.|[^"\\])*"/g, '""'));
  if (read && !write && !loop && !iff) return 'input';
  if (write && !read && !loop && !iff && !calc) return 'output';
  return 'work';
}

const picked = problems.filter(P => {
  const codeLines0 = P.steps.reduce((n, st) => n + (st.code || []).filter(x => String((typeof x === 'string' ? x : x.c) || '').trim()).length, 0);
  if (codeLines0 < 6) return false;   // 太短的题天生就是「读入+输出」，不折腾
  const kinds = P.steps.map(kind);
  const works = kinds.filter(k => k === 'work').length;
  if (P.steps.length === 2 && kinds[0] === 'input') return true;
  if (P.steps.length >= 3 && works <= 1) return true;
  return false;
});

if (!fs.existsSync(IN)) fs.mkdirSync(IN, { recursive: true });
fs.readdirSync(IN).forEach(f => fs.unlinkSync(path.join(IN, f)));

const batches = [];
for (let i = 0; i < picked.length; i += BATCH) {
  const slice = picked.slice(i, i + BATCH);
  const id = String(batches.length + 1).padStart(3, '0');
  const data = {
    batch: id,
    problems: slice.map(P => {
      const s = P.statement;
      const lines = [];
      (P.skeleton.before || []).forEach(x => lines.push({ c: x.c, from: 'skeleton' }));
      P.steps.forEach((st, k) => (st.code || []).forEach(x => lines.push({ c: (typeof x === 'string' ? x : x.c), from: 'step' + (k + 1), note: (typeof x === 'string' ? '' : (x.note || '')) })));
      (P.skeleton.after || []).forEach(x => lines.push({ c: x.c, from: 'skeleton' }));
      const code = lines.map(x => x.c).join('\n');
      let out = '';
      try { out = CPP.run(code, String(s.sampleIn || '')).text; } catch (e) { }
      return {
        no: P.no,
        title: P.title,
        group: P.group || 'seq1',
        statement: { body: s.body || [], io: s.io || [], sampleIn: s.sampleIn || '', sampleOut: s.sampleOut || '' },
        program: code,
        programOutput: out,
        steps: P.steps.map((st, k) => ({
          title: st.title, lead: st.lead || '', kinds: kind(st),
          code: (st.code || []).map(x => ({ c: (typeof x === 'string' ? x : x.c), note: (typeof x === 'string' ? '' : (x.note || '')) }))
        })),
        skeleton: P.skeleton,
        combine: P.combine || {}
      };
    })
  };
  const file = 'batch_' + id + '.json';
  fs.writeFileSync(path.join(IN, file), JSON.stringify(data, null, 2), 'utf8');
  batches.push({ batch: id, file: 'in/' + file, problems: slice.map(p => p.no), size: JSON.stringify(data).length });
}
fs.writeFileSync(path.join(__dirname, 'batches.json'), JSON.stringify(batches, null, 2), 'utf8');
console.log('入选 ' + picked.length + ' 道（2 步=输入+其余，或只 1 个方法步），切成 ' + batches.length + ' 批，每批最多 ' + BATCH + ' 道');
console.log('最大一批 ' + Math.max.apply(null, batches.map(b => b.size)) + ' 字符');

