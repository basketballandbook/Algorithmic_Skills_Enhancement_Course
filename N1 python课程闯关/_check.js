// 内容自检：语法、题目数量、答案分布、程序能否被解释器执行
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = 'F:\\python class\\课程闯关';
let bad = 0;
const fail = m => { console.log('  ✗ ' + m); bad++; };

/* ---------- 1. 在沙箱里加载前端的 JS ---------- */
const ctx = { console };
ctx.window = ctx;
ctx.document = { createElementNS: () => ({ setAttribute() {}, appendChild() {} }) };
vm.createContext(ctx);

const load = f => {
  const p = path.join(ROOT, f);
  vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f });
};

['js/animals.js', 'js/turtle.js',
  'js/data/lesson01.js', 'js/data/lesson02.js', 'js/data/lesson03.js',
  'js/data/lesson04.js', 'js/data/lesson05.js',
  'js/data/lesson06.js', 'js/data/lesson07.js', 'js/data/lesson08.js',
  'js/data/lesson09.js', 'js/data/lesson10.js',
  'js/data/lesson11.js', 'js/data/lesson12.js', 'js/data/lesson13.js',
  'js/data/lesson14.js', 'js/data/lesson15.js',
  'js/data/lesson16.js', 'js/data/lesson17.js', 'js/data/lesson18.js',
  'js/data/lesson19.js', 'js/data/lesson20.js',
  'js/data/lesson21.js', 'js/data/lesson22.js', 'js/data/lesson23.js',
  'js/data/lesson24.js', 'js/data/lesson25.js', 'js/data/lesson26.js',
  'js/data/lesson27.js', 'js/data/lesson28.js', 'js/data/lesson29.js',
  'js/data/lesson30.js', 'js/data/lesson31.js', 'js/data/lesson32.js',
  'js/data/lesson33.js', 'js/data/lesson34.js', 'js/data/lesson35.js',
  'js/data/lesson36.js', 'js/data/lesson37.js', 'js/data/lesson38.js',
  'js/data/lesson39.js', 'js/data/lesson40.js', 'js/data/lesson41.js',
  'js/data/lesson42.js', 'js/data/lesson43.js',
  'js/data/lesson44.js', 'js/data/lesson45.js', 'js/data/lesson46.js',
  'js/data/lesson47.js', 'js/data/lesson48.js', 'js/data/lesson49.js',
  'js/data/lesson50.js', 'js/data/lesson51.js', 'js/data/lesson52.js',
  'js/data/lesson53.js', 'js/data/lesson54.js',
  'js/data/lesson55.js', 'js/data/lesson56.js', 'js/data/lesson57.js',
  'js/data/lesson58.js', 'js/data/lesson59.js', 'js/data/lesson60.js',
  'js/data/lesson61.js', 'js/data/lesson62.js', 'js/data/lesson63.js',
  'js/data/lesson64.js', 'js/data/lesson65.js', 'js/data/lesson66.js',
  'js/data/lesson67.js', 'js/data/lesson68.js', 'js/data/lesson69.js',
  'js/data/lesson70.js', 'js/data/lesson71.js', 'js/data/lesson72.js',
  'js/data/lesson73.js', 'js/data/lesson74.js', 'js/data/lesson75.js',
  'js/data/lesson76.js', 'js/data/lesson77.js', 'js/data/lesson78.js', 'js/data/lesson79.js',
  'js/data/lesson80.js', 'js/data/lesson81.js', 'js/data/lesson82.js',
  'js/data/lesson83.js', 'js/data/lesson84.js', 'js/data/lesson85.js', 'js/data/lesson86.js', 'js/data/lesson87.js',
  'js/data/lesson88.js', 'js/data/lesson89.js', 'js/data/lesson90.js',
  'js/data/lesson91.js', 'js/data/lesson92.js', 'js/data/lesson93.js',
  'js/data/lesson94.js', 'js/data/lesson95.js', 'js/data/lesson96.js', 'js/data/lesson97.js',
  'js/data/lesson98.js', 'js/data/lesson99.js',
  'js/data/lesson100.js', 'js/data/lesson101.js',
  'js/data/lesson102.js', 'js/data/lesson103.js', 'js/data/lesson104.js',
  'js/data/lesson105.js', 'js/data/lesson106.js', 'js/data/lesson107.js',
  'js/data/lesson108.js', 'js/data/lesson109.js', 'js/data/lesson110.js',
  'js/data/lesson111.js', 'js/data/lesson112.js', 'js/data/lesson113.js',
  'js/data/lesson114.js', 'js/data/lesson115.js', 'js/data/lesson116.js',
  'js/data/lesson117.js', 'js/data/lesson118.js', 'js/data/lesson119.js',
  'js/data/lesson120.js',
  'js/data/lesson121.js', 'js/data/lesson122.js', 'js/data/lesson123.js',
  'js/data/lesson124.js', 'js/data/lesson125.js', 'js/data/lesson126.js',
  'js/data/lesson127.js', 'js/data/lesson128.js', 'js/data/lesson129.js',
  'js/data/lesson130.js', 'js/data/lesson131.js', 'js/data/lesson132.js',
  'js/data/lesson133.js', 'js/data/lesson134.js', 'js/data/lesson135.js',
  'js/data/lesson136.js', 'js/data/lesson137.js', 'js/data/lesson138.js',
  'js/data/lesson139.js', 'js/data/lesson140.js', 'js/data/lesson141.js',
  'js/data/lesson142.js', 'js/data/lesson143.js', 'js/data/lesson144.js',
  'js/data/lesson145.js', 'js/data/lesson146.js', 'js/data/lesson147.js',
  'js/data/lesson148.js', 'js/data/lesson149.js', 'js/data/lesson150.js'].forEach(load);

