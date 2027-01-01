/* 课程内容自检：node _check.js */
const fs = require('fs');
const path = require('path');

const root = __dirname;
global.window = global;
let fails = 0;
function bad(msg) { fails++; console.log('  ✗ ' + msg); }
function ok(msg) { console.log('  ✓ ' + msg); }

// 1. 载入动画库、数据、权重、模拟器
for (const f of ['js/animals.js', 'js/data/gomoku_data.js', 'js/data/weights.js', 'js/data/policy_weights.js', 'js/policy.js', 'js/data/board_snaps.js', 'js/sim.js']) {
  try {
    window.eval(fs.readFileSync(path.join(root, f), 'utf8') + '\n//# sourceURL=' + f);
  } catch (e) { bad(f + ' 载入失败：' + e.message); }
}

// 2. 载入 30 课
const lessons = [];
for (let i = 1; i <= 30; i++) {
  const file = `js/data/lesson${String(i).padStart(2, '0')}.js`;
  try {
    window.eval(fs.readFileSync(path.join(root, file), 'utf8') + '\n//# sourceURL=' + file);
    const L = window['LESSON_' + String(i).padStart(2, '0')];
    if (!L) bad(file + ' 没有注册 LESSON_' + String(i).padStart(2, '0'));
    else lessons.push(L);
  } catch (e) { bad(file + ' 语法错误：' + e.message); }
}
if (lessons.length === 30) ok('30 课全部载入');
else bad('只载入 ' + lessons.length + ' 课');

// 3. 逐课检查
const sceneKeys = (window.CSim && window.CSim._debug && window.CSim._debug.scenes) || {};
const animals = window.ANIMALS || {};
for (const L of lessons) {
  const tag = L.no + ' ' + L.title;
  const errs = [];
  if (!L.id || !L.title || !L.desc || !L.animal) errs.push('缺少基本信息');
  if (L.animal && !animals[L.animal]) errs.push('动物不存在：' + L.animal);
  if (!L.teach || !Array.isArray(L.teach.pages) || L.teach.pages.length !== 6) errs.push('知识点不是 6 页');
  if (!L.walk || !Array.isArray(L.walk.steps) || L.walk.steps.length !== 4) errs.push('程序详解不是 4 段');
  if (!Array.isArray(L.tf) || L.tf.length !== 6) errs.push('判断题不是 6 道');
  if (!Array.isArray(L.mc) || L.mc.length !== 6) errs.push('情景问答不是 6 道');
  if (!Array.isArray(L.fill) || L.fill.length !== 6) errs.push('填空题不是 6 道');
  if (L.tf) {
    const t = L.tf.filter(x => x.a === true).length;
    if (t < 2 || t > 4) errs.push('判断题“对”的数量是 ' + t);
  }
  if (L.mc) {
    const dist = [0, 1, 2].map(k => L.mc.filter(x => x.a === k).length);
    if (L.mc.some(x => !Array.isArray(x.opts) || x.opts.length !== 3)) errs.push('情景问答不是 3 个选项');
    if (dist.some(x => x !== 2)) errs.push('情景问答答案分布不是 2/2/2：' + dist.join('/'));
    if (L.mc.some(x => !x.why)) errs.push('情景问答缺少 why');
  }
  if (L.fill) {
    L.fill.forEach((x, i) => {
      const c = (x.code.match(/____/g) || []).length;
      if (c !== 1) errs.push(`填空 ${i + 1} 有 ${c} 个 ____`);
      if (!x.answers || !x.answers.length) errs.push(`填空 ${i + 1} 没有答案`);
      if (!x.hint) errs.push(`填空 ${i + 1} 没有提示`);
      if (!x.ask) errs.push(`填空 ${i + 1} 没有问题`);
    });
    if (new Set(L.fill.map(x => x.answers[0])).size < 4) errs.push('填空首个答案种类少于 4');
  }
  if (L.tf) L.tf.forEach((x, i) => { if (!x.q || !x.why) errs.push(`判断 ${i + 1} 缺内容`); });
  if (L.walk && L.program) {
    if (L.walk.steps[0].code !== L.program.code) errs.push('程序详解第 1 段不是完整程序');
    for (let k = 1; k < 4; k++) {
      if (!L.program.code.includes(L.walk.steps[k].code.trim())) errs.push(`程序详解第 ${k + 1} 段不是原文片段`);
    }
  }
  if (L.teach && Array.isArray(L.teach.pages)) {
    L.teach.pages.forEach((pg, i) => {
      if (pg.board && !(window.BOARD_SNAPS || {})[pg.board]) errs.push(`知识点 ${i + 1} 的棋盘图不存在：${pg.board}`);
    });
  }
  if (!L.program || !L.program.title || !L.program.note || !L.program.code) errs.push('缺少 program');
  if (L.program && !sceneKeys[L.program.scene]) errs.push('未知演示场景：' + L.program.scene);
  if (errs.length) { bad(tag + '：' + errs.join('；')); }
  else ok(tag);
}

