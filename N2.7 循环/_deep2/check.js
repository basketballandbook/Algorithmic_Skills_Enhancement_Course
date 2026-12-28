/* ============================================================
   N2.7 循环 / _deep2/check.js —— 三遍打磨校验
   用法：node _deep2/check.js _deep2/in/batch_001.json _deep2/out/batch_001.json
   ============================================================ */
const fs = require('fs');
const path = require('path');
const CPP = require(path.join(__dirname, '..', 'js', 'cpp.js'));

const len = s => [...String(s == null ? '' : s)].length;
const BAN = ['这个子问题只做一件事', '都记好了', '综上所述', '值得注意的是', '以上', '读入数据', '输出结果'];
const segs = t => String(t || '').split('→').map(x => x.trim()).filter(Boolean);

function htmlIssues(t) {
  const s = String(t || '');
  const bad = [];
  const stripped = s.replace(/<\/?code>/g, '').replace(/<\/?b>/g, '');
  if (stripped.indexOf('<') >= 0) bad.push('有没转义的 <');
  if (stripped.indexOf('>') >= 0) bad.push('有没转义的 >');
  const amp = s.replace(/&lt;|&gt;|&amp;|&nbsp;/g, '');
  if (amp.indexOf('&') >= 0) bad.push('有单独的 &');
  return bad;
}

function braceDelta(s) {
  const t = String(s).replace(/"(\\.|[^"\\])*"/g, '""').replace(/'(\\.|[^'\\])*'/g, "''");
  let d = 0;
  for (const ch of t) { if (ch === '{') d++; else if (ch === '}') d--; }
  return d;
}

/* in/ 里的题不带宽 skeleton，就从带行号的 program 里把「不属于任何一步」的行捞出来 */
function deriveSkeleton(P) {
  if (P.skeleton) return P.skeleton;
  const flat = (P.steps || []).reduce((a, s) => a.concat((s.code || []).map(x => String(x && x.c != null ? x.c : x))), []);
  const rows = String(P.program || '').split('\n').map(l => l.replace(/^\s*\d+\s\|\s?/, ''));
  if (!rows.length || !flat.length) return { before: [], after: [] };
  let j = 0, first = -1, last = -1;
  rows.forEach((r, i) => {
    if (j < flat.length && r === flat[j]) { if (first < 0) first = i; last = i; j++; }
  });
  if (j !== flat.length) return { before: [], after: [] };
  return {
    before: rows.slice(0, first).map(c => ({ c })),
    after: rows.slice(last + 1).map(c => ({ c }))
  };
}

function assemble(P, upto, close) {
  const rows = [];
  (P.skeleton.before || []).forEach(x => rows.push(x.c));
  let depth = 0;
  (P.steps || []).slice(0, upto).forEach(st => (st.code || []).forEach(x => { rows.push(x.c); depth += braceDelta(x.c); }));
  if (close) while (depth > 0) { rows.push('    }'); depth--; }
  (P.skeleton.after || []).forEach(x => rows.push(x.c));
  return rows.join('\n');
}

