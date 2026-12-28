/* ============================================================
   js/app.js  ——  C++ 闯关引擎

   一关的流程：
     ① 知识点（配一段会自己动的动画）
     ② 10 道判断题          答完立刻讲为什么
     ③ 换个说法再讲一遍
     ④ 10 道选择题          A / B / C 点一下就选好
     ⑤ 10 道填空题          有「💡 提示」按钮
     ⑥ 结算（本关星星 + 小伙伴庆祝）

   ②④⑤ 三个阶段都能点「跳过剩下的」，直接进入下一部分。
   跳过的题：不算对、不算错，也不给星星——不惩罚，只少拿分。
   ============================================================ */

const LESSONS = [];   // N2.7 只有题目线，没有 17 课语法闯关

/* 有些关的「程序演示」单独放在 js/data/programs_*.js 里，这里合并进来
   （N2.7 没有 lesson，这段自然跳过） */
(function mergePrograms() {
  const extra = Object.assign({},
    window.PROGRAMS_B1, window.PROGRAMS_B2, window.PROGRAMS_B3, window.PROGRAMS_B4);
  LESSONS.forEach(L => {
    if (!L.programs && extra[L.id]) L.programs = extra[L.id];
  });
})();

const N_TF = 10, N_MC = 10, N_FILL = 10;
const N_ALL = N_TF + N_MC + N_FILL;
const SAVE_KEY = 'cpp_quest_v1';

/* =====================================================================
   状态
   ===================================================================== */
let state = {
  screen: 'home',      // home | play
  li: 0,               // 当前第几关
  phase: 'teach',      // teach | tf | review | mc | fill | run | result
  page: 0,             // 知识点现在是多页的，这是第几页
  qi: 0,               // 当前题号
  pi: 0,               // 程序演示看的是第几个程序
  choices: [],         // 每个程序里，各个变体选中了哪一项
  inputs: [],          // 每个程序各自记住输入框里写了什么
  answered: false,
  ok:   { tf: 0, mc: 0, fill: 0 },   // 答对数
  cnt:  { tf: 0, mc: 0, fill: 0 },   // 已作答数（跳过的不算）
  sound: true,
  stars: 0,            // 存下来的总星星
  done: {}             // {L01:{tf,mc,fill,stars}}
};

function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const s = JSON.parse(raw);
    state.done = s.done || {};
    state.stars = s.stars || 0;
    state.sound = (s.sound !== false);
  } catch (e) { /* 隐私模式等读不到就算了 */ }
}
function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      done: state.done, stars: state.stars, sound: state.sound
    }));
  } catch (e) {}
}
load();

/* =====================================================================
   小工具
   ===================================================================== */
const $ = id => document.getElementById(id);
const card = $('card');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* ---- 声音：WebAudio 现场合成，不用音频文件 ---- */
let actx = null;
function beep(kind) {
  if (!state.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const now = actx.currentTime;
    const notes = kind === 'ok'  ? [660, 880, 1175]
                : kind === 'bad' ? [300, 220]
                : [520];
    notes.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      const t0 = now + i * 0.09;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.15, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.20);
      o.connect(g); g.connect(actx.destination);
      o.start(t0); o.stop(t0 + 0.24);
    });
  } catch (e) {}
}

/* ---- 小伙伴的台词和表情 ---- */
let bubbleTimer = null;
function palSay(text, mood) {
  const pal = $('pal');
  if (!pal) return;
  pal.classList.remove('happy', 'sad');
  if (mood === 'happy') {
    void pal.offsetWidth;                 // 让动画能重复触发
    pal.classList.add('happy');
    setTimeout(() => pal.classList.remove('happy'), 1300);
  } else if (mood === 'sad') {
    void pal.offsetWidth;
    pal.classList.add('sad');
    setTimeout(() => pal.classList.remove('sad'), 1700);
  }
  if (text) {
    const b = $('bubble');
    b.textContent = text;
    b.classList.add('show');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => b.classList.remove('show'), 2800);
  }
}

/* ---- 星星飞出 ---- */
function sparks() {
  const glyphs = ['⭐', '✨', '🌟', '💫'];
  for (let i = 0; i < 9; i++) {
    const s = document.createElement('div');
    s.className = 'spark';
    s.textContent = glyphs[i % glyphs.length];
    s.style.left = (window.innerWidth - 200 + Math.random() * 90) + 'px';
    s.style.top  = (window.innerHeight - 180 + Math.random() * 70) + 'px';
    s.style.setProperty('--dx', (Math.random() * 220 - 110) + 'px');
    s.style.setProperty('--dy', (-90 - Math.random() * 150) + 'px');
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1100);
  }
}

/* ---- 换场景（背景 + 小伙伴 + 主色） ---- */
function applyScene(key) {
  const sc = SCENES[key] || SCENES.home;
  $('bg').innerHTML = sc.bg;
  $('pal').innerHTML = sc.pal || SCENES.train.pal;
  const r = document.documentElement.style;
  r.setProperty('--ac', sc.accent);
  r.setProperty('--acD', sc.accentD);
  r.setProperty('--acL', sc.accentL);
}

