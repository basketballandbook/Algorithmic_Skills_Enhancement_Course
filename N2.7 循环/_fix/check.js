/* ============================================================
   N2.7 循环 / _fix/check.js —— 题面润色校验
   用法：node _fix/check.js _fix/in/batch_001.json _fix/out/batch_001.json
   ============================================================ */
const fs = require('fs');

const len = s => [...String(s == null ? '' : s)].length;
const BAN = ['数据保证', '答案不超过', '答案不会超过', '范围：', '注意：', '试问', '求出', '综上所述', '值得注意的是'];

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

function linesOf(s) {
  const t = String(s == null ? '' : s).replace(/\s+$/, '');
  if (!t) return 0;
  return t.split('\n').length;
}

function checkStatement(src, out, err) {
  const tag = out && out.no ? out.no : '(没题号)';
  const st = (out && out.statement) || {};
  const old = src.statement;

  if (!Array.isArray(st.body) || st.body.length < 2 || st.body.length > 3) {
    err(tag + '：body 要 2~3 段（现在 ' + (Array.isArray(st.body) ? st.body.length : 0) + '）');
  } else {
    st.body.forEach((t, i) => {
      if (len(t) < 12 || len(t) > 85) err(tag + ' body 第' + (i + 1) + '段：要 12~85 字（现在 ' + len(t) + '）');
      htmlIssues(t).forEach(w => err(tag + ' body 第' + (i + 1) + '段：' + w));
      BAN.forEach(b => { if (String(t).indexOf(b) >= 0) err(tag + ' body 第' + (i + 1) + '段：出现内部话「' + b + '」'); });
    });
    const same = JSON.stringify(st.body) === JSON.stringify(old.body);
    if (same) err(tag + '：body 和原来一模一样，没润色');
  }

  if (!Array.isArray(st.io) || st.io.length < 2 || st.io.length > 3) {
    err(tag + '：io 要 2 条（最多 3 条）');
  } else {
    if (!/^输入[:：]/.test(st.io[0])) err(tag + '：io 第 1 条要以「输入：」开头');
    if (!/^输出[:：]/.test(st.io[st.io.length - 1])) err(tag + '：最后一条要以「输出：」开头');
    st.io.forEach((t, i) => {
      if (len(t) < 8 || len(t) > 72) err(tag + ' io 第' + (i + 1) + '条：要 8~72 字（现在 ' + len(t) + '）');
      htmlIssues(t).forEach(w => err(tag + ' io 第' + (i + 1) + '条：' + w));
      BAN.forEach(b => { if (String(t).indexOf(b) >= 0) err(tag + ' io 第' + (i + 1) + '条：出现内部话「' + b + '」'); });
    });

    /* 输入描述和样例行数对不对得上 */
    const inText = st.io[0];
    const inLines = linesOf(old.sampleIn);
    if (/第二行/.test(inText) && inLines < 2) err(tag + '：输入说「第二行」，可样例输入只有 ' + inLines + ' 行');
    if (!/行|个整数|个数/.test(inText)) err(tag + '：输入那条没说清「几行 / 几个数」');

    /* 输出描述和样例输出对不对得上 */
    const outText = st.io[st.io.length - 1];
    const outLines = linesOf(old.sampleOut);
    if (/一行/.test(outText) && outLines > 1) err(tag + '：输出说「一行」，可样例输出有 ' + outLines + ' 行');
    if (outLines === 1 && /每行|若干行/.test(outText)) err(tag + '：输出说「每行/若干行」，可样例输出只有 1 行');
  }

  if (st.hint != null && String(st.hint).trim() !== '') {
    if (len(st.hint) > 60) err(tag + '：hint 要 ≤ 60 字（现在 ' + len(st.hint) + '）');
    htmlIssues(st.hint).forEach(w => err(tag + ' hint：' + w));
    BAN.forEach(b => { if (String(st.hint).indexOf(b) >= 0) err(tag + ' hint：出现内部话「' + b + '」'); });
  }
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
    checkStatement(src, hit, err);
  });
  outs.forEach(o => { if (o && o.no && !ins.some(s => s.no === o.no)) err(o.no + '：多出来的题'); });
  return errors;
}

module.exports = {
  check,
  single(src, out) {
    const errors = [];
    checkStatement(src, out, m => errors.push(m));
    return { errors };
  }
};

if (require.main === module) {
  const [inFile, outFile] = [process.argv[2], process.argv[3]];
  if (!inFile || !outFile) { console.log('用法：node _fix/check.js <in.json> <out.json>'); process.exit(2); }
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
