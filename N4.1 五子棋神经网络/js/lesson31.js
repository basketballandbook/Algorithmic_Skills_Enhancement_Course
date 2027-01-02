/* 第31课 · 更强大的神经网络在等你少年
   独立页面：概念卡片 → 完整 Python 代码 → 训练回放 → 纯 C++/WASM 下棋 */
(function () {
  const L = window.LESSON31;
  const $ = id => document.getElementById(id);
  let page = 0;
  let selectedCode = null;
  let training = false;
  let trainingDone = false;
  let history = window.LESSON31_HISTORY || [];
  let autoTimer = null, autoTick = null, autoPaused = false;
  const AUTO_MS = 7000; // 每页自动播放 7 秒，6 页放完自动进入代码

  function clearAuto() {
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
    if (autoTick) { clearInterval(autoTick); autoTick = null; }
    const bar = $('autoBar');
    if (bar) bar.style.width = '0%';
  }

  function startAuto() {
    clearAuto();
    if (autoPaused) return;
    const start = performance.now();
    const bar = $('autoBar');
    if (bar) bar.style.width = '0%';
    autoTick = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / AUTO_MS);
      if (bar) bar.style.width = (t * 100).toFixed(1) + '%';
    }, 100);
    autoTimer = setTimeout(() => {
      if (page < L.pages.length - 1) { page++; renderCards(); }
      else { revealCode(); }
    }, AUTO_MS);
  }

  /* ---------- 步骤条 ---------- */
  function markStep(n) {
    document.querySelectorAll('.step').forEach(s => {
      s.classList.toggle('on', +s.dataset.step === n);
    });
  }

  /* ---------- 概念卡片 ---------- */
  function renderCards() {
    const p = L.pages[page];
    $('pageTitle').textContent = p.title;
    $('pageCounter').textContent = `第 ${page + 1} / ${L.pages.length} 页`;
    $('conceptGrid').innerHTML = p.cards.map((c, i) => `
      <article class="concept" style="animation-delay:${i * 65}ms">
        <div class="concept-top">
          <h3>${c.name}</h3>
          <div class="kao">${c.kao}</div>
        </div>
        <p>${c.text}</p>
      </article>`).join('');
    $('pageDots').innerHTML = L.pages.map((_, i) =>
      `<button class="dot${i === page ? ' on' : ''}" data-page="${i}" aria-label="第 ${i + 1} 页"></button>`).join('');
    $('pageDots').querySelectorAll('.dot').forEach(b => {
      b.onclick = () => {
        page = +b.dataset.page;
        autoPaused = false;
        $('autoToggle').textContent = '⏸ 暂停';
        renderCards();
      };
    });
    startAuto();
  }

  function revealCode() {
    clearAuto();
    autoPaused = true;
    $('autoToggle').textContent = '▶ 继续';
    $('cardsSection').classList.add('hidden');
    $('codeSection').classList.remove('hidden');
    $('trainSection').classList.add('hidden');
    $('playSection').classList.add('hidden');
    markStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- 完整 Python 代码 ---------- */
  function renderCodeTabs() {
    const files = window.LESSON31_CODE || {};
    const keys = Object.keys(files);
    if (!keys.length) { $('codeBox').textContent = '代码文件没有加载。'; return; }
    selectedCode = keys.find(k => k.indexOf('策略训练') >= 0) || keys[0];
    $('codeTabs').innerHTML = keys.map(k =>
      `<button class="code-tab${k === selectedCode ? ' on' : ''}" data-file="${k}">${k}</button>`).join('');
    $('codeTabs').querySelectorAll('.code-tab').forEach(b => {
      b.onclick = () => {
        selectedCode = b.dataset.file;
        $('codeTabs').querySelectorAll('.code-tab').forEach(x => x.classList.toggle('on', x === b));
        $('codeBox').textContent = files[selectedCode];
        $('codeBox').scrollTop = 0;
      };
    });
    $('codeBox').textContent = files[selectedCode];
  }

  /* ---------- 训练回放 ---------- */
  function renderChart(upto) {
    const svg = $('lossChart');
    const W = 620, H = 250, L0 = 52, R0 = 600, T0 = 22, B0 = 210;
    const losses = history.map(h => h.loss);
    const lo = Math.min(...losses), hi = Math.max(...losses);
    const pad = (hi - lo) * 0.12 || 0.1;
    const min = lo - pad, max = hi + pad;
    let s = '';
    for (let i = 0; i <= 4; i++) {
      const y = T0 + (B0 - T0) * i / 4;
      s += `<line x1="${L0}" y1="${y}" x2="${R0}" y2="${y}" stroke="#e8e0cf" stroke-width="1"/>`;
      const val = max - (max - min) * i / 4;
      s += `<text x="${L0 - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#8b968d">${val.toFixed(2)}</text>`;
    }
    s += `<line x1="${L0}" y1="${T0}" x2="${L0}" y2="${B0}" stroke="#cfc6b5" stroke-width="1.4"/>`;
    s += `<line x1="${L0}" y1="${B0}" x2="${R0}" y2="${B0}" stroke="#cfc6b5" stroke-width="1.4"/>`;
    const x = i => L0 + (R0 - L0) * (i / Math.max(1, history.length - 1));
    const y = v => B0 - (B0 - T0) * ((v - min) / (max - min));
    const n = Math.min(upto, history.length);
    if (n > 0) {
      const pts = history.slice(0, n).map((h, i) => `${x(i).toFixed(1)},${y(h.loss).toFixed(1)}`).join(' ');
      s += `<polyline points="${pts}" fill="none" stroke="#3f9e5a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
      const last = history[n - 1];
      s += `<circle cx="${x(n - 1).toFixed(1)}" cy="${y(last.loss).toFixed(1)}" r="5" fill="#fff" stroke="#2d7a43" stroke-width="3"/>`;
    }
    s += `<text x="${L0}" y="${H - 14}" font-size="11" fill="#8b968d">1</text>`;
    s += `<text x="${R0}" y="${H - 14}" text-anchor="end" font-size="11" fill="#8b968d">${history.length}</text>`;
    s += `<text x="${(L0 + R0) / 2}" y="${H - 14}" text-anchor="middle" font-size="11" fill="#8b968d">训练轮次</text>`;
    svg.innerHTML = s;
  }

  function startTraining() {
    if (training || trainingDone) return;
    training = true;
    $('trainBtn').disabled = true;
    $('trainBtn').textContent = '⏳ 训练回放中…';
    $('trainStatus').textContent = '正在回放真实训练记录……';
    $('epochNum').textContent = '—';
    $('lossNum').textContent = '—';
    $('top1Num').textContent = '—';
    $('top5Num').textContent = '—';
    renderChart(0);
    let i = 0;
    const timer = setInterval(() => {
      const h = history[i];
      $('epochNum').textContent = `${h.epoch} / ${history.length}`;
      $('lossNum').textContent = h.loss.toFixed(4);
      $('top1Num').textContent = (h.top1 * 100).toFixed(2) + '%';
      $('top5Num').textContent = (h.top5 * 100).toFixed(2) + '%';
      $('trainStatus').textContent = `第 ${h.epoch} / ${history.length} 轮：loss ${h.loss.toFixed(4)}`;
      renderChart(i + 1);
      i++;
      if (i >= history.length) {
        clearInterval(timer);
        trainingDone = true;
        training = false;
        $('trainBtn').textContent = '✓ 训练回放完成';
        $('trainStatus').textContent = '训练回放结束：loss 从 2.16 降到 1.56（真实记录）。';
        setTimeout(enterPlay, 900);
      }
    }, 120);
  }

  /* ---------- 纯 C++ / WebAssembly 下棋 ---------- */
  const PAD = 30, STEP = (600 - 2 * PAD) / 14;
  const SIMULATIONS = 64; // 和最强组合保持一致；网页 WASM 约 2 秒/手
  let board = new Array(225).fill(0);
  let gameOver = false, busy = false, lastMove = -1;
  let wasm = null, wasmReady = false;
  let playInitialized = false;

  function showPlayStatus(text) {
    $('playStatus').textContent = text;
  }

  function renderMoves() {
    const nums = board.map((v, i) => v ? { v, i } : null).filter(Boolean);
    const last = lastMove >= 0 ? `最后一手：${lastMove % 15},${Math.floor(lastMove / 15)}` : '';
    $('moves').innerHTML = last ? `<b>${last}</b><br>` + nums.slice(-12).map((o, k) =>
      `${o.v === 1 ? '你' : 'AI'} (${o.i % 15},${Math.floor(o.i / 15)})`).join(' · ') : '';
  }

  function drawBoard() {
    const svg = $('board');
    let s = `<rect x="0" y="0" width="600" height="600" rx="14" fill="#eddaad"/>`;
    for (let i = 0; i < 15; i++) {
      const p = PAD + i * STEP;
      s += `<line x1="${PAD}" y1="${p}" x2="${600 - PAD}" y2="${p}" stroke="#8b6a36" stroke-width="1.2" opacity=".68"/>`;
      s += `<line x1="${p}" y1="${PAD}" x2="${p}" y2="${600 - PAD}" stroke="#8b6a36" stroke-width="1.2" opacity=".68"/>`;
    }
    [[3, 3], [3, 11], [7, 7], [11, 3], [11, 11]].forEach(([r, c]) => {
      s += `<circle cx="${PAD + c * STEP}" cy="${PAD + r * STEP}" r="3.4" fill="#6d522a"/>`;
    });
    for (let i = 0; i < 225; i++) {
      if (!board[i]) continue;
      const r = Math.floor(i / 15), c = i % 15;
      const cx = PAD + c * STEP, cy = PAD + r * STEP;
      const isX = board[i] === 1;
      s += `<circle cx="${cx}" cy="${cy}" r="15.5" fill="${isX ? '#202733' : '#ffffff'}" stroke="${isX ? '#0b1017' : '#aab2bd'}" stroke-width="1.3"/>`;
      s += `<circle cx="${cx - 4.5}" cy="${cy - 4.5}" r="4.4" fill="${isX ? 'rgba(255,255,255,.18)' : 'rgba(255,255,255,.85)'}" opacity=".85"/>`;
    }
    if (lastMove >= 0) {
      const r = Math.floor(lastMove / 15), c = lastMove % 15;
      s += `<circle cx="${PAD + c * STEP}" cy="${PAD + r * STEP}" r="20" fill="none" stroke="#e05a3f" stroke-width="2.4"/>`;
    }
    svg.innerHTML = s;
  }

  function hasWin(p, r, c) {
    const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (const [dr, dc] of dirs) {
      let n = 1;
      for (let k = 1; k < 5; k++) {
        const rr = r + dr * k, cc = c + dc * k;
        if (rr < 0 || rr >= 15 || cc < 0 || cc >= 15 || board[rr * 15 + cc] !== p) break;
        n++;
      }
      for (let k = 1; k < 5; k++) {
        const rr = r - dr * k, cc = c - dc * k;
        if (rr < 0 || rr >= 15 || cc < 0 || cc >= 15 || board[rr * 15 + cc] !== p) break;
        n++;
      }
      if (n >= 5) return true;
    }
    return false;
  }

  function fullBoard() { return board.every(v => v !== 0); }

  function humanClick(ev) {
    if (gameOver || busy) return;
    const svg = $('board');
    const rect = svg.getBoundingClientRect();
    const x = (ev.clientX - rect.left) / rect.width * 600;
    const y = (ev.clientY - rect.top) / rect.height * 600;
    const c = Math.round((x - PAD) / STEP), r = Math.round((y - PAD) / STEP);
    if (r < 0 || r >= 15 || c < 0 || c >= 15) return;
    const idx = r * 15 + c;
    if (board[idx] !== 0) return;
    board[idx] = 1; lastMove = idx; drawBoard(); renderMoves();
    if (hasWin(1, r, c)) { gameOver = true; showPlayStatus('(◕‿◕✿) 你赢了！'); return; }
    if (fullBoard()) { gameOver = true; showPlayStatus('平局。'); return; }
    busy = true;
    showPlayStatus('你下在 (' + r + ',' + c + ')，AI 正在想…');
    setTimeout(aiTurn, 40);
  }

  async function loadAI() {
    if (wasmReady) return true;
    const status = $('modelStatus');
    if (typeof StrongAIModule !== 'function') {
      status.textContent = '强模型脚本没有加载：js/strong_ai.js 不存在。';
      return false;
    }
    try {
      status.textContent = '正在加载纯 C++ / WebAssembly 强模型……';
      wasm = await StrongAIModule({});
      const ok = wasm._ai_init();
      if (!ok) { status.textContent = '权重加载失败：请检查 wasm 内的权重文件。'; return false; }
      wasmReady = true;
      status.textContent = '纯 C++ / WebAssembly 已加载：rapfi_policy + value_net + MCTS（网页版 ' + SIMULATIONS + ' 次模拟）';
      return true;
    } catch (e) {
      status.textContent = '强模型加载失败：' + (e && e.message ? e.message : e);
      return false;
    }
  }

  function aiMove() {
    if (!wasmReady) return -1;
    const ptr = wasm._malloc(225 * 4);
    if (!ptr) return -1;
    // 写入棋盘 (Int32)
    for (let i = 0; i < 225; i++) wasm.HEAP32[(ptr >> 2) + i] = board[i];
    const mv = wasm._ai_move(ptr, 2, SIMULATIONS);
    wasm._free(ptr);
    return mv;
  }

  async function aiTurn() {
    let mv = -1;
    try {
      if (!wasmReady) {
        const ok = await loadAI();
        if (!ok) { busy = false; showPlayStatus('模型没加载成功，暂时下不了。'); return; }
      }
      mv = aiMove();
    } catch (e) {
      busy = false;
      showPlayStatus('AI 计算出错：' + (e && e.message ? e.message : e));
      return;
    }
    if (mv < 0 || mv >= 225 || board[mv] !== 0) {
      busy = false;
      showPlayStatus('AI 没有合法落点。'); return;
    }
    board[mv] = 2; lastMove = mv; drawBoard(); renderMoves();
    const r = Math.floor(mv / 15), c = mv % 15;
    if (hasWin(2, r, c)) { gameOver = true; busy = false; showPlayStatus('(｡•́︿•̀｡) 强 AI 赢了。'); return; }
    if (fullBoard()) { gameOver = true; busy = false; showPlayStatus('平局。'); return; }
    busy = false;
    showPlayStatus('强 AI 下在 (' + r + ',' + c + ')。轮到你啦，少年！');
  }

  function resetGame() {
    board = new Array(225).fill(0);
    gameOver = false; busy = false; lastMove = -1;
    drawBoard(); renderMoves();
    showPlayStatus('新的一局：你执黑，先手。');
  }

  function initPlay() {
    if (playInitialized) return;
    playInitialized = true;
    $('board').addEventListener('click', humanClick);
    resetGame();
    loadAI();
  }

  function enterPlay() {
    $('trainSection').classList.add('hidden');
    $('playSection').classList.remove('hidden');
    markStep(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    initPlay();
  }

  /* ---------- 事件绑定 ---------- */
  function showCards() {
    clearAuto();
    autoPaused = false;
    $('autoToggle').textContent = '⏸ 暂停';
    page = 0;
    $('cardsSection').classList.remove('hidden');
    $('codeSection').classList.add('hidden');
    $('trainSection').classList.add('hidden');
    $('playSection').classList.add('hidden');
    markStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderCards();
  }
  $('autoToggle').onclick = () => {
    autoPaused = !autoPaused;
    if (autoPaused) {
      clearAuto();
      $('autoToggle').textContent = '▶ 继续';
    } else {
      $('autoToggle').textContent = '⏸ 暂停';
      startAuto();
    }
  };
  $('autoReplay').onclick = showCards;
  $('skipToCode').onclick = revealCode;
  $('toTrain').onclick = () => {
    $('codeSection').classList.add('hidden');
    $('trainSection').classList.remove('hidden');
    $('playSection').classList.add('hidden');
    markStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderChart(0);
  };
  $('trainBtn').onclick = startTraining;
  $('restartBtn').onclick = resetGame;
  $('homeBtn').onclick = () => { location.href = 'index.html'; };

  /* ---------- 初始化 ---------- */
  renderCards();
  renderCodeTabs();
  renderChart(0);
})();
