/* ============================================================
   _gloss/apply.js —— 把「📖 里面的词」写回 js/data
   用法：node _gloss/apply.js [--dry]
   ============================================================ */
const fs = require('fs');
const path = require('path');
const { single } = require('./check.js');

const ROOT = path.join(__dirname, '..');
const DATA = path.join(ROOT, 'js', 'data');
const IN = path.join(__dirname, 'in');
const OUT = path.join(__dirname, 'out');
const DRY = process.argv.indexOf('--dry') >= 0;

const files = fs.readdirSync(DATA).filter(f => /^problems?_.*\.js$/.test(f)).sort();
const byNo = new Map();
const fileObjects = new Map();

files.forEach(f => {
  const win = {};
  new Function('window', fs.readFileSync(path.join(DATA, f), 'utf8'))(win);
  const list = [];
  Object.keys(win).filter(k => /^PROBLEM_/.test(k)).forEach(k => {
    const P = win[k];
    if (!P || !P.no) return;
    byNo.set(P.no, { file: f, obj: P, varName: k });
    list.push({ varName: k, no: P.no });
  });
  fileObjects.set(f, list);
});

let added = 0, entries = 0;
const skipped = [];
const touched = new Set();

(fs.existsSync(OUT) ? fs.readdirSync(OUT).filter(f => /^batch_\d+\.json$/.test(f)).sort() : []).forEach(of => {
  const inFile = path.join(IN, of);
  if (!fs.existsSync(inFile)) return;
  let outData;
  try { outData = JSON.parse(fs.readFileSync(path.join(OUT, of), 'utf8')); } catch (e) { skipped.push(of + '：JSON 坏'); return; }
  const inData = JSON.parse(fs.readFileSync(inFile, 'utf8'));

  (outData.problems || []).forEach(op => {
    const src = (inData.problems || []).find(x => x.no === op.no);
    const hit = byNo.get(op.no);
    if (!src || !hit) { skipped.push(of + ' ' + op.no + '：找不到'); return; }
    const r = single(src, op);
    if (r.errors.length) { skipped.push(of + ' ' + op.no + '：' + r.errors.slice(0, 2).join('；')); return; }

    if (op.glossary.length) {
      hit.obj.statement.glossary = op.glossary.map(g => ({ term: g.term, text: g.text, example: g.example }));
      touched.add(hit.file);
      added++;
      entries += op.glossary.length;
    } else if (hit.obj.statement.glossary) {
      delete hit.obj.statement.glossary;
      touched.add(hit.file);
    }
  });
});

function replaceObjectLiteral(src, varName, objText) {
  const at = src.indexOf('window.' + varName + ' = ');
  if (at < 0) return null;
  const braceStart = src.indexOf('{', at);
  let depth = 0, i = braceStart, inStr = false, esc = false;
  for (; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') { inStr = true; continue; }
    if (ch === '{') depth++;
    else if (ch === '}') { depth--; if (depth === 0) break; }
  }
  if (depth !== 0) return null;
  return src.slice(0, braceStart) + objText + src.slice(i + 1);
}

let written = 0;
if (!DRY) {
  touched.forEach(f => {
    let src = fs.readFileSync(path.join(DATA, f), 'utf8');
    fileObjects.get(f).forEach(item => {
      const hit = byNo.get(item.no);
      if (!hit) return;
      const next = replaceObjectLiteral(src, item.varName, JSON.stringify(hit.obj, null, 2));
      if (next == null) return;
      src = next;
    });
    fs.writeFileSync(path.join(DATA, f), src, 'utf8');
    written++;
  });
}

console.log((DRY ? '【只校验】' : '【已写回】') + ' 给 ' + added + ' 道题加了 ' + entries + ' 条概念，动了 ' + touched.size + ' 个文件' + (DRY ? '' : '，写回 ' + written + ' 个'));
if (skipped.length) {
  console.log('！跳过 ' + skipped.length + ' 条：');
  skipped.slice(0, 20).forEach(s => console.log('   ' + s));
}
