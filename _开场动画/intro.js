/* ============================================================
   课程开场动画加载器（共享）  —— 挂在「每节小课」上，不是课程首页
   ------------------------------------------------------------
   两种用法：

   A. 小课本身就是一张独立网页（打开即上课）
      在 <body> 后插入一行即可，打开页面就播片头：
        <script src="../_开场动画/intro.js" data-course="N3 c++循环"></script>

   B. 小课是在同一个页面里切换的（点卡片 / 点条目 / 换参数）
      脚本用 data-auto="0" 关掉自动播放，然后在该课程“开课”的那一刻调用：
        <script src="../_开场动画/intro.js" data-course="N1 python课程闯关" data-auto="0"></script>
        // 点开第 i 课：
        N0Intro.gate(function () { startLesson(i); });

   行为：
     · 每次点开小课都播一次（不记日期、不记次数）；
     · 播完自动收起、露出课程内容；
     · 播放中点击鼠标 / 按任意键 立刻跳过。
   ============================================================ */
(function () {
  'use strict';
  if (window.__n0Intro) return;

  var CFG = {
    minPlay: 500,        /* 开场后多少毫秒内不响应跳过，防误触 */
    fadeMs: 420,
    tipAt: 900,
    tipOff: 5200
  };

  var me = document.currentScript;
  if (!me) return;

  var src = me.src || '';
  var folder = src.replace(/[?#].*$/, '').replace(/[^/]*$/, '');   /* .../_开场动画/ */
  if (!folder) return;

  /* ---- 课程标识：优先 data-course，否则用页面所在文件夹名 ---- */
  var course = me.getAttribute('data-course');
  if (!course) {
    var parts = decodeURIComponent(location.pathname).split('/');
    course = (parts.length > 1 && parts[parts.length - 2]) ? parts[parts.length - 2] : 'course';
  }

  var AUTO = me.getAttribute('data-auto') !== '0';    /* 默认打开页面就播 */
  var OFF = me.getAttribute('data-off') === '1';

  var mask = null, frame = null, tip = null, playing = false, t0 = 0;
  var waiters = [];

  /* ---------------- 对外 API ---------------- */
  var api = {
    playing: false,
    course: course,
    /* 片头结束后执行（没在播就立刻执行） */
    then: function (fn) {
      if (typeof fn !== 'function') return;
      if (!playing) { fn(); return; }
      waiters.push(fn);
    },
    /* 开小课：先播片头，播完/跳过后再执行 cb（每次都播） */
    gate: function (cb) {
      if (OFF) { if (typeof cb === 'function') cb(); return; }
      if (playing) { if (typeof cb === 'function') waiters.push(cb); return; }
      play(cb);
    },
    close: function () { closeEntrance(true); }
  };
  window.__n0Intro = api;
  window.N0Intro = api;

  /* ---------------- 播放 ---------------- */
  function play(cb) {
    if (playing) { if (typeof cb === 'function') waiters.push(cb); return; }
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', function () { play(cb); }, { once: true });
      return;
    }
    playing = true; api.playing = true; t0 = Date.now();

    mask = document.createElement('div');
    mask.id = 'n0-intro-mask';
    mask.setAttribute('style', [
      'position:fixed', 'left:0', 'top:0', 'width:100%', 'height:100%',
      'z-index:2147483000', 'background:#08131c',
      'opacity:0', 'transition:opacity .32s ease', 'overflow:hidden',
      'margin:0', 'padding:0', 'border:0'
    ].join(';'));

    frame = document.createElement('iframe');
    frame.setAttribute('title', '开场动画');
    frame.setAttribute('allow', 'autoplay');
    frame.setAttribute('scrolling', 'no');
    frame.setAttribute('frameborder', '0');
    frame.setAttribute('style', 'display:block;width:100%;height:100%;border:0;background:#08131c;');
    frame.src = folder + 'index.html?intro=1&t=' + t0;
    mask.appendChild(frame);

    tip = document.createElement('div');
    tip.textContent = '点击任意处 / 按任意键  跳过开场';
    tip.setAttribute('style', [
      'position:absolute', 'left:50%', 'bottom:24px', 'transform:translateX(-50%)',
      'color:#eaf7ef', 'background:rgba(8,19,28,.55)',
      'font:600 13px/1 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif',
      'padding:8px 15px', 'border-radius:999px', 'letter-spacing:.4px',
      'opacity:0', 'transition:opacity .5s ease', 'pointer-events:none', 'z-index:2',
      'border:1px solid rgba(255,255,255,.18)'
    ].join(';'));
    mask.appendChild(tip);

    document.body.appendChild(mask);
    setTimeout(function () { if (mask) mask.style.opacity = '1'; }, 16);
    setTimeout(function () { if (tip) tip.style.opacity = '.95'; }, CFG.tipAt);
    setTimeout(function () { if (tip) tip.style.opacity = '0'; }, CFG.tipOff);

    if (typeof cb === 'function') waiters.push(cb);

    window.addEventListener('message', onMsg, false);
    window.addEventListener('pointerdown', onSkip, true);
    window.addEventListener('keydown', onSkip, true);
    window.addEventListener('touchstart', onSkip, true);
  }

  function looksOurs(e) {
    try { return !frame || !e || !e.source || e.source === frame.contentWindow; } catch (x) { return true; }
  }

  function onMsg(e) {
    if (!looksOurs(e)) return;
    var d = e.data;
    if (!d || typeof d !== 'object') return;
    if (d.n0intro === 'done') closeEntrance(false);
    else if (d.n0intro === 'skip') closeEntrance(true);
  }

  function onSkip(e) {
    if (Date.now() - t0 < CFG.minPlay) return;
    if (e) { try { e.preventDefault(); e.stopPropagation(); } catch (x) { } }
    closeEntrance(true);
  }

  function closeEntrance(skipped) {
    if (!playing) return;
    playing = false; api.playing = false;

    window.removeEventListener('message', onMsg, false);
    window.removeEventListener('pointerdown', onSkip, true);
    window.removeEventListener('keydown', onSkip, true);
    window.removeEventListener('touchstart', onSkip, true);

    var m = mask, f = frame;
    mask = null; frame = null; tip = null;
    if (m) { m.style.opacity = '0'; m.style.pointerEvents = 'none'; }
    setTimeout(function () {
      if (f && f.parentNode) f.parentNode.removeChild(f);   /* 移除 iframe 即停声 */
      if (m && m.parentNode) m.parentNode.removeChild(m);   /* 露出课程内容 */
    }, CFG.fadeMs);

    var cbs = waiters.slice();
    waiters = [];
    for (var i = 0; i < cbs.length; i++) { try { cbs[i](); } catch (e) { } }
  }

  /* ---------------- 启动 ---------------- */
  if (AUTO && !OFF) play(null);
})();