// 4. 数据与网络
const data = window.GOMOKU_DATASET && window.GOMOKU_DATASET.rows || [];
const pos = data.filter(r => r[16] === 1).length;
if (data.length === 1254) ok('数据集 1254 条');
else bad('数据集条数是 ' + data.length);
if (Math.abs(pos / data.length - 0.5) < 0.05) ok('正负样本基本平衡（' + pos + ' / ' + (data.length - pos) + '）');
else bad('正负样本不平衡：' + pos + ' / ' + (data.length - pos));
const d = window.CSim && window.CSim._debug;
if (d) {
  const split = d.seededSplit();
  const n0 = d.netInit(12345), n1 = d.netLoad(window.GOMOKU_WEIGHTS);
  const a0 = d.accuracy(n0, split.test), a1 = d.accuracy(n1, split.test);
  console.log(`  · 测试集 ${split.test.length} 条：训练前 ${(a0 * 100).toFixed(2)}%，训练后 ${(a1 * 100).toFixed(2)}%`);
  if (a1 > 0.80 && a1 - a0 > 0.30) ok('训练前后准确率差距明显');
  else bad('训练前后准确率不符合预期');
} else bad('CSim 没有载入');

// 5. C/C++ 工程文件与数据文件
const need = ['gomoku.h', 'gomoku.cpp', 'game.cpp', 'features.h', 'features.cpp', 'nn.h', 'nn.cpp',
  'gen_data.cpp', 'train.cpp', 'test.cpp', 'play.cpp', 'net_pick.cpp', 'human_vs_net.cpp', 'human_vs_net_all.cpp', 'human_vs_net_smart.cpp', 'threat_diag.cpp', 'tactics.cpp', 'tactics.h', 'policy_model.py', 'policy_train.py', 'Makefile', 'build.bat', 'README.md',
  'data/gomoku_data.txt', 'data/test_data.txt', 'data/weights.txt'];
for (const f of need) {
  if (!fs.existsSync(path.join(root, 'code', f))) bad('缺少 code/' + f);
}
const allProgramText = lessons.map(L => L.program.code).join('\n');
if (/printf|fprintf|fscanf|fopen|fclose|<stdio/.test(allProgramText)) bad('课里的程序还残留 C 风格的 printf / 文件函数');
else ok('30 课程序未使用 printf / stdio（全部 C/C++ + 网页演示）');
const cppFiles = need.filter(f => f.endsWith('.cpp'));
let stdio = 0;
for (const f of cppFiles) {
  const text = fs.readFileSync(path.join(root, 'code', f), 'utf8');
  if (/printf|fprintf|fscanf|fopen|fclose|<stdio/.test(text)) stdio++;
}
if (stdio === 0) ok('C/C++ 工程没有 printf / fscanf / FILE');
else bad('C/C++ 工程里有 ' + stdio + ' 个文件还残留 stdio 写法');
const raw = fs.readFileSync(path.join(root, 'code/data/gomoku_data.txt'), 'utf8').trim().split(/\r?\n/);
if (parseInt(raw[0], 10) === raw.length - 1) ok('C 数据文件第一行与行数一致');
else bad('C 数据文件行数不一致');
const wraw = fs.readFileSync(path.join(root, 'code/data/weights.txt'), 'utf8').trim().split(/\r?\n/);
if (wraw[0].trim() === '16 12' && wraw.length === 1 + 12 + 12 + 12 + 1) ok('权重文件维度正确');
else bad('权重文件维度不对');

// 6. 入口页面只引用本地脚本，且脚本文件都存在
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const m of html.matchAll(/<script src="([^"]+)"/g)) {
  if (m[1].includes('_开场动画')) continue;
  if (!fs.existsSync(path.join(root, m[1]))) bad('index.html 引用了不存在的 ' + m[1]);
}
if (/https?:\/\/(?!www\.w3\.org\/2000\/svg)/.test(html)) bad('index.html 含外部网络资源');
else ok('入口页面没有外部网络资源');
const allPath = path.join(root, '全部程序.txt');
if (fs.existsSync(allPath)) {
  const allText = fs.readFileSync(allPath, 'utf8');
  const blocks = (allText.match(/===== 第 \d+ 课/g) || []).length;
  if (blocks === 30) ok('全部程序.txt 收了 30 课程序');
  else bad('全部程序.txt 只有 ' + blocks + ' 课程序');
} else bad('缺少 全部程序.txt');

console.log(fails ? `\n自检失败：${fails} 项` : '\n全部自检通过 ✅');
process.exit(fails ? 1 : 0);
