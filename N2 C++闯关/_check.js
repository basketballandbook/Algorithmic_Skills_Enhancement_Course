/* ============================================================
   _check.js  ——  内容自检
   用法：node _check.js

   检查：
     · 每关的字段齐不齐（teach / review / tf / mc / fill）
     · 判断题是不是 10 道，「对」是不是 4~6 道（防止全选一个答案）
     · 选择题是不是 10 道，正确项分布有没有太偏
     · 填空题是不是 10 道，代码里是不是正好一个 ____，提示有没有写
     · 场景名在 scenes.js 里存不存在
     · 所有 js 文件能不能被 node 正常解析
   ============================================================ */
const fs = require('fs');
const path = require('path');
const checkPrograms = require('./_check_programs.js');

const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'js', 'data');
const EXTRA = checkPrograms.loadExtra(DATA_DIR);   // js/data/programs_*.js
let bad = 0;
const err = (m) => { console.log('  ✗ ' + m); bad++; };

/* ---------- 1. 语法检查（用 new Function 编译一遍，不会真的执行） ---------- */
console.log('▶ 语法检查');
const jsFiles = [
  path.join(ROOT, 'js', 'app.js'),
  path.join(ROOT, 'js', 'scenes.js'),
  ...fs.readdirSync(DATA_DIR).filter(f => f.endsWith('.js')).map(f => path.join(DATA_DIR, f))
];
jsFiles.forEach(f => {
  try {
    new Function(fs.readFileSync(f, 'utf8'));   // 只解析，不执行
    console.log('  ✓ ' + path.relative(ROOT, f));
  } catch (e) {
    err(path.relative(ROOT, f) + ' 语法有错：' + e.message);
  }
});

/* ---------- 2. 读场景 ---------- */
console.log('\n▶ 场景');
let SCENES = {};
try {
  const src = fs.readFileSync(path.join(ROOT, 'js', 'scenes.js'), 'utf8');
  SCENES = new Function(src + '\nreturn SCENES;')();
  fs.readdirSync(path.join(ROOT, 'js'))
    .filter(f => /^scenes_extra\d+\.js$/.test(f))
    .sort()
    .forEach(f => {
      const extra = fs.readFileSync(path.join(ROOT, 'js', f), 'utf8');
      new Function('SCENES', extra)(SCENES);
    });
  Object.keys(SCENES).forEach(k => {
    const s = SCENES[k];
    if (!s.bg || !s.accent || !s.accentD || !s.accentL) err(`场景 ${k} 缺 bg / 强调色`);
    if (!s.pal) console.log(`  · ${k}：没有小伙伴形象（只有背景）`);
  });
  console.log('  ✓ 共 ' + Object.keys(SCENES).length + ' 个场景：' + Object.keys(SCENES).join('、'));
} catch (e) {
  err('scenes 解析失败：' + e.message);
}

/* ---------- 3. 读关卡 ---------- */
console.log('\n▶ 关卡');
const lessons = [];
fs.readdirSync(DATA_DIR).filter(f => /^lesson\d+\.js$/.test(f)).sort().forEach(f => {
  const src = fs.readFileSync(path.join(DATA_DIR, f), 'utf8');
  try {
    const win = {};
    new Function('window', src)(win);
    const keys = Object.keys(win).filter(k => /^LESSON_/.test(k));
    if (keys.length !== 1) { err(`${f}：应该只定义 1 个 LESSON_xx，实际 ${keys.length} 个`); return; }
    lessons.push(win[keys[0]]);
  } catch (e) {
    err(`${f} 解析失败：${e.message}`);
  }
});

const seen = new Set();
let totalQ = 0;
let withPrograms = 0;

