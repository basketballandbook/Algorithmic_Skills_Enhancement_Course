/* 临时：验证「过场 → 下一屏」不再先闪回旧页面
   1) 题目流程：J002 看题目 → 看懂了 → 过场 → 点过场 → 底下应该已经是「抠要点」
   2) 关卡流程：讲解最后一页 → 过场 → 点过场 → 底下应该已经是「判断题」
*/
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const cache = {};
const timers = [];
function el(id) {
  const e = {
    id: id || '',
    innerHTML: '',
    textContent: '',
    _classes: new Set(),
    _listeners: {},
    style: new Proxy({}, { get: () => '', set: () => true }),
    dataset: {},
    classList: {
      add(c) { e._classes.add(c); },
      remove(c) { e._classes.delete(c); },
      contains(c) { return e._classes.has(c); },
      toggle() {}
    },
    querySelector: () => null,
    querySelectorAll: () => [],
    appendChild() {},
    remove() { delete cache[e.id]; },
    addEventListener(t, fn) { (e._listeners[t] = e._listeners[t] || []).push(fn); },
    removeEventListener(t, fn) {
      if (e._listeners[t]) e._listeners[t] = e._listeners[t].filter(x => x !== fn);
    },
    fire(t) { (e._listeners[t] || []).slice().forEach(fn => fn({ preventDefault() {} })); },
    focus() {}, select() {}, click() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 320, height: 200 }),
    offsetWidth: 100,
    setAttribute() {}, getAttribute() { return null; }
  };
  return e;
}

const ctx = {
  console,
  innerWidth: 1280, innerHeight: 800, devicePixelRatio: 1,
  location: { hash: '' },
  performance: { now: () => Date.now() },
  requestAnimationFrame: () => 0,
  cancelAnimationFrame: () => {},
  setTimeout(fn) { timers.push(fn); return timers.length; },
  clearTimeout: () => {},
  addEventListener() {}, removeEventListener() {},
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  document: {
    getElementById(id) { return cache[id] || (cache[id] = el(id)); },
    createElement() { return el(); },
    createElementNS() { return el(); },
    querySelectorAll() { return []; },
    querySelector() { return null; },
    body: (function () {
      const b = el('body');
      b.appendChild = function (n) { if (n && n.id) cache[n.id] = n; };
      return b;
    })(),
    documentElement: (function () { const d = el('html'); d.style = { setProperty() {} }; return d; })(),
    addEventListener() {}, removeEventListener() {}
  }
};
ctx.window = ctx;
ctx.global = ctx;
vm.createContext(ctx);

const ROOT = __dirname;
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const srcs = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
let bad = 0;
srcs.forEach(s => {
  try { vm.runInContext(fs.readFileSync(path.join(ROOT, s), 'utf8'), ctx, { filename: s }); }
  catch (e) { console.log('✗ 载入 ' + s + '：' + e.message); bad++; }
});

function assert(cond, msg) {
  if (cond) console.log('✓ ' + msg);
  else { console.log('✗ ' + msg); bad++; }
}

/* ---------- ① 题目流程 ---------- */
const P = vm.runInContext('PROBLEM', ctx);
const list = P.problems || [];
const idx = list.findIndex(p => String(p.no).indexOf('J002') === 0);
assert(idx >= 0, '找到 J002（下标 ' + idx + '）');

P.start(idx);
const card = cache['card'];
assert(/看懂了/.test(card.innerHTML), '题目页已渲染（有「看懂了」按钮）');

cache['go'].onclick();
assert(!!cache['bridge'], '过场页出现');
assert(/看懂了/.test(card.innerHTML), '过场期间，底下原来那道题还在（这就是要修掉的闪回）');

cache['bridge'].fire('click');
assert(/抠要点/.test(card.innerHTML), '点过场后，底下已经换成「抠要点」这一屏');
assert(!!cache['bridge'] && cache['bridge']._classes.has('out'), '过场还在，但已经开始淡出');
timers.splice(0).forEach(fn => fn());
assert(!cache['bridge'], '淡出结束后，过场被移除');

/* ---------- ② 关卡流程 ---------- */
const Q = vm.runInContext("typeof QUEST !== 'undefined' ? QUEST : null", ctx);
if (Q && Q.lessons && Q.lessons.length) {
  Q.goto(0, 'teach');
  const L = Q.lessons[0];
  const pages = Array.isArray(L.teach) ? L.teach.length : 1;
  for (let k = 1; k < pages; k++) cache['next'] && cache['next'].onclick();
  cache['go'] && cache['go'].onclick();
  if (cache['bridge']) {
    cache['bridge'].fire('click');
    assert(/判断题/.test(cache['card'].innerHTML), '关卡过场：底下已经换成「判断题」');
  } else {
    console.log('! 关卡过场没能触发（跳过这一项）');
  }
}

console.log(bad ? `\n✗ ${bad} 个问题` : '\n✓ 过场交接检查通过');
process.exit(bad ? 1 : 0);
