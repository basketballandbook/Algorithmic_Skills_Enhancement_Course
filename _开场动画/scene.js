/* ============================================================
   N0 · 油画场景库 v2（高密度细节版）
   手法：
     · 景深：5~7 层（远天/云/远山/中山/近山/地面/前景）
     · 体积：每个物体用 3~6 个近似色块叠出受光面与暗面
     · 质感：颗粒 + 点彩图案 + 斜向笔触纹理 + 色调分级
     · 细节：花分三档大小、草丛、碎石、栅栏、蘑菇、飞虫
   ============================================================ */
(function () {
  const W = 1200, H = 700;

  /* 三个构图档位：同一套背景，画面差别很大 */
  var VAR = { mDy: 0, mSy: 1, treeS: 1, treeN: 1, cloudS: 1, tint: null, pool: ['fence', 'flowerclump', 'stones'] };
  var PROFILES = [
    /* 0 · 标准：中景开阔 */
    { mDy: 0,   mDx: 0,    mSy: 1.00, mFlip: 1,  treeS: 1.00, treeN: 1.00, bushN: 1.00, cloudS: 1.00, cDx: 0,   cDy: 0,   spread: 1.00,   tint: null,      pool: ['fence', 'flowerclump', 'stones'] },
    /* 1 · 高原流云：山体升高拉长、云更多更大、树少而高大、偏冷 */
    { mDy: 40,   mDx: -190, mSy: 1.72, mFlip: 1,  treeS: 1.55, treeN: 0.42, bushN: 0.55, cloudS: 1.85, cDx: 120, cDy: -78, spread: 1.34, tint: '#9fd8ff', pool: ['stump', 'mushrooms', 'sign'] },
    /* 2 · 近景花丛：山体下压变矮、灌木密、树小而多、偏暖 */
    { mDy: 96,   mDx: 150,  mSy: 0.46, mFlip: -1, treeS: 0.66, treeN: 1.00, bushN: 2.10, cloudS: 0.50, cDx: -140, cDy: 64, spread: 0.62, tint: '#ffdc9a', pool: ['sign', 'stones', 'flowerclump'] }
  ];
  let nd = 0;
  const uid = p => p + (++nd);

  /* ---------------- 基础工具 ---------------- */
  function blur(ctx, sd) {
    const id = uid('bl');
    const f = ctx.el('filter', { id, x: '-60%', y: '-60%', width: '220%', height: '220%' });
    f.appendChild(ctx.el('feGaussianBlur', { stdDeviation: String(sd) }));
    ctx.defs.appendChild(f);
    return 'url(#' + id + ')';
  }
  /* ---- 颜色工具（同色系微调） ---- */
  function hx(h) { h = h.replace('#', ''); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function hc(a) { return '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
  function lum(h) { const c = hx(h); return .299 * c[0] + .587 * c[1] + .114 * c[2]; }
  function mix(a, b, k) { const A = hx(a), B = hx(b); return hc(A.map((v, i) => v + (B[i] - v) * k)); }
  function adj(a, k) { const A = hx(a); return hc(k >= 0 ? A.map(v => v + (255 - v) * k) : A.map(v => v * (1 + k))); }
  let lastStops = [];
  function lin(ctx, stops, vertical) {
    lastStops = stops.map(s => s[1]);
    const id = uid('lg');
    const g = ctx.el('linearGradient', { id, x1: 0, y1: 0, x2: vertical ? 0 : 1, y2: vertical ? 1 : 0 });
    /* 两色渐变自动扩成七段：顶部偏暖、底部偏冷，中间多档过渡 → 层次感更强 */
    let use = stops;
    if (stops.length === 2) {
      const a = stops[0][1], b = stops[1][1];
      const WARM = '#fff0d2', COOL = '#3f5f7d';
      /* 底色越暗，暖光混得越少，避免夜景被冲白 */
      const wm = lum(a) < 110 ? .16 : .34;
      const cm = lum(b) < 90 ? .26 : .38;
      use = [
        [0,   mix(a, WARM, wm)],
        [13,  mix(a, WARM, wm * .52)],
        [30,  mix(a, b, .20)],
        [48,  mix(a, b, .46)],
        [66,  mix(a, b, .72)],
        [84,  mix(b, COOL, cm * .48)],
        [100, mix(b, COOL, cm)]
      ];
    }
    use.forEach(function (s) { g.appendChild(ctx.el('stop', { offset: s[0] + '%', 'stop-color': s[1], 'stop-opacity': s[2] === undefined ? 1 : s[2] })); });
    ctx.defs.appendChild(g);
    return 'url(#' + id + ')';
  }
  function rad(ctx, stops) {
    const id = uid('rg');
    const g = ctx.el('radialGradient', { id });
    stops.forEach(([o, c, op]) => g.appendChild(ctx.el('stop', { offset: o + '%', 'stop-color': c, 'stop-opacity': op === undefined ? 1 : op })));
    ctx.defs.appendChild(g);
    return 'url(#' + id + ')';
  }
  /* 点彩纹理图案 */
  function dots(ctx, color, gap, r, op) {
    const id = uid('pt');
    const p = ctx.el('pattern', { id, width: gap * 2, height: gap * 2, patternUnits: 'userSpaceOnUse' });
    p.appendChild(ctx.el('circle', { cx: gap, cy: gap, r: r, fill: color, opacity: op }));
    p.appendChild(ctx.el('circle', { cx: gap * 1.7, cy: gap * .55, r: r * .65, fill: color, opacity: op * .8 }));
    p.appendChild(ctx.el('circle', { cx: gap * .5, cy: gap * 1.65, r: r * .5, fill: color, opacity: op * .6 }));
    ctx.defs.appendChild(p);
    return 'url(#' + id + ')';
  }
  /* 斜向笔触纹理 */
  function strokes(ctx, color, op) {
    const id = uid('sk');
    const p = ctx.el('pattern', { id, width: 46, height: 46, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(24)' });
    for (let i = 0; i < 3; i++) p.appendChild(ctx.el('rect', { x: 0, y: i * 15, width: 46, height: 2.4, fill: color, opacity: op }));
    ctx.defs.appendChild(p);
    return 'url(#' + id + ')';
  }
  /* 画布底：颗粒 + 点彩 + 笔触 + 暗角 + 色调分级 */
  function base(ctx, o) {
    o = o || {};
    const gid = uid('grain');
    const f = ctx.el('filter', { id: gid, x: '0%', y: '0%', width: '100%', height: '100%' });
    f.appendChild(ctx.el('feTurbulence', { type: 'fractalNoise', baseFrequency: '.85', numOctaves: '3', stitchTiles: 'stitch' }));
    f.appendChild(ctx.el('feColorMatrix', { type: 'saturate', values: '0' }));
    ctx.defs.appendChild(f);
    const L = ctx.layers.bgBase;
    L.appendChild(ctx.el('rect', { x: -400, y: -400, width: 2000, height: 1500, filter: 'url(#' + gid + ')', opacity: .075 }));
    L.appendChild(ctx.el('rect', { x: -400, y: -400, width: 2000, height: 1500, fill: dots(ctx, o.dot || '#ffffff', 7, 1.5, .5), opacity: .07 }));
    L.appendChild(ctx.el('rect', { x: -400, y: -400, width: 2000, height: 1500, fill: strokes(ctx, o.stroke || '#ffffff', .5), opacity: .05 }));
    /* 色调分级：左上暖 / 右下冷 */
    L.appendChild(ctx.el('ellipse', { cx: 160, cy: 60, rx: 900, ry: 640, fill: rad(ctx, [[0, o.warm || '#ffd9a0', .16], [100, o.warm || '#ffd9a0', 0]]) }));
    L.appendChild(ctx.el('ellipse', { cx: 1120, cy: 720, rx: 820, ry: 560, fill: rad(ctx, [[0, o.cool || '#6f9fc4', .14], [100, o.cool || '#6f9fc4', 0]]) }));
    /* 暗角 */
    L.appendChild(ctx.el('rect', { x: -400, y: -400, width: 2000, height: 1500, fill: rad(ctx, [[52, '#000000', 0], [100, o.vig || '#22331f', .3]]) }));

    /* 档位氛围色（冷/暖） */
    if (VAR && VAR.tint) {
      L.appendChild(ctx.el('rect', { x: -400, y: -400, width: 2000, height: 1500, fill: VAR.tint, opacity: .12 }));
    }

    /* 细节层：微光尘 + 星芒（增加画面颗粒密度） */
    const spark = o.spark || '#ffffff';
    const bk = ctx.el('g');
    const bn = o.bokeh || 110;
    for (let i = 0; i < bn; i++) {
      const x = Math.random() * W, y = 40 + Math.random() * 620, r = .7 + Math.random() * 2.4;
      bk.appendChild(ctx.el('circle', { cx: x, cy: y, r: r, fill: spark, opacity: (.06 + Math.random() * .34).toFixed(2) }));
    }
    for (let i = 0; i < 10; i++) {
      const x = Math.random() * W, y = 60 + Math.random() * 520, s = 3 + Math.random() * 4;
      bk.appendChild(ctx.el('path', { d: 'M' + x + ' ' + (y - s) + ' L' + (x + s * .34) + ' ' + (y - s * .34) + ' L' + (x + s) + ' ' + y + ' L' + (x + s * .34) + ' ' + (y + s * .34) + ' L' + x + ' ' + (y + s) + ' L' + (x - s * .34) + ' ' + (y + s * .34) + ' L' + (x - s) + ' ' + y + ' L' + (x - s * .34) + ' ' + (y - s * .34) + ' Z', fill: spark, opacity: (.12 + Math.random() * .3).toFixed(2) }));
    }
    ctx.layers.ambient.appendChild(bk);
  }
  /* 天空分层色带 */
  function skyBands(ctx, cols, y0, y1) {
    const g = ctx.layers.bgFar;
    const n = cols.length;
    for (let i = 0; i < n; i++) {
      const y = y0 + (y1 - y0) * (i / n);
      g.appendChild(ctx.el('rect', { x: -400, y: y, width: 2000, height: (y1 - y0) / n + 24, fill: cols[i], opacity: .55 }));
    }
    return g;
  }
  /* 云团（多椭圆 + 亮面 + 暗面） */
  function cloudBank(ctx, x, y, s, pal) {
    x += rj(70) + VAR.cDx; y += rj(26) + VAR.cDy; s *= (.86 + Math.random() * .3) * VAR.cloudS;
    const g = ctx.el('g');
    const soft = blur(ctx, 6);
    g.appendChild(ctx.el('ellipse', { cx: x, cy: y, rx: 96 * s, ry: 40 * s, fill: pal.shadow, opacity: .5, filter: soft }));
    [[-52, 4, 44], [0, -14, 56], [48, 2, 42], [22, 12, 34], [-24, 12, 30]].forEach(function (d) {
      g.appendChild(ctx.el('circle', { cx: x + d[0] * s, cy: y + d[1] * s, r: d[2] * s, fill: pal.body }));
    });
    g.appendChild(ctx.el('ellipse', { cx: x - 18 * s, cy: y - 18 * s, rx: 52 * s, ry: 24 * s, fill: pal.lit, opacity: .8, filter: soft }));
    g.appendChild(ctx.el('ellipse', { cx: x + 30 * s, cy: y + 16 * s, rx: 40 * s, ry: 16 * s, fill: pal.shade, opacity: .55, filter: soft }));
    ctx.layers.bgFar.appendChild(g);
    return g;
  }
  /* 山脊（本体 + 暗面 + 受光面 + 雪顶） */
  function mount(ctx, spec) {
    const soft = blur(ctx, 7);
    const g = ctx.el('g', { transform: 'translate(' + VAR.mDx + ',' + VAR.mDy + ') translate(600,700) scale(' + VAR.mFlip + ',' + VAR.mSy + ') translate(-600,-700)' });
    g.appendChild(ctx.el('path', { d: spec.d, fill: spec.fill }));
    if (spec.shade) g.appendChild(ctx.el('path', { d: spec.shade, fill: spec.shadeColor, opacity: .5, filter: soft }));
    if (spec.lit) g.appendChild(ctx.el('path', { d: spec.lit, fill: 'none', stroke: spec.litColor, 'stroke-width': spec.litW || 5, opacity: .55, filter: soft }));
    ctx.layers.bgFar.appendChild(g);
    (spec.snow || []).forEach(function (sp) {
      const x = sp[0], y = sp[1], w = sp[2];
      g.appendChild(ctx.el('path', { d: 'M' + (x - w) + ' ' + (y + w * .5) + ' Q' + x + ' ' + (y - w * .42) + ' ' + (x + w) + ' ' + (y + w * .42) + ' Z', fill: '#ffffff', opacity: .78, filter: soft }));
      g.appendChild(ctx.el('path', { d: 'M' + (x - w * .6) + ' ' + (y + w * .42) + ' Q' + x + ' ' + (y - w * .2) + ' ' + (x + w * .55) + ' ' + (y + w * .36) + ' Z', fill: '#eaf4ff', opacity: .5, filter: soft }));
    });
    return g;
  }
  /* 树：树干三色 + 树冠 7 球 + 受光 + 叶点 */
  function rj(a) { return (Math.random() - .5) * a; }
  function tree(ctx, x, y, s, pal) {
    const g = ctx.el('g');
    const soft = blur(ctx, 5);
    g.appendChild(ctx.el('ellipse', { cx: x + 10 * s, cy: y + 4 * s, rx: 52 * s, ry: 14 * s, fill: pal.shadow, opacity: .28 }));
    g.appendChild(ctx.el('rect', { x: x - 11 * s, y: y - 106 * s, width: 22 * s, height: 106 * s, rx: 9 * s, fill: pal.trunk }));
    g.appendChild(ctx.el('rect', { x: x - 7 * s, y: y - 102 * s, width: 6 * s, height: 98 * s, rx: 3 * s, fill: pal.trunkLit }));
    g.appendChild(ctx.el('rect', { x: x + 4 * s, y: y - 98 * s, width: 3.5 * s, height: 92 * s, rx: 2 * s, fill: pal.trunkDark, opacity: .8 }));
    const blobs = [[-44, -112, 44, pal.c1], [40, -110, 42, pal.c1], [0, -160, 52, pal.c2], [-18, -140, 38, pal.c3], [16, -150, 34, pal.c3], [-6, -186, 30, pal.c2], [26, -176, 24, pal.c4]];
    blobs.forEach(([dx, dy, r, c]) => g.appendChild(ctx.el('circle', { cx: x + dx * s, cy: y + dy * s, r: r * s * .92, fill: c })));
    g.appendChild(ctx.el('circle', { cx: x - 26 * s, cy: y - 158 * s, r: 26 * s, fill: pal.hi, opacity: .55, filter: soft }));
    g.appendChild(ctx.el('circle', { cx: x + 30 * s, cy: y - 130 * s, r: 20 * s, fill: pal.dark, opacity: .35, filter: soft }));
    for (let i = 0; i < 5; i++) {
      g.appendChild(ctx.el('circle', { cx: x + (-32 + i * 15) * s, cy: y + (-150 + (i % 3) * 18) * s, r: 3.2 * s, fill: pal.hi, opacity: .5 }));
    }
    ctx.layers.bgMid.appendChild(g);
    return g;
  }
  function bush(ctx, x, y, s, pal) {
    const g = ctx.el('g');
    const soft = blur(ctx, 6);
    g.appendChild(ctx.el('ellipse', { cx: x + 8 * s, cy: y + 8 * s, rx: 46 * s, ry: 12 * s, fill: pal.shadow, opacity: .25 }));
    [[0, 0, 44, pal.c1], [-24, -4, 30, pal.c2], [24, -2, 28, pal.c2], [0, -18, 32, pal.c3]].forEach(([dx, dy, r, c]) =>
      g.appendChild(ctx.el('ellipse', { cx: x + dx * s, cy: y + dy * s, rx: r * s, ry: r * .62 * s, fill: c })));
    g.appendChild(ctx.el('ellipse', { cx: x - 26 * s, cy: y - 16 * s, rx: 15 * s, ry: 8 * s, fill: pal.hi, opacity: .75, filter: soft }));
    for (let i = 0; i < 4; i++) g.appendChild(ctx.el('circle', { cx: x + (-30 + i * 18) * s, cy: y - (4 + i % 2 * 8) * s, r: 2.6 * s, fill: pal.hi, opacity: .55 }));
    ctx.layers.bgMid.appendChild(g);
    return g;
  }
  function rock(ctx, x, y, s, pal) {
    const g = ctx.el('g');
    g.appendChild(ctx.el('ellipse', { cx: x + 7 * s, cy: y + 6 * s, rx: 34 * s, ry: 12 * s, fill: pal.shadow, opacity: .26 }));
    g.appendChild(ctx.el('ellipse', { cx: x, cy: y, rx: 31 * s, ry: 17 * s, fill: pal.body }));
    g.appendChild(ctx.el('ellipse', { cx: x + 9 * s, cy: y + 4 * s, rx: 22 * s, ry: 11 * s, fill: pal.dark, opacity: .55 }));
    g.appendChild(ctx.el('ellipse', { cx: x - 10 * s, cy: y - 6 * s, rx: 16 * s, ry: 8 * s, fill: pal.hi }));
    g.appendChild(ctx.el('ellipse', { cx: x - 14 * s, cy: y - 9 * s, rx: 7 * s, ry: 3.4 * s, fill: '#ffffff', opacity: .6 }));
    ctx.layers.bgMid.appendChild(g);
    return g;
  }
  /* 花：三档大小 */
  function flowers(ctx, tiers) {
    const g = ctx.el('g');
    const soft = blur(ctx, 8);
    tiers.forEach(t => {
      for (let i = 0; i < t.n; i++) {
        const x = 12 + Math.random() * (W - 24), y = t.y0 + Math.random() * (t.y1 - t.y0);
        const c = t.cols[i % t.cols.length], s = (t.s || 1) * (.7 + Math.random() * .6);
        for (let k = 0; k < 5; k++) {
          const a = k * Math.PI * 2 / 5 + Math.random() * .2;
          g.appendChild(ctx.el('circle', { cx: x + Math.cos(a) * 4 * s, cy: y + Math.sin(a) * 4 * s, r: 3.1 * s, fill: c, opacity: .95 }));
        }
        g.appendChild(ctx.el('circle', { cx: x, cy: y, r: 2.2 * s, fill: t.core || '#fff6c0' }));
        if (t.glow && i % 7 === 0) g.appendChild(ctx.el('circle', { cx: x, cy: y, r: 12 * s, fill: c, opacity: .14, filter: soft }));
      }
    });
    ctx.layers.bgMid.appendChild(g);
    return g;
  }
  function grassTufts(ctx, n, cols, y0, y1) {
    const g = ctx.el('g');
    for (let i = 0; i < n; i++) {
      const x = Math.random() * W, y = y0 + Math.random() * (y1 - y0);
      const c = cols[i % cols.length];
      for (let k = -2; k <= 2; k++) {
        g.appendChild(ctx.el('path', { d: 'M' + x + ' ' + y + ' q' + (k * 4) + ' -' + (16 + Math.abs(k) * 3) + ' ' + (k * 8) + ' -' + (26 + Math.abs(k) * 4), fill: 'none', stroke: c, 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .9 }));
      }
    }
    ctx.layers.bgMid.appendChild(g);
    return g;
  }
  function pebbles(ctx, n, pal) {
    const g = ctx.el('g');
    for (let i = 0; i < n; i++) {
      const x = 20 + Math.random() * (W - 40), y = 590 + Math.random() * 70, r = 3 + Math.random() * 5;
      g.appendChild(ctx.el('ellipse', { cx: x, cy: y, rx: r, ry: r * .62, fill: pal[i % pal.length] }));
      g.appendChild(ctx.el('ellipse', { cx: x - r * .25, cy: y - r * .22, rx: r * .45, ry: r * .26, fill: '#ffffff', opacity: .5 }));
    }
    ctx.layers.bgMid.appendChild(g);
    return g;
  }
  function fence(ctx, x0, x1, y, s, pal) {
    const g = ctx.el('g');
    for (let x = x0; x <= x1; x += 42 * s) {
      g.appendChild(ctx.el('rect', { x: x, y: y - 46 * s, width: 7 * s, height: 50 * s, rx: 3 * s, fill: pal.wood }));
      g.appendChild(ctx.el('rect', { x: x + 1.6 * s, y: y - 44 * s, width: 2.6 * s, height: 46 * s, rx: 1.3 * s, fill: pal.lit }));
      g.appendChild(ctx.el('path', { d: 'M' + (x - 1) + ' ' + (y - 46 * s) + ' l' + (4.5 * s) + ' -' + (8 * s) + ' l' + (4.5 * s) + ' ' + (8 * s) + ' Z', fill: pal.wood }));
    }
    [18, 34].forEach(dy => g.appendChild(ctx.el('rect', { x: x0, y: y - dy * s, width: x1 - x0 + 7 * s, height: 4.6 * s, rx: 2 * s, fill: pal.rail })));
    ctx.layers.bgMid.appendChild(g);
    return g;
  }
  /* 前景虚化枝叶（制造景深） */
  function foreground(ctx, pal) {
    const soft = blur(ctx, 18);
    const g = ctx.el('g', { filter: soft, opacity: .9 });
    [[-30, 690, 180], [1230, 680, 170]].forEach(([x, y, r]) => {
      for (let i = 0; i < 5; i++) g.appendChild(ctx.el('ellipse', { cx: x + (i - 2) * 34, cy: y - Math.abs(i - 2) * 18, rx: 54, ry: 34, fill: pal[i % pal.length] }));
    });
    ctx.layers.bgMid.appendChild(g);
    return g;
  }

  /* 场景小物件：每次随机选 1~2 个放到地面上 */
  function drawExtra(ctx, kind, x, y, pal) {
    const g = ctx.el('g');
    if (kind === 'stones') {
      [[0, 0, 1], [26, 6, .78], [-22, 8, .66]].forEach(function (d) {
        g.appendChild(ctx.el('ellipse', { cx: x + d[0], cy: y + d[1] + 6, rx: 26 * d[2], ry: 9 * d[2], fill: pal.rockDark || '#5f7a5a', opacity: .22 }));
        g.appendChild(ctx.el('ellipse', { cx: x + d[0], cy: y + d[1], rx: 24 * d[2], ry: 13 * d[2], fill: pal.rock || '#b3bfc4' }));
        g.appendChild(ctx.el('ellipse', { cx: x + d[0] - 7 * d[2], cy: y + d[1] - 4 * d[2], rx: 12 * d[2], ry: 6 * d[2], fill: pal.rockHi || '#e2ebee' }));
      });
    } else if (kind === 'stump') {
      g.appendChild(ctx.el('ellipse', { cx: x, cy: y + 4, rx: 30, ry: 8, fill: pal.rockDark || '#5f7a5a', opacity: .22 }));
      g.appendChild(ctx.el('rect', { x: x - 20, y: y - 26, width: 40, height: 28, rx: 7, fill: pal.wood || '#a8794a' }));
      g.appendChild(ctx.el('ellipse', { cx: x, cy: y - 26, rx: 20, ry: 8, fill: pal.woodLit || '#c99a66' }));
      g.appendChild(ctx.el('ellipse', { cx: x, cy: y - 26, rx: 11, ry: 4.4, fill: 'none', stroke: pal.wood || '#a8794a', 'stroke-width': 2 }));
    } else if (kind === 'fence') {
      for (let i = 0; i < 4; i++) {
        g.appendChild(ctx.el('rect', { x: x + i * 30, y: y - 34, width: 6, height: 38, rx: 3, fill: pal.wood || '#a8794a' }));
        g.appendChild(ctx.el('rect', { x: x + i * 30 + 1.4, y: y - 32, width: 2.4, height: 34, rx: 1.2, fill: pal.woodLit || '#c99a66' }));
      }
      g.appendChild(ctx.el('rect', { x: x, y: y - 26, width: 96, height: 4, rx: 2, fill: pal.wood || '#a8794a' }));
      g.appendChild(ctx.el('rect', { x: x, y: y - 12, width: 96, height: 4, rx: 2, fill: pal.wood || '#a8794a' }));
    } else if (kind === 'flowerclump') {
      const cols = pal.flower || ['#ff8fb3', '#ffd15c', '#c79cff'];
      for (let i = 0; i < 5; i++) {
        const fx = x + rj(46), fy = y + rj(14), c = cols[i % cols.length], s = .8 + Math.random() * .5;
        for (let k = 0; k < 5; k++) {
          const a = k * Math.PI * 2 / 5;
          g.appendChild(ctx.el('circle', { cx: fx + Math.cos(a) * 4 * s, cy: fy + Math.sin(a) * 4 * s, r: 3 * s, fill: c }));
        }
        g.appendChild(ctx.el('circle', { cx: fx, cy: fy, r: 2 * s, fill: '#fff6c0' }));
      }
    } else if (kind === 'sign') {
      g.appendChild(ctx.el('rect', { x: x - 3, y: y - 54, width: 6, height: 56, rx: 3, fill: pal.wood || '#a8794a' }));
      g.appendChild(ctx.el('rect', { x: x - 34, y: y - 66, width: 68, height: 30, rx: 8, fill: pal.woodLit || '#c99a66' }));
      g.appendChild(ctx.el('rect', { x: x - 26, y: y - 58, width: 52, height: 5, rx: 2.5, fill: pal.wood || '#a8794a', opacity: .8 }));
      g.appendChild(ctx.el('rect', { x: x - 26, y: y - 46, width: 34, height: 5, rx: 2.5, fill: pal.wood || '#a8794a', opacity: .6 }));
    } else if (kind === 'mushrooms') {
      for (let i = 0; i < 3; i++) {
        const mx = x + rj(40), my = y + rj(10), s = .8 + Math.random() * .5;
        g.appendChild(ctx.el('rect', { x: mx - 3 * s, y: my - 13 * s, width: 6 * s, height: 15 * s, rx: 3 * s, fill: '#f2ece0' }));
        g.appendChild(ctx.el('path', { d: 'M' + (mx - 13 * s) + ' ' + (my - 13 * s) + ' q' + (13 * s) + ' -18 ' + (26 * s) + ' 0 Z', fill: i % 2 ? '#e05a5a' : '#e08a4a' }));
        g.appendChild(ctx.el('circle', { cx: mx - 4 * s, cy: my - 18 * s, r: 2 * s, fill: '#fff' }));
      }
    }
    ctx.layers.bgMid.appendChild(g);
  }
  function extras(ctx, pal) {
    const pool = (VAR && VAR.pool) ? VAR.pool : ['stones', 'stump', 'fence', 'flowerclump', 'sign', 'mushrooms'];
    const n = 1 + Math.floor(Math.random() * 2);          /* 1~2 个 */
    for (let i = 0; i < n; i++) {
      drawExtra(ctx, pool[Math.floor(Math.random() * pool.length)], 90 + Math.random() * 1020, 596 + Math.random() * 62, pal);
    }
  }

  /* 飞虫/萤火 */
  function glows(ctx, n, color, y0, y1, r0) {
    for (let i = 0; i < n; i++) {
      const f = ctx.el('circle', { cx: 0, cy: 0, r: (r0 || 2) + Math.random() * 2, fill: color, opacity: .92 });
      ctx.layers.ambient.appendChild(f);
      const x = Math.random() * W, y = y0 + Math.random() * (y1 - y0);
      ctx.anims.push({ el: f, frames: [{ transform: 'translate(' + x + 'px,' + y + 'px)' }, { transform: 'translate(' + (x + 40 - Math.random() * 80) + 'px,' + (y - 40) + 'px)' }, { transform: 'translate(' + x + 'px,' + y + 'px)' }], opts: { duration: 3400 + Math.random() * 3200, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' } });
      ctx.anims.push({ el: f, frames: [{ opacity: .12 }, { opacity: 1 }, { opacity: .12 }], opts: { duration: 1500 + Math.random() * 1700, iterations: Infinity, easing: 'ease-in-out' } });
    }
  }
  function butterflies(ctx, n, cols, y0, y1) {
    for (let i = 0; i < n; i++) {
      const c = cols[i % cols.length];
      const b = ctx.el('g');
      b.appendChild(ctx.el('path', { d: 'M0 0 q-14 -16 -18 -4 q-3 10 18 4 Z', fill: c }));
      b.appendChild(ctx.el('path', { d: 'M0 0 q14 -16 18 -4 q3 10 -18 4 Z', fill: c }));
      b.appendChild(ctx.el('path', { d: 'M0 0 q-10 14 -14 6 q-2 -8 14 -6 Z', fill: c, opacity: .7 }));
      b.appendChild(ctx.el('path', { d: 'M0 0 q10 14 14 6 q2 -8 -14 -6 Z', fill: c, opacity: .7 }));
      ctx.layers.ambient.appendChild(b);
      const x0 = 100 + Math.random() * 950, y0b = y0 + Math.random() * (y1 - y0);
      ctx.anims.push({ el: b, frames: [{ transform: 'translate(' + x0 + 'px,' + y0b + 'px) rotate(-8deg)' }, { transform: 'translate(' + (x0 + 90) + 'px,' + (y0b - 60) + 'px) rotate(10deg)' }, { transform: 'translate(' + (x0 + 170) + 'px,' + (y0b + 16) + 'px) rotate(-6deg)' }], opts: { duration: 5000 + Math.random() * 3000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' } });
      ctx.anims.push({ el: b, frames: [{ transform: 'scaleX(1)' }, { transform: 'scaleX(.55)' }, { transform: 'scaleX(1)' }], opts: { duration: 420, iterations: Infinity, easing: 'ease-in-out' } });
    }
  }
  function birdFlock(ctx, color, y0, y1, every, n0) {
    ctx.spawners.push(() => setInterval(() => {
      const n = (n0 || 3) + Math.floor(Math.random() * 3);
      const g = ctx.el('g', { fill: 'none', stroke: color, 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .8 });
      for (let i = 0; i < n; i++) {
        const b = ctx.el('g', { transform: 'translate(' + (i * 26) + ',' + (i % 2 ? -14 : 0) + ')' });
        b.appendChild(ctx.el('path', { d: 'M0 0 q8 -8 16 0' }));
        b.appendChild(ctx.el('path', { d: 'M16 0 q8 -8 16 0' }));
        g.appendChild(b);
      }
      const y = y0 + Math.random() * (y1 - y0);
      ctx.layers.bgFar.appendChild(g);
      g.animate([{ transform: 'translate(-140px,' + y + 'px)' }, { transform: 'translate(1340px,' + (y - 60) + 'px)' }], { duration: 11000 + Math.random() * 5000, easing: 'linear' }).finished.then(() => g.remove()).catch(() => g.remove());
    }, every || 5200));
  }
  function drift(ctx, make, every, d0, d1) {
    ctx.spawners.push(() => setInterval(() => {
      const node = make(); if (!node) return;
      const y = 140 + Math.random() * 400;
      node.animate([{ transform: 'translate(-40px,' + y + 'px) rotate(0)' }, { transform: 'translate(520px,' + (y - 30) + 'px) rotate(18deg)' }, { transform: 'translate(1260px,' + (y + 34) + 'px) rotate(46deg)' }],
        { duration: (d0 || 9000) + Math.random() * ((d1 || 13000) - (d0 || 9000)), easing: 'linear' }).finished.then(() => node.remove()).catch(() => node.remove());
    }, every));
  }

  /* 通用植被（按调色板画：树/灌木/石/花/草/碎石） */
  function vegetation(ctx, o) {
    const T = (o.trees || []);
    const SP = VAR.spread || 1;
    const sx = function (x) { return 600 + (x - 600) * SP; };
    T.slice(0, Math.max(1, Math.round(T.length * (VAR.treeN || 1)))).forEach(function (a) {
      tree(ctx, sx(a[0]) + rj(52), a[1] + rj(12), a[2] * (.9 + Math.random() * .22) * VAR.treeS, o.treePal);
    });
    /* 档位 >1 时补种几棵，让「密林」档更密 */
    if ((VAR.treeN || 1) > 1.2 && T.length) {
      for (let i = 0; i < 3; i++) {
        const pick = T[Math.floor(Math.random() * T.length)];
        tree(ctx, 40 + Math.random() * 1120, pick[1] + rj(16), pick[2] * (.55 + Math.random() * .3), o.treePal);
      }
    }
    (function () {
      const B = (o.bushes || []), bn = VAR.bushN || 1;
      B.slice(0, Math.max(1, Math.round(B.length * Math.min(1, bn)))).forEach(function (a) {
        bush(ctx, sx(a[0]) + rj(64), a[1] + rj(14), a[2] * (.86 + Math.random() * .28), o.bushPal);
      });
      if (bn > 1.2) {
        for (let i = 0; i < Math.round(B.length * (bn - 1)); i++) {
          const pick = B[Math.floor(Math.random() * B.length)] || [300, 580, .8];
          bush(ctx, 30 + Math.random() * 1140, pick[1] + rj(20), pick[2] * (.6 + Math.random() * .5), o.bushPal);
        }
      }
    })();
    (o.rocks || []).forEach(([x, y, s]) => rock(ctx, sx(x) + rj(80), y + rj(12), s * (.85 + Math.random() * .3), o.rockPal));
    if (o.flowerTiers) flowers(ctx, o.flowerTiers);
    if (o.grass) grassTufts(ctx, o.grass.n, o.grass.cols, o.grass.y0, o.grass.y1);
    if (o.pebbles) pebbles(ctx, o.pebbles, o.pebblePal);
    if (o.foreground) foreground(ctx, o.foreground);
    extras(ctx, {
      rock: o.rockPal && o.rockPal.body, rockHi: o.rockPal && o.rockPal.hi, rockDark: o.rockPal && o.rockPal.shadow,
      wood: o.wood || '#a8794a', woodLit: o.woodLit || '#c99a66',
      flower: ['#ff8fb3', '#ffd15c', '#c79cff', '#7fd6ff']
    });
  }

  /* ==================== 白天草地 ==================== */
  function day(ctx, variant) {
    VAR = PROFILES[(((variant | 0) % 3) + 3) % 3];
    base(ctx, { warm: '#ffe0a8', cool: '#7fb0d8', vig: '#22331f', dot: '#fffbe8', stroke: '#ffffff', spark: '#fff8d0', bokeh: 130 });
    const soft8 = blur(ctx, 8), soft20 = blur(ctx, 20);
    skyBands(ctx, ['#a9dbf7', '#c6e8fa', '#dff3fb', '#eef9ec', '#f8f6e0'], 0, 420);
    ctx.layers.bgFar.appendChild(ctx.el('ellipse', { cx: 240, cy: 280, rx: 700, ry: 340, fill: rad(ctx, [[0, '#ffe9b8', .85], [55, '#ffe0a0', .35], [100, '#ffe0a0', 0]]) }));
    ctx.layers.bgFar.appendChild(ctx.el('circle', { cx: 205, cy: 118, r: 62, fill: '#fff6cf' }));
    ctx.layers.bgFar.appendChild(ctx.el('circle', { cx: 205, cy: 118, r: 88, fill: '#fff1bd', opacity: .45, filter: soft8 }));
    const rays = ctx.el('g', { opacity: .3, fill: '#ffeaa8' });
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5;
      rays.appendChild(ctx.el('path', { d: 'M205 118 L' + (205 + Math.cos(a - .09) * 300) + ' ' + (118 + Math.sin(a - .09) * 300) + ' L' + (205 + Math.cos(a + .09) * 300) + ' ' + (118 + Math.sin(a + .09) * 300) + ' Z' }));
    }
    rays.style.transformBox = 'fill-box'; rays.style.transformOrigin = 'center';
    ctx.layers.bgFar.appendChild(rays);
    ctx.anims.push({ el: rays, frames: [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], opts: { duration: 60000, iterations: Infinity, easing: 'linear' } });
    /* 云 */
    const cloudPal = { body: '#ffffff', lit: '#ffffff', shade: '#dbe9f2', shadow: '#c9dbe8' };
    [[300, 150, 1], [760, 106, .8], [1040, 200, .68], [520, 240, .55], [130, 250, .5]].forEach(([x, y, s]) => cloudBank(ctx, x, y, s, cloudPal));
    /* 远山两层 + 雪顶 + 受光边 */
    mount(ctx, {
      d: 'M-400 460 L-160 300 Q-40 244 80 322 Q190 392 300 330 Q400 274 500 344 Q600 414 700 342 Q800 274 900 348 Q1000 420 1100 342 Q1200 262 1320 348 L1600 322 L1600 620 L-400 620 Z',
      fill: lin(ctx, [[0, '#cfe6f5'], [100, '#a3c3dc']]), lit: 'M-160 300 Q-40 244 80 322', litColor: '#fff8dc', litW: 6,
      snow: [[80, 322, 52], [500, 344, 46], [900, 348, 50]]
    });
    ctx.layers.bgFar.appendChild(ctx.el('rect', { x: -400, y: 316, width: 2000, height: 130, fill: '#ffe9c4', opacity: .3, filter: soft20 }));
    mount(ctx, {
      d: 'M-400 520 L-120 386 Q20 330 160 400 Q280 458 400 398 Q520 336 640 402 Q760 468 880 400 Q1000 332 1120 400 Q1240 470 1360 404 L1600 430 L1600 700 L-400 700 Z',
      fill: lin(ctx, [[0, '#b9d7e8'], [100, '#7fa8c6']]), lit: 'M-120 386 Q20 330 160 400', litColor: '#fff6d8', litW: 5,
      snow: [[160, 400, 42], [640, 402, 40], [1120, 400, 44]]
    });
    ctx.layers.bgFar.appendChild(ctx.el('rect', { x: -400, y: 400, width: 2000, height: 120, fill: '#fff1d0', opacity: .22, filter: soft20 }));
    /* 近丘 */
    ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M-400 585 Q-100 512 200 546 Q520 582 820 540 Q1100 502 1400 546 L1600 560 L1600 900 L-400 900 Z', fill: lin(ctx, [[0, '#c3e0a0'], [100, '#8fc06a']]) }));
    ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M-400 620 Q200 560 620 584 Q1000 606 1600 570 L1600 900 L-400 900 Z', fill: lin(ctx, [[0, '#b2d78c'], [100, '#79b05a']]) }));
    /* 中景植被 */
    vegetation(ctx, {
      treePal: { trunk: '#6b4a2a', trunkLit: '#8a6440', trunkDark: '#4a3220', c1: '#4f9650', c2: '#5aa85c', c3: '#6cbb6a', c4: '#7fcc7b', hi: '#b2e89a', dark: '#357a3c', shadow: '#2f6b4a' },
      bushPal: { c1: '#4e8a4a', c2: '#69a95e', c3: '#7fbb6c', hi: '#a6dc88', shadow: '#2f6b4a' },
      rockPal: { body: '#b3bfc4', hi: '#e2ebee', dark: '#8b9aa2', shadow: '#5f7a5a' },
      trees: [[74, 528, .95], [1134, 520, 1.0], [300, 508, .8], [1010, 512, .75], [560, 500, .6], [860, 496, .55]],
      bushes: [[100, 566, 1], [420, 574, .85], [860, 566, .95], [1120, 576, .8], [250, 582, .7], [700, 580, .65], [1240, 574, .7]],
      rocks: [[560, 574, 1], [980, 582, .85], [220, 586, .7], [780, 592, .55], [1180, 590, .6]],
      pebbles: 16,
      pebblePal: ['#b9c6cf', '#a6b4bf', '#c9d5dd'],
      flowerTiers: [
        { n: 44, y0: 528, y1: 566, s: .8, cols: ['#ffd9e6', '#ffe9a8', '#dfe4ff', '#ffd9b0'], glow: false },
        { n: 40, y0: 566, y1: 614, s: 1, cols: ['#ff8fb3', '#ffd15c', '#c79cff', '#7fd6ff', '#ff9f5c'], glow: false },
        { n: 30, y0: 614, y1: 664, s: 1.25, cols: ['#ff6b8a', '#ffb84d', '#b98cff', '#5fd0ff', '#ff8f5c', '#ffffff'], glow: true }
      ],
      grass: { n: 46, cols: ['#6faa58', '#5f9a4e', '#82bd68'], y0: 600, y1: 668 },
      foreground: ['#2f6b3a', '#3a7d44', '#46894e']
    });
    fence(ctx, 640, 900, 566, .9, { wood: '#a8794a', lit: '#c99a66', rail: '#96683c' });
    /* 风车 */
    const wm = ctx.el('g', { transform: 'translate(1058,436)' });
    wm.appendChild(ctx.el('path', { d: 'M-18 0 L18 0 L11 -78 L-11 -78 Z', fill: '#e8dcc6' }));
    wm.appendChild(ctx.el('path', { d: 'M-4 0 L18 0 L11 -78 L-1 -78 Z', fill: '#c9b79a', opacity: .55 }));
    wm.appendChild(ctx.el('path', { d: 'M-11 -78 L11 -78 L8 -96 L-8 -96 Z', fill: '#8a5a3a' }));
    wm.appendChild(ctx.el('rect', { x: -5, y: -20, width: 10, height: 20, rx: 2, fill: '#7a5636' }));
    const blades = ctx.el('g', { transform: 'translate(0,-88)' });
    for (let a = 0; a < 360; a += 90) {
      const b = ctx.el('g', { transform: 'rotate(' + a + ')' });
      b.appendChild(ctx.el('rect', { x: -3.4, y: -60, width: 6.8, height: 58, rx: 3, fill: '#f4ead6' }));
      b.appendChild(ctx.el('rect', { x: 1, y: -58, width: 11, height: 26, rx: 2, fill: '#e2d2b2', opacity: .85 }));
      b.appendChild(ctx.el('rect', { x: -3.4, y: -60, width: 6.8, height: 8, rx: 2, fill: '#cbb896' }));
      blades.appendChild(b);
    }
    wm.appendChild(blades);
    wm.appendChild(ctx.el('circle', { cx: 0, cy: -88, r: 5.6, fill: '#7a5636' }));
    ctx.layers.bgMid.appendChild(wm);
    blades.style.transformBox = 'fill-box'; blades.style.transformOrigin = 'center';
    ctx.anims.push({ el: blades, frames: [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], opts: { duration: 11000, iterations: Infinity, easing: 'linear' } });
    /* 小羊两只 */
    [[150, 606, .92], [498, 614, .78]].forEach(([x, y, s], i) => {
      const sh = ctx.el('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' });
      sh.appendChild(ctx.el('ellipse', { cx: 4, cy: 18, rx: 30, ry: 8, fill: '#2f6b4a', opacity: .2 }));
      [[0, 0, 28, 19, '#f7f7f2'], [-14, -6, 15, 12, '#ffffff'], [12, -4, 13, 11, '#f2f2ea']].forEach(([dx, dy, rx, ry, c]) => sh.appendChild(ctx.el('ellipse', { cx: dx, cy: dy, rx, ry, fill: c })));
      sh.appendChild(ctx.el('circle', { cx: 24, cy: -10, r: 11, fill: '#e9e4d8' }));
      sh.appendChild(ctx.el('circle', { cx: 27, cy: -12, r: 2.2, fill: '#333' }));
      sh.appendChild(ctx.el('path', { d: 'M30 -16 q6 -4 8 2', fill: 'none', stroke: '#c9c2b2', 'stroke-width': 2 }));
      sh.appendChild(ctx.el('rect', { x: -14, y: 14, width: 5, height: 12, rx: 2, fill: '#5a4a3a' }));
      sh.appendChild(ctx.el('rect', { x: 8, y: 14, width: 5, height: 12, rx: 2, fill: '#5a4a3a' }));
      ctx.layers.bgMid.appendChild(sh);
      ctx.anims.push({ el: sh, frames: [{ transform: 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')' }, { transform: 'translate(' + x + 'px,' + (y - 4) + 'px) scale(' + s + ')' }, { transform: 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')' }], opts: { duration: 2400 + i * 500, iterations: Infinity, easing: 'ease-in-out' } });
    });
    birdFlock(ctx, '#4a6b58', 120, 250, 5400);
    butterflies(ctx, 5, ['#ffb3c8', '#ffe066', '#c9b0ff'], 380, 560);
    glows(ctx, 6, '#fff6c0', 380, 560, 1.6);
    drift(ctx, () => {
      const d = ctx.el('g', { opacity: .9 });
      d.appendChild(ctx.el('circle', { cx: 0, cy: 0, r: 2.4, fill: '#ffffff' }));
      for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; d.appendChild(ctx.el('path', { d: 'M0 0 L' + (Math.cos(a) * 7) + ' ' + (Math.sin(a) * 7), stroke: '#ffffff', 'stroke-width': 1.2, opacity: .85 })); }
      ctx.layers.ambient.appendChild(d); return d;
    }, 1300, 9000, 13000);
  }

  /* ==================== 晚霞 ==================== */
  function dusk(ctx, variant) {
    VAR = PROFILES[(((variant | 0) % 3) + 3) % 3];
    base(ctx, { warm: '#ffb877', cool: '#7a5fa8', vig: '#3a2440', dot: '#ffe6c0', stroke: '#ffd9b0', spark: '#ffd9a0', bokeh: 140 });
    const soft8 = blur(ctx, 8), soft20 = blur(ctx, 20);
    skyBands(ctx, ['#5f7fc4', '#8f86b8', '#c98fa4', '#eda98a', '#ffcfa0'], 0, 430);
    ctx.layers.bgFar.appendChild(ctx.el('ellipse', { cx: 940, cy: 300, rx: 760, ry: 380, fill: rad(ctx, [[0, '#ffd6a0', .9], [50, '#ffb37a', .4], [100, '#ff9e6e', 0]]) }));
    ctx.layers.bgFar.appendChild(ctx.el('circle', { cx: 942, cy: 252, r: 66, fill: '#fff0c8', filter: soft8 }));
    ctx.layers.bgFar.appendChild(ctx.el('circle', { cx: 942, cy: 252, r: 104, fill: '#ffd9a0', opacity: .4, filter: soft20 }));
    const bank = { body: '#ffd0b0', lit: '#ffe6c8', shade: '#e0a48c', shadow: '#c88a74' };
    [[380, 200, 1], [700, 290, .8], [180, 320, .65], [1040, 180, .7], [560, 120, .6]].forEach(([x, y, s]) => cloudBank(ctx, x, y, s, bank));
    mount(ctx, {
      d: 'M-400 470 L-120 340 Q40 286 200 356 Q340 418 480 356 Q620 294 760 358 Q900 422 1040 356 Q1180 292 1320 360 L1600 400 L1600 700 L-400 700 Z',
      fill: lin(ctx, [[0, '#96789f'], [100, '#6b5478']]), lit: 'M-120 340 Q40 286 200 356', litColor: '#ffd6a8', litW: 6,
      snow: []
    });
    ctx.layers.bgFar.appendChild(ctx.el('rect', { x: -400, y: 330, width: 2000, height: 130, fill: '#ffc9a0', opacity: .32, filter: soft20 }));
    ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M-400 560 Q-60 486 260 520 Q600 556 900 514 Q1180 478 1440 522 L1600 540 L1600 900 L-400 900 Z', fill: lin(ctx, [[0, '#6a4f6e'], [100, '#42314a']]) }));
    /* 远城 */
    const town = ctx.el('g');
    for (let i = 0; i < 26; i++) {
      const x = 140 + i * 42, h = 20 + Math.random() * 40, y = 486;
      town.appendChild(ctx.el('rect', { x, y: y - h, width: 34, height: h, fill: '#4b3a52' }));
      for (let k = 0; k < 3; k++) if (Math.random() > .35) town.appendChild(ctx.el('circle', { cx: x + 8 + k * 9, cy: y - h + 10 + (k % 2) * 12, r: 2.2, fill: '#ffe9a8', opacity: .8 }));
    }
    ctx.layers.bgMid.appendChild(town);
    ctx.layers.bgMid.appendChild(ctx.el('rect', { x: -400, y: 470, width: 2000, height: 120, fill: '#ffb98a', opacity: .18, filter: soft20 }));
    vegetation(ctx, {
      treePal: { trunk: '#3b2a34', trunkLit: '#4b3742', trunkDark: '#2a1d26', c1: '#3f2c3a', c2: '#4a3442', c3: '#553c4b', c4: '#604656', hi: '#8a6a7a', dark: '#2a1a24', shadow: '#2a1a24' },
      bushPal: { c1: '#3f2c3a', c2: '#4d3746', c3: '#5a4150', hi: '#7a5a68', shadow: '#2a1a24' },
      rockPal: { body: '#6b5a6a', hi: '#8f7a88', dark: '#4e3f4c', shadow: '#33262e' },
      trees: [[90, 540, 1], [1110, 534, .95], [330, 516, .7], [860, 508, .6], [520, 500, .55], [1240, 512, .5]],
      bushes: [[220, 560, .9], [980, 566, .8], [640, 570, .7], [1240, 562, .75]],
      rocks: [[420, 580, .8], [1100, 584, .7]],
      pebbles: 10,
      pebblePal: ['#6b5a68', '#7d6a78', '#8f7c88'],
      flowerTiers: [
        { n: 46, y0: 560, y1: 610, s: .85, cols: ['#ffb37a', '#ff8f6e', '#ffd6a0'], glow: false },
        { n: 34, y0: 610, y1: 668, s: 1.1, cols: ['#ffb37a', '#ff8f6e', '#ffe0b8'], glow: true }
      ],
      grass: { n: 30, cols: ['#6b5a4a', '#7d6a56', '#8f7c62'], y0: 606, y1: 668 },
      foreground: ['#3a2438', '#4a2f44', '#563a4e']
    });
    birdFlock(ctx, '#4a3340', 140, 280, 6200);
    glows(ctx, 10, '#ffe9a8', 360, 600, 2.2);
    drift(ctx, () => {
      const p = ctx.el('path', { d: 'M0 0 q7 -6 13 0 q6 -6 13 0', fill: 'none', stroke: '#ffb37a', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .85 });
      ctx.layers.ambient.appendChild(p); return p;
    }, 900, 9000, 12000);
  }

  /* ==================== 夜空 ==================== */
  function night(ctx, variant) {
    VAR = PROFILES[(((variant | 0) % 3) + 3) % 3];
    base(ctx, { warm: '#4a5a9a', cool: '#16264a', vig: '#080f1e', dot: '#dfe8ff', stroke: '#9fb8e8', spark: '#dfe8ff', bokeh: 150 });
    const soft8 = blur(ctx, 8), soft20 = blur(ctx, 20);
    skyBands(ctx, ['#070f24', '#0b1730', '#102043', '#16294a'], 0, 440);
    ctx.layers.bgFar.appendChild(ctx.el('ellipse', { cx: 420, cy: 110, rx: 640, ry: 150, fill: rad(ctx, [[0, '#8fa4ff', .26], [100, '#8fa4ff', 0]]), transform: 'rotate(-12 420 110)' }));
    ctx.layers.bgFar.appendChild(ctx.el('ellipse', { cx: 930 + (VAR.cDx * .8), cy: 140 + (VAR.cDy * .55), rx: 460, ry: 340, fill: rad(ctx, [[0, '#fff8d0', .5], [55, '#cfd8ff', .18], [100, '#8fa4ff', 0]]) }));
    const MX = 930 + (VAR.cDx * .8), MY = 140 + (VAR.cDy * .55);
    ctx.layers.bgFar.appendChild(ctx.el('circle', { cx: MX, cy: MY, r: 62, fill: '#fdf6d8' }));
    ctx.layers.bgFar.appendChild(ctx.el('circle', { cx: MX - 18, cy: MY - 12, r: 10, fill: '#e7dcb4', opacity: .55 }));
    ctx.layers.bgFar.appendChild(ctx.el('circle', { cx: MX + 20, cy: MY + 18, r: 7, fill: '#e7dcb4', opacity: .45 }));
    /* 星星（大小两层） */
    const stars = ctx.el('g');
    for (let i = 0; i < 110; i++) stars.appendChild(ctx.el('circle', { cx: Math.random() * W, cy: Math.random() * 400, r: .6 + Math.random() * 1.5, fill: '#ffffff', opacity: (.3 + Math.random() * .7).toFixed(2) }));
    for (let i = 0; i < 14; i++) stars.appendChild(ctx.el('circle', { cx: Math.random() * W, cy: Math.random() * 380, r: 2 + Math.random() * 1.4, fill: '#eaf2ff', opacity: .95 }));
    ctx.layers.bgFar.appendChild(stars);
    /* 山两层 */
    mount(ctx, { d: 'M-400 470 L-160 348 Q0 296 160 362 Q300 420 440 362 Q580 304 720 366 Q860 428 1000 366 Q1140 306 1280 368 L1600 396 L1600 700 L-400 700 Z', fill: lin(ctx, [[0, '#243a5a'], [100, '#16263e']]), lit: 'M-160 348 Q0 296 160 362', litColor: '#8fa8d8', litW: 4 });
    ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M-400 566 Q-60 496 260 528 Q600 562 900 522 Q1180 488 1440 528 L1600 548 L1600 900 L-400 900 Z', fill: lin(ctx, [[0, '#1b2c46'], [100, '#0c1726']]) }));
    ctx.layers.bgMid.appendChild(ctx.el('rect', { x: -400, y: 430, width: 2000, height: 140, fill: '#5a78b0', opacity: .16, filter: soft20 }));
    /* 小屋 */
    const house = ctx.el('g', { transform: 'translate(772,542)' });
    house.appendChild(ctx.el('path', { d: 'M-44 0 L44 0 L44 -48 L0 -80 L-44 -48 Z', fill: '#1a2740' }));
    house.appendChild(ctx.el('path', { d: 'M-50 -46 L0 -82 L50 -46 L42 -38 L0 -70 L-42 -38 Z', fill: '#0e1728' }));
    house.appendChild(ctx.el('rect', { x: -15, y: -36, width: 28, height: 24, rx: 3, fill: '#ffd98a' }));
    house.appendChild(ctx.el('rect', { x: -15, y: -36, width: 28, height: 24, rx: 3, fill: 'none', stroke: '#8a6a3a', 'stroke-width': 2 }));
    house.appendChild(ctx.el('circle', { cx: 0, cy: -24, r: 40, fill: rad(ctx, [[0, '#ffd98a', .45], [100, '#ffd98a', 0]]), filter: soft8 }));
    house.appendChild(ctx.el('rect', { x: 20, y: -70, width: 9, height: 18, rx: 2, fill: '#2a3348' }));
    ctx.layers.bgMid.appendChild(house);
    /* 猫头鹰 */
    const owl = ctx.el('g', { transform: 'translate(286,432)' });
    owl.appendChild(ctx.el('path', { d: 'M-44 2 Q-32 -22 0 -22 Q32 -22 44 2', fill: 'none', stroke: '#0e1728', 'stroke-width': 8, 'stroke-linecap': 'round' }));
    owl.appendChild(ctx.el('ellipse', { cx: 0, cy: -32, rx: 21, ry: 25, fill: '#16263c' }));
    owl.appendChild(ctx.el('path', { d: 'M-15 -54 L-8 -66 L-1 -54 Z M15 -54 L8 -66 L1 -54 Z', fill: '#16263c' }));
    const eL = ctx.el('circle', { cx: -7.5, cy: -34, r: 4.8, fill: '#ffe9a8' });
    const eR = ctx.el('circle', { cx: 7.5, cy: -34, r: 4.8, fill: '#ffe9a8' });
    owl.appendChild(eL); owl.appendChild(eR);
    owl.appendChild(ctx.el('path', { d: 'M-4 -22 l4 6 l4 -6 Z', fill: '#c9a24a' }));
    ctx.layers.bgMid.appendChild(owl);
    ctx.anims.push({ el: eL, frames: [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.12)' }, { transform: 'scaleY(1)' }], opts: { duration: 4400, iterations: Infinity, easing: 'ease-in-out' } });
    ctx.anims.push({ el: eR, frames: [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.12)' }, { transform: 'scaleY(1)' }], opts: { duration: 4400, iterations: Infinity, easing: 'ease-in-out' } });
    vegetation(ctx, {
      treePal: { trunk: '#132033', trunkLit: '#1b2c42', trunkDark: '#0c1524', c1: '#16263c', c2: '#1a2c44', c3: '#1e334e', c4: '#223a58', hi: '#3f5f84', dark: '#0d1728', shadow: '#0a1220' },
      bushPal: { c1: '#16263c', c2: '#1b2e46', c3: '#20364f', hi: '#33506e', shadow: '#0a1220' },
      rockPal: { body: '#26364e', hi: '#3f5470', dark: '#1a2638', shadow: '#0a1220' },
      trees: [[110, 548, 1.05], [1090, 542, .95], [320, 520, .7], [900, 512, .62]],
      bushes: [[200, 578, .9], [980, 580, .85], [640, 586, .7]],
      rocks: [[420, 588, .8], [1160, 590, .7]],
      pebbles: 8,
      pebblePal: ['#26364e', '#30425c', '#3a4c68'],
      flowerTiers: [{ n: 16, y0: 596, y1: 654, s: .9, cols: ['#8fa4ff', '#c9d0ff'], core: '#ffe9a8', glow: true }],
      grass: { n: 22, cols: ['#1b2e46', '#22364f', '#2a4058'], y0: 612, y1: 664 },
      foreground: ['#0c1524', '#122033', '#182a3f']
    });
    ctx.spawners.push(() => setInterval(() => {
      const s = ctx.el('line', { x1: 0, y1: 0, x2: 96, y2: 38, stroke: '#ffffff', 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: .9 });
      ctx.layers.bgFar.appendChild(s);
      const x = 120 + Math.random() * 700, y = 40 + Math.random() * 120;
      s.animate([{ transform: 'translate(' + x + 'px,' + y + 'px)', opacity: 0 }, { transform: 'translate(' + (x + 190) + 'px,' + (y + 74) + 'px)', opacity: 1, offset: .35 }, { transform: 'translate(' + (x + 400) + 'px,' + (y + 158) + 'px)', opacity: 0 }], { duration: 1250, easing: 'ease-out' }).finished.then(() => s.remove()).catch(() => s.remove());
    }, 6500));

    /* 远处松林剪影 */
    const pines = ctx.el('g', { fill: '#0a1326', opacity: .95 });
    for (let i = 0; i < 12; i++) {
      const x = 40 + i * 96, h = 50 + Math.random() * 40, y = 520;
      pines.appendChild(ctx.el('path', { d: 'M' + (x - 26) + ' ' + y + ' L' + x + ' ' + (y - h) + ' L' + (x + 26) + ' ' + y + ' Z' }));
    }
    ctx.layers.bgMid.appendChild(pines);
    /* 雾带 */
    ctx.layers.bgMid.appendChild(ctx.el('rect', { x: -400, y: 470, width: 2000, height: 90, fill: '#8fa8d8', opacity: .12, filter: blur(ctx, 24) }));
    glows(ctx, 18, '#fff3a0', 340, 610, 2.2);
  }

  /* ==================== 森林 ==================== */
  function forest(ctx, variant) {
    VAR = PROFILES[(((variant | 0) % 3) + 3) % 3];
    base(ctx, { warm: '#d8e8a0', cool: '#4a7a6a', vig: '#16301c', dot: '#eaffb0', stroke: '#cfe8b0', spark: '#eaffb0', bokeh: 140 });
    const soft8 = blur(ctx, 8), soft20 = blur(ctx, 20);
    skyBands(ctx, ['#a9d8c8', '#c6e8d2', '#dcf0cf', '#eaf6dc'], 0, 400);
    const shafts = ctx.el('g', { filter: soft20 });
    for (let i = 0; i < 7; i++) {
      const x = 120 + i * 140;
      shafts.appendChild(ctx.el('path', { d: 'M' + x + ' 0 L' + (x + 52) + ' 0 L' + (x + 340) + ' 700 L' + (x + 170) + ' 700 Z', fill: '#fff8d0', opacity: .1 }));
    }
    ctx.layers.bgFar.appendChild(shafts);
    /* 远层树干 + 林冠 */
    const far = ctx.el('g', { opacity: .45 });
    for (let i = 0; i < 20; i++) far.appendChild(ctx.el('rect', { x: 20 + i * 62, y: 100, width: 14 + (i % 3) * 8, height: 520, rx: 7, fill: '#3d5a3f' }));
    ctx.layers.bgFar.appendChild(far);
    const canopy = ctx.el('g', { opacity: .88 });
    for (let i = 0; i < 24; i++) canopy.appendChild(ctx.el('ellipse', { cx: 40 + i * 80, cy: 46 + (i % 3) * 46, rx: 104, ry: 66, fill: i % 2 ? '#2f6b3f' : '#3a7d48' }));
    for (let i = 0; i < 10; i++) canopy.appendChild(ctx.el('ellipse', { cx: 100 + i * 120, cy: 96 + (i % 2) * 30, rx: 70, ry: 40, fill: '#276036', opacity: .7 }));
    ctx.layers.bgFar.appendChild(canopy);
    ctx.layers.bgFar.appendChild(ctx.el('rect', { x: -400, y: 300, width: 2000, height: 220, fill: '#dff4c0', opacity: .16, filter: soft20 }));
    /* 地面 */
    ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M-400 600 Q200 548 640 572 Q1000 592 1600 556 L1600 900 L-400 900 Z', fill: lin(ctx, [[0, '#6ba05a'], [100, '#3f7040']]) }));
    ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M-400 636 Q260 596 700 618 Q1060 636 1600 604 L1600 900 L-400 900 Z', fill: lin(ctx, [[0, '#5a8c4e'], [100, '#2f5a34']]) }));
    /* 近景大树两根 */
    [[86, 596, 1.35], [1128, 586, 1.25]].forEach(([x, y, s]) => {
      ctx.layers.bgMid.appendChild(ctx.el('ellipse', { cx: x + 10, cy: y + 4, rx: 54 * s, ry: 14 * s, fill: '#1e3a22', opacity: .35 }));
      ctx.layers.bgMid.appendChild(ctx.el('rect', { x: x - 24 * s, y: y - 320 * s, width: 48 * s, height: 320 * s, rx: 20 * s, fill: '#4e3a24' }));
      ctx.layers.bgMid.appendChild(ctx.el('rect', { x: x - 16 * s, y: y - 312 * s, width: 12 * s, height: 300 * s, rx: 6 * s, fill: '#6a5133', opacity: .9 }));
      ctx.layers.bgMid.appendChild(ctx.el('rect', { x: x + 8 * s, y: y - 306 * s, width: 8 * s, height: 292 * s, rx: 4 * s, fill: '#3a2b1a', opacity: .6 }));
      for (let k = 0; k < 6; k++) {
        ctx.layers.bgMid.appendChild(ctx.el('ellipse', { cx: x + (k % 2 ? 26 : -26) * s, cy: y - (160 + k * 22) * s, rx: 16 * s, ry: 6 * s, fill: '#6a5133', opacity: .55 }));
      }
    });
    /* 蕨类 + 蘑菇 + 苔藓 */
    const fern = ctx.el('g');
    [[150, 616], [420, 624], [700, 620], [980, 628], [300, 640], [860, 644], [80, 650], [560, 656], [1120, 648], [1240, 660]].forEach(([x, y]) => {
      for (let k = -4; k <= 4; k++) fern.appendChild(ctx.el('path', { d: 'M' + x + ' ' + y + ' q' + (k * 11) + ' -32 ' + (k * 19) + ' -50', fill: 'none', stroke: k % 2 ? '#4f9a4e' : '#3f8442', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .92 }));
    });
    ctx.layers.bgMid.appendChild(fern);
    const mush = ctx.el('g');
    [[250, 640], [560, 646], [860, 642], [1040, 650], [160, 656], [700, 660], [1200, 646], [430, 668]].forEach(([x, y], i) => {
      const c = ['#e05a5a', '#e08a4a', '#d05a8a'][i % 3];
      mush.appendChild(ctx.el('rect', { x: x - 3.4, y: y - 15, width: 6.8, height: 17, rx: 3, fill: '#f2ece0' }));
      mush.appendChild(ctx.el('path', { d: 'M' + (x - 15) + ' ' + (y - 15) + ' q15 -20 30 0 Z', fill: c }));
      mush.appendChild(ctx.el('path', { d: 'M' + (x - 12) + ' ' + (y - 15) + ' q12 -16 24 0 Z', fill: '#ffffff', opacity: .25 }));
      mush.appendChild(ctx.el('circle', { cx: x - 4, cy: y - 20, r: 2, fill: '#fff' }));
      mush.appendChild(ctx.el('circle', { cx: x + 5, cy: y - 22, r: 1.6, fill: '#fff' }));
    });
    ctx.layers.bgMid.appendChild(mush);
    vegetation(ctx, {
      treePal: { trunk: '#4e3a24', trunkLit: '#6a5133', trunkDark: '#33261a', c1: '#3f7d46', c2: '#4a8f4e', c3: '#5aa85c', c4: '#66b96c', hi: '#8fd08a', dark: '#2a5a30', shadow: '#1e3a22' },
      bushPal: { c1: '#3f7d46', c2: '#57a05a', c3: '#6cb868', hi: '#9ad890', shadow: '#1e3a22' },
      rockPal: { body: '#7a8a72', hi: '#a4b49c', dark: '#5a6a54', shadow: '#2f4a34' },
      trees: [[300, 528, .8], [1010, 520, .75], [560, 508, .6], [860, 500, .55], [700, 496, .5], [1200, 504, .45]],
      bushes: [[240, 590, .95], [520, 598, .85], [820, 594, .9], [1160, 600, .8], [640, 610, .7], [140, 612, .75], [980, 614, .7], [380, 620, .6]],
      rocks: [[380, 606, .8], [720, 614, .7], [1020, 610, .75]],
      pebbles: 12,
      pebblePal: ['#7a8a72', '#8a9a80', '#9aa890'],
      flowerTiers: [
        { n: 26, y0: 592, y1: 632, s: .85, cols: ['#ffd15c', '#c79cff', '#ff8fb3'], glow: false },
        { n: 18, y0: 632, y1: 668, s: 1.05, cols: ['#ffd15c', '#e8ffb0', '#ffb3c8'], glow: true }
      ],
      grass: { n: 34, cols: ['#4e8a44', '#62a052', '#7ab868'], y0: 610, y1: 670 },
      foreground: ['#1e3a22', '#26482c', '#2f5a36']
    });
    butterflies(ctx, 4, ['#ffe066', '#ffb3c8'], 360, 560);
    glows(ctx, 14, '#eaffb0', 340, 610, 2);
    drift(ctx, () => {
      const l = ctx.el('path', { d: 'M0 0 q8 -10 16 0 q-8 10 -16 0 Z', fill: '#8fbf5a', opacity: .92 });
      ctx.layers.ambient.appendChild(l); return l;
    }, 700, 7000, 11000);
  }

  /* ==================== 海边 ==================== */
  function sea(ctx, variant) {
    VAR = PROFILES[(((variant | 0) % 3) + 3) % 3];
    base(ctx, { warm: '#ffe0a8', cool: '#3f7fa8', vig: '#20404f', dot: '#e8fbff', stroke: '#bfe8ff', spark: '#ffffff', bokeh: 150 });
    const soft8 = blur(ctx, 8), soft20 = blur(ctx, 20);
    skyBands(ctx, ['#a9d8f2', '#c9e8fa', '#e6f4fb', '#f8f0d8', '#ffe9c0'], 0, 386);
    ctx.layers.bgFar.appendChild(ctx.el('ellipse', { cx: 250, cy: 300, rx: 700, ry: 360, fill: rad(ctx, [[0, '#ffe9b0', .85], [100, '#ffe9b0', 0]]), opacity: .6 }));
    ctx.layers.bgFar.appendChild(ctx.el('circle', { cx: 250, cy: 130, r: 54, fill: '#fff6cf' }));
    const bank = { body: '#ffffff', lit: '#ffffff', shade: '#e0eef6', shadow: '#cfe2ee' };
    [[430, 130, .9], [820, 96, .75], [1060, 180, .6], [200, 210, .55]].forEach(([x, y, s]) => cloudBank(ctx, x, y, s, bank));
    /* 海面分层 */
    ctx.layers.bgMid.appendChild(ctx.el('rect', { x: -400, y: 380, width: 2000, height: 320, fill: lin(ctx, [[0, '#9fd9ea'], [40, '#5fb2d0'], [75, '#3589ae'], [100, '#256f92']]) }));
    ctx.layers.bgMid.appendChild(ctx.el('rect', { x: -400, y: 380, width: 2000, height: 26, fill: '#d8f4fc', opacity: .6, filter: soft8 }));
    /* 太阳反光 */
    const glint = ctx.el('g', { filter: soft8, fill: '#fff8d0' });
    for (let i = 0; i < 14; i++) glint.appendChild(ctx.el('rect', { x: 186 - i * 5 + Math.random() * 18, y: 390 + i * 15, width: 96 + i * 14, height: 4, rx: 2, opacity: .55 - i * .032 }));
    ctx.layers.bgMid.appendChild(glint);
    /* 浪花四层 */
    const WAVES = VAR.mSy > 1 ? 6 : (VAR.mSy < .8 ? 3 : 4);
    for (let layer = 0; layer < WAVES; layer++) {
      const g = ctx.el('g', { fill: 'none', stroke: layer < 2 ? '#eaffff' : '#bfe8f4', 'stroke-width': 3 - layer * .4, 'stroke-linecap': 'round', opacity: .5 - layer * .08 });
      for (let i = 0; i < 12; i++) {
        const y = 410 + layer * 46 + i * 12, w = 60 + Math.random() * 130, x = Math.random() * 1100;
        g.appendChild(ctx.el('path', { d: 'M' + x + ' ' + y + ' q' + (w / 2) + ' -9 ' + w + ' 0' }));
      }
      ctx.layers.bgMid.appendChild(g);
    }
    /* 帆船 */
    const boat = ctx.el('g', { transform: 'translate(772,392)' });
    boat.appendChild(ctx.el('ellipse', { cx: 0, cy: 20, rx: 46, ry: 8, fill: '#1e5a78', opacity: .4 }));
    boat.appendChild(ctx.el('path', { d: 'M-42 0 L42 0 L27 19 L-27 19 Z', fill: '#f2e6cf' }));
    boat.appendChild(ctx.el('path', { d: 'M-42 0 L42 0 L38 6 L-38 6 Z', fill: '#d8c8a8' }));
    boat.appendChild(ctx.el('rect', { x: -2, y: -58, width: 4.4, height: 58, rx: 2, fill: '#8a6440' }));
    boat.appendChild(ctx.el('path', { d: 'M4 -54 L4 -8 L42 -8 Z', fill: '#ffffff' }));
    boat.appendChild(ctx.el('path', { d: 'M4 -54 L4 -8 L26 -8 Z', fill: '#f4f8ff' }));
    boat.appendChild(ctx.el('path', { d: 'M-4 -46 L-4 -8 L-34 -8 Z', fill: '#ffd9b0' }));
    boat.appendChild(ctx.el('path', { d: 'M-4 -46 L-4 -8 L-22 -8 Z', fill: '#ffe9c8' }));
    ctx.layers.bgMid.appendChild(boat);
    ctx.anims.push({ el: boat, frames: [{ transform: 'translate(772px,392px) rotate(-2.2deg)' }, { transform: 'translate(772px,387px) rotate(2.2deg)' }, { transform: 'translate(772px,392px) rotate(-2.2deg)' }], opts: { duration: 3600, iterations: Infinity, easing: 'ease-in-out' } });
    /* 沙滩三层 + 贝壳星鱼 */
    ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M-400 630 Q200 580 620 600 Q980 616 1600 588 L1600 900 L-400 900 Z', fill: lin(ctx, [[0, '#f8e8c4'], [100, '#e6caa0']]) }));
    ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M-400 660 Q260 618 700 638 Q1060 654 1600 626 L1600 900 L-400 900 Z', fill: lin(ctx, [[0, '#efd8ae'], [100, '#d8b88a']]) }));
    const shell = ctx.el('g');
    [[240, 646, 1], [430, 660, .8], [880, 652, .9], [1100, 664, .75], [660, 672, .7], [150, 682, .65], [340, 690, .6], [780, 688, .7], [1240, 668, .6], [960, 676, .65], [520, 664, .55], [1140, 692, .5], [80, 664, .6], [600, 696, .55]].forEach(([x, y, s]) => {
      shell.appendChild(ctx.el('path', { d: 'M' + (x - 15 * s) + ' ' + y + ' q' + (15 * s) + ' -21 ' + (30 * s) + ' 0 Z', fill: '#ffd9e6' }));
      shell.appendChild(ctx.el('path', { d: 'M' + (x - 9 * s) + ' ' + y + ' q' + (9 * s) + ' -15 ' + (18 * s) + ' 0', fill: 'none', stroke: '#e8a0b8', 'stroke-width': 2 }));
    });
    [[520, 686, 1], [980, 690, .8]].forEach(([x, y, s]) => {
      for (let k = 0; k < 5; k++) {
        const a = k * Math.PI * 2 / 5 - Math.PI / 2;
        shell.appendChild(ctx.el('ellipse', { cx: x + Math.cos(a) * 10 * s, cy: y + Math.sin(a) * 10 * s, rx: 5 * s, ry: 9 * s, fill: '#ff9f5c', transform: 'rotate(' + (a * 180 / Math.PI + 90) + ' ' + (x + Math.cos(a) * 10 * s) + ' ' + (y + Math.sin(a) * 10 * s) + ')' }));
      }
      shell.appendChild(ctx.el('circle', { cx: x, cy: y, r: 5 * s, fill: '#ffd15c' }));
    });
    ctx.layers.bgMid.appendChild(shell);
    pebbles(ctx, 44, ['#c9b79a', '#b8a68a', '#d8c8a8', '#a89878']);
    grassTufts(ctx, 26, ['#8fa86a', '#9fb878', '#7f9a5e'], 636, 694);
    birdFlock(ctx, '#ffffff', 110, 230, 4800);
    drift(ctx, () => {
      const p = ctx.el('path', { d: 'M0 0 q7 -6 13 0 q6 -6 13 0', fill: 'none', stroke: '#bfe8ff', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .85 });
      ctx.layers.ambient.appendChild(p); return p;
    }, 1100, 9000, 13000);

    /* 远岛 */
    const isles = ctx.el('g', { opacity: .8 });
    [[180, 384, 130, 34], [520, 388, 90, 22], [980, 386, 150, 30]].forEach(([x, y, w, h]) => {
      isles.appendChild(ctx.el('path', { d: 'M' + (x - w / 2) + ' ' + y + ' Q' + x + ' ' + (y - h) + ' ' + (x + w / 2) + ' ' + y + ' Z', fill: '#4f7f7a', opacity: .75 }));
      isles.appendChild(ctx.el('path', { d: 'M' + (x - w / 2) + ' ' + y + ' Q' + x + ' ' + (y - h * .55) + ' ' + (x + w / 2) + ' ' + y + ' Z', fill: '#6a9a8e', opacity: .6 }));
    });
    ctx.layers.bgMid.appendChild(isles);
    /* 远处小帆船 */
    const FARBOATS = VAR.mSy > 1 ? [[360, 372, .5], [640, 378, .4], [1080, 370, .45], [180, 366, .34], [900, 364, .3]] : (VAR.mSy < .8 ? [[640, 372, .48]] : [[360, 372, .5], [640, 378, .4], [1080, 370, .45]]);
    FARBOATS.forEach(([x, y, s]) => {
      const b = ctx.el('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' });
      b.appendChild(ctx.el('path', { d: 'M-26 0 L26 0 L16 12 L-16 12 Z', fill: '#f8f0e0' }));
      b.appendChild(ctx.el('path', { d: 'M0 -4 L0 -46 L26 -4 Z', fill: '#ffffff' }));
      b.appendChild(ctx.el('path', { d: 'M0 -4 L0 -40 L-22 -4 Z', fill: '#ffe9c8' }));
      ctx.layers.bgMid.appendChild(b);
    });
    /* 再加两层浪 */
    for (let layer = 0; layer < 2; layer++) {
      const g = ctx.el('g', { fill: 'none', stroke: '#eaffff', 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: .34 });
      for (let i = 0; i < 16; i++) {
        const y = 430 + layer * 30 + i * 9, w = 40 + Math.random() * 90, x = Math.random() * 1120;
        g.appendChild(ctx.el('path', { d: 'M' + x + ' ' + y + ' q' + (w / 2) + ' -7 ' + w + ' 0' }));
      }
      ctx.layers.bgMid.appendChild(g);
    }
    /* 岸边泡沫点 */
    const foam = ctx.el('g');
    for (let i = 0; i < 130; i++) {
      const x = Math.random() * W, y = 610 + Math.random() * 58, r = 1.2 + Math.random() * 3.4;
      foam.appendChild(ctx.el('circle', { cx: x, cy: y, r: r, fill: '#ffffff', opacity: .55 + Math.random() * .35 }));
    }
    ctx.layers.bgMid.appendChild(foam);
    /* 浮木 */
    [[300, 668, .9], [900, 676, .75]].forEach(([x, y, s]) => {
      ctx.layers.bgMid.appendChild(ctx.el('ellipse', { cx: x + 6, cy: y + 6, rx: 44 * s, ry: 8 * s, fill: '#8a6f4a', opacity: .3 }));
      ctx.layers.bgMid.appendChild(ctx.el('rect', { x: x - 44 * s, y: y - 9 * s, width: 88 * s, height: 18 * s, rx: 9 * s, fill: '#a6825a' }));
      ctx.layers.bgMid.appendChild(ctx.el('rect', { x: x - 40 * s, y: y - 7 * s, width: 78 * s, height: 6 * s, rx: 3 * s, fill: '#c19a6a', opacity: .85 }));
      ctx.layers.bgMid.appendChild(ctx.el('ellipse', { cx: x + 44 * s, cy: y, rx: 6 * s, ry: 9 * s, fill: '#8f6f4a' }));
    });
    /* 沙滩高光条纹 */
    const sandLines = ctx.el('g', { stroke: '#fff6d8', 'stroke-width': 2.6, 'stroke-linecap': 'round', opacity: .3 });
    for (let i = 0; i < 14; i++) {
      const y = 644 + i * 8, w = 80 + Math.random() * 220, x = Math.random() * 1000;
      sandLines.appendChild(ctx.el('path', { d: 'M' + x + ' ' + y + ' q' + (w / 2) + ' -4 ' + w + ' 0' }));
    }
    ctx.layers.bgMid.appendChild(sandLines);
    extras(ctx, { rock: '#c9b79a', rockHi: '#e8d8b8', rockDark: '#8f7a5a', wood: '#b08a5a', woodLit: '#d0aa78', flower: ['#ffd9e6', '#ffe9a8'] });
    glows(ctx, 10, '#eaffff', 360, 600, 1.8);
  }

  /* ==================== 雪地 ==================== */
  function snow(ctx, variant) {
    VAR = PROFILES[(((variant | 0) % 3) + 3) % 3];
    base(ctx, { warm: '#ffffff', cool: '#7fa8c8', vig: '#2a4454', dot: '#ffffff', stroke: '#dceaf8', spark: '#ffffff', bokeh: 160 });
    const soft8 = blur(ctx, 8), soft20 = blur(ctx, 20);
    skyBands(ctx, ['#cfe4f6', '#dcecf8', '#eaf4fb', '#f6fbff'], 0, 400);
    ctx.layers.bgFar.appendChild(ctx.el('ellipse', { cx: 960, cy: 150, rx: 460, ry: 280, fill: rad(ctx, [[0, '#ffffff', .9], [100, '#ffffff', 0]]) }));
    ctx.layers.bgFar.appendChild(ctx.el('circle', { cx: 960, cy: 150, r: 44, fill: '#ffffff' }));
    const bank = { body: '#ffffff', lit: '#ffffff', shade: '#d8e8f4', shadow: '#c8dcec' };
    [[300, 140, .9], [700, 110, .7], [1100, 190, .6]].forEach(([x, y, s]) => cloudBank(ctx, x, y, s, bank));
    mount(ctx, { d: 'M-400 460 L-140 344 Q20 300 180 356 Q320 406 460 354 Q600 302 740 358 Q880 414 1020 356 Q1160 300 1300 358 L1600 392 L1600 700 L-400 700 Z', fill: lin(ctx, [[0, '#f4faff'], [100, '#cfe0ec']]), lit: 'M-140 344 Q20 300 180 356', litColor: '#ffffff', litW: 6, snow: [[180, 356, 46], [740, 358, 42]] });
    ctx.layers.bgFar.appendChild(ctx.el('rect', { x: -400, y: 320, width: 2000, height: 140, fill: '#ffffff', opacity: .28, filter: soft20 }));
    /* 雪坡阴影 */
    ctx.layers.bgFar.appendChild(ctx.el('path', { d: 'M-400 480 Q120 424 500 458 Q880 492 1600 450 L1600 580 L-400 580 Z', fill: '#b7cee0', opacity: .5, filter: soft20 }));
    ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M-400 600 Q180 536 620 560 Q1000 580 1600 546 L1600 900 L-400 900 Z', fill: lin(ctx, [[0, '#ffffff'], [100, '#dbe9f4']]) }));
    ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M-400 648 Q240 596 700 620 Q1080 640 1600 604 L1600 900 L-400 900 Z', fill: lin(ctx, [[0, '#f2f9ff'], [100, '#c9dcec']]) }));
    /* 雪堆 */
    [[180, 628, 1], [520, 644, .8], [980, 634, .9], [1240, 640, .7], [86, 650, .75], [360, 660, .7], [760, 656, .8], [1100, 668, .65], [620, 674, .6], [1320, 656, .6]].forEach(([x, y, s]) => {
      ctx.layers.bgMid.appendChild(ctx.el('ellipse', { cx: x, cy: y, rx: 74 * s, ry: 27 * s, fill: '#ffffff' }));
      ctx.layers.bgMid.appendChild(ctx.el('ellipse', { cx: x + 14 * s, cy: y + 7 * s, rx: 50 * s, ry: 14 * s, fill: '#c9deee', opacity: .75 }));
      ctx.layers.bgMid.appendChild(ctx.el('ellipse', { cx: x - 16 * s, cy: y - 8 * s, rx: 34 * s, ry: 12 * s, fill: '#ffffff', opacity: .9 }));
    });
    /* 光秃树 + 积雪 */
    [[86, 606, 1.1], [1120, 596, 1]].forEach(([x, y, s]) => {
      ctx.layers.bgMid.appendChild(ctx.el('ellipse', { cx: x + 8, cy: y + 3, rx: 46 * s, ry: 10 * s, fill: '#9fbcd2', opacity: .45 }));
      ctx.layers.bgMid.appendChild(ctx.el('rect', { x: x - 9 * s, y: y - 196 * s, width: 18 * s, height: 196 * s, rx: 8 * s, fill: '#5b4a3a' }));
      ctx.layers.bgMid.appendChild(ctx.el('rect', { x: x - 5 * s, y: y - 190 * s, width: 5 * s, height: 188 * s, rx: 2.5 * s, fill: '#7a6550', opacity: .8 }));
      [[-48, -150], [46, -162], [-26, -196], [32, -208], [0, -232], [-60, -120], [58, -128]].forEach(([dx, dy]) => {
        ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M' + x + ' ' + (y + dy * s) + ' q' + (dx * .6 * s) + ' ' + (-26 * s) + ' ' + (dx * s) + ' ' + (-8 * s), fill: 'none', stroke: '#5b4a3a', 'stroke-width': 6 * s, 'stroke-linecap': 'round' }));
        ctx.layers.bgMid.appendChild(ctx.el('ellipse', { cx: x + dx * s, cy: y + dy * s - 11 * s, rx: 18 * s, ry: 6 * s, fill: '#ffffff', opacity: .92 }));
      });
    });
    /* 雪人 */
    const man = ctx.el('g', { transform: 'translate(700,614)' });
    man.appendChild(ctx.el('ellipse', { cx: 6, cy: 30, rx: 48, ry: 14, fill: '#b7cee0', opacity: .55 }));
    man.appendChild(ctx.el('circle', { cx: 0, cy: 0, r: 37, fill: '#ffffff' }));
    man.appendChild(ctx.el('circle', { cx: -10, cy: -6, r: 26, fill: '#f4faff', opacity: .8 }));
    man.appendChild(ctx.el('circle', { cx: 0, cy: -48, r: 26, fill: '#ffffff' }));
    man.appendChild(ctx.el('circle', { cx: -9, cy: -54, r: 3.2, fill: '#33414d' }));
    man.appendChild(ctx.el('circle', { cx: 9, cy: -54, r: 3.2, fill: '#33414d' }));
    man.appendChild(ctx.el('path', { d: 'M0 -48 l17 5 -17 5 Z', fill: '#ff9f5c' }));
    man.appendChild(ctx.el('path', { d: 'M-22 0 q22 17 44 0', fill: 'none', stroke: '#e05a5a', 'stroke-width': 7, 'stroke-linecap': 'round' }));
    man.appendChild(ctx.el('path', { d: 'M-27 -68 q27 -15 54 0 l-5 -11 q-22 -10 -44 0 Z', fill: '#e05a5a' }));
    man.appendChild(ctx.el('path', { d: 'M18 -74 q10 -14 22 -8 l-4 8 Z', fill: '#e05a5a' }));
    ctx.layers.bgMid.appendChild(man);
    vegetation(ctx, {
      treePal: { trunk: '#5b4a3a', trunkLit: '#7a6550', trunkDark: '#3f3226', c1: '#7f9aa8', c2: '#8facb8', c3: '#a0bcc6', c4: '#b2ccd4', hi: '#ffffff', dark: '#5f7a88', shadow: '#8fa8b8' },
      bushPal: { c1: '#8fa8b8', c2: '#a2bccb', c3: '#b6cede', hi: '#ffffff', shadow: '#7f9aa8' },
      rockPal: { body: '#b8c8d4', hi: '#ffffff', dark: '#8fa8b8', shadow: '#7f9aa8' },
      bushes: [[240, 616, .9], [880, 620, .8], [1160, 624, .7]],
      rocks: [[420, 640, .8], [1060, 646, .7]],
      pebbles: 34,
      pebblePal: ['#dfeaf4', '#cddeea', '#b8cce0', '#a8c0d6'],
      flowerTiers: [],
      grass: { n: 12, cols: ['#8fa8b8', '#a2bccb'], y0: 650, y1: 690 },
      foreground: ['#cfe0ee', '#dceaf6', '#eaf4fb']
    });

    /* 结冰的小水塘 */
    const pond = ctx.el('g', { transform: 'translate(420,668)' });
    pond.appendChild(ctx.el('ellipse', { cx: 0, cy: 0, rx: 150, ry: 40, fill: '#cfe4f4' }));
    pond.appendChild(ctx.el('ellipse', { cx: 0, cy: -2, rx: 142, ry: 36, fill: '#e8f4ff' }));
    pond.appendChild(ctx.el('ellipse', { cx: -30, cy: -8, rx: 62, ry: 16, fill: '#ffffff', opacity: .65 }));
    [[-60, 4, 40], [40, -6, 30], [90, 8, 26]].forEach(([dx, dy, w]) => {
      pond.appendChild(ctx.el('path', { d: 'M' + (dx - w) + ' ' + dy + ' l' + (w * .6) + ' -5 l' + (w * .5) + ' 6 l' + (w * .5) + ' -4', fill: 'none', stroke: '#b7cee0', 'stroke-width': 2.2, opacity: .8 }));
    });
    pond.appendChild(ctx.el('ellipse', { cx: 0, cy: 0, rx: 150, ry: 40, fill: 'none', stroke: '#ffffff', 'stroke-width': 5, opacity: .85 }));
    ctx.layers.bgMid.appendChild(pond);
    /* 松树四棵（枝层 + 积雪） */
    [[150, 620, .95], [1040, 612, .85], [740, 600, .7], [960, 590, .6], [300, 596, .55], [1180, 604, .6], [520, 586, .5], [880, 578, .45]].forEach(([x, y, s]) => {
      ctx.layers.bgMid.appendChild(ctx.el('ellipse', { cx: x + 6, cy: y + 4, rx: 40 * s, ry: 10 * s, fill: '#9fbcd2', opacity: .4 }));
      ctx.layers.bgMid.appendChild(ctx.el('rect', { x: x - 5 * s, y: y - 26 * s, width: 10 * s, height: 26 * s, rx: 4 * s, fill: '#5b4a3a' }));
      [[0, -30, 42], [0, -66, 34], [0, -98, 26]].forEach(([dx, dy, w]) => {
        ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M' + (x - w * s) + ' ' + (y + dy * s) + ' L' + x + ' ' + (y + (dy - 34) * s) + ' L' + (x + w * s) + ' ' + (y + dy * s) + ' Z', fill: '#3f6b52' }));
        ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M' + (x - w * s * .7) + ' ' + (y + (dy + 2) * s) + ' L' + x + ' ' + (y + (dy - 24) * s) + ' L' + (x + w * s * .7) + ' ' + (y + (dy + 2) * s) + ' Z', fill: '#4f8064' }));
        ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M' + (x - w * s * .55) + ' ' + (y + (dy + 1) * s) + ' Q' + x + ' ' + (y + (dy - 12) * s) + ' ' + (x + w * s * .55) + ' ' + (y + (dy + 1) * s) + ' Z', fill: '#ffffff', opacity: .9 }));
      });
    });
    /* 冰凌（挂在树枝下） */
    [[-48, -140], [46, -152], [-26, -186], [32, -198]].forEach(([dx, dy]) => {
      ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M' + (86 + dx) + ' ' + (606 + dy) + ' l4 16 l4 -16 Z', fill: '#dceaf8', opacity: .9 }));
    });
    /* 小动物脚印 */
    const tracks = ctx.el('g', { fill: '#b7cee0', opacity: .7 });
    for (let i = 0; i < 30; i++) {
      const x = 560 + i * 16, y = 690 + (i % 2 ? 8 : -8);
      tracks.appendChild(ctx.el('ellipse', { cx: x, cy: y, rx: 3.4, ry: 2.4 }));
      tracks.appendChild(ctx.el('ellipse', { cx: x + 6, cy: y + 2, rx: 2.6, ry: 1.8 }));
    }
    ctx.layers.bgMid.appendChild(tracks);
    /* 雪篱笆 */
    for (let i = 0; i < 7; i++) {
      const x = 860 + i * 40;
      ctx.layers.bgMid.appendChild(ctx.el('rect', { x: x, y: 590, width: 6, height: 34, rx: 3, fill: '#a89a86' }));
      ctx.layers.bgMid.appendChild(ctx.el('rect', { x: x, y: 586, width: 6, height: 6, rx: 3, fill: '#ffffff' }));
    }
    ctx.layers.bgMid.appendChild(ctx.el('rect', { x: 856, y: 600, width: 250, height: 4, rx: 2, fill: '#b8a894' }));
    drift(ctx, () => {
      const f = ctx.el('circle', { cx: 0, cy: 0, r: 1.6 + Math.random() * 3.2, fill: '#ffffff', opacity: .95 });
      ctx.layers.ambient.appendChild(f); return f;
    }, 170, 5000, 9000);
    birdFlock(ctx, '#7a93a5', 120, 210, 9000);
  }

  /* ==================== 星空 ==================== */
  function space(ctx, variant) {
    VAR = PROFILES[(((variant | 0) % 3) + 3) % 3];
    base(ctx, { warm: '#8f6bd6', cool: '#2f6fa8', vig: '#05060f', dot: '#ffffff', stroke: '#c9b8ff', spark: '#cfd8ff', bokeh: 170 });
    const soft8 = blur(ctx, 8), soft20 = blur(ctx, 20);
    skyBands(ctx, ['#05061a', '#0a0d26', '#111634', '#171c42'], 0, 460);
    ctx.layers.bgFar.appendChild(ctx.el('ellipse', { cx: 380, cy: 220, rx: 560, ry: 330, fill: rad(ctx, [[0, '#6f4bd6', .38], [55, '#3a2a8a', .2], [100, '#1a1a3a', 0]]) }));
    ctx.layers.bgFar.appendChild(ctx.el('ellipse', { cx: 920, cy: 160, rx: 500, ry: 280, fill: rad(ctx, [[0, '#2f8ad6', .32], [100, '#1a1a3a', 0]]) }));
    ctx.layers.bgFar.appendChild(ctx.el('ellipse', { cx: 620, cy: 430, rx: 660, ry: 260, fill: rad(ctx, [[0, '#d64b9a', .2], [100, '#1a1a3a', 0]]) }));
    /* 星河 */
    ctx.layers.bgFar.appendChild(ctx.el('ellipse', { cx: 600, cy: 120, rx: 760, ry: 90, fill: rad(ctx, [[0, '#e8f0ff', .18], [100, '#e8f0ff', 0]]), transform: 'rotate(-8 600 120)' }));
    const stars = ctx.el('g');
    for (let i = 0; i < 200; i++) stars.appendChild(ctx.el('circle', { cx: Math.random() * W, cy: Math.random() * 520, r: .6 + Math.random() * 1.6, fill: '#ffffff', opacity: (.25 + Math.random() * .75).toFixed(2) }));
    for (let i = 0; i < 20; i++) stars.appendChild(ctx.el('circle', { cx: Math.random() * W, cy: Math.random() * 460, r: 2 + Math.random() * 1.6, fill: ['#ffffff', '#cfe0ff', '#ffe9c0'][i % 3], opacity: .95 }));
    ctx.layers.bgFar.appendChild(stars);
    /* 星球 */
    const planet = (x, y, r, c1, c2, ring) => {
      const g = ctx.el('g');
      g.appendChild(ctx.el('circle', { cx: x, cy: y, r: r * 1.8, fill: rad(ctx, [[0, c1, .32], [100, c1, 0]]) }));
      g.appendChild(ctx.el('circle', { cx: x, cy: y, r, fill: lin(ctx, [[0, c1], [100, c2]]) }));
      g.appendChild(ctx.el('ellipse', { cx: x - r * .32, cy: y - r * .34, rx: r * .46, ry: r * .3, fill: '#ffffff', opacity: .2, filter: soft8 }));
      g.appendChild(ctx.el('ellipse', { cx: x + r * .3, cy: y + r * .3, rx: r * .5, ry: r * .34, fill: c2, opacity: .5 }));
      if (ring) g.appendChild(ctx.el('ellipse', { cx: x, cy: y + r * .12, rx: r * 1.75, ry: r * .36, fill: 'none', stroke: ring, 'stroke-width': 5, opacity: .85, transform: 'rotate(-16 ' + x + ' ' + (y + r * .12) + ')' }));
      ctx.layers.bgFar.appendChild(g);
    };
    if (VAR.mSy > 1) { planet(600, 200, 30, '#8fd0e8', '#2f6a9a', '#bfe8ff'); planet(330, 380, 16, '#ffd9a0', '#a06a3a', null); }
    planet(214, 216, 48, '#a291f0', '#4a3aa0', '#d9ccff');
    planet(1046, 268, 27, '#e0a06f', '#a05a3a', null);
    planet(430, 118, 12, '#9fe8ff', '#3a8ac6', null);
    planet(760, 90, 8, '#ffd9a0', '#d68a3a', null);
    /* 陨石 */
    const ROCKS = VAR.mSy > 1 ? 46 : (VAR.mSy < .8 ? 14 : 28);
    for (let i = 0; i < ROCKS; i++) {
      const x = 80 + Math.random() * 1040, y = 300 + Math.random() * 280, r = 4 + Math.random() * 14;
      const rg = ctx.el('g');
      rg.appendChild(ctx.el('path', { d: 'M' + (x - r) + ' ' + y + ' q' + r + ' -' + r + ' ' + (2 * r) + ' 0 q-' + r + ' ' + r + ' -' + (2 * r) + ' 0 Z', fill: '#3a3a5a' }));
      rg.appendChild(ctx.el('circle', { cx: x - r * .3, cy: y - r * .25, r: r * .32, fill: '#7a7aaa', opacity: .85 }));
      ctx.layers.bgMid.appendChild(rg);
      ctx.anims.push({ el: rg, frames: [{ transform: 'translate(0,0)' }, { transform: 'translate(7px,-11px)' }, { transform: 'translate(0,0)' }], opts: { duration: 4800 + Math.random() * 4200, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' } });
    }
    /* 卫星 */
    const sat = ctx.el('g');
    sat.appendChild(ctx.el('rect', { x: -9, y: -7, width: 18, height: 14, rx: 3, fill: '#c9d6e8' }));
    sat.appendChild(ctx.el('rect', { x: -29, y: -5, width: 18, height: 10, rx: 2, fill: '#7fd6ff' }));
    sat.appendChild(ctx.el('rect', { x: 11, y: -5, width: 18, height: 10, rx: 2, fill: '#7fd6ff' }));
    sat.appendChild(ctx.el('path', { d: 'M0 -7 L0 -16', stroke: '#c9d6e8', 'stroke-width': 2 }));
    sat.appendChild(ctx.el('circle', { cx: 0, cy: -18, r: 3, fill: '#ffffff' }));
    ctx.layers.ambient.appendChild(sat);
    ctx.anims.push({ el: sat, frames: [{ transform: 'translate(690px,300px) rotate(0deg)' }, { transform: 'translate(750px,238px) rotate(180deg)' }, { transform: 'translate(690px,300px) rotate(360deg)' }], opts: { duration: 22000, iterations: Infinity, easing: 'linear' } });
    /* 彗星 */
    ctx.spawners.push(() => setInterval(() => {
      const g = ctx.el('g');
      g.appendChild(ctx.el('path', { d: 'M0 0 L-130 -54', stroke: '#9fe8ff', 'stroke-width': 3, opacity: .8, 'stroke-linecap': 'round' }));
      g.appendChild(ctx.el('circle', { cx: 0, cy: 0, r: 5.4, fill: '#ffffff' }));
      ctx.layers.bgFar.appendChild(g);
      const x = 200 + Math.random() * 800, y = 60 + Math.random() * 150;
      g.animate([{ transform: 'translate(' + (x + 320) + 'px,' + (y - 130) + 'px)', opacity: 0 }, { transform: 'translate(' + x + 'px,' + y + 'px)', opacity: 1, offset: .45 }, { transform: 'translate(' + (x - 340) + 'px,' + (y + 140) + 'px)', opacity: 0 }], { duration: 2300, easing: 'linear' }).finished.then(() => g.remove()).catch(() => g.remove());
    }, 6200));
    glows(ctx, 12, '#cfe0ff', 340, 600, 1.6);
  }

  /* ==================== 花田 ==================== */
  function meadow(ctx, variant) {
    VAR = PROFILES[(((variant | 0) % 3) + 3) % 3];
    base(ctx, { warm: '#fff0b8', cool: '#7fb06a', vig: '#2a4224', dot: '#fff6c0', stroke: '#e8f8b0', spark: '#fff6c0', bokeh: 140 });
    const soft8 = blur(ctx, 8), soft20 = blur(ctx, 20);
    skyBands(ctx, ['#bfe8ff', '#d9f0ff', '#eef9e4', '#f8f6d8'], 0, 400);
    ctx.layers.bgFar.appendChild(ctx.el('ellipse', { cx: 240, cy: 280, rx: 700, ry: 340, fill: rad(ctx, [[0, '#fff0b8', .85], [100, '#fff0b8', 0]]), opacity: .6 }));
    ctx.layers.bgFar.appendChild(ctx.el('circle', { cx: 224, cy: 112, r: 52, fill: '#fff6cf' }));
    const bank = { body: '#ffffff', lit: '#ffffff', shade: '#e6f0d8', shadow: '#d6e4c4' };
    [[380, 140, .9], [800, 110, .7], [1080, 190, .6], [160, 220, .5]].forEach(([x, y, s]) => cloudBank(ctx, x, y, s, bank));
    mount(ctx, { d: 'M-400 470 L-120 388 Q40 344 200 402 Q340 452 480 400 Q620 348 760 404 Q900 460 1040 402 Q1180 344 1320 404 L1600 430 L1600 700 L-400 700 Z', fill: lin(ctx, [[0, '#dfeeb4'], [100, '#b0d484']]), lit: 'M-120 388 Q40 344 200 402', litColor: '#fffbe0', litW: 5 });
    ctx.layers.bgFar.appendChild(ctx.el('rect', { x: -400, y: 380, width: 2000, height: 130, fill: '#fff6c8', opacity: .26, filter: soft20 }));
    ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M-400 566 Q-60 500 260 532 Q600 566 900 526 Q1180 492 1440 532 L1600 552 L1600 900 L-400 900 Z', fill: lin(ctx, [[0, '#cfe6a0'], [100, '#a2c978']]) }));
    ctx.layers.bgMid.appendChild(ctx.el('path', { d: 'M-400 606 Q160 546 560 568 Q960 588 1600 550 L1600 900 L-400 900 Z', fill: lin(ctx, [[0, '#c6e08a'], [100, '#8fc063']]) }));
    vegetation(ctx, {
      treePal: { trunk: '#6b4a2a', trunkLit: '#8a6440', trunkDark: '#4a3220', c1: '#7fbb5a', c2: '#8fcc68', c3: '#a2dc7a', c4: '#b6e88e', hi: '#d8f8a8', dark: '#5a9a44', shadow: '#4a7a38' },
      bushPal: { c1: '#7fbb5a', c2: '#96d070', c3: '#aadc86', hi: '#d0f4a0', shadow: '#4a7a38' },
      rockPal: { body: '#bdc4b2', hi: '#e2e8da', dark: '#96a08c', shadow: '#5f7a54' },
      trees: [[70, 522, .9], [1140, 514, .85], [300, 504, .6]],
      bushes: [[180, 584, .9], [1020, 590, .85], [640, 596, .75], [1240, 588, .7]],
      rocks: [[480, 606, .75], [880, 612, .7]],
      pebbles: 12,
      pebblePal: ['#cfd6c2', '#bdc4b2', '#dfe6d2'],
      flowerTiers: [
        { n: 52, y0: 520, y1: 566, s: .75, cols: ['#ffd9e6', '#fff3b0', '#dfe4ff', '#ffd9b0'], glow: false },
        { n: 48, y0: 566, y1: 616, s: 1, cols: ['#ff8fb3', '#ffd15c', '#c79cff', '#7fd6ff', '#ff9f5c'], glow: false },
        { n: 34, y0: 616, y1: 672, s: 1.3, cols: ['#ff6b8a', '#ffb84d', '#b98cff', '#5fd0ff', '#ff8f5c', '#ffffff'], glow: true }
      ],
      grass: { n: 56, cols: ['#82bd68', '#6faa58', '#95cc78'], y0: 596, y1: 678 },
      foreground: ['#4a7a38', '#5a8c44', '#6a9e50']
    });
    /* 蜜蜂 */
    for (let i = 0; i < 4; i++) {
      const bee = ctx.el('g');
      bee.appendChild(ctx.el('ellipse', { cx: 0, cy: 0, rx: 6.4, ry: 4.6, fill: '#ffd15c' }));
      bee.appendChild(ctx.el('path', { d: 'M-2 -1 h4 M0 -3.4 v6.8', stroke: '#3a2a10', 'stroke-width': 1.7 }));
      bee.appendChild(ctx.el('ellipse', { cx: -2, cy: -6.4, rx: 6, ry: 3, fill: '#ffffff', opacity: .85 }));
      ctx.layers.ambient.appendChild(bee);
      const x0 = 180 + Math.random() * 740, y0 = 440 + Math.random() * 130;
      ctx.anims.push({ el: bee, frames: [{ transform: 'translate(' + x0 + 'px,' + y0 + 'px)' }, { transform: 'translate(' + (x0 + 96) + 'px,' + (y0 - 56) + 'px)' }, { transform: 'translate(' + (x0 + 26) + 'px,' + (y0 + 44) + 'px)' }, { transform: 'translate(' + x0 + 'px,' + y0 + 'px)' }], opts: { duration: 5800 + Math.random() * 3000, iterations: Infinity, easing: 'ease-in-out' } });
    }
    butterflies(ctx, 6, ['#ffb3c8', '#ffe066', '#c9b0ff', '#9fe8ff'], 380, 580);
    birdFlock(ctx, '#5a7a5c', 120, 230, 7000);
    drift(ctx, () => {
      const d = ctx.el('g', { opacity: .9 });
      d.appendChild(ctx.el('circle', { cx: 0, cy: 0, r: 2, fill: '#ffffff' }));
      for (let k = 0; k < 5; k++) { const a = k * Math.PI / 2.5; d.appendChild(ctx.el('path', { d: 'M0 0 L' + (Math.cos(a) * 6) + ' ' + (Math.sin(a) * 6), stroke: '#ffffff', 'stroke-width': 1.1, opacity: .85 })); }
      ctx.layers.ambient.appendChild(d); return d;
    }, 1500, 9000, 13000);
  }

  window.N0_SCENES = { day: day, dusk: dusk, night: night, forest: forest, sea: sea, snow: snow, space: space, meadow: meadow };
})();
