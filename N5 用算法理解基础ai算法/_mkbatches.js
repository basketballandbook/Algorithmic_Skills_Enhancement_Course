// 生成论文详解的批次输入：_deep_batches/b{起}-{止}.json
// 每个批次 10 篇，内容 = 该篇在 papersdata 里的原始记录（事实底稿）
const fs = require('fs');
const path = require('path');

const files = ['papersdata.js', 'papersdata2.js', 'papersdata3.js', 'papersdata4.js',
               'papersdata5.js', 'papersdata6.js', 'papersdata7.js', 'papersdata8.js',
               'papersdata9.js', 'papersdata10.js', 'papersdata11.js', 'papersdata12.js'];

const all = new Function(files.map(f => fs.readFileSync(f, 'utf8')).join('\n') + '\nreturn PAPERS;')();
const byId = new Map(all.map(p => [p.id, p]));

const dir = path.join(__dirname, '_deep_batches');
fs.mkdirSync(dir, { recursive: true });
for (const f of fs.readdirSync(dir)) fs.unlinkSync(path.join(dir, f));

// id=1 已有 golden sample，从 2 开始切
const START = 2, END = 300, SIZE = 10;
let made = 0;
for (let s = START; s <= END; s += SIZE) {
  const e = Math.min(s + SIZE - 1, END);
  const items = [];
  for (let i = s; i <= e; i++) {
    const p = byId.get(i);
    if (!p) { console.error('缺少 id ' + i); process.exit(1); }
    items.push({
      id: p.id, title: p.title, en: p.en, year: p.year, from: p.from,
      claim: p.claim,
      stages: p.stages.map(x => ({ n: x.n, tag: x.tag, txt: x.txt }))
    });
  }
  fs.writeFileSync(path.join(dir, 'b' + s + '-' + e + '.json'),
    JSON.stringify(items, null, 1), 'utf8');
  made++;
}
console.log('生成批次 ' + made + ' 个，覆盖 id ' + START + '–' + END);
console.log('每个批次文件示例: b' + START + '-' + (START + SIZE - 1) + '.json');
