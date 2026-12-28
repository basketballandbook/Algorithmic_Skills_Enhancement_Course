/* ============================================================
   N2.7 循环 / _build/check.js
   校验一道题的完整数据：结构 + 长度 + 真跑样例 + 每一步跑得通
   用法：node _build/check.js _build/in/batch_001.json _build/out/batch_001.json
   ============================================================ */
const fs = require('fs');
const path = require('path');
const CPP = require(path.join(__dirname, '..', 'js', 'cpp.js'));

const len = s => [...String(s == null ? '' : s)].length;
const BAN = ['这个子问题只做一件事', '都记好了', '综上所述', '值得注意的是', '以上', '如图所示'];
const UNSUPPORTED = [
  [/\bscanf\s*\(/, 'scanf'],
  [/\bgetline\s*\(/, 'getline'],
  [/\bswitch\s*\(/, 'switch'],
  [/\bdo\s*\{/, 'do-while'],
  [/\bstruct\b/, 'struct'],
  [/\bclass\b/, 'class'],
  [/\bstring\b/, 'string'],
  [/\bstd::/, 'std::'],
  [/#define\b/, '#define'],
  [/\bsizeof\b/, 'sizeof'],
  [/\[[^\]]*\]\s*\[/, '二维数组']
];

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
const segs = t => String(t || '').split('→').map(x => x.trim()).filter(Boolean);

function braceDelta(s) {
  const t = String(s).replace(/"(\\.|[^"\\])*"/g, '""').replace(/'(\\.|[^'\\])*'/g, "''");
  let d = 0;
  for (const ch of t) { if (ch === '{') d++; else if (ch === '}') d--; }
  return d;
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

function checkProblem(src, P, err) {
  const tag = P && P.no ? P.no : '(没题号)';
  if (!P || typeof P !== 'object') { err(tag + '：不是对象'); return; }
  if (P.no !== src.no) err(tag + '：题号被改了（应 ' + src.no + '）');
  if (P.group !== src.group) err(tag + '：group 应保持 ' + src.group);
  if (!P.title || len(P.title) > 26) err(tag + '：title 空或超过 26 字');
  if (P.difficulty !== '入门') err(tag + '：difficulty 统一写「入门」');
  if (!P.scene) err(tag + '：缺 scene');

  const st = P.statement || {};
  if (!Array.isArray(st.body) || !st.body.length) err(tag + '：statement.body 空');
  if (!Array.isArray(st.io) || st.io.length < 2) err(tag + '：statement.io 至少「输入」「输出」两条');
  if (!String(st.sampleIn || '').trim()) err(tag + '：缺 sampleIn');
  if (!String(st.sampleOut || '').trim()) err(tag + '：缺 sampleOut');
  (st.body || []).concat(st.io || []).forEach(t => htmlIssues(t).forEach(w => err(tag + ' 题面：' + w)));
  if (htmlIssues(st.hint || '').length) err(tag + ' hint：HTML 写错了');

  if (!Array.isArray(P.steps) || P.steps.length < 2 || P.steps.length > 5) err(tag + '：steps 要 2~5 个');
  (P.steps || []).forEach((s, i) => {
    const t = tag + ' 第' + (i + 1) + '步';
    if (!s || typeof s !== 'object') { err(t + '：空'); return; }
    if (len(s.title) < 2 || len(s.title) > 22) err(t + '：title 要 2~22 字');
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
      if (len(x && x.text) < 4 || len(x && x.text) > 56) err(t + ' list 第' + (k + 1) + '条：要 4~56 字（现在 ' + len(x && x.text) + '）');
      htmlIssues(x && x.text).forEach(w => err(t + ' list 第' + (k + 1) + '条：' + w));
    });
    if (!Array.isArray(s.code) || !s.code.length) err(t + '：code 空');
    else s.code.forEach((x, k) => {
      if (!x || typeof x.c !== 'string' || !x.c.trim()) err(t + ' 第' + (k + 1) + '行：c 是空的');
      if (len(x && x.note) < 1 || len(x && x.note) > 28) err(t + ' 第' + (k + 1) + '行：note 要 1~28 字');
    });
    if (len(s.after) < 4 || len(s.after) > 78) err(t + '：after 要 4~78 字');
    if (!Array.isArray(s.think) || s.think.length !== 3) err(t + '：think 要正好 3 条');
    else s.think.forEach((x, k) => {
      if (len(x && x.q) < 6 || len(x && x.q) > 52) err(t + ' 想一想' + (k + 1) + '：问题要 6~52 字');
      if (len(x && x.a) < 3 || len(x && x.a) > 74) err(t + ' 想一想' + (k + 1) + '：答案要 3~74 字');
    });
    if (len(s.gotcha) < 6 || len(s.gotcha) > 82) err(t + '：gotcha 要 6~82 字');
    BAN.forEach(b => { if (JSON.stringify(s).indexOf(b) >= 0) err(t + '：出现套话「' + b + '」'); });
  });

  /* 骨架 */
  const sk = P.skeleton || {};
  if (!(sk.before || []).some(x => /#include/.test(x.c || ''))) err(tag + '：骨架里没有 #include');
  if (!(sk.after || []).some(x => /return\s+0/.test(x.c || ''))) err(tag + '：骨架里没有 return 0');
  [...(sk.before || []), ...(sk.after || [])].forEach((x, i) => {
    if (x && x.c && String(x.c).trim() && !String(x.note || '').trim()) err(tag + '：骨架第 ' + (i + 1) + ' 行缺 note');
  });

  /* hard */
  const hards = (P.combine && P.combine.hard) || null;
  const hs = !hards ? [] : (Array.isArray(hards) ? hards : [hards]);
  if (!hs.length) err(tag + '：缺 combine.hard');
  if (hs.length > 2) err(tag + '：combine.hard 最多 2 块');
  hs.forEach((b, i) => {
    const t = tag + ' hard[' + (i + 1) + ']';
    if (len(b.title) < 6 || len(b.title) > 36) err(t + '：title 要 6~36 字');
    if (len(b.lead) < 10 || len(b.lead) > 90) err(t + '：lead 要 10~90 字');
    if (!Array.isArray(b.list) || b.list.length < 2 || b.list.length > 5) err(t + '：list 要 2~5 条');
    if (!Array.isArray(b.demo) || b.demo.length < 2 || b.demo.length > 7) err(t + '：demo 要 2~7 行');
    else {
      const last = b.demo[b.demo.length - 1];
      if (!last || last.ok !== null) err(t + '：demo 最后一行 ok 要 null');
      b.demo.forEach((r, k) => {
        if (!r || !r.at || !r.state) err(t + ' demo 第' + (k + 1) + '行：要有 at 和 state');
      });
    }
    if (len(b.tip) < 8 || len(b.tip) > 68) err(t + '：tip 要 8~68 字');
  });

  /* 不认识的语法 */
  const code = assemble(P, (P.steps || []).length, false);
  UNSUPPORTED.forEach(([re, name]) => { if (re.test(code)) err(tag + '：用了不支持的语法「' + name + '」'); });

  /* 真跑样例 */
  const r = CPP.run(code, String(st.sampleIn || ''));
  if (r.error) { err(tag + '：程序跑不通 —— ' + r.error); return; }
  const got = String(r.text).replace(/\s+$/, '');
  const want = String(st.sampleOut || '').replace(/\s+$/, '');
  if (got !== want) err(tag + '：样例不对。期望 ' + JSON.stringify(want) + '，实际 ' + JSON.stringify(got));

  /* 每一步单独跑得通 */
  (P.steps || []).forEach((s, i) => {
    const c2 = assemble(P, i + 1, true);
    const r2 = CPP.run(c2, String(st.sampleIn || ''));
    if (r2.error) err(tag + '：第 ' + (i + 1) + ' 步单独跑不通 —— ' + r2.error);
  });
}

function check(inData, outData) {
  const errors = [];
  const err = m => errors.push(m);
  const ins = inData.problems || [];
  const outs = (outData && Array.isArray(outData.problems)) ? outData.problems : [];
  if (outs.length !== ins.length) err('题目数量不对：应 ' + ins.length + '，给 ' + outs.length);
  ins.forEach(src => {
    const hit = outs.find(x => x && String(x.no).toUpperCase() === String(src.no).toUpperCase());
    if (!hit) { err(src.no + '：缺这道题'); return; }
    checkProblem(src, hit, err);
  });
  outs.forEach(o => { if (o && o.no && !ins.some(s => s.no === o.no)) err(o.no + '：多出来的题'); });
  return errors;
}

module.exports = {
  check,
  single(src, out) {
    const errors = [];
    checkProblem(src, out, m => errors.push(m));
    return { errors };
  }
};

if (require.main === module) {
  const [inFile, outFile] = [process.argv[2], process.argv[3]];
  if (!inFile || !outFile) { console.log('用法：node _build/check.js <in.json> <out.json>'); process.exit(2); }
  const inputData = JSON.parse(fs.readFileSync(inFile, 'utf8'));
  let outData;
  try { outData = JSON.parse(fs.readFileSync(outFile, 'utf8')); }
  catch (e) { console.log('✗ ' + outFile + ' 读不了（JSON 格式错）：' + e.message); process.exit(1); }
  const errors = check(inputData, outData);
  if (!errors.length) {
    console.log('✅ ' + outFile + ' 全绿：' + (outData.problems || []).map(p => p.no).join('、'));
    process.exit(0);
  }
  errors.slice(0, 40).forEach(e => console.log('  ✗ ' + e));
  if (errors.length > 40) console.log('  ……还有 ' + (errors.length - 40) + ' 条');
  console.log('✗ 共 ' + errors.length + ' 个问题');
  process.exit(1);
}
