/* 内容自检：语法 / 结构 / 题目数量 / 答案分布 / 重复用句 / 泄题 / 动画与动物键名
   用法：node _check.js          只报告问题
        node _check.js -v       顺带打印每课概要
        node _check.js -o=7,8   只查第 7、8 课
*/
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const DATA = path.join(ROOT, 'js', 'data');
const N = 51;

const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);

let bad = 0, warn = 0;
const fail = m => { console.log('  ✗ ' + m); bad++; };
const note = m => { console.log('  ! ' + m); warn++; };

/* 这些是被判定为「空洞套话」的写法，课文里不该再出现 */
const BANNED = [
  '【作品】', '【玩法】', '【这一课要做出', '【在程序里，它负责', '【没有它会怎样',
  '【它是什么】', '【为什么需要它】', '【细节理解】', '【连起来看】', '【任务】', '【常见错误】',
  '这几步合起来', '在《', '根本不存在', '做一个小动作', '照着打一遍就行', '慢慢看'
];

const CATS = ['motion', 'looks', 'sound', 'events', 'control', 'sensing',
  'operators', 'variables', 'list', 'pen', 'custom'];
const ICONS = ['flag', 'stop', 'arrow', 'rotate', 'goto', 'pen', 'loop', 'if',
  'var', 'list', 'say', 'wait', 'rand'];

