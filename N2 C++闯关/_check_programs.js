/* ============================================================
   _check_programs.js  ——  校验「程序演示」那 5 个程序
   被 _check.js / _check_one.js 共用

   用法：
     const checkPrograms = require('./_check_programs.js');
     const EXTRA = checkPrograms.loadExtra(path.join(ROOT,'js','data'));
     checkPrograms(L.programs || EXTRA[L.id], '(' + L.id + ')', err, warn);
   ============================================================ */
const fs = require('fs');
const path = require('path');
const CPP = require(path.join(__dirname, 'js', 'cpp.js'));

/* 程序数据也可能放在 js/data/programs_*.js 里（window.PROGRAMS_XX = {L02:[…]}） */
function loadExtra(dataDir) {
  const out = {};
  if (!fs.existsSync(dataDir)) return out;
  fs.readdirSync(dataDir)
    .filter(f => /^programs_.*\.js$/.test(f))
    .sort()
    .forEach(f => {
      try {
        const win = {};
        new Function('window', fs.readFileSync(path.join(dataDir, f), 'utf8'))(win);
        Object.keys(win).forEach(k => Object.assign(out, win[k] || {}));
      } catch (e) {
        console.log('  ✗ ' + f + ' 解析失败：' + e.message);
      }
    });
  return out;
}

function checkPrograms(list, tagLabel, err, warn) {
  if (list === undefined) {
    warn('还没有程序演示（programs）');
    return 0;
  }
  if (!Array.isArray(list) || list.length !== 5) {
    err(`${tagLabel} 程序演示应该有 5 个程序，实际 ${Array.isArray(list) ? list.length : '不是数组'}`);
    return 0;
  }

  let ran = 0;

  list.forEach((pg, k) => {
    const tag = `程序 ${k + 1}`;
    if (!pg.title) err(`${tag}：缺 title`);
    if (!pg.note) err(`${tag}：缺 note（一句引导语）`);
    if (!Array.isArray(pg.lines) || pg.lines.length < 3) { err(`${tag}：lines 太少`); return; }
    if (!pg.variants || !Object.keys(pg.variants).length) err(`${tag}：一个变体都没有`);

    // 每一行都要有解释
    pg.lines.forEach((ln, i) => {
      if (ln.v) {
        const g = pg.variants[ln.v];
        if (!g) { err(`${tag} 第 ${i + 1} 行：变体 "${ln.v}" 没定义`); return; }
        if (!Array.isArray(g.options) || g.options.length < 2) err(`${tag} 第 ${i + 1} 行：变体至少 2 个选项`);
        (g.options || []).forEach((o, j) => {
          if (!o.c) err(`${tag} 第 ${i + 1} 行 选项${j + 1}：缺 c（代码）`);
          if (!o.note) err(`${tag} 第 ${i + 1} 行 选项${j + 1}：缺 note（这一行在干什么）`);
        });
      } else {
        if (typeof ln.c !== 'string') err(`${tag} 第 ${i + 1} 行：缺 c`);
        const isBlank = !ln.c || !ln.c.trim();
        if (!isBlank && !ln.note) err(`${tag} 第 ${i + 1} 行（${String(ln.c).trim().slice(0, 24)}）：缺 note 解释`);
      }
    });

    // 各种变体组合都真跑一遍
    const keys = Object.keys(pg.variants || {});
    let combos = [{}];
    keys.forEach(kk => {
      const next = [];
      combos.forEach(c => {
        (pg.variants[kk].options || []).forEach((o, i) => next.push(Object.assign({}, c, { [kk]: i })));
      });
      combos = next;
    });
    if (combos.length > 24) combos = combos.slice(0, 24);

    let okCount = 0;
    combos.forEach(ch => {
      const src = CPP.expand(pg, ch);
      const r = CPP.run(src, pg.input || '3 5');
      ran++;
      if (r.error) {
        if (!pg.allowError) {
          err(`${tag}「${pg.title}」跑不通：${r.error}\n      组合 ${JSON.stringify(ch)}`);
        }
      } else {
        okCount++;
        if (!r.text.trim() && !pg.allowEmpty) {
          warn(`${tag}「${pg.title}」组合 ${JSON.stringify(ch)} 没有任何输出`);
        }
      }
    });
    if (!okCount && !pg.allowError) err(`${tag}「${pg.title}」所有组合都跑不通`);
    console.log(`     程序${k + 1}「${pg.title}」${pg.lines.length} 行，${keys.length} 个选择点，${combos.length} 种组合全部试跑`);
  });

  return ran;
}

module.exports = checkPrograms;
module.exports.loadExtra = loadExtra;
