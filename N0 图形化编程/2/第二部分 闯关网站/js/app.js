/* ============================================================
   主程序：闯关地图 → 讲解 → 10判断 → 10选择 → 10填空 → 执行程序
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- 关卡清单（按文件顺序） ---------------- */
  const LESSONS = [
    window.LESSON_01,
    window.LESSON_02,
    window.LESSON_03,
    window.LESSON_04,
    window.LESSON_05,
    window.LESSON_06,
    window.LESSON_07,
    window.LESSON_08,
    window.LESSON_09,
    window.LESSON_10,
    window.LESSON_11,
    window.LESSON_12,
    window.LESSON_13,
    window.LESSON_14,
    window.LESSON_15,
    window.LESSON_16,
    window.LESSON_17,
    window.LESSON_18,
    window.LESSON_19,
    window.LESSON_20,
    window.LESSON_21,
    window.LESSON_22,
    window.LESSON_23,
    window.LESSON_24,
    window.LESSON_25,
    window.LESSON_26,
    window.LESSON_27,
    window.LESSON_28,
    window.LESSON_29,
    window.LESSON_30,
    window.LESSON_31,
    window.LESSON_32,
    window.LESSON_33,
    window.LESSON_34,
    window.LESSON_35,
    window.LESSON_36,
    window.LESSON_37,
    window.LESSON_38,
    window.LESSON_39,
    window.LESSON_40,
    window.LESSON_41,
    window.LESSON_42,
    window.LESSON_43,
    window.LESSON_44,
    window.LESSON_45,
    window.LESSON_46,
    window.LESSON_47,
    window.LESSON_48,
    window.LESSON_49,
    window.LESSON_50,
    window.LESSON_51
  ];
  const N_TF = 10, N_MC = 10, N_FILL = 10;
  const TOTAL_Q = N_TF + N_MC + N_FILL;

  const PER_ROW = 5;

  /** 这一课用哪只动物：有指定且已登记就用它，否则按全局课号在动物表里轮一个 */
  function animalOf(L) {
    if (L.animal && window.ANIMALS && window.ANIMALS[L.animal]) return L.animal;
    const order = window.ANIMAL_ORDER || ['turtle'];
    const n = lessonNum(L) || 1;
    return order[(n - 1) % order.length];
  }

  function lessonNum(L) {
    if (L.g) return L.g;                       // 游戏篇 / 进阶篇 用显式全局课号
    const m = String(L.no).match(/(\d+)/);
    return m ? parseInt(m[1], 10) : 0;
  }

  /** 算出当前章节里每一关在图上的百分比位置（蛇形排布）
      最多排两行，免得卡片叠在一起：关数多了就把每行放多一点 */
  function layout(list) {
    const n = list.length;
    const perRow = Math.min(5, Math.max(1, n));   /* 每行最多 5 个，卡片更大 */
    const rows = Math.ceil(n / perRow) || 1;
    const span = perRow === 1 ? 0 : 84 / (perRow - 1);
    return list.map((L, i) => {
      const row = Math.floor(i / perRow);
      const col = i % perRow;
      const x = perRow === 1 ? 50
        : (row % 2 === 0 ? (8 + col * span) : (92 - col * span));
      let y;
      if (rows === 1) y = 50;
      else y = 10 + row * (80 / (rows - 1));
      return { x, y, L, perRow };
    });
  }

  /* ---------------- 状态 ---------------- */
  const state = {
    screen: 'map',
    li: 0,
    phase: 'teach',
    qi: 0,
    answered: false,
    tfOk: 0, mcOk: 0, fillOk: 0,
    live: 0,
    hints: 0,
    starsTotal: 0,
    sound: true,
    done: {}
  };

  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      const s = JSON.parse(raw);
      state.done = s.done || {};
      state.sound = s.sound !== false;
      state.starsTotal = Object.values(state.done).reduce((a, b) => a + (b.stars || 0), 0);
    } catch (e) { /* 忽略 */ }
  }
  function save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        done: state.done, sound: state.sound
      }));
    } catch (e) { /* 忽略 */ }
  }
  load();

  /* ---------------- 小工具 ---------------- */
  /* 题头小徽章：每课在数据里写 icon: ['motion','arrow']，题目就带上对应的积木图标 */
  function qBadge(L) {
    var it = (L && L.icon) || ['events', 'flag'];
    if (!window.SB || !SB.colors[it[0]]) it = ['events', 'flag'];
    var c = SB.colors[it[0]] || { bg: '#FFBF00' };
    var ic = SB.icon(it[1]) || SB.icon('flag');
    return '<span class="qbadge" style="background:' + c.bg + '">' +
      '<svg width="15" height="15" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">' + ic + '</svg></span>';
  }

  const $ = id => document.getElementById(id);
  const stage = () => $('stage');
  const esc = s => String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  /* ---------------- 声音 ---------------- */
  let actx = null;
  function beep(kind) {
    if (!state.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const now = actx.currentTime;
      const notes = kind === 'ok' ? [660, 880, 1175]
        : kind === 'bad' ? [300, 220]
          : kind === 'win' ? [523, 659, 784, 1046] : [520];
      notes.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        const t0 = now + i * 0.09;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.16, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
        o.connect(g); g.connect(actx.destination);
        o.start(t0); o.stop(t0 + 0.26);
      });
    } catch (e) { /* 忽略 */ }
  }

  /* ---------------- 动物伙伴 ---------------- */
  let bubbleTimer = null;
  function paintBuddy(animalKey, mood) {
    const box = $('buddyInner');
    if (!box) return;
    box.innerHTML = window.renderAnimal(animalKey, mood || 'normal');
    const svg = box.querySelector('svg');
    if (svg) { svg.style.width = '100%'; svg.style.height = 'auto'; }
  }
  function buddyReact(mood) {
    const box = $('buddyInner');
    if (!box) return;
    if (mood === 'happy') {
      box.classList.remove('sad'); box.classList.add('happy');
      setTimeout(() => box.classList.remove('happy'), 1200);
    } else if (mood === 'sad') {
      box.classList.remove('happy'); box.classList.add('sad');
      setTimeout(() => box.classList.remove('sad'), 1600);
    }
    paintBuddy(state.curAnimal, mood === 'happy' || mood === 'sad' ? mood : 'normal');
  }
  function buddySay(text, mood) {
    buddyReact(mood);
    const b = $('bubble');
    if (!b) return;
    if (text) {
      b.textContent = text;
      b.classList.add('show');
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => b.classList.remove('show'), 2600);
    }
  }
  function showBuddy(v) {
    const w = $('buddy');
    if (w) w.style.display = v ? 'block' : 'none';
    if (!v) { const b = $('bubble'); if (b) b.classList.remove('show'); }
  }

  /* ---------------- 星星特效 ---------------- */
  function sparks() {
    const glyphs = ['⭐', '✨', '🌟', '💫'];
    for (let i = 0; i < 9; i++) {
      const s = document.createElement('div');
      s.className = 'spark';
      s.textContent = glyphs[i % glyphs.length];
      s.style.left = (window.innerWidth - 200 + Math.random() * 100) + 'px';
      s.style.top = (window.innerHeight - 180 + Math.random() * 80) + 'px';
      s.style.setProperty('--dx', (Math.random() * 220 - 110) + 'px');
      s.style.setProperty('--dy', (-90 - Math.random() * 150) + 'px');
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1100);
    }
  }

  /* ---------------- 顶栏 ---------------- */
  function updateHud() {
    const L = LESSONS[state.li];
    const onMap = state.screen === 'map';
    $('hudTitle').textContent = onMap ? 'Scratch 进阶闯关' : (L.no + ' · ' + L.title);
    $('hudStars').textContent = '⭐ ' + state.starsTotal;
    $('hudSound').textContent = state.sound ? '🔊 声音开' : '🔇 声音关';
    $('hudHome').style.visibility = onMap ? 'hidden' : 'visible';

    let pct = 0;
    if (!onMap) {
      if (state.phase === 'teach' || state.phase === 'bridge') pct = 0;
      else if (state.phase === 'tf') pct = state.qi / TOTAL_Q * 100;
      else if (state.phase === 'mc') pct = (N_TF + state.qi) / TOTAL_Q * 100;
      else if (state.phase === 'fill') pct = (N_TF + N_MC + state.qi) / TOTAL_Q * 100;
      else pct = 100;
    }
    $('hudBar').style.width = pct + '%';
  }

  /* ============================================================
     地图
     ============================================================ */
  const CHAPTERS = [
    { name: '初级 · 8 个作品', vol: '进阶篇', from: 1, to: 24 },
    { name: '中级 · 9 个作品', vol: '进阶篇', from: 25, to: 51 }
  ];

  let curChapter = 0;

  function chaptersWithLessons() {
    const real = CHAPTERS.map((c, i) => ({
      idx: i, name: c.name,
      lessons: LESSONS.filter(L => {
        const n = lessonNum(L);
        return n >= c.from && n <= c.to;
      })
    })).filter(c => c.lessons.length > 0);
    /* 最后加一页「全部」，所有课一次看全 */
    real.push({ idx: 99, name: '全部 · ' + LESSONS.length + ' 课', lessons: LESSONS.slice() });
    return real;
  }

  function renderMap() {
    state.screen = 'map';
    const bb = $('buddy');
    if (bb) bb.classList.remove('small');
    showBuddy(false);

    const chs = chaptersWithLessons();
    if (!chs.length) { stage().innerHTML = '<div class="card">还没有关卡</div>'; return; }
    if (!chs.some(c => c.idx === curChapter)) curChapter = chs[0].idx;
    const cur = chs.find(c => c.idx === curChapter);
    const placed = layout(cur.lessons);

    /* 路径：把这些点用一条蛇形曲线连起来 */
    const pts = placed.map(p => ({ x: p.x * 10, y: p.y * 6 }));
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const sameRow = Math.abs(a.y - b.y) < 1;
      if (sameRow) {
        d += ` L ${b.x} ${b.y}`;
      } else {
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        d += ` Q ${mx} ${a.y} ${mx} ${my} Q ${mx} ${b.y} ${b.x} ${b.y}`;
      }
    }

    const tabs = chs.map(c => {
      const done = c.lessons.filter(L => state.done[L.id]).length;
      const active = c.idx === curChapter;
      return `<button class="chtab${active ? ' on' : ''}" data-c="${c.idx}">
        ${c.name}<span>${done}/${c.lessons.length}</span></button>`;
    }).join('');

    const stops = placed.map(p => {
      const L = p.L, rec = state.done[L.id];
      const idx = LESSONS.indexOf(L);
      const stars = rec ? rec.stars : 0;
      const label = rec ? `⭐ ${stars} / ${TOTAL_Q}` : '还没玩';
      const w = Math.round(86 / p.perRow * 100) / 100;   /* 百分比，留一点缝 */
      return `<button class="stop" style="left:${p.x}%;top:${p.y}%;width:${w}%" data-i="${idx}">
        <div class="plate">
          <div class="animal">${window.renderAnimal(animalOf(L), 'normal')}</div>
          <div class="nm">${L.no}<br>${L.title}</div>
          <div class="ds">${L.desc}</div>
          <div class="prog" style="${rec ? '' : 'color:#b9c9b5'}">${label}</div>
        </div>
      </button>`;
    }).join('');

    const gotAll = Object.values(state.done).reduce((a, b) => a + (b.stars || 0), 0);
    const maxAll = LESSONS.length * TOTAL_Q;

    stage().innerHTML = `
      <div id="mapWrap">
        <div class="chtabs">${tabs}</div>
        <svg class="mapbg" viewBox="0 0 1000 600" preserveAspectRatio="none">
          <ellipse cx="500" cy="320" rx="520" ry="300" fill="#a8dd7d" opacity=".28"/>
          <path d="${d}" fill="none" stroke="#ffffff" stroke-width="24"
                stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
          <path d="${d}" fill="none" stroke="#e7d7a8" stroke-width="13"
                stroke-linecap="round" stroke-linejoin="round"/>
          <path d="${d}" fill="none" stroke="#fff6d6" stroke-width="5"
                stroke-dasharray="12 18" stroke-linecap="round"/>
        </svg>
        <div class="mapnote">${cur.name} · 点一只小动物开始　⭐ ${gotAll} / ${maxAll}</div>
        ${stops}
      </div>`;
    // 行数越多地图越高，#stage 会出滚动条
    var wrapEl = stage().querySelector('#mapWrap');
    if (wrapEl && wrapEl.style) {
      var rowsN = Math.max(1, Math.ceil(cur.lessons.length / 5));
      wrapEl.style.height = (rowsN * 300 + 120) + 'px';
    }


    stage().querySelectorAll('.chtab').forEach(b => {
      b.onclick = () => { curChapter = +b.dataset.c; renderMap(); };
    });
    stage().querySelectorAll('.stop').forEach(b => {
      b.onclick = () => gateIntro(() => startLesson(+b.dataset.i));
    });
    updateHud();
  }

  /* ============================================================
     开始一关
     ============================================================ */
  /* 片头：每门课每天第一次点开小课时先播，播完/跳过后再进课（_开场动画/intro.js） */
  function gateIntro(run) {
      if (window.N0Intro && typeof window.N0Intro.gate === "function") return window.N0Intro.gate(run);
    return run();
  }

  function startLesson(i) {
    const bb = $('buddy');
    if (bb) bb.classList.remove('small');
    state.li = i;
    state.curAnimal = animalOf(LESSONS[i]);
    state.phase = 'teach';
    state.qi = 0;
    state.tp = 0;   // 讲解从第 1 页开始（否则会接着上一课翻到的那一页）
    state.wp = 0;
    state.answered = false;
    state.tfOk = 0; state.mcOk = 0; state.fillOk = 0;
    state.hints = 0;
    state.live = 0;
    state.screen = 'lesson';
    showBuddy(true);
    paintBuddy(state.curAnimal, 'normal');
    render();
  }

  function gotoPhase(p) {
    state.phase = p;
    state.qi = 0;
    state.tp = 0;   // 讲解第几页
    state.wp = 0;   // 程序详解第几段
    state.answered = false;
    render();
  }

  /* 小圆点：现在停在第几页 */
  function pgDots(n, i) {
    let h = '<div class="pgdots">';
    for (let k = 0; k < n; k++) {
      h += `<i class="${k === i ? 'on' : (k < i ? 'done' : '')}"></i>`;
    }
    return h + '</div>';
  }

  /* 讲解讲完了，下一步去哪：有程序详解就先看程序 */
  function afterTeach(L) { return L.walk ? 'walk' : 'bridge'; }

  function render() {
    if (state.screen === 'map') { renderMap(); return; }
    const L = LESSONS[state.li];
    if (state.phase === 'teach') renderTeach(L);
    else if (state.phase === 'walk') renderWalk(L);
    else if (state.phase === 'bridge') renderBridge(L);
    else if (state.phase === 'tf') renderTF(L);
    else if (state.phase === 'mc') renderMC(L);
    else if (state.phase === 'fill') renderFill(L);
    else if (state.phase === 'run') renderRun(L);
    else if (state.phase === 'result') renderResult(L);
    updateHud();
  }

  /* ============================================================
     ① 讲解
     ============================================================ */
  function renderTeach(L) {
    if (L.teach.pages) { renderTeachPages(L); return; }
    const t = L.teach;
    stage().innerHTML = `
      <div class="card">
        <span class="tag blue">${L.no} · 先看知识点</span>
        <h2>${L.title}</h2>
        <p style="font-size:18px">${t.lead}</p>
        ${t.body.map(x => `<p>${x}</p>`).join('')}
        <div class="demo">
          ${t.demo}
          <div class="demo-note">▶ ${t.note}</div>
        </div>
        <div class="keys">${t.keys.map(k => `<div>${k}</div>`).join('')}</div>
        <p class="sub" style="margin:0">💡 ${t.tip}</p>
        <div class="row">
          <button class="btn primary" id="go">看完了，做 10 道判断题 →</button>
          <button class="btn ghost" id="back">← 回到闯关地图</button>
        </div>
      </div>`;
    $('go').onclick = () => gotoPhase(afterTeach(L));
    $('back').onclick = renderMap;
    buddySay('我们先看知识点～', 'normal');
  }

  /* ---------- ①-a 多页讲解（新） ---------- */
  /* 把整个作品拆成几个子问题，标出「这一课只解决第几个」
     —— 每一课的第 1 页都会出现这张拆解条，让小朋友知道自己在哪一块 */
  function decompHtml(L) {
    const d = L.decomp;
    if (!d || !d.items || !d.items.length) return '';
    const cur = lessonNum(L);
    const items = d.items.map((it, k) => {
      const on = it.lesson === cur;
      const tag = on ? '<em class="on">本课</em>'
        : `<em>第 ${it.lesson} 课</em>`;
      const c = ['mint', 'sky', 'sun', 'pink'][k % 4];
      return `<li class="c-${c}${on ? ' on' : ''}"><i>${k + 1}</i><span>${SB.highlight(it.t)}</span>${tag}</li>`;
    }).join('');
    return `<div class="decomp">
      <div class="dt">🧩 ${SB.highlight(d.title || '把作品拆成几个小问题')}</div>
      <ol>${items}</ol>
    </div>`;
  }

  /* 讲解页的三种「版式零件」：
     · list  分解列表（①②③ 各是什么）
     · kv    功能 / 玩法 / 作用 表
     · code  代码分块（一块积木 + 几条要点） */
  /* 分解列表：一条一张彩色卡片（表情 + 彩色标题 + 说明），本课那条带「本课」小旗 */
  const LIST_COLORS = ['mint', 'sky', 'sun', 'pink', 'lav'];
  const LIST_EMOJI = ['✨', '🌟', '🎈', '🍀'];

  function listHtml(items) {
    const lis = items.map((it, i) => {
      const c = LIST_COLORS.includes(it.c) ? it.c : LIST_COLORS[i % LIST_COLORS.length];
      const e = it.e || LIST_EMOJI[i % LIST_EMOJI.length];
      const k = it.k ? `<em class="tno">${esc(it.k)}</em>` : '';
      return `<li class="c-${c}${it.on ? ' on' : ''}">` +
        `<span class="tico" aria-hidden="true">${esc(e)}</span>` +
        `<div class="tbody"><b>${k}${SB.highlight(it.t || '')}</b>` +
        (it.d ? `<span>${SB.highlight(it.d)}</span>` : '') + '</div>' +
        (it.on ? '<em class="tflag">本课</em>' : '') +
        '</li>';
    }).join('');
    return `<ul class="tlist">${lis}</ul>`;
  }

  /* 功能 / 玩法 / 作用：一行一张彩色小卡片（表情 + 彩色标题 + 说明） */
  const KV_COLORS = ['mint', 'sky', 'sun', 'pink', 'lav'];
  const KV_EMOJI = ['🎮', '🎯', '🧱', '✅'];

  function kvHtml(rows) {
    const one = (r, i) => {
      const c = KV_COLORS.includes(r.c) ? r.c : KV_COLORS[i % KV_COLORS.length];
      const e = r.e || KV_EMOJI[i % KV_EMOJI.length];
      return `<div class="kvrow c-${c}">` +
        `<span class="kvico" aria-hidden="true">${esc(e)}</span>` +
        `<div class="kvbody"><b>${SB.highlight(r.k || '')}</b>` +
        `<p>${SB.highlight(r.v || '')}</p></div></div>`;
    };
    return `<div class="kvlist">${rows.map(one).join('')}</div>`;
  }

  function codeHtml(secs, order) {
    const one = (s, i) => {
      const fig = s.blocks && s.blocks.length ? `<div class="demo">${SB.render(s.blocks)}</div>` : '';
      const pts = s.points && s.points.length
        ? `<ul class="points">${s.points.map(p => `<li>${SB.highlight(p)}</li>`).join('')}</ul>` : '';
      const c = ['mint', 'sky', 'sun'][((order || 0) + i) % 3];
      return `<div class="codesec c-${c}">
        <div class="cname"><i>${i + 1}</i>${SB.highlight(s.name || '这一段')}</div>
        ${fig}${pts}</div>`;
    };
    return `<div class="codelist">${secs.map(one).join('')}</div>`;
  }

  function renderTeachPages(L) {
    const pages = L.teach.pages;
    const n = pages.length;
    const i = Math.min(state.tp || 0, n - 1);
    const pg = pages[i];
    const last = i === n - 1;

    stage().innerHTML = `
      <div class="card">
        <span class="tag blue">${L.no} · 知识点 ${i + 1} / ${n}</span>
        ${pgDots(n, i)}
        <h2>${pg.t}</h2>
        ${(i === 0 || pg.decomp) ? decompHtml(L) : ''}
        ${pg.play ? `<div class="stagewrap"><div class="gamebox" data-game="${pg.play}"></div><div class="stagecap">🎮 先玩一下 · 点画面就能玩</div></div>` : ''}
        ${pg.demoStage ? `<div class="stagewrap"><div class="stagebox" data-demo="${pg.demoStage}"></div><div class="stagecap">▶ 画图演示 · 点画面可以重播</div></div>` : ''}
        ${pg.concept ? `<div class="stagewrap"><div class="stagebox conceptbox" data-concept="${pg.concept}"></div><div class="stagecap">▶ 原理演示 · 点画面可以重播</div></div>` : ''}
        ${pg.meta ? `<div class="stagewrap"><div class="stagebox metabox" data-meta="${pg.meta}"></div><div class="stagecap">▶ 概念动画 · 点画面可以重播</div></div>` : ''}
        ${(pg.p || []).map(x => `<p>${SB.highlight(x)}</p>`).join('')}
        ${pg.lead ? `<p class="lead">${SB.highlight(pg.lead)}</p>` : ''}
        ${pg.list ? listHtml(pg.list) : ''}
        ${pg.kv ? kvHtml(pg.kv) : ''}
        ${pg.code ? codeHtml(pg.code, Math.max(0, i - 2)) : ''}
        ${(pg.demoBlocks || pg.demo) ? `<div class="demo">${pg.demoBlocks ? ((pg.demoBlocks[0] && pg.demoBlocks[0].ui) ? window.SB.editor() : window.SB.render(pg.demoBlocks)) : pg.demo}${pg.note ? `<div class="demo-note">▶ ${pg.note}</div>` : ''}</div>` : ''}
        ${pg.tip ? `<p class="sub" style="margin:0">💡 ${SB.highlight(pg.tip)}</p>` : ''}
        <div class="row">
          ${i > 0 ? '<button class="btn ghost" id="prev">← 上一页</button>' : ''}
          <button class="btn primary" id="next">${last
          ? (L.walk ? '知识点讲完了，看程序是怎么写的 →' : '看完了，做 10 道判断题 →')
          : '下一页 →'}</button>
        </div>
        <div class="skipbar">
          <button class="btn ghost" id="skipAll">⏭ 跳过讲解，直接做题 →</button>
        </div>
      </div>`;

    try { window.DEMO && DEMO.mountAll(stage()); } catch (e) { }
    try { window.CONCEPT && CONCEPT.mount(stage()); } catch (e) { }
    try { window.META && META.mount(stage()); } catch (e) { }
    try { window.PLAY && PLAY.mount(stage()); } catch (e) { }
    try { window.GAME && GAME.mount(stage()); } catch (e) { }
    if ($('prev')) $('prev').onclick = () => { state.tp = i - 1; render(); };
    $('next').onclick = () => {
      if (last) gotoPhase(afterTeach(L));
      else { state.tp = i + 1; render(); }
    };
    $('skipAll').onclick = () => { beep('tap'); gotoPhase('bridge'); };
    buddySay(`第 ${i + 1} 页，慢慢看`, 'normal');
  }

  /* ---------- ①-b 程序逐段详解（新） ---------- */
  function renderWalk(L) {
    const w = L.walk;
    const steps = w.steps;
    const n = steps.length;
    const i = Math.min(state.wp || 0, n - 1);
    const sd = steps[i];
    const last = i === n - 1;

    stage().innerHTML = `
      <div class="card" style="width:min(860px,100%)">
        <span class="tag blue">${L.no} · 程序详解 ${i + 1} / ${n}</span>
        ${pgDots(n, i)}
        ${i === 0 && w.lead ? `<p style="font-size:17px">${w.lead}</p>` : ''}
        <h2>${sd.t}</h2>
        <pre class="walkcode">${esc(sd.code)}</pre>
        <p>${sd.note}</p>
        ${sd.tip ? `<p class="sub" style="margin:0">💡 ${sd.tip}</p>` : ''}
        <div class="row">
          ${i > 0 ? '<button class="btn ghost" id="prev">← 上一页</button>' : ''}
          <button class="btn primary" id="next">${last ? '程序看明白了，做 10 道判断题 →' : '下一页 →'}</button>
        </div>
        <div class="skipbar">
          <button class="btn ghost" id="skipAll">⏭ 跳过程序详解，直接做题 →</button>
        </div>
      </div>`;

    if ($('prev')) $('prev').onclick = () => { state.wp = i - 1; render(); };
    $('next').onclick = () => {
      if (last) gotoPhase('bridge');
      else { state.wp = i + 1; render(); }
    };
    $('skipAll').onclick = () => { beep('tap'); gotoPhase('bridge'); };
    buddySay(i === 0 ? '先看整段程序' : '一段一段来', 'normal');
  }

  /* ============================================================
     ①-c 过场：让我们用简单的题目来分解问题吧
     整屏动画 · 点一下画面（或空格 / 回车）进入判断题
     ============================================================ */
  const BRIDGE_TEXT = '让我们用简单的题目来分解问题吧';

  function renderBridge(L) {
    const old = document.getElementById('bridge');
    if (old) old.remove();
    stage().innerHTML = '';

    /* 随机 2~3 只本课程动物角色 */
    const pool = (window.ANIMAL_ORDER || []).slice();
    const picks = [];
    const want = 2 + (Math.random() < 0.5 ? 1 : 0);
    while (picks.length < want && pool.length) {
      picks.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    }

    const spots = [
      { left: '8%',  w: 'clamp(120px,15vw,200px)', d: '0s' },
      { left: '70%', w: 'clamp(112px,14vw,188px)', d: '.16s' },
      { left: '41%', w: 'clamp(96px,11vw,150px)',  d: '.32s' }
    ];

    const box = document.createElement('div');
    box.id = 'bridge';
    let h = '<div class="bground"></div>';
    picks.forEach(function (k, i) {
      const sp = spots[i % spots.length];
      const svg = (window.renderAnimal ? window.renderAnimal(k, 'happy') : '');
      if (!svg) return;
      h += '<div class="actor" style="left:' + sp.left + ';width:' + sp.w + ';animation-delay:' + sp.d + ',' + sp.d + '">' + svg + '</div>';
    });
    h += '<div class="btitle">' + BRIDGE_TEXT + '</div>';
    h += '<div class="btip">点一下画面，开始做题</div>';
    box.innerHTML = h;
    document.body.appendChild(box);

    try { beep('ok'); } catch (e) { }

    let gone = false;
    function go() {
      if (gone) return;
      gone = true;
      document.removeEventListener('keydown', onKey);
      /* 先把判断题画在过场底下（这时还看不见），淡出时直接露出新的一页，中间不留空档 */
      try { gotoPhase('tf'); } catch (e) { }
      box.classList.add('out');
      setTimeout(function () { box.remove(); }, 420);
    }
    function onKey(e) {
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); go(); }
    }
    document.addEventListener('keydown', onKey);
    box.addEventListener('click', go);
    buddySay('准备好，开始做题啦', 'happy');
  }

  /* ============================================================
     ② 判断题 ×10
     ============================================================ */
  function renderTF(L) {
    const item = L.tf[state.qi];
    const n = state.qi + 1;
    stage().innerHTML = `
      <div class="card">
        <span class="tag gold">判断题 ${n} / ${N_TF}</span>${qBadge(L)}
        <h2>这句话对不对？</h2>
        <div style="background:#f4fbf0;border:2px solid #dcecd2;border-radius:18px;padding:18px 20px">
          <p style="font-size:18.5px;line-height:1.95;margin:0">${SB.highlight(item.q)}</p>
        </div>
        <div class="tf">
          <button class="yes" id="yes">⭕ 对</button>
          <button class="no" id="no">❌ 错</button>
        </div>
        <div id="fbSlot"></div>
        <div class="skipbar">
          <button class="btn ghost" id="skip">⏭ 跳过判断题，直接做选择题 →</button>
        </div>
      </div>`;

    const yes = $('yes'), no = $('no');
    const answer = val => {
      if (state.answered) return;
      state.answered = true;
      yes.disabled = true; no.disabled = true;
      const right = (val === item.a);
      if (right) {
        state.tfOk++; state.live++; state.starsTotal++;
        beep('ok'); sparks(); buddySay('答对啦！', 'happy');
      } else {
        beep('bad'); buddySay('再想想～', 'sad');
      }
      $('fbSlot').innerHTML = `
        <div class="fb ${right ? 'ok' : 'bad'}">
          ${right ? '✅ <b>答对了！</b>' : `❌ <b>不对哦。</b>正确答案是「${item.a ? '对' : '错'}」`}
          <span class="why">为什么：${SB.highlight(item.why)}</span>
        </div>
        <div class="row">
          <button class="btn primary" id="next">
            ${state.qi < N_TF - 1 ? '下一题 →' : '判断题做完了，做 10 道选择题 →'}
          </button>
        </div>`;
      $('next').onclick = () => {
        if (state.qi < N_TF - 1) { state.qi++; state.answered = false; render(); }
        else gotoPhase('mc');
      };
      updateHud();
    };
    yes.onclick = () => answer(true);
    no.onclick = () => answer(false);
    $('skip').onclick = () => { beep('tap'); gotoPhase('mc'); };
    buddySay(`第 ${n} 题，认真看哦`, 'normal');
  }

  /* ============================================================
     ③ 选择题 ×10（只有两个选项）
     ============================================================ */
  function renderMC(L) {
    const item = L.mc[state.qi];
    const n = state.qi + 1;
    stage().innerHTML = `
      <div class="card">
        <span class="tag gold">选择题 ${n} / ${N_MC}</span>${qBadge(L)}
        <h2>${SB.highlight(item.q)}</h2>
        <p class="sub" style="margin-bottom:0">两个里面挑一个，点一下就选好了</p>
        <div class="mc">
          <button data-k="0"><span class="cap">A</span><span class="opt">${SB.highlight(item.opts[0])}</span></button>
          <button data-k="1"><span class="cap">B</span><span class="opt">${SB.highlight(item.opts[1])}</span></button>
        </div>
        <div id="fbSlot"></div>
        <div class="skipbar">
          <button class="btn ghost" id="skip">⏭ 跳过选择题，直接做填空题 →</button>
        </div>
      </div>`;

    const btns = stage().querySelectorAll('.mc button');
    btns.forEach(b => {
      b.onclick = () => {
        if (state.answered) return;
        state.answered = true;
        const k = +b.dataset.k;
        const right = (k === item.a);
        btns.forEach(x => { x.disabled = true; });
        b.style.borderColor = right ? '#5fb84a' : '#e8615a';
        b.style.background = right ? '#eaf8e3' : '#ffedeb';
        if (right) {
          state.mcOk++; state.live++; state.starsTotal++;
          beep('ok'); sparks(); buddySay('选对了！', 'happy');
        } else {
          beep('bad'); buddySay('看看正确的那一个～', 'sad');
          btns[item.a].style.borderColor = '#5fb84a';
          btns[item.a].style.background = '#eaf8e3';
        }
        $('fbSlot').innerHTML = `
          <div class="fb ${right ? 'ok' : 'bad'}">
            ${right ? '✅ <b>选对了！</b>' : `❌ <b>应该选 ${item.a === 0 ? 'A' : 'B'}。</b>`}
            <span class="why">为什么：${SB.highlight(item.why)}</span>
          </div>
          <div class="row">
            <button class="btn primary" id="next">
              ${state.qi < N_MC - 1 ? '下一题 →' : '选择题做完了，做 10 道填空题 →'}
            </button>
          </div>`;
        $('next').onclick = () => {
          if (state.qi < N_MC - 1) { state.qi++; state.answered = false; render(); }
          else gotoPhase('fill');
        };
        updateHud();
      };
    });
    $('skip').onclick = () => { beep('tap'); gotoPhase('fill'); };
    buddySay(`第 ${n} 题，挑一个`, 'normal');
  }

  /* ============================================================
     ④ 填空题 ×10（带提示按钮）
     ============================================================ */
  function renderFill(L) {
    const item = L.fill[state.qi];
    const n = state.qi + 1;

    const parts = item.code.split('____');
    let codeHtml = '';
    parts.forEach((p, i) => {
      codeHtml += esc(p);
      if (i < parts.length - 1) {
        codeHtml += `<input class="blank" id="bl${i}" autocomplete="off" spellcheck="false" size="8">`;
      }
    });

    stage().innerHTML = `
      <div class="card">
        <span class="tag gold">填空题 ${n} / ${N_FILL}</span>${qBadge(L)}
        <h2>${SB.highlight(item.ask)}</h2>
        <p class="sub" style="margin-bottom:8px">把 ____ 里的内容打在横线上，然后点「检查」</p>
        <pre id="codeBox">${codeHtml}</pre>
        <div class="row" style="margin-top:0">
          <button class="btn ghost" id="hintBtn">💡 提示</button>
          <button class="btn primary" id="chk">检查 ✔</button>
          <button class="btn ghost" id="back">← 回到闯关地图</button>
        </div>
        <div id="hintSlot"></div>
        <div id="fbSlot"></div>
        <div class="skipbar">
          <button class="btn ghost" id="skip">⏭ 跳过填空题，直接看完整程序 →</button>
        </div>
      </div>`;

    const blanks = stage().querySelectorAll('.blank');
    if (blanks.length) blanks[0].focus();
    blanks.forEach(b => b.addEventListener('keydown', e => {
      if (e.key === 'Enter') $('chk').click();
    }));

    $('hintBtn').onclick = () => {
      state.hints++;
      $('hintSlot').innerHTML = `
        <div class="hintbox">💡 答案就是：<code>${esc(item.answers[0])}</code>　照着打一遍就行</div>`;
      if (blanks.length) { blanks[0].focus(); blanks[0].select(); }
      buddySay('照着打一遍～', 'normal');
    };
    $('back').onclick = renderMap;
    $('skip').onclick = () => { beep('tap'); gotoPhase('result'); };

    function norm(s) {
      /* 中文输入法打出来的全角数字/符号（＞－３）也当成半角；
         大小写、空格都不计较（Convertible 2 / convertible2 都算对） */
      s = String(s || '')
        .replace(/[\uFF01-\uFF5E]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0))
        .replace(/[\u3000\u00A0\s]/g, '')
        .toLowerCase()
        .trim();
      if (s.length >= 2) {
        const a = s[0], b = s[s.length - 1];
        if ((a === '"' && b === '"') || (a === "'" && b === "'") ||
          (a === '“' && b === '”')) s = s.slice(1, -1).trim();
      }
      return s;
    }

    $('chk').onclick = () => {
      if (state.answered) return;
      const got = Array.from(blanks).map(b => norm(b.value));
      const want = item.answers.map(norm);
      if (got.some(v => v === '')) {
        blanks.forEach(b => { if (norm(b.value) === '') b.classList.add('bad'); });
        buddySay('还没填哦～', 'sad');
        return;
      }
      const right = got.length === 1
        ? want.includes(got[0])
        : got.every((g, i) => norm(want[i] || '') === g);

      state.answered = true;
      $('chk').disabled = true;
      blanks.forEach(b => { b.disabled = true; b.classList.add(right ? 'ok' : 'bad'); });

      if (right) {
        state.fillOk++; state.live++; state.starsTotal++;
        beep('ok'); sparks(); buddySay('填对了！', 'happy');
      } else {
        beep('bad'); buddySay('差一点点～', 'sad');
      }
      $('fbSlot').innerHTML = `
        <div class="fb ${right ? 'ok' : 'bad'}">
          ${right ? '✅ <b>完全正确！</b>' : `❌ <b>还不对。</b>这里应该填 <code>${esc(item.answers[0])}</code>`}
          <span class="why">提示：${item.hint}</span>
        </div>
        <div class="row">
          <button class="btn primary" id="next">
            ${state.qi < N_FILL - 1 ? '下一题 →' : '全部答完，去看完整程序 →'}
          </button>
        </div>`;
      $('next').onclick = () => {
        if (state.qi < N_FILL - 1) { state.qi++; state.answered = false; render(); }
        else gotoPhase('result');
      };
      updateHud();
    };
    buddySay(`第 ${n} 题，慢慢填`, 'normal');
  }

  /* ============================================================
     ⑤ 完整程序 + 执行
     ============================================================ */
  let curStage = null;

  function renderRun(L) {
    const p = L.program;
    const lines = p.code.split('\n');
    const codeHtml = lines.map((ln, i) =>
      `<span class="ln" data-line="${i}">${ln === '' ? '&nbsp;' : esc(ln)}</span>`).join('\n');

    stage().innerHTML = `
      <div class="card" style="width:min(1040px,100%)">
        <span class="tag">${L.no} · 完整程序</span>
        <h2>${p.title}</h2>
        <p class="sub" style="margin-bottom:10px">${p.note}</p>
        <div class="runwrap">
          <div class="codepane">
            <pre id="runCode" style="max-height:340px">${codeHtml}</pre>
            <div class="row" style="margin-top:10px">
              <button class="btn primary" id="exec">▶ 执行</button>
              <button class="btn ghost" id="reset">🔄 重来</button>
              <button class="btn ghost" id="speed">速度：中</button>
              <button class="btn ghost" id="static">⏩ 直接看结果</button>
            </div>
            <div id="inputSlot"></div>
            <div id="ctrlSlot"></div>
          </div>
          <div>
            <div class="canvasbox">
              <svg id="turtleSvg"></svg>
              <div class="cons" id="consBox"></div>
            </div>
          </div>
        </div>
        <div class="row" style="margin-top:14px">
          <button class="btn primary" id="finish">看完效果，结算本关 →</button>
          <button class="btn ghost" id="back">← 回到闯关地图</button>
        </div>
      </div>`;

    const buddyBox = $('buddy');
    if (buddyBox) buddyBox.classList.add('small');

    const svgEl = $('turtleSvg');
    const consEl = $('consBox');
    curStage = window.TurtleVM.createStage(svgEl, consEl);
    curStage.ensureSkeleton();

    let speed = 1;
    const speedLabels = { 0.6: '慢', 1: '中', 1.8: '快' };
    $('speed').onclick = () => {
      speed = speed === 0.6 ? 1 : speed === 1 ? 1.8 : 0.6;
      $('speed').textContent = '速度：' + speedLabels[speed];
    };

    const highlight = idx => {
      document.querySelectorAll('#runCode .ln').forEach(el => {
        el.style.background = (+el.dataset.line === idx) ? 'rgba(154,216,99,.28)' : 'transparent';
        el.style.borderRadius = '4px';
      });
    };

    let running = false;

    /* 一段程序要 input 时，一次问一个问题；答完从头上再跑一遍（很快） */
    let collected = [];

    function showInputForm(questions) {
      const preset = p.inputs || [];
      const idx = collected.length;
      const q = (questions && questions[0]) || '输入：';
      const pre = preset[idx] !== undefined ? preset[idx] : '';
      $('inputSlot').innerHTML = `
        <div class="askbox">
          <b>💬 程序在问你（第 ${idx + 1} 个问题）：</b>
          <div class="askrow">
            <span>${esc(q)}</span>
            <input class="askinput" id="askOne" value="${esc(pre)}"
                   autocomplete="off" spellcheck="false">
          </div>
          <button class="btn primary" id="askGo" style="margin-top:8px">确定，继续 ▶</button>
        </div>`;
      const box = $('askOne');
      if (box) { box.focus(); box.select(); }
      const go = () => {
        collected.push(box.value);
        $('inputSlot').innerHTML = '';
        reallyRun(collected.slice());
      };
      if (box) box.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
      $('askGo').onclick = go;
      buddySay('先回答它的问题～', 'normal');
    }

    /* 游戏类程序：把注册的按键做成屏幕上的按钮，点一下就派发一次 */
    const KEY_LABEL = {
      Right: '→', Left: '←', Up: '↑', Down: '↓',
      space: '空格', Return: '回车', Escape: 'Esc'
    };

    let gameProg = null;

    function showControls(prog) {
      gameProg = prog;
      const keys = prog.keys || [];
      let html = '';
      if (keys.length) {
        html += '<div class="pad">' +
          keys.map(k => `<button class="keybtn" data-k="${esc(k)}">${esc(KEY_LABEL[k] || k)}</button>`).join('') +
          '</div><div class="padtip">↑ 点这些按钮，就等于按下键盘</div>';
      }
      if (prog.hasClick) {
        html += '<div class="padtip">🖱 直接点右边画布任意位置</div>';
      }
      $('ctrlSlot').innerHTML = html;
      $('ctrlSlot').querySelectorAll('.keybtn').forEach(btn => {
        btn.onclick = () => {
          if (!gameProg) return;
          curStage.step(gameProg, { type: 'key', key: btn.dataset.k });
          beep('tap');
          btn.classList.remove('pressed');
          void btn.offsetWidth;
          btn.classList.add('pressed');
        };
      });
      if (prog.hasClick && !svgEl._wired) {
        svgEl._wired = true;
        svgEl.style.cursor = 'crosshair';
        svgEl.addEventListener('click', ev => {
          if (!gameProg || !gameProg.hasClick) return;
          const r = svgEl.getBoundingClientRect();
          const c = window.TurtleVM.CONST;
          const sx = (ev.clientX - r.left) / r.width * c.W;
          const sy = (ev.clientY - r.top) / r.height * c.H;
          const tx = Math.round(sx - c.CX);
          const ty = Math.round(c.CY - sy);
          curStage.step(gameProg, { type: 'click', x: tx, y: ty });
          beep('tap');
        });
      }
    }

    async function reallyRun(inputs) {
      if (running) return;
      if (inputs === undefined) inputs = collected.slice();
      running = true;
      $('exec').disabled = true;
      $('exec').textContent = '跑着呢…';
      beep('tap');
      $('ctrlSlot').innerHTML = '';
      collected = [];
      gameProg = null;

      // 先探一下：这段程序有没有绑按键 / 点击
      const probe = window.TurtleVM.compile(p.code, { inputs: inputs || [] });
      const isGame = probe && (probe.keys.length > 0 || probe.hasClick);
      let res;

      if (isGame) {
        res = curStage.runGame(p.code, { inputs: inputs });
        running = false;
        $('exec').disabled = false;
        $('exec').textContent = '▶ 再跑一次';
        if (res && res.needInput) { showInputForm(res.needInput); return; }
        if (res && res.ok) {
          showControls(res.prog);
          sparks();
          buddySay(probe.keys.length ? '点下面的按钮试试！' : '点画布试试！', 'happy');
        } else {
          buddySay('程序里有点问题…', 'sad');
        }
        return;
      }

      res = await curStage.run(p.code, { speed: speed, onLine: highlight, inputs: inputs });
      highlight(-1);
      running = false;
      $('exec').disabled = false;
      $('exec').textContent = '▶ 再执行一次';
      if (res && res.ok) {
        beep('ok'); sparks();
        buddySay('画好啦！', 'happy');
      } else if (res && res.needInput) {
        showInputForm(res.needInput);
      } else {
        buddySay('程序里有点问题…', 'sad');
      }
    }

    $('exec').onclick = () => {
      $('inputSlot').innerHTML = '';
      collected = [];
      reallyRun(undefined);
    };

    $('static').onclick = () => {
      curStage.stop();
      const res = curStage.renderStatic(p.code, p.inputs || []);
      highlight(-1);
      if (res.ok) { beep('ok'); buddySay('这就是最终的样子', 'happy'); }
      else buddySay('程序里有点问题…', 'sad');
    };

    $('reset').onclick = () => {
      $('inputSlot').innerHTML = '';
      $('ctrlSlot').innerHTML = '';
      collected = [];
      gameProg = null;
      curStage.stop();
      curStage.clearArt();
      highlight(-1);
      $('exec').textContent = '▶ 执行';
      $('exec').disabled = false;
      running = false;
    };

    $('finish').onclick = () => gotoPhase('result');
    $('back').onclick = renderMap;
    buddySay('这段程序能真画出来哦', 'normal');
  }

  /* ============================================================
     ⑥ 结算
     ============================================================ */
  function renderResult(L) {
    const total = state.tfOk + state.mcOk + state.fillOk;
    const prev = state.done[L.id];
    if (!prev || prev.stars < total) {
      state.done[L.id] = {
        tf: Math.max(state.tfOk, prev ? prev.tf : 0),
        mc: Math.max(state.mcOk, prev ? prev.mc : 0),
        fill: Math.max(state.fillOk, prev ? prev.fill : 0),
        stars: total,
        hints: state.hints
      };
    } else {
      state.done[L.id] = {
        tf: Math.max(state.tfOk, prev.tf),
        mc: Math.max(state.mcOk, prev.mc),
        fill: Math.max(state.fillOk, prev.fill),
        stars: prev.stars,
        hints: Math.min(state.hints, prev.hints || 0)
      };
    }
    // 总数重新算，避免重玩把星星刷爆
    state.starsTotal = Object.values(state.done).reduce((a, b) => a + (b.stars || 0), 0);
    save();

    const perfect = total === TOTAL_Q;
    const idx = LESSONS.findIndex(x => x.id === L.id);
    const nextL = LESSONS[idx + 1];

    stage().innerHTML = `
      <div class="card">
        <div class="final">
          <span class="tag">${L.no} · 通关</span>
          <div class="big">${perfect ? '🏆' : total >= 24 ? '🌟' : total >= 15 ? '🌱' : '💪'}</div>
          <h2>${perfect ? '全对！太厉害了' : total >= 24 ? '做得很好！' : total >= 15 ? '不错，再练一遍会更熟' : '再来一次一定更好'}</h2>
          <div class="score">
            判断题　${state.tfOk} / ${N_TF}<br>
            选择题　${state.mcOk} / ${N_MC}<br>
            填空题　${state.fillOk} / ${N_FILL}<br>
            ${state.hints > 0 ? `本关用了 ${state.hints} 次提示<br>` : ''}
            <span style="color:#d99b00">本关星星　⭐ ${total} / ${TOTAL_Q}</span>
          </div>
          <div class="row" style="justify-content:center;margin-top:20px">
            ${nextL ? `<button class="btn primary" id="next">进入 ${nextL.no} →</button>` : ''}
            <button class="btn ghost" id="again">再玩一遍</button>
            <button class="btn ghost" id="home">回到闯关地图</button>
          </div>
        </div>
      </div>`;

    if (perfect) { beep('win'); sparks(); setTimeout(sparks, 320); buddySay('全对！你真棒！', 'happy'); }
    else { buddySay('完成啦，很不错！', 'happy'); }

    if (nextL) $('next').onclick = () => startLesson(idx + 1);
    $('again').onclick = () => startLesson(idx);
    $('home').onclick = renderMap;
    updateHud();
  }

  /* ============================================================
     顶栏按钮
     ============================================================ */
  $('hudHome').onclick = () => { renderMap(); };
  $('hudSound').onclick = () => {
    state.sound = !state.sound;
    save();
    updateHud();
    if (state.sound) beep('ok');
  };

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && state.screen === 'lesson') renderMap();
  });

  /* ============================================================
     启动
     ============================================================ */
  /* 地址后面带 #L12 或 #L12/teach/2、#L12/fill 就能直接跳到某一课某一页，
     上课时老师可以把这个链接直接发给学生 */
  function openFromHash() {
    const m = String(location.hash || '').match(/#L(\d+)(?:\/([a-z]+))?(?:\/(\d+))?/i);
    if (!m || !LESSONS.length) return false;
    const i = Math.min(LESSONS.length - 1, Math.max(0, parseInt(m[1], 10) - 1));
    startLesson(i);
    const ph = (m[2] || 'teach').toLowerCase();
    if (ph === 'tf' || ph === 'mc' || ph === 'fill') {
      state.phase = ph; state.qi = 0; state.answered = false; render();
    } else if (ph === 'teach' && m[3]) {
      state.tp = Math.max(0, parseInt(m[3], 10) - 1); render();
    }
    return true;
  }

  state.curAnimal = LESSONS[0] ? animalOf(LESSONS[0]) : 'turtle';
  if (!openFromHash()) renderMap();
  updateHud();
  window.addEventListener('hashchange', openFromHash);

  // 方便老师调试：window.QUEST.state / window.QUEST.reset()
  window.QUEST = {
    state,
    lessons: LESSONS,
    reset() {
      localStorage.removeItem(SAVE_KEY);
      state.done = {};
      state.starsTotal = 0;
      renderMap();
      updateHud();
    },
    // 老师用：直接跳到某一关的某个环节  QUEST.goto(0, 'tf')
    goto(li, phase) {
      startLesson(li || 0);
      if (phase) { state.phase = phase; state.qi = 0; state.answered = false; render(); }
    }
  };
})();