/* ---- 星星数：算上这一关正在拿的 ---- */
function starsNow() {
  const L = LESSONS[state.li];
  if (state.screen !== 'play' || !L) return state.stars;
  const prev = (state.done[L.id] || { stars: 0 }).stars;
  const okSum = state.ok.tf + state.ok.mc + state.ok.fill;
  return state.stars - prev + Math.max(prev, okSum);
}

function updateHud() {
  // 不在题目模式就把「跳过」收起来
  const dock = document.getElementById('skipDock');
  if (dock && String(state.phase).charAt(0) !== 'p') dock.classList.remove('show');

  // 题目模式
  if (String(state.phase).charAt(0) === 'p' &&
      typeof PROBLEM !== 'undefined' && PROBLEM.hud()) {
    const h = PROBLEM.hud();
    $('hudLv').textContent = h.title;
    $('hudBar').style.width = h.pct + '%';
    $('hudStars').textContent = '⭐ ' + state.stars;
    $('btnSound').textContent = state.sound ? '🔊 声音开' : '🔇 声音关';
    return;
  }

  const L = LESSONS[state.li];
  $('hudStars').textContent = '⭐ ' + starsNow();
  $('btnSound').textContent = state.sound ? '🔊 声音开' : '🔇 声音关';

  if (state.screen === 'home') {
    $('hudLv').textContent = 'C++ 循环闯关 · N2.7';
    $('hudBar').style.width = '0%';
    return;
  }
  $('hudLv').textContent = L.no + ' · ' + L.title;
  let pct = 0;
  if (state.phase === 'result' || state.phase === 'run') pct = 100;
  else if (state.phase === 'teach' || state.phase === 'bridge') pct = 0;
  else {
    const answered = state.cnt.tf + state.cnt.mc + state.cnt.fill;
    pct = Math.round(answered / N_ALL * 100);
  }
  $('hudBar').style.width = pct + '%';
}

/* =====================================================================
   流程控制
   ===================================================================== */
/* 片头：每门课每天第一次点开小课时先播，播完/跳过后再进课（_开场动画/intro.js） */
function gateIntro(run) {
    if (window.N0Intro && typeof window.N0Intro.gate === "function") return window.N0Intro.gate(run);
  return run();
}

function startLesson(i) {
  state.li = i;
  state.screen = 'play';
  state.phase = 'teach';
  state.page = 0;
  state.qi = 0;
  state.pi = 0;
  state.choices = [];
  state.inputs = [];
  state.answered = false;
  state.ok  = { tf: 0, mc: 0, fill: 0 };
  state.cnt = { tf: 0, mc: 0, fill: 0 };
  applyScene(LESSONS[i].scene);
  render();
}

function gotoPhase(p) {
  state.phase = p;
  state.page = 0;
  state.qi = 0;
  state.answered = false;
  if (p === 'run') state.pi = 0;   // 每次进程序演示都从第 1 个程序开始
  render();
}

/* 跳过本阶段，直接进下一部分 */
function skipPhase() {
  const ph = state.phase;
  if (ph === 'tf')   return gotoPhase('review');
  if (ph === 'mc')   return gotoPhase('fill');
  if (ph === 'fill') return gotoPhase('run');
}

/* 不管做到哪一步，直接跳到这一关的程序演示 */
function jumpToPrograms() {
  gotoPhase('run');
}

/* =====================================================================
   渲染
   ===================================================================== */
function render() {
  const L = LESSONS[state.li];
  // 题目闯关（phase 以 p 开头）交给 problems.js
  if (String(state.phase).charAt(0) === 'p' && typeof renderProblem === 'function') {
    return renderProblem();
  }
  if (!L) return;
  if (state.phase === 'teach')  return renderTeach(L);
  if (state.phase === 'bridge') return renderBridge(L);
  if (state.phase === 'tf')     return renderTF(L);
  if (state.phase === 'review') return renderReview(L);
  if (state.phase === 'mc')     return renderMC(L);
  if (state.phase === 'fill')   return renderFill(L);
  if (state.phase === 'run')    return renderRun(L);
  if (state.phase === 'result') return renderResult(L);
}

