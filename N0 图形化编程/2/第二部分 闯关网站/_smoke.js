/* 无浏览器冒烟测试：用假 DOM 把 app.js 跑起来，
   51 课 ×（讲解每一页 + 判断/选择/填空/结算），确认不抛错
   用法：node _smoke.js
*/
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function el(id) {
  return {
    id: id || '',
    innerHTML: '',
    textContent: '',
    style: new Proxy({}, { get: () => '', set: () => true }),
    dataset: {},
    classList: { add() {}, remove() {}, contains() { return false; }, toggle() {} },
    querySelector: () => null,
    querySelectorAll: () => [],
    appendChild() {},
    remove() {},
    addEventListener() {},
    removeEventListener() {},
    focus() {}, select() {}, click() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 320, height: 200 }),
    offsetWidth: 100,
    setAttribute() {}, getAttribute() { return null; }
  };
}

const cache = {};
const ctx = {
  console,
  innerWidth: 1280, innerHeight: 800,
  devicePixelRatio: 1,
  location: { hash: '' },
  performance: { now: () => Date.now() },
  requestAnimationFrame: () => 0,
  cancelAnimationFrame: () => {},
  setTimeout: () => 0,
  clearTimeout: () => {},
  addEventListener() {}, removeEventListener() {},
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  document: {
    getElementById(id) { return cache[id] || (cache[id] = el(id)); },
    createElement() { return el(); },
    createElementNS() { return el(); },
    querySelectorAll() { return []; },
    querySelector() { return null; },
    body: el('body'),
    addEventListener() {}, removeEventListener() {}
  }
};
ctx.window = ctx;
ctx.global = ctx;
vm.createContext(ctx);

const FILES = ['js/animals.js', 'js/blocks.js', 'js/demo.js', 'js/concept.js', 'js/metaphor.js',
  'js/play.js', 'js/game.js'];
for (let i = 1; i <= 51; i++) FILES.push('js/data/lesson' + String(i).padStart(2, '0') + '.js');
FILES.push('js/app.js');

const ROOT = __dirname;
let bad = 0;
for (const f of FILES) {
  try {
    vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  } catch (e) {
    console.log('✗ 载入 ' + f + '：' + e.message);
    bad++;
  }
}

const Q = ctx.QUEST;
if (!Q) { console.log('✗ QUEST 没挂上，app.js 启动失败'); process.exit(1); }

let renders = 0;
for (let i = 0; i < 51; i++) {
  const L = Q.lessons[i];
  try {
    Q.goto(i, 'teach');
    renders++;
    const pages = L.teach.pages.length;
    for (let k = 1; k < pages; k++) {
      const btn = cache['next'];
      if (!btn || typeof btn.onclick !== 'function') throw new Error('第 ' + (k + 1) + ' 页没有「下一页」按钮');
      btn.onclick();
      renders++;
    }
  } catch (e) {
    console.log(`✗ 课 ${i + 1}（${L.title}）讲解翻页：${e.message}`);
    bad++;
  }
  for (const ph of ['tf', 'mc', 'fill', 'result']) {
    try { Q.goto(i, ph); renders++; }
    catch (e) { console.log(`✗ 课 ${i + 1}（${L.title}）${ph}：${e.message}`); bad++; }
  }
}

console.log(`\n渲染 ${renders} 次，错误 ${bad} 个`);
process.exit(bad ? 1 : 0);
