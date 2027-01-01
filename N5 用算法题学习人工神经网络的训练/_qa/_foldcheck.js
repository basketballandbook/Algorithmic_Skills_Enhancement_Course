// 离线渲染校验：把 stage.html 的脚本在 node 里跑一遍，检查卡片是否默认折叠
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dir = 'F:\\python class\\正式课程\\N5 用算法理解ai';
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');

// —— 最小 DOM 桩 ——
const nodes = {};
function makeEl(id) {
  const el = {
    id, innerHTML: '', textContent: '',
    _listeners: {},
    addEventListener(t, f) { this._listeners[t] = f; },
    querySelector() { return null; },
    classList: { add() {}, remove() {}, contains() { return false; }, toggle() { return true; } }
  };
  return el;
}
['emoji', 'title', 'sub', 'tabs', 'intro', 'body', 'foot', 'nav'].forEach(id => { nodes[id] = makeEl(id); });

const sandbox = {
  console,
  document: {
    title: '',
    getElementById: id => nodes[id] || makeEl(id),
    querySelectorAll: () => [],
    addEventListener() {},
  },
  location: { search: '?n=' + (process.argv[2] || '1') },
  URLSearchParams,
  setTimeout,
  window: {},
};
sandbox.window = sandbox;                 // 页面脚本里用 window.STAGE_PY 等
vm.createContext(sandbox);

// data 前置
vm.runInContext('var STAGE_DATA = {}; var STAGE_PY = {}; var STAGE_PROB = {};', sandbox);
vm.runInContext(read('stages.js') + '\n; this.STAGES = STAGES;', sandbox);
const jsFiles = sub => fs.readdirSync(path.join(dir, sub))
  .filter(f => f.endsWith('.js') && fs.statSync(path.join(dir, sub, f)).isFile());
for (const f of jsFiles('stagesdata')) vm.runInContext(read('stagesdata/' + f), sandbox);
for (const f of jsFiles('stagespy')) vm.runInContext(read('stagespy/' + f), sandbox);
for (const f of jsFiles('stagesprobs')) vm.runInContext(read('stagesprobs/' + f), sandbox);

// 跑页面里的那段脚本（最后一个 inline script）
const html = read('stage.html');
const blocks = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const page = blocks[blocks.length - 1];
vm.runInContext(page, sandbox);

const out = nodes.body.innerHTML;
const cards = (out.match(/class="tech collapsed"/g) || []).length;
const hints = (out.match(/class="hint">点一下展开</g) || []).length;
const techAll = (out.match(/class="tech/g) || []).length;
const firstCard = (out.match(/<div class="tech collapsed">[\s\S]{0,220}/) || [''])[0];
console.log('第 1 环渲染：卡片总数 =', techAll, ' 默认折叠 =', cards, ' 展开提示 =', hints);
console.log('首张卡片段：\n' + firstCard.replace(/></g, '>\n<').split('\n').slice(0, 8).join('\n'));
console.log('body 长度 =', out.length);

// —— 模拟点击：收着时点卡片 → 应展开；展开后点标题行 → 应收起 ——
const click = nodes.body._listeners.click;
if (!click) { console.log('✗ 没找到 body 的点击监听'); process.exit(1); }

function fakeCard(open) {
  const cls = new Set(open ? ['tech'] : ['tech', 'collapsed']);
  const hint = { textContent: open ? '点一下收起' : '点一下展开' };
  const card = {
    classList: {
      contains: c => cls.has(c),
      add: c => cls.add(c),
      remove: c => cls.delete(c),
      toggle: c => (cls.has(c) ? (cls.delete(c), false) : (cls.add(c), true)),
    },
    querySelector: sel => (sel === '.th .hint' ? hint : null),
  };
  const th = {};
  const target = {
    closest: sel => (sel === '.tech' ? card : (sel === '.th' ? th : null)),
  };
  return { card, th, target, cls, hint };
}

// 场景 1：折叠状态点卡片空白处 → 展开
let a = fakeCard(false);
click({ target: a.target });
console.log('折叠→点击：还会折叠吗 =', a.cls.has('collapsed'), ' 提示 =', a.hint.textContent);

// 场景 2：展开后点标题行 → 收起
let b = fakeCard(true);
click({ target: b.target });
console.log('展开→点标题：变成折叠 =', b.cls.has('collapsed'), ' 提示 =', b.hint.textContent);

// 场景 3：展开后点正文（不是标题行）→ 不收起
let c = fakeCard(true);
const bodyTarget = { closest: sel => (sel === '.tech' ? c.card : null) };
click({ target: bodyTarget });
console.log('展开→点正文：保持展开 =', !c.cls.has('collapsed'));
