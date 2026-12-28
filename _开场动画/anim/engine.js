/* ============================================================
   N0 · 动画引擎（问答模式）
   固定规则：
     · 文字永远居中在屏幕正中
     · 一共 2 问 2 答：开场随机 1 问（单人）+ 收尾问句「那……怎么分解问题？」（三人一起）
     · questions 最后一条恒为收尾问句，其余各条为开场候选池
     · 回答完全固定，不可修改
   可配：角色 / 入场方式 / 背景 / 音乐 / 角色大小
   ============================================================ */
(function () {
  const NS = 'http://www.w3.org/2000/svg';

  /* —— 回答固定（不可修改） —— */
  const ANSWERS = [
    '分解问题，抓住特征。',
    '分解问题，抓住特征。',
    '分解问题，抓住特征！',
    '把大的问题，拆成简单的子问题。'
  ];

  /* —— 音乐预设 —— */
      const MUSIC = {
    bounce:   { tempo: 0.40, wave: 'square',   lead: 'triangle', chords: [[261.63,329.63,392.00,523.25],[220.00,261.63,329.63,440.00],[174.61,220.00,261.63,349.23],[196.00,246.94,293.66,392.00]] },
    cheerful: { tempo: 0.44, wave: 'triangle', lead: 'sine',     chords: [[293.66,349.23,440.00,523.25],[261.63,329.63,392.00,493.88],[220.00,261.63,329.63,440.00],[246.94,311.13,369.99,493.88]] },
    groove:   { tempo: 0.38, wave: 'square',   lead: 'triangle', chords: [[261.63,329.63,392.00,493.88],[196.00,246.94,293.66,392.00],[220.00,277.18,329.63,440.00],[174.61,220.00,261.63,349.23]] },
    sparkle:  { tempo: 0.46, wave: 'triangle', lead: 'square',   chords: [[392.00,493.88,587.33,783.99],[329.63,415.30,493.88,659.25],[349.23,440.00,523.25,698.46],[293.66,369.99,440.00,587.33]] },
    march:    { tempo: 0.50, wave: 'square',   lead: 'triangle', chords: [[261.63,329.63,392.00,523.25],[233.08,293.66,349.23,466.16],[261.63,329.63,392.00,523.25],[196.00,246.94,293.66,392.00]] }
  };

  /* —— 背景预设 —— */
  const BG = {
    day3:     { scene: 'day',     sky: ['#8ecbf0','#b6dcf4','#f7efd6','#e8efc0'], hillA: ['#d3e6a8','#a6cb79'], hillB: ['#b8d78c','#86b761'], sun: { x: 205, y: 118, r: 62, color: '#fff1bd' }, clouds: 5, petals: true,  grass: true,  stars: 0,   fireflies: 0,  rays: true },
    dusk3:    { scene: 'dusk',    sky: ['#5b7fc0','#f0a877','#ffc59a','#e8a882'], hillA: ['#6a4f6e','#42314a'], hillB: ['#4e3a52','#33253a'], sun: { x: 940, y: 250, r: 66, color: '#ffd08a' }, clouds: 3, petals: false, grass: true,  stars: 0,   fireflies: 0,  rays: false },
    night3:   { scene: 'night',   sky: ['#070f24','#0d1a38','#16294a','#0a1326'], hillA: ['#1b2c46','#0d1728'], hillB: ['#16263c','#0a1220'], moon: { x: 930, y: 140, r: 62 }, clouds: 2, petals: false, grass: true,  stars: 90,  fireflies: 0,  rays: false },
    forest3:  { scene: 'forest',  sky: ['#9fd8e8','#cfeede','#d9f0c8','#a9d89a'], hillA: ['#7fbf8c','#569a67'], hillB: ['#5f9f72','#3d7a4e'], sun: { x: 250, y: 120, r: 46, color: '#eaffd0' }, clouds: 1, petals: false, grass: true,  stars: 0,   fireflies: 0,  rays: true },
    sea3:     { scene: 'sea',     sky: ['#8fd0f0','#cdeef7','#e8f7d9','#f2e2b8'], hillA: ['#f0d9a8','#e0c184'], hillB: ['#e6cda2','#c9ad74'], sun: { x: 240, y: 120, r: 56, color: '#ffe680' }, clouds: 3, petals: false, grass: false, stars: 0,   fireflies: 0,  rays: true },
    snow3:    { scene: 'snow',    sky: ['#cfe6f7','#eaf3fb','#f7fbff','#e6eef4'], hillA: ['#e6eff6','#c3d6e2'], hillB: ['#f2f7fb','#d3e0e9'], sun: { x: 960, y: 110, r: 46, color: '#ffffff' }, clouds: 3, petals: false, grass: false, stars: 0,   fireflies: 0,  rays: false },
    space3:   { scene: 'space',   sky: ['#05061a','#0c0f2c','#141a41','#080a1e'], hillA: ['#191938','#101026'], hillB: ['#12122b','#080815'], moon: { x: 1080, y: 90, r: 34 }, clouds: 0, petals: false, grass: false, stars: 170, fireflies: 0,  rays: false },
    meadow3:  { scene: 'meadow',  sky: ['#bfe8ff','#e6f6ff','#f2fbe2','#dcf0bc'], hillA: ['#cfe6a4','#a8cd7a'], hillB: ['#c6e08a','#8fc063'], sun: { x: 220, y: 110, r: 52, color: '#ffe680' }, clouds: 3, petals: true,  grass: true,  stars: 0,   fireflies: 0,  rays: true },
    day2: {
      sky: ['#9fd8ff', '#cfeaff', '#f0f9e8', '#dff0c4'],
      hillA: ['#c3e0a6', '#9ccc7d'], hillB: ['#a9d488', '#7fb95f'],
      sun: { x: 190, y: 120, r: 58, color: '#ffe680' },
      clouds: 5, petals: true, grass: true, stars: 0, fireflies: 8, rays: true,
      trees: false, flowers: false, rich: true
    },
    day: {
      sky: ['#a6dbff', '#dcf3ff', '#eafff0', '#cdeec8'],
      hillA: ['#a7e3b3', '#77cf93'], hillB: ['#8edaa6', '#5cbf80'],
      sun: { x: 170, y: 120, r: 54, color: '#ffe680' },
      clouds: 4, petals: true, grass: true, stars: 0, fireflies: 0, rays: true
    },
    dusk: {
      sky: ['#7fb0e8', '#ffc48f', '#ffd0a8', '#f3b98a'],
      hillA: ['#9c8fb0', '#6f6386'], hillB: ['#7d7398', '#4f4767'],
      sun: { x: 940, y: 250, r: 66, color: '#ffd08a' },
      clouds: 3, petals: true, grass: true, stars: 0, fireflies: 0, rays: false, warm: true
    },
    night: {
      sky: ['#0b1b3a', '#132a55', '#1b3a63', '#20485f'],
      hillA: ['#1d3350', '#152741'], hillB: ['#16263c', '#0d1a2b'],
      moon: { x: 930, y: 140, r: 62 },
      clouds: 2, petals: false, grass: true, stars: 90, fireflies: 26, rays: false
    },
    forest: {
      sky: ['#9fd8e8', '#cfeede', '#d9f0c8', '#a9d89a'],
      hillA: ['#7fbf8c', '#569a67'], hillB: ['#5f9f72', '#3d7a4e'],
      sun: { x: 250, y: 120, r: 46, color: '#eaffd0' },
      clouds: 2, petals: true, grass: true, stars: 0, fireflies: 18, rays: true, trees: true
    },
    sea: {
      sky: ['#8fd0f0', '#cdeef7', '#e8f7d9', '#f2e2b8'],
      hillA: ['#f0d9a8', '#e0c184'], hillB: ['#e6cda2', '#c9ad74'],
      sun: { x: 230, y: 120, r: 56, color: '#ffe680' },
      clouds: 3, petals: false, grass: false, stars: 0, fireflies: 10, rays: true, waves: true
    },
    snow: {
      sky: ['#cfe6f7', '#eaf3fb', '#f7fbff', '#e6eef4'],
      hillA: ['#e6eff6', '#c3d6e2'], hillB: ['#f2f7fb', '#d3e0e9'],
      sun: { x: 960, y: 110, r: 46, color: '#ffffff' },
      clouds: 3, petals: false, grass: false, stars: 0, fireflies: 0, snow: true
    },
    space: {
      sky: ['#0a0a1e', '#141433', '#1d1d44', '#0b0b22'],
      hillA: ['#191938', '#101026'], hillB: ['#12122b', '#080815'],
      moon: { x: 900, y: 150, r: 56 },
      clouds: 0, petals: false, grass: false, stars: 170, fireflies: 22, planets: true
    },
    meadow: {
      sky: ['#bfe8ff', '#e6f6ff', '#f2fbe2', '#dcf0bc'],
      hillA: ['#b6e39a', '#8ccc6d'], hillB: ['#a2d883', '#6cb454'],
      sun: { x: 200, y: 110, r: 50, color: '#ffe680' },
      clouds: 3, petals: true, grass: true, stars: 0, fireflies: 14, rays: true, flowers: true
    }
  };

  const W = 1200, H = 700, GROUND = 580;

  function el(tag, attrs) {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }


    /* ---------- 角色上色：同色系明暗 ---------- */
    function hex2rgb(h) {
      h = h.replace('#', '');
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    }
    function rgb2hex(r) { return '#' + r.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
    function shade(hex, amt) {   /* amt > 0 提亮，< 0 压暗 */
      const c = hex2rgb(hex);
      if (amt >= 0) return rgb2hex(c.map(v => v + (255 - v) * amt));
      return rgb2hex(c.map(v => v * (1 + amt)));
    }
    function styleChar(svg, i, defs, el) {
      const bodyM = /<ellipse cx="100" cy="146"[^>]*?fill="(#[0-9a-fA-F]{3,6})"/.exec(svg);
      const bellyM = /<ellipse cx="100" cy="157"[^>]*?fill="(#[0-9a-fA-F]{3,6})"/.exec(svg);
      const body = bodyM ? bodyM[1] : null;
      const belly = bellyM ? bellyM[1] : null;

      /* 把身上的半透明改成实色（脚下落地阴影除外） */
      svg = svg.replace(/\s*opacity="\.85"/g, '').replace(/\s*opacity="\.72"/g, '').replace(/\s*opacity="\.55"/g, '');

      if (body) {
        const id = 'cb' + i;
        const g = el('radialGradient', { id: id, cx: '34%', cy: '24%', r: '82%' });
        g.appendChild(el('stop', { offset: '0%', 'stop-color': shade(body, .34) }));
        g.appendChild(el('stop', { offset: '48%', 'stop-color': shade(body, .06) }));
        g.appendChild(el('stop', { offset: '100%', 'stop-color': shade(body, -.26) }));
        defs.appendChild(g);
        svg = svg.split('fill="' + body + '"').join('fill="url(#' + id + ')"');
      }
      if (belly) {
        const id = 'cl' + i;
        const g = el('radialGradient', { id: id, cx: '40%', cy: '28%', r: '84%' });
        g.appendChild(el('stop', { offset: '0%', 'stop-color': shade(belly, .45) }));
        g.appendChild(el('stop', { offset: '58%', 'stop-color': belly }));
        g.appendChild(el('stop', { offset: '100%', 'stop-color': shade(belly, -.14) }));
        defs.appendChild(g);
        svg = svg.split('fill="' + belly + '"').join('fill="url(#' + id + ')"');
      }

      /* 叠加层：全部不透明，并裁剪在身体/头部轮廓内，绝不透出背景 */
      const cpId = 'cc' + i, cbId = 'cbl' + i;
      const cp = el('clipPath', { id: cpId });
      cp.appendChild(el('circle', { cx: 100, cy: 92, r: 40 }));
      cp.appendChild(el('ellipse', { cx: 100, cy: 146, rx: 44, ry: 36 }));
      cp.appendChild(el('circle', { cx: 44, cy: 160, r: 8 }));
      cp.appendChild(el('circle', { cx: 156, cy: 160, r: 8 }));
      defs.appendChild(cp);
      const cpb = el('clipPath', { id: cbId });
      cpb.appendChild(el('ellipse', { cx: 100, cy: 157, rx: 26, ry: 21 }));
      defs.appendChild(cpb);

      const LIT = body ? shade(body, .42) : '#ffffff';
      const LIT2 = body ? shade(body, .70) : '#ffffff';
      const DRK = body ? shade(body, -.30) : '#000000';
      const DRK2 = body ? shade(body, -.44) : '#000000';
      const BELL = belly ? shade(belly, .55) : LIT;

      const ov =
        '<g clip-path="url(#' + cpId + ')">' +
          /* 头顶斜高光（实色，同色系提亮） */
          '<ellipse cx="86" cy="76" rx="15" ry="9" fill="' + LIT + '" transform="rotate(-18 86 76)"/>' +
          /* 高光点 */
          '<circle cx="82" cy="70" r="4.4" fill="' + LIT2 + '"/>' +
          
          
          /* 左侧边缘光（实色描边，裁剪后只留在轮廓内） */
          '<path d="M70 116 Q57 146 70 174" fill="none" stroke="' + LIT + '" stroke-width="3.6" stroke-linecap="round"/>' +
          /* 头部左上受光弧 */
          '<path d="M72 68 Q96 46 122 58" fill="none" stroke="' + LIT + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '</g>' +
        '';
      return svg + ov;
    }

  /* ================= 主入口 ================= */
  function start(cfg) {
    const EP = Object.assign({
      no: '00', title: '智能是什么', chars: [], scale: 1.15,
      bg: 'day', music: 'warm', enter: 'walk', exit: 'walk',
      questions: ['智能是什么？', '那怎么变聪明？', '怎么提高数学成绩？', '那……怎么分解问题？']
    }, cfg || {});
    const sceneAnims = [], sceneSpawners = [];   /* 油画场景：待播放的动画/定时器 */

    /* ---------- 样式 ---------- */
    const style = document.createElement('style');
    style.textContent = `
      *{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}
      html,body{margin:0;padding:0;height:100%;overflow:hidden;background:#08131c;}
      body{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft Yahei",system-ui,sans-serif;}
      #stage{position:fixed;inset:0;width:100%;height:100%;display:block;}
      #ui{position:fixed;inset:0;pointer-events:none;}
      #ui a,#ui button{pointer-events:auto;font:inherit;font-weight:900;font-size:13px;color:#123024;
        background:rgba(255,255,255,.94);border:2.5px solid #123024;border-radius:999px;padding:7px 14px;
        box-shadow:3px 3px 0 rgba(18,48,36,.22);cursor:pointer;text-decoration:none;opacity:0;transition:opacity .5s;}
      #ui .show{opacity:1;}
      #ui .bar{position:absolute;left:14px;right:14px;top:14px;display:flex;gap:10px;align-items:center;}
      #ui .bar .ttl{flex:1;text-align:center;font-weight:900;font-size:13.5px;color:#eaf7ef;
        background:rgba(10,26,18,.42);border-radius:999px;padding:6px 10px;letter-spacing:.6px;opacity:0;transition:opacity .5s;}
      .walker{transform-box:fill-box;transform-origin:center bottom;}
      .walker.walk{animation:step .40s ease-in-out infinite;}
      @keyframes step{0%,100%{transform:translateY(0) rotate(-3.5deg)}50%{transform:translateY(-8px) rotate(3.5deg)}}
      .svgwrap{transform-box:fill-box;transform-origin:center bottom;}
      .blade{transform-box:fill-box;transform-origin:center bottom;}
    `;
    document.head.appendChild(style);

    /* ---------- 骨架 ---------- */
    const svg = el('svg', { id: 'stage', viewBox: '0 0 ' + W + ' ' + H, preserveAspectRatio: 'xMidYMid slice', xmlns: NS });
    const defs = el('defs');
    svg.appendChild(defs);
    document.body.appendChild(svg);

    const camera = el('g', { id: 'camera' });
    const layers = {};
    ['bgBase', 'bgFar', 'bgMid', 'ambient', 'fx', 'cast', 'words'].forEach(k => {
      layers[k] = el('g', { id: k });
      camera.appendChild(layers[k]);
    });
    svg.appendChild(camera);

    const screen = el('g', { 'pointer-events': 'none' });
    const fade = el('rect', { x: 0, y: 0, width: W, height: H, fill: '#050d14', opacity: 1 });
    const flash = el('rect', { x: 0, y: 0, width: W, height: H, fill: '#ffffff', opacity: 0 });
    screen.appendChild(fade); screen.appendChild(flash);
    svg.appendChild(screen);

    const logo = el('g', { opacity: 0, 'text-anchor': 'middle', 'pointer-events': 'none' });
    const glowGrad = el('radialGradient', { id: 'logoGlow' });
    glowGrad.appendChild(el('stop', { offset: '0%', 'stop-color': '#ffffff', 'stop-opacity': .82 }));
    glowGrad.appendChild(el('stop', { offset: '60%', 'stop-color': '#ffffff', 'stop-opacity': .42 }));
    glowGrad.appendChild(el('stop', { offset: '100%', 'stop-color': '#ffffff', 'stop-opacity': 0 }));
    defs.appendChild(glowGrad);
    const glow = el('ellipse', { cx: 600, cy: 300, rx: 520, ry: 190, fill: 'url(#logoGlow)', opacity: 0 });
    logo.appendChild(glow);
    const titleGrad = el('linearGradient', { id: 'titleG', x1: 0, y1: 0, x2: 1, y2: .6 });
    ['#ffe680', '#ffffff', '#8ef0b8'].forEach((c, i) => titleGrad.appendChild(el('stop', { offset: i * 50 + '%', 'stop-color': c })));
    defs.appendChild(titleGrad);
    const clip = el('clipPath', { id: 'titleClip' }); clip.appendChild(el('rect', { x: 120, y: 238, width: 960, height: 106 }));
    defs.appendChild(clip);
    logo.appendChild(el('text', { x: 600, y: 196, 'font-size': 24, 'font-weight': 900, 'letter-spacing': 9, fill: '#ffd76b', stroke: '#07130c', 'stroke-width': 6, 'paint-order': 'stroke' }, )).textContent = 'N0 · 智能的本质';
    const logoMain = el('text', { x: 600, y: 322, 'font-size': 78, 'font-weight': 900, fill: 'url(#titleG)', stroke: '#07130c', 'stroke-width': 12, 'paint-order': 'stroke' });
    logoMain.textContent = '智能 = 分解问题 × 抓住特征';
    logo.appendChild(logoMain);
    const shineWrap = el('g', { 'clip-path': 'url(#titleClip)' });
    const shine = el('rect', { x: 120, y: 238, width: 110, height: 106, fill: '#ffffff', opacity: .6, transform: 'skewX(-20)' });
    shineWrap.appendChild(shine); logo.appendChild(shineWrap);
    const sub = el('text', { x: 600, y: 392, 'font-size': 30, 'font-weight': 900, fill: '#ffffff', stroke: '#07130c', 'stroke-width': 9, 'paint-order': 'stroke' });
    sub.textContent = '把大的问题，拆成简单的子问题';
    logo.appendChild(sub);
    svg.appendChild(logo);

    /* ---------- 顶部 UI ---------- */
    const ui = document.createElement('div'); ui.id = 'ui';
    const navLink = EP.nav === false ? '' : '<a href="../index.html">← 列表</a>';
    ui.innerHTML = '<div class="bar">' + navLink + '<span class="ttl">EPISODE ' + EP.no + ' · ' + EP.title + '</span><button id="replay">↻ 重播</button></div>';
    document.body.appendChild(ui);
    const ttlEl = ui.querySelector('.ttl'), replayBtn = ui.querySelector('#replay'), soundBtn = ui.querySelector('#sound');

    /* ---------- 停止（供随机重开用） ---------- */
    function stop() {
      runId++;                                  /* 让正在跑的剧本立刻失效 */
      try { ambientStop(); } catch (e) { }
      A.forEach(function (a) { try { a.cancel(); } catch (e) { } }); A = [];
      try { if (svg && svg.parentNode) svg.parentNode.removeChild(svg); } catch (e) { }
      try { if (ui && ui.parentNode) ui.parentNode.removeChild(ui); } catch (e) { }
      try { if (style && style.parentNode) style.parentNode.removeChild(style); } catch (e) { }
    }

    /* ---------- 背景 ---------- */
    const P = BG[EP.bg] || BG.day;

    // 天空渐变
    const skyGrad = el('linearGradient', { id: 'skyGrad', x1: 0, y1: 0, x2: 0, y2: 1 });
    P.sky.forEach((c, i) => skyGrad.appendChild(el('stop', { offset: (i * 100 / (P.sky.length - 1)) + '%', 'stop-color': c })));
    defs.appendChild(skyGrad);
    layers.bgBase.appendChild(el('rect', { x: -400, y: -400, width: 2000, height: 1500, fill: 'url(#skyGrad)' }));

    /* rich2: 画布颗粒 + 油画笔触天空 */
    if (P.rich2) {
      /* 颗粒感 */
      const grain = el('filter', { id: 'grain', x: '0%', y: '0%', width: '100%', height: '100%' });
      grain.appendChild(el('feTurbulence', { type: 'fractalNoise', baseFrequency: '.9', numOctaves: '3', stitchTiles: 'stitch' }));
      grain.appendChild(el('feColorMatrix', { type: 'saturate', values: '0' }));
      defs.appendChild(grain);
      layers.bgBase.appendChild(el('rect', { x: -400, y: -400, width: 2000, height: 1500, filter: 'url(#grain)', opacity: .07 }));

      /* 柔光滤镜 */
      const soft = el('filter', { id: 'soft8', x: '-40%', y: '-40%', width: '180%', height: '180%' });
      soft.appendChild(el('feGaussianBlur', { stdDeviation: '8' }));
      defs.appendChild(soft);
      const soft20 = el('filter', { id: 'soft20', x: '-60%', y: '-60%', width: '220%', height: '220%' });
      soft20.appendChild(el('feGaussianBlur', { stdDeviation: '20' }));
      defs.appendChild(soft20);

      /* 暖色天光带 */
      const warm = el('radialGradient', { id: 'warmSky' });
      warm.appendChild(el('stop', { offset: '0%', 'stop-color': '#ffe6a8', 'stop-opacity': .85 }));
      warm.appendChild(el('stop', { offset: '100%', 'stop-color': '#ffe6a8', 'stop-opacity': 0 }));
      defs.appendChild(warm);
      layers.bgFar.appendChild(el('ellipse', { cx: 260, cy: 300, rx: 620, ry: 300, fill: 'url(#warmSky)', opacity: .55 }));

      /* 油画笔触：几道长条云带 */
      const strokes = el('g', { filter: 'url(#soft20)' });
      const bands = [[180, 150, 420, 26, '#ffffff', .55], [520, 96, 560, 30, '#ffffff', .45],
                     [820, 190, 480, 22, '#fff3cf', .5], [300, 250, 620, 20, '#eaf6ff', .45]];
      bands.forEach(([x, y, w, h, c, o]) => strokes.appendChild(el('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: h / 2, fill: c, opacity: o })));
      layers.bgFar.appendChild(strokes);
    }


    // 星星
    if (P.stars) {
      const g = el('g', { fill: '#ffffff' });
      for (let i = 0; i < P.stars; i++) {
        const x = Math.random() * W, y = Math.random() * 380, r = Math.random() * 1.8 + .6;
        const s = el('circle', { cx: x, cy: y, r: r, opacity: (.35 + Math.random() * .65).toFixed(2) });
        s.dataset.tw = '1';
        g.appendChild(s);
      }
      layers.bgFar.appendChild(g);
    }
    // 太阳 / 月亮
    if (P.sun) {
      const g = el('g');
      if (P.rays) {
        const rays = el('g', { opacity: .38, fill: P.sun.color });
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          rays.appendChild(el('path', {
            d: 'M' + P.sun.x + ' ' + P.sun.y + ' L' + (P.sun.x + Math.cos(a - .12) * 260) + ' ' + (P.sun.y + Math.sin(a - .12) * 260) +
               ' L' + (P.sun.x + Math.cos(a + .12) * 260) + ' ' + (P.sun.y + Math.sin(a + .12) * 260) + ' Z'
          }));
        }
        rays.id = 'sunRays';
        g.appendChild(rays);
      }
      g.appendChild(el('circle', { cx: P.sun.x, cy: P.sun.y, r: P.sun.r, fill: P.sun.color }));
      g.appendChild(el('circle', { cx: P.sun.x, cy: P.sun.y, r: P.sun.r * 1.45, fill: P.sun.color, opacity: .3 }));
      layers.bgFar.appendChild(g);
    }
    if (P.moon) {
      const g = el('g');
      g.appendChild(el('circle', { cx: P.moon.x, cy: P.moon.y, r: P.moon.r, fill: '#fdf6d8', opacity: .95 }));
      g.appendChild(el('circle', { cx: P.moon.x - 18, cy: P.moon.y - 12, r: 10, fill: '#e7dcb4', opacity: .6 }));
      g.appendChild(el('circle', { cx: P.moon.x + 20, cy: P.moon.y + 16, r: 7, fill: '#e7dcb4', opacity: .5 }));
      g.appendChild(el('circle', { cx: P.moon.x, cy: P.moon.y, r: P.moon.r * 1.8, fill: '#fff7d0', opacity: .12 }));
      layers.bgFar.appendChild(g);
    }
    /* rich: 远山 + 光柱 */
    if (P.rich) {
      const mg = el('g', { opacity: .62 });
      const peaks = [[-140, 470, 300, 260], [130, 470, 250, 330], [400, 470, 250, 250], [660, 470, 340, 360], [960, 470, 250, 300], [1180, 470, 280, 240]];
      peaks.forEach(([x, base, w, h], i) => {
        const top = base - h;
        mg.appendChild(el('path', { d: 'M' + (x - w / 2) + ' ' + base + ' Q' + x + ' ' + (top - 30) + ' ' + (x + w / 2) + ' ' + base + ' Z', fill: i % 2 ? '#b9d8ea' : '#a8cde2' }));
        mg.appendChild(el('path', { d: 'M' + (x - w * .12) + ' ' + (top + 28) + ' Q' + x + ' ' + (top - 18) + ' ' + (x + w * .12) + ' ' + (top + 16) + ' Z', fill: '#ffffff', opacity: .75 }));
      });
      layers.bgFar.appendChild(mg);

      const shafts = el('g', { opacity: .5 });
      for (let i = 0; i < 5; i++) {
        const x0 = 150 + i * 70;
        shafts.appendChild(el('path', { d: 'M' + x0 + ' 130 L' + (x0 + 54) + ' 130 L' + (x0 + 300) + ' 700 L' + (x0 + 150) + ' 700 Z', fill: '#ffffff', opacity: (.05 + Math.random() * .05).toFixed(3) }));
      }
      layers.bgFar.appendChild(shafts);
    }

    /* rich2: 山峦（三层，冷暖递进 + 雪顶 + 受光边 + 空气透视） */
    if (P.rich2) {
      const mkGrad = (id, top, bottom) => {
        const g0 = el('linearGradient', { id: id, x1: 0, y1: 0, x2: 0, y2: 1 });
        g0.appendChild(el('stop', { offset: '0%', 'stop-color': top }));
        g0.appendChild(el('stop', { offset: '100%', 'stop-color': bottom }));
        defs.appendChild(g0);
        return 'url(#' + id + ')';
      };
      const far = mkGrad('mFar', '#cfe4f4', '#a6c6de');
      const mid2 = mkGrad('mMid', '#bcd8ea', '#87b0cf');
      const near = mkGrad('mNear', '#a9c6d6', '#6f97b0');

      /* 远山 */
      const gFar = el('g', { opacity: .85 });
      gFar.appendChild(el('path', { d: 'M-400 450 L-160 300 Q-60 250 40 330 Q140 410 240 340 Q320 286 420 356 Q520 430 620 352 Q720 280 820 360 Q920 440 1020 348 Q1120 264 1220 352 Q1320 436 1600 340 L1600 520 L-400 520 Z', fill: far }));
      gFar.appendChild(el('path', { d: 'M-160 300 Q-60 250 40 330 L40 350 Q-60 280 -160 322 Z', fill: '#ffffff', opacity: .55, filter: 'url(#soft8)' }));
      gFar.appendChild(el('path', { d: 'M620 352 Q720 280 820 360 L820 378 Q720 306 620 374 Z', fill: '#ffffff', opacity: .5, filter: 'url(#soft8)' }));
      layers.bgFar.appendChild(gFar);

      /* 空气透视：暖雾 */
      layers.bgFar.appendChild(el('rect', { x: -400, y: 330, width: 2000, height: 140, fill: '#ffe9c4', opacity: .28, filter: 'url(#soft20)' }));

      /* 中山 */
      const gMid = el('g', { opacity: .95 });
      gMid.appendChild(el('path', { d: 'M-400 500 L-100 372 Q20 316 140 388 Q240 448 340 392 Q430 342 520 402 Q620 466 720 398 Q820 336 920 404 Q1020 470 1120 396 Q1220 326 1320 400 L1600 470 L1600 600 L-400 600 Z', fill: mid2 }));
      /* 雪顶 */
      [[-100, 372, 140], [340, 392, 120], [720, 398, 130], [1120, 396, 120]].forEach(([x, y, w]) => {
        gMid.appendChild(el('path', { d: 'M' + (x - w * .3) + ' ' + (y + 24) + ' Q' + x + ' ' + (y - 14) + ' ' + (x + w * .3) + ' ' + (y + 18) + ' Z', fill: '#ffffff', opacity: .8, filter: 'url(#soft8)' }));
      });
      /* 受光边（太阳在左） */
      gMid.appendChild(el('path', { d: 'M-100 372 Q20 316 140 388', fill: 'none', stroke: '#fff6d8', 'stroke-width': 5, opacity: .55, filter: 'url(#soft8)' }));
      gMid.appendChild(el('path', { d: 'M340 392 Q430 342 520 402', fill: 'none', stroke: '#fff6d8', 'stroke-width': 4, opacity: .45, filter: 'url(#soft8)' }));
      layers.bgFar.appendChild(gMid);

      /* 近山（蓝绿过渡，压在最前） */
      layers.bgMid.appendChild(el('path', { d: 'M-400 540 L-60 462 Q80 424 220 470 Q360 516 500 468 Q640 420 780 472 Q920 524 1060 470 Q1200 416 1340 474 L1600 520 L1600 640 L-400 640 Z', fill: near, opacity: .9 }));
    }

    // 山
    const hillGradA = el('linearGradient', { id: 'hA', x1: 0, y1: 0, x2: 0, y2: 1 });
    P.hillA.forEach((c, i) => hillGradA.appendChild(el('stop', { offset: i * 100 + '%', 'stop-color': c })));
    defs.appendChild(hillGradA);
    const hillGradB = el('linearGradient', { id: 'hB', x1: 0, y1: 0, x2: 0, y2: 1 });
    P.hillB.forEach((c, i) => hillGradB.appendChild(el('stop', { offset: i * 100 + '%', 'stop-color': c })));
    defs.appendChild(hillGradB);
    layers.bgMid.appendChild(el('path', { d: 'M-400 476 Q220 380 470 458 Q700 532 900 446 Q1060 378 1600 458 L1600 1000 L-400 1000 Z', fill: 'url(#hA)' }));
    layers.bgMid.appendChild(el('path', { d: 'M-400 546 Q260 476 520 536 Q800 598 1200 518 L1600 476 L1600 1000 L-400 1000 Z', fill: 'url(#hB)' }));

    // 树（森林）
    if (P.trees) {
      const g = el('g', { opacity: .95 });
      [[90, 560, 1], [250, 548, .8], [1060, 556, .9], [960, 542, .7]].forEach(([x, y, s]) => {
        g.appendChild(el('rect', { x: x - 10 * s, y: y - 120 * s, width: 20 * s, height: 120 * s, rx: 8, fill: '#4a3a28' }));
        [[-46, -128, 52], [46, -128, 52], [0, -186, 62]].forEach(([dx, dy, r]) => {
          g.appendChild(el('circle', { cx: x + dx * s, cy: y + dy * s, r: r * s * .8, fill: '#2f7a4f', opacity: .92 }));
        });
      });
      layers.bgMid.appendChild(g);
    }

    /* rich: 灌木石头树丛 */
    if (P.rich) {
      const g = el('g');
      // 石头
      [[120, 560, 1], [980, 566, .8], [760, 574, .6]].forEach(([x, y, s]) => {
        g.appendChild(el('ellipse', { cx: x, cy: y, rx: 30 * s, ry: 16 * s, fill: '#b9c6cf' }));
        g.appendChild(el('ellipse', { cx: x - 8 * s, cy: y - 6 * s, rx: 16 * s, ry: 8 * s, fill: '#d5dfe6' }));
      });
      // 灌木
      [[70, 556, 1], [300, 566, .8], [880, 560, .9], [1120, 570, .7]].forEach(([x, y, s]) => {
        g.appendChild(el('ellipse', { cx: x, cy: y, rx: 42 * s, ry: 26 * s, fill: '#6fae62' }));
        g.appendChild(el('ellipse', { cx: x - 22 * s, cy: y + 4 * s, rx: 26 * s, ry: 18 * s, fill: '#84c073' }));
        g.appendChild(el('ellipse', { cx: x + 24 * s, cy: y + 2 * s, rx: 22 * s, ry: 16 * s, fill: '#5fa055' }));
      });
      // 树（远一点小一点，靠边）
      [[60, 520, .85], [1150, 512, .95], [340, 504, .7]].forEach(([x, y, s]) => {
        g.appendChild(el('rect', { x: x - 9 * s, y: y - 96 * s, width: 18 * s, height: 96 * s, rx: 8 * s, fill: '#6b4f2f' }));
        [[-40, -104, 44], [38, -104, 42], [0, -150, 54]].forEach(([dx, dy, r]) => {
          g.appendChild(el('circle', { cx: x + dx * s, cy: y + dy * s, r: r * s * .85, fill: '#4f9a54' }));
          g.appendChild(el('circle', { cx: x + dx * s - 8 * s, cy: y + dy * s - 10 * s, r: r * s * .5, fill: '#63b268', opacity: .85 }));
        });
      });
      layers.bgMid.appendChild(g);

      // 花丛（贴着地面，密一点）
      const fg = el('g');
      for (let i = 0; i < 42; i++) {
        const x = 20 + Math.random() * 1160, y = 592 + Math.random() * 58;
        const c = ['#ff8fb3', '#ffd15c', '#b98cff', '#7fd6ff', '#ff9f5c'][i % 5];
        for (let k = 0; k < 5; k++) {
          const a = k * Math.PI * 2 / 5;
          fg.appendChild(el('circle', { cx: x + Math.cos(a) * 3.6, cy: y + Math.sin(a) * 3.6, r: 2.8, fill: c, opacity: .95 }));
        }
        fg.appendChild(el('circle', { cx: x, cy: y, r: 2, fill: '#fff6c0' }));
      }
      layers.bgMid.appendChild(fg);
    }

    /* rich2: 中景（树、灌木、石头、花、风车、羊） */
    if (P.rich2) {
      const g = el('g');

      /* 树：树冠用多层色块叠出体积 */
      [[74, 528, .95], [1134, 520, 1.0], [300, 508, .8], [1010, 512, .75]].forEach(([x, y, s], ti) => {
        g.appendChild(el('rect', { x: x - 10 * s, y: y - 104 * s, width: 20 * s, height: 104 * s, rx: 9 * s, fill: '#6b4a2a' }));
        g.appendChild(el('rect', { x: x - 6 * s, y: y - 100 * s, width: 5 * s, height: 96 * s, rx: 2.5 * s, fill: '#8a6440', opacity: .8 }));
        const blobs = ti % 2
          ? [[-42, -112, 46, '#4f9650'], [40, -110, 44, '#4f9650'], [0, -158, 54, '#5aa85c'], [-16, -140, 40, '#6cbb6a'], [14, -150, 34, '#79c877']]
          : [[-40, -108, 44, '#3f7d46'], [38, -108, 42, '#3f7d46'], [0, -152, 52, '#4a8f4e'], [-14, -134, 38, '#5aa85c'], [16, -146, 32, '#66b96c']];
        blobs.forEach(([dx, dy, r, c]) => g.appendChild(el('circle', { cx: x + dx * s, cy: y + dy * s, r: r * s * .9, fill: c })));
        /* 树冠受光面 */
        g.appendChild(el('circle', { cx: x - 20 * s, cy: y - 158 * s, r: 26 * s, fill: '#a8e08e', opacity: .55, filter: 'url(#soft8)' }));
      });

      /* 灌木：亮面 + 暗面 */
      [[100, 566, 1], [420, 574, .85], [860, 566, .95], [1120, 576, .8]].forEach(([x, y, s]) => {
        g.appendChild(el('ellipse', { cx: x, cy: y, rx: 46 * s, ry: 28 * s, fill: '#4e8a4a' }));
        g.appendChild(el('ellipse', { cx: x - 20 * s, cy: y - 6 * s, rx: 28 * s, ry: 20 * s, fill: '#69a95e' }));
        g.appendChild(el('ellipse', { cx: x - 26 * s, cy: y - 14 * s, rx: 14 * s, ry: 9 * s, fill: '#9ad07f', opacity: .8 }));
      });

      /* 石头：受光高光 + 落影 */
      [[560, 574, 1], [980, 582, .85], [220, 586, .7]].forEach(([x, y, s]) => {
        g.appendChild(el('ellipse', { cx: x + 6 * s, cy: y + 6 * s, rx: 32 * s, ry: 13 * s, fill: '#5f7a5a', opacity: .22 }));
        g.appendChild(el('ellipse', { cx: x, cy: y, rx: 30 * s, ry: 16 * s, fill: '#b3bfc4' }));
        g.appendChild(el('ellipse', { cx: x - 9 * s, cy: y - 5 * s, rx: 15 * s, ry: 8 * s, fill: '#dde6e9' }));
      });

      /* 花丛（大小混合，带一点光晕） */
      const fg = el('g');
      for (let i = 0; i < 58; i++) {
        const x = 14 + Math.random() * 1170, y = 590 + Math.random() * 62;
        const c = ['#ff8fb3', '#ffd15c', '#c79cff', '#7fd6ff', '#ff9f5c', '#ff6b8a'][i % 6];
        const s2 = .7 + Math.random() * .7;
        for (let k = 0; k < 5; k++) {
          const a = k * Math.PI * 2 / 5;
          fg.appendChild(el('circle', { cx: x + Math.cos(a) * 3.8 * s2, cy: y + Math.sin(a) * 3.8 * s2, r: 3 * s2, fill: c, opacity: .95 }));
        }
        fg.appendChild(el('circle', { cx: x, cy: y, r: 2.1 * s2, fill: '#fff6c0' }));
        if (i % 9 === 0) fg.appendChild(el('circle', { cx: x, cy: y, r: 11 * s2, fill: c, opacity: .16, filter: 'url(#soft8)' }));
      }
      layers.bgMid.appendChild(fg);

      /* 风车（会转） */
      const wm = el('g', { transform: 'translate(1060,430)' });
      wm.appendChild(el('path', { d: 'M-16 0 L16 0 L10 -74 L-10 -74 Z', fill: '#e8dcc6' }));
      wm.appendChild(el('path', { d: 'M-16 0 L16 0 L10 -74 L-10 -74 Z', fill: '#c9b79a', opacity: .5 }));
      wm.appendChild(el('path', { d: 'M-13 -74 L13 -74 L9 -92 L-9 -92 Z', fill: '#8a5a3a' }));
      const blades = el('g', { transform: 'translate(0,-84)' });
      [0, 90, 180, 270].forEach(a => {
        blades.appendChild(el('g', { transform: 'rotate(' + a + ')' }));
        const b = el('g', { transform: 'rotate(' + a + ')' });
        b.appendChild(el('rect', { x: -3, y: -56, width: 6, height: 54, rx: 3, fill: '#f2e6cf' }));
        b.appendChild(el('rect', { x: 1, y: -54, width: 10, height: 24, rx: 2, fill: '#e0d0b0', opacity: .8 }));
        blades.appendChild(b);
      });
      blades.id = 'windmillBlades';
      wm.appendChild(blades);
      wm.appendChild(el('circle', { cx: 0, cy: -84, r: 5, fill: '#7a5636' }));
      layers.bgMid.appendChild(wm);

      /* 两只小羊（会轻轻起伏） */
      [[150, 604, .9], [520, 612, .75]].forEach(([x, y, s], i) => {
        const sh = el('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' });
        sh.appendChild(el('ellipse', { cx: 0, cy: 0, rx: 27, ry: 18, fill: '#f7f7f2' }));
        sh.appendChild(el('ellipse', { cx: -14, cy: -6, rx: 15, ry: 12, fill: '#ffffff' }));
        sh.appendChild(el('circle', { cx: 24, cy: -10, r: 11, fill: '#e9e4d8' }));
        sh.appendChild(el('circle', { cx: 28, cy: -12, r: 2, fill: '#333' }));
        sh.appendChild(el('rect', { x: -14, y: 14, width: 5, height: 12, rx: 2, fill: '#5a4a3a' }));
        sh.appendChild(el('rect', { x: 8, y: 14, width: 5, height: 12, rx: 2, fill: '#5a4a3a' }));
        sh.id = 'sheep' + i; sh.dataset.x = x; sh.dataset.y = y; sh.dataset.s = s;
        layers.bgMid.appendChild(sh);
      });

      /* 前景暗角，聚焦中间 */
      const vg = el('radialGradient', { id: 'vign' });
      vg.appendChild(el('stop', { offset: '55%', 'stop-color': '#000000', 'stop-opacity': 0 }));
      vg.appendChild(el('stop', { offset: '100%', 'stop-color': '#2a3f2c', 'stop-opacity': .28 }));
      defs.appendChild(vg);
      layers.bgBase.appendChild(el('rect', { x: -400, y: -400, width: 2000, height: 1500, fill: 'url(#vign)' }));
    }

    /* 油画场景（scene.js） */
    if (P.scene && window.N0_SCENES && window.N0_SCENES[P.scene]) {
      window.N0_SCENES[P.scene]({ el: el, defs: defs, layers: layers, anims: sceneAnims, spawners: sceneSpawners, W: W, H: H }, EP.variant || 0);
    }

    // 草
    if (P.grass) {
      const g = el('g', { stroke: '#3f9a63', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .5 });
      for (let i = 0; i < 10; i++) {
        const x = 40 + i * 120 + Math.random() * 30, y = 600 + Math.random() * 30;
        const b = el('g', { class: 'blade' });
        b.appendChild(el('path', { d: 'M' + x + ' ' + y + ' q6 -20 12 0' }));
        g.appendChild(b);
      }
      layers.bgMid.appendChild(g);
    }

    // 海浪
    if (P.waves) {
      const g = el('g');
      for (let i = 0; i < 3; i++) {
        const y = 520 + i * 34;
        const pth = el('path', { d: 'M-400 ' + y + ' q120 -22 240 0 t240 0 t240 0 t240 0 t240 0 L1600 1000 L-400 1000 Z', fill: i % 2 ? '#5bc0de' : '#3aa8cc', opacity: .18 + i * .1 });
        pth.id = 'wave' + i;
        g.appendChild(pth);
      }
      layers.bgMid.appendChild(g);
    }
    // 星球
    if (P.planets) {
      const g = el('g');
      g.appendChild(el('circle', { cx: 210, cy: 210, r: 46, fill: '#6f7fd6', opacity: .75 }));
      g.appendChild(el('ellipse', { cx: 210, cy: 210, rx: 78, ry: 18, fill: 'none', stroke: '#a9b6ff', 'stroke-width': 4, opacity: .7, transform: 'rotate(-18 210 210)' }));
      g.appendChild(el('circle', { cx: 1040, cy: 260, r: 26, fill: '#d68a6f', opacity: .7 }));
      g.appendChild(el('circle', { cx: 380, cy: 120, r: 12, fill: '#9fe8ff', opacity: .8 }));
      layers.bgFar.appendChild(g);
    }
    // 雪地花
    if (P.flowers) {
      const g = el('g');
      for (let i = 0; i < 18; i++) {
        const x = 40 + Math.random() * 1120, y = 590 + Math.random() * 60;
        const c = ['#ff8fb3', '#ffd15c', '#b98cff', '#7fd6ff'][i % 4];
        for (let k = 0; k < 5; k++) {
          const a = k * Math.PI * 2 / 5;
          g.appendChild(el('circle', { cx: x + Math.cos(a) * 4, cy: y + Math.sin(a) * 4, r: 3.2, fill: c, opacity: .9 }));
        }
        g.appendChild(el('circle', { cx: x, cy: y, r: 2.2, fill: '#fff6c0' }));
      }
      layers.bgMid.appendChild(g);
    }

    // 海浪
    if (P.waves) {
      const g = el('g');
      for (let i = 0; i < 3; i++) {
        const y = 520 + i * 34;
        const pth = el('path', { d: 'M-400 ' + y + ' q120 -22 240 0 t240 0 t240 0 t240 0 t240 0 L1600 1000 L-400 1000 Z', fill: i % 2 ? '#5bc0de' : '#3aa8cc', opacity: .18 + i * .1 });
        pth.id = 'wave' + i;
        g.appendChild(pth);
      }
      layers.bgMid.appendChild(g);
    }
    // 星球
    if (P.planets) {
      const g = el('g');
      g.appendChild(el('circle', { cx: 210, cy: 210, r: 46, fill: '#6f7fd6', opacity: .75 }));
      g.appendChild(el('ellipse', { cx: 210, cy: 210, rx: 78, ry: 18, fill: 'none', stroke: '#a9b6ff', 'stroke-width': 4, opacity: .7, transform: 'rotate(-18 210 210)' }));
      g.appendChild(el('circle', { cx: 1040, cy: 260, r: 26, fill: '#d68a6f', opacity: .7 }));
      g.appendChild(el('circle', { cx: 380, cy: 120, r: 12, fill: '#9fe8ff', opacity: .8 }));
      layers.bgFar.appendChild(g);
    }
    // 雪地花
    if (P.flowers) {
      const g = el('g');
      for (let i = 0; i < 18; i++) {
        const x = 40 + Math.random() * 1120, y = 590 + Math.random() * 60;
        const c = ['#ff8fb3', '#ffd15c', '#b98cff', '#7fd6ff'][i % 4];
        for (let k = 0; k < 5; k++) {
          const a = k * Math.PI * 2 / 5;
          g.appendChild(el('circle', { cx: x + Math.cos(a) * 4, cy: y + Math.sin(a) * 4, r: 3.2, fill: c, opacity: .9 }));
        }
        g.appendChild(el('circle', { cx: x, cy: y, r: 2.2, fill: '#fff6c0' }));
      }
      layers.bgMid.appendChild(g);
    }

    // 云（要飘）
    const cloudsG = el('g', { fill: '#ffffff', opacity: P.warm ? .8 : .95 });
    layers.bgFar.appendChild(cloudsG);

    // 萤火虫层
    const flyG = el('g'); layers.ambient.appendChild(flyG);

    /* ---------- 角色 ---------- */
    const lib = window.N0_CAST || [];
    const PROPS = {}; (window.N0_PROPS || []).forEach(p => { PROPS[p.id] = p; });
    const picked = EP.chars.map(id => lib.find(c => c.id === id)).filter(Boolean);
    while (picked.length < 3 && lib.length) picked.push(lib[(picked.length * 7 + 3) % lib.length]);

    const S = EP.scale || 1.15;
    const CX = [380, 620, 900];
    const baseX = CX.map(c => c - 100 * S);
    const baseY = GROUND - 190 * S;
    const OFF_L = -700, OFF_R = 1660;

    const cast = picked.slice(0, 3).map((c, i) => {
      const outer = el('g');
      const walker = el('g', { class: 'walker' });
      const ch = el('g', { class: 'char' });
      const wrap = el('g', { class: 'svgwrap' });
      wrap.innerHTML = styleChar(c.svg, i, defs, el);
      const propId = (EP.props || [])[i];
      const prop = PROPS[propId];
      if (prop) {
        const handX = i === 1 ? 158 : 40;
        const pg = el('g', { transform: 'translate(' + handX + ',148) scale(.95)' });
        const inner = el('g');
        inner.innerHTML = prop.svg;
        inner.style.transformBox = 'fill-box';
        inner.style.transformOrigin = 'center top';
        inner.animate([{ transform: 'rotate(-8deg)' }, { transform: 'rotate(8deg)' }],
          { duration: 1600 + i * 220, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
        pg.appendChild(inner);
        wrap.appendChild(pg);
      }
      ch.appendChild(wrap); walker.appendChild(ch); outer.appendChild(walker);
      layers.cast.appendChild(outer);
      ch.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-5px)' }, { transform: 'translateY(0)' }],
        { duration: 2600 + i * 300, iterations: Infinity, easing: 'ease-in-out' });
      const startX = i === 1 ? OFF_R : OFF_L;
      outer.style.transform = 'translate(' + startX + 'px,' + baseY + 'px) scale(' + S + ')';
      return { outer, walker, ch, wrap, curX: startX, baseX: baseX[i] };
    });

    /* ---------- 音乐 ---------- */
    const STK = (EP.text && EP.text.stroke) || '#ffffff';
    const TQ = (EP.text && EP.text.q) || ['#123024'];
    const TA = (EP.text && EP.text.a) || ['#145c3b'];
    const M = MUSIC[EP.music] || MUSIC.bounce;
    let actx = null, master = null, musicOn = false, timer = null, bar = 0, nextT = 0;
    function tone(freq, when, dur, type, gain) {
      if (!actx) return;
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(gain, when + .04);
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      o.connect(g).connect(master); o.start(when); o.stop(when + dur + .06);
    }
    /* 回答专属配乐：约 3 秒的上行琶音 + 和声垫 + 收尾高音 */
    function sting(round) {
      if (!actx || !musicOn) return;
      const t0 = actx.currentTime + .02;
      const c = M.chords[(round || 0) % 4];
      [c[0], c[1], c[2], c[3], c[2] * 2, c[3] * 2].forEach((f, i) => {
        tone(f * 1.5, t0 + i * .11, 1.1, M.lead, .095);      /* 上行琶音，逐个落下 */
      });
      c.forEach(f => tone(f, t0, 3.0, M.wave, .032));        /* 三秒和声垫 */
      tone(c[1] * 2, t0 + .5, 1.7, M.lead, .05);
      tone(c[3] * 2, t0 + 1.0, 2.0, M.lead, .06);            /* 尾音拖长 */
    }
    function musicStart() {
      if (!actx) {
        try {
          actx = new (window.AudioContext || window.webkitAudioContext)();
          master = actx.createGain(); master.gain.value = 1.04;   /* 音量：再 ×2（.26 → .52 → 1.04） */
          const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2800;
          const lim = actx.createDynamicsCompressor();      /* 限幅，防止放大后破音 */
          lim.threshold.value = -6; lim.knee.value = 6; lim.ratio.value = 12;
          lim.attack.value = .003; lim.release.value = .22;
          master.connect(lp); lp.connect(lim); lim.connect(actx.destination);
        } catch (e) { return; }
      }
      if (actx.state === 'suspended') actx.resume();
      if (musicOn) return;
      musicOn = true;
      if (soundBtn) soundBtn.textContent = '🔊 声音开';
    }
    function musicStop() {
      musicOn = false;
      if (timer) { clearTimeout(timer); timer = null; }
      if (soundBtn) soundBtn.textContent = '🔈 声音关';
    }

    /* ---------- 动画工具 ---------- */
    let A = [], runId = 0, ambTimers = [], ambAnims = [];
    const wait = ms => new Promise(r => setTimeout(r, ms));
    function anim(node, frames, opts) {
      const a = node.animate(frames, Object.assign({ fill: 'forwards', easing: 'ease' }, opts));
      A.push(a); return a.finished.catch(() => { });
    }
    function shake(k) { k = k || 8; anim(svg, [{ transform: 'translate(0,0)' }, { transform: 'translate(' + (-k) + 'px,' + (k * .5) + 'px)' }, { transform: 'translate(' + k + 'px,' + (-k * .4) + 'px)' }, { transform: 'translate(0,0)' }], { duration: 360 }); }
    function flashHit(a) { anim(flash, [{ opacity: 0 }, { opacity: a || .7 }, { opacity: 0 }], { duration: 280 }); }
    function sparks(x, y, n) {
      const cols = ['#ffd15c', '#ffffff', '#8ef0b8', '#7fd6ff', '#ffb3c8'];
      for (let i = 0; i < n; i++) {
        const a = Math.PI * 2 * i / n + Math.random() * .5, d = 70 + Math.random() * 170;
        const s = el('path', { d: 'M0 -13 L4 -4 L13 0 L4 4 L0 13 L-4 4 L-13 0 L-4 -4 Z', fill: cols[i % cols.length] });
        layers.fx.appendChild(s);
        anim(s, [{ transform: 'translate(' + x + ',' + y + ') scale(.35) rotate(0)', opacity: 1 },
                { transform: 'translate(' + (x + Math.cos(a) * d) + ',' + (y + Math.sin(a) * d) + ') scale(1) rotate(' + (160 + Math.random() * 200) + 'deg)', opacity: 0 }],
          { duration: 700 + Math.random() * 350 }).then(() => s.remove());
      }
    }
    function dust(x, y, n) {
      for (let i = 0; i < n; i++) {
        const c = el('circle', { cx: x, cy: y, r: 7 + Math.random() * 10, fill: '#fff', opacity: .85 });
        layers.fx.appendChild(c);
        anim(c, [{ transform: 'translate(0,0) scale(.4)', opacity: .9 }, { transform: 'translate(' + ((Math.random() - .5) * 160) + ',' + (-30 - Math.random() * 60) + ') scale(1.4)', opacity: 0 }],
          { duration: 600 + Math.random() * 300 }).then(() => c.remove());
      }
    }
    function speedLines() {
      const g = el('g'); screen.appendChild(g);
      for (let i = 0; i < 20; i++) g.appendChild(el('rect', { x: 260 + Math.random() * 680, y: 80 + Math.random() * 540, width: 120 + Math.random() * 260, height: 3, fill: '#ffffff', opacity: (.2 + Math.random() * .45).toFixed(2) }));
      anim(g, [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }], { duration: 420 }).then(() => g.remove());
    }

    /* 文字：永远居中 */
    function question(text, hold, color) {
      const g = el('g'); layers.words.appendChild(g);
      const t = el('text', {
        x: 600, y: 344, 'text-anchor': 'middle', 'font-size': 56, 'font-weight': 900,
        fill: color || '#123024', stroke: STK, 'stroke-width': 14, 'paint-order': 'stroke',
        'font-family': '-apple-system,"PingFang SC","Microsoft YaHei",sans-serif'
      });
      t.textContent = text; g.appendChild(t);
      anim(t, [{ transform: 'scale(.72) translateY(14px)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1, offset: .6 }, { transform: 'scale(1)', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.2,1.6,.4,1)' });
      return wait(hold || 1350).then(() => anim(g, [{ opacity: 1 }, { opacity: 0, transform: 'translateY(-26px)' }], { duration: 380 }).then(() => g.remove()));
    }
    function answer(text, hold, color, round) {
      const g = el('g'); layers.words.appendChild(g);
      const t = el('text', {
        x: 600, y: 352, 'text-anchor': 'middle', 'font-size': 44, 'font-weight': 900,
        fill: color || '#145c3b', stroke: STK, 'stroke-width': 12, 'paint-order': 'stroke',
        'font-family': '-apple-system,"PingFang SC","Microsoft YaHei",sans-serif'
      });
      t.textContent = text; g.appendChild(t);
      anim(t, [{ transform: 'translateY(14px) scale(.86)', opacity: 0 }, { transform: 'translateY(0) scale(1)', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.2,1.7,.4,1)' });
      sting(round);
      return wait(hold || 1600).then(() => anim(g, [{ opacity: 1 }, { opacity: 0 }], { duration: 240 }).then(() => g.remove()));
    }
    async function hop(i, h, ms) {
      const a = cast[i].ch.animate([{ transform: 'none' }, { transform: 'translateY(-' + (h || 32) + 'px) scale(1.06,.94)' }, { transform: 'translateY(0) scale(.96,1.04)' }, { transform: 'none' }], { duration: ms || 520, easing: 'cubic-bezier(.2,1.6,.4,1)' });
      await a.finished.catch(() => { }); try { a.cancel(); } catch (e) { }
    }
    function place(i, x, y) {
      const c = cast[i];
      c.outer.style.transform = 'translate(' + x + 'px,' + (y === undefined ? baseY : y) + 'px) scale(' + S + ')';
      c.curX = x;
    }
    function face(i, dir) { cast[i].wrap.style.transform = dir < 0 ? 'scaleX(-1)' : 'scaleX(1)'; }

    function rAFmove(i, fromX, toX, dur, fromY, toY, spin) {
      const c = cast[i], rid = runId, t0 = performance.now();
      c.walker.classList.add('walk');
      face(i, toX >= fromX ? 1 : -1);
      return new Promise(res => {
        function frame(now) {
          if (rid !== runId) { c.walker.classList.remove('walk'); return res(); }
          const p = Math.min(1, (now - t0) / dur);
          const e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          const x = fromX + (toX - fromX) * e;
          const y = (fromY === undefined) ? baseY : fromY + ((toY - fromY) * e);
          place(i, x, y);
          if (spin) c.wrap.style.transform = 'rotate(' + (spin * e) + 'deg)';
          if (p < 1) requestAnimationFrame(frame);
          else { place(i, toX, toY === undefined ? baseY : toY); c.walker.classList.remove('walk'); res(); }
        }
        requestAnimationFrame(frame);
      });
    }

    /* 入场 / 出场 */
    async function enter(i, style) {
      const c = cast[i], home = c.baseX;
      const fromLeft = i !== 1;
      style = style || EP.enter || 'walk';
      if (style === 'drop') {
        place(i, home, -520);
        c.walker.classList.remove('walk');
        await rAFmove(i, home, home, 460, -520, baseY, 0);
        dust(home + 70, GROUND - 6, 12); shake(10); flashHit(.35);
        const a = c.ch.animate([{ transform: 'scale(1.3,.72) translateY(10px)' }, { transform: 'scale(.92,1.1) translateY(-8px)' }, { transform: 'scale(1.04,.97)' }, { transform: 'none' }], { duration: 560, easing: 'ease-out' });
        await a.finished.catch(() => { }); try { a.cancel(); } catch (e) { }
      } else if (style === 'pop') {
        place(i, home);
        c.outer.style.opacity = 0;
        const a = c.outer.animate([{ opacity: 0, transform: 'translate(' + home + 'px,' + baseY + 'px) scale(' + (S * .4) + ')' },
                                   { opacity: 1, transform: 'translate(' + home + 'px,' + baseY + 'px) scale(' + (S * 1.08) + ')' },
                                   { opacity: 1, transform: 'translate(' + home + 'px,' + baseY + 'px) scale(' + S + ')' }],
          { duration: 520, easing: 'cubic-bezier(.2,1.6,.4,1)' });
        await a.finished.catch(() => { }); try { a.cancel(); } catch (e) { } c.outer.style.opacity = 1;
        sparks(home + 110, baseY + 60, 8); dust(home + 70, GROUND - 6, 8);
      } else if (style === 'flip') {
        place(i, fromLeft ? OFF_L : OFF_R);
        await rAFmove(i, fromLeft ? OFF_L : OFF_R, home, 1500, baseY, baseY, 360);
        c.wrap.style.transform = 'scaleX(1)';
      } else if (style === 'run') {
        place(i, fromLeft ? OFF_L : OFF_R);
        speedLines();
        await rAFmove(i, fromLeft ? OFF_L : OFF_R, home, 880, baseY, baseY, 0);
        dust(home + 60, GROUND - 6, 10); shake(6);
      } else {
        place(i, fromLeft ? OFF_L : OFF_R);
        await rAFmove(i, fromLeft ? OFF_L : OFF_R, home, 1450, baseY, baseY, 0);
        dust(home + 40, GROUND - 6, 7);
      }
    }
    async function exit(i, style) {
      const c = cast[i];
      const dir = c.curX > 600 ? 1 : -1;
      style = style || EP.exit || 'walk';
      if (style === 'drop') { await rAFmove(i, c.curX, c.curX, 460, baseY, -560, 0); }
      else if (style === 'pop') {
        const a = c.outer.animate([{ opacity: 1, transform: 'translate(' + c.curX + 'px,' + baseY + 'px) scale(' + S + ')' },
                                   { opacity: 0, transform: 'translate(' + c.curX + 'px,' + baseY + 'px) scale(' + (S * .5) + ')' }],
          { duration: 380, easing: 'ease-in' });
        await a.finished.catch(() => { }); try { a.cancel(); } catch (e) { }
        place(i, dir > 0 ? OFF_R : OFF_L); c.outer.style.opacity = 1;
      } else if (style === 'flip') { await rAFmove(i, c.curX, dir > 0 ? OFF_R : OFF_L, 1500, baseY, baseY, 360); c.wrap.style.transform = 'scaleX(1)'; }
      else if (style === 'run') { speedLines(); await rAFmove(i, c.curX, dir > 0 ? OFF_R : OFF_L, 900, baseY, baseY, 0); }
      else { await rAFmove(i, c.curX, dir > 0 ? OFF_R : OFF_L, 1600, baseY, baseY, 0); }
    }

    /* ---------- 背景动起来 ---------- */
    function ambientStart() {
      sceneAnims.forEach(function (it) { if (it && it.el) { ambAnims.push(it.el.animate(it.frames, it.opts)); } });
      sceneSpawners.forEach(function (fn) { const id = fn(); if (id) ambTimers.push(id); });

      if (P.rays) { const r = layers.bgFar.querySelector('#sunRays'); if (r && P.sun) { r.style.transformOrigin = P.sun.x + 'px ' + P.sun.y + 'px'; r.style.transformBox = 'view-box'; ambAnims.push(r.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 46000, iterations: Infinity, easing: 'linear' })); } }
      // 云
      for (let i = 0; i < (P.clouds || 0); i++) {
        const s = .55 + Math.random() * .6, y = 70 + Math.random() * 170;
        const g = el('g', { opacity: (.6 + Math.random() * .35).toFixed(2) });
        g.appendChild(el('ellipse', { cx: 0, cy: 0, rx: 64 * s, ry: 30 * s }));
        g.appendChild(el('ellipse', { cx: 48 * s, cy: 7 * s, rx: 46 * s, ry: 23 * s }));
        g.appendChild(el('ellipse', { cx: -44 * s, cy: 9 * s, rx: 38 * s, ry: 20 * s }));
        cloudsG.appendChild(g);
        const dur = 24000 + Math.random() * 16000;
        ambAnims.push(g.animate([{ transform: 'translate(-260px,' + y + 'px)' }, { transform: 'translate(1460px,' + (y - 18) + 'px)' }],
          { duration: dur, iterations: Infinity, delay: -Math.random() * dur, easing: 'linear' }));
      }
      /* rich: 蝴蝶 */
      if (P.rich) {
        for (let i = 0; i < 4; i++) {
          const bg2 = el('g');
          bg2.appendChild(el('path', { d: 'M0 0 q-14 -16 -18 -4 q-3 10 18 4 Z', fill: '#ffb3c8' }));
          bg2.appendChild(el('path', { d: 'M0 0 q14 -16 18 -4 q3 10 -18 4 Z', fill: '#ffb3c8' }));
          bg2.appendChild(el('path', { d: 'M0 0 q-10 14 -14 6 q-2 -8 14 -6 Z', fill: '#ffd9e6' }));
          bg2.appendChild(el('path', { d: 'M0 0 q10 14 14 6 q2 -8 -14 -6 Z', fill: '#ffd9e6' }));
          layers.ambient.appendChild(bg2);
          const x0 = 120 + Math.random() * 900, y0 = 380 + Math.random() * 180;
          ambAnims.push(bg2.animate([
            { transform: 'translate(' + x0 + 'px,' + y0 + 'px) rotate(-8deg)' },
            { transform: 'translate(' + (x0 + 90) + 'px,' + (y0 - 60) + 'px) rotate(10deg)' },
            { transform: 'translate(' + (x0 + 180) + 'px,' + (y0 + 10) + 'px) rotate(-6deg)' }
          ], { duration: 5200 + Math.random() * 3200, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }));
          ambAnims.push(bg2.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(.5)' }, { transform: 'scaleX(1)' }],
            { duration: 420, iterations: Infinity, easing: 'ease-in-out' }));
        }
      }
      /* rich2: 小物件动起来 */
      if (P.rich2) {
        /* 风车叶片 */
        const wb = layers.bgMid.querySelector('#windmillBlades');
        if (wb) {
          wb.style.transformBox = 'fill-box';
          wb.style.transformOrigin = 'center';
          ambAnims.push(wb.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 12000, iterations: Infinity, easing: 'linear' }));
        }
        /* 小羊起伏 */
        ['#sheep0', '#sheep1'].forEach((sid, i) => {
          const s = layers.bgMid.querySelector(sid);
          if (!s) return;
          const bx = +s.dataset.x, by = +s.dataset.y, bs = +s.dataset.s;
          const base = 'translate(' + bx + 'px,' + by + 'px) scale(' + bs + ')';
          ambAnims.push(s.animate([{ transform: base }, { transform: 'translate(' + bx + 'px,' + (by - 4) + 'px) scale(' + bs + ')' }, { transform: base }],
            { duration: 2400 + i * 500, iterations: Infinity, easing: 'ease-in-out' }));
        });
        /* 鸟群：定时从远处飞过 */
        ambTimers.push(setInterval(() => {
          const n = 3 + Math.floor(Math.random() * 3);
          const g2 = el('g', { fill: 'none', stroke: '#4a6b58', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .8 });
          for (let i = 0; i < n; i++) {
            const b = el('g', { transform: 'translate(' + (i * 26) + ',' + (i % 2 ? -14 : 0) + ')' });
            b.appendChild(el('path', { d: 'M0 0 q8 -8 16 0' }));
            b.appendChild(el('path', { d: 'M16 0 q8 -8 16 0' }));
            g2.appendChild(b);
          }
          const y = 120 + Math.random() * 120;
          g2.setAttribute('transform', 'translate(-120,' + y + ')');
          layers.bgFar.appendChild(g2);
          g2.animate([{ transform: 'translate(-120px,' + y + 'px)' }, { transform: 'translate(1320px,' + (y - 60) + 'px)' }],
            { duration: 11000 + Math.random() * 5000, easing: 'linear' }).finished.then(() => g2.remove()).catch(() => g2.remove());
        }, 5200));
        /* 蒲公英种子 */
        ambTimers.push(setInterval(() => {
          const d = el('g', { opacity: .9 });
          d.appendChild(el('circle', { cx: 0, cy: 0, r: 2.4, fill: '#ffffff' }));
          for (let k = 0; k < 6; k++) {
            const a = k * Math.PI / 3;
            d.appendChild(el('path', { d: 'M0 0 L' + (Math.cos(a) * 7) + ' ' + (Math.sin(a) * 7), stroke: '#ffffff', 'stroke-width': 1.2, opacity: .8 }));
          }
          const x = 60 + Math.random() * 500, y = 300 + Math.random() * 200;
          d.setAttribute('transform', 'translate(' + x + ',' + y + ')');
          layers.ambient.appendChild(d);
          d.animate([{ transform: 'translate(' + x + 'px,' + y + 'px) rotate(0)' }, { transform: 'translate(' + (x + 260) + 'px,' + (y - 90) + 'px) rotate(90deg)' }],
            { duration: 9000 + Math.random() * 4000, easing: 'linear' }).finished.then(() => d.remove()).catch(() => d.remove());
        }, 1400));
        /* 芦苇随风摆 */
        [[40, 596], [96, 604], [900, 600], [1160, 606]].forEach(([x, y], i) => {
          for (let k = 0; k < 4; k++) {
            const reed = el('path', { d: 'M' + (x + k * 9) + ' ' + (y + 10) + ' q' + (6 + k) + ' -34 2 -58', fill: 'none', stroke: ['#5f9a4e', '#6faa58', '#4e8a44'][k % 3], 'stroke-width': 3.5, 'stroke-linecap': 'round' });
            layers.bgMid.appendChild(reed);
            ambAnims.push(reed.animate([{ transform: 'rotate(-4deg)' }, { transform: 'rotate(5deg)' }], { duration: 2200 + k * 260 + i * 120, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out', transformOrigin: (x + k * 9) + 'px ' + (y + 10) + 'px' }));
          }
        });
      }
      // 海浪
      ['wave0', 'wave1', 'wave2'].forEach((wid, i) => {
        const w = layers.bgMid.querySelector('#' + wid);
        if (w) ambAnims.push(w.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-240px)' }], { duration: 6000 + i * 1800, iterations: Infinity, easing: 'linear' }));
      });
      // 海浪
      ['wave0', 'wave1', 'wave2'].forEach((wid, i) => {
        const w = layers.bgMid.querySelector('#' + wid);
        if (w) ambAnims.push(w.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-240px)' }], { duration: 6000 + i * 1800, iterations: Infinity, easing: 'linear' }));
      });
      // 草
      layers.bgMid.querySelectorAll('.blade').forEach((b, i) => ambAnims.push(b.animate([{ transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }], { duration: 1500 + i * 210, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' })));
      // 星星眨眼
      layers.bgFar.querySelectorAll('[data-tw]').forEach((s, i) => ambAnims.push(s.animate([{ opacity: .15 }, { opacity: 1 }, { opacity: .15 }], { duration: 1800 + Math.random() * 2600, iterations: Infinity, easing: 'ease-in-out', delay: -Math.random() * 2000 })));
      // 萤火虫
      for (let i = 0; i < (P.fireflies || 0); i++) {
        const f = el('circle', { cx: 0, cy: 0, r: 2.6 + Math.random() * 2.4, fill: '#fff3a0', opacity: .9 });
        flyG.appendChild(f);
        const x = Math.random() * W, y = 320 + Math.random() * 260;
        ambAnims.push(f.animate([{ transform: 'translate(' + x + 'px,' + y + 'px)' }, { transform: 'translate(' + (x + 40 - Math.random() * 80) + 'px,' + (y - 30 - Math.random() * 50) + 'px)' }, { transform: 'translate(' + x + 'px,' + y + 'px)' }],
          { duration: 3200 + Math.random() * 3600, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }));
        ambAnims.push(f.animate([{ opacity: .1 }, { opacity: 1 }, { opacity: .1 }], { duration: 1400 + Math.random() * 1800, iterations: Infinity, easing: 'ease-in-out' }));
      }
      // 雪
      if (P.snow) {
        ambTimers.push(setInterval(() => {
          const c = el('circle', { cx: 0, cy: 0, r: 2 + Math.random() * 3.4, fill: '#ffffff', opacity: .9 });
          const x = Math.random() * W;
          layers.ambient.appendChild(c);
          c.animate([{ transform: 'translate(' + x + 'px,-20px)' }, { transform: 'translate(' + (x + 40 - Math.random() * 80) + 'px,720px)' }],
            { duration: 6000 + Math.random() * 4000, easing: 'linear' }).finished.then(() => c.remove()).catch(() => c.remove());
        }, 260));
      }
      // 雪
      if (P.snow) {
        ambTimers.push(setInterval(() => {
          const c = el('circle', { cx: 0, cy: 0, r: 2 + Math.random() * 3.4, fill: '#ffffff', opacity: .9 });
          const x = Math.random() * W;
          layers.ambient.appendChild(c);
          c.animate([{ transform: 'translate(' + x + 'px,-20px)' }, { transform: 'translate(' + (x + 40 - Math.random() * 80) + 'px,720px)' }],
            { duration: 6000 + Math.random() * 4000, easing: 'linear' }).finished.then(() => c.remove()).catch(() => c.remove());
        }, 260));
      }
      // 花瓣 / 落叶
      if (P.petals) {
        ambTimers.push(setInterval(() => {
          const p = el('path', { d: 'M0 0 q7 -6 13 0 q6 -6 13 0', fill: 'none', stroke: P.warm ? '#ffb07a' : '#7fc9a4', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .7 });
          const y = 140 + Math.random() * 380;
          layers.ambient.appendChild(p);
          p.animate([{ transform: 'translate(-40px,' + y + 'px) rotate(0)', opacity: 0 },
                     { transform: 'translate(420px,' + (y - 24) + 'px) rotate(18deg)', opacity: .75, offset: .4 },
                     { transform: 'translate(1260px,' + (y + 30) + 'px) rotate(46deg)', opacity: 0 }],
            { duration: 9000 + Math.random() * 4000, easing: 'linear' }).finished.then(() => p.remove()).catch(() => p.remove());
        }, 850));
      }
    }
    function ambientStop() {
      ambAnims.forEach(a => { try { a.cancel(); } catch (e) { } }); ambAnims = [];
      ambTimers.forEach(t => clearInterval(t)); ambTimers = [];
      layers.ambient.innerHTML = ''; cloudsG.innerHTML = '';
    }

    /* ---------- 拆开演示 ---------- */
    function splitDemo(x, y) {
      const g = el('g'); layers.fx.appendChild(g);
      const bigG = el('g');
      bigG.appendChild(el('rect', { x: -95, y: -58, width: 190, height: 116, rx: 26, fill: '#ffd97a', stroke: '#123024', 'stroke-width': 4 }));
      g.appendChild(bigG);
      anim(bigG, [{ transform: 'translate(' + x + ',' + y + ') scale(0)', opacity: 0 }, { transform: 'translate(' + x + ',' + y + ') scale(1.1)', opacity: 1, offset: .55 }, { transform: 'translate(' + x + ',' + y + ') scale(1)', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,1.5,.4,1)' });
      setTimeout(() => {
        anim(bigG, [{ opacity: 1 }, { opacity: 0, transform: 'translate(' + x + ',' + y + ') scale(1.12)' }], { duration: 220 });
        [[-150, 0], [0, -74], [150, 0]].forEach((p, i) => {
          const rg = el('g');
          rg.appendChild(el('rect', { x: -34, y: -24, width: 68, height: 48, rx: 12, fill: '#ffd97a', stroke: '#123024', 'stroke-width': 3.5 }));
          g.appendChild(rg);
          anim(rg, [{ transform: 'translate(' + x + ',' + y + ') scale(.4)', opacity: 0 }, { transform: 'translate(' + (x + p[0]) + ',' + (y + p[1]) + ') scale(1)', opacity: 1 }], { duration: 520, delay: i * 90, easing: 'cubic-bezier(.2,1.4,.4,1)' });
        });
        setTimeout(() => {
          [[-210, 40], [-90, 92], [60, 92], [190, 40], [-150, -96], [140, -96]].forEach((p, i) => {
            const cg = el('g');
            cg.appendChild(el('circle', { cx: 0, cy: 0, r: 20, fill: '#ffd97a', stroke: '#123024', 'stroke-width': 3 }));
            g.appendChild(cg);
            anim(cg, [{ transform: 'translate(' + x + ',' + y + ') scale(.3)', opacity: 0 }, { transform: 'translate(' + (x + p[0]) + ',' + (y + p[1]) + ') scale(1)', opacity: 1 }], { duration: 460, delay: i * 60, easing: 'cubic-bezier(.2,1.4,.4,1)' });
          });
          sparks(x, y, 10);
        }, 700);
      }, 560);
    }

    /* ---------- 剧本：questions 条数决定问几个（见下方 OPENERS） ---------- */
    async function run() {
      const id = ++runId, alive = () => id === runId;
      A.splice(0).forEach(a => { try { a.cancel(); } catch (e) { } });
      ambientStop();
      layers.words.innerHTML = ''; layers.fx.innerHTML = '';
      fade.setAttribute('opacity', 1); flash.setAttribute('opacity', 0); logo.setAttribute('opacity', 0);
      const navA = ui.querySelector('a');
      ttlEl.classList.remove('show'); if (navA) navA.classList.remove('show'); replayBtn.classList.remove('show');
      cast.forEach((c, i) => {
        c.outer.getAnimations().forEach(a => { try { a.cancel(); } catch (e) { } });
        c.ch.getAnimations().forEach(a => { try { a.cancel(); } catch (e) { } });
        c.walker.classList.remove('walk');
        c.ch.style.transform='';
        c.wrap.style.transform = 'scaleX(1)';
        c.outer.style.opacity = 1;
        const sx = i === 1 ? OFF_R : OFF_L;
        place(i, sx); c.curX = sx;
      });
      ambientStart();
      if (musicOn) { bar = 0; nextT = actx.currentTime + .1; }

      await wait(220); if (!alive()) return;
      anim(fade, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: 'ease-out' });
      await wait(600); if (!alive()) return;

      /* ── 剧本：全部都是 2 问 2 答 ──
         · questions 最后一条 = 收尾问句（那……怎么分解问题？）→ 三人一起出场 + 拆解演示
         · 其余各条 = 开场候选，每次随机抽 1 条 → 单人出场回答
         · 只给 1 条时：只问这 1 个，直接接拆解演示 */
      const QARR = (Array.isArray(EP.questions) && EP.questions.length) ? EP.questions : ['那……怎么分解问题？'];
      const NQ = QARR.length;
      const LAST = NQ - 1;
      const FINAL_Q = QARR[LAST];
      const OPENER_Q = NQ > 1 ? QARR[Math.floor(Math.random() * LAST)] : QARR[0];   /* 开场：随机 1 条 */

      if (NQ === 1) {
        await question(QARR[0], 1600, TQ[0]);
        if (!alive()) return;
        await wait(240);
        await Promise.all(cast.map(function (_, i) { return enter(i, EP.enter); }));
        if (!alive()) return;
        splitDemo(600, 196);
        await wait(240); if (!alive()) return;
        await answer(ANSWERS[3], 2000, TA[LAST % TA.length], 3);
        if (!alive()) return;
      } else {
        /* 第 1 问：开场问题（随机 1 条），单人出场回答 */
        await question(OPENER_Q, 1350, TQ[0]);
        if (!alive()) return;
        await enter(0, EP.enter);
        if (!alive()) return;
        await answer(ANSWERS[0], 1650, TA[0], 0);
        sparks(cast[0].curX + 110, baseY + 40, 8);
        await hop(0, 30, 480);
        if (!alive()) return;
        await exit(0, EP.exit);
        if (!alive()) return;

        /* 第 2 问：收尾句，三人一起进来回答 + 拆开演示 */
        await wait(240);
        await question(FINAL_Q, 1350, TQ[LAST % TQ.length]);
        if (!alive()) return;
        await Promise.all(cast.map(function (_, i) { return enter(i, EP.enter); }));
        if (!alive()) return;
        splitDemo(600, 196);
        await wait(240); if (!alive()) return;
        await answer(ANSWERS[3], 2000, TA[LAST % TA.length], 3);
        if (!alive()) return;
      }

      /* 结尾标题 */
      anim(glow, [{ opacity: 0 }, { opacity: .8 }], { duration: 700, easing: 'ease-out' });   /* 只加光晕，不压暗背景 */
      logo.setAttribute('opacity', 1);
      anim(logoMain, [{ transform: 'translateY(36px) scale(1.35)', opacity: 0 }, { transform: 'translateY(0) scale(1)', opacity: 1 }], { duration: 620, easing: 'cubic-bezier(.2,1.4,.4,1)' });
      anim(shine, [{ transform: 'translateX(-320px) skewX(-20deg)' }, { transform: 'translateX(1010px) skewX(-20deg)' }], { duration: 920, delay: 380, easing: 'ease-in-out' });
      await wait(480); if (!alive()) return;
      sparks(600, 270, 16); shake(6);
      cast.forEach((c, i) => anim(c.ch, [{ transform: 'none' }, { transform: 'translateY(-32px)' }, { transform: 'none' }], { duration: 520, delay: i * 90, easing: 'cubic-bezier(.2,1.6,.4,1)' }));
      await wait(900); if (!alive()) return;
      ttlEl.classList.add('show'); if (navA) navA.classList.add('show'); replayBtn.classList.add('show');

      /* 可选回调：整套播完（供课程开场的遮罩自动收起） */
      if (typeof EP.onDone === 'function') { try { EP.onDone(); } catch (e) { } }
    }

    if (soundBtn) soundBtn.addEventListener('click', e => { e.stopPropagation(); musicOn ? musicStop() : musicStart(); });
    document.addEventListener('pointerdown', () => { if (!musicOn) musicStart(); }, { once: true });
    document.addEventListener('keydown', () => { if (!musicOn) musicStart(); }, { once: true });
    /* ---------- 默认开声音 ---------- */
    try { musicStart(); } catch (e) { }              /* 进页面就尝试开（浏览器可能先挂起） */
    function ensureAudio() {
      try {
        if (!actx) { musicStart(); return; }
        if (actx.state === 'suspended') actx.resume();
      } catch (e) { }
    }
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
      document.addEventListener(ev, ensureAudio, { once: true });
    });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) ensureAudio(); });
    replayBtn.addEventListener('click', run);
    replayBtn.addEventListener('click', e => e.stopPropagation());
    run();
    return { stop: stop };
  }

  window.N0Engine = { start: start };
})();
