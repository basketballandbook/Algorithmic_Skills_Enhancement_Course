/* 图形化编程1 冒烟测试：假 DOM 跑引擎
   · 11 课 ×（讲解每一页 + 判断/选择/填空/结算）都渲染一遍
   · 检查讲解页的「可爱卡片」数量，确认每页的段落都在
   用法：node _smoke.js
*/
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function el(id) {
  return {
    id: id || '', innerHTML: '', textContent: '',
    style: new Proxy({}, { get: () => '', set: () => true }), dataset: {},
    classList: { add() {}, remove() {}, contains() { return false; }, toggle() {} },
    querySelector: () => null, querySelectorAll: () => [],
    appendChild() {}, remove() {}, addEventListener() {}, removeEventListener() {},
    focus() {}, select() {}, click() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 320, height: 200 }),
    offsetWidth: 100, setAttribute() {}, getAttribute() { return null; }
  };
}
const cache = {};
const ctx = {
  console, innerWidth: 1280, innerHeight: 800, devicePixelRatio: 1,
  location: { hash: '' }, performance: { now: () => Date.now() },
  requestAnimationFrame: () => 0, cancelAnimationFrame: () => {},
  setTimeout: () => 0, clearTimeout: () => {},
  addEventListener() {}, removeEventListener() {},
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  document: {
    getElementById(id) { return cache[id] || (cache[id] = el(id)); },
    createElement() { return el(); }, createElementNS() { return el(); },
    querySelectorAll() { return []; }, querySelector() { return null; },
    body: el('body'), addEventListener() {}, removeEventListener() {}
  }
};
ctx.window = ctx; ctx.global = ctx;
vm.createContext(ctx);

const ROOT = __dirname;
const FILES = ['js/animals.js', 'js/blocks.js', 'js/demo.js', 'js/concept.js', 'js/metaphor.js'];
for (let i = 1; i <= 11; i++) FILES.push('js/data/lesson' + String(i).padStart(2, '0') + '.js');
FILES.push('js/app.js');
let bad = 0;
FILES.forEach(f => {
  try { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }); }
  catch (e) { console.log('✗ 载入 ' + f + '：' + e.message); bad++; }
});

const Q = ctx.QUEST;
if (!Q) { console.log('✗ QUEST 没挂上'); process.exit(1); }

let renders = 0, cards = 0;
for (let i = 0; i < 11; i++) {
  const L = Q.lessons[i];
  try {
    Q.goto(i, 'teach');
    renders++;
    for (let p = 1; p <= L.teach.pages.length; p++) {
      const h = cache['stage'].innerHTML;
      const ul = (h.match(/<ul class="plc">[\s\S]*?<\/ul>/) || [''])[0];
      const n = (ul.match(/<li class="c-/g) || []).length;
      cards += n;
      if (L.teach.pages[p - 1].p && L.teach.pages[p - 1].p.length && n < L.teach.pages[p - 1].p.length) {
        console.log(`✗ 课${i + 1} 第${p}页卡片 ${n} 张，少于段落数 ${L.teach.pages[p - 1].p.length}`);
        bad++;
      }
      if (p < L.teach.pages.length) { cache['next'].onclick(); renders++; }
    }
  } catch (e) { console.log(`✗ 课${i + 1} 讲解：${e.message}`); bad++; }

  for (const ph of ['tf', 'mc', 'fill', 'result']) {
    try { Q.goto(i, ph); renders++; }
    catch (e) { console.log(`✗ 课${i + 1} ${ph}：${e.message}`); bad++; }
  }
}
console.log(`\n渲染 ${renders} 次 / ${cards} 张讲解卡片，错误 ${bad} 个`);
process.exit(bad ? 1 : 0);