/* ---------------------------------------------------------------- 首页地图 */
function renderHome() {
  state.screen = 'home';
  applyScene('home');

  /* N2.7：只有题目线，没有语法闯关 */
  if (!LESSONS.length) {
    const groups = (typeof PROBLEM !== 'undefined' && PROBLEM.groups) ? PROBLEM.groups() : [];
    if (!groups.length) {
      card.innerHTML = `<h2>没有读到题目</h2>
        <p class="sub">请检查 js/data/ 里的题目文件，以及 index.html 里的引用。</p>`;
      return;
    }
    card.innerHTML = `
      <span class="tag">N2.7 · 循环</span>
      <h1>C++ 循环闯关</h1>
      <div class="sub">每道题：<b>🎬 先跑一遍</b> → <b>看题目</b> → <b>拆子问题</b> → <b>拼起来</b>（这题最难的地方）→ <b>跑样例</b></div>

      <div class="keys">
        <div>🎬 先拿样例跑一遍　不用看代码，点「▶ 执行」看它跑出什么</div>
        <div>🧩 子问题拆解　一步一个小目标，讲解和代码右边的灰字对得上</div>
        <div>🎯 这题最难的地方　配一张「拿样例走一遍」的表，看变量怎么变</div>
        <div>📖 题目　讲到一半忘了要求，右上角点开随时翻</div>
      </div>

      ${groups.map(g => `
        <h3 class="secttl">${g.title}<span class="cnt">${g.items.length} 道</span></h3>
        <p class="sub" style="margin:0 0 10px">${g.desc}</p>
        <div class="levels">
          ${g.items.map(({ P, i }) => `
            <button class="level prb" data-p="${i}" title="${P.title}">
              <div class="top"><span class="no">${P.no}</span><span class="thum2">${P.featured ? '✨' : '📝'}</span></div>
              <div class="nm">${P.title}</div>
            </button>`).join('')}
        </div>`).join('')}
    `;
    card.querySelectorAll('.level.prb').forEach(b => {
      b.onclick = () => gateIntro(() => PROBLEM.start(+b.dataset.p));
    });
    palSay('挑一道开始吧！', 'normal');
    updateHud();
    return;
  }

  const totalGot = Object.values(state.done).reduce((a, b) => a + (b.stars || 0), 0);
  const totalMax = LESSONS.length * N_ALL;

  card.innerHTML = `
    <span class="tag">第一册 · 起步</span>
    <h1>C++ 闯关</h1>
    <div class="sub">每一关：看知识点 → 10 道判断题 → 再讲一遍 → 10 道选择题 → 10 道填空题 → 结算</div>

    <div class="keys">
      <div>🟡 判断题　点「对」或「错」，答完马上告诉你为什么</div>
      <div>🔵 选择题　A / B / C 选一个，点一下就好</div>
      <div>🟢 填空题　把 <code>____</code> 里的内容打在横线上，卡住了点「💡 提示」</div>
      <div>⭐ 总星星　<span>${totalGot} / ${totalMax}</span>　（每关最多 30 颗）</div>
    </div>

    <p class="sub" style="margin:14px 0 0">觉得题目太多？每个答题部分都有「跳过剩下的」，随时能往下走。</p>

    <h3 class="secttl">语法闯关 · 17 课</h3>
    <div class="levels">
      ${LESSONS.map((L, i) => {
        const got = state.done[L.id];
        return `<button class="level" data-i="${i}">
          <div class="top">
            <span class="no">${L.no}</span>
            <span class="thum">${SCENES[L.scene] ? SCENES[L.scene].pal : ''}</span>
          </div>
          <div class="nm">${L.title}</div>
          <div class="ds">${L.desc}</div>
          ${got ? `<div class="done">⭐ ${got.stars} / ${N_ALL}</div>`
                : `<div class="done" style="color:#a9bcc9">还没玩</div>`}
        </button>`;
      }).join('')}
    </div>

    ${(typeof PROBLEM !== 'undefined' && PROBLEM.groups) ? PROBLEM.groups().map(g => g.key === 'demo' ? `
      <h3 class="secttl">${g.title}</h3>
      <p class="sub" style="margin:0 0 10px">${g.desc}</p>
      <div class="demorow">
        ${g.items.map(({ P, i }) => `
          <button class="demobtn" data-p="${i}" title="${P.title}">
            <span class="dn">${P.no}</span><span class="dt">${P.title}</span>
          </button>`).join('')}
      </div>` : `
      <h3 class="secttl">${g.title}<span class="cnt">${g.items.length} 道</span></h3>
      <p class="sub" style="margin:0 0 10px">${g.desc}</p>
      <div class="levels">
        ${g.items.map(({ P, i }) => `
          <button class="level prb" data-p="${i}" title="${P.title}">
            <div class="top"><span class="no">${P.no}</span><span class="thum2">${P.featured ? '✨' : '📝'}</span></div>
            <div class="nm">${P.title}</div>
          </button>`).join('')}
      </div>`).join('') : ''}
  `;
  card.querySelectorAll('.level[data-i]').forEach(b => {
    b.onclick = () => gateIntro(() => startLesson(+b.dataset.i));
  });
  card.querySelectorAll('.level.prb, .demobtn').forEach(b => {
    b.onclick = () => gateIntro(() => PROBLEM.start(+b.dataset.p));
  });
  palSay('选一关开始吧！', 'normal');
  updateHud();
}

/* ---------------------------------------------------------------- 知识点（多页） */
/* teach 可以是一页（对象），也可以是多页（数组）。数组时一页一屏，翻页看。 */
function teachPages(L) {
  const t = L.teach;
  if (Array.isArray(t)) return t.length ? t : [{}];
  return [t];
}

