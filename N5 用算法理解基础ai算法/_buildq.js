/* _buildq.js —— 题库母本(src + shards) → stagesprobs/q{n}.js
 *
 * 用法：
 *   node _buildq.js 2        # 只做第 2 环
 *   node _buildq.js all      # 7 环全做
 *
 * 数据流：
 *   stagesprobs/src/{n}.json       已合入的母本（唯一数据源）
 *   stagesprobs/shards/s{n}-*.json 子代理交付的分片（按片段号覆盖母本）
 *   stagesprobs/q{n}.js            页面脚本（生成物，不要手改）
 */
const fs = require('fs');
const path = require('path');

const HERE = __dirname;
const SRC = path.join(HERE, 'stagesprobs', 'src');
const SHARD = path.join(HERE, 'stagesprobs', 'shards');
const OUT = path.join(HERE, 'stagesprobs');
const FIELDS = ['t', 'q', 'io', 'sol', 'why'];
const STAGE_NAME = ['', '数据', '特征/表示', '模型', '目标与损失', '训练与优化', '评估与诊断', '部署与推理'];

function loadJson(p) {
  if (!fs.existsSync(p)) return {};
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

function checkEntry(stage, no, e) {
  const errs = [];
  for (const f of FIELDS) {
    if (typeof e[f] !== 'string' || !e[f].trim()) errs.push(`#${no} 字段 ${f} 缺失或为空`);
  }
  if (errs.length) return errs;
  for (const f of FIELDS) {
    if (e[f].includes('</script')) errs.push(`#${no} 字段 ${f} 含 </script`);
  }
  if (!/print\(/.test(e.sol)) errs.push(`#${no} 答案里没有 print（页面上看不到输出）`);
  if (e.expect !== undefined) errs.push(`#${no} 不应包含 expect 字段`);
  const odd = Object.keys(e).filter((k) => !FIELDS.includes(k));
  if (odd.length) errs.push(`#${no} 多余字段 ${odd.join(',')}`);
  return errs;
}

function buildStage(stage) {
  const masterPath = path.join(SRC, stage + '.json');
  const merged = loadJson(masterPath);
  const errs = [];

  // 1) 吸收分片
  let shardCount = 0;
  if (fs.existsSync(SHARD)) {
    const files = fs.readdirSync(SHARD).filter((f) => f.startsWith('s' + stage + '-') && f.endsWith('.json'));
    for (const f of files) {
      const data = loadJson(path.join(SHARD, f));
      shardCount++;
      for (const k of Object.keys(data)) {
        if (!/^\d+$/.test(k)) { errs.push(`${f}: 键 ${k} 不是技巧号`); continue; }
        merged[k] = data[k];
      }
    }
  }

  // 2) 校验
  const nums = Object.keys(merged).map(Number).sort((a, b) => a - b);
  for (const n of nums) errs.push(...checkEntry(stage, n, merged[n]));
  if (errs.length) {
    console.log(`环节${stage} 校验失败 ${errs.length} 项：`);
    errs.slice(0, 40).forEach((e) => console.log('  ' + e));
    return false;
  }

  // 3) 回写母本（键按数字排序）
  const ordered = {};
  for (const n of nums) {
    const e = merged[n];
    ordered[n] = {};
    for (const f of FIELDS) ordered[n][f] = e[f];
  }
  fs.writeFileSync(masterPath, JSON.stringify(ordered, null, 1), 'utf8');

  // 4) 生成页面脚本
  const head = `/* 第 ${stage} 环 ${STAGE_NAME[stage]} —— 每个技巧配套的算法题（题目 + 样例 + 答案 + 说明） */\n` +
    `window.STAGE_PROB = window.STAGE_PROB || {};\n` +
    `window.STAGE_PROB[${stage}] = window.STAGE_PROB[${stage}] || {};\n\n`;
  const body = nums.map((n) => `window.STAGE_PROB[${stage}][${n}] = ${JSON.stringify(ordered[n])};`).join('\n\n');
  fs.writeFileSync(path.join(OUT, 'q' + stage + '.js'), head + body + '\n', 'utf8');
  console.log(`环节${stage}：吸收分片 ${shardCount} 个 → 母本 ${nums.length} 条（#${nums[0]}–#${nums[nums.length - 1]}）→ q${stage}.js`);
  return true;
}

const arg = process.argv[2];
if (!arg) {
  console.log('用法: node _buildq.js {环节号|all}');
  process.exit(2);
}
const stages = arg === 'all' ? [1, 2, 3, 4, 5, 6, 7] : [Number(arg)];
let ok = true;
for (const s of stages) ok = buildStage(s) && ok;
process.exit(ok ? 0 : 1);
