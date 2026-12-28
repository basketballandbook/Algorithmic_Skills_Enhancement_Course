/* ============================================================
   js/cpp.js  ——  一个很小的 C++ 子集解释器
   只认课堂上出现过的语法，用来演示「改了某一行，输出会怎么变」

   支持：注释 / #include（只认有没有 iostream）/ using namespace std;
         int double long short unsigned char const 声明、数组
         cout << 链式输出、cin >> 读入、printf("%.2f"…)
         + - * / %  ++ --  += -= *= /= %=  == != < <= > >= && || !
         if / else if / else、for、while、代码块
         fixed / setprecision / endl / '\t' / '\n'

   用法：
     const r = CPP.run(sourceText, inputText);
     // r.text  屏幕上的输出
     // r.error 出错信息（没错就是 null）
   ============================================================ */
var CPP = (function () {
  'use strict';

  /* ============================ 词法 ============================ */
  function lex(src) {
    const toks = [];
    let i = 0;
    const esc = { n: '\n', t: '\t', r: '\r', '\\': '\\', '"': '"', "'": "'", '0': '\0' };

    while (i < src.length) {
      const c = src[i];

      if (c === '\n' || c === ' ' || c === '\t' || c === '\r') { i++; continue; }

      // 注释
      if (c === '/' && src[i + 1] === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
      if (c === '/' && src[i + 1] === '*') {
        i += 2;
        while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) i++;
        i += 2; continue;
      }

      // 预处理行：#include <iostream> 之类，整行记一个标记
      if (c === '#' && (i === 0 || src[i - 1] === '\n')) {
        let line = '';
        while (i < src.length && src[i] !== '\n') line += src[i++];
        toks.push({ t: 'pp', v: line.trim() });
        continue;
      }

      // 字符串
      if (c === '"') {
        let s = ''; i++;
        while (i < src.length && src[i] !== '"') {
          if (src[i] === '\\') { s += (esc[src[i + 1]] ?? src[i + 1]); i += 2; }
          else s += src[i++];
        }
        i++;
        toks.push({ t: 'str', v: s });
        continue;
      }

      // 字符
      if (c === "'") {
        let v; i++;
        if (src[i] === '\\') { v = esc[src[i + 1]] ?? src[i + 1]; i += 2; }
        else v = src[i++];
        i++;
        toks.push({ t: 'char', v });
        continue;
      }

      // 数字
      if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1] || ''))) {
        let s = '';
        while (i < src.length && /[0-9.]/.test(src[i])) s += src[i++];
        toks.push({ t: 'num', v: parseFloat(s), isInt: !s.includes('.') });
        continue;
      }

      // 标识符
      if (/[A-Za-z_]/.test(c)) {
        let s = '';
        while (i < src.length && /[A-Za-z0-9_]/.test(src[i])) s += src[i++];
        toks.push({ t: 'id', v: s });
        continue;
      }

      const three = src.substr(i, 3), two = src.substr(i, 2);
      if (three === '<<=' || three === '>>=') { toks.push({ t: 'op', v: three }); i += 3; continue; }
      if (['<<', '>>', '<=', '>=', '==', '!=', '&&', '||', '++', '--',
           '+=', '-=', '*=', '/=', '%='].includes(two)) {
        toks.push({ t: 'op', v: two }); i += 2; continue;
      }
      if ('+-*/%=<>!(){}[];,.:'.includes(c)) { toks.push({ t: 'op', v: c }); i++; continue; }

      throw new Error('看不懂这个符号：' + c);
    }
    return toks;
  }

  /* ============================ 语法 ============================ */
  const TYPES = ['int', 'double', 'float', 'long', 'short', 'unsigned', 'char', 'bool', 'const'];

  function parse(toks) {
    let p = 0;
    const peek = (k) => toks[p + (k || 0)];
    const isOp = (v, k) => { const t = peek(k); return t && t.t === 'op' && t.v === v; };
    const isId = (v, k) => { const t = peek(k); return t && t.t === 'id' && t.v === v; };
    const eat = (v) => { if (isOp(v)) { p++; return true; } return false; };
    const expect = (v) => { if (!eat(v)) throw new Error('这里少了一个 ' + v); };
    const skipTo = (v) => { while (p < toks.length && !isOp(v)) p++; eat(v); };

    /* ---------- 语句 ---------- */
    function stmt() {
      const t = peek();
      if (!t) return null;

      if (t.t === 'pp') { p++; return stmt(); }                        // #include
      if (isId('using')) { skipTo(';'); return stmt(); }               // using namespace std;
      if (isOp(';')) { p++; return { k: 'empty' }; }
      if (isOp('{')) return block();
      if (isId('if')) return ifStmt();
      if (isId('for')) return forStmt();
      if (isId('while')) return whileStmt();
      if (isId('return')) { p++; const e = isOp(';') ? null : expr(); eat(';'); return { k: 'return', e }; }
      if (isId('break')) { p++; eat(';'); return { k: 'break' }; }
      if (isId('continue')) { p++; eat(';'); return { k: 'continue' }; }
      if (isId('cout')) return coutStmt();
      if (isId('cin')) return cinStmt();
      if (t.t === 'id' && TYPES.includes(t.v)) return declStmt();

      const e = expr();
      eat(';');
      return { k: 'expr', e };
    }

    function block() {
      expect('{');
      const body = [];
      while (p < toks.length && !isOp('}')) {
        const s = stmt();
        if (s) body.push(s);
      }
      expect('}');
      return { k: 'block', body };
    }

    function ifStmt() {
      p++; expect('(');
      const c = expr();
      expect(')');
      const yes = stmt() || { k: 'empty' };
      let no = null;
      if (isId('else')) { p++; no = stmt() || { k: 'empty' }; }
      return { k: 'if', c, yes, no };
    }

    function forStmt() {
      p++; expect('(');
      let init = null;
      if (!isOp(';')) {
        if (peek() && peek().t === 'id' && TYPES.includes(peek().v)) init = declStmt(true);
        if (!init) { const e0 = expr(); init = { k: 'expr', e: e0 }; }
      }
      expect(';');
      const cond = isOp(';') ? null : expr();
      expect(';');
      const step = isOp(')') ? null : expr();
      expect(')');
      const body = stmt() || { k: 'empty' };
      return { k: 'for', init, cond, step, body };
    }

    function whileStmt() {
      p++; expect('(');
      const cond = expr(); expect(')');
      const body = stmt() || { k: 'empty' };
      return { k: 'while', cond, body };
    }

    function coutStmt() {
      p++;                       // cout
      const items = [];
      while (isOp('<<')) { p++; items.push(expr()); }
      eat(';');
      return { k: 'cout', items };
    }

    function cinStmt() {
      p++;
      const targets = [];
      while (isOp('>>')) { p++; targets.push(postfix()); }   // 支持 cin >> a[i]
      eat(';');
      return { k: 'cin', targets };
    }

    /* ---------- 声明 ---------- */
    function declStmt(inFor) {
      let type = '';
      while (peek() && peek().t === 'id' && TYPES.includes(peek().v)) {
        type += peek().v; p++;
      }
      if (!type) return null;

      // 函数定义：int main(){ … }
      if (peek() && peek().t === 'id' && isOp('(', 1)) {
        p++; p++;                       // 函数名 和 (
        let depth = 1;
        while (p < toks.length && depth > 0) {
          if (isOp('(')) depth++;
          else if (isOp(')')) depth--;
          p++;
        }
        if (isOp('{')) return { k: 'func', body: block() };
        eat(';');
        return { k: 'empty' };          // 只是函数声明
      }

      const list = [];
      do {
        const nameTok = peek();
        if (!nameTok || nameTok.t !== 'id') throw new Error('这里应该是一个变量名');
        p++;
        let arrLen = null, init = null, initList = null;

        if (isOp('[')) {
          p++; arrLen = expr(); expect(']');
        }
        if (eat('=')) {
          if (isOp('{')) {
            p++; initList = [];
            while (!isOp('}')) {
              initList.push(expr());
              if (!eat(',')) break;
            }
            expect('}');
          } else {
            init = expr();
          }
        }
        list.push({ name: nameTok.v, arrLen, init, initList });
      } while (eat(','));

      if (!inFor) eat(';');
      return { k: 'decl', type, list };
    }

    /* ---------- 表达式 ---------- */
    function expr() { return assign(); }

    function assign() {
      const left = logicOr();
      const ops = ['=', '+=', '-=', '*=', '/=', '%=', '<<='];
      for (const op of ops) {
        if (isOp(op)) {
          p++;
          const right = assign();
          return { k: 'assign', op, target: left, value: right };
        }
      }
      return left;
    }

    function binLevel(next, ops) {
      return function () {
        let left = next();
        while (peek() && peek().t === 'op' && ops.includes(peek().v)) {
          const op = peek().v; p++;
          const right = next();
          left = { k: 'bin', op, l: left, r: right };
        }
        return left;
      };
    }

    const logicOr = binLevel(logicAnd, ['||']);
    function logicAnd() { return andLevel(); }
    function andLevel() {
      let left = eqLevel();
      while (isOp('&&')) { p++; const right = eqLevel(); left = { k: 'bin', op: '&&', l: left, r: right }; }
      return left;
    }
    function eqLevel() {
      let left = relLevel();
      while (isOp('==') || isOp('!=')) { const op = peek().v; p++; const right = relLevel(); left = { k: 'bin', op, l: left, r: right }; }
      return left;
    }
    function relLevel() {
      let left = addLevel();
      while (isOp('<') || isOp('<=') || isOp('>') || isOp('>=')) {
        const op = peek().v; p++;
        const right = addLevel();
        left = { k: 'bin', op, l: left, r: right };
      }
      return left;
    }
    function addLevel() {
      let left = mulLevel();
      while (isOp('+') || isOp('-')) { const op = peek().v; p++; const right = mulLevel(); left = { k: 'bin', op, l: left, r: right }; }
      return left;
    }
    function mulLevel() {
      let left = unary();
      while (isOp('*') || isOp('/') || isOp('%')) {
        const op = peek().v; p++;
        const right = unary();
        left = { k: 'bin', op, l: left, r: right };
      }
      return left;
    }
    function unary() {
      if (isOp('-')) { p++; return { k: 'un', op: '-', x: unary() }; }
      if (isOp('!')) { p++; return { k: 'un', op: '!', x: unary() }; }
      if (isOp('+')) { p++; return unary(); }
      if (isOp('++')) { p++; return { k: 'un', op: '++', x: unary() }; }
      if (isOp('--')) { p++; return { k: 'un', op: '--', x: unary() }; }
      return postfix();
    }
    function postfix() {
      let node = primary();
      for (;;) {
        if (isOp('[')) {
          p++; const idx = expr(); expect(']');
          node = { k: 'index', base: node, idx };
        } else if (isOp('++')) { p++; node = { k: 'post', op: '++', x: node }; }
        else if (isOp('--')) { p++; node = { k: 'post', op: '--', x: node }; }
        else break;
      }
      return node;
    }
    function primary() {
      const t = peek();
      if (!t) throw new Error('代码好像没写完');
      if (t.t === 'num') { p++; return { k: 'num', n: t.v, i: t.isInt }; }
      if (t.t === 'str') { p++; return { k: 'str', s: t.v }; }
      if (t.t === 'char') { p++; return { k: 'chr', c: t.v }; }
      if (isOp('(')) { p++; const e = expr(); expect(')'); return e; }
      if (t.t === 'id') {
        p++;
        if (isOp('(')) {                        // 函数调用：setprecision(2) / printf(…)
          p++;
          const args = [];
          while (!isOp(')')) { args.push(expr()); if (!eat(',')) break; }
          expect(')');
          return { k: 'call', name: t.v, args };
        }
        return { k: 'id', name: t.v };
      }
      throw new Error('这里看不懂：' + (t.v || t.t));
    }

    function lvalue() { return postfixOrId(); }
    function postfixOrId() { return primary(); }

    const body = [];
    while (p < toks.length) {
      const s = stmt();
      if (s) body.push(s);
    }
    return { k: 'block', body };
  }

  /* ============================ 运行 ============================ */
  const INT = (n) => ({ k: 'num', n: Math.trunc(n), i: true });
  const DBL = (n) => ({ k: 'num', n, i: false });
  const STR = (s) => ({ k: 'str', s });
  const CHR = (c) => ({ k: 'chr', c });
  const MANIP = (m, arg) => ({ k: 'manip', m, arg });

  const isIntType = (t) => /^(int|long|short|char|bool|unsigned)/.test(t);
  const isFloatType = (t) => /double|float/.test(t);

  function typeOf(v) {
    if (v.k === 'num') return v.i ? 'int' : 'double';
    if (v.k === 'chr') return 'char';
    if (v.k === 'str') return 'string';
    return 'int';
  }

  function num(v) {
    if (v.k === 'num') return v.n;
    if (v.k === 'chr') return v.c.charCodeAt(0);
    if (v.k === 'str') return 0;
    return 0;
  }

  function fmtSig(x, digits) {
    if (!isFinite(x)) return String(x);
    let s = x.toPrecision(Math.max(1, Math.min(17, digits)));
    if (/e/i.test(s)) {
      let [m, e] = s.split(/e/i);
      let n = parseInt(e, 10);
      const sign = n < 0 ? '-' : '+';
      n = Math.abs(n);
      return m + 'e' + sign + (n < 10 ? '0' + n : String(n));
    }
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s;
  }

  function fmtValue(v, c) {
    if (v.k === 'str') return v.s;
    if (v.k === 'chr') return v.c;
    if (v.k === 'manip') return '';
    if (v.k === 'arr') return v.arr.map(x => fmtValue(x, c)).join(', ');
    if (v.i) return String(Math.trunc(v.n));
    if (c.fixed) return v.n.toFixed(c.prec);
    return fmtSig(v.n, c.prec);
  }

  function truthy(v) {
    if (v.k === 'num') return v.n !== 0;
    if (v.k === 'chr') return v.c !== '\0';
    if (v.k === 'str') return v.s.length > 0;
    return false;
  }

  function coerceTo(type, v) {
    if (/bool/.test(type)) return INT(truthy(v) ? 1 : 0);
    if (/char/.test(type)) {
      if (v.k === 'chr') return v;
      const code = ((Math.trunc(num(v)) % 256) + 256) % 256;
      return CHR(String.fromCharCode(code));
    }
    if (isIntType(type)) return INT(wrapTo(type, num(v)));
    if (isFloatType(type)) {
      const n = num(v);
      // float 只有 32 位，存不下那么多有效位，用 Math.fround 模拟
      return DBL((/float/.test(type) && !/double/.test(type)) ? Math.fround(n) : n);
    }
    return v;
  }

  /* 按类型把整数截回它的位数：int 32 位、short 16 位、long long 交给 JS */
  function wrapTo(type, n) {
    const bits = /longlong/.test(type) ? 64 : (/short/.test(type) ? 16 : 32);
    if (bits === 64) return Math.trunc(n);
    const mod = Math.pow(2, bits), half = mod / 2;
    let x = Math.trunc(n) % mod;
    if (x < 0) x += mod;
    if (!/unsigned/.test(type) && x >= half) x -= mod;
    return x;
  }

  function makeCtx(inputText) {
    return {
      out: '',
      vars: Object.create(null),
      types: Object.create(null),
      arrays: Object.create(null),
      inputTokens: String(inputText || '').trim().split(/\s+/).filter(Boolean),
      ip: 0,
      inFailed: false,
      fixed: false,
      prec: 6,
      errors: [],
      returned: false,
      loopGuard: 0
    };
  }

  function run(src, inputText) {
    const c = makeCtx(inputText);
    const res = { text: '', error: null, warnings: [] };

    try {
      const toks = lex(src);
      const hasIO = toks.some(t => t.t === 'pp' && /include\s*<\s*iostream\s*>/.test(t.v));

      // 用了 cout 却没 include iostream —— 模拟编译报错
      const usesCout = toks.some(t => t.t === 'id' && (t.v === 'cout' || t.v === 'endl'));
      if (usesCout && !hasIO) {
        throw new Error("'cout' was not declared in this scope —— 少了 #include <iostream>");
      }

      const ast = parse(toks);
      exec(ast, c);
      res.text = c.out;
    } catch (e) {
      if (e && e.__ret) { res.text = c.out; }
      else { res.text = c.out; res.error = e && e.message ? e.message : String(e); }
    }
    res.warnings = c.errors;
    return res;
  }

  const RET = { __ret: true };
  const BREAK = { __brk: true };
  const CONT = { __cont: true };

  function exec(n, c) {
    if (!n || c.returned) return;
    switch (n.k) {
      case 'func':
        exec(n.body, c);
        return;

      case 'block':
        for (const s of n.body) { exec(s, c); if (c.returned) return; }
        return;

      case 'empty': return;

      case 'decl':
        for (const d of n.list) {
          if (d.arrLen) {
            const len = Math.trunc(num(evalExpr(d.arrLen, c)));
            const arr = new Array(Math.max(0, len)).fill(null).map(() => INT(0));
            if (d.initList) {
              d.initList.forEach((e, i) => { if (i < len) arr[i] = coerceTo(n.type, evalExpr(e, c)); });
            }
            c.vars[d.name] = { k: 'arr', arr, len };
            c.types[d.name] = n.type;
          } else {
            let v = d.init ? evalExpr(d.init, c) : INT(0);
            v = coerceTo(n.type, v);
            c.vars[d.name] = v;
            c.types[d.name] = n.type;
          }
        }
        return;

      case 'expr':
        evalExpr(n.e, c);
        return;

      case 'if':
        if (truthy(evalExpr(n.c, c))) exec(n.yes, c);
        else if (n.no) exec(n.no, c);
        return;

      case 'for': {
        if (n.init) exec(n.init, c);
        let guard = 0;
        while (!n.cond || truthy(evalExpr(n.cond, c))) {
          try { exec(n.body, c); }
          catch (e) { if (e === BREAK) break; if (e !== CONT) throw e; }
          if (c.returned) return;
          if (n.step) evalExpr(n.step, c);
          if (++guard > 200000) { c.out += '\n[程序好像死循环了，先停下]\n'; return; }
        }
        return;
      }

      case 'while': {
        let guard = 0;
        while (truthy(evalExpr(n.cond, c))) {
          try { exec(n.body, c); }
          catch (e) { if (e === BREAK) break; if (e !== CONT) throw e; }
          if (c.returned) return;
          if (++guard > 200000) { c.out += '\n[程序好像死循环了，先停下]\n'; return; }
        }
        return;
      }

      case 'break': throw BREAK;
      case 'continue': throw CONT;

      case 'cout':
        for (const it of n.items) {
          const v = evalExpr(it, c);
          if (v.k === 'manip') {
            if (v.m === 'fixed') c.fixed = true;
            else if (v.m === 'defaultfloat') { c.fixed = false; c.prec = 6; }
            else if (v.m === 'setprecision') c.prec = Math.trunc(num(v.arg));
            else if (v.m === 'endl') c.out += '\n';
            continue;
          }
          c.out += fmtValue(v, c);
        }
        return;

      case 'cin':
        for (const t of n.targets) {
          const target = evalTarget(t, c);
          let v;
          if (c.inFailed) {                 // cin 一旦失败，后面全都读不到
            v = INT(0);
            c.errors.push('读入已经失败了，「' + target.name + '」读不到东西，还是 0');
            assignTo(target, v, c);
            continue;
          }
          const tok = c.inputTokens[c.ip++];
          const ttype = c.types[target.name] || 'int';
          if (tok === undefined) {
            c.inFailed = true;
            v = INT(0);
            c.errors.push('输入不够，cin 没东西可读，读到的是 0');
          } else if (/char/.test(ttype)) {
            v = CHR(tok.charAt(0));              // 读字符：取这一段的第一个字母
          } else if (isFloatType(ttype)) {
            const n = parseFloat(tok);
            if (isNaN(n)) { c.inFailed = true; v = DBL(0); c.errors.push('"' + tok + '" 不是一个小数，cin 失败了，后面都读不到'); }
            else v = DBL(n);
          } else {
            const n = parseInt(tok, 10);
            if (isNaN(n)) { c.inFailed = true; v = INT(0); c.errors.push('"' + tok + '" 不是一个整数，cin 失败了，后面都读不到'); }
            else v = INT(n);
          }
          assignTo(target, v, c);
        }
        return;

      case 'return':
        c.returned = true;
        return;
    }
  }

  function evalTarget(node, c) {
    if (node.k === 'id') return { name: node.name };
    if (node.k === 'index') {
      const base = node.base.name;
      const idx = Math.trunc(num(evalExpr(node.idx, c)));
      return { name: base, idx };
    }
    throw new Error('这里不能赋值');
  }

  function assignTo(target, v, c) {
    if (target.idx === undefined) {
      const t = c.types[target.name];
      c.vars[target.name] = t ? coerceTo(t, v) : v;
      return;
    }
    const arr = c.vars[target.name];
    if (!arr || arr.k !== 'arr') throw new Error(target.name + ' 不是数组');
    if (target.idx < 0 || target.idx >= arr.len) {
      c.errors.push('越界了：' + target.name + '[' + target.idx + '] 不在 0~' + (arr.len - 1) + ' 之间');
      return;
    }
    arr.arr[target.idx] = coerceTo(c.types[target.name] || 'int', v);
  }

  function readTarget(node, c) {
    if (node.k === 'id') {
      const v = c.vars[node.name];
      if (v === undefined) throw new Error("'" + node.name + "' 没有声明过");
      return v;
    }
    if (node.k === 'index') {
      const baseName = node.base.name;
      const arr = c.vars[baseName];
      if (!arr || arr.k !== 'arr') throw new Error(baseName + ' 不是数组');
      const idx = Math.trunc(num(evalExpr(node.idx, c)));
      if (idx < 0 || idx >= arr.len) {
        c.errors.push('越界了：' + baseName + '[' + idx + '] 不在 0~' + (arr.len - 1) + ' 之间');
        return INT(0);
      }
      return arr.arr[idx];
    }
    throw new Error('这里读不出值');
  }

  function evalExpr(n, c) {
    if (!n) return INT(0);
    if (++c.loopGuard > 3000000) throw new Error('执行太久了，先停下');

    switch (n.k) {
      case 'num': return n.i ? INT(n.n) : DBL(n.n);
      case 'str': return STR(n.s);
      case 'chr': return CHR(n.c);
      case 'id': {
        if (n.name === 'endl') return MANIP('endl');
        if (n.name === 'fixed') return MANIP('fixed');
        if (n.name === 'defaultfloat') return MANIP('defaultfloat');
        if (n.name === 'true') return INT(1);
        if (n.name === 'false') return INT(0);
        const v = c.vars[n.name];
        if (v === undefined) throw new Error("'" + n.name + "' 没有声明过");
        return v;
      }
      case 'index': return readTarget(n, c);
      case 'call': {
        if (n.name === 'setprecision') {
          return MANIP('setprecision', evalExpr(n.args[0], c));
        }
        if (n.name === 'printf') {
          const fmtStr = (n.args[0] && n.args[0].k === 'str') ? n.args[0].s : '';
          const args = n.args.slice(1).map(a => evalExpr(a, c));
          c.out += doPrintf(fmtStr, args, c);
          return INT(0);
        }
        if (n.name === 'sqrt') {
          return DBL(Math.sqrt(num(evalExpr(n.args[0], c))));
        }
        if (n.name === 'pow') {
          return DBL(Math.pow(num(evalExpr(n.args[0], c)), num(evalExpr(n.args[1], c))));
        }
        if (n.name === 'fmod') {
          return DBL(num(evalExpr(n.args[0], c)) % num(evalExpr(n.args[1], c)));
        }
        if (n.name === 'ceil') {
          return DBL(Math.ceil(num(evalExpr(n.args[0], c))));
        }
        if (n.name === 'floor') {
          return DBL(Math.floor(num(evalExpr(n.args[0], c))));
        }
        if (n.name === 'fabs' || n.name === 'abs') {
          return DBL(Math.abs(num(evalExpr(n.args[0], c))));
        }
        throw new Error('不支持这个函数：' + n.name);
      }
      case 'un': {
        if (n.op === '-') { const v = evalExpr(n.x, c); return v.i ? INT(-v.n) : DBL(-v.n); }
        if (n.op === '!') return INT(truthy(evalExpr(n.x, c)) ? 0 : 1);
        if (n.op === '++' || n.op === '--') {
          const t = evalTarget(n.x, c);
          const old = num(readTarget(n.x, c));
          const nv = n.op === '++' ? old + 1 : old - 1;
          assignTo(t, INT(nv), c);
          return INT(nv);            // 前缀：返回加完之后的值
        }
        break;
      }
      case 'post': {
        const t = evalTarget(n.x, c);
        const old = num(readTarget(n.x, c));
        assignTo(t, INT(old + (n.op === '++' ? 1 : -1)), c);
        return INT(old);
      }
      case 'assign': {
        const t = evalTarget(n.target, c);
        const rhs = evalExpr(n.value, c);
        if (n.op === '=') { assignTo(t, rhs, c); return readTarget(n.target, c); }
        const oldV = readTarget(n.target, c);
        const oldN = num(oldV);
        let val;
        if (n.op === '/=') {
          const d = num(rhs);
          val = (oldV.i && rhs.i) ? INT(d === 0 ? 0 : Math.trunc(oldN / d)) : DBL(oldN / d);
        } else if (n.op === '%=') val = INT(oldN % num(rhs));
        else if (n.op === '+=') val = (oldV.i && rhs.i) ? INT(oldN + num(rhs)) : DBL(oldN + num(rhs));
        else if (n.op === '-=') val = (oldV.i && rhs.i) ? INT(oldN - num(rhs)) : DBL(oldN - num(rhs));
        else if (n.op === '*=') val = (oldV.i && rhs.i) ? INT(oldN * num(rhs)) : DBL(oldN * num(rhs));
        else val = INT(0);
        assignTo(t, val, c);
        return readTarget(n.target, c);
      }
      case 'bin': {
        if (n.op === '&&') return INT(truthy(evalExpr(n.l, c)) && truthy(evalExpr(n.r, c)) ? 1 : 0);
        if (n.op === '||') return INT(truthy(evalExpr(n.l, c)) || truthy(evalExpr(n.r, c)) ? 1 : 0);

        const a = evalExpr(n.l, c), b = evalExpr(n.r, c);

        if (n.op === '==' || n.op === '!=') {
          let eq;
          if (a.k === 'str' || b.k === 'str') eq = fmtValue(a, c) === fmtValue(b, c);
          else eq = num(a) === num(b);
          return INT((n.op === '==' ? eq : !eq) ? 1 : 0);
        }
        if (n.op === '<') return INT(num(a) < num(b) ? 1 : 0);
        if (n.op === '<=') return INT(num(a) <= num(b) ? 1 : 0);
        if (n.op === '>') return INT(num(a) > num(b) ? 1 : 0);
        if (n.op === '>=') return INT(num(a) >= num(b) ? 1 : 0);

        const bothInt = a.k === 'num' && b.k === 'num' && a.i && b.i ||
                        a.k === 'chr' || b.k === 'chr';
        const x = num(a), y = num(b);
        if (n.op === '+') {
          if (a.k === 'str' || b.k === 'str') return STR(fmtValue(a, c) + fmtValue(b, c));
          return bothInt ? INT(x + y) : DBL(x + y);
        }
        if (n.op === '-') return bothInt ? INT(x - y) : DBL(x - y);
        if (n.op === '*') return bothInt ? INT(x * y) : DBL(x * y);
        if (n.op === '/') {
          if (bothInt) return INT(y === 0 ? 0 : Math.trunc(x / y));
          return DBL(x / y);
        }
        if (n.op === '%') return INT(y === 0 ? 0 : x % y);
        break;
      }
    }
    throw new Error('这一步算不出来');
  }

  function doPrintf(fmtStr, args, c) {
    let i = 0;
    return fmtStr.replace(/%(-)?(\d+)?(?:\.(\d+))?l?([fFdDsScCxXeE%])/g, (m, minus, width, prec, conv) => {
      if (conv === '%') return '%';
      const v = args[i++] || INT(0);
      const p = prec === undefined ? 6 : parseInt(prec, 10);
      let s;
      if (conv === 'f' || conv === 'F') s = num(v).toFixed(p);
      else if (conv === 'e' || conv === 'E') {
        const t = num(v).toExponential(p);          // 1.234568e+1
        const bits = t.split(/e/i);
        const ex = parseInt(bits[1], 10);
        const sign = ex < 0 ? '-' : '+';
        const abs = String(Math.abs(ex)).padStart(2, '0');
        s = bits[0] + (conv === 'E' ? 'E' : 'e') + sign + abs;
      }
      else if (conv === 'd' || conv === 'D') s = String(Math.trunc(num(v)));
      else if (conv === 's' || conv === 'S') s = v.k === 'str' ? v.s : fmtValue(v, c);
      else if (conv === 'c' || conv === 'C') s = v.k === 'chr' ? v.c : String.fromCharCode(num(v));
      else s = String(num(v));
      if (width) {
        const w = parseInt(width, 10);
        s = minus ? s.padEnd(w) : s.padStart(w);
      }
      return s;
    });
  }

  /* ============================ 代码排版 ============================ */
  /* 数据里有的代码一行塞了好几条语句：
       int a[5] = {}; for (int i = 0; i < 5; i++) { int g = a[i] / 3; ... }
     这里只插换行和缩进、一个字符都不改，所以跑起来结果完全一样；
     一行太长时，for / while / if 后面的循环体也会挪到下一行。 */

  const WIDE = 64;          // 一行超过这么多格，就把控制语句的循环体挪下来
  const IND = '    ';       // 一级缩进

  /* 中文字符算两格，用来判断「这行是不是太长了」 */
  function dispWidth(t) {
    let w = 0;
    for (let i = 0; i < t.length; i++) {
      w += /[\u2e80-\u9fff\uff00-\uffef\u3000-\u303f]/.test(t[i]) ? 2 : 1;
    }
    return w;
  }

  /* 第一步：按 { } ; 断开（字符串、字符、数组初始化里的不动） */
  function splitStatements(s) {
    const out = [];
    let cur = '';
    let block = 0, paren = 0, init = 0;
    let quote = null, esc = false;

    const flush = () => {
      const t = cur.replace(/\s+$/, '');
      if (t.trim()) out.push({ text: t.trim(), depth: block });
      cur = '';
    };

    for (let i = 0; i < s.length; i++) {
      const ch = s[i];

      if (quote) {
        cur += ch;
        if (esc) esc = false;
        else if (ch === '\\') esc = true;
        else if (ch === quote) quote = null;
        continue;
      }
      if (ch === '"' || ch === "'") { quote = ch; cur += ch; continue; }
      if (ch === '(') { paren++; cur += ch; continue; }
      if (ch === ')') { paren--; cur += ch; continue; }

      if (ch === '{') {
        if (init > 0 || (paren === 0 && /=\s*$/.test(cur))) { init++; cur += ch; continue; }
        cur += ch;
        flush();                       // 「... {」自己一行
        block++;
        continue;
      }

      if (ch === '}') {
        if (init > 0) { init--; cur += ch; continue; }
        if (cur.trim()) flush();
        block = Math.max(0, block - 1);
        cur = '}';
        const rest = s.slice(i + 1).replace(/^\s+/, '');
        if (!/^([;,)\]}]|else\b|while\b)/.test(rest)) flush();   // } 后面还有别的代码
        continue;
      }

      if (ch === ';' && paren === 0 && init === 0) { cur += ch; flush(); continue; }
      cur += ch;
    }
    flush();
    return out;
  }

  /* 第二步：这一行里，for/while/if 的头后面直接跟着语句的位置（没有 { 也没有 ;） */
  function findInlineBody(t) {
    for (let i = 0; i < t.length; i++) {
      const ch = t[i];
      if (ch === '"' || ch === "'") {          // 跳过字符串
        const q = ch;
        i++;
        while (i < t.length && t[i] !== q) { if (t[i] === '\\') i++; i++; }
        continue;
      }
      if (!/[A-Za-z_]/.test(ch)) continue;
      let j = i;
      while (j < t.length && /[A-Za-z0-9_]/.test(t[j])) j++;
      const word = t.slice(i, j);
      i = j - 1;
      if (word !== 'for' && word !== 'while' && word !== 'if') continue;

      /* 找到这个头的括号 */
      let k = j;
      while (k < t.length && /\s/.test(t[k])) k++;
      if (t[k] !== '(') continue;
      let depth = 0, m = k;
      for (; m < t.length; m++) {
        if (t[m] === '"' || t[m] === "'") {
          const q = t[m];
          m++;
          while (m < t.length && t[m] !== q) { if (t[m] === '\\') m++; m++; }
          continue;
        }
        if (t[m] === '(') depth++;
        else if (t[m] === ')') { depth--; if (depth === 0) break; }
      }
      if (depth !== 0) return null;

      let b = m + 1;
      while (b < t.length && /\s/.test(t[b])) b++;
      if (b >= t.length) continue;
      if (/[;{)\]},]/.test(t[b])) continue;
      if (/^while\b/.test(t.slice(b))) continue;      // do{}while 不是这里的事
      return { end: m + 1 };                          // 循环体从 m+1 开始
    }
    return null;
  }

  /* 第三步：太长的一行，把控制语句的循环体挪到下一行（一级一级往里缩） */
  function breakLongLine(item, out) {
    if (dispWidth(item.text) <= WIDE) { out.push(item); return; }
    const hit = findInlineBody(item.text);
    if (!hit) { out.push(item); return; }
    const head = item.text.slice(0, hit.end).replace(/\s+$/, '');
    const body = item.text.slice(hit.end).replace(/^\s+/, '');
    if (!body) { out.push(item); return; }
    out.push({ text: head, depth: item.depth });
    breakLongLine({ text: body, depth: item.depth + 1 }, out);
  }

  /* 对外：一行代码 → 好多行（每行都带缩进） */
  function prettyCode(src) {
    const s = String(src == null ? '' : src);
    if (!s.trim()) return [s];                       // 空行原样留着
    const base = (s.match(/^[ \t]*/) || [''])[0];

    const chopped = [];
    splitStatements(s).forEach(item => breakLongLine(item, chopped));

    /* 「} else」合成一行 */
    const merged = [];
    chopped.forEach(item => {
      const last = merged[merged.length - 1];
      if (last && last.text === '}' && /^else\b/.test(item.text)) {
        merged[merged.length - 1] = { text: '} ' + item.text, depth: item.depth };
      } else merged.push(item);
    });

    return merged.map(x => base + IND.repeat(Math.max(0, x.depth)) + x.text);
  }

  /* ============================ 对外 ============================ */
  return {
    run,
    prettyCode,
    /* 把「带变体占位」的行拼成完整源码 */
    expand(program, choices) {
      const lines = [];
      program.lines.forEach((ln) => {
        if (ln.v) {
          const group = program.variants[ln.v];
          const idx = (choices && choices[ln.v]) || 0;
          const opt = group.options[idx] || group.options[0];
          lines.push(opt.c == null ? '' : opt.c);
        } else {
          lines.push(ln.c == null ? '' : ln.c);
        }
      });
      return lines.join('\n');
    },
    /* 需要输入吗 */
    needsInput(program, choices) {
      return /cin\s*>>/.test(this.expand(program, choices));
    }
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = CPP;