function renderTeach(L) {
  const pages = teachPages(L);
  if (state.page >= pages.length) state.page = pages.length - 1;
  if (state.page < 0) state.page = 0;

  const p = pages[state.page];
  const last = state.page === pages.length - 1;

  card.innerHTML = `
    <span class="tag blue">${p.tag || (L.no + ' · 知识点')}</span>
    ${p.lead ? `<p class="big">${p.lead}</p>` : ''}
    ${(p.body || []).map(x => `<p>${x}</p>`).join('')}
    ${p.code ? `<pre>${esc(p.code)}</pre>` : ''}

    ${p.demo ? `<div class="demo">
        ${p.demo}
        ${p.note ? `<div class="demo-note">▶ ${p.note}</div>` : ''}
      </div>` : (p.note ? `<p class="sub">${p.note}</p>` : '')}

    ${p.keys ? `<div class="keys">${p.keys.map(k => `<div>${k}</div>`).join('')}</div>` : ''}
    ${p.tip ? `<p class="sub" style="margin:0">💡 ${p.tip}</p>` : ''}

    <div class="row actions">
      ${state.page > 0 ? '<button class="btn ghost" id="prev">← 上一页</button>' : ''}
      ${last
        ? '<button class="btn primary" id="go">看完了，做 10 道判断题 →</button>'
        : '<button class="btn primary" id="next">下一页 →</button>'}
      <span class="dots" title="第 ${state.page + 1} / ${pages.length} 页">
        ${pages.map((_, i) => `<i class="${i === state.page ? 'on' : ''}"></i>`).join('')}
      </span>
      <button class="btn ghost" id="back">回到闯关地图</button>
    </div>
  `;

  if ($('prev')) $('prev').onclick = () => { state.page--; render(); };
  if ($('next')) $('next').onclick = () => { state.page++; render(); };
  if ($('go'))   $('go').onclick   = () => gotoPhase('bridge');
  $('back').onclick = renderHome;

  palSay(last ? '记完就去做题' : '一页就一点点', 'normal');
  updateHud();
}

/* ---------------------------------------------------------------- 过场 */
/* 讲解结束 →（这一页）→ 10 道判断题。必须点击才前进。 */
const BRIDGE_TEXT = '让我们用简单的题目来分解问题吧';

function renderBridge(L) {
  const old = document.getElementById('bridge');
  if (old) old.remove();
  try { card.innerHTML = ''; } catch (e) { }

  const sc = (typeof SCENES !== 'undefined' && (SCENES[L.scene] || SCENES.home)) || null;

  const box = document.createElement('div');
  box.id = 'bridge';
  let h = '';
  if (sc && sc.bg) h += '<div class="bscene">' + sc.bg + '</div>';
  h += '<div class="bwash"></div>';
  if (sc && sc.pal) {
    h += '<div class="actor a1">' + sc.pal + '</div>';
    h += '<div class="actor a2">' + sc.pal + '</div>';
    h += '<div class="actor a3">' + sc.pal + '</div>';
  }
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
    /* 同样先把判断题画在过场底下，淡出时直接露出新的一页，不留空档 */
    try { gotoPhase('tf'); } catch (e) { }
    box.classList.add('out');
    setTimeout(function () { box.remove(); }, 420);
  }
  function onKey(e) {
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); go(); }
  }
  document.addEventListener('keydown', onKey);
  box.addEventListener('click', go);
  try { palSay('准备好，开始做题啦', 'happy'); } catch (e) { }
}

/* ---------------------------------------------------------------- 判断题 */
function renderTF(L) {
  const item = L.tf[state.qi];
  const n = state.qi + 1;

  card.innerHTML = `
    <span class="tag yellow">判断题 ${n} / ${N_TF}</span>
    <h2>这句话对不对？</h2>
    <div class="qbox"><p>${item.q}</p></div>
    <div class="tf">
      <button class="yes" id="yes">⭕ 对</button>
      <button class="no"  id="no">❌ 错</button>
    </div>
    <div class="row" id="skipRow">
      <button class="btn skip" id="skip">跳过剩下的 ${N_TF - n + 1} 题 →</button>
      <button class="btn prog" id="toRun">跳到程序演示 →</button>
    </div>
    <div id="fbSlot"></div>
  `;

  const yes = $('yes'), no = $('no');

  function answer(val) {
    if (state.answered) return;
    state.answered = true;
    yes.disabled = true; no.disabled = true;
    if (val) yes.classList.add('pick-yes'); else no.classList.add('pick-no');

    const right = (val === item.a);
    state.cnt.tf++;
    if (right) {
      state.ok.tf++;
      save();
      beep('ok'); sparks(); palSay('答对啦！', 'happy');
    } else {
      beep('bad'); palSay('再想想～', 'sad');
    }

    $('skip').style.display = 'none';
    $('fbSlot').innerHTML = `
      <div class="fb ${right ? 'ok' : 'bad'}">
        ${right ? '✅ <b>答对了！</b>' : `❌ <b>不对哦。</b>正确答案是「${item.a ? '对' : '错'}」`}
        <span class="why">为什么：${item.why}</span>
      </div>
      <div class="row">
        <button class="btn primary" id="next">
          ${state.qi < N_TF - 1 ? '下一题 →' : '判断题做完了，再讲一遍 →'}
        </button>
      </div>
    `;
    $('next').onclick = () => {
      if (state.qi < N_TF - 1) { state.qi++; state.answered = false; render(); }
      else gotoPhase('review');
    };
    updateHud();
  }

  yes.onclick = () => answer(true);
  no.onclick  = () => answer(false);
  $('skip').onclick = skipPhase;
  $('toRun').onclick = jumpToPrograms;
  palSay(`第 ${n} 题，认真看哦`, 'normal');
  updateHud();
}

