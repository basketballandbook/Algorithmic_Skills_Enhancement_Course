/* ============================================================
   _gloss/dump.js —— 概念解释（📖 里面的词）批次
   每批 10 道，给：题面、样例、程序、子问题标题
   用法：node _gloss/dump.js
   ============================================================ */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DATA = path.join(ROOT, 'js', 'data');
const IN = path.join(__dirname, 'in');
const BATCH = 10;

const win = {};
fs.readdirSync(DATA).filter(f => /^problems?_.*\.js$/.test(f)).forEach(f => {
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
      const code = (P.skeleton.before || []).map(x => x.c)
        .concat(...P.steps.map(st => (st.code || []).map(x => x.c)))
        .concat((P.skeleton.after || []).map(x => x.c)).join('\n');
      let out = '';
      try { out = CPP.run(code, String(s.sampleIn || '')).text; } catch (e) { }
      return {
        no: P.no,
        title: P.title,
        group: P.group || 'seq1',
        statement: { body: s.body || [], io: s.io || [], sampleIn: s.sampleIn || '', sampleOut: s.sampleOut || '', hint: s.hint || '' },
        steps: P.steps.map(st => st.title),
        program: code,
        programOutput: out,
        hasGlossary: !!(s.glossary && s.glossary.length)
      };
    })
  };
  const file = 'batch_' + id + '.json';
  fs.writeFileSync(path.join(IN, file), JSON.stringify(data, null, 2), 'utf8');
  batches.push({ batch: id, file: 'in/' + file, problems: slice.map(p => p.no), size: JSON.stringify(data).length });
}
fs.writeFileSync(path.join(__dirname, 'batches.json'), JSON.stringify(batches, null, 2), 'utf8');
console.log('共 ' + problems.length + ' 道题，切成 ' + batches.length + ' 批，每批最多 ' + BATCH + ' 道；最大一批 ' + Math.max.apply(null, batches.map(b => b.size)) + ' 字符');
