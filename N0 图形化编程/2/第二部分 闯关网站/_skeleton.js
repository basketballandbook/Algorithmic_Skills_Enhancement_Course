/* v2 骨架审计：核对 51 课是不是都照第 1 课那套来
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
for (let i = 1; i <= 51; i++) {
  const f = path.join(DATA, 'lesson' + String(i).padStart(2, '0') + '.js');
  vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
  const L = ctx['LESSON_' + String(i).padStart(2, '0')];
  const tag = `课${i}`;
  titles.push(`${String(i).padStart(2)} ${L.title}　｜${L.desc}`);

  const pg = L.teach.pages;
  if (pg.length !== 5) fail(`${tag} 页数 ${pg.length}`);
  if (!L.decomp || !L.decomp.items || L.decomp.items.length !== 3) fail(`${tag} decomp 不是 3 条`);

  /* 第 1 页 */
  const p1 = pg[0];
  if (!p1.lead) fail(`${tag} 第1页缺 lead`);
  if (p1.play) { /* ok */ } else fail(`${tag} 第1页缺 play`);
  if (!Array.isArray(p1.list) || p1.list.length !== 3) fail(`${tag} 第1页 list 不是 3 条`);
  else {
    const ons = p1.list.filter(x => x.on).length;
    if (ons !== 1) fail(`${tag} 第1页「本课」标记 ${ons} 个`);
    p1.list.forEach((x, j) => {
      if (!x.e) fail(`${tag} 第1页第${j + 1}条缺表情`);
      if (!x.c) fail(`${tag} 第1页第${j + 1}条缺配色`);
    });
    const want = ['①', '②', '③'];
    p1.list.forEach((x, j) => { if (x.k !== want[j]) fail(`${tag} 第1页第${j + 1}条编号是「${x.k}」`); });
  }

  /* 第 2 页：四行固定标签 + 表情 + 配色 */
  const p2 = pg[1];
  if (!Array.isArray(p2.kv) || p2.kv.length !== 4) fail(`${tag} 第2页 kv 不是 4 行`);
  else {
    p2.kv.forEach((r, j) => {
      if (r.k !== KV_KEYS[j]) fail(`${tag} 第2页第${j + 1}行标签是「${r.k}」，应为「${KV_KEYS[j]}」`);
      if (r.e !== KV_E[j]) fail(`${tag} 第2页「${r.k}」表情是 ${r.e}，应为 ${KV_E[j]}`);
      if (r.c !== KV_C[j]) fail(`${tag} 第2页「${r.k}」配色是 ${r.c}，应为 ${KV_C[j]}`);
    });
  }

  /* 第 3~5 页：各一块代码，各 3 条要点；第 5 页要有「改一改」 */
  [2, 3, 4].forEach(k => {
    const page = pg[k];
    if (!Array.isArray(page.code) || page.code.length !== 1) {
      fail(`${tag} 第${k + 1}页 code 不是 1 块`);
      return;
    }
    const s = page.code[0];
    if (!s.blocks || !s.blocks.length) fail(`${tag} 第${k + 1}页没有积木图`);
    if (!s.points || s.points.length !== 3) fail(`${tag} 第${k + 1}页要点 ${(s.points || []).length} 条`);
  });
  const p5 = pg[4];
  if (!Array.isArray(p5.list) || p5.list.length !== 3) fail(`${tag} 第5页没有 3 条「改一改」`);

  /* 兼容旧版：v2 课不该再用 p 段落 */
  pg.forEach((p, k) => { if (p.p) fail(`${tag} 第${k + 1}页还在用 p 段落`); });

  /* 页标题格式 */
  const t = [pg[0].t, pg[1].t, pg[2].t, pg[3].t, pg[4].t];
  if (!/代码一/.test(t[2])) fail(`${tag} 第3页标题没有「代码一」：${t[2]}`);
  if (!/代码二/.test(t[3])) fail(`${tag} 第4页标题没有「代码二」：${t[3]}`);
  if (!/代码三/.test(t[4])) fail(`${tag} 第5页标题没有「代码三」：${t[4]}`);

  /* 课程标题格式 */
  const want = ['第①块', '第②块', '第③块'][(i - 1) % 3];
  if (!L.title.startsWith(want)) fail(`${tag} 标题应以「${want}」开头，实际「${L.title}」`);
}

console.log(titles.join('\n'));
console.log(bad ? `\n✗ ${bad} 处与第 1 课的骨架不一致` : '\n✓ 51 课骨架完全一致');
process.exit(bad ? 1 : 0);
