const fs = require('fs');
global.window = global;
for (const f of ['js/data/gomoku_data.js', 'js/data/weights.js', 'js/sim.js', 'js/data/policy_weights.js', 'js/policy.js']) {
  eval(fs.readFileSync('N3.1 五子棋神经网络/' + f, 'utf8'));
}
const d = window.CSim._debug;
let seed = 77;
function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
function clone(b) { const n = []; for (let r = 0; r < 15; r++) n.push(b[r].slice()); return n; }
function full(b) { for (let r = 0; r < 15; r++) for (let c = 0; c < 15; c++) if (!b[r][c]) return false; return true; }
function emptyList(b) { const a = []; for (let r = 0; r < 15; r++) for (let c = 0; c < 15; c++) if (!b[r][c]) a.push([r, c]); return a; }
const SIMS = 8;
const TOPK = 16;
const C = 1.5;

function makeNode(board, player, terminal, terminalValue) {
  return { board: board, player: player, terminal: !!terminal, terminalValue: terminalValue || 0, children: null, expanded: false, visits: 0, valueSum: 0, prior: 0 };
}
function terminalFor(board, player) {
  // only used for a freshly created child; checks are done when creating it
  return false;
}
function expand(node) {
  if (node.expanded || node.terminal) return;
  node.expanded = true;
  const probs = window.PolicyCNN.probabilities(node.board, node.player);
  const cand = [];
  for (let r = 0; r < 15; r++) for (let c = 0; c < 15; c++) {
    if (node.board[r][c] === 0) cand.push({ r: r, c: c, p: probs[r * 15 + c] });
  }
  cand.sort(function (a, b) { return b.p - a.p; });
  const use = cand.slice(0, TOPK);
  node.children = [];
  for (const m of use) {
    const b = clone(node.board);
    d.drop(b, m.r, m.c, node.player);
    let term = false, tv = 0;
    if (d.checkWin(b, m.r, m.c, node.player)) { term = true; tv = -1; }
    else if (full(b)) { term = true; tv = 0; }
    const child = makeNode(b, 3 - node.player, term, tv);
    child.prior = m.p;
    node.children.push(child);
  }
}
function selectChild(node) {
  let best = null, bestScore = -Infinity;
  for (const c of node.children) {
    let q;
    if (c.terminal) q = -c.terminalValue;
    else q = c.visits ? -c.valueSum / c.visits : 0;
    const u = C * c.prior * Math.sqrt(node.visits + 1) / (1 + c.visits);
    const s = q + u;
    if (s > bestScore) { bestScore = s; best = c; }
  }
  return best;
}
function randomRollout(board, player) {
  const b = clone(board);
  const start = player;
  let p = player;
  while (true) {
    const ls = emptyList(b);
    if (!ls.length) return 0;
    const q = ls[Math.floor(rnd() * ls.length)];
    if (!d.drop(b, q[0], q[1], p)) return 0;
    if (d.checkWin(b, q[0], q[1], p)) return p === start ? 1 : -1;
    p = 3 - p;
  }
}
function simulate(root) {
  let node = root;
  const path = [];
  let v = 0;
  while (true) {
    path.push(node);
    if (node.terminal) { v = node.terminalValue; break; }
    if (!node.expanded) {
      expand(node);
      if (!node.children.length) { v = 0; break; }
      node = selectChild(node);
      continue;
    }
    if (!node.children || !node.children.length) { v = 0; break; }
    node = selectChild(node);
  }
  let value = v;
  for (let i = path.length - 1; i >= 0; i--) {
    const n = path[i];
    n.visits++;
    n.valueSum += value;
    value = -value;
  }
}
function mctsMove(board, player) {
  const root = makeNode(clone(board), player, false, 0);
  for (let i = 0; i < SIMS; i++) simulate(root);
  let best = null;
  for (const c of root.children) {
    if (!best || c.visits > best.visits || (c.visits === best.visits && c.prior > best.prior)) best = c;
  }
  // recover move from the difference between root board and child board
  for (let r = 0; r < 15; r++) for (let c = 0; c < 15; c++) {
    if (root.board[r][c] === 0 && best.board[r][c] === player) return { r: r, c: c };
  }
  const ls = emptyList(root.board);
  return { r: ls[0][0], c: ls[0][1] };
}
function policyMove(b, p) { const m = window.PolicyCNN.best(b, p); return { r: m.r, c: m.c }; }
function teacherMove(b, p) {
  let mv = d.listWinningMoves(b, p); if (mv.length) return { r: mv[0][0], c: mv[0][1] };
  mv = d.listWinningMoves(b, 3 - p); if (mv.length) return { r: mv[0][0], c: mv[0][1] };
  mv = d.listOpenFourMoves(b, p); if (mv.length) return { r: mv[0][0], c: mv[0][1] };
  mv = d.listOpenFourMoves(b, 3 - p); if (mv.length) return { r: mv[0][0], c: mv[0][1] };
  const m = d.heuristicMove(b, p); return { r: m.r, c: m.c };
}
function opening(b) {
  let moves = 0;
  while (moves < 4) {
    const ls = [];
    for (let r = 3; r < 12; r++) for (let c = 3; c < 12; c++) if (!b[r][c]) ls.push([r, c]);
    const q = ls[Math.floor(rnd() * ls.length)];
    if (!d.drop(b, q[0], q[1], moves % 2 + 1)) break;
    moves++;
  }
  return moves;
}
function game(p1, p2) {
  const b = d.newBoard();
  let m = opening(b), p = (m % 2) + 1;
  while (m < 225) {
    const m1 = (p === 1 ? p1 : p2)(b, p);
    if (!d.drop(b, m1.r, m1.c, p)) break;
    m++;
    if (d.checkWin(b, m1.r, m1.c, p)) return p;
    if (full(b)) return 0;
    p = 3 - p;
  }
  return 0;
}
function match(a, b, n) {
  let w1 = 0, w2 = 0, dr = 0;
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    const r = game(a, b);
    if (r === 1) w1++; else if (r === 2) w2++; else dr++;
    console.log('game', i + 1, 'result', r, 'elapsed', ((Date.now() - t0) / 1000).toFixed(1) + 's');
  }
  return [w1, w2, dr];
}
const n = Number(process.argv[2] || 2);
console.log('mcts sims', SIMS, 'topk', TOPK, 'games', n);
console.log('mcts(X) vs teacher(O)', match(function (b, p) { return mctsMove(b, p); }, teacherMove, Math.ceil(n / 2)));
console.log('teacher(X) vs mcts(O)', match(teacherMove, function (b, p) { return mctsMove(b, p); }, Math.floor(n / 2)));
