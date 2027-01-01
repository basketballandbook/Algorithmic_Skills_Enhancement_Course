/* _builddeep.js —— 把分片合并成 paperdeep1..12.js（按原始数据文件分组）
 *
 * 用法：node _builddeep.js
 * 读：_deep_shards/*.js   （每个片段 set window.PAPER_DEEP[id] = {...}）
 * 写：paperdeep1..12.js   （与 papersdata1..12.js 一一对应，页面按顺序加载）
 */
const fs = require('fs');
const path = require('path');

const HERE = __dirname;
const SHARD_DIR = path.join(HERE, '_deep_shards');
const DATA_FILES = ['papersdata.js', 'papersdata2.js', 'papersdata3.js',
  'papersdata4.js', 'papersdata5.js', 'papersdata6.js', 'papersdata7.js',
  'papersdata8.js', 'papersdata9.js', 'papersdata10.js', 'papersdata11.js',
  'papersdata12.js'];

// 1) 合并所有分片（坏掉的分片跳过并报告，不影响其他分片）
const win = {};
const shards = fs.readdirSync(SHARD_DIR).filter((f) => f.endsWith('.js')).sort();
const broken = [];
for (const f of shards) {
  try {
    new Function('window', fs.readFileSync(path.join(SHARD_DIR, f), 'utf8'))(win);
  } catch (e) {
    broken.push(f + '（' + e.message.split('\n')[0] + '）');
  }
}
if (broken.length) {
  console.log('⚠ 跳过语法有问题的分片：');
  broken.forEach((b) => console.log('   ' + b));
}
const deep = win.PAPER_DEEP || {};

// 2) 算出「每个 id 属于哪个数据文件」（按文件顺序累加，新出现的就归这一组）
const groupOf = new Map();
let prevIds = new Set();
DATA_FILES.forEach((f, gi) => {
  const src = DATA_FILES.slice(0, gi + 1)
    .map((x) => fs.readFileSync(path.join(HERE, x), 'utf8')).join('\n');
  const arr = new Function(src + '\nreturn PAPERS;')();
  const nowIds = new Set(arr.map((p) => p.id));
  for (const id of nowIds) if (!prevIds.has(id)) groupOf.set(id, gi);
  prevIds = nowIds;
});

// 3) 分组写出
const buckets = DATA_FILES.map(() => []);
const orphan = [];
for (const k of Object.keys(deep).sort((a, b) => a - b)) {
  const id = Number(k);
  const gi = groupOf.get(id);
  if (gi === undefined) { orphan.push(id); continue; }
  buckets[gi].push(id);
}

let wrote = 0, total = 0;
buckets.forEach((ids, gi) => {
  const name = 'paperdeep' + (gi + 1) + '.js';
  const head = '/* 论文详解 · 第 ' + (gi + 1) + ' 组（id ' + (ids[0] || '-') + '–' + (ids[ids.length - 1] || '-') + '）\n' +
    '   每篇论文最下面那块可折叠的详细解释：大白话 + 常识 + 名片 + 特殊点深挖 */\n' +
    'window.PAPER_DEEP = window.PAPER_DEEP || {};\n\n';
  const body = ids.map((id) => 'window.PAPER_DEEP[' + id + '] = ' + JSON.stringify(deep[id]) + ';').join('\n\n');
  fs.writeFileSync(path.join(HERE, name), head + body + '\n', 'utf8');
  wrote++;
  total += ids.length;
  console.log(name.padEnd(16) + String(ids.length).padStart(3) + ' 篇  id ' + (ids[0] || '-') + '–' + (ids[ids.length - 1] || '-'));
});
console.log('---');
console.log('写出 ' + wrote + ' 个文件，共 ' + total + ' 篇');
if (orphan.length) console.log('⚠ 数据里找不到的 id: ' + orphan.join(','));
if (total !== groupOf.size) console.log('⚠ 还有 ' + (groupOf.size - total) + ' 篇没写详解');
