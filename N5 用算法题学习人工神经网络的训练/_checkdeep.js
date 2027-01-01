/* _checkdeep.js —— 论文详解的体检器
 *
 * 用法：
 *   node _checkdeep.js --shard d12-21.js     只查某个分片（子代理自检用）
 *   node _checkdeep.js                       全量查（并对照 300 篇数据看缺谁）
 */
const fs = require('fs');
const path = require('path');

const HERE = __dirname;
const SHARD_DIR = path.join(HERE, '_deep_shards');
const DATA_FILES = ['papersdata.js', 'papersdata2.js', 'papersdata3.js',
  'papersdata4.js', 'papersdata5.js', 'papersdata6.js', 'papersdata7.js',
  'papersdata8.js', 'papersdata9.js', 'papersdata10.js', 'papersdata11.js',
  'papersdata12.js'];

function loadPapers() {
  const src = DATA_FILES.map((f) => fs.readFileSync(path.join(HERE, f), 'utf8')).join('\n');
  return new Function(src + '\nreturn PAPERS;')();
}

function loadDeep(only) {
  const win = {};
  const files = only ? [only] : fs.readdirSync(SHARD_DIR).filter((f) => f.endsWith('.js'));
  const broken = [];
  for (const f of files) {
    const p = path.join(SHARD_DIR, f);
    if (!fs.existsSync(p)) return { win, missingFile: f };
    try {
      new Function('window', fs.readFileSync(p, 'utf8'))(win);
    } catch (e) {
      broken.push(f + '（' + e.message.split('\n')[0] + '）');
    }
  }
  return { win, broken };
}

const len = (s) => (typeof s === 'string' ? s.length : 0);
const BAD_TAG = /<\s*(script|div|span|br|b|i|p|img|a)\b/i;
const SEC0 = ['⓪', '0️', '0', '〇'];
const SEC1 = ['①', '1️', '1'];

function checkEntry(id, e) {
  const p = [];
  for (const k of ['t', 'lead', 'meta', 'blocks']) {
    if (!e[k]) p.push('#' + id + ' 缺 ' + k);
  }
  if (typeof e.t !== 'string' || len(e.t) < 8 || len(e.t) > 40) p.push('#' + id + ' t 长度 ' + len(e.t) + '（要 8–40）');
  if (typeof e.lead !== 'string' || len(e.lead) < 70 || len(e.lead) > 150) p.push('#' + id + ' lead 长度 ' + len(e.lead) + '（要 70–150）');
  if (!Array.isArray(e.meta) || e.meta.length < 5 || e.meta.length > 9) p.push('#' + id + ' meta 行数 ' + (e.meta ? e.meta.length : 0) + '（要 5–9）');
  else {
    for (const m of e.meta) {
      if (!m || !m.k || !m.v) { p.push('#' + id + ' meta 有缺 k/v 的行'); continue; }
      if (len(m.k) > 6) p.push('#' + id + ' meta 键太长: ' + m.k);
      if (len(m.v) < 8) p.push('#' + id + ' meta「' + m.k + '」值太短');
      if (BAD_TAG.test(m.v)) p.push('#' + id + ' meta「' + m.k + '」混进了 HTML 标签');
    }
  }
  if (!Array.isArray(e.blocks) || e.blocks.length < 11) p.push('#' + id + ' blocks ' + (e.blocks ? e.blocks.length : 0) + ' 块（至少 11）');
  else {
    const h0 = e.blocks[0].h || '', h1 = e.blocks[1].h || '';
    if (!SEC0.some((c) => h0.startsWith(c))) p.push('#' + id + ' 第一块不是 ⓪ 开头: ' + h0.slice(0, 12));
    if (!SEC1.some((c) => h1.startsWith(c))) p.push('#' + id + ' 第二块不是 ① 开头: ' + h1.slice(0, 12));
    let total = len(e.t) + len(e.lead);
    for (const [i, b] of e.blocks.entries()) {
      if (!b.h) p.push('#' + id + ' 第' + (i + 1) + '块缺 h');
      if (!b.p && !b.code) p.push('#' + id + ' 第' + (i + 1) + '块没有正文');
      if (b.p && !b.code && len(b.p) < 60) p.push('#' + id + ' 第' + (i + 1) + '块正文太短（' + len(b.p) + '）');
      if (b.p && b.code && len(b.p) < 8) p.push('#' + id + ' 第' + (i + 1) + '块代码前的说明太少');
      if (b.p && len(b.p) > 1200) p.push('#' + id + ' 第' + (i + 1) + '块正文过长（' + len(b.p) + '）');
      if (b.p && BAD_TAG.test(b.p)) p.push('#' + id + ' 第' + (i + 1) + '块混进 HTML 标签');
      if (b.code && BAD_TAG.test(b.code)) p.push('#' + id + ' 第' + (i + 1) + '块代码混进 HTML 标签');
      const stars = ((b.p || '') + (b.code || '')).match(/\*\*/g);
      if (stars && stars.length % 2 === 1) p.push('#' + id + ' 第' + (i + 1) + '块有落单的 **');
      total += len(b.h) + len(b.p) + len(b.code || '');
    }
    if (total < 2500) p.push('#' + id + ' 总字数偏少（' + total + '，要 2500 以上）');
    if (total > 9000) p.push('#' + id + ' 总字数偏多（' + total + '）');
  }
  return p;
}

const argIdx = process.argv.indexOf('--shard');
const only = argIdx > 0 ? process.argv[argIdx + 1] : null;
const { win, missingFile, broken } = loadDeep(only);
if (missingFile) { console.log('找不到分片文件: ' + missingFile); process.exit(2); }

const deep = win.PAPER_DEEP || {};
const ids = Object.keys(deep).map(Number).sort((a, b) => a - b);
const problems = [];
for (const id of ids) problems.push(...checkEntry(id, deep[id]));

let missing;
if (!only) {
  const papers = loadPapers();
  const paperIds = papers.map((p) => p.id);
  missing = paperIds.filter((i) => !deep[i]);
  const extra = ids.filter((i) => !paperIds.includes(i));
  if (extra.length) problems.push('多出来的 id（数据里没有这篇）: ' + extra.join(','));
}

console.log((only ? '分片 ' + only + '：' : '全量：') + ids.length + ' 条');
if (broken && broken.length) {
  console.log('⚠ 语法有问题、被跳过的分片：');
  broken.forEach((b) => console.log('   ' + b));
}
if (missing) console.log('缺详解的论文: ' + (missing.length ? missing.join(',') : '无'));
console.log('问题 ' + problems.length + ' 个');
for (const p of problems.slice(0, 80)) console.log('  ' + p);
process.exit(problems.length || (broken && broken.length) ? 1 : 0);

