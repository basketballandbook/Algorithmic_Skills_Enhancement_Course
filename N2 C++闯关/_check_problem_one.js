/* ============================================================
   _check_problem_one.js  ——  只检查一个题目批次文件
   用法：node _check_problem_one.js js\data\problems_b1.js
   新格式（steps + combine）和老格式（points/parts/lines）都认
   ============================================================ */
const fs = require('fs');
const path = require('path');
const CPP = require(path.join(__dirname, 'js', 'cpp.js'));

const file = process.argv[2];
if (!file) { console.log('用法：node _check_problem_one.js js\\data\\problems_b1.js'); process.exit(1); }

let bad = 0;
const err = m => { console.log('  ✗ ' + m); bad++; };
const warn = m => { console.log('  ! ' + m); };

/* ---------- 解析 ---------- */
const src = fs.readFileSync(file, 'utf8');
const win = {};
try {
  new Function('window', src)(win);
} catch (e) {
  console.log('  ✗ 语法有错：' + e.message);
  process.exit(1);
}
const probs = Object.keys(win).filter(k => /^PROBLEM_/.test(k)).map(k => win[k]);
if (!probs.length) { console.log('  ✗ 没有找到 window.PROBLEM_xxx'); process.exit(1); }
console.log(`▶ ${path.basename(file)}：${probs.length} 道题\n`);

probs.sort((a, b) => String(a.no).localeCompare(String(b.no)));