const LESSONS = [];
for (let i = 1; i <= 150; i++) {
  const k = 'LESSON_' + (i < 10 ? '0' + i : i);
  if (ctx[k]) LESSONS.push(ctx[k]);
}

console.log('■ 关卡数：' + LESSONS.length + '\n');

const N = 10;
const TOTAL = { tf: 0, mc: 0, fill: 0 };

LESSONS.forEach((L, i) => {
  console.log('▶ ' + L.no + '  ' + L.title + '   （' + L.animal + '）');

  if (!ctx.ANIMALS[L.animal]) fail(`${L.no}: 动物 ${L.animal} 不存在`);

  /* --- 讲解：新版是分页 pages，旧版是单页 demo --- */
  if (!L.teach) fail(`${L.no}: 缺 teach`);
  else if (L.teach.pages) {
    const pg = L.teach.pages;
    if (!Array.isArray(pg) || !pg.length) fail(`${L.no}: teach.pages 应为非空数组`);
    else {
      pg.forEach((x, k) => {
        if (!x.t) fail(`${L.no} 讲解第${k + 1}页: 缺标题 t`);
        if (!Array.isArray(x.p) || !x.p.length) fail(`${L.no} 讲解第${k + 1}页: 缺正文 p`);
      });
      console.log(`   讲解 ${pg.length} 页`);
    }
  } else if (!L.teach.demo) {
    fail(`${L.no}: 缺 teach.demo（旧格式）或 teach.pages（新格式）`);
  }

  /* --- 程序详解（可选，有就要完整） --- */
  if (L.walk) {
    const st = L.walk.steps;
    if (!Array.isArray(st) || !st.length) fail(`${L.no}: walk.steps 应为非空数组`);
    else {
      st.forEach((x, k) => {
        if (!x.t) fail(`${L.no} 程序详解第${k + 1}段: 缺标题 t`);
        if (!x.code) fail(`${L.no} 程序详解第${k + 1}段: 缺 code`);
        if (!x.note) fail(`${L.no} 程序详解第${k + 1}段: 缺 note`);
      });
      // 每段代码必须真的出现在程序里（防止讲解和代码对不上）
      const full = L.program && L.program.code ? L.program.code : '';
      st.forEach((x, k) => {
        if (k === 0) return;   // 第 1 段是整段程序
        if (full.indexOf(x.code.trim()) < 0) {
          fail(`${L.no} 程序详解第${k + 1}段: 这段代码在 program.code 里找不到`);
        }
      });
      console.log(`   程序详解 ${st.length} 段`);
    }
  }

  if (!L.program || !L.program.code) fail(`${L.no}: 缺 program.code`);

  /* --- 判断题 --- */
  if (!Array.isArray(L.tf) || L.tf.length !== N) fail(`${L.no}: 判断题应为 ${N} 道`);
  else {
    TOTAL.tf += L.tf.length;
    const yes = L.tf.filter(q => q.a === true).length;
    L.tf.forEach((q, k) => {
      if (!q.q) fail(`${L.no} 判断${k + 1}: 缺题干`);
      if (typeof q.a !== 'boolean') fail(`${L.no} 判断${k + 1}: a 不是 true/false`);
      if (!q.why) fail(`${L.no} 判断${k + 1}: 缺 why`);
    });
    if (yes < 4 || yes > 6) fail(`${L.no}: 判断题「对」有 ${yes} 道（应 4–6 道，别太好猜）`);
    console.log(`   判断 ${L.tf.length} 道（其中「对」${yes} 道、「错」${L.tf.length - yes} 道）`);
  }

  /* --- 选择题 --- */
  if (!Array.isArray(L.mc) || L.mc.length !== N) fail(`${L.no}: 选择题应为 ${N} 道`);
  else {
    TOTAL.mc += L.mc.length;
    const aCount = L.mc.filter(q => q.a === 0).length;
    L.mc.forEach((q, k) => {
      if (!q.q) fail(`${L.no} 选择${k + 1}: 缺题干`);
      if (!Array.isArray(q.opts) || q.opts.length !== 2) fail(`${L.no} 选择${k + 1}: 选项必须正好 2 个`);
      if (q.a !== 0 && q.a !== 1) fail(`${L.no} 选择${k + 1}: a 必须是 0 或 1`);
      if (!q.why) fail(`${L.no} 选择${k + 1}: 缺 why`);
    });
    if (aCount < 4 || aCount > 6) fail(`${L.no}: 选择题选 A 有 ${aCount} 道（应 4–6 道，别太好猜）`);
    console.log(`   选择 ${L.mc.length} 道（A 正确 ${aCount} 道、B 正确 ${L.mc.length - aCount} 道）`);
  }

  /* --- 填空题 --- */
  if (!Array.isArray(L.fill) || L.fill.length !== N) fail(`${L.no}: 填空题应为 ${N} 道`);
  else {
    TOTAL.fill += L.fill.length;
    L.fill.forEach((q, k) => {
      const tag = `${L.no} 填空${k + 1}`;
      if (!q.ask) fail(tag + ': 缺 ask');
      if (!q.code) { fail(tag + ': 缺 code'); return; }
      const blanks = (q.code.match(/____/g) || []).length;
      if (blanks !== 1) fail(`${tag}: 代码里应有 1 个 ____，实际 ${blanks} 个`);
      if (!Array.isArray(q.answers) || !q.answers.length) fail(tag + ': 缺 answers');
      if (!q.hint) fail(tag + ': 缺 hint（提示按钮要用）');
    });
    // 答案不能全是同一个词
    const uniq = new Set(L.fill.map(q => q.answers[0]));
    if (uniq.size < 4) fail(`${L.no}: 填空题答案太重复（只有 ${uniq.size} 种）`);
    console.log(`   填空 ${L.fill.length} 道（${uniq.size} 种不同答案）`);
  }

  /* --- 完整程序能不能被解释器跑通 --- */
  if (L.program && L.program.code && ctx.TurtleVM) {
    const inputs = L.program.inputs || [];
    const { ops, errors, prompts, keys: progKeys, hasClick: progHasClick, needInput: progNeedsMore } =
      ctx.TurtleVM.compile(L.program.code, { inputs: inputs, seed: 7 });

    // 程序里要 input，就必须给一组样例答案（否则「直接看结果」会空白）
    if (progNeedsMore) {
      fail(`${L.no}: program.inputs 只给了 ${inputs.length} 个答案，程序还要问「${progNeedsMore[0]}」（示例输入要够它跑完）`);
    }

    const isGame = (progKeys && progKeys.length) || progHasClick;

    if (errors.length) {
      errors.forEach(e => fail(`${L.no} 程序: ${e}`));
    } else if (isGame) {
      // 游戏程序：一开始可能什么都不画，要验证「按一下/点一下能画出来」
      if (progKeys.length && progKeys.length > 12) {
        fail(`${L.no}: 绑了 ${progKeys.length} 个键，太多了（按键条放不下）`);
      }
      const prog = ctx.TurtleVM.makeProgram(L.program.code, { inputs: inputs, seed: 7 });
      const evt = prog.keys.length
        ? { type: 'key', key: prog.keys[0] }
        : { type: 'click', x: 0, y: 0 };
      const newOps = prog.dispatch(evt);
      if (!newOps.length && !ops.length) {
        fail(`${L.no}: 绑了按键/点击，但派发一次事件后什么都没画（函数里是不是没写画图指令？）`);
      }
    } else if (!ops.length) {
      fail(`${L.no}: 程序没有画出任何东西`);
    } else {
      // 算一下图形范围，确认没跑出画布（画布 720×460，原点在正中）
      let minX = 0, maxX = 0, minY = 0, maxY = 0;
      ops.forEach(o => {
        if (o.t === 'line') {
          minX = Math.min(minX, o.x1, o.x2); maxX = Math.max(maxX, o.x1, o.x2);
          minY = Math.min(minY, o.y1, o.y2); maxY = Math.max(maxY, o.y1, o.y2);
        } else if (o.t === 'circle') {
          minX = Math.min(minX, o.cx - o.r); maxX = Math.max(maxX, o.cx + o.r);
          minY = Math.min(minY, o.cy - o.r); maxY = Math.max(maxY, o.cy + o.r);
        } else if (o.t === 'dot') {
          minX = Math.min(minX, o.x - o.r); maxX = Math.max(maxX, o.x + o.r);
          minY = Math.min(minY, o.y - o.r); maxY = Math.max(maxY, o.y + o.r);
        }
      });
      const C = ctx.TurtleVM.CONST, M = 8;
      const okX = minX > -C.CX + M && maxX < C.W - C.CX - M;
      const okY = minY > -C.CY + M && maxY < C.H - C.CY - M;
      console.log(`   程序编译通过，${ops.length} 条绘图指令；范围 x[${minX},${maxX}] y[${minY},${maxY}]`
        + (okX && okY ? '' : '  ✗ 超出画布'));
      if (!(okX && okY)) fail(`${L.no}: 图形超出画布范围`);
    }
  }
  console.log('');
});

console.log('─────────────────────────');
console.log(`合计 ${LESSONS.length} 关，判断题 ${TOTAL.tf} + 选择题 ${TOTAL.mc} + 填空题 ${TOTAL.fill}`
  + ` = ${TOTAL.tf + TOTAL.mc + TOTAL.fill} 道题`);

/* ---------- 2. 每只动物三种表情都能出图 ---------- */
console.log('\n■ 动物形象');
Object.keys(ctx.ANIMALS).forEach(k => {
  ['normal', 'happy', 'sad'].forEach(m => {
    const s = ctx.renderAnimal(k, m);
    if (!s || s.indexOf('<svg') !== 0) fail(`${k}/${m}: 出图失败`);
    if (s.length < 400) fail(`${k}/${m}: SVG 内容太少（${s.length} 字符），可能画错了`);
  });
  console.log('  ✓ ' + k + '（' + ctx.ANIMALS[k].name + '）三种表情正常');
});

console.log('\n' + (bad === 0 ? '✅ 全部检查通过' : `❌ 发现 ${bad} 个问题`));
process.exit(bad === 0 ? 0 : 1);
