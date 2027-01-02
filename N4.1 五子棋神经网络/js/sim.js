/* ============================================================
   js/sim.js —— 网页里的五子棋 + 神经网络演示
   和 code/ 里的 C/C++ 程序用同一套规则、同一套特征、同一套网络结构。
   不联网、不依赖任何库，所有图形都是内联 SVG / HTML。
   ============================================================ */
(function () {
  'use strict';

  const SIZE = 15;
  const DR = [0, 1, 1, 1];
  const DC = [1, 0, 1, -1];
  const DIRNAME = ['横 —', '竖 |', '撇 ╲', '捺 ╱'];
  const PAD = 28, CELL = 24, BW = PAD * 2 + (SIZE - 1) * CELL;

  /* ---------------- 随机数：尽量和 C/C++ 程序保持一致 ---------------- */
  function cRand(st) {
    st.v = (Math.imul(st.v, 214013) + 2531011) >>> 0;
    return (st.v >>> 16) & 0x7fff;
  }
  function cRndNet(st) {
    st.v = (Math.imul(st.v, 1103515245) + 12345) >>> 0;
    return ((st.v >>> 16) & 32767) / 32767;
  }

  /* ---------------- 五子棋规则 ---------------- */
  function newBoard() {
    const b = [];
    for (let r = 0; r < SIZE; r++) {
      const row = [];
      for (let c = 0; c < SIZE; c++) row.push(0);
      b.push(row);
    }
    return b;
  }
  function inBoard(r, c) { return r >= 0 && r < SIZE && c >= 0 && c < SIZE; }
  function drop(b, r, c, p) {
    if (!inBoard(r, c) || b[r][c] !== 0) return false;
    b[r][c] = p; return true;
  }
  function checkWin(b, r, c, p) {
    for (let d = 0; d < 4; d++) {
      let n = 1;
      for (let s = 1; s < SIZE; s++) {
        const nr = r + DR[d] * s, nc = c + DC[d] * s;
        if (!inBoard(nr, nc) || b[nr][nc] !== p) break;
        n++;
      }
      for (let s = 1; s < SIZE; s++) {
        const nr = r - DR[d] * s, nc = c - DC[d] * s;
        if (!inBoard(nr, nc) || b[nr][nc] !== p) break;
        n++;
      }
      if (n >= 5) return true;
    }
    return false;
  }
  function boardFull(b) {
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) if (b[r][c] === 0) return false;
    return true;
  }
  function nearStone(b, r, c) {
    for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) {
      const nr = r + dr, nc = c + dc;
      if (inBoard(nr, nc) && b[nr][nc] !== 0) return true;
    }
    return false;
  }
  function candidateList(b) {
    const a = [];
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++)
      if (b[r][c] === 0 && nearStone(b, r, c)) a.push([r, c]);
    return a;
  }
  function countShape(b, r, c, p, d) {
    let down = 1, up = 1, open = 0, nr, nc;
    for (let s = 1; s < SIZE; s++) {
      nr = r + DR[d] * s; nc = c + DC[d] * s;
      if (!inBoard(nr, nc) || b[nr][nc] !== p) break;
      down++;
    }
    nr = r + DR[d] * down; nc = c + DC[d] * down;
    if (inBoard(nr, nc) && b[nr][nc] === 0) open++;
    for (let s = 1; s < SIZE; s++) {
      nr = r - DR[d] * s; nc = c - DC[d] * s;
      if (!inBoard(nr, nc) || b[nr][nc] !== p) break;
      up++;
    }
    nr = r - DR[d] * up; nc = c - DC[d] * up;
    if (inBoard(nr, nc) && b[nr][nc] === 0) open++;
    return { stones: Math.min(5, down + up - 1), open: open };
  }
  function lineScore(b, r, c, p, d) {
    const t = countShape(b, r, c, p, d), n = t.stones, o = t.open;
    if (n >= 5) return 100000;
    if (n === 4 && o === 2) return 15000;
    if (n === 4 && o === 1) return 3000;
    if (n === 3 && o === 2) return 1500;
    if (n === 3 && o === 1) return 200;
    if (n === 2 && o === 2) return 120;
    if (n === 2 && o === 1) return 20;
    if (n === 1 && o === 2) return 5;
    return 1;
  }
  function shapeScore(b, r, c, p) {
    const old = b[r][c]; b[r][c] = p;
    let total = 0;
    for (let d = 0; d < 4; d++) total += lineScore(b, r, c, p, d);
    b[r][c] = old;
    return total;
  }
  function scorePoint(b, r, c, p) {
    if (!inBoard(r, c) || b[r][c] !== 0) return -1;
    const mine = shapeScore(b, r, c, p);
    const theirs = shapeScore(b, r, c, 3 - p);
    const center = 14 - (Math.abs(r - 7) + Math.abs(c - 7));
    return mine * 3 + theirs * 2 + center;
  }
  /* 规则老师 v1：只看软打分，在候选点里挑分数最高的一个 */
  function heuristicMoveV1(b, p) {
    const a = candidateList(b);
    if (!a.length) return { r: 7, c: 7, score: scorePoint(b, 7, 7, p) };
    let best = null;
    for (const [r, c] of a) {
      const s = scorePoint(b, r, c, p);
      if (!best || s > best.score) best = { r: r, c: c, score: s };
    }
    return best;
  }
  /* 同一层里，还是用原来的软打分挑最高 */
  function pickBestScore(b, p, points) {
    let best = null;
    for (const [r, c] of points) {
      const s = scorePoint(b, r, c, p);
      if (!best || s > best.score) best = { r: r, c: c, score: s };
    }
    return best;
  }
  /* 规则老师 v2：先赢、堵四、做活四、堵三，最后才回原软打分 */
  function heuristicMove(b, p) {
    let a = listWinningMoves(b, p), m;
    if (a.length) { m = pickBestScore(b, p, a); m.tier = 1; m.reason = '先赢'; return m; }
    a = listWinningMoves(b, 3 - p);
    if (a.length) { m = pickBestScore(b, p, a); m.tier = 2; m.reason = '堵四'; return m; }
    a = listOpenFourMoves(b, p);
    if (a.length) { m = pickBestScore(b, p, a); m.tier = 3; m.reason = '做活四'; return m; }
    a = listOpenFourMoves(b, 3 - p);
    if (a.length) { m = pickBestScore(b, p, a); m.tier = 4; m.reason = '堵三'; return m; }
    m = heuristicMoveV1(b, p);
    m.tier = 5; m.reason = '普通打分';
    return m;
  }
  /* 给每个格子标上它实际属于哪一层；不在前 4 层的都算第 5 层 */
  function buildTierMap(b, p) {
    const map = [];
    for (let r = 0; r < SIZE; r++) {
      const row = [];
      for (let c = 0; c < SIZE; c++) row.push(5);
      map.push(row);
    }
    let a = listWinningMoves(b, p);
    a.forEach(function (q) { map[q[0]][q[1]] = 1; });
    a = listWinningMoves(b, 3 - p);
    a.forEach(function (q) { if (map[q[0]][q[1]] === 5) map[q[0]][q[1]] = 2; });
    a = listOpenFourMoves(b, p);
    a.forEach(function (q) { if (map[q[0]][q[1]] === 5) map[q[0]][q[1]] = 3; });
    a = listOpenFourMoves(b, 3 - p);
    a.forEach(function (q) { if (map[q[0]][q[1]] === 5) map[q[0]][q[1]] = 4; });
    return map;
  }
  /* 当前最高层是哪一层，这一层都有哪些点 */
  function topTierPoints(b, p) {
    const map = buildTierMap(b, p);
    const cand = candidateList(b);
    let tier = 5;
    cand.forEach(function (q) { if (map[q[0]][q[1]] < tier) tier = map[q[0]][q[1]]; });
    const points = cand.filter(function (q) { return map[q[0]][q[1]] === tier; });
    return { tier: tier, points: points };
  }
  /* 比 tier 更低的层里，原软打分最高的一个点 */
  function bestBelowTier(b, p, tier) {
    const map = buildTierMap(b, p);
    const cand = candidateList(b);
    let bestTier = 6;
    cand.forEach(function (q) { const t = map[q[0]][q[1]]; if (t > tier && t < bestTier) bestTier = t; });
    if (bestTier === 6) return null;
    let best = null;
    cand.forEach(function (q) {
      if (map[q[0]][q[1]] !== bestTier) return;
      const s = scorePoint(b, q[0], q[1], p);
      if (!best || s > best.score) best = { r: q[0], c: q[1], score: s, tier: bestTier };
    });
    return best;
  }
  function noisyMove(b, p, noise, rng) {
    const a = candidateList(b);
    if (!a.length) return { r: 7, c: 7 };
    let best = -1, pick = -1;
    for (let i = 0; i < a.length; i++) {
      let s = scorePoint(b, a[i][0], a[i][1], p);
      if (noise > 0) s += cRand(rng) % (noise + 1);
      if (s > best) { best = s; pick = i; }
    }
    return { r: a[pick][0], c: a[pick][1] };
  }
  function makeFeatures(b, r, c, p) {
    const x = new Array(16).fill(0), old = b[r][c], q = 3 - p;
    for (let d = 0; d < 4; d++) {
      b[r][c] = p;
      const mine = countShape(b, r, c, p, d);
      b[r][c] = q;
      const other = countShape(b, r, c, q, d);
      x[d * 4 + 0] = mine.stones / 5;
      x[d * 4 + 1] = mine.open / 2;
      x[d * 4 + 2] = other.stones / 5;
      x[d * 4 + 3] = other.open / 2;
    }
    b[r][c] = old;
    return x;
  }

  /* ---------------- 神经网络（16 -> 12 -> 1） ---------------- */
  function sigmoid(z) {
    if (z < -40) return 0;
    if (z > 40) return 1;
    return 1 / (1 + Math.exp(-z));
  }
  function netInit(seed) {
    const rng = { v: seed };
    const net = { w1: [], b1: [], w2: [], b2: 0 };
    for (let i = 0; i < 12; i++) {
      const row = [];
      for (let j = 0; j < 16; j++) row.push(cRndNet(rng) - 0.5);
      net.w1.push(row);
      net.b1.push(cRndNet(rng) - 0.5);
      net.w2.push(cRndNet(rng) - 0.5);
    }
    net.b2 = cRndNet(rng) - 0.5;
    return net;
  }
  function netLoad(w) {
    return {
      w1: w.w1.map(a => a.slice()), b1: w.b1.slice(), w2: w.w2.slice(), b2: w.b2
    };
  }
  function netForward(net, x, hidden) {
    const h = hidden || new Array(12);
    for (let i = 0; i < 12; i++) {
      let z = net.b1[i];
      for (let j = 0; j < 16; j++) z += net.w1[i][j] * x[j];
      h[i] = sigmoid(z);
    }
    let z = net.b2;
    for (let i = 0; i < 12; i++) z += net.w2[i] * h[i];
    return { out: sigmoid(z), hidden: h };
  }
  /* 神经网络选点：给每个候选点打分，返回分数最高的那个 */
  function netBest(b, player, net) {
    let best = -1, br = 7, bc = 7, count = 0;
    const list = candidateList(b);
    for (let i = 0; i < list.length; i++) {
      const r = list[i][0], c = list[i][1];
      const out = netForward(net, makeFeatures(b, r, c, player)).out;
      if (out > best) { best = out; br = r; bc = c; }
      count++;
    }
    if (count === 0) return { r: 7, c: 7, score: 0.5, candidates: 0 };
    return { r: br, c: bc, score: best, candidates: count };
  }
  /* 全盘版：所有空位都打分，不再只算棋子附近 2 格 */
  function netBestAll(b, player, net) {
    let best = -1, br = 7, bc = 7, count = 0;
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
      if (b[r][c] !== 0) continue;
      const out = netForward(net, makeFeatures(b, r, c, player)).out;
      if (out > best) { best = out; br = r; bc = c; }
      count++;
    }
    if (count === 0) return { r: 7, c: 7, score: 0, candidates: 0 };
    return { r: br, c: bc, score: best, candidates: count };
  }
  /* 找出所有“下一步马上连五”的点 */
  function listWinningMoves(b, player) {
    const a = [];
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
      if (b[r][c] !== 0) continue;
      b[r][c] = player;
      if (checkWin(b, r, c, player)) a.push([r, c]);
      b[r][c] = 0;
    }
    return a;
  }
  /* 找出所有“下了会形成活四”的点：下一步至少有两个赢点 */
  function listOpenFourMoves(b, player) {
    const a = [];
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
      if (b[r][c] !== 0) continue;
      b[r][c] = player;
      const winsNow = checkWin(b, r, c, player);
      const nextWins = winsNow ? [] : listWinningMoves(b, player);
      b[r][c] = 0;
      if (!winsNow && nextWins.length >= 2) a.push([r, c]);
    }
    return a;
  }
  function netTrainOne(net, x, label, lr) {
    const f = netForward(net, x);
    const h = f.hidden;
    let out = f.out;
    if (out < 1e-12) out = 1e-12;
    if (out > 1 - 1e-12) out = 1 - 1e-12;
    const loss = -(label * Math.log(out) + (1 - label) * Math.log(1 - out));
    const d2 = out - label;
    const d1 = new Array(12);
    for (let i = 0; i < 12; i++) d1[i] = d2 * net.w2[i] * h[i] * (1 - h[i]);
    for (let i = 0; i < 12; i++) net.w2[i] -= lr * d2 * h[i];
    net.b2 -= lr * d2;
    for (let i = 0; i < 12; i++) {
      for (let j = 0; j < 16; j++) net.w1[i][j] -= lr * d1[i] * x[j];
      net.b1[i] -= lr * d1[i];
    }
    return loss;
  }
  function netForwardHidden(net, x) {
    const f = netForward(net, x);
    return f;
  }

  /* ---------------- 数据集与切分（对齐 C/C++ 程序） ---------------- */
  function fullRows() {
    return (window.GOMOKU_DATASET && window.GOMOKU_DATASET.rows) ? window.GOMOKU_DATASET.rows : [];
  }
  function rowX(row) {
    const x = new Array(16);
    for (let i = 0; i < 16; i++) x[i] = row[i] / 10;
    return x;
  }
  function seededSplit() {
    const all = fullRows().map(r => r.slice());
    const rng = { v: 777 };
    for (let i = all.length - 1; i > 0; i--) {
      const j = cRand(rng) % (i + 1);
      const t = all[i]; all[i] = all[j]; all[j] = t;
    }
    const nTrain = Math.floor(all.length * 8 / 10);
    return { all: all, train: all.slice(0, nTrain), test: all.slice(nTrain), rng: rng };
  }
  function accuracy(net, set) {
    let ok = 0;
    for (const row of set) {
      const out = netForward(net, rowX(row)).out;
      if ((out >= 0.5 ? 1 : 0) === row[16]) ok++;
    }
    return ok / set.length;
  }
  function reportAccuracy(net, set) {
    let ok = 0, tp = 0, fp = 0, fn = 0, tn = 0;
    for (const row of set) {
      const out = netForward(net, rowX(row)).out;
      const pred = out >= 0.5 ? 1 : 0;
      if (pred === row[16]) ok++;
      if (pred === 1 && row[16] === 1) tp++;
      else if (pred === 1 && row[16] === 0) fp++;
      else if (pred === 0 && row[16] === 1) fn++;
      else tn++;
    }
    return { acc: ok / set.length, tp: tp, fp: fp, fn: fn, tn: tn };
  }

  /* ---------------- 画面小工具 ---------------- */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function pct(v) { return (v * 100).toFixed(1) + '%'; }
  function boardSVG(b, marks, opts) {
    opts = opts || {};
    marks = marks || [];
    let h = `<svg class="goboard" viewBox="0 0 ${BW} ${BW}" role="img" aria-label="五子棋盘">`;
    h += `<defs>
      <radialGradient id="gBlack" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#596273"/><stop offset="55%" stop-color="#202733"/><stop offset="100%" stop-color="#0d1118"/>
      </radialGradient>
      <radialGradient id="gWhite" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#ffffff"/><stop offset="75%" stop-color="#eef1f4"/><stop offset="100%" stop-color="#c8ced6"/>
      </radialGradient>
      <filter id="gShadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="1" dy="1.6" stdDeviation="1.4" flood-color="#5d4315" flood-opacity=".35"/>
      </filter>
    </defs>`;
    h += `<rect x="2" y="2" width="${BW - 4}" height="${BW - 4}" rx="14" fill="#e7c37d"/>
          <rect x="7" y="7" width="${BW - 14}" height="${BW - 14}" rx="10" fill="#f1d79d" stroke="#d8ad62" stroke-width="1.5"/>`;
    for (let i = 0; i < SIZE; i++) {
      const p = PAD + i * CELL;
      h += `<line x1="${PAD}" y1="${p}" x2="${BW - PAD}" y2="${p}" stroke="#9b7434" stroke-width="1" opacity=".72"/>`;
      h += `<line x1="${p}" y1="${PAD}" x2="${p}" y2="${BW - PAD}" stroke="#9b7434" stroke-width="1" opacity=".72"/>`;
      h += `<text x="${p}" y="17" text-anchor="middle" font-size="8.5" font-weight="700" fill="#8b652b">${i}</text>`;
      h += `<text x="16" y="${p + 3}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#8b652b">${i}</text>`;
    }
    [[3, 3], [3, 11], [7, 7], [11, 3], [11, 11]].forEach(([r, c]) => {
      h += `<circle cx="${PAD + c * CELL}" cy="${PAD + r * CELL}" r="3.2" fill="#7e5b24"/>`;
    });
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
      if (!b[r][c]) continue;
      const x = PAD + c * CELL, y = PAD + r * CELL;
      h += `<circle cx="${x}" cy="${y}" r="10.6" fill="${b[r][c] === 1 ? 'url(#gBlack)' : 'url(#gWhite)'}" stroke="${b[r][c] === 1 ? '#0b1017' : '#aab2bd'}" stroke-width="1.2" filter="url(#gShadow)"/>`;
    }
    if (opts.last) {
      const x = PAD + opts.last.c * CELL, y = PAD + opts.last.r * CELL;
      h += `<circle cx="${x}" cy="${y}" r="3.3" fill="${opts.last.p === 1 ? '#ffb74d' : '#e53935'}"/>`;
    }
    marks.forEach(m => {
      const x = PAD + m.c * CELL, y = PAD + m.r * CELL;
      if (m.ring) h += `<circle cx="${x}" cy="${y}" r="11.5" fill="none" stroke="${m.color || '#ef6c00'}" stroke-width="2.6"/>`;
      if (m.label !== undefined) {
        h += `<circle cx="${x}" cy="${y}" r="9" fill="rgba(255,255,255,.88)" stroke="${m.color || '#ef6c00'}" stroke-width="1.4"/>`;
        h += `<text x="${x}" y="${y + 3}" text-anchor="middle" font-size="8.5" font-weight="900" fill="${m.color || '#bb4d00'}">${esc(m.label)}</text>`;
      }
      if (m.star) h += `<text x="${x}" y="${y - 13}" text-anchor="middle" font-size="13">★</text>`;
    });
    h += '</svg>';
    return h;
  }
  function bindBoard(svg, cb) {
    if (!svg) return;
    svg.style.cursor = 'pointer';
    svg.addEventListener('click', ev => {
      const rect = svg.getBoundingClientRect();
      const x = (ev.clientX - rect.left) / rect.width * BW;
      const y = (ev.clientY - rect.top) / rect.height * BW;
      const c = Math.round((x - PAD) / CELL), r = Math.round((y - PAD) / CELL);
      if (inBoard(r, c)) cb(r, c);
    });
  }
  function sched(timers, fn, ms) {
    const id = setTimeout(fn, ms);
    timers.push(id);
    return id;
  }
  function stopTimers(timers) {
    timers.forEach(id => { clearTimeout(id); clearInterval(id); });
    timers.length = 0;
  }
  function chart(points, color, maxY) {
    const W = 190, H = 112, L = 24, B = 92;
    let h = `<svg class="minichart" viewBox="0 0 ${W} ${H}">`;
    h += `<line x1="${L}" y1="8" x2="${L}" y2="${B}" stroke="#a9b8a4" stroke-width="1.2"/>`;
    h += `<line x1="${L}" y1="${B}" x2="${W - 8}" y2="${B}" stroke="#a9b8a4" stroke-width="1.2"/>`;
    for (let i = 0; i <= 2; i++) {
      const y = 8 + (B - 8) * i / 2;
      h += `<line x1="${L}" y1="${y}" x2="${W - 8}" y2="${y}" stroke="#dfe8dc" stroke-width="1" stroke-dasharray="3 4"/>`;
      h += `<text x="3" y="${y + 3}" font-size="7" fill="#7b8f7d">${(maxY * (1 - i / 2)).toFixed(2)}</text>`;
    }
    if (points.length > 1) {
      const d = points.map((v, i) => {
        const x = L + (W - 8 - L) * i / Math.max(1, points.length - 1);
        const y = B - (B - 8) * Math.min(1, Math.max(0, v / maxY));
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      }).join(' ');
      h += `<path d="${d}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
      const lastV = points[points.length - 1];
      const lx = W - 8, ly = B - (B - 8) * Math.min(1, Math.max(0, lastV / maxY));
      h += `<circle cx="${lx}" cy="${ly.toFixed(1)}" r="3" fill="${color}"/>`;
    }
    return h + '</svg>';
  }
  function head(title, note) {
    return `<div class="simhead"><div class="simtitle">${title}</div><div class="simnote">${note || ''}</div></div>`;
  }

  /* ============================================================
     场景 1：棋盘就是数组
     ============================================================ */
  function sceneBoardBasic(el, lesson, ctx) {
    const timers = [];
    let board = newBoard(), idx = 0;
    const moves = [[7, 7, 1], [7, 8, 2], [8, 8, 1], [6, 6, 2], [8, 7, 1]];
    function draw(last, line) {
      const side = `<div class="siminfo">
        <div class="simmsg">${line || '棋盘是 int board[15][15]，每一格存 0、1、2。'}</div>
        <div class="arrline">board[<b>${last ? last.r : '?'}</b>][<b>${last ? last.c : '?'}</b>] = <b>${last ? last.p : '?'}</b></div>
        <div class="legend"><span><i class="dot bk"></i>1 黑棋 X</span><span><i class="dot wh"></i>2 白棋 O</span><span><i class="dot em"></i>0 空位</span></div>
      </div>`;
      el.innerHTML = head('15 × 15 = 225 个格子', '一个二维数组就能把整张棋盘装进去') +
        `<div class="goboardwrap">${boardSVG(board, [], { last: last, showNumbers: true })}</div>` + side;
    }
    function place(k) {
      while (k < moves.length) {
        const [r, c, p] = moves[k];
        if (drop(board, r, c, p)) {
          ctx.highlight(0);
          draw({ r: r, c: c, p: p }, `第 ${k + 1} 手：把 ${p} 写进 board[${r}][${c}]，别的格子不动。`);
          return;
        }
        k++;
      }
      draw(null, '五颗棋子已经写进数组，棋盘就是这样一格一格“记”下来的。');
    }
    function reset() {
      stopTimers(timers); board = newBoard(); idx = 0;
      draw(null, null);
    }
    function run(fast) {
      stopTimers(timers); board = newBoard(); idx = 0;
      draw(null, '准备落子……');
      if (fast) { moves.forEach(m => drop(board, m[0], m[1], m[2])); draw({ r: 8, c: 7, p: 1 }, '快速结果：五颗棋子都在数组里。'); return; }
      const step = () => {
        if (idx >= moves.length) { draw({ r: 8, c: 7, p: 1 }, '五颗棋子已经写进数组，棋盘就是这样一格一格“记”下来的。'); return; }
        const m = moves[idx++];
        drop(board, m[0], m[1], m[2]);
        draw({ r: m[0], c: m[1], p: m[2] }, `第 ${idx} 手：board[${m[0]}][${m[1]}] = ${m[2]}`);
        sched(timers, step, 620);
      };
      sched(timers, step, 500);
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 2：落子 + 判赢（可以点棋盘）
     ============================================================ */
  function sceneDropWin(el, lesson, ctx) {
    const timers = [];
    let board, player, over, busy, winLine;
    function draw(msg) {
      const marks = [];
      if (winLine) winLine.forEach(([r, c]) => marks.push({ r: r, c: c, ring: true, color: '#e53935' }));
      const info = `<div class="siminfo">
        <div class="simmsg" id="dwMsg">${msg || '点棋盘落子，X 和 O 轮流下。'}</div>
        <div class="row" style="margin-top:8px">
          <button class="simbtn" id="dwDemo">自动摆一排五连</button>
          <button class="simbtn" id="dwReset">清空</button>
        </div>
        <div class="legend"><span><i class="dot bk"></i>X 黑棋</span><span><i class="dot wh"></i>O 白棋</span></div>
      </div>`;
      el.innerHTML = head('点一下，就在数组里写下一个数', '每次落子都调用 drop_stone()，再用 check_win() 看四个方向') +
        `<div class="goboardwrap">${boardSVG(board, marks, { last: null })}</div>` + info;
      bindBoard(el.querySelector('.goboard'), click);
      el.querySelector('#dwDemo').onclick = () => { reset(); autoDemo(); };
      el.querySelector('#dwReset').onclick = () => { reset(); };
    }
    function drawWithLast(last, msg) {
      const marks = [];
      if (winLine) winLine.forEach(([r, c]) => marks.push({ r: r, c: c, ring: true, color: '#e53935' }));
      el.querySelector('.goboardwrap').innerHTML = boardSVG(board, marks, { last: last });
      bindBoard(el.querySelector('.goboard'), click);
      el.querySelector('#dwMsg').textContent = msg;
    }
    function finishIfWin(r, c, p) {
      if (!checkWin(board, r, c, p)) return false;
      over = true; winLine = [];
      for (let d = 0; d < 4; d++) {
        const line = [];
        for (let s = -4; s <= 4; s++) {
          const nr = r + DR[d] * s, nc = c + DC[d] * s;
          if (inBoard(nr, nc) && board[nr][nc] === p) line.push([nr, nc]);
        }
        if (line.length >= 5) { winLine = line; break; }
      }
      return true;
    }
    function click(r, c) {
      if (busy || over) return;
      if (!drop(board, r, c, player)) return;
      ctx.highlight(0);
      if (finishIfWin(r, c, player)) {
        drawWithLast({ r: r, c: c, p: player }, `${player === 1 ? 'X' : 'O'} 连成五子，赢了！check_win() 返回 1。`);
        return;
      }
      if (boardFull(board)) { over = true; drawWithLast({ r: r, c: c, p: player }, '棋盘下满了，平局。'); return; }
      player = 3 - player;
      drawWithLast({ r: r, c: c, p: 3 - player }, `轮到 ${player === 1 ? 'X' : 'O'}。`);
    }
    function autoDemo() {
      busy = true; over = false; winLine = null; board = newBoard(); player = 1;
      const seq = [[7, 5, 1], [0, 0, 2], [7, 6, 1], [0, 1, 2], [7, 7, 1], [0, 2, 2], [7, 8, 1], [0, 3, 2], [7, 9, 1]];
      drawWithLast(null, '自动摆五连……');
      let k = 0;
      const step = () => {
        if (k >= seq.length) return;
        const [r, c, p] = seq[k++];
        drop(board, r, c, p);
        const won = finishIfWin(r, c, p);
        drawWithLast({ r: r, c: c, p: p }, won ? 'X 连成五子，赢了！check_win() 返回 1。' : `第 ${k} 手，轮到另一边。`);
        if (!won) sched(timers, step, 430); else busy = false;
      };
      step();
    }
    function reset() {
      stopTimers(timers); board = newBoard(); player = 1; over = false; busy = false; winLine = null;
      draw(null);
    }
    function run(fast) {
      stopTimers(timers); board = newBoard(); player = 1; over = false; busy = false; winLine = null;
      if (fast) {
        const seq = [[7, 5, 1], [0, 0, 2], [7, 6, 1], [0, 1, 2], [7, 7, 1], [0, 2, 2], [7, 8, 1], [0, 3, 2], [7, 9, 1]];
        seq.forEach(m => drop(board, m[0], m[1], m[2]));
        winLine = [[7, 5], [7, 6], [7, 7], [7, 8], [7, 9]];
        el.innerHTML = head('快速结果：五连成功', '横着数到 5 颗一样的棋，check_win() 就返回 1') +
          `<div class="goboardwrap">${boardSVG(board, winLine.map(([r, c]) => ({ r: r, c: c, ring: true, color: '#e53935' })), { last: { r: 7, c: 9, p: 1 } })}</div>
           <div class="siminfo"><div class="simmsg">X 在横方向连成五子，赢了！</div></div>`;
        return;
      }
      draw(null); busy = true; autoDemo();
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 3：规则算法（人机对战，也可以自动演示）
     ============================================================ */
  function sceneHeuristic(el, lesson, ctx) {
    const timers = [];
    let board, turn, over, busy, lastAI;
    function draw(msg) {
      const marks = lastAI ? [{ r: lastAI.r, c: lastAI.c, ring: true, color: '#1e88e5' }] : [];
      el.innerHTML = head('规则算法：给每个候选点打分', '自己的棋型分 × 3 + 对手的威胁分 × 2 + 靠中心加分') +
        `<div class="goboardwrap">${boardSVG(board, marks, { last: lastAI ? { r: lastAI.r, c: lastAI.c, p: 2 } : null })}</div>
        <div class="siminfo">
          <div class="simmsg">${msg || '你拿 X，点棋盘落子；电脑拿 O。'}</div>
          <div class="row" style="margin-top:8px"><button class="simbtn" id="heReset">清空重来</button></div>
        </div>`;
      bindBoard(el.querySelector('.goboard'), human);
      el.querySelector('#heReset').onclick = () => reset();
    }
    function human(r, c) {
      if (over || busy || board[r][c] !== 0) return;
      drop(board, r, c, 1); ctx.highlight(0);
      if (checkWin(board, r, c, 1)) { over = true; draw('你赢了！电脑还得再练练。'); return; }
      if (boardFull(board)) { over = true; draw('棋盘满了，平局。'); return; }
      busy = true; draw(`你下在 (${r},${c})，轮到电脑……`);
      sched(timers, () => {
        busy = false;
        if (over) return;
        const m = heuristicMoveV1(board, 2);
        if (!drop(board, m.r, m.c, 2)) { over = true; return; }
        lastAI = m; ctx.highlight(0);
        if (checkWin(board, m.r, m.c, 2)) { over = true; draw(`电脑下在 (${m.r},${m.c})，得分 ${m.score}，连成五子！`); return; }
        if (boardFull(board)) { over = true; draw('棋盘满了，平局。'); return; }
        draw(`电脑选中 (${m.r},${m.c})，这一手打分 ${m.score}。轮到你了。`);
      }, 430);
    }
    function reset() {
      stopTimers(timers); board = newBoard(); turn = 1; over = false; busy = false; lastAI = null;
      draw(null);
    }
    function autoPlay(fast) {
      stopTimers(timers); board = newBoard(); over = false; busy = false; lastAI = null;
      let p = 1, n = 0;
      function step() {
        if (over || n >= 8) { draw(n >= 8 ? '自动演示了 8 手。点棋盘也可以自己下。' : '自动演示结束。'); return; }
        const m = heuristicMoveV1(board, p);
        if (!drop(board, m.r, m.c, p)) return;
        lastAI = { r: m.r, c: m.c };
        if (checkWin(board, m.r, m.c, p)) { over = true; draw(`${p === 1 ? 'X' : 'O'} 在 (${m.r},${m.c}) 连成五子！`); return; }
        p = 3 - p; n++;
        draw(`第 ${n} 手：${lastAI.r === undefined ? '' : `(${m.r},${m.c})，得分 ${m.score}`}。`);
      }
      if (fast) {
        while (!over && n < 8) {
          const m = heuristicMoveV1(board, p);
          if (!drop(board, m.r, m.c, p)) break;
          if (checkWin(board, m.r, m.c, p)) { over = true; break; }
          p = 3 - p; n++;
        }
        draw('快速结果：规则算法自动下了 8 手。');
      } else {
        const id = setInterval(() => {
          if (over || n >= 8) { clearInterval(id); return; }
          const m = heuristicMoveV1(board, p);
          if (!drop(board, m.r, m.c, p)) { clearInterval(id); return; }
          lastAI = { r: m.r, c: m.c };
          const marks = [{ r: m.r, c: m.c, ring: true, color: '#1e88e5' }];
          el.querySelector('.goboardwrap').innerHTML = boardSVG(board, marks, { last: { r: m.r, c: m.c, p: p } });
          bindBoard(el.querySelector('.goboard'), human);
          if (checkWin(board, m.r, m.c, p)) { over = true; clearInterval(id); draw(`${p === 1 ? 'X' : 'O'} 连成五子！`); return; }
          p = 3 - p; n++;
        }, 520);
        timers.push(id);
      }
    }
    function run(fast) {
      if (fast || true) { autoPlay(fast); }
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 4：规则算法自己下棋
     ============================================================ */
  function sceneSelfPlay(el, lesson, ctx) {
    const timers = [];
    function draw(b, last, msg, log, over) {
      el.innerHTML = head('电脑自己和自己下', '同一套规则，走一步、记一步，棋谱就出来了') +
        `<div class="goboardwrap">${boardSVG(b, [], { last: last })}</div>
        <div class="siminfo">
          <div class="simmsg">${msg}</div>
          <div class="log">${log || '等待开局……'}</div>
        </div>`;
    }
    function reset() {
      stopTimers(timers);
      draw(newBoard(), null, '点「运行演示」，让两个规则算法下一盘。', '', false);
    }
    function run(fast) {
      stopTimers(timers);
      const b = newBoard();
      let p = 1, moves = 0, log = '', over = false, last = null;
      function step() {
        if (over || moves >= 225) { draw(b, last, over ? '这一盘下完了。棋谱里的每一步，都可以做成训练数据。' : '棋盘满了，平局。', log, true); return; }
        const r = (moves === 0) ? 7 : (moves === 1 ? 7 : 0);
        const c = (moves === 0) ? 7 : (moves === 1 ? 8 : 0);
        let m;
        if (moves < 2) m = { r: r, c: c };
        else m = heuristicMove(b, p);
        if (!drop(b, m.r, m.c, p)) { over = true; draw(b, last, '落子冲突，演示结束。', log, true); return; }
        last = { r: m.r, c: m.c, p: p };
        moves++;
        log = `${moves}. ${p === 1 ? 'X' : 'O'} (${m.r},${m.c}) ` + log;
        if (log.length > 90) log = log.slice(0, 90) + '…';
        if (checkWin(b, m.r, m.c, p)) {
          over = true;
          draw(b, last, `${moves} 手，${p === 1 ? 'X' : 'O'} 连成五子！这一盘结束。`, log, true);
          return;
        }
        if (boardFull(b)) { over = true; draw(b, last, '棋盘满了，平局。', log, true); return; }
        p = 3 - p;
        if (fast) { step(); return; }
        draw(b, last, `第 ${moves} 手，轮到 ${p === 1 ? 'X' : 'O'}……`, log, false);
        sched(timers, step, 120);
      }
      if (fast) {
        // 直接循环跑完
        while (!over && moves < 225) {
          let m;
          if (moves < 2) m = { r: moves === 0 ? 7 : 7, c: moves === 0 ? 7 : 8 };
          else m = heuristicMove(b, p);
          if (!drop(b, m.r, m.c, p)) break;
          last = { r: m.r, c: m.c, p: p };
          moves++;
          if (checkWin(b, m.r, m.c, p)) { over = true; draw(b, last, `${moves} 手，${p === 1 ? 'X' : 'O'} 连成五子！这一盘结束。`, `${moves}. ${p === 1 ? 'X' : 'O'} (${m.r},${m.c})`, true); return; }
          p = 3 - p;
        }
        draw(b, last, '棋盘满了，平局。', `${moves} 手，平局。`, true);
      } else {
        draw(b, null, '开局：两个规则算法轮流落子……', '', false);
        sched(timers, step, 450);
      }
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 5：16 个特征（可以点空位）
     ============================================================ */
  function sceneFeatures(el, lesson, ctx) {
    let board, picked;
    function initBoard() {
      board = newBoard();
      drop(board, 7, 5, 1); drop(board, 7, 6, 1); drop(board, 7, 7, 1);
      drop(board, 6, 6, 2); drop(board, 8, 6, 2);
      picked = { r: 7, c: 8 };
    }
    function draw(msg) {
      const x = makeFeatures(board, picked.r, picked.c, 1);
      let rows = '';
      for (let d = 0; d < 4; d++) {
        rows += `<tr><td>${DIRNAME[d]}</td>
          <td>${(x[d * 4 + 0] * 5).toFixed(0)}</td><td>${(x[d * 4 + 1] * 2).toFixed(0)}</td>
          <td>${(x[d * 4 + 2] * 5).toFixed(0)}</td><td>${(x[d * 4 + 3] * 2).toFixed(0)}</td></tr>`;
      }
      const nums = x.map(v => v.toFixed(1)).join('  ');
      el.innerHTML = head('一个空位，变成 16 个数字', '假设轮到 X：四个方向 × (X连子, X活口, O连子, O活口)') +
        `<div class="goboardwrap">${boardSVG(board, [{ r: picked.r, c: picked.c, ring: true, color: '#ef6c00' }], {})}</div>
        <div class="siminfo">
          <div class="simmsg">${msg || '点一个空位，看看它的 16 个特征。现在看的是 (' + picked.r + ',' + picked.c + ')。'}</div>
          <table class="ftable"><thead><tr><th>方向</th><th>X 连子</th><th>X 活口</th><th>O 连子</th><th>O 活口</th></tr></thead><tbody>${rows}</tbody></table>
          <div class="featnums"><b>16 个数：</b>${esc(nums)}</div>
        </div>`;
      bindBoard(el.querySelector('.goboard'), (r, c) => {
        if (board[r][c] !== 0) { draw('这里有棋子了，换一个空位。'); return; }
        picked = { r: r, c: c }; ctx.highlight(0); draw();
      });
    }
    function reset() { initBoard(); draw(); }
    function run(fast) { initBoard(); picked = { r: 7, c: 8 }; draw('看，这一个空位已经有 16 个数字了。'); }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 6：给候选点打分、贴标签
     ============================================================ */
  function sceneLabels(el, lesson, ctx) {
    let board, picked, top, neg;
    function initBoard() {
      board = newBoard();
      drop(board, 7, 5, 1); drop(board, 7, 6, 1); drop(board, 7, 7, 1);
      drop(board, 6, 6, 2); drop(board, 8, 6, 2);
      top = topTierPoints(board, 1); // 最高层和这一层的所有好棋
      neg = bestBelowTier(board, 1, top.tier); // 下一层里原分数最高的点
      picked = { r: 7, c: 8 };
      if (!top.points.some(function (q) { return q[0] === 7 && q[1] === 8; }))
        picked = { r: top.points[0][0], c: top.points[0][1] };
    }
    function isTop(r, c) { return top.points.some(function (q) { return q[0] === r && q[1] === c; }); }
    function draw(msg) {
      const marks = [];
      top.points.forEach(function (q) {
        marks.push({ r: q[0], c: q[1], ring: true, color: '#e0a800', star: true, label: '1' });
      });
      if (neg) marks.push({ r: neg.r, c: neg.c, ring: true, color: '#1e88e5', label: '0' });
      marks.push({ r: picked.r, c: picked.c, ring: true, color: '#7b1fa2' });
      let list = top.points.slice(0, 4).map(function (q, i) {
        return `<div class="scoreline${q[0] === picked.r && q[1] === picked.c ? ' on' : ''}">
          <span>第 ${top.tier} 层：(${q[0]},${q[1]})</span><b>${scorePoint(board, q[0], q[1], 1)}</b></div>`;
      }).join('');
      if (neg) list += `<div class="scoreline"><span>下一层最难：(${neg.r},${neg.c})</span><b>${neg.score}</b></div>`;
      const label = isTop(picked.r, picked.c) ? 1 : 0;
      el.innerHTML = head('规则老师这一层的好棋贴 1，低一层的点贴 0', '同一层可能不止一个 1；低一层里原分数最高的点当 0') +
        `<div class="goboardwrap">${boardSVG(board, marks, {})}</div>
        <div class="siminfo">
          <div class="simmsg">${msg || `这一盘最高是第 ${top.tier} 层：金色星星都算好棋；蓝色是下一层最想下的点。点别的候选点看它的标签。`}</div>
          <div class="scorelist">${list}</div>
          <div class="datarow"><b>这一行：</b>${esc(makeFeatures(board, picked.r, picked.c, 1).map(v => v.toFixed(1)).join(' '))} → <b class="lab">${label}</b></div>
        </div>`;
      bindBoard(el.querySelector('.goboard'), (r, c) => {
        if (board[r][c] !== 0) { draw('这是已有的棋子，换一个空位。'); return; }
        const n = candidateList(board).length;
        if (n && !nearStone(board, r, c)) { draw('离棋子太远，不在候选点里；真实数据只收候选点。'); return; }
        picked = { r: r, c: c }; ctx.highlight(0); draw();
      });
    }
    function reset() { initBoard(); draw(); }
    function run(fast) { initBoard(); draw('同一层的好棋都贴 1，下一层最想下的点贴 0。'); }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 7：数据从哪儿来
     ============================================================ */
  function sceneDataset(el, lesson, ctx) {
    const timers = [];
    const total = fullRows().length;
    let pos = 0, neg = 0;
    fullRows().forEach(r => { if (r[16] === 1) pos++; else neg++; });
    function draw(n) {
      const p = Math.min(pos, Math.round(n * pos / total));
      const q = Math.min(neg, n - p);
      const samples = fullRows().slice(0, 3).map((r, i) =>
        `<div class="dline"><span>#${i + 1}</span><code>[${r.slice(0, 8).join(',')}, …]</code><b>${r[16]}</b></div>`).join('');
      el.innerHTML = head('规则算法当老师，自己制造教材', '它每走一步，都把“候选点 + 正确答案”记下来；一个盘面最多 2 条好 + 1 条差') +
        `<div class="pipe">
          <div class="pstep"><b>①</b><span>两个规则算法<br>下一整盘</span></div><i>→</i>
          <div class="pstep"><b>②</b><span>每一手<br>找候选点</span></div><i>→</i>
          <div class="pstep"><b>③</b><span>算 16 个特征<br>这一层好棋贴 1（最多 2 个）</span></div><i>→</i>
          <div class="pstep"><b>④</b><span>写进<br>数据文件</span></div>
        </div>
        <div class="bigcounters">
          <div><span>样本总数</span><b>${n}</b></div>
          <div class="pos"><span>标签 1（好棋）</span><b>${p}</b></div>
          <div class="neg"><span>标签 0（低一层）</span><b>${q}</b></div>
        </div>
        <div class="balance"><i style="width:${n ? p / Math.max(1, p + q) * 100 : 0}%"></i></div>
        <div class="simmsg">标签 1 有 ${p} 张，标签 0 有 ${q} 张；大致平衡，网络才不会靠“全猜 1”或“全猜 0”混过去。</div>
        <div class="datalist">${samples}</div>
        <div class="log">C/C++ 程序真实输出：done: ${n} rows, positives=${p}, negatives=${q}</div>`;
    }
    function reset() { stopTimers(timers); draw(0); }
    function run(fast) {
      stopTimers(timers);
      if (fast) { draw(total); return; }
      let n = 0;
      const id = setInterval(() => {
        n += Math.max(1, Math.ceil(total / 40));
        if (n >= total) { n = total; clearInterval(id); }
        draw(n);
      }, 35);
      timers.push(id);
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 8：训练集 / 测试集
     ============================================================ */
  function sceneSplit(el, lesson, ctx) {
    const timers = [];
    const all = fullRows().length;
    const nTrain = Math.floor(all * 0.8), nTest = all - nTrain;
    let shown = 0;
    function draw(n) {
      let cards = '';
      for (let i = 0; i < 10; i++) {
        const cls = i < 8 ? 'train' : 'test';
        const vis = i < n ? ' show' : '';
        cards += `<div class="splitcard ${cls}${vis}"><b>${i < 8 ? '训练' : '测试'}</b><span>${i < 8 ? '80%' : '20%'}</span></div>`;
      }
      el.innerHTML = head('留一套没见过的题，最后考试用', '训练集用来改权重；测试集只在验收时看一眼') +
        `<div class="splitbar">${cards}</div>
        <div class="splitinfo">
          <div class="side train"><span>训练集</span><b>${nTrain}</b><small>用来算误差、改权重</small></div>
          <div class="side test"><span>🔒 测试集</span><b>${nTest}</b><small>训练时不偷看，验收才打开</small></div>
        </div>
        <div class="simmsg">如果拿训练题考试，就像提前背了答案 —— 分数会虚高，看不出真本事。</div>`;
    }
    function reset() { stopTimers(timers); shown = 0; draw(0); }
    function run(fast) {
      stopTimers(timers);
      if (fast) { draw(10); return; }
      shown = 0;
      const id = setInterval(() => { shown++; draw(shown); if (shown >= 10) clearInterval(id); }, 180);
      timers.push(id);
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 9：一个神经元
     ============================================================ */
  function sceneNeuron(el, lesson, ctx) {
    const timers = [];
    const xs = [0.8, 1.0, 0.2, 0.5];
    const ws = (window.GOMOKU_WEIGHTS ? window.GOMOKU_WEIGHTS.w1[0].slice(0, 4) : [0.2, -0.1, 0.3, 0.1]);
    const b = window.GOMOKU_WEIGHTS ? window.GOMOKU_WEIGHTS.b1[0] : 0;
    const terms = xs.map((x, i) => x * ws[i]);
    const sum = terms.reduce((a, b2) => a + b2, 0) + b;
    const out = sigmoid(sum);
    let step = 0;
    function draw(s) {
      let lines = '';
      for (let i = 0; i < 4; i++) {
        const show = s >= 1;
        lines += `<div class="calcrow${show ? ' show' : ''}">
          <span>输入 x${i + 1} = <b>${xs[i].toFixed(1)}</b></span>
          <span>× 权重 w${i + 1} = <b>${ws[i].toFixed(2)}</b></span>
          <span>= <b>${show ? terms[i].toFixed(3) : '?'}</b></span>
        </div>`;
      }
      el.innerHTML = head('一个神经元：乘一乘，加一加，按一下开关', '以棋盘上 (7,8) 这一步为例，先看 16 个特征里的前 4 个；权重来自训练好的第 1 号隐藏神经元') +
        `<div class="calcbox">
          ${lines}
          <div class="calcrow sum${s >= 2 ? ' show' : ''}"><span>全部加起来</span><span>Σ x·w</span><span>= <b>${s >= 2 ? (sum - b).toFixed(3) : '?'}</b></span></div>
          <div class="calcrow bias${s >= 2 ? ' show' : ''}"><span>再加上偏置 b = <b>${b.toFixed(3)}</b></span><span>z = Σ x·w + b</span><span>= <b>${s >= 2 ? sum.toFixed(3) : '?'}</b></span></div>
          <div class="calcrow act${s >= 3 ? ' show' : ''}"><span>按 sigmoid 开关</span><span>1 / (1 + e<sup>-z</sup>)</span><span>= <b>${s >= 3 ? out.toFixed(3) : '?'}</b></span></div>
        </div>
        <div class="simmsg">${s === 0 ? '点「运行演示」，一步一步算给你看。' : s === 1 ? '第一步：每个输入乘上自己的权重。' : s === 2 ? '第二步：全部加起来，再加偏置。' : '第三步：经过 sigmoid，变成 0~1 之间的输出。'}</div>`;
    }
    function reset() { stopTimers(timers); step = 0; draw(0); }
    function setStep(n) { step = n; draw(step); }
    function run(fast) {
      stopTimers(timers);
      if (fast) { setStep(3); return; }
      step = 0; draw(0);
      [1, 2, 3].forEach((n, i) => sched(timers, () => setStep(n), 520 * (i + 1)));
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 10：sigmoid 激活函数
     ============================================================ */
  function sceneActivation(el, lesson, ctx) {
    const timers = [];
    let z = 0, raf = 0;
    function draw() {
      let pts = '';
      for (let i = 0; i <= 100; i++) {
        const zz = -6 + 12 * i / 100;
        const x = 30 + (zz + 6) / 12 * 320;
        const y = 195 - sigmoid(zz) * 170;
        pts += `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)} `;
      }
      const o = sigmoid(z);
      const dx = 30 + (z + 6) / 12 * 320, dy = 195 - o * 170;
      const table = [['-4', sigmoid(-4)], ['-2', sigmoid(-2)], ['0', sigmoid(0)], ['2', sigmoid(2)], ['4', sigmoid(4)]]
        .map(([k, v]) => `<span>z=${k}<b>${v.toFixed(3)}</b></span>`).join('');
      el.innerHTML = head('sigmoid：把任意数字压到 0~1 之间', '输出 0.87 就是很看好这一步，0.05 就是几乎不看好；训练就是让标签 1 的候选点高分') +
        `<svg class="simsvg" viewBox="0 0 380 220">
          <line x1="30" y1="195" x2="355" y2="195" stroke="#a9b8a4" stroke-width="1.5"/>
          <line x1="190" y1="15" x2="190" y2="202" stroke="#d7e2d5" stroke-width="1" stroke-dasharray="4 4"/>
          <text x="342" y="212" font-size="10" fill="#78907c">z</text>
          <text x="196" y="22" font-size="10" fill="#78907c">1</text>
          <text x="196" y="190" font-size="10" fill="#78907c">0</text>
          <line x1="30" y1="25" x2="355" y2="25" stroke="#dfe8dc" stroke-width="1" stroke-dasharray="3 4"/>
          <path d="${pts}" fill="none" stroke="#5fb84a" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="${dx}" y1="${dy}" x2="${dx}" y2="195" stroke="#e0a800" stroke-width="1.5" stroke-dasharray="3 3"/>
          <line x1="30" y1="${dy}" x2="${dx}" y2="${dy}" stroke="#e0a800" stroke-width="1.5" stroke-dasharray="3 3"/>
          <circle cx="${dx}" cy="${dy}" r="6" fill="#e0a800" stroke="#fff" stroke-width="2"/>
        </svg>
        <div class="sliderrow"><span>z = <b id="zval">${z.toFixed(1)}</b></span>
          <input id="zslider" type="range" min="-6" max="6" step="0.1" value="${z}">
          <span>输出 = <b id="oval">${o.toFixed(3)}</b></span></div>
        <div class="sigtable">${table}</div>
        <div class="simmsg">z 很大 → 输出接近 1；z 很小 → 输出接近 0；但永远不会越界。</div>`;
      el.querySelector('#zslider').oninput = ev => { z = parseFloat(ev.target.value); draw(); };
    }
    function reset() { stopTimers(timers); cancelAnimationFrame(raf); z = 0; draw(); }
    function run(fast) {
      stopTimers(timers); cancelAnimationFrame(raf);
      if (fast) { z = 2; draw(); return; }
      let t = 0;
      const id = setInterval(() => {
        t += 0.08; z = Math.sin(t) * 4.5; draw();
        if (t > 3.2) { clearInterval(id); z = 1.2; draw(); }
      }, 45);
      timers.push(id);
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 11：损失函数
     ============================================================ */
  function sceneLoss(el, lesson, ctx) {
    const timers = [];
    let out = 0.5;
    function draw() {
      const W = 380, H = 225, L = 38, R = 350, T = 16, B = 188;
      const mapY = l => B - Math.min(5, l) / 5 * (B - T);
      let p1 = '', p0 = '';
      for (let i = 1; i <= 100; i++) {
        const o = 0.01 + 0.98 * i / 100;
        const l1 = -Math.log(o), l0 = -Math.log(1 - o);
        const x = L + (R - L) * o;
        p1 += `${i === 1 ? 'M' : 'L'} ${x.toFixed(1)} ${mapY(l1).toFixed(1)} `;
        p0 += `${i === 1 ? 'M' : 'L'} ${x.toFixed(1)} ${mapY(l0).toFixed(1)} `;
      }
      const l1 = -Math.log(Math.max(out, 1e-6)), l0 = -Math.log(Math.max(1 - out, 1e-6));
      const x = L + (R - L) * out, y1 = mapY(l1), y0 = mapY(l0);
      el.innerHTML = head('猜错了要罚多少：交叉熵损失', '标签 1 表示规则算法选了这一步；标签 0 表示没选它。输出越反着来，罚得越狠') +
        `<svg class="simsvg" viewBox="0 0 ${W} ${H}">
          <line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="#a9b8a4" stroke-width="1.5"/>
          <line x1="${L}" y1="${B}" x2="${L}" y2="${T}" stroke="#a9b8a4" stroke-width="1.5"/>
          <text x="${R - 30}" y="${B + 18}" font-size="11" fill="#78907c">输出</text>
          <text x="8" y="${T + 10}" font-size="11" fill="#78907c">罚</text>
          <line x1="${L}" y1="${mapY(1)}" x2="${R}" y2="${mapY(1)}" stroke="#dfe8dc" stroke-width="1" stroke-dasharray="3 4"/>
          <text x="8" y="${mapY(1) + 4}" font-size="9" fill="#78907c">1</text>
          <path d="${p0}" fill="none" stroke="#1e88e5" stroke-width="3" stroke-linecap="round"/>
          <path d="${p1}" fill="none" stroke="#e8615a" stroke-width="3" stroke-linecap="round"/>
          <text x="${R - 150}" y="${T + 16}" font-size="11" font-weight="800" fill="#e8615a">标签=1：-ln(输出)</text>
          <text x="${R - 150}" y="${T + 32}" font-size="11" font-weight="800" fill="#1e88e5">标签=0：-ln(1-输出)</text>
          <line x1="${x}" y1="${B}" x2="${x}" y2="${T}" stroke="#e0a800" stroke-width="1.2" stroke-dasharray="3 3"/>
          <circle cx="${x}" cy="${y1}" r="5" fill="#e8615a" stroke="#fff" stroke-width="2"/>
          <circle cx="${x}" cy="${y0}" r="5" fill="#1e88e5" stroke="#fff" stroke-width="2"/>
        </svg>
        <div class="sliderrow"><span>网络输出 = <b>${out.toFixed(2)}</b></span>
          <input id="oslider" type="range" min="0.01" max="0.99" step="0.01" value="${out}"></div>
        <div class="losses"><span class="red">标签=1 时罚 <b>${l1.toFixed(2)}</b></span><span class="blue">标签=0 时罚 <b>${l0.toFixed(2)}</b></span></div>
        <div class="simmsg">训练的目标，就是让规则算法选中的候选点损失越来越小。</div>`;
      el.querySelector('#oslider').oninput = ev => { out = parseFloat(ev.target.value); draw(); };
    }
    function reset() { stopTimers(timers); out = 0.5; draw(); }
    function run(fast) {
      stopTimers(timers);
      if (fast) { out = 0.9; draw(); return; }
      let t = 0;
      const id = setInterval(() => { t += 0.06; out = 0.5 + 0.45 * Math.sin(t); draw(); if (t > 3.2) { clearInterval(id); out = 0.85; draw(); } }, 45);
      timers.push(id);
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 12：误差怎么改权重
     ============================================================ */
  function sceneGradient(el, lesson, ctx) {
    const timers = [];
    let step = 0;
    const x = 0.8, h = 0.6, w1 = 0.3, w2 = 0.4, b1 = 0.2, b2 = 0.1, label = 0, lr = 0.5;
    const z = w2 * h + b2, out = sigmoid(z);
    const d2 = out - label;
    const w2n = w2 - lr * d2 * h;
    const b2n = b2 - lr * d2;
    const d1 = d2 * w2 * h * (1 - h);
    const w1n = w1 - lr * d1 * x;
    const b1n = b1 - lr * d1;
    function draw(s) {
      const rows = [
        { at: 1, text: `前向：h=${h.toFixed(1)}，输出=${out.toFixed(3)}，正确答案=${label}` },
        { at: 2, text: `输出层误差：d2 = 输出 - 答案 = ${out.toFixed(3)} - ${label} = ${d2.toFixed(3)}` },
        { at: 3, text: `输出层更新：w2 = ${w2.toFixed(2)} - ${lr} × ${d2.toFixed(3)} × ${h.toFixed(1)} = ${w2n.toFixed(3)}` },
        { at: 4, text: `把责任分给隐藏层：d1 = d2 × w2 × h × (1-h) = ${d1.toFixed(4)}` },
        { at: 5, text: `隐藏层更新：w1 = ${w1.toFixed(2)} - ${lr} × ${d1.toFixed(4)} × ${x.toFixed(1)} = ${w1n.toFixed(3)}` }
      ];
      const html = rows.map(r => `<div class="calcrow${s >= r.at ? ' show' : ''}"><span>${r.text}</span></div>`).join('');
      el.innerHTML = head('训练一次：前向算答案，反向分责任', '把正确答案 0 想成 (7,9) 这种没被选中的候选点；网络却给了 0.584，所以要往下压') +
        `<div class="calcbox flow">
          <div class="flowline"><span>输入</span><i>→</i><span>隐藏层 h</span><i>→</i><span>输出 ${out.toFixed(2)}</span><i>←</i><span>误差 ${d2.toFixed(2)}</span></div>
          ${html}
          <div class="calcrow${s >= 3 ? ' show' : ''}"><span>偏置更新：b2 = ${b2.toFixed(2)} → ${b2n.toFixed(3)}；b1 = ${b1.toFixed(2)} → ${b1n.toFixed(3)}</span></div>
        </div>
        <div class="simmsg">${s === 0 ? '点「运行演示」，看一次训练里每个数怎么变。' : '这就是“反向传播”：从答案往回，一层一层改权重。'}</div>`;
    }
    function reset() { stopTimers(timers); step = 0; draw(0); }
    function run(fast) {
      stopTimers(timers);
      if (fast) { draw(5); return; }
      step = 0; draw(0);
      for (let n = 1; n <= 5; n++) sched(timers, () => { step = n; draw(n); }, 560 * n);
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 13：多层网络一层一层算
     ============================================================ */
  function networkSVG(inputs, hidden, out, stage, small) {
    const W = 400, H = 380;
    const inX = 58, hidX = 200, outX = 340;
    const inY = i => 30 + i * 22, hidY = i => 34 + i * 28;
    let h = `<svg class="simsvg netdiagram" viewBox="0 0 ${W} ${H}">`;
    for (let i = 0; i < 16; i++) for (let j = 0; j < 12; j++) {
      const a = stage >= 2 ? 0.22 : 0.07;
      h += `<line x1="${inX + 7}" y1="${inY(i)}" x2="${hidX - 7}" y2="${hidY(j)}" stroke="#6fa8dc" stroke-width=".8" opacity="${a}"/>`;
    }
    for (let j = 0; j < 12; j++) {
      h += `<line x1="${hidX + 7}" y1="${hidY(j)}" x2="${outX - 8}" y2="${190}" stroke="#8bc34a" stroke-width="1" opacity="${stage >= 3 ? .35 : .1}"/>`;
    }
    for (let i = 0; i < 16; i++) {
      h += `<circle cx="${inX}" cy="${inY(i)}" r="6" fill="${stage >= 1 ? '#4a9fdf' : '#cfe3f4'}" stroke="#fff" stroke-width="1.4"/>`;
    }
    for (let j = 0; j < 12; j++) {
      const v = hidden[j];
      const col = stage >= 2 ? (v > 0.6 ? '#f6a623' : v > 0.35 ? '#ffe08a' : '#e8f1e4') : '#e7efe3';
      h += `<circle cx="${hidX}" cy="${hidY(j)}" r="7" fill="${col}" stroke="#fff" stroke-width="1.6"/>`;
      if (stage >= 2) h += `<text x="${hidX + 12}" y="${hidY(j) + 3}" font-size="7.5" fill="#5d7361">${v.toFixed(2)}</text>`;
    }
    h += `<circle cx="${outX}" cy="190" r="11" fill="${stage >= 3 ? '#e8615a' : '#f0e1df'}" stroke="#fff" stroke-width="2"/>`;
    h += `<text x="${outX}" y="218" text-anchor="middle" font-size="10" font-weight="900" fill="#b3372f">输出 ${stage >= 3 ? out.toFixed(3) : '?'}</text>`;
    h += `<text x="${inX}" y="368" text-anchor="middle" font-size="11" font-weight="800" fill="#4a9fdf">输入 16 个</text>`;
    h += `<text x="${hidX}" y="368" text-anchor="middle" font-size="11" font-weight="800" fill="#d68a00">隐藏 12 个</text>`;
    h += `<text x="${outX}" y="368" text-anchor="middle" font-size="11" font-weight="800" fill="#c03a34">输出 1 个</text>`;
    return h + '</svg>';
  }
  function sceneLayers(el, lesson, ctx) {
    const timers = [];
    const row = fullRows()[0] || new Array(17).fill(0);
    const x = rowX(row);
    const f = netForward(netLoad(window.GOMOKU_WEIGHTS), x);
    let stage = 0;
    function draw(s) {
      el.innerHTML = head('16 个输入 → 12 个隐藏 → 1 个输出', '每一层都做同一件事：乘权重、求和、加偏置、过 sigmoid') +
        networkSVG(x, f.hidden, f.out, s) +
        `<div class="simmsg">${s === 0 ? '点「运行演示」，从左往右算一遍。' : s === 1 ? '输入层：16 个特征准备好。' : s === 2 ? '隐藏层：12 个神经元各自算出 0~1 的值。' : `输出层：得到 ${f.out.toFixed(3)}。越接近 1，越像一步好棋。`}</div>`;
    }
    function reset() { stopTimers(timers); stage = 0; draw(0); }
    function run(fast) {
      stopTimers(timers);
      if (fast) { draw(3); return; }
      stage = 0; draw(0);
      [1, 2, 3].forEach((s, i) => sched(timers, () => { stage = s; draw(s); }, 650 * (i + 1)));
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 14：为什么需要隐藏层 + 激活函数
     ============================================================ */
  function sceneHidden(el, lesson, ctx) {
    const timers = [];
    let show = 0;
    function panel(title, right, body, footer) {
      return `<div class="hpanel${right ? ' right' : ''}">
        <div class="hp-title">${title}</div>
        <svg class="hsvg" viewBox="0 0 210 200">${body}</svg>
        <div class="hp-foot">${footer}</div>
      </div>`;
    }
    function draw(s) {
      const left = panel('只有一层', false, `
        <rect x="45" y="20" width="120" height="120" rx="10" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
        <line x1="45" y1="140" x2="165" y2="20" stroke="#e8615a" stroke-width="2.5" stroke-dasharray="5 4"/>
        <circle cx="65" cy="120" r="9" fill="#e8615a"/><circle cx="145" cy="120" r="9" fill="#e8615a"/>
        <circle cx="65" cy="40" r="9" fill="#4a9fdf"/><circle cx="145" cy="40" r="9" fill="#4a9fdf"/>
        <text x="105" y="174" text-anchor="middle" font-size="11" font-weight="800" fill="#68806c">一条直线切不开</text>
      `, '四个点两红两蓝，一条直线怎么摆都不行。');
      const right = panel('加了隐藏层 + 激活', true, `
        <rect x="45" y="20" width="120" height="120" rx="10" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>
        <line x1="105" y1="14" x2="105" y2="148" stroke="#5fb84a" stroke-width="3"/>
        <circle cx="78" cy="50" r="9" fill="#e8615a"/><circle cx="132" cy="50" r="9" fill="#e8615a"/>
        <circle cx="78" cy="118" r="9" fill="#4a9fdf"/><circle cx="132" cy="118" r="9" fill="#4a9fdf"/>
        <text x="105" y="174" text-anchor="middle" font-size="11" font-weight="800" fill="#68806c">换个角度看，一刀两断</text>
      `, '隐藏层先把特征重新组合，激活函数把直线“掰弯”。');
      el.innerHTML = head('一层不够，就叠两层', '没有激活函数，叠再多层也还是一条直线') +
        `<div class="hpanels">${left}${right}</div>
        <div class="simmsg">${s ? '隐藏层 + sigmoid，让网络能表示“拐弯”的关系。' : '右边马上会出现隐藏层的效果。'}</div>
        <div class="hformula">sigmoid 之后：能弯　　|　　只有乘加：还是直线</div>`;
      el.querySelectorAll('.hpanel')[1].style.opacity = s ? 1 : .25;
    }
    function reset() { stopTimers(timers); show = 0; draw(0); }
    function run(fast) {
      stopTimers(timers);
      if (fast) { draw(1); return; }
      show = 0; draw(0);
      sched(timers, () => { draw(1); }, 600);
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 15：用 C 数组搭网络
     ============================================================ */
  function sceneBuild(el, lesson, ctx) {
    const timers = [];
    const w = window.GOMOKU_WEIGHTS;
    let scan = -1;
    function heatColor(v) {
      const t = Math.max(-1, Math.min(1, v / 0.5));
      if (t >= 0) return `rgba(232,97,90,${0.12 + t * 0.55})`;
      return `rgba(74,159,223,${0.12 + (-t) * 0.55})`;
    }
    function draw() {
      let cols = '<div class="hrow"><span></span>';
      for (let j = 0; j < 16; j++) cols += `<i>${j}</i>`;
      cols += '</div>';
      let rows = '';
      for (let i = 0; i < 12; i++) {
        rows += `<div class="hrow${scan === i ? ' scan' : ''}"><span>${i}</span>`;
        for (let j = 0; j < 16; j++) rows += `<b style="background:${heatColor(w.w1[i][j])}" title="w1[${i}][${j}] = ${w.w1[i][j].toFixed(4)}"></b>`;
        rows += '</div>';
      }
      const b1 = w.b1.map((v, i) => `<span class="wchip" style="background:${heatColor(v)}">${v.toFixed(2)}</span>`).join('');
      const w2 = w.w2.map((v, i) => `<span class="wchip" style="background:${heatColor(v)}">${v.toFixed(2)}</span>`).join('');
      el.innerHTML = head('权重就是一张 12 行 × 16 列的表格', 'w1[12][16] + b1[12] + w2[12] + b2 一共 217 个数') +
        `<div class="heatside">
          <div class="heatmap"><div class="hlabel">w1：12 行 × 16 列</div>${cols}${rows}</div>
        </div>
        <div class="wvec"><b>b1（12 个）</b>${b1}</div>
        <div class="wvec"><b>w2（12 个）</b>${w2}</div>
        <div class="simmsg">红色 = 正权重，蓝色 = 负权重。网络训练时，改的就是这些格子里的数字。</div>`;
    }
    function reset() { stopTimers(timers); scan = -1; draw(); }
    function run(fast) {
      stopTimers(timers);
      if (fast) { scan = 0; draw(); return; }
      let i = 0; scan = 0; draw();
      const id = setInterval(() => {
        i++; scan = i;
        if (scan >= 12) { clearInterval(id); scan = -1; draw(); return; }
        draw();
      }, 170);
      timers.push(id);
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 16：反向传播
     ============================================================ */
  function sceneBackprop(el, lesson, ctx) {
    const timers = [];
    let step = 0;
    const out = 0.82, label = 0, h = 0.6, w2 = 0.4, d1 = (out - label) * w2 * h * (1 - h);
    function diagram(s) {
      const W = 380, H = 210, inX = 48, hidX = 180, outX = 318;
      let g = `<svg class="simsvg" viewBox="0 0 ${W} ${H}">`;
      const ys = [64, 98, 132, 166];
      for (let i = 0; i < 4; i++) {
        g += `<line x1="${inX + 8}" y1="${ys[i]}" x2="${hidX - 8}" y2="${100 + (i - 1.5) * 23}" stroke="#6fa8dc" stroke-width="1.5" opacity=".6"/>`;
        g += `<line x1="${hidX + 8}" y1="${100 + (i - 1.5) * 23}" x2="${outX - 10}" y2="115" stroke="#6fa8dc" stroke-width="1.5" opacity=".6"/>`;
      }
      if (s >= 2) {
        for (let i = 0; i < 4; i++) {
          g += `<line x1="${outX - 12}" y1="120" x2="${hidX + 9}" y2="${116 + (i - 1.5) * 23}" stroke="#e8615a" stroke-width="1.5" opacity=".7" stroke-dasharray="4 3"/>`;
          g += `<line x1="${hidX - 9}" y1="${120}" x2="${inX + 9}" y2="${ys[i]}" stroke="#e8615a" stroke-width="1.2" opacity=".55" stroke-dasharray="3 3"/>`;
        }
      }
      ys.forEach((y, i) => { g += `<circle cx="${inX}" cy="${y}" r="7" fill="#4a9fdf" stroke="#fff" stroke-width="1.5"/>`; });
      for (let i = 0; i < 4; i++) {
        const y = 100 + (i - 1.5) * 23;
        g += `<circle cx="${hidX}" cy="${y}" r="8" fill="${s >= 2 ? '#f6a623' : '#ffe7b0'}" stroke="#fff" stroke-width="1.6"/>`;
      }
      g += `<circle cx="${outX}" cy="115" r="12" fill="${s >= 1 ? '#e8615a' : '#f0e1df'}" stroke="#fff" stroke-width="2"/>`;
      g += `<text x="${outX}" y="145" text-anchor="middle" font-size="10" font-weight="900" fill="#b3372f">${s >= 1 ? '0.82' : '?'}</text>`;
      g += `<text x="${inX}" y="196" text-anchor="middle" font-size="11" font-weight="800" fill="#4a9fdc">输入</text>`;
      g += `<text x="${hidX}" y="196" text-anchor="middle" font-size="11" font-weight="800" fill="#d68a00">隐藏层</text>`;
      g += `<text x="${outX}" y="196" text-anchor="middle" font-size="11" font-weight="800" fill="#c03a34">输出</text>`;
      g += `<text x="190" y="18" text-anchor="middle" font-size="12" font-weight="900" fill="${s === 0 ? '#4a9fdc' : '#c03a34'}">${s === 0 ? '前向：算答案 →' : '← 反向：分责任'}</text>`;
      return g + '</svg>';
    }
    function draw(s) {
      const cap = s === 0 ? '前向：输入经过隐藏层，得到输出 0.82。' :
        s === 1 ? '输出 0.82，正确答案是 0：误差 = 0.82 - 0 = 0.82。' :
          s === 2 ? '输出层的权重先改，再把责任 d1 分给隐藏层（这里 d1 ≈ 0.079）。' :
            '隐藏层的权重也改一点：越靠前，分到的责任越小。';
      el.innerHTML = head('反向传播：从答案往回分责任', '把正确答案 0 想成 (7,9) 这种没被选中的候选点；网络却给了 0.82，所以要往回分责任') +
        diagram(s) + `<div class="simmsg">${cap}</div>
        <div class="chain">误差 → 输出层权重 → 隐藏层责任 → 隐藏层权重 → 输入层权重</div>`;
    }
    function reset() { stopTimers(timers); step = 0; draw(0); }
    function run(fast) {
      stopTimers(timers);
      if (fast) { draw(3); return; }
      step = 0; draw(0);
      for (let n = 1; n <= 3; n++) sched(timers, () => { step = n; draw(n); }, 620 * n);
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 17：真正训练一次
     ============================================================ */
  function sceneTrain(el, lesson, ctx) {
    const timers = [];
    let token = 0, net, split, epoch, lossHist, accHist, trainAccHist, untrained, lastTest, lastTrain, running;
    let t0 = 0, elapsed = 0;
    const EPOCHS = 80, LR = 0.3;

    function init() {
      split = seededSplit();
      net = netInit(12345);
      untrained = accuracy(net, split.test);
      epoch = 0; lossHist = []; accHist = []; trainAccHist = []; lastTest = untrained; lastTrain = null; running = false;
      t0 = 0; elapsed = 0;
    }
    function draw() {
      const lossNow = lossHist.length ? lossHist[lossHist.length - 1] : null;
      const tAcc = accHist.length ? accHist[accHist.length - 1] : untrained;
      const trAcc = trainAccHist.length ? trainAccHist[trainAccHist.length - 1] : null;
      const status = !lossHist.length ? '随机权重，等于是瞎猜' : `训练到第 ${epoch} 轮`;
      el.innerHTML = head('一轮一轮练：损失往下掉，准确率往上走', `训练集 ${split.train.length} 个候选点，测试集 ${split.test.length} 个候选点，学习率 ${LR}`) +
        `<div class="traincards">
          <div class="tcard"><span>损失（越小越好）</span><b>${lossNow === null ? '—' : lossNow.toFixed(3)}</b>${chart(lossHist, '#e8615a', 0.8)}</div>
          <div class="tcard"><span>测试准确率（越高越好）</span><b>${pct(tAcc)}</b>${chart(accHist, '#5fb84a', 1)}</div>
        </div>
        <div class="progressbar"><i style="width:${epoch / EPOCHS * 100}%"></i></div>
        <div class="simmsg"><b>${status}</b>　训练集准确率 ${trAcc === null ? '—' : pct(trAcc)}　测试准确率 ${pct(tAcc)}${lossHist.length && epoch >= EPOCHS ? `　（训练前测试 ${pct(untrained)}）${elapsed ? `　训练用时 ${elapsed.toFixed(2)} 秒` : ''}` : ''}</div>
        <div class="log">${lossHist.length ? `losses[${lossHist.length - 1} / ${EPOCHS}] = ${lossHist[lossHist.length - 1].toFixed(4)}` : '点「运行演示」开始训练'}</div>`;
    }
    function trainEpoch() {
      const rng = split.rng;
      for (let i = split.train.length - 1; i > 0; i--) {
        const j = cRand(rng) % (i + 1);
        const t = split.train[i]; split.train[i] = split.train[j]; split.train[j] = t;
      }
      let loss = 0;
      for (const row of split.train) loss += netTrainOne(net, rowX(row), row[16], LR);
      epoch++;
      lossHist.push(loss / split.train.length);
      lastTrain = accuracy(net, split.train);
      trainAccHist.push(lastTrain);
      lastTest = accuracy(net, split.test);
      accHist.push(lastTest);
    }
    function finish() {
      running = false;
      elapsed = (performance.now() - t0) / 1000;
      draw();
    }
    function reset() {
      stopTimers(timers); token++;
      init(); draw();
    }
    function run(fast) {
      stopTimers(timers); token++;
      const my = token;
      init(); running = true; t0 = performance.now(); draw();
      if (fast) {
        while (epoch < EPOCHS) trainEpoch();
        finish(); return;
      }
      const tick = () => {
        if (my !== token) return;
        trainEpoch(); draw();
        if (epoch < EPOCHS) sched(timers, tick, 18);
        else finish();
      };
      sched(timers, tick, 220);
    }
    init(); draw();
    return { run: run, reset: reset };
  }

  /* ============================================================
     场景 18：测试：训练前 vs 训练后
     ============================================================ */
  function sceneTest(el, lesson, ctx) {
    const timers = [];
    const split = seededSplit();
    const net0 = netInit(12345);
    const net1 = netLoad(window.GOMOKU_WEIGHTS);
    const a0 = accuracy(net0, split.test);
    const a1 = accuracy(net1, split.test);
    let shown = 0;
    function draw(reveal) {
      const r0 = Math.min(a0, reveal / 2);
      const r1 = Math.min(a1, reveal / 2);
      const details = reveal >= 2 ? `<div class="testgrid">
        <div><span>训练前</span><b class="red">${pct(a0)}</b><small>看 10 个候选点，约分清 ${Math.round(a0 * 10)} 个</small></div>
        <div><span>训练后</span><b class="green">${pct(a1)}</b><small>看 10 个候选点，约分清 ${Math.round(a1 * 10)} 个</small></div>
      </div>` : '';
      const games = reveal >= 2 ? `<div class="matchbox">
        <div><b>对随机乱下的对手</b><span class="wins">20 胜　0 负</span></div>
        <div><b>对规则老师 v2</b><span class="loses">0 胜　20 负</span></div>
      </div>` : '';
      el.innerHTML = head('训练后，真的聪明了一点', '同一批候选点，训练前后各判断一次') +
        `<div class="bars">
          <div class="barrow"><span>训练前</span><div class="track"><i class="red" style="width:${r0 / 1 * 100}%"></i></div><b>${(r0 * 100).toFixed(1)}%</b></div>
          <div class="barrow"><span>训练后</span><div class="track"><i class="green" style="width:${r1 / 1 * 100}%"></i></div><b>${(r1 * 100).toFixed(1)}%</b></div>
        </div>
        ${details}${games}
        <div class="simmsg"><b>战术专项（200 题 / 类）</b>：自己马上赢 100% · 堵对手马上赢 100% · 做活四 100% · 堵活四 99% · 三种优先级冲突 100%。</div>
        <div class="simmsg">它学会了模仿规则老师的“一步好棋”和四层优先级，但还不会真正把整盘棋算到底。</div>
        <div class="log">C/C++ 程序真实结果：训练前 ${pct(a0)} → 训练后 ${pct(a1)}；对随机 20:0，对规则老师 v2 0:20</div>`;
    }
    function reset() { stopTimers(timers); shown = 0; draw(0); }
    function run(fast) {
      stopTimers(timers);
      if (fast) { shown = 2; draw(2); return; }
      shown = 0; draw(0);
      sched(timers, () => { shown = 1; draw(1); }, 400);
      sched(timers, () => { shown = 2; draw(2); }, 1200);
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     补课 1：C 数组的嵌套循环
     ============================================================ */
  function sceneCLoop(el, lesson, ctx) {
    const timers = [];
    let vals, done, activeR, activeC;
    function init() {
      vals = [[null, null, null, null], [null, null, null, null],
        [null, null, null, null], [null, null, null, null]];
      done = false; activeR = -1; activeC = -1;
    }
    function draw(msg) {
      let cells = '';
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
        const v = vals[r][c];
        const on = (r === activeR && c === activeC);
        cells += `<div class="cell${v !== null ? ' done' : ''}${on ? ' on' : ''}">
          <span class="idx">[${r}][${c}]</span><span class="val">${v === null ? '?' : v}</span></div>`;
      }
      el.innerHTML = head('两层循环，把 4×4 的表格填满', '外层 r 走行，内层 c 走列，每个格子写 r*4+c') +
        `<div class="cgrid">${cells}</div>
        <div class="siminfo">
          <div class="simmsg">${msg || '点「运行演示」，看 r、c 两个循环变量怎么走。'}</div>
          <div class="arrline">r = ${activeR < 0 ? '?' : activeR}　c = ${activeC < 0 ? '?' : activeC}　当前格：a[r][c]</div>
          <div class="log">row_sum(2) = 8 + 9 + 10 + 11 = ${done ? 38 : '?'}</div>
        </div>`;
    }
    function reset() {
      stopTimers(timers); init(); draw();
    }
    function run(fast) {
      stopTimers(timers); init();
      if (fast) {
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) vals[r][c] = r * 4 + c;
        done = true; activeR = -1; activeC = -1;
        draw('快速结果：16 个格子都写好了，row_sum(2) 返回 38。');
        return;
      }
      draw('准备开始：r=0，c=0……');
      let r = 0, c = 0;
      const id = setInterval(() => {
        vals[r][c] = r * 4 + c; activeR = r; activeC = c;
        draw(`第 ${r * 4 + c + 1} 格：a[${r}][${c}] = ${r}*4+${c} = ${r * 4 + c}`);
        c++;
        if (c === 4) { c = 0; r++; }
        if (r === 4) {
          clearInterval(id); done = true; activeR = -1; activeC = -1;
          draw(`填完了！row_sum(2) = 8+9+10+11 = 38。`);
        }
      }, 300);
      timers.push(id);
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     补课 2：地址、结构体、文件
     ============================================================ */
  function sceneCPointer(el, lesson, ctx) {
    const timers = [];
    let stage = 0;
    const msgs = [
      'r 和 c 住在内存里，每个变量都有自己的地址。&r 表示“r 的地址”。',
      '把 &r、&c 交给 pick 函数，函数通过地址把 7 和 8 写回主程序。',
      '结构体 Sample 把 16 个特征和 1 个标签装在一起，这样不容易丢。',
      '最后用 ofstream 把这条样本写进文件。'
    ];
    function draw(s) {
      let cells = '';
      for (let i = 0; i < 16; i++) {
        const hot = (i === 0 || i === 1) && s >= 2;
        cells += `<i class="${hot ? 'hot' : ''}">${i}</i>`;
      }
      const file = s >= 3 ? `<div class="log">one_sample.txt
1
0.8 1.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 1</div>` : '';
      el.innerHTML = head('变量住在哪？地址、结构体、文件', '把课程里最常见的三样 C 语法，放在一张图里看') +
        `<div class="ptrgrid">
          <div class="ptrbox${s >= 1 ? ' hot' : ''}"><span>int r</span><b>${s >= 1 ? 7 : '?'}</b><small>地址：&amp;r（示意 0x1001）</small></div>
          <div class="ptrbox${s >= 1 ? ' hot' : ''}"><span>int c</span><b>${s >= 1 ? 8 : '?'}</b><small>地址：&amp;c（示意 0x1002）</small></div>
          <div class="ptrbox${s >= 1 ? ' hot' : ''}"><span>写回结果</span><b>${s >= 1 ? '成功' : '等待'}</b><small>pick(&amp;r, &amp;c)</small></div>
        </div>
        <div class="ptrstep">${msgs[s]}</div>
        ${s >= 2 ? `<div class="calcbox"><div class="simmsg" style="margin:0 0 4px"><b>struct Sample</b>：16 个特征 + 1 个标签</div>
          <div class="structrow">${cells}<b class="tagx">label = 1</b></div>
          <div class="ptrnote">s.x[0] = 0.8　s.x[1] = 1.0　其它 = 0.0</div></div>` : ''}
        ${file}
        <div class="simmsg">${s === 0 ? '点「运行演示」，先看地址怎样把结果带回来。' : s === 1 ? '函数不是“把 r 传进去”，而是“把 r 的地址交进去”。' : s === 2 ? '点号 . 用来取结构体里的成员：s.x[0]、s.label。' : '写文件：ofstream 打开 → << 写入 → close 关闭；读文件用 ifstream。'}</div>`;
    }
    function reset() { stopTimers(timers); stage = 0; draw(0); }
    function run(fast) {
      stopTimers(timers);
      if (fast) { stage = 3; draw(3); return; }
      stage = 0; draw(0);
      [1, 2, 3].forEach((n, i) => sched(timers, () => { stage = n; draw(n); }, 650 * (i + 1)));
    }
    reset();
    return { run: run, reset: reset };
  }

  /* ============================================================
     补课 3：三连、活三、冲四慢镜头
     ============================================================ */
  function sceneScoreWalk(el, lesson, ctx) {
    let board, picked;
    function initBoard() {
      board = newBoard();
      drop(board, 7, 5, 1); drop(board, 7, 6, 1); drop(board, 7, 7, 1);
      drop(board, 6, 6, 2); drop(board, 8, 6, 2);
      picked = { r: 7, c: 8 };
    }
    function draw(msg) {
      const best = heuristicMoveV1(board, 1), p = picked.r, q = picked.c;
      const marks = [
        { r: best.r, c: best.c, star: true, ring: true, color: '#e0a800' },
        { r: p, c: q, ring: true, color: '#1e88e5' }
      ];
      let rows = '', ownTotal = 0;
      for (let d = 0; d < 4; d++) {
        const t = countShape(board, p, q, 1, d);
        const s = lineScore(board, p, q, 1, d);
        ownTotal += s;
        rows += `<tr><td>${DIRNAME[d]}</td><td>${t.stones}</td><td>${t.open}</td><td><b>${s}</b></td></tr>`;
      }
      const oppTotal = shapeScore(board, p, q, 2);
      const center = 14 - (Math.abs(p - 7) + Math.abs(q - 7));
      const total = ownTotal * 3 + oppTotal * 2 + center;
      el.innerHTML = head('慢镜头：三连、活三、冲四到底怎么算', '表格里的数，都是“假设 X 已经落在这里”以后再数') +
        `<div class="goboardwrap">${boardSVG(board, marks, {})}</div>
        <div class="siminfo">
          <div class="simmsg">${msg || '棋盘上现在 X 有三颗；但在 (7,8) 假设落子后会变成四颗，所以这里算的是四连，不是三连。'}</div>
          <table class="ftable"><thead><tr><th>方向</th><th>X 连子</th><th>X 活口</th><th>这一方向得分</th></tr></thead><tbody>${rows}</tbody></table>
          <div class="arrline">X 四方向合计 = ${ownTotal}　|　O 威胁合计 = ${oppTotal}</div>
          <div class="arrline">总分 = ${ownTotal}×3 + ${oppTotal}×2 + 中心 ${center} = <b>${total}</b></div>
          <div class="ptrnote">点棋盘任意空位，看看换成另一个候选点会怎样。</div>
        </div>`;
      bindBoard(el.querySelector('.goboard'), (r, c) => {
        if (board[r][c] !== 0) { draw('这里有棋子了，换一个空位。'); return; }
        picked = { r: r, c: c }; ctx.highlight(0);
        draw(`你选了 (${r},${c})：表格已经按“X 落在这里以后”重新数过了。`);
      });
    }
    function reset() { initBoard(); draw(); }
    function run(fast) { initBoard(); draw('看横方向：假设落子后 X 连成 4 颗、两头空，得到 15000 分。'); }
    reset();
    return { run: run, reset: reset };
  }

  function sceneNetScores(el, lesson, ctx) {
    const net = netLoad(window.GOMOKU_WEIGHTS);
    function draw() {
      const board = newBoard();
      drop(board, 7, 5, 1); drop(board, 7, 6, 1); drop(board, 7, 7, 1);
      drop(board, 6, 6, 2); drop(board, 8, 6, 2);
      const list = candidateList(board).map(function (p) {
        const r = p[0], c = p[1];
        return { r: r, c: c, score: netForward(net, makeFeatures(board, r, c, 1)).out };
      }).sort(function (a, b) { return b.score - a.score; });
      const best = list[0] || { r: 7, c: 7, score: 0.5 };
      const second = list[1];
      const tie = second && Math.abs(second.score - best.score) < 1e-9;
      const marks = [{ r: best.r, c: best.c, ring: true, color: '#e0a800', star: true }];
      const rows = list.slice(0, 8).map(function (m, i) {
        return `<div class="scoreline${i === 0 ? ' on' : ''}"><span>${i + 1}. (${m.r},${m.c})</span><b>${m.score.toFixed(3)}</b></div>`;
      }).join('');
      const msg = `候选点 ${list.length} 个，最高分 ${best.score.toFixed(3)}。` +
        (tie ? `注意：(${best.r},${best.c}) 和 (${second.r},${second.c}) 的分数一样，程序按遍历顺序选了前者。` : '分数最高的点就是网络选的棋。');
      el.innerHTML = head('神经网络棋手：每个候选点都打一个分', '同一个网络，对每个候选点分别算 16 个特征；分数最高的就是它选的棋') +
        `<div class="goboardwrap">${boardSVG(board, marks, {})}</div>
         <div class="siminfo">
           <div class="simmsg">${msg}</div>
           <div class="scorepanel">${rows}</div>
         </div>`;
    }
    function reset() { draw(); }
    function run(fast) { draw(); }
    draw();
    return { run: run, reset: reset };
  }

  function sceneVsNet(el, lesson, ctx) {
    const timers = [];
    const net = netLoad(window.GOMOKU_WEIGHTS);
    let board, over, busy, lastAI;
    function draw(msg) {
      const marks = lastAI ? [{ r: lastAI.r, c: lastAI.c, ring: true, color: '#1e88e5' }] : [];
      el.innerHTML = head('你拿 X，训练好的神经网络拿 O', '点棋盘落子；网络会算所有候选点，选分数最高的一个') +
        `<div class="goboardwrap">${boardSVG(board, marks, lastAI ? { last: { r: lastAI.r, c: lastAI.c, p: lastAI.p || 2 } } : {})}</div>
         <div class="siminfo">
           <div class="simmsg">${msg || '你拿 X，点棋盘落子；训练好的网络拿 O。'}</div>
           <div class="row" style="margin-top:8px"><button class="simbtn" id="vnReset">清空重来</button></div>
         </div>`;
      bindBoard(el.querySelector('.goboard'), human);
      el.querySelector('#vnReset').onclick = () => reset();
    }
    function human(r, c) {
      if (over || busy || board[r][c] !== 0) return;
      drop(board, r, c, 1); lastAI = { r: r, c: c, p: 1 }; ctx.highlight(0);
      if (checkWin(board, r, c, 1)) { over = true; draw('你赢了！训练后的网络还是没挡住你。'); return; }
      if (boardFull(board)) { over = true; draw('棋盘满了，平局。'); return; }
      busy = true; draw(`你下在 (${r},${c})，轮到神经网络……`);
      sched(timers, function () {
        busy = false;
        if (over) return;
        const m = netBest(board, 2, net);
        if (!drop(board, m.r, m.c, 2)) { over = true; return; }
        lastAI = { r: m.r, c: m.c, p: 2 }; ctx.highlight(0);
        if (checkWin(board, m.r, m.c, 2)) { over = true; draw(`网络下在 (${m.r},${m.c})，打分 ${m.score.toFixed(3)}，连成五子！`); return; }
        if (boardFull(board)) { over = true; draw('棋盘满了，平局。'); return; }
        draw(`网络选中 (${m.r},${m.c})，它给这一步打分 ${m.score.toFixed(3)}（比较了 ${m.candidates} 个候选点）。轮到你了。`);
      }, 430);
    }
    function reset() {
      stopTimers(timers); board = newBoard(); over = false; busy = false; lastAI = null;
      draw(null);
    }
    function autoPlay(fast) {
      stopTimers(timers); board = newBoard(); over = false; busy = false; lastAI = null;
      let p = 1, n = 0;
      function one() {
        if (over || n >= 8) { draw('自动演示结束。点棋盘也可以自己下。'); return; }
        const m = p === 1 ? heuristicMove(board, 1) : netBest(board, 2, net);
        if (!drop(board, m.r, m.c, p)) { over = true; return; }
        lastAI = { r: m.r, c: m.c, p: p };
        if (checkWin(board, m.r, m.c, p)) { over = true; draw(`${p === 1 ? 'X' : 'O'} 在 (${m.r},${m.c}) 连成五子！`); return; }
        p = 3 - p; n++;
        draw(`自动演示第 ${n} 手：${lastAI.p === 1 ? 'X（规则算法）' : 'O（神经网络）'} 下在 (${m.r},${m.c})${m.score !== undefined ? '，分数 ' + m.score.toFixed(3) : ''}。`);
      }
      if (fast) {
        while (!over && n < 8) one();
        draw('自动演示了 8 手：X 用规则算法，O 用神经网络。点棋盘可以自己下。');
      } else {
        const id = setInterval(() => {
          if (over || n >= 8) { clearInterval(id); return; }
          one();
        }, 520);
        timers.push(id);
      }
    }
    function run(fast) { autoPlay(fast); }
    reset();
    return { run: run, reset: reset };
  }

  /* 训练 80 轮，显示用时，训练完自动进入“全盘版”人机对弈 */
  function sceneTrainPlay(el, lesson, ctx) {
    const timers = [];
    const EPOCHS = 80, LR = 0.3;
    let split, net, epoch, lossNow, passed, t0, elapsed, phase, board, over, busy, lastAI;

    function initTrain() {
      split = seededSplit();
      net = netInit(12345);
      epoch = 0; lossNow = null; passed = 0; t0 = 0; elapsed = 0;
      phase = 'train'; board = null; over = false; busy = false; lastAI = null;
      draw();
    }
    function trainEpoch() {
      for (let i = split.train.length - 1; i > 0; i--) {
        const j = cRand(split.rng) % (i + 1);
        const t = split.train[i]; split.train[i] = split.train[j]; split.train[j] = t;
      }
      let loss = 0;
      for (const row of split.train) loss += netTrainOne(net, rowX(row), row[16], LR);
      epoch++; passed = accuracy(net, split.test); lossNow = loss / split.train.length;
      if (epoch >= EPOCHS) {
        elapsed = (performance.now() - t0) / 1000;
        phase = 'play';
        board = newBoard(); over = false; busy = false; lastAI = null;
      }
    }
    function drawTrain() {
      const sec = t0 ? (performance.now() - t0) / 1000 : 0;
      el.innerHTML = head('先训练 80 轮，训练完马上下一盘', `训练数据 ${split.train.length} 条，学习率 ${LR}；训练用完会显示时间，并自动出现棋局`) +
        `<div class="traincards">
          <div class="tcard"><span>已经训练</span><b>${epoch} / ${EPOCHS}</b></div>
          <div class="tcard"><span>训练用时</span><b>${sec.toFixed(2)} 秒</b></div>
        </div>
        <div class="progressbar"><i style="width:${epoch / EPOCHS * 100}%"></i></div>
        <div class="simmsg">第 ${epoch} 轮：损失 ${lossNow === null ? '—' : lossNow.toFixed(4)}，测试准确率 ${epoch ? pct(passed) : '—'}</div>
        <div class="log">${t0 ? '正在训练……' : '点「运行演示」开始训练。'}</div>`;
    }
    function drawPlay(msg) {
      const marks = lastAI ? [{ r: lastAI.r, c: lastAI.c, ring: true, color: '#1e88e5' }] : [];
      el.innerHTML = head('训练完成，现在和它下一盘（全盘版）', `训练用时 ${elapsed.toFixed(2)} 秒；这次每个空位都打分，不再只看棋子附近 2 格`) +
        `<div class="goboardwrap">${boardSVG(board, marks, lastAI ? { last: { r: lastAI.r, c: lastAI.c, p: lastAI.p || 2 } } : {})}</div>
         <div class="siminfo">
           <div class="simmsg">${msg || '你拿 X，点棋盘落子；网络拿 O，它会检查所有空位。'}</div>
           <div class="row" style="margin-top:8px"><button class="simbtn" id="tpReset">重新训练</button></div>
         </div>`;
      bindBoard(el.querySelector('.goboard'), human);
      el.querySelector('#tpReset').onclick = () => reset();
    }
    function draw() { if (phase === 'train') drawTrain(); else drawPlay(); }
    function human(r, c) {
      if (over || busy || board[r][c] !== 0) return;
      drop(board, r, c, 1); lastAI = { r: r, c: c, p: 1 }; ctx.highlight(0);
      if (checkWin(board, r, c, 1)) { over = true; drawPlay('你赢了！'); return; }
      if (boardFull(board)) { over = true; drawPlay('棋盘满了，平局。'); return; }
      busy = true; drawPlay(`你下在 (${r},${c})，网络正在检查全部空位……`);
      sched(timers, function () {
        busy = false;
        if (over) return;
        const m = netBestAll(board, 2, net);
        if (!drop(board, m.r, m.c, 2)) { over = true; return; }
        lastAI = { r: m.r, c: m.c, p: 2 }; ctx.highlight(0);
        if (checkWin(board, m.r, m.c, 2)) { over = true; drawPlay(`网络下在 (${m.r},${m.c})，打分 ${m.score.toFixed(3)}，连成五子！`); return; }
        if (boardFull(board)) { over = true; drawPlay('棋盘满了，平局。'); return; }
        drawPlay(`网络选中 (${m.r},${m.c})，打分 ${m.score.toFixed(3)}（这次检查了 ${m.candidates} 个空位）。`);
      }, 430);
    }
    function reset() { stopTimers(timers); initTrain(); }
    function run(fast) {
      stopTimers(timers);
      initTrain();
      t0 = performance.now();
      if (fast) {
        while (epoch < EPOCHS) trainEpoch();
        draw();
        return;
      }
      let id = 0;
      const tick = function () {
        if (phase !== 'train') { clearInterval(id); return; }
        trainEpoch();
        draw();
      };
      sched(timers, function () { id = setInterval(tick, 18); timers.push(id); }, 220);
    }
    initTrain();
    return { run: run, reset: reset };
  }

  function scenePolicyInfo(el, lesson, ctx) {
    function draw() {
      const board = newBoard();
      drop(board, 7, 5, 1); drop(board, 7, 6, 1); drop(board, 7, 7, 1);
      drop(board, 6, 6, 2); drop(board, 8, 6, 2);
      const pr = window.PolicyCNN.probabilities(board, 2);
      const list = [];
      for (let r = 0; r < 15; r++) for (let c = 0; c < 15; c++) {
        if (board[r][c] === 0) list.push({ r: r, c: c, p: pr[r * 15 + c] });
      }
      list.sort(function (a, b) { return b.p - a.p; });
      const top = list.slice(0, 6);
      const best = top[0];
      const rows = top.map(function (m, i) {
        return `<div class="scoreline${i === 0 ? ' on' : ''}"><span>${i + 1}. (${m.r},${m.c})</span><b>${(m.p * 100).toFixed(1)}%</b></div>`;
      }).join('');
      const marks = [{ r: best.r, c: best.c, ring: true, star: true, color: '#e0a800' }];
      el.innerHTML = head('全盘策略网络：整盘输入，225 个落点输出', '93,025 个参数；输入 2 个 15×15 棋盘通道 → 4 层卷积 → 225 个分数') +
        `<div class="goboardwrap">${boardSVG(board, marks, {})}</div>
         <div class="siminfo">
           <div class="simmsg">网络看到的不是 16 个局部特征，而是整盘棋：我方棋、对方棋两张 15×15 的表。输出 225 个落点分数，已落子的点排除。</div>
           <div class="simmsg">这里轮到 O；网络给 (7,8) 的概率约 ${(top[0].p * 100).toFixed(1)}%，给 (7,4) 约 ${(top[1] ? top[1].p * 100 : 0).toFixed(1)}%。它自己学会了提前防活四。</div>
           <div class="scorepanel">${rows}</div>
         </div>`;
    }
    function run(fast) { draw(); }
    function reset() { draw(); }
    draw();
    return { run: run, reset: reset };
  }

  function scenePolicyData(el, lesson, ctx) {
    function draw() {
      const board = newBoard();
      drop(board, 7, 5, 1); drop(board, 7, 6, 1); drop(board, 7, 7, 1);
      drop(board, 6, 6, 2); drop(board, 8, 6, 2);
      const acc = listOpenFourMoves(board, 1);
      const marks = acc.map(function (p) { return { r: p[0], c: p[1], ring: true, star: true, color: '#e0a800' }; });
      const list = acc.map(function (p) { return `(${p[0]},${p[1]})`; }).join('、');
      el.innerHTML = head('老师数据：整盘棋 + 可接受落点', '不是把 225 个点都写成 0/1；只记录老师认为可以下的点') +
        `<div class="goboardwrap">${boardSVG(board, marks, {})}</div>
         <div class="siminfo">
           <div class="simmsg">当前轮到 O；X 有活三。老师检查后认为，O 应该提前占住 ${list} 中的任意一个，阻止 X 形成活四。</div>
           <div class="simmsg">这一条训练数据就是：整盘棋盘 + 轮到 O + 答案 ${list}。训练时把 2 个点各设成 0.5，其它点设为 0。</div>
           <div class="log">训练集：100,000 个局面　增强后：361,148 条　训练：25 epoch　参数：93,025</div>
         </div>`;
    }
    function run(fast) { draw(); }
    function reset() { draw(); }
    draw();
    return { run: run, reset: reset };
  }

  function scenePolicyTrainPlay(el, lesson, ctx) {
    const timers = [];
    const H = window.POLICY_CNN_HISTORY;
    let phase = 'train', ep = 0, board = null, over = false, busy = false, lastAI = null;

    function drawTrain() {
      const total = H.epochs.length;
      const upto = ep ? H.epochs.slice(0, ep) : [];
      const loss = upto.map(function (e) { return e.loss; });
      const top1 = upto.map(function (e) { return e.top1 * 100; });
      const last = upto.length ? upto[upto.length - 1] : { loss: 0, top1: 0, top5: 0 };
      const pct2 = ep ? ep / total * 100 : 0;
      el.innerHTML = head('全盘策略网络：训练过程回放', '真实训练日志：100,000 个局面，4 倍对称增强，25 epoch，93,025 个参数') +
        `<div class="traincards">
           <div class="tcard"><span>训练损失（越小越好）</span><b>${last.loss.toFixed(3)}</b>${chart(loss, '#e8615a', 1.2)}</div>
           <div class="tcard"><span>验证 top-1 准确率</span><b>${(last.top1 * 100).toFixed(2)}%</b>${chart(top1, '#5fb84a', 100)}</div>
         </div>
         <div class="progressbar"><i style="width:${pct2}%"></i></div>
         <div class="simmsg"><b>第 ${ep} / ${total} 轮</b>　验证 top-5 ${(last.top5 * 100).toFixed(2)}%　实际训练用时 ${H.meta.train_seconds.toFixed(1)} 秒</div>
         <div class="log">${ep === 0 ? '点「运行演示」回放训练过程，训练完自动出现棋盘。' : '正在回放训练记录……'}</div>`;
    }

    function drawPlay(msg) {
      const marks = lastAI ? [{ r: lastAI.r, c: lastAI.c, ring: true, color: '#1e88e5' }] : [];
      el.innerHTML = head('训练完成，现在和全盘网络下一盘', `93,025 个参数 · 训练 421.1 秒 · 验证 top-1 ${(H.meta.val_top1 * 100).toFixed(2)}% · top-5 ${(H.meta.val_top5 * 100).toFixed(2)}%`) +
        `<div class="goboardwrap">${boardSVG(board, marks, lastAI ? { last: { r: lastAI.r, c: lastAI.c, p: lastAI.p || 2 } } : {})}</div>
         <div class="siminfo">
           <div class="simmsg">${msg || '你拿 X，点棋盘落子；全盘网络拿 O。它没有手写战术层，直接输出 225 个落点分数。'}</div>
           <div class="row" style="margin-top:8px">
             <button class="simbtn" id="ptReset">重新回放训练</button>
             <button class="simbtn" id="ptFull">全屏放大</button>
           </div>
         </div>`;
      bindBoard(el.querySelector('.goboard'), human);
      el.querySelector('#ptReset').onclick = () => reset();
      el.querySelector('#ptFull').onclick = () => {
        if (document.fullscreenElement || document.webkitFullscreenElement) {
          if (document.exitFullscreen) document.exitFullscreen();
          else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
          return;
        }
        if (el.requestFullscreen) { const p = el.requestFullscreen(); if (p && p.catch) p.catch(function () {}); }
        else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
        else if (el.msRequestFullscreen) el.msRequestFullscreen();
      };
    }

    function draw() { if (phase === 'train') drawTrain(); else drawPlay(); }

    function human(r, c) {
      if (over || busy || board[r][c] !== 0) return;
      drop(board, r, c, 1); lastAI = { r: r, c: c, p: 1 }; ctx.highlight(0);
      if (checkWin(board, r, c, 1)) { over = true; drawPlay('你赢了！全盘网络也有挡不住的时候。'); return; }
      if (boardFull(board)) { over = true; drawPlay('棋盘满了，平局。'); return; }
      busy = true; drawPlay(`你下在 (${r},${c})，全盘网络正在算 225 个落点……`);
      sched(timers, function () {
        busy = false;
        if (over) return;
        const m = window.PolicyCNN.best(board, 2);
        if (!drop(board, m.r, m.c, 2)) { over = true; return; }
        lastAI = { r: m.r, c: m.c, p: 2 }; ctx.highlight(0);
        if (checkWin(board, m.r, m.c, 2)) { over = true; drawPlay(`网络下在 (${m.r},${m.c})，概率 ${(m.prob * 100).toFixed(1)}%，连成五子！`); return; }
        if (boardFull(board)) { over = true; drawPlay('棋盘满了，平局。'); return; }
        drawPlay(`网络选中 (${m.r},${m.c})，它给这一步的概率是 ${(m.prob * 100).toFixed(1)}%。`);
      }, 430);
    }

    function reset() {
      stopTimers(timers); phase = 'train'; ep = 0; board = null; over = false; busy = false; lastAI = null;
      draw();
    }
    function run(fast) {
      stopTimers(timers); phase = 'train'; ep = 0; board = null; over = false; busy = false; lastAI = null;
      if (fast) { ep = H.epochs.length; phase = 'play'; board = newBoard(); draw(); return; }
      draw();
      const tick = function () {
        if (ep >= H.epochs.length) { phase = 'play'; board = newBoard(); draw(); return; }
        ep++; draw();
        sched(timers, tick, 90);
      };
      sched(timers, tick, 200);
    }
    reset();
    return { run: run, reset: reset };
  }

  function scenePolicyCompare(el, lesson, ctx) {
    function row(a, b, c, d) {
      return `<tr><td>${a}</td><td>${b}</td><td>${c}</td><td>${d}</td></tr>`;
    }
    el.innerHTML = head('新旧网络与 Jack high 的对比', '随机中心 4 手开局，双方各半；数字来自真实对局记录') +
      `<div class="siminfo">
         <div class="simmsg"><b>纯策略 200 局</b>：新 Rapfi 学生 vs 旧课程网络 <b>167 胜 31 负 2 平</b>；新 Rapfi 学生 vs 自对弈版 policy_iter2 <b>157 胜 42 负 1 平</b>。</div>
         <table class="table">
           <thead><tr><th>对局</th><th>新 Rapfi 学生</th><th>旧模型</th><th>结论</th></tr></thead>
           <tbody>
             ${row('纯策略 200 局', '167 胜 31 负 2 平', '旧课程网络', '新网络明显更强')}
             ${row('纯策略 200 局', '157 胜 42 负 1 平', 'policy_iter2', '新网络更强')}
             ${row('对 Jack high，10 局', '9 胜 1 负', '旧 policy_iter2：5 胜 5 负', '新网络明显更强')}
             ${row('对 Rapfi 2025，10 局', '1 胜 9 负', '旧 policy_iter2：0 胜 10 负', 'Rapfi 仍远强')}
           </tbody>
         </table>
         <div class="simmsg">新网络：93,025 参数，Rapfi 2025 当老师；旧课程网络：93,025 参数，老师是战术检查 + 规则算法。旧 policy_iter2 是又经过两轮 MCTS 自对弈的版本。</div>
         <div class="log">纯策略 200 局、MCTS 20 局、Jack 10 局、Rapfi 10 局；小样本只作参考，不是正式棋力等级分。</div>
       </div>`;
  }

  /* ============================================================
     统一对手与下棋面板
     ============================================================ */
  const OPPONENTS = {
    rule_v1: {
      name: '规则老师 v1（软打分）', short: '软打分 v1',
      desc: '会按棋型分堵和连；优先级是分数碰巧排的，紧急时可能选错。'
    },
    rule_v2: {
      name: '规则老师 v2（硬优先级）', short: '硬优先级 v2',
      desc: '先赢 → 堵四 → 做活四 → 堵三；同一层里再按原分数选。'
    },
    net_untrained: {
      name: '网络（训练前）', short: '训练前',
      desc: '权重还没训练，基本乱下；偶尔碰巧堵对。'
    },
    net_trained_candidate: {
      name: '网络（训练后·候选点版）', short: '训练后·候选点',
      desc: '学了一步棋感；只看棋子附近 2 格的候选点。'
    },
    net_trained_all: {
      name: '网络（训练后·全盘版）', short: '训练后·全盘',
      desc: '每个空位都打分；还是只看一步，不会搜索。'
    }
  };

  function makeOpponent(id) {
    const info = OPPONENTS[id] || OPPONENTS.rule_v2;
    if (id === 'rule_v1') {
      return { id: id, name: info.name, desc: info.desc, type: 'rule', move: function (b) {
        const m = heuristicMoveV1(b, 2); m.tier = 5; m.reason = '软打分'; return m;
      } };
    }
    if (id === 'rule_v2') {
      return { id: id, name: info.name, desc: info.desc, type: 'rule', move: function (b) {
        return heuristicMove(b, 2);
      } };
    }
    if (id === 'net_untrained') {
      const net = netInit(12345);
      return { id: id, name: info.name, desc: info.desc, type: 'net', mode: 'candidate', net: net,
        move: function (b) { return netBest(b, 2, net); } };
    }
    if (id === 'net_trained_candidate') {
      const net = netLoad(window.GOMOKU_WEIGHTS);
      return { id: id, name: info.name, desc: info.desc, type: 'net', mode: 'candidate', net: net,
        move: function (b) { return netBest(b, 2, net); } };
    }
    if (id === 'net_trained_all') {
      const net = netLoad(window.GOMOKU_WEIGHTS);
      return { id: id, name: info.name, desc: info.desc, type: 'net', mode: 'all', net: net,
        move: function (b) { return netBestAll(b, 2, net); } };
    }
    return makeOpponent('rule_v2');
  }

  /* 一个能内嵌、也能弹窗使用的棋局面板 */
  function playPanel(el, opts) {
    opts = opts || {};
    const timers = [];
    const options = (opts.opponents && opts.opponents.length) ? opts.opponents.slice() : [opts.default || 'rule_v2'];
    let currentId = opts.default || options[0];
    if (options.indexOf(currentId) < 0) currentId = options[0];
    let opp = makeOpponent(currentId);
    let board = newBoard(), over = false, busy = false, last = null, msg = '', showReason = true;

    function clear() {
      stopTimers(timers); board = newBoard(); over = false; busy = false; last = null; msg = '';
    }

    function draw(message) {
      if (message !== undefined) msg = message;
      const marks = last ? [{ r: last.r, c: last.c, ring: true, color: '#1e88e5' }] : [];
      const oppBtns = options.length > 1 ? `<div class="opprow">${options.map(function (id) {
        return `<button class="oppbtn${id === currentId ? ' on' : ''}" data-opp="${id}">${esc((OPPONENTS[id] || OPPONENTS.rule_v2).short)}</button>`;
      }).join('')}</div>` : '';
      el.innerHTML = head('和' + opp.name + '下一盘', opp.desc) + oppBtns +
        `<div class="goboardwrap">${boardSVG(board, marks, last ? { last: { r: last.r, c: last.c, p: last.p } } : {})}</div>
         <div class="siminfo">
           <div class="simmsg">${msg || '你拿 X 先手，点棋盘落子；对手拿 O。'}</div>
           ${opts.hint ? `<div class="simmsg" style="color:#78907c">${opts.hint}</div>` : ''}
           <div class="row" style="margin-top:8px">
             <button class="simbtn" data-act="reason">看对手思路：${showReason ? '开' : '关'}</button>
             ${opts.overlay ? '' : '<button class="simbtn" data-act="reset">再来一局</button><button class="simbtn" data-act="full">全屏放大</button>'}
           </div>
         </div>`;
      bindBoard(el.querySelector('.goboard'), human);
      el.querySelectorAll('[data-opp]').forEach(function (b) {
        b.onclick = function () { setOpponent(b.dataset.opp); };
      });
      el.querySelector('[data-act="reason"]').onclick = function () { showReason = !showReason; draw(); };
      const resetBtn = el.querySelector('[data-act="reset"]');
      if (resetBtn) resetBtn.onclick = function () { reset(); };
      const fullBtn = el.querySelector('[data-act="full"]');
      if (fullBtn) fullBtn.onclick = toggleFull;
    }

    function moveText(m) {
      if (!showReason) return '';
      if (m.reason && m.score !== undefined) return `（${m.reason}，打分 ${m.score}）`;
      if (m.reason) return `（${m.reason}）`;
      if (m.candidates !== undefined) return `（网络打分 ${m.score.toFixed(3)}，检查了 ${m.candidates} 个${opp.mode === 'all' ? '空位' : '候选点'}）`;
      return '';
    }

    function human(r, c) {
      if (over || busy || board[r][c] !== 0) return;
      drop(board, r, c, 1); last = { r: r, c: c, p: 1 };
      if (checkWin(board, r, c, 1)) { over = true; msg = '你赢了！' + opp.name + '没挡住。'; draw(); return; }
      if (boardFull(board)) { over = true; msg = '棋盘满了，平局。'; draw(); return; }
      busy = true; msg = `你下在 (${r},${c})，轮到${opp.name}……`; draw();
      sched(timers, function () {
        busy = false;
        if (over) return;
        const m = opp.move(board);
        if (!m || !drop(board, m.r, m.c, 2)) { over = true; msg = '对手没有合法落点，平局。'; draw(); return; }
        last = { r: m.r, c: m.c, p: 2 };
        if (checkWin(board, m.r, m.c, 2)) { over = true; msg = `${opp.name}下在 (${m.r},${m.c})${moveText(m)}，连成五子！`; draw(); return; }
        if (boardFull(board)) { over = true; msg = '棋盘满了，平局。'; draw(); return; }
        msg = `${opp.name}下在 (${m.r},${m.c})${moveText(m)}。轮到你了。`; draw();
      }, 380);
    }

    function autoPlay(fast) {
      stopTimers(timers); board = newBoard(); over = false; busy = false; last = null; msg = '';
      let p = 1, n = 0;
      function one() {
        if (over || n >= 8) { msg = '自动演示结束。点棋盘也可以自己下。'; draw(); return; }
        const m = (p === 1) ? heuristicMove(board, 1) : opp.move(board);
        if (!m || !drop(board, m.r, m.c, p)) { over = true; draw('自动演示结束。'); return; }
        last = { r: m.r, c: m.c, p: p };
        if (checkWin(board, m.r, m.c, p)) { over = true; msg = `${p === 1 ? 'X' : 'O'} 在 (${m.r},${m.c}) 连成五子！`; draw(); return; }
        p = 3 - p; n++;
        msg = `自动演示第 ${n} 手：${last.p === 1 ? 'X' : 'O'} 在 (${m.r},${m.c})。`;
        draw();
      }
      if (fast) {
        while (!over && n < 8) one();
        msg = '自动演示了 8 手。点棋盘可以自己下。'; draw();
      } else {
        const id = setInterval(function () {
          if (over || n >= 8) { clearInterval(id); return; }
          one();
        }, 450);
        timers.push(id);
      }
    }

    function reset() {
      stopTimers(timers); board = newBoard(); over = false; busy = false; last = null;
      msg = '新一轮。你拿 X 先手。'; draw();
    }

    function setOpponent(id) {
      if (id === currentId) return;
      currentId = id; opp = makeOpponent(id); clear();
      msg = '换了对手：' + opp.name + '。你拿 X 先手。'; draw();
    }

    function toggleFull() {
      const target = opts.overlay ? (el.closest('.playmodal') || el) : el;
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        return;
      }
      if (target.requestFullscreen) { const p = target.requestFullscreen(); if (p && p.catch) p.catch(function () {}); }
      else if (target.webkitRequestFullscreen) target.webkitRequestFullscreen();
      else if (target.msRequestFullscreen) target.msRequestFullscreen();
    }

    draw('你拿 X 先手，点棋盘落子；对手拿 O。');
    return {
      run: autoPlay, reset: reset, setOpponent: setOpponent,
      destroy: function () { stopTimers(timers); }
    };
  }

  function openPlay(play) {
    play = play || {};
    const root = document.createElement('div');
    root.className = 'playoverlay';
    root.innerHTML = `<div class="playmodal">
      <div class="playtop">
        <button class="playrestart" data-top="reset">再来一局</button>
        <button class="playclose" data-close aria-label="关闭">×</button>
      </div>
      <div class="playmount"></div>
    </div>`;
    document.body.appendChild(root);
    document.body.classList.add('playopen');
    const panel = playPanel(root.querySelector('.playmount'), {
      opponents: play.options || [play.default || 'rule_v2'],
      default: play.default,
      hint: play.hint,
      overlay: true,
      onClose: close
    });
    root.querySelector('[data-top="reset"]').onclick = function () { panel.reset(); };
    function close() {
      panel.destroy();
      window.removeEventListener('keydown', onKey, true);
      document.body.classList.remove('playopen');
      root.remove();
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    }
    window.addEventListener('keydown', onKey, true);
    root.querySelector('[data-close]').onclick = close;
    root.addEventListener('click', function (e) { if (e.target === root) close(); });
    return panel;
  }

  /* 场景：新旧规则老师对同一个局面的选择 */
  function scenePriorityDemo(el, lesson, ctx) {
    let mode = 0;
    function draw() {
      const b = newBoard();
      let title, note, marks, text;
      if (mode === 0) {
        drop(b, 7, 5, 1); drop(b, 7, 6, 1); drop(b, 7, 7, 1);
        drop(b, 4, 8, 1); drop(b, 5, 8, 1); drop(b, 6, 8, 1);
        drop(b, 7, 4, 2); drop(b, 3, 8, 2);
        drop(b, 10, 10, 2); drop(b, 10, 11, 2); drop(b, 10, 12, 2);
        const m1 = heuristicMoveV1(b, 1), m2 = heuristicMove(b, 1);
        marks = [
          { r: m1.r, c: m1.c, ring: true, color: '#1e88e5', label: 'v1' },
          { r: m2.r, c: m2.c, star: true, ring: true, color: '#e0a800', label: 'v2' }
        ];
        title = '同一个局面：旧打分 v1 和新规则 v2 各选哪一点';
        note = 'X 到：横向、竖向各连 3 颗，各有一头被堵；O 另有一条活三';
        text = `v1 选 (${m1.r},${m1.c})，分数 ${m1.score}；v2 选 (${m2.r},${m2.c})，因为“${m2.reason}”。` +
          ' v1 去堵 O 的活三，v2 先做自己的双四（下一手两个赢点）。';
      } else {
        drop(b, 7, 5, 1); drop(b, 7, 6, 1); drop(b, 7, 7, 1); drop(b, 7, 8, 1);
        drop(b, 6, 6, 2); drop(b, 8, 6, 2);
        const m = heuristicMove(b, 2);
        marks = [
          { r: 7, c: 4, ring: true, color: '#e53935', label: '赢点' },
          { r: 7, c: 9, ring: true, color: '#e53935', label: '赢点' },
          { r: m.r, c: m.c, star: true, ring: true, color: '#e0a800', label: 'v2' }
        ];
        title = '已经活四：两个赢点，一手堵不完';
        note = 'X 在横方向已经连 4 颗，两头都空；轮到 O（规则老师 v2）';
        text = `v2 会按“${m.reason}”去堵 (${m.r},${m.c})，但另一个赢点还在。` +
          ' 所以真正的防守要提前到“堵三”。';
      }
      el.innerHTML = head(title, note) +
        `<div class="goboardwrap">${boardSVG(b, marks, {})}</div>
         <div class="siminfo">
           <div class="simmsg">${text}</div>
           <div class="row" style="margin-top:8px">
             <button class="simbtn" data-mode="0">局面 A：双四 vs 堵三</button>
             <button class="simbtn" data-mode="1">局面 B：活四堵不完</button>
           </div>
         </div>`;
      el.querySelectorAll('[data-mode]').forEach(function (btn) {
        btn.onclick = function () { mode = +btn.dataset.mode; draw(); };
      });
    }
    function run(fast) { mode = (mode + 1) % 2; draw(); }
    function reset() { mode = 0; draw(); }
    draw();
    return { run: run, reset: reset };
  }

  /* 场景：新版规则老师的下棋演示 */
  function sceneRuleTeacher(el, lesson, ctx) {
    return playPanel(el, {
      opponents: ['rule_v1', 'rule_v2'],
      default: 'rule_v2',
      hint: '试试做一个活三，看 v1 和 v2 会不会都堵；再做一个双四，看谁先赢。'
    });
  }

  const SCENES = {
    board_basic: sceneBoardBasic,
    drop_win: sceneDropWin,
    heuristic_ai: sceneHeuristic,
    selfplay: sceneSelfPlay,
    features: sceneFeatures,
    labels: sceneLabels,
    dataset: sceneDataset,
    split: sceneSplit,
    neuron: sceneNeuron,
    activation: sceneActivation,
    loss: sceneLoss,
    gradient: sceneGradient,
    layers: sceneLayers,
    hidden: sceneHidden,
    build: sceneBuild,
    backprop: sceneBackprop,
    train: sceneTrain,
    test: sceneTest,
    c_loop: sceneCLoop,
    c_pointer: sceneCPointer,
    score_walk: sceneScoreWalk,
    net_scores: sceneNetScores,
    vs_net: sceneVsNet,
    train_play: sceneTrainPlay,
    priority_demo: scenePriorityDemo,
    rule_teacher: sceneRuleTeacher,
    policy_info: scenePolicyInfo,
    policy_data: scenePolicyData,
    policy_train_play: scenePolicyTrainPlay,
    policy_compare: scenePolicyCompare
  };

  function mount(el, lesson, ctx) {
    const key = lesson.program && lesson.program.scene;
    const fn = SCENES[key] || SCENES.board_basic;
    const sc = fn(el, lesson, ctx || { highlight: function () {} });
    return {
      run(fast) { sc.run(!!fast); },
      reset() { sc.reset(); }
    };
  }

  window.CSim = {
    mount: mount,
    _debug: {
      newBoard: newBoard, drop: drop, checkWin: checkWin,
      heuristicMove: heuristicMove, heuristicMoveV1: heuristicMoveV1,
      topTierPoints: topTierPoints, bestBelowTier: bestBelowTier, makeOpponent: makeOpponent,
      makeFeatures: makeFeatures, netInit: netInit, netLoad: netLoad, netForward: netForward,
      netBest: netBest, netBestAll: netBestAll, listWinningMoves: listWinningMoves,
      listOpenFourMoves: listOpenFourMoves,
      netTrainOne: netTrainOne, seededSplit: seededSplit, accuracy: accuracy, fullRows: fullRows,
      rowX: rowX, sigmoid: sigmoid, cRand: cRand, scenes: SCENES
    }
  };

  window.GOMOKU_PLAY = {
    open: openPlay,
    has: function (id) { return !!OPPONENTS[id]; },
    name: function (id) { return (OPPONENTS[id] || OPPONENTS.rule_v2).name; }
  };
})();
