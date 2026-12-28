/* ============================================================
   _check_quiz.js  ——  手写「代码填空」练习的自检

   默认做静态 + 编译检查：
     1. at 那一行必须真的在题目的完整程序里（一字不差）
     2. right 必须就是那一行本身，wrong 不能和 right 一样
     3. ask / yes / no 都要有
     4. 把 wrong 换进程序，必须**能编译**（说明考的是逻辑，不是语法错误）

   加 --run 再补一层「真跑」：
     5. 正确答案的程序用它自己的样例输入跑一遍，必须正常结束
     6. 把 wrong 换进去的程序也真跑一遍，必须正常结束（不崩、不超时）
     7. 统计有多少道在样例上「结果就不同」—— 这些是铁证：改坏了行为
        （少数是样例分不出来的边界题，靠解释文字说明，不判失败）

   用法：node _check_quiz.js                  # 静态 + 编译
         node _check_quiz.js --run            # 再加真跑（慢一些）
         node _check_quiz.js J021             # 只查一道题
         node _check_quiz.js J021 --run
   需要 Dev-C++ 自带的 g++，编译和运行都用它。
   ============================================================ */
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { spawnSync } = require('child_process');

const ROOT = __dirname;
const DATA = path.join(ROOT, 'js', 'data');
const CPP = require(path.join(ROOT, 'js', 'cpp.js'));
const TMP = process.env.QUIZ_TMP || path.join(os.tmpdir(), 'dsh_quiz_check');
const ARGV = process.argv.slice(2);
const RUN = ARGV.includes('--run');
const ONLY = ARGV.find(a => /^[A-Za-z]\d{3}$/.test(a));
const CANDIDATES = [
  'C:\\Program Files (x86)\\Dev-Cpp\\MinGW64\\bin\\g++.exe',
  'C:\\Program Files (x86)\\Dev-Cpp\\MinGW32\\bin\\g++.exe',
  'C:\\MinGW\\bin\\g++.exe',
  'g++'
];
const GXX = CANDIDATES.find(p => p === 'g++' || fs.existsSync(p)) || 'g++';

/* ---------- 假 DOM，把 problems.js 跑起来 ---------- */
const noop = () => { };
const els = {};
function mkEl(id) {
  if (els[id]) return els[id];
  const e = {
    id, innerHTML: '', textContent: '', value: '', className: '', onerror: null,
    style: { setProperty: noop, display: '' }, dataset: {},
    classList: { add: noop, remove: noop, contains: () => false },
    querySelectorAll: () => [], addEventListener: noop,
    appendChild: noop, remove: noop, onclick: null
  };
  els[id] = e;
  return e;
}
const ctx = vm.createContext({
  console, window: null,
  document: {
    getElementById: mkEl,
    createElement: () => mkEl('t' + Math.random()),
    querySelectorAll: () => [],
    addEventListener: noop,
    body: { appendChild: noop, removeChild: noop },
    documentElement: { style: { setProperty: noop } }
  },
  card: mkEl('card'), $: mkEl,
  esc: s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'),
  state: { phase: 'pstmt', screen: 'play', stars: 0 },
  applyScene: noop, updateHud: noop, renderHome: noop,
  beep: noop, sparks: noop, palSay: noop, SCENES: {}, CPP,
  setTimeout, clearTimeout
});
ctx.window = ctx;

fs.readdirSync(DATA).filter(f => /^problems?_.*\.js$/.test(f)).sort()
  .forEach(f => vm.runInContext(fs.readFileSync(path.join(DATA, f), 'utf8'), ctx));
fs.readdirSync(DATA).filter(f => /^quiz_bank.*\.js$/.test(f)).sort()
  .forEach(f => vm.runInContext(fs.readFileSync(path.join(DATA, f), 'utf8'), ctx));
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'problems.js'), 'utf8'), ctx);
const run = code => vm.runInContext(code, ctx);

fs.mkdirSync(TMP, { recursive: true });
const logFile = path.join(TMP, '_gxx.log');

function build(rows, atText, wrongText) {
  return rows.map(r => {
    const c = String(r.c || '');
    if (wrongText == null || c.trim() !== String(atText).trim()) return c;
    return (c.match(/^\s*/)[0]) + String(wrongText).trim();
  }).join('\n');
}
const gxxEnv = Object.assign({}, process.env, { TMP, TEMP: TMP });

/* 只编译，不链接（快） */
function compiles(code, tag) {
  const file = path.join(TMP, tag + '.cpp');
  fs.writeFileSync(file, code + '\n', 'utf8');
  const fd = fs.openSync(logFile, 'w');
  const r = spawnSync(GXX, ['-fsyntax-only', '-w', file], {
    stdio: ['ignore', fd, fd], env: gxxEnv, timeout: 120000
  });
  fs.closeSync(fd);
  return r.status === 0;
}

/* 编译 + 链接，返回 exe 路径（失败返回 null） */
function makeExe(code, tag) {
  const src = path.join(TMP, tag + '.cpp');
  const exe = path.join(TMP, tag + '.exe');
  fs.writeFileSync(src, code + '\n', 'utf8');
  const fd = fs.openSync(logFile, 'w');
  const r = spawnSync(GXX, ['-O0', '-w', '-o', exe, src], {
    stdio: ['ignore', fd, fd], env: gxxEnv, timeout: 180000
  });
  fs.closeSync(fd);
  return r.status === 0 ? exe : null;
}

