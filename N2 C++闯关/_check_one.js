/* ============================================================
   _check_one.js  ——  只检查一个关卡文件
   用法：node _check_one.js js\data\lesson05.js
   全绿（0 个问题）才算这个文件写完
   ============================================================ */
const fs = require('fs');
const path = require('path');

const file = process.argv[2];
if (!file) { console.log('用法：node _check_one.js js\\data\\lesson05.js'); process.exit(1); }

const SCENE_KEYS = [
  'home', 'train', 'digger', 'balloon', 'sub',
  'bus', 'forklift', 'crane', 'lathe', 'tractor', 'mixer',
  'roller', 'tram', 'firetruck', 'bullet', 'heli', 'container', 'rocket'
];

let bad = 0;
const err = m => { console.log('  ✗ ' + m); bad++; };
const warn = m => { console.log('  ! ' + m); };

/* ---------- 1. 能不能解析 ---------- */
const src = fs.readFileSync(file, 'utf8');
let win = {};
try {
  new Function('window', src)(win);
} catch (e) {
  err('语法有错：' + e.message);
  console.log(`\n发现 ${bad} 个问题 ❌`);
  process.exit(1);
}

const keys = Object.keys(win).filter(k => /^LESSON_/.test(k));
if (keys.length !== 1) {
  err(`应该正好定义 1 个 LESSON_xx，实际 ${keys.length} 个`);
  process.exit(1);
}
const L = win[keys[0]];
const where = `(${L.id}) ${L.title}`;
console.log('▶ ' + where);

/* ---------- 2. 基本字段 ---------- */
['id', 'no', 'title', 'desc', 'scene'].forEach(k => {
  if (!L[k]) err(`缺字段 ${k}`);
});
if (L.scene && !SCENE_KEYS.includes(L.scene)) err(`scene "${L.scene}" 不在场景表里`);
if (L.desc && L.desc.length > 18) warn(`desc 有点长（${L.desc.length} 字）`);
if (L.title && L.title.length > 16) warn(`title 有点长（${L.title.length} 字）`);

/* ---------- 3. 知识点（多页） ---------- */
const pages = Array.isArray(L.teach) ? L.teach : [L.teach];
if (!pages.length) err('teach 是空的');
else {
  if (pages.length < 2) err(`知识点只有 ${pages.length} 页，至少要 2 页（一页一屏才不挤）`);
  if (pages.length > 4) err(`知识点有 ${pages.length} 页，超过 4 页了`);

  let hasDemo = false, hasKeys = false, hasTip = false;
  pages.forEach((p, k) => {
    const tag = `知识点第 ${k + 1} 页`;
    if (!p || typeof p !== 'object') { err(`${tag}：不是对象`); return; }
    if (!p.lead && !(Array.isArray(p.body) && p.body.length) && !p.demo && !p.code && !p.keys) {
      err(`${tag}：什么都没有`);
    }
    if (p.demo) { hasDemo = true; if (!p.note) err(`${tag}：有 demo 就要有 note`); }
    if (p.lead && p.lead.length > 90) warn(`${tag}：lead 超过 90 字，太长了`);
    if (p.body) {
      if (!Array.isArray(p.body)) err(`${tag}：body 要是数组`);
      else {
        if (p.body.length > 3) err(`${tag}：body 有 ${p.body.length} 段，一页最多 3 段（会挤）`);
        p.body.forEach((b, i) => {
          const len = String(b).replace(/<[^>]+>/g, '').length;
          if (len > 120) err(`${tag}：第 ${i + 1} 段 ${len} 字，太长了（一页控制在 120 字内）`);
        });
      }
    }
    if (p.keys) {
      hasKeys = true;
      if (!Array.isArray(p.keys) || p.keys.length < 2) err(`${tag}：keys 至少要 2 条`);
      if (p.keys.length > 4) err(`${tag}：keys 最多 4 条`);
    }
    if (p.tip) hasTip = true;
  });
  if (!hasDemo) err('知识点没有一页带 demo 动画');
  if (!hasKeys) err('知识点没有一页带 keys 重点条');
  if (!hasTip) err('知识点没有一页带 tip 口诀');
  console.log(`  知识点 ${pages.length} 页`);
}

