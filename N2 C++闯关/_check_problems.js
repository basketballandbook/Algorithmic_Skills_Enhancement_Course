/* ============================================================
   _check_problems.js  ——  校验题目（js/data/problem_*.js）
   重点：把「骨架 + 每个子问题的代码」拼起来真跑一遍，看输出对不对得上样例
   新格式：steps + combine；老格式：points/parts/lines 仍然兼容
   ============================================================ */
const fs = require('fs');
const path = require('path');
const CPP = require(path.join(__dirname, 'js', 'cpp.js'));

function loadProblems(dataDir) {
  const out = [];
  if (!fs.existsSync(dataDir)) return out;
  fs.readdirSync(dataDir)
    .filter(f => /^problems?_.*\.js$/.test(f))
    .sort()
    .forEach(f => {
      try {
        const win = {};
        new Function('window', fs.readFileSync(path.join(dataDir, f), 'utf8'))(win);
        Object.keys(win).filter(k => /^PROBLEM_/.test(k)).forEach(k => out.push(win[k]));
      } catch (e) {
        console.log('  ✗ ' + f + ' 解析失败：' + e.message);
      }
    });
  return out;
}

/* 拼出完整代码 */
function assemble(P) {
  const lines = [];
  (P.skeleton.before || []).forEach(x => lines.push(x.c));
  if (Array.isArray(P.steps) && P.steps.length) {
    P.steps.forEach(st => (st.code || []).forEach(x => lines.push(typeof x === 'string' ? x : (x.c || ''))));
  } else {
    (P.lines || []).forEach(l => lines.push(l.ok ? l.code : (l.fix || l.code)));
  }
  (P.skeleton.after || []).forEach(x => lines.push(x.c));
  return lines.join('\n');
}

function checkProblems(list, err, warn) {
  list.forEach(P => {
    const tag = (P.no || P.id || '?') + ' ' + (P.title || '');
    console.log('  ▶ ' + tag);

    /* 题目 */
    const s = P.statement || {};
    if (!P.no || !P.title) err(`${tag}：缺 no / title`);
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
          if (typeof x !== 'string' && String(c).trim() && !String(x.note || '').trim()) {
            err(`${t} 第 ${k + 1} 行：缺 note（跑样例那一屏每行都要有注释）`);
          }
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
      const hasCombine = (Array.isArray(cb.list) && cb.list.length) || (Array.isArray(cb.body) && cb.body.length) || hards.length > 0;
      if (!hasCombine) err(`${tag}：缺 combine.list / combine.body / combine.hard（怎么拼起来）`);
      hards.forEach((hard, hi) => {
        if (!Array.isArray(hard.demo) || hard.demo.length < 2) {
          err(`${tag}：combine.hard[${hi + 1}] 缺 demo（拿样例走一遍的数据变化）`);
        }
      });
      if (Array.isArray(cb.list)) {
        cb.list.forEach((x, k) => {
          if (!x || !x.text) err(`${tag}：combine.list 第 ${k + 1} 条缺 text`);
        });
      }
    } else {
      /* ---------- 老格式：要点 / 子问题 / 逐行 ---------- */
      const tf = (P.points || {}).tf || [];
      if (tf.length !== 5) err(`${tag}：要点判断题应有 5 道，实际 ${tf.length}`);
      tf.forEach((q, i) => {
        if (!q.q) err(`${tag} 判断${i + 1}：缺题干`);
        if (typeof q.a !== 'boolean') err(`${tag} 判断${i + 1}：a 必须是 true/false`);
        if (!q.why) err(`${tag} 判断${i + 1}：缺 why`);
      });
      const yes = tf.filter(q => q.a === true).length;
      if (yes < 2 || yes > 4) err(`${tag}：要点判断题「对」有 ${yes} 道，应在 2~4 道之间`);

      const parts = (P.parts || {}).list || [];
      if (parts.length < 2) err(`${tag}：子问题少于 2 个`);
      const order = (P.parts || {}).order;
      if (!Array.isArray(order) || order.length !== parts.length ||
          order.slice().sort().join(',') !== parts.map((_, i) => i).join(',')) {
        err(`${tag}：parts.order 必须是 0…${parts.length - 1} 的一个排列`);
      }

      const lines = P.lines || [];
      if (!lines.length) err(`${tag}：没有逐行写的代码（lines）`);
      lines.forEach((l, i) => {
        const t = `${tag} 第 ${i + 1} 行`;
        if (!l.code) err(`${t}：缺 code`);
        if (typeof l.ok !== 'boolean') err(`${t}：ok 必须是 true/false`);
        if (!l.why) err(`${t}：缺 why`);
        if (!l.note) err(`${t}：缺 note（拼进完整代码时的解释）`);
        if (typeof l.part !== 'number' || l.part < 0 || l.part >= parts.length) err(`${t}：part 指向的子问题不存在`);
        if (l.ok === false && !l.fix) err(`${t}：写错了就要给 fix（正确写法）`);
      });
    }

    /* 骨架 */
    const sk = P.skeleton || {};
    if (!(sk.before || []).some(x => /#include/.test(x.c))) err(`${tag}：骨架里没有 #include`);
    if (!(sk.after || []).some(x => /return\s+0/.test(x.c))) err(`${tag}：骨架里没有 return 0`);
    [...(sk.before || []), ...(sk.after || [])].forEach((x, i) => {
      if (x.c && String(x.c).trim() && !String(x.note || '').trim()) err(`${tag}：骨架第 ${i + 1} 行缺 note（跑样例要注释）`);
    });

    /* 真跑一遍：正确写法 + 样例输入，看输出对不对 */
    const code = assemble(P);
    const input = (P.full || {}).input != null ? P.full.input : s.sampleIn;
    const r = CPP.run(code, input);
    if (r.error) err(`${tag}：拼出来的代码跑不通 —— ${r.error}`);
    else {
      const got = String(r.text).replace(/\s+$/, '');
      const want = String(s.sampleOut).replace(/\s+$/, '');
      if (got !== want) err(`${tag}：跑样例不对。期望「${want}」，实际「${got}」`);
      else console.log(`     样例 ${JSON.stringify(input)} → ${JSON.stringify(got)} ✅`);
    }
    if (!Array.isArray((P.full || {}).explain) && !((P.full || {}).pages || []).length) err(`${tag}：缺 full.explain 或 full.pages`);
  });
  return list.length;
}

module.exports = checkProblems;
module.exports.loadProblems = loadProblems;
module.exports.assemble = assemble;