/* ---------------------------------------------------------------- 再讲一遍 */
function renderReview(L) {
  const r = L.review;
  // 重点条和口诀可能分散在多页知识点里，这里合并出来复用
  const pages = teachPages(L);
  const keys = pages.reduce((a, p) => a.concat(p.keys || []), []);
  const tip = (pages.map(p => p.tip).filter(Boolean)[0]) || '';

  card.innerHTML = `
    <span class="tag violet">知识点再来一遍</span>
    <h2>${r.title}</h2>
    ${(r.body || []).map(x => `<p class="big">${x}</p>`).join('')}

    <div class="demo">
      ${r.demo}
      <div class="demo-note">▶ ${r.note}</div>
    </div>

    ${keys.length ? `<div class="keys">${keys.map(k => `<div>${k}</div>`).join('')}</div>` : ''}
    ${tip ? `<p class="sub" style="margin:0">💡 ${tip}</p>` : ''}
    <p style="margin-top:10px">接下来是选择题，看看你分清了吗。</p>

    <div class="row actions">
      <button class="btn primary" id="go">开始 10 道选择题 →</button>
      <button class="btn ghost" id="back">← 回到闯关地图</button>
    </div>
  `;
  $('go').onclick = () => gotoPhase('mc');
  $('back').onclick = renderHome;
  palSay('记住这几句就行！', 'normal');
  updateHud();
}

/* ---------------------------------------------------------------- 选择题 */
function renderMC(L) {
  const item = L.mc[state.qi];
  const n = state.qi + 1;
  const keys = ['A', 'B', 'C', 'D'];

  card.innerHTML = `
    <span class="tag pink">选择题 ${n} / ${N_MC}</span>
    <h2>${item.q}</h2>
    <div class="mc" id="mcBox">
      ${item.opts.map((o, i) => `
        <button data-i="${i}"><span class="k">${keys[i]}</span><span>${o}</span></button>
      `).join('')}
    </div>
    <div class="row" id="skipRow">
      <button class="btn skip" id="skip">跳过剩下的 ${N_MC - n + 1} 题 →</button>
      <button class="btn prog" id="toRun">跳到程序演示 →</button>
    </div>
    <div id="fbSlot"></div>
  `;

  const btns = Array.from(card.querySelectorAll('#mcBox button'));

  function answer(pick) {
    if (state.answered) return;
    state.answered = true;
    const right = (pick === item.a);
    state.cnt.mc++;
    if (right) { state.ok.mc++; save(); beep('ok'); sparks(); palSay('选对啦！', 'happy'); }
    else { beep('bad'); palSay('差一点点～', 'sad'); }

    btns.forEach((b, i) => {
      b.disabled = true;
      if (i === item.a) b.classList.add('good');
      else if (i === pick) b.classList.add('bad');
    });
    $('skip').style.display = 'none';
    $('fbSlot').innerHTML = `
      <div class="fb ${right ? 'ok' : 'bad'}">
        ${right ? '✅ <b>选对了！</b>' : `❌ <b>选错了。</b>正确答案是 ${keys[item.a]}`}
        <span class="why">为什么：${item.why}</span>
      </div>
      <div class="row">
        <button class="btn primary" id="next">
          ${state.qi < N_MC - 1 ? '下一题 →' : '选择题做完了，去填空 →'}
        </button>
      </div>
    `;
    $('next').onclick = () => {
      if (state.qi < N_MC - 1) { state.qi++; state.answered = false; render(); }
      else gotoPhase('fill');
    };
    updateHud();
  }

  btns.forEach((b, i) => { b.onclick = () => answer(i); });
  $('skip').onclick = skipPhase;
  $('toRun').onclick = jumpToPrograms;
  palSay(`第 ${n} 题，看清楚再选`, 'normal');
  updateHud();
}

