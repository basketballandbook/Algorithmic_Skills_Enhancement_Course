/* ============================================================
   N2.7 循环 / _deep2/dump.js —— 三遍打磨的批次（每批 3 道）
   用法：node _deep2/dump.js
   ============================================================ */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DATA = path.join(ROOT, 'js', 'data');
const IN = path.join(__dirname, 'in');
const BATCH = 3;

const win = {};
fs.readdirSync(DATA).filter(f => /^problems_n\d\.js$/.test(f)).forEach(f => {
  new Function('window', fs.readFileSync(path.join(DATA, f), 'utf8'))(win);
});
const CPP = require(path.join(ROOT, 'js', 'cpp.js'));

const problems = Object.keys(win).filter(k => /^PROBLEM_/.test(k)).map(k => win[k])
  .filter(p => p && p.no && p.statement && p.steps)
  .sort((a, b) => String(a.no).localeCompare(String(b.no)));

if (!fs.existsSync(IN)) fs.mkdirSync(IN, { recursive: true });
fs.readdirSync(IN).forEach(f => fs.unlinkSync(path.join(IN, f)));

const batches = [];
for (let i = 0; i < problems.length; i += BATCH) {
  const slice = problems.slice(i, i + BATCH);
  const id = String(batches.length + 1).padStart(3, '0');
  const data = {
    batch: id,
    problems: slice.map(P => {
      const s = P.statement;
      const rows = [];
      (P.skeleton.before || []).forEach(x => rows.push(x.c));
      P.steps.forEach(st => (st.code || []).forEach(x => rows.push(typeof x === 'string' ? x : x.c)));
      (P.skeleton.after || []).forEach(x => rows.push(x.c));
      const code = rows.join('\n');
      let out = '';
      try { out = CPP.run(code, String(s.sampleIn || '')).text; } catch (e) { }
      const stepsCode = P.steps.reduce((n, st) => n + (st.code || []).filter(x => String((typeof x === 'string' ? x : x.c) || '').trim()).length, 0);
      return {
        no: P.no,
        title: P.title,
        group: P.group || 'loop1',
        statement: { body: s.body || [], io: s.io || [], sampleIn: s.sampleIn || '', sampleOut: s.sampleOut || '', hint: s.hint || '' },
        codeLines: stepsCode,
        program: rows.filter(x => String(x).trim()).map((c, k) => String(k + 1).padStart(2, ' ') + ' | ' + c).join('\n'),
        skeleton: P.skeleton,
        programOutput: out,
        steps: P.steps.map((st, k) => ({
          title: st.title,
          lead: st.lead || '',
          trace: st.trace || '',
          list: (st.list || []).map(x => ({ icon: x.icon || '', text: x.text || '' })),
          code: (st.code || []).map(x => ({ c: (typeof x === 'string' ? x : x.c), note: (typeof x === 'string' ? '' : (x.note || '')) })),
          after: st.after || '',
          think: (st.think || []).map(x => ({ q: x.q || '', a: x.a || '' })),
          gotcha: st.gotcha || ''
        })),
        hard: (P.combine && P.combine.hard) ? (Array.isArray(P.combine.hard) ? P.combine.hard : [P.combine.hard]) : []
      };
    })
  };
  const file = 'batch_' + id + '.json';
  fs.writeFileSync(path.join(IN, file), JSON.stringify(data, null, 2), 'utf8');
  batches.push({ batch: id, file: 'in/' + file, problems: slice.map(p => p.no), size: JSON.stringify(data).length });
}
fs.writeFileSync(path.join(__dirname, 'batches.json'), JSON.stringify(batches, null, 2), 'utf8');
console.log('共 ' + problems.length + ' 道题，切成 ' + batches.length + ' 批，每批最多 ' + BATCH + ' 道；最大一批 ' + Math.max.apply(null, batches.map(b => b.size)) + ' 字符');