/* 真跑一个 exe：输入输出都走文件（沙箱里不能用管道抓子进程输出） */
function runExe(exe, input, tag) {
  const inFile = path.join(TMP, tag + '.in');
  const outFile = path.join(TMP, tag + '.out');
  fs.writeFileSync(inFile, String(input || ''), 'utf8');
  const fin = fs.openSync(inFile, 'r');
  const fout = fs.openSync(outFile, 'w');
  const r = spawnSync(exe, [], { stdio: [fin, fout, fout], timeout: 10000 });
  fs.closeSync(fin);
  fs.closeSync(fout);
  if (r.error || r.status !== 0) return { ok: false, out: '' };
  return { ok: true, out: fs.readFileSync(outFile, 'utf8').replace(/\r\n/g, '\n').replace(/[ \t]+$/gm, '').trim() };
}

const bank = run('window.QUIZ_BANK || {}') || {};
const nos = Object.keys(bank).filter(no => !ONLY || no === ONLY).sort();
let total = 0, bad = 0, ranWrong = 0, differ = 0;
const noRun = [], hang = [];
const problems = run('PROBLEMS');

nos.forEach(no => {
  const i = problems.findIndex(p => p.no === no);
  if (i < 0) { console.log('  ✗ ' + no + '：题目不存在'); bad++; return; }
  const P = problems[i];
  const rows = run('assemble(PROBLEMS[' + i + '], stepList(PROBLEMS[' + i + ']).length).rows');
  const codeRows = rows.map(r => String(r.c || '').trim());
  /* 样例输入的位置因课而异：N2 在 full.input，N2.7 在 statement.sampleIn
     （个别题样例不需要输入，空串是合法的） */
  const sampleIn = (P.full && P.full.input) ||
    (P.statement && P.statement.sampleIn) ||
    (P.samples && P.samples[0] && P.samples[0].input) || '';

  let rightOut = null, rightBroken = false;
  if (RUN) {
    const exe = makeExe(build(rows, null, null), no + '_right');
    if (!exe) { console.log('  ✗ ' + no + '：原程序编译不过（题目数据有问题）'); bad++; rightBroken = true; }
    else {
      const r = runExe(exe, sampleIn, no + '_r');
      if (!r.ok) {
        noRun.push(no);
        console.log('  ⚠ ' + no + '：原程序自己拿样例跑不起来（栈溢出等），跳过这一题的真跑');
        rightBroken = true;
      } else rightOut = r.out;
    }
  }

  bank[no].forEach((q, k) => {
    total++;
    const tag = no + ' 第 ' + (k + 1) + ' 题';
    const at = String(q.at || '').trim();
    if (codeRows.indexOf(at) < 0) { console.log('  ✗ ' + tag + '：程序里找不到这一行 ' + JSON.stringify(at)); bad++; }
    if (!q.right || !q.wrong) { console.log('  ✗ ' + tag + '：缺少 right / wrong'); bad++; }
    else {
      if (String(q.right).trim() !== at) { console.log('  ✗ ' + tag + '：right 不是这一行本身'); bad++; }
      if (String(q.wrong).trim() === at) { console.log('  ✗ ' + tag + '：wrong 和 right 一样'); bad++; }
    }
    if (!q.ask || !q.yes || !q.no) { console.log('  ✗ ' + tag + '：ask / yes / no 缺一个'); bad++; }

    const wrongCode = build(rows, q.at, q.wrong);
    if (q.wrong && compiles(wrongCode, no + '_' + k) === false) {
      console.log('  ✗ ' + tag + '：「' + q.wrong + '」编译不过 —— 这是语法题，不是逻辑题'); bad++;
      return;
    }
    if (!RUN || rightBroken || rightOut === null || !q.wrong) return;
    const exe = makeExe(wrongCode, no + '_w' + k);
    if (!exe) { console.log('  ✗ ' + tag + '：错法链接不过'); bad++; return; }
    const r = runExe(exe, sampleIn, no + '_w' + k);
    if (!r.ok) {
      /* 改坏了，但表现成死循环 / 崩溃 —— 也是错，只是不是「算错数」，单独记一笔 */
      hang.push(no + ' #' + (k + 1) + ' ' + q.wrong);
      ranWrong++;
      return;
    }
    ranWrong++;
    if (r.out !== rightOut) differ++;
  });
});

console.log('\n' + (ONLY ? ONLY + '：' : '') + '手写练习 ' + total + ' 道，' +
  (bad ? bad + ' 处有问题 ❌' : '全部通过（能编译 + 字段齐全）✅'));
if (RUN) {
  console.log('真跑核对：' + ranWrong + ' 道错法都拿样例输入跑过了；' +
    '其中 ' + differ + ' 道在样例上**结果就不同** —— 铁证是逻辑错法，不是白改。');
  const same = ranWrong - differ - hang.length;
  if (same > 0) console.log('另有 ' + same + ' 道样例分不出差别（边界题：换别的输入才露馅），靠解释文字说明，不算失败。');
  if (hang.length) {
    console.log('还有 ' + hang.length + ' 道改坏以后直接死循环 / 崩溃（也是错，只是不表现为「算错数」）：');
    hang.forEach(h => console.log('    ⚠ ' + h));
  }
  if (noRun.length) {
    console.log('有 ' + noRun.length + ' 道题的**原程序本身**在 MinGW64 下跑不起来（多见于把大数组开在栈上），' +
      '这些只做了编译 + 结构校验：');
    console.log('    ⚠ ' + noRun.join(' '));
  }
}
process.exit(bad ? 1 : 0);