/* ---------------------------------------------------------------- 填空题 */
function renderFill(L) {
  const item = L.fill[state.qi];
  const n = state.qi + 1;

  // 把 ____ 换成输入框（每题正好一个；多写几个也支持）
  const parts = String(item.code).split('____');
  let codeHtml = '';
  parts.forEach((p, i) => {
    codeHtml += esc(p);
    if (i < parts.length - 1) {
      codeHtml += `<input class="blank" id="bl${i}" autocomplete="off" autocapitalize="off" spellcheck="false">`;
    }
  });

  card.innerHTML = `
    <span class="tag green">填空题 ${n} / ${N_FILL}</span>
    <h2>${item.ask}</h2>
    <p class="sub" style="margin-bottom:10px">把 <code>____</code> 里的内容打在横线上，然后点「检查」</p>
    <pre id="codeBox">${codeHtml}</pre>
    <div class="row">
      <button class="btn primary" id="chk">检查 ✔</button>
      <button class="btn tip" id="hintBtn">💡 提示</button>
      <button class="btn prog" id="skip">跳过剩下的 ${N_FILL - n + 1} 题，去玩程序 →</button>
    </div>
    <div id="hintSlot"></div>
    <div id="fbSlot"></div>
  `;

  const blanks = Array.from(card.querySelectorAll('.blank'));
  if (blanks.length) blanks[0].focus();
  blanks.forEach(b => {
    b.addEventListener('keydown', e => { if (e.key === 'Enter') $('chk').click(); });
    b.addEventListener('input', () => b.classList.remove('bad'));
  });

  $('hintBtn').onclick = () => {
    $('hintSlot').innerHTML = `<div class="hintbox">💡 ${item.hint}</div>`;
    beep('tap');
  };
  $('skip').onclick = skipPhase;
  $('chk').onclick = check;

  // 比较时：去掉所有空格，全角标点换成半角，这样宽容一点
  function norm(s) {
    return String(s == null ? '' : s)
      .replace(/[\u3000\s]/g, '')
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/[；]/g, ';')
      .replace(/[（]/g, '(').replace(/[）]/g, ')')
      .replace(/[＜]/g, '<').replace(/[＞]/g, '>')
      .replace(/[＃]/g, '#');
  }

  function check() {
    if (state.answered) return;
    const got = blanks.map(b => norm(b.value));
    const want = item.answers.map(norm);

    // 有空格没填，先提醒，不算作答
    if (got.some(v => v === '')) {
      blanks.forEach(b => { if (norm(b.value) === '') b.classList.add('bad'); });
      beep('bad');
      palSay('还有空没填哦～', 'sad');
      return;
    }

    // 一个空：命中任意一个答案就算对；多个空：逐个对位比较
    const right = blanks.length === 1
      ? want.includes(got[0])
      : got.every((g, i) => g === (want[i] || want[0]));
    state.answered = true;
    state.cnt.fill++;
    $('chk').disabled = true;
    $('hintBtn').disabled = true;
    $('skip').style.display = 'none';
    blanks.forEach((b, i) => {
      b.disabled = true;
      if (right) b.classList.add('ok');
      else if (i === 0) b.classList.add('bad');
    });

    if (right) { state.ok.fill++; save(); beep('ok'); sparks(); palSay('填对了！', 'happy'); }
    else { beep('bad'); palSay('差一点点～', 'sad'); }

    $('fbSlot').innerHTML = `
      <div class="fb ${right ? 'ok' : 'bad'}">
        ${right ? '✅ <b>完全正确！</b>' : '❌ <b>还不对。</b>'}
        <span class="why">这里应该填：<code>${esc(item.answers[0])}</code>${item.answers.length > 1 ? '　（也算对：' + item.answers.slice(1).map(esc).join(' / ') + '）' : ''}</span>
      </div>
      <div class="row">
        <button class="btn primary" id="next">
          ${state.qi < N_FILL - 1 ? '下一题 →' : '填空题做完了，去玩程序 →'}
        </button>
      </div>
    `;
    $('next').onclick = () => {
      if (state.qi < N_FILL - 1) { state.qi++; state.answered = false; render(); }
      else gotoPhase('run');
    };
    updateHud();
  }

  palSay(`第 ${n} 题，慢慢填`, 'normal');
  updateHud();
}

/* ---------------------------------------------------------------- 程序演示 */
/* 左边是程序（每行右边有解释，某些行可以换成别的写法），
   右边是真的跑出来的结果；用到 cin 的程序，下面有输入框和回车。 */