probs.forEach(P => {
  const tag = (P.no || '?') + ' ' + (P.title || '');
  console.log('▶ ' + tag);

  /* 基本信息 */
  if (!P.no || !P.title) err(`${tag}：缺 no / title`);
  if (!P.difficulty) err(`${tag}：缺 difficulty`);
  const s = P.statement || {};
  if (!Array.isArray(s.body) || !s.body.length) err(`${tag}：statement.body 是空的`);
  if (s.sampleIn == null || s.sampleOut == null) err(`${tag}：缺样例输入/输出`);

  const newFmt = Array.isArray(P.steps) && P.steps.length;

  if (newFmt) {
    /* ---------- 新格式：子问题拆解 ---------- */
    if (P.steps.length < 2 || P.steps.length > 6) err(`${tag}：子问题应有 2~6 个，实际 ${P.steps.length}`);
    P.steps.forEach((st, i) => {
      const t = `${tag} 第 ${i + 1} 个子问题`;
      if (!st.title) err(`${t}：缺 title`);
      const hasText = (Array.isArray(st.list) && st.list.length) || (Array.isArray(st.body) && st.body.length);
      if (!hasText) err(`${t}：缺讲解（body 或 list）`);
      if (Array.isArray(st.list)) {
        st.list.forEach((x, k) => {
          if (!x || !x.text) err(`${t} 第 ${k + 1} 条：缺 text`);
        });
      }
      if (!Array.isArray(st.code) || !st.code.length) err(`${t}：code 是空的`);
      (st.code || []).forEach((x, k) => {
        const c = typeof x === 'string' ? x : x.c;
        if (c == null || !String(c).trim()) err(`${t} 第 ${k + 1} 行：代码是空的`);
        if (typeof x !== 'string' && !x.note) warn(`${t} 第 ${k + 1} 行：没有 note（拼代码时这一行的解释）`);
      });
      if (!Array.isArray(st.think) || st.think.length !== 3) {
        err(`${t}：想一想要有 3 个问答，实际 ${Array.isArray(st.think) ? st.think.length : 0} 个`);
      } else {
        st.think.forEach((x, k) => {
          if (!x || !x.q || !x.a) err(`${t}：想一想第 ${k + 1} 个要同时有 q 和 a`);
        });
      }
    });
    const cb = P.combine || {};
    const hards = !cb.hard ? [] : (Array.isArray(cb.hard) ? cb.hard : [cb.hard]);
    const hasHard = hards.length > 0;
    const hasCombine = (Array.isArray(cb.list) && cb.list.length) || (Array.isArray(cb.body) && cb.body.length) || hasHard;
    if (!hasCombine) err(`${tag}：缺 combine.list / combine.body / combine.hard`);
    if (Array.isArray(cb.list)) {
      cb.list.forEach((x, k) => {
        if (!x || !x.text) err(`${tag}：combine.list 第 ${k + 1} 条缺 text`);
      });
    }
    if (hards.length > 2) err(`${tag}：combine.hard 最多 2 处（现在 ${hards.length}）`);
    hards.forEach((hard, hi) => {
      const t2 = `${tag} combine.hard[${hi + 1}]`;
      if (!hard || typeof hard !== 'object') { err(t2 + '：不是对象'); return; }
      if (!hard.title) err(t2 + '：缺 title');
      if (!Array.isArray(hard.list) || hard.list.length < 2) err(t2 + '：list 至少要 2 条');
      (hard.list || []).forEach((x, k) => { if (!x || !x.text) err(t2 + `：list 第 ${k + 1} 条缺 text`); });
      if (!Array.isArray(hard.demo) || hard.demo.length < 2) err(t2 + '：缺 demo（拿样例走一遍的数据变化）');
      (hard.demo || []).forEach((r, k) => {
        if (!r || !r.at || !r.state) err(t2 + `：demo 第 ${k + 1} 行要有 at 和 state`);
      });
    });
  } else {
    /* 要点判断题 */
    const tf = (P.points || {}).tf || [];
    if (tf.length !== 5) err(`${tag}：要点判断题应有 5 道，实际 ${tf.length}`);
    tf.forEach((q, i) => {
      if (!q.q) err(`${tag} 判断${i + 1}：缺题干`);
      if (typeof q.a !== 'boolean') err(`${tag} 判断${i + 1}：a 必须是 true/false`);
      if (!q.why) err(`${tag} 判断${i + 1}：缺 why`);
    });
    const yes = tf.filter(q => q.a === true).length;
    if (yes < 2 || yes > 4) err(`${tag}：要点判断题「对」有 ${yes} 道，应在 2~4 道之间`);

    /* 选择题（分支结构这一档必须有 5 道） */
    const mcList = P.mc || [];
    if (P.group === 'branch1') {
      if (mcList.length !== 5) err(`${tag}：分支结构的题要有 5 道选择题，实际 ${mcList.length}`);
      const pgs = (P.full || {}).pages || [];
      if (pgs.length !== 5) err(`${tag}：分支结构的题要有 5 页代码讲解，实际 ${pgs.length}`);
    }
    mcList.forEach((q, i) => {
      const t = `${tag} 选择${i + 1}`;
      if (!q.q) err(`${t}：缺题干`);
      if (!Array.isArray(q.opts) || q.opts.length < 2 || q.opts.length > 4) err(`${t}：opts 要 2~4 个`);
      if (typeof q.a !== 'number' || q.a < 0 || q.a >= (q.opts || []).length) err(`${t}：a 超出选项范围`);
      if (!q.why) err(`${t}：缺 why`);
    });
    if (mcList.length) {
      const a0 = mcList.filter(q => q.a === 0).length;
      if (mcList.length >= 5 && (a0 === 0 || a0 === mcList.length)) err(`${tag}：选择题正确答案全在同一个位置，太容易猜`);
    }

    /* 5 页代码讲解 */
    const pages = (P.full || {}).pages || [];
    pages.forEach((pg, i) => {
      const t = `${tag} 讲解第 ${i + 1} 页`;
      if (!pg.title) err(`${t}：缺 title`);
      if (!Array.isArray(pg.body) || !pg.body.length) err(`${t}：body 是空的`);
      if (pg.hl && !Array.isArray(pg.hl)) err(`${t}：hl 要是行号数组`);
    });

    /* 子问题 + 排序 */
    const parts = (P.parts || {}).list || [];
    if (parts.length < 2 || parts.length > 4) err(`${tag}：子问题要 2~4 个，实际 ${parts.length}`);
    parts.forEach((x, i) => { if (!x.text) err(`${tag}：第 ${i + 1} 个子问题没有 text`); });
    const order = (P.parts || {}).order;
    if (!Array.isArray(order) || order.length !== parts.length ||
        order.slice().sort().join(',') !== parts.map((_, i) => i).join(',')) {
      err(`${tag}：parts.order 必须是 0…${Math.max(0, parts.length - 1)} 的一个排列`);
    }

    /* 逐行写代码 */
    const lines = P.lines || [];
    if (!lines.length) err(`${tag}：没有 lines`);
    lines.forEach((l, i) => {
      const t = `${tag} 第 ${i + 1} 行`;
      if (!l.code) err(`${t}：缺 code`);
      if (typeof l.ok !== 'boolean') err(`${t}：ok 必须是 true/false`);
      if (!l.why) err(`${t}：缺 why`);
      if (!l.note) err(`${t}：缺 note`);
      if (typeof l.part !== 'number' || l.part < 0 || l.part >= parts.length) err(`${t}：part 指向的子问题不存在`);
      if (l.ok === false && !l.fix) err(`${t}：写错了就要给 fix`);
    });
    const wrongCount = lines.filter(l => l.ok === false).length;
    if (wrongCount === 0) warn(`${tag}：没有一行是「写错的」，少了一个易错点`);
    if (wrongCount > 2) warn(`${tag}：有 ${wrongCount} 行写错，有点多`);
  }

  /* 骨架 */
  const sk = P.skeleton || {};
  if (!(sk.before || []).some(x => /#include/.test(x.c))) err(`${tag}：骨架里没有 #include`);
  if (!(sk.after || []).some(x => /return\s+0/.test(x.c))) err(`${tag}：骨架里没有 return 0`);
  [...(sk.before || []), ...(sk.after || [])].forEach((x, i) => {
    if (typeof x.c !== 'string') err(`${tag}：骨架第 ${i + 1} 行缺 c`);
    if (x.c && x.c.trim() && !x.note) warn(`${tag}：骨架第 ${i + 1} 行没有 note`);
  });

  /* 真跑样例 */
  const code = [];
  (sk.before || []).forEach(x => code.push(x.c));
  if (newFmt) {
    P.steps.forEach(st => (st.code || []).forEach(x => code.push(typeof x === 'string' ? x : x.c)));
  } else {
    (P.lines || []).forEach(l => code.push(l.ok ? l.code : (l.fix || l.code)));
  }
  (sk.after || []).forEach(x => code.push(x.c));
  const srcText = code.join('\n');
  const input = (P.full || {}).input != null ? P.full.input : s.sampleIn;
  const r = CPP.run(srcText, input);
  if (r.error) {
    err(`${tag}：拼出来的代码跑不通 —— ${r.error}`);
  } else {
    const got = String(r.text).replace(/\s+$/, '');
    const want = String(s.sampleOut).replace(/\s+$/, '');
    if (got !== want) err(`${tag}：样例不对。输入「${input}」期望「${want}」，实际「${got}」`);
    else console.log(`     ${JSON.stringify(input)} → ${JSON.stringify(got)} ✅`);
  }
  if (!Array.isArray((P.full || {}).explain) && !((P.full || {}).pages || []).length) err(`${tag}：缺 full.explain 或 full.pages`);
});

console.log('\n─────────────────────────────');
console.log(bad === 0 ? '这个文件校验通过 ✅' : `发现 ${bad} 个问题 ❌`);
process.exit(bad === 0 ? 0 : 1);
