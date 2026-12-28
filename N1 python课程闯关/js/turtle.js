/* ============================================================
   微型 turtle 解释器（浏览器版）
   ------------------------------------------------------------
   支持课堂上用到的这一小部分：
     import turtle          （忽略）
     turtle.fd(n) bk(n) rt(d) lt(d) seth(d)
     turtle.pu() pd() color("名字") width(n)
     turtle.dot(n) circle(r) goto(x,y) home() clear() done()
     for i in range(n):     （循环，展开执行）
     c = "red"              （简单变量）
     print(...)             （输出到下面的小窗口）
   ------------------------------------------------------------
   用法：
     const stage = TurtleVM.createStage(svgEl, consoleEl);
     await stage.run(code, { speed: 1, onLine: fn, token: {cancelled:false} });
   ============================================================ */
(function (global) {
  'use strict';

  const COLOR_MAP = {
    red: '#e5322d', green: '#2fa84f', blue: '#1e6fd9', yellow: '#f0c400',
    black: '#222222', white: '#ffffff', purple: '#8e44ad', orange: '#ef8b2c',
    pink: '#ff8fb1', brown: '#8b5a2b', gray: '#8a8a8a', grey: '#8a8a8a',
    gold: '#e0a800', cyan: '#22c4c4', navy: '#1f3a6d', lime: '#9ad863',
    magenta: '#d6298f', silver: '#b9c2c9', maroon: '#7d2b2b', olive: '#7d8a2b',
    teal: '#1f8f8f', aqua: '#3ad3d3', skyblue: '#87ceeb', violet: '#b07de0',
    crimson: '#dc143c', tomato: '#ff6347', salmon: '#fa8072', khaki: '#f0e68c'
  };

  const VALUE_COLOR_CN = {};   // 讲义只用英文色名

  const W = 560, H = 400;
  // 原点不放在正中间，稍微偏左上 —— 因为这几课的程序都往右下方画，
  // 这样裁切出来的画面更居中（只是取景，不改变任何指令的含义）
  const CX = 190, CY = 155;

  /* ---------- 1. 解析：变成语句树（支持 for / if / elif / else） ---------- */
  function parse(code) {
    const raw = String(code).replace(/\r/g, '').split('\n');
    const lines = [];
    raw.forEach((l, i) => {
      if (!l.trim()) return;
      if (/^\s*#/.test(l)) return;
      const indent = (l.match(/^ */) || [''])[0].length;
      lines.push({ indent: indent, text: l.trim(), src: i });
    });
    return buildBlock(lines, 0, 0).nodes;
  }

  /** 取一个缩进更大的块（for / if 的主体），并把它重新以 0 缩进解析 */
  function takeBlock(lines, from, base) {
    let j = from;
    const body = [];
    while (j < lines.length && lines[j].indent > base) { body.push(lines[j]); j++; }
    if (!body.length) return { nodes: [], next: from };
    let bodyBase = body[0].indent;
    body.forEach(function (b) { if (b.indent < bodyBase) bodyBase = b.indent; });
    const rebased = body.map(function (b) {
      return { indent: b.indent - bodyBase, text: b.text, src: b.src };
    });
    return { nodes: buildBlock(rebased, 0, 0).nodes, next: j };
  }

  function buildBlock(lines, start, base) {
    const nodes = [];
    let i = start;
    let guard = 0;
    while (i < lines.length) {
      if (guard++ > 20000) break;
      const ln = lines[i];
      if (ln.indent < base) break;
      if (ln.indent > base) { i++; continue; }

      const mFor = ln.text.match(/^for\s+(\w+)\s+in\s+range\(([^)]*)\)\s*:\s*$/);
      if (mFor) {
        const nums = mFor[2].split(',').map(function (s) { return parseInt(s.trim(), 10); });
        let start = 0, stop = 0, step = 1;
        if (nums.length === 1) { stop = nums[0]; }
        else if (nums.length >= 2) { start = nums[0]; stop = nums[1]; }
        if (nums.length >= 3) step = nums[2];
        if (!isFinite(start)) start = 0;
        if (!isFinite(stop)) stop = 0;
        if (!isFinite(step) || step === 0) step = 1;
        let count = (step > 0)
          ? Math.ceil((stop - start) / step)
          : Math.ceil((start - stop) / (-step));
        if (!isFinite(count) || count < 0) count = 0;
        if (count > 300) count = 300;
        const r = takeBlock(lines, i + 1, base);
        nodes.push({ k: 'for', v: mFor[1], start: start, count: count, step: step,
                     rngSrc: mFor[2],
                     body: r.nodes, src: ln.src });
        i = r.next;
        continue;
      }

      const mIf = ln.text.match(/^if\s+(.+?)\s*:\s*$/);
      if (mIf) {
        const branches = [];
        let r = takeBlock(lines, i + 1, base);
        branches.push({ cond: mIf[1], body: r.nodes });
        i = r.next;
        let elseBody = null;

        while (i < lines.length && lines[i].indent === base) {
          const tt = lines[i].text;
          const me = tt.match(/^elif\s+(.+?)\s*:\s*$/);
          if (me) {
            const r2 = takeBlock(lines, i + 1, base);
            branches.push({ cond: me[1], body: r2.nodes });
            i = r2.next;
            continue;
          }
          if (/^else\s*:\s*$/.test(tt)) {
            const r3 = takeBlock(lines, i + 1, base);
            elseBody = r3.nodes;
            i = r3.next;
          }
          break;
        }
        nodes.push({ k: 'if', branches: branches, elseBody: elseBody, src: ln.src });
        continue;
      }

      const mDef = ln.text.match(/^def\s+(\w+)\s*\(([^)]*)\)\s*:\s*$/);
      if (mDef) {
        const params = mDef[2].split(',').map(function (s) { return s.trim(); })
          .filter(function (s) { return s !== ''; });
        const r = takeBlock(lines, i + 1, base);
        nodes.push({ k: 'def', name: mDef[1], params: params, body: r.nodes, src: ln.src });
        i = r.next;
        continue;
      }
      const mRet = ln.text.match(/^return\b\s*(.*)$/);
      if (mRet) {
        nodes.push({ k: 'return', expr: mRet[1].trim(), src: ln.src });
        i++;
        continue;
      }

      const mWhile = ln.text.match(/^while\s+(.+?)\s*:\s*$/);
      if (mWhile) {
        const r = takeBlock(lines, i + 1, base);
        nodes.push({ k: 'while', cond: mWhile[1], body: r.nodes, src: ln.src });
        i = r.next;
        continue;
      }
      if (/^break\s*$/.test(ln.text)) { nodes.push({ k: 'break', src: ln.src }); i++; continue; }
      if (/^continue\s*$/.test(ln.text)) { nodes.push({ k: 'continue', src: ln.src }); i++; continue; }

      if (/^elif\s+.+?:\s*$/.test(ln.text) || /^else\s*:\s*$/.test(ln.text)) {
        i++;                                     // 孤立的 elif / else，跳过
        continue;
      }

      nodes.push({ k: 'simple', text: ln.text, src: ln.src });
      i++;
    }
    return { nodes: nodes, next: i };
  }

  /* ---------- 2. 词法：支持比较、and/or/not、取余 ---------- */
  function tokenize(src) {
    const out = [];
    let i = 0;
    const isIdStart = function (c) { return /[A-Za-z_\u4e00-\u9fa5]/.test(c); };
    const isIdPart = function (c) { return /[A-Za-z0-9_\u4e00-\u9fa5]/.test(c); };
    const two = ['==', '!=', '>=', '<='];

    while (i < src.length) {
      const c = src[i];
      if (/\s/.test(c)) { i++; continue; }

      if (c === '"' || c === "'") {
        let j2 = i + 1, buf = '';
        while (j2 < src.length && src[j2] !== c) { buf += src[j2]; j2++; }
        out.push({ t: 'str', v: buf });
        i = j2 + 1;
        continue;
      }

      if (/[0-9]/.test(c)) {
        let j2 = i;
        while (j2 < src.length && /[0-9.]/.test(src[j2])) j2++;
        out.push({ t: 'num', v: parseFloat(src.slice(i, j2)) });
        i = j2;
        continue;
      }

      if (isIdStart(c)) {
        let j2 = i;
        while (j2 < src.length && isIdPart(src[j2])) j2++;
        const word = src.slice(i, j2);
        if (word === 'and' || word === 'or' || word === 'not') {
          out.push({ t: 'op', v: word });
        } else {
          out.push({ t: 'id', v: word });
        }
        i = j2;
        continue;
      }

      const pair = src.substr(i, 2);
      if (two.indexOf(pair) >= 0) { out.push({ t: 'op', v: pair }); i += 2; continue; }

      if ('+-*/%<>()'.indexOf(c) >= 0) { out.push({ t: 'op', v: c }); i++; continue; }
      i++;                                        // 看不懂的字符跳过
    }
    return out;
  }

  /* ---------- 3. 求值 ---------- */
  const isF = function (x) { return x && typeof x === 'object' && x.__f === 1; };
  const num = function (x) { return isF(x) ? x.v : x; };
  const mkF = function (v) { return { __f: 1, v: v }; };
  function fmt(v) {
    if (isF(v)) return Number.isInteger(v.v) ? v.v.toFixed(1) : String(v.v);
    return String(v);
  }
  function truthy(v) {
    if (v === undefined || v === null) return false;
    if (isF(v)) return v.v !== 0;
    if (typeof v === 'number') return v !== 0;
    if (typeof v === 'string') return v.length > 0;
    return !!v;
  }

  function evalExpr(src, vars) {
    const toks = tokenize(String(src));
    let p = 0;
    const peek = function () { return toks[p]; };
    const next = function () { return toks[p++]; };
    const isOp = function (list) {
      return peek() && peek().t === 'op' && list.indexOf(peek().v) >= 0;
    };

    function factor() {
      const tk = next();
      if (!tk) return undefined;
      if (tk.t === 'num' || tk.t === 'str') return tk.v;
      if (tk.t === 'id') {
        if (tk.v === 'True') return true;
        if (tk.v === 'False') return false;
        return Object.prototype.hasOwnProperty.call(vars, tk.v) ? vars[tk.v] : undefined;
      }
      if (tk.t === 'op' && tk.v === '(') {
        const v = orLevel();
        if (peek() && peek().v === ')') next();
        return v;
      }
      if (tk.t === 'op' && tk.v === '-') {
        const v = factor();
        if (typeof num(v) !== 'number') return undefined;
        return isF(v) ? mkF(-v.v) : -v;
      }
      if (tk.t === 'op' && tk.v === '+') return factor();
      return undefined;
    }

    function term() {
      let v = factor();
      while (isOp(['*', '/', '%'])) {
        const op = next().v, r = factor();
        const a = num(v), b = num(r);
        if (typeof a !== 'number' || typeof b !== 'number') return undefined;
        if (op === '*') v = (isF(v) || isF(r)) ? mkF(a * b) : a * b;
        else if (op === '/') v = mkF(a / b);
        else v = a % b;
      }
      return v;
    }

    function arith() {
      let v = term();
      while (isOp(['+', '-'])) {
        const op = next().v, r = term();
        if (v === undefined || r === undefined) return undefined;
        if (op === '+') {
          if (typeof v === 'string' || typeof r === 'string') {
            v = (typeof v === 'string' ? v : fmt(v)) + (typeof r === 'string' ? r : fmt(r));
          } else {
            const s = num(v) + num(r);
            v = (isF(v) || isF(r)) ? mkF(s) : s;
          }
        } else {
          const a = num(v), b = num(r);
          if (typeof a !== 'number' || typeof b !== 'number') return undefined;
          v = (isF(v) || isF(r)) ? mkF(a - b) : a - b;
        }
      }
      return v;
    }

    function cmpLevel() {
      let v = arith();
      while (isOp(['==', '!=', '>', '<', '>=', '<='])) {
        const op = next().v, r = arith();
        if (v === undefined || r === undefined) return undefined;
        const a = (typeof v === 'string') ? v : num(v);
        const b = (typeof r === 'string') ? r : num(r);
        if (op === '==') v = (a === b);
        else if (op === '!=') v = (a !== b);
        else {
          if (typeof a !== 'number' || typeof b !== 'number') return undefined;
          if (op === '>') v = a > b;
          else if (op === '<') v = a < b;
          else if (op === '>=') v = a >= b;
          else v = a <= b;
        }
      }
      return v;
    }

    function notLevel() {
      if (isOp(['not'])) { next(); return !truthy(notLevel()); }
      return cmpLevel();
    }

    function andLevel() {
      let v = notLevel();
      while (isOp(['and'])) {
        next();
        const r = notLevel();
        v = truthy(v) && truthy(r);
      }
      return v;
    }

    function orLevel() {
      let v = andLevel();
      while (isOp(['or'])) {
        next();
        const r = andLevel();
        v = truthy(v) || truthy(r);
      }
      return v;
    }

    return orLevel();
  }

  // 随机数：给了 seed 就固定下来（自检可复现），没给就用 Math.random
  let rngState = 0;
  function rngNext() {
    if (!rngState) return Math.random();
    rngState ^= (rngState << 13); rngState >>>= 0;
    rngState ^= (rngState >>> 17);
    rngState ^= (rngState << 5);  rngState >>>= 0;
    return rngState / 4294967296;
  }

  function randomCall(fn, argSrc, vars, ctx) {
    const args = splitArgs(argSrc).map(function (a) { return num(resolve(a, vars, ctx)); });
    if (fn === 'randint') {
      let a = Math.round(args[0]), b = Math.round(args[1]);
      if (!isFinite(a) || !isFinite(b)) return undefined;
      if (a > b) { const tmp = a; a = b; b = tmp; }
      return Math.floor(rngNext() * (b - a + 1)) + a;
    }
    if (fn === 'randrange') {
      let a = Math.round(args[0]), b = Math.round(args[1]);
      if (!isFinite(a) || !isFinite(b) || b <= a) return undefined;
      return Math.floor(rngNext() * (b - a)) + a;
    }
    if (fn === 'random') return mkF(rngNext());
    if (fn === 'uniform') {
      let a = args[0], b = args[1];
      if (!isFinite(a) || !isFinite(b)) return undefined;
      return mkF(a + rngNext() * (b - a));
    }
    return undefined;                          // choice 之类暂未支持
  }

  function splitArgs(raw) {
    const out = [];
    let cur = '', depth = 0, q = null;
    for (const ch of raw) {
      if (q) { cur += ch; if (ch === q) q = null; continue; }
      if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
      if (ch === '(') { depth++; cur += ch; continue; }
      if (ch === ')') { depth--; cur += ch; continue; }
      if (ch === ',' && depth === 0) { out.push(cur); cur = ''; continue; }
      cur += ch;
    }
    if (cur.trim() !== '' || out.length) out.push(cur);
    return out.map(function (s) { return s.trim(); }).filter(function (s) { return s !== ''; });
  }

  // input(...) / int(...) / str(...) / float(...) / random.randint(...)
  function callWrap(expr, vars, ctx) {
    const s = String(expr).trim();
    const m = s.match(/^(int|str|float|input|random\.\w+|turtle\.\w+)\s*\(([\s\S]*)\)$/);
    if (!m) return undefined;
    const fn = m[1], argSrc = m[2];

    if (fn.indexOf('random.') === 0) return randomCall(fn.slice(7), argSrc, vars, ctx);
    if (fn.indexOf('turtle.') === 0) {
      return ctx && ctx.turtleGet ? ctx.turtleGet(fn.slice(7)) : undefined;
    }
    if (fn === 'input') {
      let prompt = '';
      if (argSrc.trim()) {
        const pv = resolve(argSrc, vars, ctx);
        prompt = pv === undefined ? '' : String(pv);
      }
      return ctx.takeInput(prompt);
    }
    const raw = resolve(argSrc, vars, ctx);
    if (raw === undefined) return undefined;
    const v = num(raw);
    if (fn === 'int') {
      const n = parseInt(v, 10);
      return isNaN(n) ? undefined : n;
    }
    if (fn === 'float') {
      const n = parseFloat(v);
      return isNaN(n) ? undefined : mkF(n);
    }
    return typeof raw === 'string' ? raw : fmt(raw);
  }

  /** 整串是不是一次完整的函数调用（括号正好在结尾闭合） */
  function isSingleCall(s) {
    const m = String(s).match(/^[A-Za-z_][\w.]*\s*\(/);
    if (!m) return false;
    let depth = 0, q = null;
    const from = m[0].length - 1;
    for (let i = from; i < s.length; i++) {
      const ch = s[i];
      if (q) { if (ch === q) q = null; continue; }
      if (ch === '"' || ch === "'") { q = ch; continue; }
      if (ch === '(') depth++;
      else if (ch === ')') {
        depth--;
        if (depth === 0) return i === s.length - 1;
      }
    }
    return false;
  }

  function resolve(expr, vars, ctx) {
    const s = String(expr).trim();
    if (!s) return undefined;
    if (ctx && ctx.funcExists) {
      // 先把自己写的函数调用逐个换成结果（sq(3) + sq(4) 这种也能拆开）
      if (/[A-Za-z_]\w*\s*\(/.test(s)) {
        let out = s, guard = 0, changed = false;
        while (guard++ < 10) {
          const m2 = out.match(/([A-Za-z_]\w*)\s*\(([^()]*)\)/);
          if (!m2) break;
          if (!ctx.funcExists(m2[1])) break;
          const fv = ctx.callUser(m2[1], splitArgs(m2[2]).map(function (a) {
            return resolve(a, vars, ctx);
          }));
          if (fv === undefined) break;
          const rep = (typeof fv === 'string') ? JSON.stringify(fv) : String(num(fv));
          out = out.replace(m2[0], rep);
          changed = true;
        }
        if (changed) return evalExpr(out, vars);
      }
      // 参数里带括号等情况，兜底：整串当成一次调用
      const mFn = isSingleCall(s) ? s.match(/^([A-Za-z_]\w*)\s*\(([\s\S]*)\)$/) : null;
      if (mFn && ctx.funcExists(mFn[1])) {
        const fargs = splitArgs(mFn[2]).map(function (a) { return resolve(a, vars, ctx); });
        return ctx.callUser(mFn[1], fargs);
      }
    }
    if (/^(int|str|float|input|random\.\w+|turtle\.\w+)\s*\(/.test(s) && isSingleCall(s)) {
      return callWrap(s, vars, ctx);
    }
    if (/\binput\s*\(/.test(s)) {
      let guard = 0, out = s;
      while (/\binput\s*\(/.test(out) && guard++ < 8) {
        out = out.replace(/(input)\s*\([^()]*\)/, function (mm) {
          const inner = mm.replace(/^input\s*\(/, '').replace(/\)$/, '');
          const pv = inner.trim() ? resolve(inner, vars, ctx) : '';
          const val = ctx.takeInput(pv === undefined ? '' : String(pv));
          return typeof val === 'string' ? JSON.stringify(val) : String(val);
        });
      }
      return evalExpr(out, vars);
    }
    // 式子里夹着 int() / str() / float()，如 "得分：" + str(score)
    if (/\b(int|str|float)\s*\(|[a-z]+\.\w+\s*\(/.test(s)) {
      let out2 = s, g2 = 0, done2 = false;
      while (g2++ < 10) {
        const m3 = out2.match(/\b(int|str|float)\s*\(([^()]*)\)|([a-z]+\.\w+)\s*\(([^()]*)\)/);
        if (!m3) break;
        const callTxt = m3[3] ? (m3[3] + '(' + (m3[4] || '') + ')') : m3[0];
        const v3 = callWrap(callTxt, vars, ctx);
        if (v3 === undefined) break;
        out2 = out2.replace(m3[0], (typeof v3 === 'string') ? JSON.stringify(v3) : String(num(v3)));
        done2 = true;
      }
      if (done2) return evalExpr(out2, vars);
    }
    return evalExpr(s, vars);
  }

  /* ---------- 4. 编译：走一遍语句树，产出绘图指令 ---------- */
  /* range(...) 在运行时求值：支持 range(5) / range(a) / range(1, n) / range(1, n, 2) */
  function rangeOf(src, vars, ctx) {
    const args = splitArgs(src).map(function (a) { return Number(resolve(a, vars, ctx)); });
    let start = 0, stop = 0, step = 1;
    if (args.length === 1) { stop = args[0]; }
    else if (args.length >= 2) { start = args[0]; stop = args[1]; }
    if (args.length >= 3) step = args[2];
    if (!isFinite(start)) start = 0;
    if (!isFinite(stop)) stop = 0;
    if (!isFinite(step) || step === 0) step = 1;
    let count = (step > 0)
      ? Math.ceil((stop - start) / step)
      : Math.ceil((start - stop) / (-step));
    if (!isFinite(count) || count < 0) count = 0;
    if (count > 300) count = 300;
    return { start: start, count: count, step: step };
  }

  function makeProgram(code, opts) {
    opts = opts || {};
    rngState = (opts.seed === undefined) ? 0 : ((opts.seed >>> 0) || 12345);
    const prompts = [];
    let inputIdx = 0;
    let pendingInput = null;
    const inputCtx = {
      funcExists: function (n) { return !!funcs[n]; },
      turtleGet: function (n) {
        const clean = function (v) {
          return Math.abs(v) < 1e-9 ? 0 : Math.round(v * 1e6) / 1e6;
        };
        if (n === 'xcor' || n === 'x') return clean(st.x);
        if (n === 'ycor' || n === 'y') return clean(st.y);
        if (n === 'heading') return st.h;
        if (n === 'isdown') return st.pen;
        return undefined;
      },
      callUser: function (n, a) { return callUser(n, a); },
      takeInput: function (prompt) {
        const i = inputIdx++;
        if (opts.inputs && i < opts.inputs.length) {
          prompts.push(prompt);
          return String(opts.inputs[i]);
        }
        // 没有现成答案 → 停下，交回给界面去问这一个问题
        inputIdx = i;
        throw { __needInput: prompt, __at: i };
      }
    };

    const st = { x: 0, y: 0, h: 0, pen: true, color: '#222222', width: 3 };
    const ops = [];
    const vars = {};
    const errors = [];
    let filling = false, fillAt = 0, fillPts = [], fillCircles = [];
    let opGuard = 0;

    const rad = function (d) { return d * Math.PI / 180; };

    function execSimple(text, src) {
      if (opGuard++ > 60000) return;
      if (ops.length > 4000) { opGuard = 999999; return; }

      if (/^global\s+/.test(text)) return;      // 变量本来就是共用的，跳过
      if (/^import\s+turtle$/.test(text)) return;
      if (/^import\s+random$/.test(text)) return;
      if (/^import\s+(turtle|random)\s*,\s*(turtle|random)$/.test(text)) return;
      if (/^from\s+turtle\s+import/.test(text)) return;

      const mPrint = text.match(/^print\s*\((.*)\)\s*$/);
      if (mPrint) {
        const parts = splitArgs(mPrint[1]).map(function (a) {
          const v = resolve(a, vars, inputCtx);
          if (v === undefined) return a;
          if (isF(v)) return fmt(v);
          if (typeof v === 'boolean') return v ? 'True' : 'False';
          return String(v);
        });
        ops.push({ t: 'print', text: parts.join(' '), src: src });
        return;
      }

      const mAssign = text.match(/^([A-Za-z_]\w*)\s*=\s*(.+)$/);
      if (mAssign && !/^[A-Za-z_]\w*\s*==/.test(text)) {
        const v = resolve(mAssign[2], vars, inputCtx);
        if (v === undefined) errors.push('第 ' + (src + 1) + ' 行：看不懂 "' + mAssign[2] + '"');
        else vars[mAssign[1]] = v;
        return;
      }

      const mCall = text.match(/^(turtle\s*\.\s*)?([A-Za-z_]\w*)\s*\((.*)\)\s*$/);
      if (!mCall) {
        errors.push('第 ' + (src + 1) + ' 行：这一句看不懂 —— ' + text);
        return;
      }
      const isQualified = !!mCall[1];    // 带 turtle. 前缀：一定走内置指令
      const cmd = mCall[2];
      const args = splitArgs(mCall[3]).map(function (a) { return resolve(a, vars, inputCtx); });

      // 自己定义的函数优先，但 turtle.xxx() 永远走内置
      if (!isQualified && funcs[cmd]) { callUser(cmd, args); return; }

      if (cmd === 'onkey' || cmd === 'onclick' || cmd === 'onscreenclick') {
        const raw = splitArgs(mCall[3]);
        const fname = (raw[0] || '').trim();
        if (!funcs[fname]) {
          errors.push('第 ' + (src + 1) + ' 行：' + cmd + ' 里的函数要先定义');
          return;
        }
        if (cmd === 'onkey') {
          const kv = raw[1] ? resolve(raw[1], vars, inputCtx) : 'space';
          keyHandlers[String(kv === undefined ? 'space' : kv)] = fname;
        } else {
          clickHandler = fname;
        }
        return;
      }
      if (cmd === 'listen') { listened = true; return; }
      if (cmd === 'write') {
        const raw = splitArgs(mCall[3]);
        let text = '';
        if (raw[0]) {
          const v = resolve(raw[0], vars, inputCtx);
          text = (v === undefined) ? raw[0] : (isF(v) ? fmt(v) : String(v));
        }
        ops.push({ t: 'text', text: text, x: st.x, y: st.y, color: st.color, src: src });
        return;
      }

      const needNum = function (idx) {
        const v = num(args[idx]);
        if (typeof v !== 'number' || !isFinite(v)) {
          errors.push('第 ' + (src + 1) + ' 行：' + cmd + ' 需要填一个数字');
          return null;
        }
        return v;
      };

      switch (cmd) {
        case 'fd': case 'forward': {
          const n = needNum(0); if (n === null) break;
          const nx = st.x + n * Math.cos(rad(st.h));
          const ny = st.y + n * Math.sin(rad(st.h));
          if (st.pen) ops.push({ t: 'line', x1: st.x, y1: st.y, x2: nx, y2: ny, color: st.color, width: st.width, src: src });
          st.x = nx; st.y = ny;
          if (filling) fillPts.push([st.x, st.y]);
          break;
        }
        case 'bk': case 'back': {
          const n = needNum(0); if (n === null) break;
          const nx = st.x - n * Math.cos(rad(st.h));
          const ny = st.y - n * Math.sin(rad(st.h));
          if (st.pen) ops.push({ t: 'line', x1: st.x, y1: st.y, x2: nx, y2: ny, color: st.color, width: st.width, src: src });
          st.x = nx; st.y = ny;
          if (filling) fillPts.push([st.x, st.y]);
          break;
        }
        case 'rt': case 'right': { const d = needNum(0); if (d === null) break; st.h -= d; break; }
        case 'lt': case 'left':  { const d = needNum(0); if (d === null) break; st.h += d; break; }
        case 'seth': case 'setheading': { const d = needNum(0); if (d === null) break; st.h = d; break; }
        case 'pu': case 'penup': st.pen = false; break;
        case 'pd': case 'pendown': st.pen = true; break;
        case 'color': case 'pencolor': {
          const v = args[0];
          if (v === undefined) { errors.push('第 ' + (src + 1) + ' 行：color 括号里要写颜色名'); break; }
          const key = String(v).trim().toLowerCase();
          const hex = COLOR_MAP[key];
          if (!hex) { errors.push('第 ' + (src + 1) + ' 行：海龟不认识颜色 "' + v + '"（拼写要一模一样）'); break; }
          st.color = hex;
          ops.push({ t: 'meta', src: src });
          break;
        }
        case 'width': case 'pensize': {
          const n = needNum(0); if (n === null) break;
          st.width = Math.max(1, n);
          ops.push({ t: 'meta', src: src });
          break;
        }
        case 'dot': {
          let n = num(args[0]);
          if (typeof n !== 'number' || !isFinite(n)) n = st.width * 2;
          ops.push({ t: 'dot', x: st.x, y: st.y, r: Math.max(2, n / 2), color: st.color, src: src });
          break;
        }
        case 'circle': {
          const r = needNum(0); if (r === null) break;
          const cx = st.x - r * Math.sin(rad(st.h));
          const cy = st.y + r * Math.cos(rad(st.h));
          const extRaw = args.length > 1 ? Number(args[1]) : null;
          const ext = (extRaw === null || !isFinite(extRaw)) ? 360 : extRaw;
          if (Math.abs(ext) >= 360) {
            ops.push({ t: 'circle', cx: cx, cy: cy, r: Math.abs(r), color: st.color, width: st.width, src: src });
            if (filling) fillCircles.push({ cx: cx, cy: cy, r: Math.abs(r), color: st.color });
            break;
          }
          // 只画一段弧：采样成折线（笑脸的嘴、哭脸的嘴都靠这个）
          const sx0 = st.x, sy0 = st.y;
          const N = Math.max(8, Math.round(Math.abs(ext) / 8));
          const a0 = Math.atan2(sy0 - cy, sx0 - cx);
          const sgnRot = (r >= 0 ? 1 : -1) * (ext >= 0 ? 1 : -1);
          const delta = sgnRot * Math.abs(ext) * Math.PI / 180;
          let px = sx0, py = sy0;
          for (let k = 1; k <= N; k++) {
            const a = a0 + delta * (k / N);
            const nx = cx + Math.abs(r) * Math.cos(a);
            const ny = cy + Math.abs(r) * Math.sin(a);
            ops.push({ t: 'line', x1: px, y1: py, x2: nx, y2: ny, color: st.color, width: st.width, src: src });
            if (filling) fillPts.push([nx, ny]);
            px = nx; py = ny;
          }
          st.x = px; st.y = py;
          st.h = st.h + (r >= 0 ? 1 : -1) * ext;
          break;
        }
        case 'goto': case 'setpos': {
          const x = needNum(0), y = needNum(1);
          if (x === null || y === null) break;
          if (st.pen) ops.push({ t: 'line', x1: st.x, y1: st.y, x2: x, y2: y, color: st.color, width: st.width, src: src });
          st.x = x; st.y = y;
          if (filling) fillPts.push([st.x, st.y]);
          break;
        }
        case 'home': {
          if (st.pen && (st.x !== 0 || st.y !== 0)) {
            ops.push({ t: 'line', x1: st.x, y1: st.y, x2: 0, y2: 0, color: st.color, width: st.width, src: src });
          }
          st.x = 0; st.y = 0; st.h = 0;
          break;
        }
        case 'begin_fill': case 'beginfill':
          filling = true; fillAt = ops.length;
          fillPts = [[st.x, st.y]]; fillCircles = [];
          break;
        case 'end_fill': case 'endfill': {
          if (filling) {
            const add = [];
            fillCircles.forEach(function (c) {
              add.push({ t: 'fillcircle', cx: c.cx, cy: c.cy, r: c.r, color: c.color });
            });
            if (fillPts.length >= 3) add.push({ t: 'fill', pts: fillPts.slice(), color: st.color });
            if (add.length) ops.splice.apply(ops, [fillAt, 0].concat(add));
          }
          filling = false; fillPts = []; fillCircles = [];
          break;
        }
        case 'clear': ops.push({ t: 'clear', src: src }); break;
        case 'bye': case 'exit':
          // 网页里关不掉标签页，就当作“清空 + 说再见”
          ops.push({ t: 'clear', src: src });
          ops.push({ t: 'print', text: '（程序关掉了窗口）', src: src });
          break;
        case 'done': case 'exitonclick': case 'mainloop': break;
        case 'speed': case 'hideturtle': case 'showturtle': break;
        case 'shape': break;                      // 换海龟样子，网页里不显示海龟造型
        case 'shapesize': {
          // 网页里没有海龟造型，用一个大圆点表示“现在多大”，看得见变化
          const sz = num(args[0]);
          const s2 = (typeof sz === 'number' && isFinite(sz)) ? sz : 1;
          ops.push({ t: 'dot', x: st.x, y: st.y, r: Math.max(5, s2 * 9), color: st.color, src: src });
          break;
        }
        case 'resizemode': case 'turtlesize': break;
        default:
          errors.push('第 ' + (src + 1) + ' 行：还不认识 ' + cmd + ' 这个命令');
      }
    }

    function evalCond(expr, src) {
      const v = resolve(expr, vars, inputCtx);
      if (v === undefined) {
        errors.push('第 ' + (src + 1) + ' 行：这个条件看不懂 —— ' + expr);
        return false;
      }
      return truthy(v);
    }

    const funcs = {};                            // 用户定义的函数
    const keyHandlers = {};                      // 按键 -> 函数名
    let clickHandler = null;                     // 点击 -> 函数名
    let listened = false;
    let retVal = undefined;
    let depth = 0;

    function callUser(name, argVals) {
      const fn = funcs[name];
      if (!fn) return undefined;
      if (depth > 20) {
        errors.push('函数套了太多层，可能是自己调用自己停不下来');
        return undefined;
      }
      const saved = fn.params.map(function (p) {
        return {
          p: p,
          has: Object.prototype.hasOwnProperty.call(vars, p),
          v: vars[p]
        };
      });
      fn.params.forEach(function (p, k) { vars[p] = argVals[k]; });

      depth++;
      opGuard -= 0;
      runNodes(fn.body);
      depth--;

      const out = retVal;
      const wasRet = (sig === 'return');
      if (sig) sig = null;
      retVal = undefined;

      saved.forEach(function (s) {
        if (s.has) vars[s.p] = s.v;
        else delete vars[s.p];
      });
      return wasRet ? out : undefined;
    }

    let sig = null;                              // 'break' / 'continue' / 'return'
    function runNodes(nodes) {
      for (const nd of nodes) {
        if (sig) return;
        if (opGuard++ > 60000) return;
        if (nd.k === 'break') { sig = 'break'; return; }
        if (nd.k === 'continue') { sig = 'continue'; return; }
        if (nd.k === 'return') {
          retVal = nd.expr ? resolve(nd.expr, vars, inputCtx) : undefined;
          sig = 'return';
          return;
        }
        if (nd.k === 'def') { funcs[nd.name] = { params: nd.params, body: nd.body }; continue; }
        if (nd.k === 'while') {
          let turns = 0;
          while (evalCond(nd.cond, nd.src)) {
            if (turns++ > 150) {
              errors.push('第 ' + (nd.src + 1) + ' 行：while 转了 150 圈还没停，条件是不是永远成立？');
              break;
            }
            runNodes(nd.body);
            if (sig === 'break') { sig = null; break; }
            if (sig === 'continue') { sig = null; continue; }
          }
        } else if (nd.k === 'for') {
          const rg = nd.rngSrc !== undefined
            ? rangeOf(nd.rngSrc, vars, inputCtx)
            : { start: nd.start, count: nd.count, step: nd.step };
          for (let k = 0; k < rg.count; k++) {
            vars[nd.v] = rg.start + k * rg.step;   // 循环变量每轮更新
            runNodes(nd.body);
            if (sig === 'break') { sig = null; break; }
            if (sig === 'continue') { sig = null; continue; }
          }
        } else if (nd.k === 'if') {
          let hit = false;
          for (const br of nd.branches) {
            if (evalCond(br.cond, nd.src)) { runNodes(br.body); hit = true; break; }
          }
          if (!hit && nd.elseBody) runNodes(nd.elseBody);
        } else {
          execSimple(nd.text, nd.src);
        }
      }
    }

    try {
      runNodes(parse(code));
    } catch (e) {
      if (e && e.__needInput !== undefined) {
        pendingInput = e.__needInput;
      } else {
        throw e;
      }
    }

    return {
      ops: ops.slice(),
      errors: errors,
      prompts: prompts,
      needInput: pendingInput !== null ? [pendingInput] : null,
      keys: Object.keys(keyHandlers),
      hasClick: !!clickHandler,
      listened: listened,
      state: st,
      /** 派发一次按键 / 点击，返回这次新画出来的指令 */
      dispatch: function (evt) {
        const before = ops.length;
        if (evt && evt.type === 'key') {
          const h = keyHandlers[evt.key];
          if (h) callUser(h, []);
        } else if (evt && evt.type === 'click' && clickHandler) {
          callUser(clickHandler, [evt.x, evt.y]);
        }
        return ops.slice(before);
      }
    };
  }

  /** 兼容老调用：只要一次编译的指令 */
  function compile(code, opts) {
    const p = makeProgram(code, opts);
    return {
      ops: p.ops, errors: p.errors, prompts: p.prompts,
      keys: p.keys, hasClick: p.hasClick, needInput: p.needInput
    };
  }

  /* ---------- 4. 画布 ---------- */
  const SVGNS = 'http://www.w3.org/2000/svg';

  function createStage(svgEl, consEl) {
    let token = { cancelled: false };

    function el(name, attrs) {
      const n = document.createElementNS(SVGNS, name);
      for (const k in attrs) n.setAttribute(k, attrs[k]);
      return n;
    }

    // 画布骨架（只建一次）
    function ensureSkeleton() {
      if (svgEl.dataset.ready === '1') return;
      svgEl.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svgEl.innerHTML = `
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0 H0 V40" fill="none" stroke="#e4f0dc" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="${W}" height="${H}" fill="#fbfdf8"/>
        <rect width="${W}" height="${H}" fill="url(#grid)" opacity=".85"/>
        <line x1="0" y1="${CY}" x2="${W}" y2="${CY}" stroke="#d8e8d0" stroke-width="1.5" stroke-dasharray="8 8"/>
        <line x1="${CX}" y1="0" x2="${CX}" y2="${H}" stroke="#d8e8d0" stroke-width="1.5" stroke-dasharray="8 8"/>
        <circle cx="${CX}" cy="${CY}" r="4" fill="#c3d8ba"/>
        <g class="art"></g>
        <g class="pen"></g>
      `;
      svgEl.dataset.ready = '1';
    }

    function artG() { return svgEl.querySelector('.art'); }
    function penG() { return svgEl.querySelector('.pen'); }
    const toS = (x, y) => [CX + x, CY - y];

    function clearArt() {
      const g = artG();
      if (g) g.innerHTML = '';
      if (consEl) consEl.textContent = '';
    }

    /* 小海龟指针 */
    function placePen(x, y, deg, visible) {
      const g = penG();
      if (!g) return;
      if (!visible) { g.innerHTML = ''; return; }
      const [sx, sy] = toS(x, y);
      if (!g.firstChild) {
        g.innerHTML = `
          <g class="tt">
            <ellipse cx="0" cy="0" rx="13" ry="10" fill="#9ad863" stroke="#4f8f2f" stroke-width="2.5"/>
            <circle cx="14" cy="-1" r="7" fill="#b4e37e" stroke="#4f8f2f" stroke-width="2.2"/>
            <circle cx="16" cy="-3" r="1.8" fill="#2c3a2f"/>
            <circle cx="-2" cy="-6" r="1.8" fill="#2c3a2f" opacity=".35"/>
          </g>`;
      }
      const inner = g.querySelector('.tt');
      inner.setAttribute('transform', `translate(${sx} ${sy}) rotate(${-deg})`);
      g.style.transition = 'none';
      g.setAttribute('opacity', '1');
    }

    const wait = ms => new Promise(r => setTimeout(r, ms));

    function lineDuration(x1, y1, x2, y2, speed) {
      const len = Math.hypot(x2 - x1, y2 - y1);
      const ms = len * 2.6 / (speed || 1);
      return Math.max(80, Math.min(520, ms));
    }

    async function drawOneLine(op, speed) {
      const [x1, y1] = toS(op.x1, op.y1);
      const [x2, y2] = toS(op.x2, op.y2);
      const len = Math.hypot(x2 - x1, y2 - y1);
      const ln = el('line', {
        x1, y1, x2, y2,
        stroke: op.color,
        'stroke-width': op.width,
        'stroke-linecap': 'round',
        'stroke-dasharray': len,
        'stroke-dashoffset': len
      });
      artG().appendChild(ln);
      const dur = lineDuration(op.x1, op.y1, op.x2, op.y2, speed);

      // 海龟沿着线走
      const start = performance.now();
      const step = () => {
        if (token.cancelled) return;
        const p = Math.min(1, (performance.now() - start) / dur);
        const px = op.x1 + (op.x2 - op.x1) * p;
        const py = op.y1 + (op.y2 - op.y1) * p;
        const deg = Math.atan2(op.y2 - op.y1, op.x2 - op.x1) * 180 / Math.PI;
        placePen(px, py, deg, true);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);

      ln.style.transition = `stroke-dashoffset ${dur}ms linear`;
      // 强制回流后再设目标值，transition 才生效
      void ln.getBoundingClientRect();
      ln.style.strokeDashoffset = '0';

      await wait(dur + 10);
    }

    async function drawCircle(op, speed) {
      const [cx, cy] = toS(op.cx, op.cy);
      const c = el('circle', {
        cx, cy, r: op.r,
        fill: 'none',
        stroke: op.color,
        'stroke-width': op.width
      });
      artG().appendChild(c);
      const dur = Math.max(140, Math.min(620, op.r * 4 / (speed || 1)));
      const start = performance.now();
      const step = () => {
        if (token.cancelled) return;
        const p = Math.min(1, (performance.now() - start) / dur);
        const ang = -90 + 360 * p;
        placePen(op.cx + op.r * Math.cos(ang * Math.PI / 180),
                 op.cy + op.r * Math.sin(ang * Math.PI / 180),
                 ang + 90, true);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      await wait(dur);
    }

    async function run(code, opts) {
      opts = opts || {};
      token = { cancelled: false };
      const myToken = token;
      const speed = opts.speed || 1;
      ensureSkeleton();
      clearArt();

      const parsed = compile(code, { inputs: opts.inputs });
      const ops = parsed.ops, errors = parsed.errors, prompts = parsed.prompts;

      // 程序停下来等输入了 → 交回给界面去问这一个问题
      if (parsed.needInput) {
        return { needInput: parsed.needInput };
      }

      if (consEl) consEl.textContent = '';

      if (errors.length) {
        if (consEl) consEl.textContent = '❌ ' + errors.join('\n❌ ');
        return { ok: false, errors };
      }
      if (!ops.length) {
        if (consEl) consEl.textContent = '（这段程序没有画任何东西）';
        return { ok: true, empty: true };
      }

      // 起始位置放上海龟
      const first = ops.find(o => o.t === 'line' || o.t === 'dot');
      if (first) {
        placePen(first.t === 'line' ? first.x1 : first.x, first.t === 'line' ? first.y1 : first.y, 0, true);
      }

      for (const op of ops) {
        if (myToken.cancelled) break;
        if (op.src !== undefined && opts.onLine) opts.onLine(op.src);

        if (op.t === 'line') await drawOneLine(op, speed);
        else if (op.t === 'dot') {
          const [sx, sy] = toS(op.x, op.y);
          artG().appendChild(el('circle', {
            cx: sx, cy: sy, r: op.r, fill: op.color, stroke: 'none'
          }));
          placePen(op.x, op.y, 0, true);
          await wait(Math.max(60, 140 / speed));
        } else if (op.t === 'circle') {
          await drawCircle(op, speed);
        } else if (op.t === 'text') {
          const [tx, ty] = toS(op.x, op.y);
          const tx2 = el('text', {
            x: tx, y: ty, fill: op.color, 'font-size': 20,
            'font-family': '"Microsoft YaHei", sans-serif', 'font-weight': 800,
            'dominant-baseline': 'middle'
          });
          tx2.textContent = op.text;
          artG().appendChild(tx2);
        } else if (op.t === 'print') {
          if (consEl) consEl.textContent += op.text + '\n';
          await wait(160 / speed);
        } else if (op.t === 'fill') {
          const pts = op.pts.map(p => toS(p[0], p[1]).join(',')).join(' ');
          const g = document.createElementNS(SVGNS, 'polygon');
          g.setAttribute('points', pts);
          g.setAttribute('fill', op.color);
          g.setAttribute('opacity', '0');
          artG().appendChild(g);
          g.style.transition = 'opacity .25s ease';
          void g.getBoundingClientRect();
          g.setAttribute('opacity', '1');
          await wait(140 / speed);
        } else if (op.t === 'fillcircle') {
          const [fx, fy] = toS(op.cx, op.cy);
          const g = document.createElementNS(SVGNS, 'circle');
          g.setAttribute('cx', fx); g.setAttribute('cy', fy); g.setAttribute('r', op.r);
          g.setAttribute('fill', op.color);
          g.setAttribute('opacity', '0');
          artG().appendChild(g);
          g.style.transition = 'opacity .25s ease';
          void g.getBoundingClientRect();
          g.setAttribute('opacity', '1');
          await wait(140 / speed);
        } else if (op.t === 'clear') {
          clearArt();
          await wait(120);
        } else if (op.t === 'meta') {
          await wait(40);
        }
      }
      if (opts.onLine) opts.onLine(-1);
      return { ok: true, cancelled: myToken.cancelled };
    }

    /* 不走动画，直接把最终结果一次性画出来（"直接看结果"用） */
    /** 把一批指令直接画上去（不带动画），供静态预览和游戏按键复用 */
    function paintOps(ops) {
      for (const op of ops) {
        if (op.t === 'line') {
          const [x1, y1] = toS(op.x1, op.y1);
          const [x2, y2] = toS(op.x2, op.y2);
          artG().appendChild(el('line', {
            x1, y1, x2, y2, stroke: op.color, 'stroke-width': op.width,
            'stroke-linecap': 'round'
          }));
        } else if (op.t === 'dot') {
          const [sx, sy] = toS(op.x, op.y);
          artG().appendChild(el('circle', { cx: sx, cy: sy, r: op.r, fill: op.color }));
        } else if (op.t === 'circle') {
          const [cx, cy] = toS(op.cx, op.cy);
          artG().appendChild(el('circle', {
            cx, cy, r: op.r, fill: 'none', stroke: op.color, 'stroke-width': op.width
          }));
        } else if (op.t === 'fill') {
          const pts = op.pts.map(p => toS(p[0], p[1]).join(',')).join(' ');
          artG().appendChild(el('polygon', { points: pts, fill: op.color }));
        } else if (op.t === 'fillcircle') {
          const [fx, fy] = toS(op.cx, op.cy);
          artG().appendChild(el('circle', { cx: fx, cy: fy, r: op.r, fill: op.color }));
        } else if (op.t === 'text') {
          const [tx, ty] = toS(op.x, op.y);
          const tx2 = el('text', {
            x: tx, y: ty, fill: op.color, 'font-size': 20,
            'font-family': '"Microsoft YaHei", sans-serif', 'font-weight': 800,
            'dominant-baseline': 'middle'
          });
          tx2.textContent = op.text;
          artG().appendChild(tx2);
        } else if (op.t === 'print') {
          if (consEl) consEl.textContent += op.text + '\n';
        } else if (op.t === 'clear') {
          clearArt();
        }
      }
      penG().innerHTML = '';
    }

    function renderStatic(code, inputs) {
      ensureSkeleton();
      clearArt();
      const { ops, errors } = compile(code, { inputs: inputs || [] });
      if (errors.length) {
        if (consEl) consEl.textContent = '❌ ' + errors.join('\n❌ ');
        return { ok: false, errors: errors };
      }
      paintOps(ops);
      return { ok: true };
    }

    /** 游戏模式：跑一遍程序，把上下文留着，按键/点击时再派发 */
    function runGame(code, opts) {
      opts = opts || {};
      ensureSkeleton();
      clearArt();
      if (consEl) consEl.textContent = '';
      const prog = makeProgram(code, opts);
      if (prog.errors.length) {
        if (consEl) consEl.textContent = '❌ ' + prog.errors.join('\n❌ ');
        return { ok: false, errors: prog.errors, prog: prog };
      }
      if (prog.needInput) { return { needInput: prog.needInput }; }
      paintOps(prog.ops);
      return { ok: true, prog: prog };
    }

    /** 派发一次事件，把新画的东西补上去 */
    function step(prog, evt) {
      if (!prog) return [];
      const ops = prog.dispatch(evt);
      if (ops.length) paintOps(ops);
      return ops;
    }

    function stop() { token.cancelled = true; }

    return { run, renderStatic, runGame, step, stop, clearArt, ensureSkeleton };
  }

  global.TurtleVM = { compile, makeProgram, createStage, COLOR_MAP, CONST: { W, H, CX, CY } };

})(window);