lessons.forEach((L, i) => {
  const where = `第 ${i + 1} 关(${L.id}) ${L.title}`;
  console.log('  ▶ ' + where);

  if (seen.has(L.id)) err(`${where}：id 重复`);
  seen.add(L.id);

  ['id', 'no', 'title', 'desc', 'scene'].forEach(k => {
    if (!L[k]) err(`${where}：缺 ${k}`);
  });
  if (L.scene && !SCENES[L.scene]) err(`${where}：场景 "${L.scene}" 在 scenes.js 里不存在`);

  /* 知识点（多页） */
  const pages = Array.isArray(L.teach) ? L.teach : [L.teach];
  if (!pages.length) err(`${where}：teach 是空的`);
  else {
    if (pages.length > 4) err(`${where}：知识点有 ${pages.length} 页，超过 4 页了（一页只放一点点）`);
    let hasDemo = false, hasKeys = false, hasTip = false;
    pages.forEach((p, k) => {
      const tag = `${where} 知识点第 ${k + 1} 页`;
      if (!p || typeof p !== 'object') { err(`${tag}：不是对象`); return; }
      if (!p.lead && !(Array.isArray(p.body) && p.body.length) && !p.demo && !p.keys) {
        err(`${tag}：什么都没有（lead / body / demo / keys 至少要有一个）`);
      }
      if (p.demo) { hasDemo = true; if (!p.note) err(`${tag}：有 demo 就要有 note`); }
      if (p.keys) hasKeys = true;
      if (p.tip) hasTip = true;
      if (p.body && !Array.isArray(p.body)) err(`${tag}：body 要是数组`);
    });
    if (!hasDemo) err(`${where}：知识点没有一页带 demo 动画`);
    if (!hasKeys) err(`${where}：知识点没有一页带 keys 重点条`);
    if (!hasTip) err(`${where}：知识点没有 tip 口诀`);
    console.log(`     知识点 ${pages.length} 页`);
  }

  /* 判断题 */
  if (!Array.isArray(L.tf) || L.tf.length !== 10) {
    err(`${where}：判断题应有 10 道，实际 ${L.tf ? L.tf.length : 0}`);
  } else {
    L.tf.forEach((q, k) => {
      const tag = `${where} 判断${k + 1}`;
      if (!q.q) err(`${tag}：缺题干`);
      if (typeof q.a !== 'boolean') err(`${tag}：a 必须是 true/false`);
      if (!q.why) err(`${tag}：缺 why`);
    });
    const yes = L.tf.filter(q => q.a === true).length;
    if (yes < 4 || yes > 6) err(`${where}：判断题「对」有 ${yes} 道，应在 4~6 道之间（不然瞎点也能过）`);
    console.log(`     判断 10 道（对 ${yes} / 错 ${10 - yes}）`);
  }

  /* 复习 */
  const r = L.review || {};
  if (!r.title) err(`${where}：review 缺 title`);
  if (!r.demo) err(`${where}：review 缺 demo`);
  if (!r.note) err(`${where}：review 缺 note`);
  if (!Array.isArray(r.body) || !r.body.length) err(`${where}：review 缺 body`);

  /* 选择题 */
  if (!Array.isArray(L.mc) || L.mc.length !== 10) {
    err(`${where}：选择题应有 10 道，实际 ${L.mc ? L.mc.length : 0}`);
  } else {
    L.mc.forEach((q, k) => {
      const tag = `${where} 选择${k + 1}`;
      if (!q.q) err(`${tag}：缺题干`);
      if (!Array.isArray(q.opts) || q.opts.length < 2) err(`${tag}：opts 至少 2 个`);
      if (typeof q.a !== 'number' || q.a < 0 || q.a >= (q.opts || []).length) err(`${tag}：a 超出选项范围`);
      if (!q.why) err(`${tag}：缺 why`);
      if ((q.opts || []).some(o => !o || !String(o).trim())) err(`${tag}：有空选项`);
    });
    const a0 = L.mc.filter(q => q.a === 0).length;
    if (a0 < 3 || a0 > 7) err(`${where}：选择题正确答案有 ${a0} 道落在 A 项，应控制在 3~7 道`);
    console.log(`     选择 10 道（A 项 ${a0} 道）`);
  }

  /* 填空题 */
  if (!Array.isArray(L.fill) || L.fill.length !== 10) {
    err(`${where}：填空题应有 10 道，实际 ${L.fill ? L.fill.length : 0}`);
  } else {
    const answers = new Set();
    L.fill.forEach((q, k) => {
      const tag = `${where} 填空${k + 1}`;
      if (!q.ask) err(`${tag}：缺 ask`);
      if (!q.code) { err(`${tag}：缺 code`); return; }
      const n = (q.code.match(/____/g) || []).length;
      if (n !== 1) err(`${tag}：代码里应有 1 个 ____，实际 ${n} 个`);
      if (!Array.isArray(q.answers) || !q.answers.length) err(`${tag}：缺 answers`);
      else {
        answers.add(q.answers[0]);
        if (q.answers.some(a => typeof a !== 'string' || a.trim() === '')) err(`${tag}：answers 里有空值`);
        if (q.answers.some(a => a.includes('____'))) err(`${tag}：answers 里不能含 ____`);
      }
      if (!q.hint) err(`${tag}：缺 hint（学生卡住就靠这个）`);
      if (/&lt;|&gt;|&amp;/.test(q.code)) err(`${tag}：code 里别写 &lt; 之类的转义，直接写 < >`);
    });
    if (answers.size === 1) err(`${where}：10 道填空答案全都一样，太容易了`);
    console.log(`     填空 10 道（${answers.size} 种不同答案）`);
  }

  /* 程序演示 */
  const progs = L.programs || EXTRA[L.id];
  if (progs) {
    withPrograms++;
    console.log('     程序演示：');
    checkPrograms(progs, '(' + L.id + ')', err, () => {});
  } else {
    console.log('     · 还没有程序演示');
  }

  totalQ += (L.tf || []).length + (L.mc || []).length + (L.fill || []).length;
});

/* ---------- 4. 汇总 ---------- */
console.log('\n─────────────────────────────');
console.log(`合计 ${lessons.length} 关，${totalQ} 道题（每关 10 判断 + 10 选择 + 10 填空）`);
console.log(`有程序演示的关卡：${withPrograms} / ${lessons.length}`);

/* ---------- 5. 题目 ---------- */
const checkProblems = require('./_check_problems.js');
const problems = checkProblems.loadProblems(DATA_DIR);
console.log(`\n▶ 题目（${problems.length} 道）`);
if (problems.length) checkProblems(problems, err, () => {});
if (lessons.length) {
  const ids = lessons.map(l => l.id).join(' → ');
  console.log(`顺序：${ids}`);
}
console.log(bad === 0 ? '校验全部通过 ✅' : `发现 ${bad} 个问题 ❌`);
process.exit(bad === 0 ? 0 : 1);