function renderRun(L) {
  const list = L.programs || [];
  if (!list.length) return gotoPhase('result');

  if (state.pi >= list.length || state.pi < 0) state.pi = 0;
  const pi = state.pi;
  const pg = list[pi];

  // 每个程序各自记住「变体选了第几项」
  if (!state.choices[pi] || typeof state.choices[pi] !== 'object') {
    state.choices[pi] = {};
    Object.keys(pg.variants || {}).forEach(k => { state.choices[pi][k] = 0; });
  }
  const ch = state.choices[pi];
  Object.keys(pg.variants || {}).forEach(k => { if (ch[k] == null) ch[k] = 0; });

  // 输入框：每个程序各记各的
  if (!Array.isArray(state.inputs)) state.inputs = [];
  if (state.inputs[pi] == null) state.inputs[pi] = pg.input || '';

  /* 这个程序现在的样子（变体按当前选择算）：复制和排版都看它 */
  function liveRows() {
    return pg.lines.map(ln => {
      if (ln.v) {
        const g = pg.variants[ln.v];
        const sel = Math.min(ch[ln.v] || 0, g.options.length - 1);
        const opt = g.options[sel] || g.options[0];
        return { c: opt.c == null ? '' : opt.c, note: opt.note || '' };
      }
      return { c: ln.c == null ? '' : ln.c, note: ln.note || '' };
    });
  }
  const cw = codeWidth(liveRows());

  const rows = pg.lines.map((ln, i) => {
    if (ln.v) {
      const g = pg.variants[ln.v];
      const sel = Math.min(ch[ln.v] || 0, g.options.length - 1);
      const opt = g.options[sel];
      return `<div class="cl v" data-i="${i}">
        <span class="ln">${i + 1}</span>
        <span class="cc" style="min-width:${cw}ch"><select class="vsel" data-v="${ln.v}" title="${esc(g.label || '')}">
          ${g.options.map((o, k) => `<option value="${k}"${k === sel ? ' selected' : ''}>${esc(String(o.c).replace(/^\s{2,}/, ''))}</option>`).join('')}
        </select></span>
        <span class="cn">${opt.note ? '// ' + esc(opt.note) : ''}</span>
      </div>`;
    }
    const n = ln.note || (String(ln.c || '').trim() ? '' : '空一行，分段用（不影响运行）');
    return `<div class="cl" data-i="${i}">
      <span class="ln">${i + 1}</span>
      <span class="cc" style="min-width:${cw}ch">${ln.c ? esc(ln.c) : ' '}</span>
      <span class="cn">${n ? '// ' + esc(n) : ''}</span>
    </div>`;
  }).join('');

  const needInput = CPP.needsInput(pg, ch);

  card.innerHTML = `
    <span class="tag blue">${L.no} · 程序演示 ${pi + 1} / ${list.length}</span>
    <h2>${pg.title}</h2>
    <p class="sub" style="margin-bottom:10px">${esc(pg.note || '')}</p>

    <div class="tabs">
      ${list.map((p, k) => `<button class="tab${k === pi ? ' on' : ''}" data-k="${k}">${k + 1}</button>`).join('')}
      <span class="tabhint">换一个程序看看</span>
    </div>

    <div class="runwrap">
      <div class="codepane">
        ${codeHead('程序', '右边的灰字：这一行在干什么')}
        <div class="codelines">${rows}</div>
        <div class="runfoot">
          ${needInput ? `<label>输入</label>
          <input id="inp" value="${esc(state.inputs[pi])}" placeholder="要读入的值，用空格隔开，比如 3 5">
          <button class="subbtn" id="enterBtn">回车 ⏎</button>` : ''}
          <button class="runbtn" id="runBtn">▶ 执行</button>
        </div>
      </div>

      <div class="consolepane">
        <div class="panehd dark">运行结果
          <span class="hdbtns"><button class="mini" id="clearBtn">清空</button></span>
        </div>
        <pre class="console" id="cons"></pre>
        <div id="warnSlot"></div>
      </div>
    </div>

    <div class="row actions">
      ${pi > 0 ? '<button class="btn ghost" id="prevP">← 上一个程序</button>' : ''}
      ${pi < list.length - 1
        ? '<button class="btn primary" id="nextP">下一个程序 →</button>'
        : '<button class="btn primary" id="fin">看这一关的成绩 →</button>'}
      <button class="btn ghost" id="back">回到闯关地图</button>
    </div>
  `;

  /* ---- 运行并刷新右边的结果 ---- */
  let ran = false;
  const NOT_RUN = '还没有运行 —— 点下面的「▶ 执行」，看看它输出什么';

  function showNotRun() {
    ran = false;
    const cons = $('cons');
    cons.textContent = NOT_RUN;
    cons.className = 'console empty';
    $('warnSlot').innerHTML = '';
    $('runBtn').classList.add('blink');
  }

  function runNow() {
    ran = true;
    $('runBtn').classList.remove('blink');
    const r = CPP.run(CPP.expand(pg, ch), state.inputs[pi]);
    const cons = $('cons');
    cons.textContent = r.text.length ? r.text : '（这个程序没有输出）';
    cons.className = 'console' + (r.error ? ' haserr' : '') + (r.text.length ? '' : ' empty');
    $('warnSlot').innerHTML = r.error
      ? `<div class="runerr">❌ 程序出错了：${esc(r.error)}</div>`
      : (r.warnings && r.warnings.length
        ? `<div class="runwarn">⚠ ${esc(r.warnings.join('；'))}</div>` : '');
  }

  /* ---- 事件 ---- */
  card.querySelectorAll('.tab').forEach(b => {
    b.onclick = () => { state.pi = +b.dataset.k; render(); };
  });

  card.querySelectorAll('.vsel').forEach(sel => {
    sel.onchange = () => {
      ch[sel.dataset.v] = +sel.value;
      const row = sel.closest('.cl');
      const g = pg.variants[sel.dataset.v];
      const nt = g.options[+sel.value].note || '';
      row.querySelector('.cn').textContent = nt ? '// ' + nt : '';
      beep('tap');
      // 改了写法就先把结果收起来，让学生自己点「执行」
      showNotRun();
      // 换了写法可能要输入、也可能不要，重新看一下
      if (CPP.needsInput(pg, ch) !== !!$('inp')) render();
    };
  });

  $('runBtn').onclick = () => { beep('tap'); runNow(); };
  $('clearBtn').onclick = () => { beep('tap'); showNotRun(); };

  const inp = $('inp');
  function submitInput() {
    state.inputs[pi] = inp.value;
    beep('tap');
    runNow();
  }
  if (inp) {
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') submitInput(); });
    $('enterBtn').onclick = submitInput;
  }

  if ($('prevP')) $('prevP').onclick = () => { state.pi--; render(); };
  if ($('nextP')) $('nextP').onclick = () => { state.pi++; render(); };
  if ($('fin'))   $('fin').onclick   = () => gotoPhase('result');
  $('back').onclick = renderHome;

  /* 复制：把「当前选中的写法」拼成标准 C++（行号不带，解释写成 // 注释） */
  mountCopy(liveRows);

  showNotRun();
  palSay('点「执行」看看结果', 'normal');
  updateHud();
}