/* ---------- 从引擎源码里取出真正存在的键名 ---------- */
const SRC = f => fs.readFileSync(path.join(ROOT, 'js', f), 'utf8');
function keySet(src, re) {
  const out = new Set();
  let m;
  while ((m = re.exec(src))) out.add(m[1]);
  return out;
}
const PLAY_K = keySet(SRC('play.js'), /S\.(\w+)\s*=\s*function/g);
const CONCEPT_K = keySet(SRC('concept.js'), /^\s{4}(\w+):\s*\{/gm);
const META_K = keySet(SRC('metaphor.js'), /SCENES\.(\w+)\s*=\s*function/g);
const DEMO_K = keySet(SRC('demo.js'), /^\s{4}(L\d+):\s*\[/gm);
const ANIMAL_K = keySet(SRC('animals.js'), /\{ key: '(\w+)', name:/g);

if (PLAY_K.size < 10) fail('play.js 里没解析到演示场景，键名校验会失效');
if (ANIMAL_K.size < 10) fail('animals.js 里没解析到动物，键名校验会失效');

/* ---------- 载入课程 ---------- */
const onlyArg = (process.argv.find(a => a.startsWith('-o=')) || '').slice(3);
const ONLY = onlyArg ? onlyArg.split(',').map(Number) : null;

const lessons = [];
for (let i = 1; i <= N; i++) {
  if (ONLY && !ONLY.includes(i)) continue;
  const f = path.join(DATA, 'lesson' + String(i).padStart(2, '0') + '.js');
  if (!fs.existsSync(f)) { fail('缺少文件 ' + f); continue; }
  try {
    vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
  } catch (e) {
    fail('语法错误 lesson' + i + ': ' + e.message);
    continue;
  }
  const L = ctx['LESSON_' + String(i).padStart(2, '0')];
  if (!L) { fail('lesson' + i + ' 没有定义 window.LESSON_' + String(i).padStart(2, '0')); continue; }
  lessons.push({ i, L });
}

const decompOf = new Map();      // 作品 → 拆解条
const allQ = new Map();          // 题干 → 课号
const allPageTitle = new Map();
const allPageText = new Map();
const firstLine = new Map();

function once(map, txt, where) {
  const k = String(txt).trim();
  if (!k) return;
  if (map.has(k)) fail(`重复内容（${map.get(k)} 与 ${where}）：${k.slice(0, 42)}`);
  else map.set(k, where);
}

lessons.forEach(({ i, L }) => {
  const tag = `课 ${i}`;
  if (L.id !== 'B' + String(i).padStart(2, '0')) fail(`${tag} id 应为 B${String(i).padStart(2, '0')}，实际 ${L.id}`);
  if (!L.no || !/第\s*\d+\s*课/.test(L.no)) fail(`${tag} no 缺失或格式不对`);
  if (!L.title || L.title.length < 3) fail(`${tag} title 太短`);
  if (L.title && L.title.length > 16) note(`${tag} title 偏长（${L.title.length} 字）：${L.title}`);
  if (!L.desc || L.desc.length < 4) fail(`${tag} desc 缺失`);
  if (L.desc && L.desc.length > 26) note(`${tag} desc 偏长：${L.desc}`);
  if (!L.animal) fail(`${tag} 缺 animal`);
  else if (!ANIMAL_K.has(L.animal)) fail(`${tag} animal「${L.animal}」不存在`);
  if (!Array.isArray(L.icon) || L.icon.length !== 2) fail(`${tag} 缺 icon: ['分类','图标']`);
  else {
    if (!CATS.includes(L.icon[0])) fail(`${tag} icon 分类「${L.icon[0]}」不存在`);
    if (!ICONS.includes(L.icon[1])) fail(`${tag} icon 图标「${L.icon[1]}」不存在`);
  }

  /* ---------- 问题拆解（同一个作品的三课必须一模一样） ---------- */
  if (!L.decomp) {
    note(`${tag} 缺 decomp（这个作品的三个子问题）`);
  } else {
    const d = L.decomp;
    if (!d.title || d.title.length < 6) fail(`${tag} decomp.title 太短`);
    if (!Array.isArray(d.items) || d.items.length < 2 || d.items.length > 4) {
      fail(`${tag} decomp.items 应为 2~4 条，实际 ${(d.items || []).length}`);
    }
    (d.items || []).forEach((it, k) => {
      if (!it.t || String(it.t).length < 4) fail(`${tag} decomp 第 ${k + 1} 条缺 t`);
      if (typeof it.lesson !== 'number') fail(`${tag} decomp 第 ${k + 1} 条缺 lesson 课号`);
    });
    const key = JSON.stringify(d.items);
    const pj = Math.ceil(i / 3);
    if (!decompOf.has(pj)) decompOf.set(pj, { key, at: tag, data: d });
    else if (decompOf.get(pj).key !== key) {
      fail(`${tag} 的拆解和 ${decompOf.get(pj).at} 不一致（同一作品三课必须用同一张拆解）`);
    }
  }

  /* ---------- 讲解页 ---------- */
  const pages = (L.teach && L.teach.pages) || [];
  if (pages.length < 3 || pages.length > 6) fail(`${tag} 讲解页数 ${pages.length}（应为 3~6）`);

  /* 一页里的四种版式：正文 / 分解列表 / 功能表 / 代码分块 */
  function partsOf(pg) {
    const out = [];
    (pg.p || []).forEach(t => out.push(['正文', t]));
    (pg.list || []).forEach(it => out.push(['列表', (it.t || '') + (it.d ? '｜' + it.d : '')]));
    (pg.kv || []).forEach(r => out.push(['词条', (r.k || '') + '｜' + (r.v || '')]));
    (pg.code || []).forEach(s => {
      out.push(['代码名', s.name || '']);
      (s.points || []).forEach(p => out.push(['要点', p]));
    });
    if (pg.lead) out.push(['导语', pg.lead]);
    if (pg.tip) out.push(['tip', pg.tip]);
    return out;
  }

  function checkBlocks(arr, where, label) {
    arr.forEach(b => {
      if (!b.text) fail(`${where} ${label}有积木没有 text`);
      if (b.cat && !CATS.includes(b.cat)) fail(`${where} 积木分类不存在：${b.cat}`);
      if (b.icon && !ICONS.includes(b.icon)) fail(`${where} 积木图标不存在：${b.icon}`);
      if (b.shape && !['hat', 'stack', 'c', 'reporter'].includes(b.shape)) {
        fail(`${where} 积木形状不存在：${b.shape}`);
      }
      if (b.inner) {
        if (!Array.isArray(b.inner) || !b.inner.length) fail(`${where} 有空的「如果/重复」肚子`);
        else checkBlocks(b.inner, where, label);
      }
    });
  }

  pages.forEach((pg, k) => {
    const where = `${tag} 第${k + 1}页`;
    if (!pg.t || pg.t.length < 4) fail(`${where} 标题缺失/太短`);
    if (pg.t && pg.t.length > 30) note(`${where} 标题偏长（${pg.t.length} 字）`);
    once(allPageTitle, pg.t, where);

    /* 内容：正文 / 列表 / 词条 / 代码，至少要有一样 */
    const hasP = Array.isArray(pg.p) && pg.p.length >= 2;
    const hasList = Array.isArray(pg.list) && pg.list.length >= 2;
    const hasKv = Array.isArray(pg.kv) && pg.kv.length >= 2;
    const hasCode = Array.isArray(pg.code) && pg.code.length >= 1;
    if (!hasP && !hasList && !hasKv && !hasCode) {
      fail(`${where} 没有内容（p / list / kv / code 至少要有一样）`);
    }

    if (hasList) {
      pg.list.forEach((it, j) => {
        if (!it.t || String(it.t).length < 3) fail(`${where} 列表第 ${j + 1} 条缺标题`);
        if (it.d && String(it.d).length < 6) fail(`${where} 列表第 ${j + 1} 条说明太短`);
      });
    }
    if (hasKv) {
      const KVC = ['mint', 'sky', 'sun', 'pink', 'lav'];
      pg.kv.forEach((r, j) => {
        if (!r.k || !r.v) fail(`${where} 词条第 ${j + 1} 条缺 k 或 v`);
        if (r.v && String(r.v).length < 8) fail(`${where} 词条「${r.k}」说明太短`);
        if (r.c && !KVC.includes(r.c)) fail(`${where} 词条配色「${r.c}」不存在（可用 ${KVC.join(' / ')}）`);
        if (r.e && String(r.e).length > 4) note(`${where} 词条表情偏长：${r.e}`);
      });
    }
    if (hasCode) {
      pg.code.forEach((s, j) => {
        if (!s.name || String(s.name).length < 4) fail(`${where} 代码第 ${j + 1} 块缺标题`);
        const hasBlocks = Array.isArray(s.blocks) && s.blocks.length > 0;
        const hasPoints = Array.isArray(s.points) && s.points.length > 0;
        if (!hasBlocks && !hasPoints) fail(`${where} 代码第 ${j + 1} 块既没有积木也没有要点`);
        if (hasBlocks) checkBlocks(s.blocks, where, `代码第 ${j + 1} 块`);
        if (hasPoints) s.points.forEach((p, m) => {
          if (!p || String(p).length < 6) fail(`${where} 代码第 ${j + 1} 块第 ${m + 1} 条要点太短`);
        });
      });
    }

    /* 文字质量：套话、超长、页间查重 */
    partsOf(pg).forEach(([kind, txt]) => {
      if (typeof txt !== 'string' || !txt.trim()) return;
      BANNED.forEach(b => { if (txt.includes(b)) fail(`${where} 出现套话「${b}」`); });
      if (txt.length > 150) note(`${where} ${kind}偏长 ${txt.length} 字`);
    });
    const allTxt = partsOf(pg).map(x => x[1]).join('|');
    if (allTxt) once(allPageText, allTxt, where);

    if (pg.play && !PLAY_K.has(pg.play)) fail(`${where} play「${pg.play}」不存在`);
    if (pg.meta && !META_K.has(pg.meta)) fail(`${where} meta「${pg.meta}」不存在`);
    if (pg.concept && !CONCEPT_K.has(pg.concept)) fail(`${where} concept「${pg.concept}」不存在`);
    if (pg.demoStage && !DEMO_K.has(pg.demoStage)) fail(`${where} demoStage「${pg.demoStage}」不存在`);

    if (pg.demoBlocks) {
      if (!Array.isArray(pg.demoBlocks) || !pg.demoBlocks.length) fail(`${where} demoBlocks 为空`);
      else checkBlocks(pg.demoBlocks, where, '');
    }
    if (!pg.tip) note(`${where} 缺 tip`);
  });

  /* ---------- 判断题 ---------- */
  if (!Array.isArray(L.tf) || L.tf.length !== 10) fail(`${tag} 判断题应有 10 条，实际 ${(L.tf || []).length}`);
  let tCount = 0;
  (L.tf || []).forEach((q, k) => {
    const where = `${tag} 判断${k + 1}`;
    if (!q.q || q.q.length < 6) fail(`${where} 题干太短`);
    if (typeof q.a !== 'boolean') fail(`${where} a 必须是 true/false`);
    if (q.a) tCount++;
    if (!q.why || q.why.length < 4) fail(`${where} 缺少为什么`);
    if (q.q && q.q.length > 52) note(`${where} 题干偏长 ${q.q.length} 字`);
    BANNED.forEach(b => { if ((q.q || '').includes(b)) fail(`${where} 题干出现套话「${b}」`); });
    once(allQ, q.q, where);
  });
  if (tCount < 4 || tCount > 6) note(`${tag} 判断题「对」${tCount} 条（建议 4~6）`);

  /* ---------- 选择题（固定两个选项） ---------- */
  if (!Array.isArray(L.mc) || L.mc.length !== 10) fail(`${tag} 选择题应有 10 条，实际 ${(L.mc || []).length}`);
  const posCount = [0, 0];
  (L.mc || []).forEach((q, k) => {
    const where = `${tag} 选择${k + 1}`;
    if (!q.q || q.q.length < 6) fail(`${where} 题干太短`);
    const opts = q.opts || [];
    if (opts.length !== 2) fail(`${where} 选项数 ${opts.length}（选择题固定 2 个选项）`);
    if (new Set(opts).size !== opts.length) fail(`${where} 选项重复`);
    if (typeof q.a !== 'number' || q.a < 0 || q.a >= opts.length) fail(`${where} 正确答案序号越界`);
    else posCount[q.a]++;
    if (!q.why || q.why.length < 4) fail(`${where} 缺少为什么`);
    opts.forEach(o => { if (!o || !String(o).trim()) fail(`${where} 有空选项`); });
    opts.forEach(o => { if (String(o).length > 60) note(`${where} 选项偏长（${String(o).length} 字）`); });
    once(allQ, q.q, where);
  });
  if (posCount[0] === 10 || posCount[1] === 10) fail(`${tag} 选择题正确项全在同一个位置`);
  else if (posCount[0] > 7 || posCount[1] > 7) note(`${tag} 选择题正确项位置偏集中：A ${posCount[0]} / B ${posCount[1]}`);

  /* ---------- 填空题 ---------- */
  if (!Array.isArray(L.fill) || L.fill.length !== 10) fail(`${tag} 填空题应有 10 条，实际 ${(L.fill || []).length}`);
  (L.fill || []).forEach((q, k) => {
    const where = `${tag} 填空${k + 1}`;
    if (!q.ask || String(q.ask).length < 4) fail(`${where} ask 太短`);
    if (!q.code || !String(q.code).includes('____')) fail(`${where} code 里没有 ____`);
    const blanks = (String(q.code || '').match(/____/g) || []).length;
    const ans = q.answers || [];
    if (blanks === 1 ? ans.length < 1 : ans.length !== blanks) {
      fail(`${where} 空 ${blanks} 个，答案 ${ans.length} 个`);
    }
    ans.forEach(a => { if (a === '' || a == null) fail(`${where} 有空答案`); });
    if (!q.hint) fail(`${where} 缺 hint`);
    BANNED.forEach(b => { if (JSON.stringify(q).includes(b)) fail(`${where} 出现套话「${b}」`); });
    once(allQ, q.ask, where);
    if (ans.length === 1 && String(q.ask).includes(String(ans[0])) && String(ans[0]).length > 1) {
      note(`${where} 题干里就有答案「${ans[0]}」`);
    }
  });

  /* ---------- 每课第一段别撞车 ---------- */
  const lead = (pages[0] && pages[0].p && pages[0].p[0]) || '';
  if (lead) once(firstLine, lead.slice(0, 12), tag + ' 首段开头');
});

/* ---------- 全局 ---------- */
const totalQ = lessons.length * 30;
console.log(`\n已载入 ${lessons.length} 课 / ${totalQ} 道题`);
if (process.argv.includes('-v')) {
  lessons.forEach(({ i, L }) => {
    console.log(`  ${String(i).padStart(2)} ${L.no} ${L.title}　[${(L.teach.pages || []).length} 页] ${L.desc}`);
  });
}
console.log(bad ? `\n✗ ${bad} 个错误，${warn} 个提醒` : `\n✓ 全部通过（${warn} 个提醒）`);
process.exit(bad ? 1 : 0);