function stepKind(s) {
  const c = (s.code || []).map(x => x.c).join('\n');
  const loop = /for\s*\(|while\s*\(/.test(c);
  const iff = /if\s*\(/.test(c);
  const read = /cin\s*>>/.test(c);
  const write = /cout\s*<</.test(c);
  const calc = /[+\-*\/%]/.test(c.replace(/"[^"]*"/g, '""'));
  if (!read && !write && !loop && !iff) return 'decl';
  if (read && !write && !loop && !iff && !calc) return 'input';
  if (write && !read && !loop && !iff && !calc) return 'output';
  return 'work';
}

function checkProblem(src, out, err, warn) {
  const tag = (out && out.no) || '(没题号)';
  if (out.passes !== 3) err(tag + '：passes 要写 3');
  if (!Array.isArray(out.notes) || out.notes.length !== 3) err(tag + '：notes 要 3 条（三遍各一条）');
  else out.notes.forEach((n, i) => { if (len(n) < 6 || len(n) > 46) err(tag + ' notes 第' + (i + 1) + '条：要 6~46 字'); });

  if (!Array.isArray(out.steps)) { err(tag + '：没有 steps'); return; }
  if (out.steps.length < 2 || out.steps.length > 5) err(tag + '：steps 要 2~5 个（现在 ' + out.steps.length + '）');

  /* 代码必须一条不差、顺序不变 */
  const orig = (src.steps || []).reduce((a, s) => a.concat((s.code || []).map(x => x.c)), []);
  const neu = out.steps.reduce((a, s) => a.concat((s.code || []).map(x => (x && x.c != null ? x.c : ''))), []);
  if (orig.length !== neu.length) err(tag + '：代码行数变了（应 ' + orig.length + '，给 ' + neu.length + '）');
  else orig.forEach((c, i) => { if (String(c) !== String(neu[i])) err(tag + '：第 ' + (i + 1) + ' 行代码被改或顺序变了'); });

  /* 步数和行数配得上 */
  const codeLines = out.steps.reduce((n, s) => n + ((s.code || []).filter(x => x && String(x.c || '').trim()).length), 0);
  if (codeLines >= 10 && out.steps.length < 3) err(tag + '：代码 ' + codeLines + ' 行，至少要 3 步');
  if (codeLines >= 16 && out.steps.length < 4) err(tag + '：代码 ' + codeLines + ' 行，至少要 4 步');

  out.steps.forEach((s, i) => {
    const t = tag + ' 第' + (i + 1) + '步';
    if (!s || typeof s !== 'object') { err(t + '：空'); return; }
    if (len(s.title) < 2 || len(s.title) > 24) err(t + '：title 要 2~24 字');
    if (len(s.lead) < 8 || len(s.lead) > 78) err(t + '：lead 要 8~78 字');
    if (len(s.trace) < 10) err(t + '：缺 trace');
    else {
      const ss = segs(s.trace);
      if (ss.length < 2 || ss.length > 4) err(t + '：trace 要 2~4 段');
      if (ss.some(x => len(x) > 14)) err(t + '：trace 有一段超过 14 字');
    }
    if (!Array.isArray(s.list) || s.list.length < 2 || s.list.length > 5) err(t + '：list 要 2~5 条');
    else s.list.forEach((x, k) => {
      if (!x || !String(x.icon || '').trim()) err(t + ' list 第' + (k + 1) + '条：缺 icon');
      if (len(x && x.text) < 4 || len(x && x.text) > 58) err(t + ' list 第' + (k + 1) + '条：要 4~58 字（现在 ' + len(x && x.text) + '）');
      htmlIssues(x && x.text).forEach(w => err(t + ' list 第' + (k + 1) + '条：' + w));
    });
    if (!Array.isArray(s.code) || !s.code.length) err(t + '：code 空');
    else s.code.forEach((x, k) => {
      if (!x || x.c == null || !String(x.c).trim()) err(t + ' 第' + (k + 1) + '行：代码是空的');
      if (len(x && x.note) < 1 || len(x && x.note) > 28) err(t + ' 第' + (k + 1) + '行：note 要 1~28 字');
      htmlIssues(x && x.note).forEach(w => err(t + ' 第' + (k + 1) + '行：' + w));
    });
    if (len(s.after) < 4 || len(s.after) > 78) err(t + '：after 要 4~78 字');
    if (!Array.isArray(s.think) || s.think.length !== 3) err(t + '：think 要正好 3 条');
    else s.think.forEach((x, k) => {
      if (len(x && x.q) < 6 || len(x && x.q) > 52) err(t + ' 想一想' + (k + 1) + '：问题要 6~52 字');
      if (len(x && x.a) < 3 || len(x && x.a) > 74) err(t + ' 想一想' + (k + 1) + '：答案要 3~74 字');
      htmlIssues(x && x.q).forEach(w => err(t + ' 想一想' + (k + 1) + '问题：' + w));
      htmlIssues(x && x.a).forEach(w => err(t + ' 想一想' + (k + 1) + '答案：' + w));
    });
    if (len(s.gotcha) < 6 || len(s.gotcha) > 82) err(t + '：gotcha 要 6~82 字');
    if (/(读入|输入|输出结果|打印结果|先读)/.test(String(s.title).trim())) err(t + '：title 不能叫「' + s.title + '」，要用本领名');

    const k = stepKind(s);
    if (k === 'input') err(t + '：这一步只有读入，不能单独成步');
    if (k === 'output') warn(t + '：这一步只有打印，能并进方法里更好');
    if (k === 'decl') warn(t + '：这一步只声明了盒子，和下一步合成一个方法更好');

    BAN.forEach(b => { if (JSON.stringify(s).indexOf(b) >= 0) err(t + '：出现套话「' + b + '」'); });
  });

  /* hard */
  const hs = out.hard;
  if (!Array.isArray(hs) || hs.length < 1 || hs.length > 2) { err(tag + '：hard 要 1~2 块'); }
  else {
    const sampleOut = String((src.statement && src.statement.sampleOut) || '').trim().split(/\s+/)[0];
    const program = String(src.program || '');
    hs.forEach((b, i) => {
      const t = tag + ' hard[' + (i + 1) + ']';
      if (len(b.title) < 6 || len(b.title) > 36) err(t + '：title 要 6~36 字');
      if (len(b.lead) < 10 || len(b.lead) > 90) err(t + '：lead 要 10~90 字');
      if (!Array.isArray(b.list) || b.list.length < 2 || b.list.length > 5) err(t + '：list 要 2~5 条');
      else b.list.forEach((x, k) => {
        if (!x || !String(x.icon || '').trim()) err(t + ' list 第' + (k + 1) + '条：缺 icon');
        if (len(x && x.text) < 6 || len(x && x.text) > 66) err(t + ' list 第' + (k + 1) + '条：要 6~66 字');
      });
      if (!Array.isArray(b.demo) || b.demo.length < 2 || b.demo.length > 7) err(t + '：demo 要 2~7 行');
      else {
        const last = b.demo[b.demo.length - 1];
        if (!last || last.ok !== null) err(t + '：demo 最后一行 ok 要 null');
        const all = b.demo.map(r => ((r && r.state) || '') + ' ' + ((r && r.at) || '')).join(' ');
        if (sampleOut && all.indexOf(sampleOut) < 0) err(t + '：demo 里没出现样例输出「' + sampleOut + '」');
      }
      if (len(b.tip) < 8 || len(b.tip) > 68) err(t + '：tip 要 8~68 字');
    });
  }

  /* 每步单独跑 + 整体样例 */
  const P = { steps: out.steps, skeleton: deriveSkeleton(src) };
  out.steps.forEach((s, i) => {
    const r = CPP.run(assemble(P, i + 1, true), String((src.statement || {}).sampleIn || ''));
    if (r.error) err(tag + '：第 ' + (i + 1) + ' 步单独跑不通 —— ' + r.error);
  });
  const rAll = CPP.run(assemble(P, out.steps.length, false), String((src.statement || {}).sampleIn || ''));
  if (rAll.error) err(tag + '：完整程序跑不通 —— ' + rAll.error);
  else {
    const got = String(rAll.text).replace(/\s+$/, '');
    const want = String(((src.statement || {}).sampleOut) || '').replace(/\s+$/, '');
    if (got !== want) err(tag + '：样例输出不对（期望 ' + JSON.stringify(want) + '，实际 ' + JSON.stringify(got) + '）');
  }
}

function check(inData, outData) {
  const errors = [], warns = [];
  const err = m => errors.push(m);
  const warn = m => warns.push(m);
  const ins = inData.problems || [];
  const outs = (outData && Array.isArray(outData.problems)) ? outData.problems : [];
  if (outs.length !== ins.length) err('题目数量不对：应 ' + ins.length + '，给 ' + outs.length);
  ins.forEach(src => {
    const hit = outs.find(x => x && String(x.no).toUpperCase() === String(src.no).toUpperCase());
    if (!hit) { err(src.no + '：缺这道题'); return; }
    checkProblem(src, hit, err, warn);
  });
  outs.forEach(o => { if (o && o.no && !ins.some(s => s.no === o.no)) err(o.no + '：多出来的题'); });
  errors.warns = warns;
  return errors;
}

module.exports = {
  check,
  single(src, out) {
    const errors = [], warns = [];
    checkProblem(src, out, m => errors.push(m), m => warns.push(m));
    return { errors, warns };
  }
};

if (require.main === module) {
  const [inFile, outFile] = [process.argv[2], process.argv[3]];
  if (!inFile || !outFile) { console.log('用法：node _deep2/check.js <in.json> <out.json>'); process.exit(2); }
  const inputData = JSON.parse(fs.readFileSync(inFile, 'utf8'));
  let outData;
  try { outData = JSON.parse(fs.readFileSync(outFile, 'utf8')); }
  catch (e) { console.log('✗ ' + outFile + ' 读不了（JSON 格式错）：' + e.message); process.exit(1); }
  const errors = check(inputData, outData);
  (errors.warns || []).slice(0, 10).forEach(w => console.log('  ! ' + w));
  if (!errors.length) {
    console.log('✅ ' + outFile + ' 全绿：' + (outData.problems || []).map(p => p.no).join('、'));
    process.exit(0);
  }
  errors.slice(0, 40).forEach(e => console.log('  ✗ ' + e));
  if (errors.length > 40) console.log('  ……还有 ' + (errors.length - 40) + ' 条');
  console.log('✗ 共 ' + errors.length + ' 个问题');
  process.exit(1);
}