/* ---------------------------------------------------------------- 结算 */
function renderResult(L) {
  const okSum = state.ok.tf + state.ok.mc + state.ok.fill;
  const skip = {
    tf:   N_TF   - state.cnt.tf,
    mc:   N_MC   - state.cnt.mc,
    fill: N_FILL - state.cnt.fill
  };
  const skipSum = skip.tf + skip.mc + skip.fill;

  // 只记每关的最好成绩，重玩不会把星星刷爆
  const prev = state.done[L.id];
  state.done[L.id] = {
    tf:   Math.max(prev ? prev.tf   : 0, state.ok.tf),
    mc:   Math.max(prev ? prev.mc   : 0, state.ok.mc),
    fill: Math.max(prev ? prev.fill : 0, state.ok.fill),
    stars: Math.max(prev ? prev.stars : 0, okSum)
  };
  state.stars = Object.values(state.done).reduce((a, b) => a + (b.stars || 0), 0);
  save();

  const perfect = okSum === N_ALL;
  const idx = LESSONS.findIndex(x => x.id === L.id);
  const nextL = LESSONS[idx + 1];

  card.innerHTML = `
    <div class="final">
      <span class="tag">${L.no} · 通关</span>
      <div class="big-star">${perfect ? '🏆' : okSum >= 21 ? '🌟' : okSum >= 12 ? '🔧' : '🌱'}</div>
      <h2>${perfect ? '全对！太厉害了' : okSum >= 21 ? '做得不错！' : okSum >= 12 ? '过关了，再练一遍会更熟' : '慢慢来，先过一遍'}</h2>
      <div class="score">
        判断题　${state.ok.tf} / ${N_TF}<br>
        选择题　${state.ok.mc} / ${N_MC}<br>
        填空题　${state.ok.fill} / ${N_FILL}<br>
        本关星星　⭐ ${okSum} / ${N_ALL}
        ${skipSum ? `<span class="skipnote">另有 ${skipSum} 题跳过了（不扣分，只是没拿到星星）</span>` : ''}
      </div>
      <div class="row" style="justify-content:center;margin-top:22px">
        ${nextL ? `<button class="btn primary" id="next">进入 ${nextL.no} →</button>` : ''}
        <button class="btn ghost" id="again">再玩一遍</button>
        <button class="btn ghost" id="home">回到闯关地图</button>
      </div>
    </div>
  `;

  if (perfect) {
    beep('ok'); sparks(); setTimeout(sparks, 350);
    palSay('全对！你真棒！', 'happy');
  } else {
    palSay('完成了，很不错！', 'happy');
  }

  if (nextL) $('next').onclick = () => startLesson(idx + 1);
  $('again').onclick = () => startLesson(idx);
  $('home').onclick  = renderHome;
  updateHud();
}

/* =====================================================================
   快捷键 & 老师用的小工具
   ===================================================================== */
$('btnSound').onclick = () => {
  state.sound = !state.sound;
  save();
  updateHud();
  if (state.sound) beep('ok');
};

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && state.screen === 'play') { renderHome(); return; }

  // 知识点翻页：← →
  if (state.phase === 'teach' && state.screen === 'play') {
    if (e.key === 'ArrowRight' && $('next')) $('next').click();
    if (e.key === 'ArrowLeft' && $('prev')) $('prev').click();
    return;
  }

  // 选择题：按 1 / 2 / 3 / 4 直接选
  if (state.phase === 'mc' && state.screen === 'play' && !state.answered) {
    const i = ['1', '2', '3', '4'].indexOf(e.key);
    if (i >= 0) {
      const btns = card.querySelectorAll('#mcBox button');
      if (btns[i]) btns[i].click();
    }
  }
});

// F12 控制台里能用（跟 Python 那套一样）
window.QUEST = {
  goto(li, phase) {
    state.li = li;
    state.screen = 'play';
    state.ok  = { tf: 0, mc: 0, fill: 0 };
    state.cnt = { tf: 0, mc: 0, fill: 0 };
    applyScene(LESSONS[li].scene);
    gotoPhase(phase || 'teach');
  },
  reset() {
    state.done = {}; state.stars = 0;
    save(); renderHome();
  },
  lessons: LESSONS,
  state
};

/* =====================================================================
   启动
   ===================================================================== */
renderHome();
