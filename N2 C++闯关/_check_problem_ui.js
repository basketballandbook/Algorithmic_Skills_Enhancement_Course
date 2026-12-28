/* ============================================================
   _check_problem_ui.js  ——  拆解题的「渲染冒烟测试」

   不开浏览器，用一套极简的假 DOM 把 problems.js 的每一屏都画一遍：
     看题目 → 每个子问题 → 拼起来 → 跑样例 → 完成
   检查有没有报错、有没有把该显示的字显示出来、每个子问题的程序跑不跑得动。

   用法：node _check_problem_ui.js
   ============================================================ */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const DATA = path.join(ROOT, 'js', 'data');
const CPP = require(path.join(ROOT, 'js', 'cpp.js'));

/* ---------- 极简假 DOM ---------- */
const els = {};
function mkEl(id) {
  if (els[id]) return els[id];
  const e = {
    id, innerHTML: '', textContent: '', value: '', className: '',
    style: { setProperty() { }, display: '' },
    dataset: {},
    classList: { add() { }, remove() { }, contains() { return false; } },
    querySelectorAll() { return []; },
    addEventListener() { },
    appendChild() { },
    remove() { },
    onclick: null
  };
  els[id] = e;
  return e;
}
const card = mkEl('card');

const ctx = vm.createContext({
  console,
  window: null,
  document: {
    getElementById: mkEl,
    createElement: () => mkEl('tmp_' + Math.random()),
    querySelectorAll: () => [],
    addEventListener() { },
    body: { appendChild() { }, removeChild() { } },
    documentElement: { style: { setProperty() { } } }
  },
  card,
  $: mkEl,
  esc: s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'),
  state: { phase: 'pstmt', screen: 'play', stars: 0 },
  applyScene() { },
  updateHud() { },
  renderHome() { },
  beep() { },
  sparks() { },
  palSay() { },
  SCENES: {},
  CPP,
  setTimeout, clearTimeout
});
ctx.window = ctx;

/* ---------- 载入数据 + 题目引擎 ---------- */
fs.readdirSync(DATA)
  .filter(f => /^problems?_.*\.js$/.test(f))
  .sort()
  .forEach(f => vm.runInContext(fs.readFileSync(path.join(DATA, f), 'utf8'), ctx));
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'problems.js'), 'utf8'), ctx);

const run = code => vm.runInContext(code, ctx);
let problems = run('PROBLEMS');
const only = process.argv[2];
if (only) problems = problems.filter(p => p.no === only || p.title === only);

let bad = 0;
const err = m => { console.log('  ✗ ' + m); bad++; };