/* ---------- 4. 判断题 ---------- */
if (!Array.isArray(L.tf) || L.tf.length !== 10) {
  err(`判断题应有 10 道，实际 ${L.tf ? L.tf.length : 0}`);
} else {
  L.tf.forEach((q, k) => {
    if (!q.q) err(`判断${k + 1}：缺题干`);
    if (typeof q.a !== 'boolean') err(`判断${k + 1}：a 必须是 true/false`);
    if (!q.why) err(`判断${k + 1}：缺 why`);
    if (q.why && q.why.length > 70) warn(`判断${k + 1}：why 超过 70 字`);
  });
  const yes = L.tf.filter(q => q.a === true).length;
  if (yes < 4 || yes > 6) err(`判断题「对」有 ${yes} 道，必须在 4~6 道之间`);
  console.log(`  判断题 10 道（对 ${yes} / 错 ${10 - yes}）`);
}

/* ---------- 5. 换个说法 ---------- */
const r = L.review || {};
if (!r.title) err('review 缺 title');
if (!Array.isArray(r.body) || !r.body.length) err('review 缺 body');
if (!r.demo) err('review 缺 demo');
if (!r.note) err('review 缺 note');

/* ---------- 6. 选择题 ---------- */
if (!Array.isArray(L.mc) || L.mc.length !== 10) {
  err(`选择题应有 10 道，实际 ${L.mc ? L.mc.length : 0}`);
} else {
  L.mc.forEach((q, k) => {
    if (!q.q) err(`选择${k + 1}：缺题干`);
    if (!Array.isArray(q.opts) || q.opts.length < 2 || q.opts.length > 4) {
      err(`选择${k + 1}：opts 要 2~4 个`);
    }
    if (typeof q.a !== 'number' || q.a < 0 || q.a >= (q.opts || []).length) err(`选择${k + 1}：a 超出选项范围`);
    if (!q.why) err(`选择${k + 1}：缺 why`);
    if ((q.opts || []).some(o => !String(o || '').trim())) err(`选择${k + 1}：有空选项`);
  });
  const a0 = L.mc.filter(q => q.a === 0).length;
  if (a0 < 3 || a0 > 7) err(`选择题正确答案有 ${a0} 道落在 A 项，要在 3~7 道之间`);
  console.log(`  选择题 10 道（A 项 ${a0} 道）`);
}

/* ---------- 7. 填空题 ---------- */
if (!Array.isArray(L.fill) || L.fill.length !== 10) {
  err(`填空题应有 10 道，实际 ${L.fill ? L.fill.length : 0}`);
} else {
  const set = new Set();
  L.fill.forEach((q, k) => {
    const tag = `填空${k + 1}`;
    if (!q.ask) err(`${tag}：缺 ask`);
    if (!q.code) { err(`${tag}：缺 code`); return; }
    const n = (q.code.match(/____/g) || []).length;
    if (n !== 1) err(`${tag}：代码里应有 1 个 ____，实际 ${n} 个`);
    if (/&lt;|&gt;|&amp;/.test(q.code)) err(`${tag}：code 里别写 &lt; 之类的转义，直接写 < >`);
    if (!Array.isArray(q.answers) || !q.answers.length) err(`${tag}：缺 answers`);
    else {
      set.add(q.answers[0]);
      if (q.answers.some(a => typeof a !== 'string' || !a.trim())) err(`${tag}：answers 里有空值`);
      if (q.answers.some(a => a.includes('____'))) err(`${tag}：answers 里不能含 ____`);
    }
    if (!q.hint) err(`${tag}：缺 hint（学生卡住就靠这个）`);
    else if (q.answers && q.answers[0] && q.hint.replace(/\s/g, '').includes(q.answers[0].replace(/\s/g, ''))) {
      warn(`${tag}：hint 里直接把答案写进去了`);
    }
  });
  if (set.size < 4) err(`10 道填空只有 ${set.size} 种不同答案，太重复了`);
  console.log(`  填空题 10 道（${set.size} 种答案）`);
}

/* ---------- 8. 程序演示 ---------- */
const checkPrograms = require('./_check_programs.js');
const EXTRA = checkPrograms.loadExtra(path.join(__dirname, 'js', 'data'));
console.log('  程序演示：');
checkPrograms(L.programs || EXTRA[L.id], where, err, warn);

console.log('─────────────────────────────');
console.log(bad === 0 ? '这一关校验通过 ✅' : `发现 ${bad} 个问题 ❌`);
process.exit(bad === 0 ? 0 : 1);