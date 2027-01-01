/* 骨架审计（图形化编程4 · 鱼缸 + 运动的小球）：核对 22 课是不是都照 lesson01/02 那套五页骨架来
   用法：node _skeleton.js
*/
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const DATA = path.join(ROOT, 'js', 'data');
const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);

const KV_KEYS = ['怎么玩', '它负责什么', '用到哪些积木', '做对了长什么样'];
const KV_E = ['🎮', '🎯', '🧱', '✅'];
const KV_C = ['mint', 'sky', 'sun', 'pink'];

let bad = 0;
const fail = m => { console.log('  ✗ ' + m); bad++; };
const titles = [];

for (let i = 1; i <= 22; i++) {
  const f = path.join(DATA, 'lesson' + String(i).padStart(2, '0') + '.js');
  vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
  const L = ctx['LESSON_' + String(i).padStart(2, '0')];
  const tag = `课${i}`;
  titles.push(`${String(i).padStart(2)} ${L.title}　｜${L.desc}`);

  const pg = L.teach.pages;
  if (pg.length !== 5) fail(`${tag} 页数 ${pg.length}`);
  if (!L.decomp || !L.decomp.items || L.decomp.items.length !== 2) fail(`${tag} decomp 不是 2 条`);

  const p1 = pg[0];
  if (!p1.lead) fail(`${tag} 第1页缺 lead`);
  if (p1.play) fail(`${tag} 这一册不该有 play`);
  if (!Array.isArray(p1.list) || p1.list.length !== 2) fail(`${tag} 第1页 list 不是 2 条`);
  else {
    if (p1.list.filter(x => x.on).length !== 1) fail(`${tag} 第1页「本课」标记不是 1 个`);
    const want = ['①', '②'];
    p1.list.forEach((x, j) => {
      if (x.k !== want[j]) fail(`${tag} 第1页第${j + 1}条编号是「${x.k}」`);
      if (!x.e) fail(`${tag} 第1页第${j + 1}条缺表情`);
      if (!x.c) fail(`${tag} 第1页第${j + 1}条缺配色`);
    });
  }

  const p2 = pg[1];
  if (!Array.isArray(p2.kv) || p2.kv.length !== 4) fail(`${tag} 第2页 kv 不是 4 行`);
  else p2.kv.forEach((r, j) => {
    if (r.k !== KV_KEYS[j]) fail(`${tag} 第2页第${j + 1}行标签「${r.k}」，应为「${KV_KEYS[j]}」`);
    if (r.e !== KV_E[j]) fail(`${tag} 第2页「${r.k}」表情 ${r.e}，应为 ${KV_E[j]}`);
    if (r.c !== KV_C[j]) fail(`${tag} 第2页「${r.k}」配色 ${r.c}，应为 ${KV_C[j]}`);
  });

  [2, 3, 4].forEach(k => {
    const page = pg[k];
    if (!Array.isArray(page.code) || page.code.length !== 1) { fail(`${tag} 第${k + 1}页 code 不是 1 块`); return; }
    const s = page.code[0];
    if (!s.blocks || !s.blocks.length) fail(`${tag} 第${k + 1}页没有积木图`);
    if (!s.points || s.points.length !== 3) fail(`${tag} 第${k + 1}页要点 ${(s.points || []).length} 条`);
  });
  if (!Array.isArray(pg[4].list) || pg[4].list.length !== 3) fail(`${tag} 第5页没有 3 条「改一改」`);
  pg.forEach((p, k) => { if (p.p) fail(`${tag} 第${k + 1}页还在用 p 段落`); });

  const want = ['第①块', '第②块'][(i - 1) % 2];
  const half = (i % 2 === 1) ? '（上）' : '（下）';
  if (!L.title.endsWith(half)) fail(`${tag} 课程名应以「${half}」结尾，实际「${L.title}」`);
  if (!L.desc.startsWith(want + '：')) fail(`${tag} 副标题应以「${want}：」开头，实际「${L.desc}」`);
}

console.log(titles.join('\n'));
console.log(bad ? `\n✗ ${bad} 处与样板不一致` : '\n✓ 22 课骨架完全一致');
process.exit(bad ? 1 : 0);
