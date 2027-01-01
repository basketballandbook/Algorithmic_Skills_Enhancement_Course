/* ============================================================
   全盘策略网络（CNN）
   输入：当前玩家视角的 2 张 15×15 棋盘（我方棋 / 对方棋）
   输出：225 个落点的原始分数
   ============================================================ */
(function () {
  'use strict';
  let W = null;
  function init() {
    if (W) return;
    const raw = window.POLICY_CNN_WEIGHTS;
    W = {
      c1w: new Float32Array(raw.c1w), c1b: new Float32Array(raw.c1b),
      c2w: new Float32Array(raw.c2w), c2b: new Float32Array(raw.c2b),
      c3w: new Float32Array(raw.c3w), c3b: new Float32Array(raw.c3b),
      c4w: new Float32Array(raw.c4w), c4b: new Float32Array(raw.c4b),
      hw: new Float32Array(raw.hw), hb: new Float32Array(raw.hb)
    };
  }
  function conv(input, cin, cout, weights, bias, relu) {
    const out = new Float32Array(cout * 225);
    for (let o = 0; o < cout; o++) {
      for (let y = 0; y < 15; y++) {
        for (let x = 0; x < 15; x++) {
          let sum = bias[o];
          for (let i = 0; i < cin; i++) {
            const wb = (o * cin + i) * 9;
            for (let dy = 0; dy < 3; dy++) {
              const yy = y + dy - 1;
              if (yy < 0 || yy >= 15) continue;
              for (let dx = 0; dx < 3; dx++) {
                const xx = x + dx - 1;
                if (xx < 0 || xx >= 15) continue;
                sum += weights[wb + dy * 3 + dx] * input[i * 225 + yy * 15 + xx];
              }
            }
          }
          out[o * 225 + y * 15 + x] = relu ? (sum > 0 ? sum : 0) : sum;
        }
      }
    }
    return out;
  }
  function forward(board, player) {
    init();
    const input = new Float32Array(2 * 225);
    for (let r = 0; r < 15; r++) {
      for (let c = 0; c < 15; c++) {
        const v = board[r][c];
        if (v === player) input[r * 15 + c] = 1;
        else if (v !== 0) input[225 + r * 15 + c] = 1;
      }
    }
    const y1 = conv(input, 2, 32, W.c1w, W.c1b, true);
    const y2 = conv(y1, 32, 64, W.c2w, W.c2b, true);
    const y3 = conv(y2, 64, 64, W.c3w, W.c3b, true);
    const y4 = conv(y3, 64, 64, W.c4w, W.c4b, true);
    const out = new Float32Array(225);
    const headIn = W.hw.length;
    for (let p = 0; p < 225; p++) {
      let sum = W.hb[0];
      for (let o = 0; o < headIn; o++) sum += W.hw[o] * y4[o * 225 + p];
      out[p] = sum;
    }
    return out;
  }
  function probabilities(board, player) {
    const logits = forward(board, player);
    let max = -Infinity;
    for (let r = 0; r < 15; r++) for (let c = 0; c < 15; c++) {
      if (board[r][c] !== 0) logits[r * 15 + c] = -1e9;
      else if (logits[r * 15 + c] > max) max = logits[r * 15 + c];
    }
    const exp = new Float32Array(225);
    let sum = 0;
    for (let i = 0; i < 225; i++) {
      const v = Math.exp(logits[i] - max);
      exp[i] = v; sum += v;
    }
    for (let i = 0; i < 225; i++) exp[i] /= sum;
    return exp;
  }
  function best(board, player) {
    const pr = probabilities(board, player);
    let bi = 0, bv = -1;
    for (let i = 0; i < 225; i++) {
      const r = Math.floor(i / 15), c = i % 15;
      if (board[r][c] !== 0) continue;
      if (pr[i] > bv) { bv = pr[i]; bi = i; }
    }
    const probs = Array.from(pr);
    return { r: Math.floor(bi / 15), c: bi % 15, prob: bv, probs: probs };
  }
  window.PolicyCNN = { forward: forward, probabilities: probabilities, best: best };
})();
