/* 近似重复检查：找出「换了个词、其实同一句」的模板腔
   用法：node _dup.js [阈值，默认 4]
*/
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const DATA = path.join(ROOT, 'js', 'data');
const TH = Number(process.argv[2] || 4);

const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);

const items = [];   // {key, where, text}
for (let i = 1; i <= 51; i++) {
  const f = path.join(DATA, 'lesson' + String(i).padStart(2, '0') + '.js');
  try { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f }); } catch (e) { continue; }
  const L = ctx['LESSON_' + String(i).padStart(2, '0')];
  if (!L) continue;
  const pages = (L.teach && L.teach.pages) || [];
  const prog = Math.ceil(i / 2);   // 同一个作品的两课里，第 1 页的「地图卡片」本来就会重复
  pages.forEach((pg, k) => {
    const at = `课${i} 页${k + 1}`;
    if (pg.lead) items.push({ key: '导语', where: at, prog, text: pg.lead });
    (pg.p || []).forEach((t, j) => items.push({ key: '讲解', where: at + ` 段${j + 1}`, prog, text: t }));
    (pg.list || []).forEach((it, j) => items.push({
      key: '列表', where: at + ` 列表${j + 1}`, prog, text: (it.t || '') + '｜' + (it.d || '')
    }));
    (pg.kv || []).forEach((r, j) => items.push({
      // k 是固定的四个标签，只比对说明文字
      key: '词条' + (r.k || j), where: at + ` 词条${j + 1}`, prog, text: r.v || ''
    }));
    (pg.code || []).forEach((s, j) => {
      items.push({ key: '代码名', where: at + ` 代码${j + 1}`, prog, text: s.name || '' });
      (s.points || []).forEach((p, m) => items.push({
        key: '要点', where: at + ` 代码${j + 1} 要点${m + 1}`, prog, text: p
      }));
    });
    if (pg.tip) items.push({ key: 'tip', where: at, prog, text: pg.tip });
  });
  (L.tf || []).forEach((q, k) => items.push({ key: '判断why', where: `课${i} 判断${k + 1}`, prog, text: q.why || '' }));
  (L.mc || []).forEach((q, k) => items.push({ key: '选择why', where: `课${i} 选择${k + 1}`, prog, text: q.why || '' }));
  (L.fill || []).forEach((q, k) => items.push({ key: '填空hint', where: `课${i} 填空${k + 1}`, prog, text: q.hint || '' }));
}

/* 取开头若干字做「指纹」 */
function fp(s) {
  const t = String(s).replace(/[\s，。、！？；：""''（）()「」《》0-9]/g, '');
  return t.slice(0, 16);
}

const groups = new Map();
items.forEach(it => {
  if (!it.text || it.text.length < 10) return;
  const k = it.key + '|' + fp(it.text);
  if (!groups.has(k)) groups.set(k, []);
  groups.get(k).push(it);
});

const bad = [...groups.entries()]
  .filter(([, v]) => new Set(v.map(x => x.prog)).size >= TH)
  .sort((a, b) => b[1].length - a[1].length);

if (!bad.length) {
  console.log(`✓ 没有跨 ${TH} 个作品的近似重复`);
  process.exit(0);
}
console.log(`发现 ${bad.length} 组近似重复（同一开头出现在 ≥${TH} 个作品里）：\n`);
bad.slice(0, 40).forEach(([k, v]) => {
  console.log(`[${v.length} 次] ${k.split('|')[0]}：${v[0].text.slice(0, 46)}`);
  console.log('    ' + v.slice(0, 8).map(x => x.where).join('、') + (v.length > 8 ? ' …' : ''));
});
