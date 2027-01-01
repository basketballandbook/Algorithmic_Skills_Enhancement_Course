/* ============================================================
   DEMO · 讲解页里的动画小舞台
   ------------------------------------------------------------
   一个 320×200 的画布：小甲虫（或小猫）按积木一步一步动，
   走过的路留下线，可以看到「画的是什么」的全过程。
   用法：<div class="stagebox" data-demo="L2"></div>
        DEMO.mountAll(容器)
   ============================================================ */
window.DEMO = (function () {
  'use strict';

  var W = 320, H = 200;
  var OX = 34, OY = 168;        /* 原点（左下） */
  var S = 0.78;                 /* 一步 = 0.78 像素 */

  /* ---------------- 每一步的指令 ---------------- */
  var SEQ = {
    /* 第 1 课：点绿旗，小猫往前走 */
    L1: [
      { t: 'flag' }, { t: 'wait', ms: 500 },
      { t: 'say', text: '开始！', ms: 600 },
      { t: 'pen', v: false },
      { t: 'move', n: 60, dur: 900 },
      { t: 'say', text: '移动 10 步', ms: 700 },
      { t: 'badge', v: '10' }
    ],
    /* 第 2 课：画正方形 */
    L2: [
      { t: 'label', text: '落笔 → 移动 120 步 → 右转 90 度，重复 4 次' },
      { t: 'pen', v: true },
      { t: 'move', n: 120, dur: 700 }, { t: 'turn', deg: 90, dur: 300 },
      { t: 'move', n: 120, dur: 700 }, { t: 'turn', deg: 90, dur: 300 },
      { t: 'move', n: 120, dur: 700 }, { t: 'turn', deg: 90, dur: 300 },
      { t: 'move', n: 120, dur: 700 }, { t: 'turn', deg: 90, dur: 300 },
      { t: 'label', text: '4 × 90° = 360°，正好回到起点' }
    ],
    /* 第 3 课：变量改变大小 */
    L3: [
      { t: 'label', text: '边长 = 110' }, { t: 'badge', v: '边长 110' },
      { t: 'pen', v: true },
      { t: 'move', n: 110, dur: 500 }, { t: 'turn', deg: 90, dur: 200 },
      { t: 'move', n: 110, dur: 500 }, { t: 'turn', deg: 90, dur: 200 },
      { t: 'move', n: 110, dur: 500 }, { t: 'turn', deg: 90, dur: 200 },
      { t: 'move', n: 110, dur: 500 }, { t: 'turn', deg: 90, dur: 200 },
      { t: 'wait', ms: 500 },
      { t: 'label', text: '把边长改成 60 —— 整个正方形跟着变小' }, { t: 'badge', v: '边长 60' },
      { t: 'clear' },
      { t: 'pen', v: true },
      { t: 'move', n: 60, dur: 400 }, { t: 'turn', deg: 90, dur: 160 },
      { t: 'move', n: 60, dur: 400 }, { t: 'turn', deg: 90, dur: 160 },
      { t: 'move', n: 60, dur: 400 }, { t: 'turn', deg: 90, dur: 160 },
      { t: 'move', n: 60, dur: 400 }, { t: 'turn', deg: 90, dur: 160 }
    ],
    /* 第 4 课：长方形 */
    L4: [
      { t: 'label', text: '长 170，宽 80' }, { t: 'badge', v: '长170 宽80' },
      { t: 'pen', v: true },
      { t: 'move', n: 170, dur: 700 }, { t: 'turn', deg: 90, dur: 220 },
      { t: 'move', n: 80, dur: 420 }, { t: 'turn', deg: 90, dur: 220 },
      { t: 'move', n: 170, dur: 700 }, { t: 'turn', deg: 90, dur: 220 },
      { t: 'move', n: 80, dur: 420 }, { t: 'turn', deg: 90, dur: 220 },
      { t: 'label', text: '长、宽、长、宽 —— 四条边回到起点' }
    ],
    /* 第 5 课：循环 10 次 */
    L5: [
      { t: 'label', text: '重复执行 10 次：移动 10 步' },
      { t: 'pen', v: true }, { t: 'badge', v: '0 次' }
    ].concat((function () {
      var a = [];
      for (var i = 1; i <= 10; i++) {
        a.push({ t: 'move', n: 10, dur: 150 });
        a.push({ t: 'badge', v: i + ' 次' });
        a.push({ t: 'dot' });
      }
      a.push({ t: 'label', text: '10 次 × 10 步 = 100 步' });
      return a;
    })()),
    /* 第 6 课：循环 + 变量，画螺旋 */
    L6: [
      { t: 'label', text: '边长每次加 30：60 → 90 → 120 → 150' },
      { t: 'pen', v: true }, { t: 'badge', v: '边长 60' },
      { t: 'move', n: 60, dur: 420 }, { t: 'turn', deg: 90, dur: 200 },
      { t: 'badge', v: '边长 90' },
      { t: 'move', n: 90, dur: 520 }, { t: 'turn', deg: 90, dur: 200 },
      { t: 'badge', v: '边长 120' },
      { t: 'move', n: 120, dur: 620 }, { t: 'turn', deg: 90, dur: 200 },
      { t: 'badge', v: '边长 150' },
      { t: 'move', n: 150, dur: 720 }, { t: 'turn', deg: 90, dur: 200 },
      { t: 'label', text: '变量一变，每条边都跟着变' }
    ],
    /* 第 7 课：循环画正方形 */
    L7: [
      { t: 'label', text: '重复 4 次：移动 100、右转 90°' },
      { t: 'pen', v: true }, { t: 'badge', v: '第 0 圈' },
      { t: 'move', n: 100, dur: 520 }, { t: 'turn', deg: 90, dur: 200 }, { t: 'badge', v: '第 1 圈' },
      { t: 'move', n: 100, dur: 520 }, { t: 'turn', deg: 90, dur: 200 }, { t: 'badge', v: '第 2 圈' },
      { t: 'move', n: 100, dur: 520 }, { t: 'turn', deg: 90, dur: 200 }, { t: 'badge', v: '第 3 圈' },
      { t: 'move', n: 100, dur: 520 }, { t: 'turn', deg: 90, dur: 200 }, { t: 'badge', v: '第 4 圈' },
      { t: 'label', text: '转满 360°，正方形闭合' }
    ],
    /* 第 8 课：一直走 + 计数 */
    L8: [
      { t: 'label', text: '重复执行：移动 10 步、将步数增加 1' },
      { t: 'pen', v: false }, { t: 'badge', v: '步数 0' }, { t: 'wrap', v: true }
    ].concat((function () {
      var a = [];
      for (var i = 1; i <= 12; i++) {
        a.push({ t: 'move', n: 10, dur: 260 });
        a.push({ t: 'badge', v: '步数 ' + i });
      }
      a.push({ t: 'label', text: '一边走，一边数 —— 这就是计数器' });
      return a;
    })()),
    /* 第 9 课：走到 x > 100 就停 */
    L9: [
      { t: 'label', text: '重复执行直到 x 坐标 > 100' },
      { t: 'pen', v: true }, { t: 'badge', v: 'x = 0' }
    ].concat((function () {
      var a = [], xs = [20, 40, 60, 80, 100, 120];
      xs.forEach(function (x) {
        a.push({ t: 'move', n: 20, dur: 340 });
        a.push({ t: 'badge', v: 'x = ' + x });
      });
      a.push({ t: 'say', text: 'x = 120，停！', ms: 1400 });
      return a;
    })()),
    /* 第 10 课：随机数 + 如果 */
    L10: [
      { t: 'label', text: '在 1 和 10 之间取随机数' },
      { t: 'roll', ms: 900 },
      { t: 'label', text: '如果 随机数 > 5 那么 说「我很大」' },
      { t: 'say', text: '我很大！', ms: 1200 }
    ],
    /* 第 11 课：列表 */
    L11: [
      { t: 'label', text: '先清空，再重复 3 次加入随机数' },
      { t: 'list', v: 'clear' },
      { t: 'list', v: 6 }, { t: 'wait', ms: 260 },
      { t: 'list', v: 3 }, { t: 'wait', ms: 260 },
      { t: 'list', v: 9 }, { t: 'wait', ms: 500 },
      { t: 'label', text: '列表里有 3 项：第 1 项 = 6' }
    ]
  };

  /* ---------------- 一个小播放器 ---------------- */
  function start(el, key) {
    var seq = SEQ[key];
    if (!seq || !el) return;

    var cv = document.createElement('canvas');
    var DPR = Math.min(2, (window.devicePixelRatio || 1));
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cv.className = 'stagecanvas';
    el.innerHTML = '';
    el.appendChild(cv);
    var ctx = cv.getContext('2d');
    ctx.scale(DPR, DPR);

    var st = {
      x: OX, y: OY, ang: 0, pen: false,
      trail: [], dots: [],
      label: '', say: '', badge: '',
      roll: '', list: [],
      wrap: false,
      i: 0, t0: 0,
      moveFrom: null, moveTo: null, turnFrom: 0, turnTo: 0, dur: 0,
      hold: 0
    };

    function reset() {
      st.x = OX; st.y = OY; st.ang = 0; st.pen = false;
      st.trail = []; st.dots = []; st.say = ''; st.badge = ''; st.roll = ''; st.list = [];
    }

    function begin(cmd) {
      if (cmd.t === 'pen') st.pen = !!cmd.v;
      else if (cmd.t === 'move') {
        st.moveFrom = { x: st.x, y: st.y };
        var rad = st.ang * Math.PI / 180;
        var nx = st.x + Math.cos(rad) * cmd.n * S;
        var ny = st.y - Math.sin(rad) * cmd.n * S;
        if (st.wrap) {
          if (nx > W - 20) {
            st.x = 18; st.y = ny; st.trail = [];
            st.moveFrom = { x: st.x, y: st.y };
            nx = st.x + Math.cos(rad) * cmd.n * S; ny = st.y - Math.sin(rad) * cmd.n * S;
          }
        }
        st.moveTo = { x: nx, y: ny };
        st.dur = cmd.dur || 400;
      } else if (cmd.t === 'turn') {
        st.turnFrom = st.ang;
        st.turnTo = st.ang + (cmd.deg || 0);
        st.dur = cmd.dur || 200;
      } else if (cmd.t === 'say') { st.say = cmd.text; st.hold = cmd.ms || 800; }
      else if (cmd.t === 'label') { st.label = cmd.text; }
      else if (cmd.t === 'badge') { st.badge = cmd.v; }
      else if (cmd.t === 'clear') { st.trail = []; st.dots = []; }
      else if (cmd.t === 'dot') { st.dots.push({ x: st.x, y: st.y }); }
      else if (cmd.t === 'roll') {
        st.roll = String(1 + Math.floor(Math.random() * 10));
        st.hold = cmd.ms || 900;
      } else if (cmd.t === 'list') {
        if (cmd.v === 'clear') st.list = [];
        else st.list.push(cmd.v);
      } else if (cmd.t === 'wait') { st.hold = cmd.ms || 400; }
      else if (cmd.t === 'flag') { st.hold = 400; }
      st.t0 = performance.now();
    }

    function step(now) {
      if (st.i >= seq.length) {
        /* 播完了，停 1.2 秒再从头来 */
        if (!st.done) { st.done = now; }
        if (now - st.done > 1200) { reset(); st.i = 0; st.done = 0; }
      } else {
        var cmd = seq[st.i];
        if (!st.cur || st.cur !== cmd) { start.cmd = cmd; st.cur = cmd; begin(cmd); }

        var p = Math.min(1, (now - st.t0) / (st.dur || st.hold || 300));

        if (cmd.t === 'move') {
          var nx = st.moveFrom.x + (st.moveTo.x - st.moveFrom.x) * p;
          var ny = st.moveFrom.y + (st.moveTo.y - st.moveFrom.y) * p;
          if (st.pen) st.trail.push({ x: nx, y: ny });
          st.x = nx; st.y = ny;
          if (p >= 1) { st.i++; st.cur = null; }
        } else if (cmd.t === 'turn') {
          st.ang = st.turnFrom + (st.turnTo - st.turnFrom) * p;
          if (p >= 1) { st.i++; st.cur = null; }
        } else {
          if (p >= 1) { if (cmd.t === 'say') st.say = ''; st.i++; st.cur = null; }
        }
      }
      if (st.i > st.maxI) st.maxI = st.i;
      draw();
      requestAnimationFrame(step);
    }

    function draw() {
      /* 背景 */
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#fbfeff');
      g.addColorStop(1, '#eff8f2');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      /* 网格 */
      ctx.strokeStyle = 'rgba(140,180,210,.16)';
      ctx.lineWidth = 1;
      for (var x = OX % 20; x < W; x += 20) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (var y = OY % 20; y < H; y += 20) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

      /* 坐标轴 */
      ctx.strokeStyle = 'rgba(120,160,190,.5)';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(0, OY); ctx.lineTo(W, OY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(OX, 0); ctx.lineTo(OX, H); ctx.stroke();
      ctx.fillStyle = 'rgba(110,150,180,.75)';
      ctx.font = 'bold 9px -apple-system,PingFang SC,sans-serif';
      ctx.fillText('0', OX - 10, OY + 12);

      /* 轨迹 */
      if (st.trail.length > 1) {
        ctx.strokeStyle = '#ff5c5c';
        ctx.lineWidth = 3;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(st.trail[0].x, st.trail[0].y);
        for (var i = 1; i < st.trail.length; i++) ctx.lineTo(st.trail[i].x, st.trail[i].y);
        ctx.stroke();
      }
      /* 每次循环的小圆点 */
      st.dots.forEach(function (d) {
        ctx.fillStyle = '#ffe066';
        ctx.beginPath(); ctx.arc(d.x, d.y, 3.4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#cf8b17'; ctx.lineWidth = 1.4; ctx.stroke();
      });

      /* 小角色：甲虫/小猫的简化造型 */
      ctx.save();
      ctx.translate(st.x, st.y);
      ctx.rotate(-st.ang * Math.PI / 180);
      ctx.fillStyle = 'rgba(0,0,0,.10)';
      ctx.beginPath(); ctx.ellipse(0, 12, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#7d5bd6';
      ctx.beginPath(); ctx.ellipse(0, 0, 11, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#a98bf0';
      ctx.beginPath(); ctx.ellipse(-2, -2, 7, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3a2a66';
      ctx.beginPath(); ctx.arc(8, -3, 5.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(9.6, -4.4, 1.7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#3a2a66'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(9, -8); ctx.lineTo(12, -12); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(10, 2); ctx.lineTo(13, 6); ctx.stroke();
      /* 笔尖 */
      if (st.pen) {
        ctx.fillStyle = '#0FBD8C';
        ctx.beginPath(); ctx.moveTo(-10, 6); ctx.lineTo(-6, 12); ctx.lineTo(-13, 12); ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      /* 底部说明 */
      if (st.label) {
        ctx.fillStyle = 'rgba(20,50,40,.72)';
        var tw = ctx.measureText(st.label).width + 18;
        ctx.font = 'bold 11px -apple-system,PingFang SC,sans-serif';
        tw = ctx.measureText(st.label).width + 18;
        ctx.fillRect(8, H - 24, Math.min(W - 16, tw), 18);
        ctx.fillStyle = '#eafaf1';
        ctx.fillText(st.label, 16, H - 11);
      }

      /* 右上角状态牌 */
      if (st.badge || st.roll) {
        var txt = st.roll ? '随机数 ' + st.roll : st.badge;
        ctx.font = 'bold 11px -apple-system,PingFang SC,sans-serif';
        var bw = ctx.measureText(txt).width + 16;
        ctx.fillStyle = 'rgba(255,255,255,.92)';
        ctx.strokeStyle = 'rgba(120,160,190,.6)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(W - bw - 8, 8, bw, 20, 9) : ctx.rect(W - bw - 8, 8, bw, 20);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#2f5f7a';
        ctx.fillText(txt, W - bw, 22);
      }

      /* 说话气泡 */
      if (st.say) {
        ctx.font = 'bold 11px -apple-system,PingFang SC,sans-serif';
        var sw = ctx.measureText(st.say).width + 18;
        var bx = Math.min(W - sw - 10, st.x + 16);
        var by = Math.max(12, st.y - 52);
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#4C97FF';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(bx, by, sw, 22, 8); else ctx.rect(bx, by, sw, 22);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#245a92';
        ctx.fillText(st.say, bx + 9, by + 15);
      }

      /* 列表 */
      if (st.list.length) {
        ctx.font = 'bold 11px -apple-system,PingFang SC,sans-serif';
        var lx = W - 74, ly = 38;
        ctx.fillStyle = 'rgba(255,255,255,.95)';
        ctx.strokeStyle = '#FF661A';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(lx, ly, 64, 18 + st.list.length * 18, 8); else ctx.rect(lx, ly, 64, 18 + st.list.length * 18);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#d6530a';
        ctx.fillText('数据', lx + 8, ly + 13);
        st.list.forEach(function (v, k) {
          ctx.fillStyle = '#fff3ea';
          if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(lx + 6, ly + 18 + k * 18, 52, 15, 5); ctx.fill(); }
          ctx.fillStyle = '#8a3a08';
          ctx.fillText(String(v), lx + 14, ly + 30 + k * 18);
        });
      }
    }

    cv.style.cursor = 'pointer';
    cv.title = '点一下，重新播一遍';
    cv.addEventListener('click', function () { reset(); st.i = 0; st.cur = null; st.done = 0; st.t0 = performance.now(); });
    st.cur = null; st.done = 0; st.maxI = 0;
    el.__st = st;                     /* 方便自测观察进度 */
    requestAnimationFrame(function (t) { st.t0 = t; step(t); });
  }

  /* ---------------- 挂载 ---------------- */
  function mountAll(root) {
    if (!root || !root.querySelectorAll) return;
    var list = root.querySelectorAll('.stagebox');
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.getAttribute('data-mounted') === '1') continue;
      el.setAttribute('data-mounted', '1');
      start(el, el.getAttribute('data-demo'));
    }
  }

  return { mountAll: mountAll, start: start, SEQ: SEQ };
})();
