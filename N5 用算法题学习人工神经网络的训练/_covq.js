/* _covq.js —— 配题覆盖率报告：每个技巧是否都有算法题
 * 用法: node _covq.js [环节号]  （不给参数 = 7 环全查）
 */
const fs = require('fs');
const path = require('path');

const HERE = __dirname;
global.window = global;
global.STAGE_DATA = {};
global.__STAGE_EXTRA = {};

function loadJS(p) {
  if (!fs.existsSync(p)) return;
  new Function('window', fs.readFileSync(p, 'utf8'))(global);
}

const only = process.argv[2] ? Number(process.argv[2]) : 0;
const stages = only ? [only] : [1, 2, 3, 4, 5, 6, 7];
for (const n of stages) {
  loadJS(path.join(HERE, 'stagesdata', 's' + n + '.js'));
  loadJS(path.join(HERE, 'stagesdata', 's' + n + 'b.js'));
}

let totalTech = 0, totalProb = 0;
for (const n of stages) {
  const d = window.STAGE_DATA[n] || { groups: [] };
  const groups = d.groups.concat(window.__STAGE_EXTRA[n] || []);
  const items = groups.flatMap((g) => g.items);
  const techNos = items.map((i) => i.n).sort((a, b) => a - b);
  const maxNo = techNos.length ? Math.max(...techNos) : 0;

  const srcPath = path.join(HERE, 'stagesprobs', 'src', n + '.json');
  const probs = fs.existsSync(srcPath) ? JSON.parse(fs.readFileSync(srcPath, 'utf8')) : {};
  const probNos = Object.keys(probs).map(Number);

  const missing = techNos.filter((n) => !probs[n]);
  const extra = probNos.filter((x) => !techNos.includes(x));
  // 技巧号本身不存在于原数据的空洞（例：第 3 环 #50–61 因原数据重复组缺失）
  const holes = [];
  for (let i = 1; i <= maxNo; i++) if (!techNos.includes(i)) holes.push(i);

  totalTech += techNos.length;
  totalProb += probNos.length;
  console.log(`环${n}: 技巧 ${techNos.length} 个（#${techNos[0]}–#${maxNo}）| 已配题 ${probNos.length}/${techNos.length}` +
    (missing.length ? `\n   缺题: ${missing.join(',')}` : ' ✅ 全部配齐') +
    (holes.length ? `\n   原数据无此技巧号: ${holes.join(',')}` : '') +
    (extra.length ? `\n   ⚠ 多余题号: ${extra.join(',')}` : ''));
}
if (!only) console.log(`\n合计：技巧 ${totalTech}，已配题 ${totalProb}，还差 ${totalTech - totalProb}`);