/* ---------- 逐题过一遍 ---------- */
problems.forEach((P, i0) => {
  const i = run('PROBLEMS').findIndex(x => x.no === P.no);
  const tag = P.no + ' ' + P.title;
  try {
    run('PROBLEM.start(' + i + ')');
    const html = card.innerHTML;

    if (!html.includes(P.title)) err(tag + '：看题目那一屏没有出现题名');

    /* 老九步流程：只做冒烟测试（一直点跳过，看每一屏能不能画出来） */
    if (!Array.isArray(P.steps) || !P.steps.length) {
      for (let k = 0; k < 12; k++) {
        if (run('PS.phase') === 'done') break;
        run('pSkip()');
        if (!card.innerHTML) err(tag + '：老流程有一屏是空的');
      }
      if (!card.innerHTML.includes('这道题你会了')) err(tag + '：老流程没走到完成页');
      return;
    }

    if (!html.includes('子问题')) err(tag + '：看题目那一屏没有拆解预告');

    /* 看题目下面那块「先拿样例跑一遍」：每道题都要有，而且真跑样例必须对上 */
    if (!html.includes('class="demorun"')) err(tag + '：看题目那一屏没有「先拿样例跑一遍」');
    else {
      if (!run('!!document.getElementById("dRun") && typeof document.getElementById("dRun").onclick === "function"')) {
        err(tag + '：小样机的「▶ 执行」没挂上事件');
      }
      /* 用「输入框里预填的那份数据」跑，必须正好跑出样例输出 */
      const d = CPP.run(
        run('assemble(PROBLEMS[' + i + '], stepList(PROBLEMS[' + i + ']).length).code'),
        String(run('PS.demoInput') || '')
      );
      const got = String(d.text).replace(/\s+$/, '');
      const wantOut = String(P.statement.sampleOut || '').replace(/\s+$/, '');
      if (d.error) err(tag + '：小样机用样例输入跑出错 —— ' + d.error);
      else if (got !== wantOut) err(tag + '：小样机用样例输入跑出来是 ' + JSON.stringify(got) + '，样例输出却是 ' + JSON.stringify(wantOut));
    }

    /* 排版：屏幕上出现的每一行都必须是「一条语句」，不能还挤在一行 */
    const allRows = run('assemble(PROBLEMS[' + i + '], stepList(PROBLEMS[' + i + ']).length).rows');
    const crammed = allRows.filter(r => CPP.prettyCode(r.c).length > 1);
    if (crammed.length) {
      err(tag + '：还有 ' + crammed.length + ' 行挤在一起没断开，比如 ' + JSON.stringify(crammed[0].c.trim()));
    }

    const n = run('stepList(PROBLEMS[' + i + ']).length');
    if (n < 2) err(tag + '：子问题少于 2 个（' + n + '）');

    for (let k = 0; k < n; k++) {
      run('pGo("steps", ' + k + ')');
      const h = card.innerHTML;
      const title = run('stepList(PROBLEMS[' + i + '])[' + k + '].title');
      if (!h.includes('第 ' + (k + 1) + ' 个子问题')) err(tag + ' 第 ' + (k + 1) + ' 个子问题：标题没画出来');
      if (!h.includes(title)) err(tag + ' 第 ' + (k + 1) + ' 个子问题：标题「' + title + '」没出现');
      if (!h.includes('跑一下这个子问题')) err(tag + ' 第 ' + (k + 1) + ' 个子问题：没有运行按钮');
      if (Array.isArray(P.steps) && P.steps.length) {
        const thinkCount = (h.match(/thinkBtn/g) || []).length;
        if (thinkCount !== 3) err(tag + ' 第 ' + (k + 1) + ' 个子问题：想一想应有 3 个问答，画出来 ' + thinkCount + ' 个');
        if (!h.includes('想一想（3 个）')) err(tag + ' 第 ' + (k + 1) + ' 个子问题：没有「想一想（3 个）」标题');
      }

      /* 点一下「跑一下这个子问题」，看解释器认不认这段代码 */
      const hasRun = run('!!document.getElementById("runBtn")');
      if (!hasRun) err(tag + ' 第 ' + (k + 1) + ' 个子问题：运行按钮没挂上事件');
      run('document.getElementById("runBtn").onclick()');
      const out = run('PS.outs[' + k + ']');
      if (!out) err(tag + ' 第 ' + (k + 1) + ' 个子问题：点了运行却没有结果');
      else if (out.error) err(tag + ' 第 ' + (k + 1) + ' 个子问题：程序跑不通 —— ' + out.error);
    }

    /* 「📖 题目」：子问题、拼起来、跑样例三屏都要有，点了要展开、再点要收起 */
    if (run('wantStmtPeek(PROBLEMS[' + i + '])')) {
      ['steps', 'combine', 'run'].forEach(ph => {
        run('pGo("' + ph + '", 0)');
        if (card.innerHTML.indexOf('peekBtn') < 0) err(tag + '：' + ph + ' 屏没有「📖 题目」按钮');
        if (card.innerHTML.indexOf('peekbox') < 0) err(tag + '：' + ph + ' 屏没有题面那块');
        run('document.getElementById("peekBtn").onclick()');
        if (!run('PS.peek')) err(tag + '：' + ph + ' 屏点了「📖 题目」题面没展开');
        run('document.getElementById("peekBtn").onclick()');
        if (run('PS.peek')) err(tag + '：' + ph + ' 屏再点一下题面没收起');
      });
    }

    run('pGo("combine", 0)');
    if (!card.innerHTML.includes('完整程序')) err(tag + '：拼起来那一屏没有完整程序');
    if (!card.innerHTML.includes('个子问题拼成一个程序')) err(tag + '：拼起来那一屏没有说明');
    if (run('!!(PROBLEMS[' + i + '].combine && PROBLEMS[' + i + '].combine.hard)')) {
      if (card.innerHTML.indexOf('这题最难的地方') < 0) err(tag + '：拼起来没有「这题最难的地方」');
      if (card.innerHTML.indexOf('拿样例一步一步走一遍') < 0) err(tag + '：拼起来没有数据变化例子');
    }

    /* 代码填空练习（quiz）：手写题库优先；只有 J001–J016 允许自动出的语法题，其余还没手写的题不出练习。
       每一行都得真在程序里找得到，对 / 错两行不能一样 */
    {
      const items = run('(function () { var P = PROBLEMS[' + i + ']; return quizOf(P); })()');
      const hasBtn = card.innerHTML.includes('quizGo');
      if (!items.length) {
        if (hasBtn) err(tag + '：还没有手写练习，却显示了「✏️ 练习」按钮');
      } else {
        if (!hasBtn) err(tag + '：有练习数据，拼起来却没有「✏️ 练习」按钮');
        const codeRows = run('assemble(PROBLEMS[' + i + '], stepList(PROBLEMS[' + i + ']).length).rows.map(function (r) { return String(r.c || "").trim(); })');
        items.forEach((qq, qi) => {
          const at = String(qq.at || '').trim();
          if (codeRows.indexOf(at) < 0) err(tag + ' 练习第 ' + (qi + 1) + ' 题：程序里找不到这一行 ' + JSON.stringify(at));
          if (!qq.right || !qq.wrong) err(tag + ' 练习第 ' + (qi + 1) + ' 题：少了 right / wrong');
          else {
            if (String(qq.right).trim() === String(qq.wrong).trim()) err(tag + ' 练习第 ' + (qi + 1) + ' 题：right 和 wrong 写的一样');
            if (String(qq.right).trim() !== at) err(tag + ' 练习第 ' + (qi + 1) + ' 题：right 不是这一行本身');
          }
          if (!qq.ask || !qq.yes || !qq.no) err(tag + ' 练习第 ' + (qi + 1) + ' 题：ask / yes / no 缺一个');
        });
        /* 进练习模式真画一遍：空行、两个选项、下一题 */
        run('pGo("combine", 0)');
        run('document.getElementById("quizGo").onclick()');
        const qh = card.innerHTML;
        if (!qh.includes('qblankTxt')) err(tag + '：练习模式里没有挖空的那一行');
        if ((qh.match(/class="qopt/g) || []).length !== 2) err(tag + '：练习模式里选项不是 2 个');
        if (!qh.includes('quizNext')) err(tag + '：练习模式里没有「下一题」');
        run('PS.quiz.on = false; renderProblem();');
      }
    }

    run('pGo("run", 0)');
    run('document.getElementById("runBtn").onclick()');
    if (!run('PS.pass')) {
      const dbg = run('(function(){ var P=PROBLEMS[' + i + ']; var a=assemble(P, stepList(P).length); return { code: a.code, input: PS.input }; })()');
      const rr = CPP.run(dbg.code, dbg.input);
      err(tag + '：完整程序跑样例没对上（输入 ' + JSON.stringify(dbg.input) +
        '，实际 ' + JSON.stringify(rr.text) + '，期望 ' + JSON.stringify(P.statement.sampleOut) +
        '，错误 ' + (rr.error || '无') + '）');
    } else if (!els['warnSlot'].innerHTML.includes('和样例一模一样')) {
      err(tag + '：跑对了却没显示「和样例一模一样」');
    }

    run('pGo("done", 0)');
    if (!card.innerHTML.includes('这道题你会了')) err(tag + '：完成页没画出来');
  } catch (e) {
    err(tag + '：渲染时抛错 —— ' + e.message);
  }
});

console.log('\n─────────────────────────────');
console.log('共 ' + problems.length + ' 道题；' + (bad === 0 ? '每一屏都能画出来 ✅' : '发现 ' + bad + ' 个问题 ❌'));

/* 只看一道题时，顺手把子问题标题打出来，方便检查自动拆解的措辞 */
if (only && problems.length === 1) {
  const gi = run('PROBLEMS').findIndex(x => x.no === problems[0].no);
  const brief = run('stepList(PROBLEMS[' + gi + ']).map(function(s){ return { title: s.title, lines: s.code.length }; })');
  console.log('\n子问题：');
  brief.forEach((s, i) => console.log('  ' + (i + 1) + '. ' + s.title + '　（' + s.lines + ' 行）'));

  /* --html=steps:2 把那一屏的 HTML 打出来，方便核对结构 */
  const arg = process.argv.find(a => a.indexOf('--html=') === 0);
  if (arg) {
    const parts = arg.slice(7).split(':');
    const ph = parts[0] || 'stmt';
    const st = Math.max(0, (parseInt(parts[1] || '1', 10)) - 1);
    run('PROBLEM.start(' + gi + ')');
    if (ph !== 'stmt') run('pGo("' + ph + '", ' + st + ')');
    console.log('\n--- HTML (' + ph + ') ---\n' + card.innerHTML);
  }
}

process.exit(bad === 0 ? 0 : 1);
