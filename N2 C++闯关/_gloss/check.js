/* ============================================================
   _gloss/check.js —— 校验「📖 里面的词」数据
   用法：node _gloss/check.js _gloss/in/batch_001.json _gloss/out/batch_001.json
   ============================================================ */
const fs = require('fs');

const len = s => [...String(s == null ? '' : s)].length;
const BAN = ['这个子问题只做一件事', '都记住了', '综上所述', '值得注意的是', '以上'];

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

function checkGlossary(src, out, err) {
  const tag = (out && out.no) || '(没题号)';
  if (!Array.isArray(out.glossary)) { err(tag + '：缺 glossary 数组（没有就写 []）'); return; }
  if (out.glossary.length > 3) err(tag + '：最多 3 条（现在 ' + out.glossary.length + '）');

  const terms = new Set();
  out.glossary.forEach((g, i) => {
    const t = tag + ' 第' + (i + 1) + '条';
    if (!g || !g.term) { err(t + '：缺 term'); return; }
    if (len(g.term) < 2 || len(g.term) > 12) err(t + '：term 要 2~12 字（现在 ' + len(g.term) + '「' + g.term + '」）');
    if (terms.has(g.term)) err(t + '：term 重复了「' + g.term + '」');
    terms.add(g.term);
    if (len(g.text) < 10 || len(g.text) > 90) err(t + '：说明要 10~90 字（现在 ' + len(g.text) + '）');
    if (!g.example) err(t + '：缺 example');
    else {
      if (len(g.example) < 6 || len(g.example) > 80) err(t + '：例子要 6~80 字（现在 ' + len(g.example) + '）');
      if (!/[0-9]/.test(g.example)) err(t + '：例子要带数字（比如「2、3、5 是质数」）');
    }
    [g.text, g.example].forEach(txt => htmlIssues(txt).forEach(w => err(t + '：' + w)));
    BAN.forEach(b => { if (JSON.stringify(g).indexOf(b) >= 0) err(t + '：出现套话「' + b + '」'); });
    if (String(g.term).indexOf('<') >= 0) err(t + '：term 里不要写 HTML');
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
    checkGlossary(src, hit, err);
  });
  outs.forEach(o => { if (o && o.no && !ins.some(s => s.no === o.no)) err(o.no + '：多出来的题'); });
  return errors;
}

module.exports = {
  check,
  single(src, out) {
    const errors = [];
    checkGlossary(src, out, m => errors.push(m));
    return { errors };
  }
};

if (require.main === module) {
  const [inFile, outFile] = [process.argv[2], process.argv[3]];
  if (!inFile || !outFile) { console.log('用法：node _gloss/check.js <in.json> <out.json>'); process.exit(2); }
  const inputData = JSON.parse(fs.readFileSync(inFile, 'utf8'));
  let outData;
  try { outData = JSON.parse(fs.readFileSync(outFile, 'utf8')); }
  catch (e) { console.log('✗ ' + outFile + ' 读不了（JSON 格式错）：' + e.message); process.exit(1); }
  const errors = check(inputData, outData);
  if (!errors.length) {
    const n = (outData.problems || []).reduce((s, p) => s + (p.glossary || []).length, 0);
    console.log('✅ ' + outFile + ' 全绿：' + (outData.problems || []).length + ' 道题，' + n + ' 条概念');
    process.exit(0);
  }
  errors.slice(0, 40).forEach(e => console.log('  ✗ ' + e));
  if (errors.length > 40) console.log('  ……还有 ' + (errors.length - 40) + ' 条');
  console.log('✗ 共 ' + errors.length + ' 个问题');
  process.exit(1);
}
