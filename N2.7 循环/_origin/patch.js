/* ============================================================
   N2.7 循环 / _origin/patch.js
   把「改编前的原题」（N3 里的原题）挂到每道题的 statement.origin 上
   用法：node _origin/patch.js
   ============================================================ */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DATA = path.join(ROOT, 'js', 'data');
const N3 = path.join(ROOT, '..', 'N3 c++循环', 'problems');

/* N3 原题：id → 题目对象 */
const orig = new Map();
fs.readdirSync(N3).filter(f => /^batch\d+\.json$/.test(f)).forEach(f => {
  const b = JSON.parse(fs.readFileSync(path.join(N3, f), 'utf8'));
  (b.problems || []).forEach(p => { if (p && p.id) orig.set(p.id, p); });
});
console.log('读到 N3 原题 ' + orig.size + ' 道');

/* N2.7 题目 */
const win = {};
const files = fs.readdirSync(DATA).filter(f => /^problems_n\d\.js$/.test(f));
files.forEach(f => { new Function('window', fs.readFileSync(path.join(DATA, f), 'utf8'))(win); });
const problems = Object.keys(win).filter(k => /^PROBLEM_/.test(k)).map(k => win[k]);

let hit = 0, miss = [];
problems.forEach(P => {
  const o = orig.get(P.n3id);
  if (!o) { miss.push(P.no + '(' + (P.n3id || '无 n3id') + ')'); return; }
  const lines = o.lines || {};
  P.statement.origin = {
    from: 'N3 · ' + o.id + ' · 原难度 ' + (o.diff || '未知'),
    body: lines.statement || [],
    io: lines.io || [],
    sample: lines.sample || []
  };
  hit++;
});
console.log('挂上原题 ' + hit + ' 道' + (miss.length ? '，缺 ' + miss.length + '：' + miss.slice(0, 6).join('、') : ''));

/* 写回：按组重写 4 个文件 */
const FILE_OF = { loop1: 'problems_n1.js', loop2: 'problems_n2.js', loop3: 'problems_n3.js', loop4: 'problems_n4.js' };
const TITLE_OF = {
  loop1: '第 1 组 · 循环入门（边读边算）',
  loop2: '第 2 组 · 计数与统计',
  loop3: '第 3 组 · 嵌套与图形',
  loop4: '第 4 组 · 数组与综合'
};
const byGroup = { loop1: [], loop2: [], loop3: [], loop4: [] };
problems.forEach(P => { const g = FILE_OF[P.group] ? P.group : 'loop1'; byGroup[g].push(P); });
Object.keys(byGroup).forEach(g => byGroup[g].sort((a, b) => String(a.no).localeCompare(String(b.no))));
Object.keys(FILE_OF).forEach(g => {
  const body = byGroup[g].map(P => 'window.PROBLEM_' + P.no + ' = ' + JSON.stringify(P, null, 2) + ';\n').join('\n');
  fs.writeFileSync(path.join(DATA, FILE_OF[g]), '/* N2.7 循环 · ' + TITLE_OF[g] + ' · 共 ' + byGroup[g].length + ' 道 */\n\n' + body, 'utf8');
});
console.log('已写回 4 个数据文件');
