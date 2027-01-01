/* ============================================================
   CONCEPT · 讲解页的概念动画（和「画图动画」并存）
   ------------------------------------------------------------
   左边是一叠积木，右边是场景：变量盒子、角色、列表、随机数…
   积木会一块块高亮，数值会飞进盒子，正方形会跟着变大变小。
   用法：<div class="stagebox" data-concept="var"></div>
   ============================================================ */
window.CONCEPT = (function () {
  'use strict';

  var W = 320, H = 200, PANEL = 132;

  var CLR = {
    events: '#FFBF00', motion: '#4C97FF', looks: '#9966FF', control: '#FFAB19',
    variables: '#FF8C1A', list: '#FF661A', pen: '#0FBD8C', operators: '#59C059'
  };

  /* ---------------- 每段动画的剧本 ---------------- */
  var S = {

    /* 第 2 课：坐标轴 */
    axes: {
      blocks: [['移到 x 0 y 0', 'motion'], ['面向 90 方向', 'motion'], ['移动 20 步', 'motion']],
      steps: [
        { t: 'axis', dur: 700 },
        { t: 'label', text: 'x 从 -240 到 240，往右变大' },
        { t: 'walkx', dur: 3000 },
        { t: 'label', text: 'y 从 -180 到 180，往上变大' },
        { t: 'walky', dur: 2600 }
      ]
    },

    /* 第 5 课：次数决定走多远 */
    loopcount: {
      blocks: [['重复执行 10 次', 'control'], ['移动 10 步', 'motion'], ['重复执行 20 次', 'control']],
      steps: [
        { t: 'hl', b: 0, dur: 500 },
        { t: 'label', text: '重复 10 次 × 10 步 = 100 步' },
        { t: 'countwalk', n: 10, gap: 13, dur: 2600 },
        { t: 'hl', b: 2, dur: 500 },
        { t: 'label', text: '重复 20 次 —— 走得更远' },
        { t: 'countwalk', n: 20, gap: 6.5, dur: 2600 },
        { t: 'label', text: '20 × 10 = 200 步，正好两倍' }
      ]
    },

    /* 第 10 课：随机数每次都不一样 */
    rand: {
      blocks: [['在 1 和 10 之间取随机数', 'operators'], ['将 大小 设为 随机数', 'variables']],
      steps: [
        { t: 'hl', b: 0, dur: 500 },
        { t: 'label', text: '每点一次绿旗，数字都可能不同' },
        { t: 'dice', dur: 1800 },
        { t: 'hl', b: 1, dur: 500 },
        { t: 'label', text: '这个数还能拿去设置角色大小' },
        { t: 'dice', dur: 1800 }
      ]
    },
    /* 第 1 课：绿旗 → 角色动起来 */
    start: {
      blocks: [['当 🏳 被点击', 'events'], ['移动 10 步', 'motion']],
      steps: [
        { t: 'hl', b: 0, dur: 600 },
        { t: 'label', text: '点绿旗，程序开始跑' },
        { t: 'hl', b: 1, dur: 400 },
        { t: 'move', n: 90, dur: 1100, pen: false },
        { t: 'label', text: '角色朝它面对的方向走了 10 步' }
      ]
    },

    /* 第 2 课：落笔 / 抬笔 */
    pen: {
      blocks: [['落笔', 'pen'], ['移动 100 步', 'motion'], ['抬笔', 'pen'], ['移动 100 步', 'motion']],
      steps: [
        { t: 'hl', b: 0, dur: 500 }, { t: 'pen', v: true, dur: 200 },
        { t: 'hl', b: 1, dur: 300 }, { t: 'move', n: 95, dur: 900 },
        { t: 'hl', b: 2, dur: 500 }, { t: 'pen', v: false, dur: 200 },
        { t: 'hl', b: 3, dur: 300 }, { t: 'move', n: 95, dur: 900, ghost: true },
        { t: 'label', text: '抬笔以后，走过去也不留线' }
      ]
    },

    /* 第 3 课：变量盒子 ★ */
    var: {
      blocks: [['将 边长 设为 100', 'variables'], ['移动 边长 步', 'motion'], ['右转 90 度', 'motion']],
      steps: [
        { t: 'hl', b: 0, dur: 500 },
        { t: 'box', name: '边长', v: 100, dur: 900 },
        { t: 'label', text: '100 装进「边长」这个盒子' },
        { t: 'hl', b: 1, dur: 300 },
        { t: 'square', size: 110, dur: 2200 },
        { t: 'box', name: '边长', v: 50, dur: 900 },
        { t: 'label', text: '盒子改成 50 —— 正方形立刻变小' },
        { t: 'clear' },
        { t: 'square', size: 55, dur: 1500 }
      ]
    },

    /* 第 4 课：两个盒子 */
    var2: {
      blocks: [['将 长 设为 170', 'variables'], ['将 宽 设为 80', 'variables'], ['移动 长 步', 'motion']],
      steps: [
        { t: 'hl', b: 0, dur: 400 }, { t: 'box', name: '长', v: 170, dur: 800 },
        { t: 'hl', b: 1, dur: 400 }, { t: 'box', name: '宽', v: 80, dur: 800 },
        { t: 'label', text: '两个盒子，一个管长、一个管宽' },
        { t: 'rect', w: 150, h: 62, dur: 2200 }
      ]
    },

    /* 第 5 课：循环 10 次 */
    loop: {
      blocks: [['重复执行 10 次', 'control'], ['移动 10 步', 'motion']],
      steps: [
        { t: 'hl', b: 0, dur: 500 },
        { t: 'label', text: '循环里的积木要执行 10 次' },
        { t: 'repeat', n: 10, dur: 5200 }
      ]
    },

    /* 第 6 课：循环 + 变量 */
    loopvar: {
      blocks: [['将 边长 设为 60', 'variables'], ['重复执行 4 次', 'control'], ['移动 边长 步', 'motion']],
      steps: [
        { t: 'hl', b: 0, dur: 400 }, { t: 'box', name: '边长', v: 60, dur: 700 },
        { t: 'hl', b: 1, dur: 400 },
        { t: 'spiral', dur: 4200 }
      ]
    },

    /* 第 7 课：循环画正方形 */
    loopsq: {
      blocks: [['重复执行 4 次', 'control'], ['移动 边长 步', 'motion'], ['右转 90 度', 'motion']],
      steps: [
        { t: 'hl', b: 0, dur: 400 },
        { t: 'box', name: '边长', v: 100, dur: 700 },
        { t: 'count', n: 4, dur: 3000, prefix: '第 ' },
        { t: 'label', text: '转满 4 × 90° = 360°，回到起点' }
      ]
    },

    /* 第 8 课：计数器 */
    counter: {
      blocks: [['将 步数 设为 0', 'variables'], ['重复执行', 'control'], ['移动 10 步', 'motion'], ['将 步数 增加 1', 'variables']],
      steps: [
        { t: 'hl', b: 0, dur: 400 }, { t: 'box', name: '步数', v: 0, dur: 600 },
        { t: 'hl', b: 1, dur: 400 },
        { t: 'countwalk', n: 8, dur: 5200 }
      ]
    },

    /* 第 9 课：坐标 */
    coord: {
      blocks: [['重复执行直到 x 坐标 > 100', 'control'], ['移动 20 步', 'motion'], ['说 x 坐标 2 秒', 'looks']],
      steps: [
        { t: 'hl', b: 0, dur: 500 },
        { t: 'axis', dur: 600 },
        { t: 'walkx', dur: 4200 },
        { t: 'hl', b: 2, dur: 400 },
        { t: 'say', text: 'x = 120', dur: 1600 },
        { t: 'label', text: 'x 大于 100，循环停止' }
      ]
    },

    /* 第 10 课：随机数 + 如果 */
    ifrand: {
      blocks: [['在 1 和 10 之间取随机数', 'operators'], ['如果 随机数 > 5 那么', 'control'], ['说 我很大 2 秒', 'looks']],
      steps: [
        { t: 'hl', b: 0, dur: 500 },
        { t: 'dice', dur: 1100 },
        { t: 'hl', b: 1, dur: 500 },
        { t: 'cond', dur: 1200 },
        { t: 'hl', b: 2, dur: 400 },
        { t: 'say', text: '我很大！', cond: 'pass', dur: 1600 }
      ]
    },

    /* 第 7 课：正多边形 */
    poly: {
      blocks: [['重复执行 3 次', 'control'], ['移动 70 步', 'motion'], ['右转 120 度', 'motion']],
      steps: [
        { t: 'hl', b: 0, dur: 400 },
        { t: 'label', text: '3 条边，每次转 120 度 → 三角形' },
        { t: 'poly', n: 3, len: 68, dur: 2600 },
        { t: 'hl', b: 2, dur: 400 },
        { t: 'label', text: '换成 6 次、每次 60 度 → 六边形' },
        { t: 'poly', n: 6, len: 52, dur: 3000 },
        { t: 'label', text: '次数 × 角度 = 360，永远回到起点' }
      ]
    },

    /* 第 11 课：列表 */
    list: {
      blocks: [['删除 数据的全部项目', 'list'], ['将 数据 加入列表', 'list'], ['第 1 项', 'list']],
      steps: [
        { t: 'hl', b: 0, dur: 500 },
        { t: 'list', v: 'clear', dur: 400 },
        { t: 'hl', b: 1, dur: 400 },
        { t: 'list', v: 6, dur: 700 },
        { t: 'list', v: 3, dur: 700 },
        { t: 'list', v: 9, dur: 700 },
        { t: 'hl', b: 2, dur: 500 },
        { t: 'pick', i: 1, dur: 1200 },
        { t: 'label', text: '第 1 项取出来就是 6' }
      ]
    }
  };

  /* ---------------- 播放器 ---------------- */
  function startConcept(el, key) {
    var script = S[key];
    if (!script || !el) return;

    var cv = document.createElement('canvas');
    var DPR = Math.min(2, (window.devicePixelRatio || 1));
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cv.className = 'stagecanvas';
    el.innerHTML = '';
    el.appendChild(cv);
    var ctx = cv.getContext('2d');
    ctx.scale(DPR, DPR);

    var st = {
      hl: -1, boxes: {}, boxFlash: {}, sprite: { x: 178, y: 150, ang: 0 },
      trail: [], ghost: [], list: [], dice: 0, condV: 0, say: '', label: '',
      i: 0, t0: 0, cur: null, maxI: 0, done: 0,
      sq: null, repeat: 0, countN: 0, pick: 0, axis: false
    };

    var SX = PANEL + 26, SY = 158;   /* 场景原点 */

    function reset() {
      st.hl = -1; st.boxes = {}; st.boxFlash = {}; st.trail = []; st.ghost = [];
      st.list = []; st.dice = 0; st.condV = 0; st.say = ''; st.label = '';
      st.sprite = { x: SX, y: SY, ang: 0 }; st.sq = null; st.repeat = 0; st.countN = 0;
      st.pick = 0; st.axis = false; st.pass = null;
    }

    function begin(c) {
      if (c.t === 'hl') st.hl = c.b;
      else if (c.t === 'pen') st.pen = !!c.v;
      else if (c.t === 'clear') { st.trail = []; st.sq = null; }
      else if (c.t === 'list') { if (c.v === 'clear') st.list = []; else st.list.push(c.v); }
      else if (c.t === 'box') { st.boxes[c.name] = c.v; st.boxFlash[c.name] = 1; }
      else if (c.t === 'dice') st.dice = 1 + Math.floor(Math.random() * 10);
      else if (c.t === 'cond') { st.condV = st.dice; st.pass = st.dice > 5; }
      else if (c.t === 'say') {
        if (c.cond === 'pass' && !st.pass) { st.label = '条件不成立 —— 跳过里面的积木'; }
        else st.say = c.text;
      }
      else if (c.t === 'label') st.label = c.text;
      else if (c.t === 'axis') st.axis = true;
      else if (c.t === 'pick') st.pick = c.i;
      st.t0 = performance.now();
    }

    function spriteStep(cmd, p) {
      var rad = st.sprite.ang * Math.PI / 180;
      var tx = st.sprite.x + Math.cos(rad) * (cmd.n || 0) * 0.62;
      var ty = st.sprite.y - Math.sin(rad) * (cmd.n || 0) * 0.62;
      /* 出界就回到左侧 */
      if (tx > W - 14) { tx = PANEL + 22; ty = SY; st.trail = []; st.ghost = []; }
      st.sprite.x = tx; st.sprite.y = ty;
      if (cmd.pen) st.trail.push({ x: tx, y: ty });
      else if (cmd.ghost) st.ghost.push({ x: tx, y: ty });
    }

    function step(now) {
      if (st.i >= script.steps.length) {
        if (!st.done) st.done = now;
        if (now - st.done > 1400) { reset(); st.i = 0; st.done = 0; }
      } else {
        var c = script.steps[st.i];
        if (st.cur !== c) { st.cur = c; begin(c); }
        var p = Math.min(1, (now - st.t0) / (c.dur || 500));

        if (c.t === 'move') {
          /* 分几帧走，画出轨迹 */
          var steps = 12, last = st._m == null ? 0 : st._m;
          var target = Math.floor(p * steps);
          for (var k = last; k < target; k++) spriteStep({ n: (c.n || 80) / steps, pen: st.pen, ghost: c.ghost }, k / steps);
          st._m = target;
        } else if (c.t === 'square') {
          var side = c.size;
          if (st._sq !== c) { st._sq = c; st.trail = []; st.ghost = []; }
          st.trail = edgeTrail(SX, SY, [
            { len: side, dx: 1, dy: 0 }, { len: side, dx: 0, dy: -1 },
            { len: side, dx: -1, dy: 0 }, { len: side, dx: 0, dy: 1 }
          ], p);
          var sp1 = st.trail[st.trail.length - 1];
          st.sprite = { x: sp1.x, y: sp1.y, ang: Math.min(3, Math.floor(p * 4)) * 90 };
        } else if (c.t === 'rect') {
          st.trail = edgeTrail(SX, SY, [
            { len: c.w, dx: 1, dy: 0 }, { len: c.h, dx: 0, dy: -1 },
            { len: c.w, dx: -1, dy: 0 }, { len: c.h, dx: 0, dy: 1 }
          ], p);
          var rp = st.trail[st.trail.length - 1];
          st.sprite = { x: rp.x, y: rp.y, ang: Math.min(3, Math.floor(p * 4)) * 90 };
        } else if (c.t === 'repeat') {
          var n = Math.ceil(p * c.n);
          if (n !== st.repeat) { st.repeat = n; spriteStep({ n: 9, pen: true, ghost: true }, 0); }
          st.hl = 1;
        } else if (c.t === 'spiral') {
          st.trail = spiralPoints(SX, SY, p, 4);
          var ps = st.trail[st.trail.length - 1] || { x: SX, y: SY };
          st.sprite = { x: ps.x, y: ps.y, ang: 0 };
          st.boxes['边长'] = 60 + Math.floor(p * 3) * 30;
        } else if (c.t === 'count') {
          var cn = Math.ceil(p * c.n);
          st.countN = cn;
          st.trail = rectPoints(SX, SY, 96, 96, Math.floor(p * c.n * 10));
          var pc = st.trail[st.trail.length - 1] || { x: SX, y: SY };
          st.sprite = { x: pc.x, y: pc.y, ang: Math.floor(p * c.n) * 90 };
        } else if (c.t === 'countwalk') {
          var cw = Math.ceil(p * c.n);
          st.countN = cw;
          st.boxes['步数'] = cw;
          st.trail = [];
          var gap0 = c.gap || 14;
          for (var q = 1; q <= cw; q++) st.trail.push({ x: SX + q * gap0, y: SY });
          st.sprite = { x: SX + cw * gap0, y: SY, ang: 0 };
        } else if (c.t === 'walkx') {
          var wx = Math.min(120, Math.floor(p * 6) * 20);
          st.trail = [{ x: SX, y: SY }, { x: SX + wx * 0.9, y: SY }];
          st.sprite = { x: SX + wx * 0.9, y: SY, ang: 0 };
          st.boxes['x 坐标'] = wx;
        } else if (c.t === 'walky') {
          var wy = Math.min(120, Math.floor(p * 6) * 20);
          st.trail = [{ x: SX, y: SY }, { x: SX, y: SY - wy * 0.9 }];
          st.sprite = { x: SX, y: SY - wy * 0.9, ang: 90 };
          st.boxes['y 坐标'] = wy;
        } else if (c.t === 'poly') {
          if (st._poly !== c) { st._poly = c; }
          st.trail = polyPoints(SX, SY, c.n, c.len, p);
          var pp2 = st.trail[st.trail.length - 1];
          st.sprite = { x: pp2.x, y: pp2.y, ang: Math.floor(p * c.n) * (360 / c.n) };
        } else if (c.t === 'dice') {
          if (Math.random() < 0.4) st.dice = 1 + Math.floor(Math.random() * 10);
        } else if (c.t === 'cond') {
          st.condV = st.dice;
        }

        if (p >= 1) { st.i++; st.cur = null; st._m = null; }
      }
      if (st.i > st.maxI) st.maxI = st.i;
      draw();
      requestAnimationFrame(step);
    }

    /* 沿 n 条边推进：p 是 0..1 的总进度，返回折线点 */
    function edgeTrail(x0, y0, edges, p) {
      var total = 0, i4;
      for (i4 = 0; i4 < edges.length; i4++) total += edges[i4].len;
      var target = p * total, pts = [{ x: x0, y: y0 }], cx = x0, cy = y0;
      for (i4 = 0; i4 < edges.length; i4++) {
        var e = edges[i4];
        var seg = Math.min(e.len, target);
        if (seg <= 0) break;
        cx += e.dx * seg; cy += e.dy * seg;
        pts.push({ x: cx, y: cy });
        target -= seg;
      }
      return pts;
    }

    function polyPoints(x, y, sides, len, p) {
      var total = sides * len, target = p * total;
      var pts = [{ x: x, y: y }], cx = x, cy = y, ang = 0;
      for (var s5 = 0; s5 < sides; s5++) {
        var seg = Math.min(len, target);
        if (seg <= 0) break;
        var rad = ang * Math.PI / 180;
        cx += Math.cos(rad) * seg;
        cy -= Math.sin(rad) * seg;
        pts.push({ x: cx, y: cy });
        target -= seg;
        ang += 360 / sides;
        if (target <= 0) break;
      }
      return pts;
    }

    function rectPoints(x, y, w, h, n) {
      var pts = [{ x: x, y: y }], per = [
        [{ x: w, y: 0 }, 0], [{ x: 0, y: -h }, 90], [{ x: -w, y: 0 }, 180], [{ x: 0, y: h }, 270]
      ];
      var left = n;
      for (var s3 = 0; s3 < 4 && left > 0; s3++) {
        var seg = Math.min(10, left); left -= seg;
        var d = per[s3][0], a = per[s3][1] * Math.PI / 180;
        var bx = x + (s3 === 1 ? w : s3 === 2 ? w : s3 === 3 ? 0 : 0);
        var by = y + (s3 === 1 ? 0 : s3 === 2 ? -h : s3 === 3 ? -h : 0);
        var f = seg / 10;
        pts.push({ x: bx + Math.cos(a) * (Math.abs(d.x) + Math.abs(d.y)) * f, y: by - Math.sin(a) * (Math.abs(d.x) + Math.abs(d.y)) * f });
      }
      return pts;
    }

    function spiralPoints(x, y, p, turns) {
      var pts = [], segs = 4, total = Math.floor(p * segs), side = 60;
      var cx = x, cy = y, ang = 0;
      pts.push({ x: cx, y: cy });
      for (var i2 = 0; i2 < total; i2++) {
        side += 18;
        var rad = ang * Math.PI / 180;
        cx += Math.cos(rad) * side;
        cy -= Math.sin(rad) * side;
        pts.push({ x: cx, y: cy });
        ang -= 90;
      }
      return pts;
    }

    /* ---------------- 绘制 ---------------- */
    function draw() {
      ctx.clearRect(0, 0, W, H);
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#fbfeff'); g.addColorStop(1, '#eef7f0');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      /* 左侧积木面板 */
      ctx.fillStyle = 'rgba(232,240,248,.85)';
      ctx.fillRect(0, 0, PANEL, H);
      ctx.strokeStyle = 'rgba(190,210,225,.9)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(PANEL + 0.5, 0); ctx.lineTo(PANEL + 0.5, H); ctx.stroke();

      script.blocks.forEach(function (b, i3) {
        var txt = b[0], cat = b[1];
        var y = 18 + i3 * 26;
        var on = (st.hl === i3);
        var w = Math.min(PANEL - 16, 20 + txt.length * 10.2);
        ctx.save();
        if (on) { ctx.shadowColor = 'rgba(255,196,0,.9)'; ctx.shadowBlur = 12; }
        roundRect(8, y, w, 20, 6);
        ctx.fillStyle = CLR[cat] || '#4C97FF';
        ctx.fill();
        if (on) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.2; ctx.stroke(); }
        ctx.restore();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 10px -apple-system,PingFang SC,sans-serif';
        ctx.fillText(txt, 15, y + 14);
      });

      /* 场景网格 */
      ctx.strokeStyle = 'rgba(140,180,210,.15)'; ctx.lineWidth = 1;
      for (var gx = PANEL + 10; gx < W; gx += 18) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
      for (var gy = 0; gy < H; gy += 18) { ctx.beginPath(); ctx.moveTo(PANEL, gy); ctx.lineTo(W, gy); ctx.stroke(); }

      /* 坐标轴 */
      if (st.axis || st.boxes['x 坐标'] != null) {
        ctx.strokeStyle = 'rgba(120,160,190,.55)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(PANEL + 10, SY); ctx.lineTo(W - 6, SY); ctx.stroke();
        ctx.fillStyle = 'rgba(110,150,180,.8)';
        ctx.font = 'bold 9px sans-serif';
        ctx.fillText('0', PANEL + 12, SY + 12);
      }

      /* 轨迹 */
      if (st.trail.length > 1) {
        ctx.strokeStyle = '#ff5a5a'; ctx.lineWidth = 2.6; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(st.trail[0].x, st.trail[0].y);
        for (var t1 = 1; t1 < st.trail.length; t1++) ctx.lineTo(st.trail[t1].x, st.trail[t1].y);
        ctx.stroke();
      }
      /* 抬笔的虚影 */
      if (st.ghost.length > 1) {
        ctx.save();
        ctx.setLineDash([4, 5]);
        ctx.strokeStyle = 'rgba(140,160,180,.7)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(st.ghost[0].x, st.ghost[0].y);
        for (var t2 = 1; t2 < st.ghost.length; t2++) ctx.lineTo(st.ghost[t2].x, st.ghost[t2].y);
        ctx.stroke();
        ctx.restore();
      }

      /* 变量盒子 */
      var bn = Object.keys(st.boxes);
      bn.forEach(function (name, k) {
        var bx = W - 96, by = 12 + k * 44;
        ctx.save();
        if (st.boxFlash[name]) ctx.shadowColor = 'rgba(255,171,25,.9)', ctx.shadowBlur = 14;
        roundRect(bx, by, 86, 36, 9);
        ctx.fillStyle = '#fff7e8'; ctx.fill();
        ctx.strokeStyle = '#FF8C1A'; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
        ctx.fillStyle = '#a5600c';
        ctx.font = 'bold 9.5px -apple-system,PingFang SC,sans-serif';
        ctx.fillText(name, bx + 8, by + 13);
        ctx.fillStyle = '#d2690a';
        ctx.font = 'bold 15px -apple-system,PingFang SC,sans-serif';
        ctx.fillText(String(st.boxes[name]), bx + 8, by + 30);
      });

      /* 列表 */
      if (st.list.length) {
        var lx = W - 96, ly = 12;
        ctx.fillStyle = '#fff3ea'; ctx.strokeStyle = '#FF661A'; ctx.lineWidth = 2;
        roundRect(lx, ly, 86, 14 + st.list.length * 18, 8); ctx.fill(); ctx.stroke();
        st.list.forEach(function (v, k2) {
          var on2 = (st.pick === k2 + 1);
          ctx.fillStyle = on2 ? '#FFD9C2' : '#fff';
          roundRect(lx + 5, ly + 8 + k2 * 18, 76, 15, 5); ctx.fill();
          ctx.fillStyle = '#a8410c';
          ctx.font = 'bold 10px sans-serif';
          ctx.fillText(String(v), lx + 11, ly + 19 + k2 * 18);
        });
      }

      /* 随机数骰子 */
      if (st.dice || st.condV) {
        var dx = W - 56, dy = 96;
        ctx.fillStyle = '#fff'; ctx.strokeStyle = '#59C059'; ctx.lineWidth = 2;
        roundRect(dx, dy, 40, 40, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#2f7d2f'; ctx.font = 'bold 20px sans-serif';
        ctx.fillText(String(st.dice || st.condV), dx + 13, dy + 27);
        ctx.fillStyle = '#7aa87a'; ctx.font = 'bold 8.5px sans-serif';
        ctx.fillText('随机数', dx + 2, dy - 4);
        if (st.condV) {
          var ok = st.condV > 5;
          ctx.fillStyle = ok ? '#2f9e6b' : '#c05a5a';
          ctx.font = 'bold 10px -apple-system,PingFang SC,sans-serif';
          ctx.fillText('>' + ' 5 ? ' + (ok ? '成立' : '不成立'), dx - 44, dy + 60);
        }
      }

      /* 说话气泡 */
      if (st.say) {
        var sx2 = Math.max(PANEL + 12, Math.min(W - 100, st.sprite.x + 14));
        var sy2 = Math.max(40, st.sprite.y - 46);
        ctx.font = 'bold 10px -apple-system,PingFang SC,sans-serif';
        var sw = ctx.measureText(st.say).width + 16;
        ctx.fillStyle = '#fff'; ctx.strokeStyle = '#4C97FF'; ctx.lineWidth = 1.6;
        roundRect(sx2, sy2, sw, 20, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#245a92'; ctx.fillText(st.say, sx2 + 8, sy2 + 14);
      }

      /* 角色 */
      drawSprite(st.sprite.x, st.sprite.y, st.sprite.ang, PANEL);

      /* 循环次数 */
      if (st.repeat) {
        ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.strokeStyle = '#CF8B17'; ctx.lineWidth = 1.6;
        roundRect(W - 78, 70, 66, 20, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#9a6410'; ctx.font = 'bold 10.5px sans-serif';
        ctx.fillText('第 ' + st.repeat + ' 次', W - 70, 84);
      }
      if (st.countN) {
        ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.strokeStyle = '#FF8C1A'; ctx.lineWidth = 1.6;
        roundRect(W - 78, 70, 66, 20, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#a5600c'; ctx.font = 'bold 10.5px sans-serif';
        ctx.fillText('第 ' + st.countN + ' 圈', W - 70, 84);
      }

      /* 底部说明 */
      if (st.label) {
        ctx.font = 'bold 10.5px -apple-system,PingFang SC,sans-serif';
        var tw = Math.min(W - PANEL - 12, ctx.measureText(st.label).width + 14);
        ctx.fillStyle = 'rgba(24,52,40,.75)';
        roundRect(PANEL + 6, H - 24, tw, 17, 6); ctx.fill();
        ctx.fillStyle = '#eafaf1'; ctx.fillText(st.label, PANEL + 12, H - 12);
      }
    }

    function drawSprite(x, y, ang, minX) {
      if (x < minX + 6) x = minX + 6;
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = 'rgba(0,0,0,.10)';
      ctx.beginPath(); ctx.ellipse(0, 8, 9, 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.rotate(-ang * Math.PI / 180);
      ctx.fillStyle = '#7d5bd6';
      ctx.beginPath(); ctx.ellipse(0, 0, 8, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#a98bf0';
      ctx.beginPath(); ctx.ellipse(-1.5, -1.5, 5, 3.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3a2a66';
      ctx.beginPath(); ctx.arc(6, -2, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(7.2, -3, 1.3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      if (ctx.roundRect) { ctx.roundRect(x, y, w, h, r); return; }
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    cv.style.cursor = 'pointer';
    cv.title = '点一下，重新播一遍';
    cv.addEventListener('click', function () { reset(); st.i = 0; st.cur = null; st.done = 0; });
    st.cur = null; st.done = 0; st.maxI = 0; st._m = null;
    el.__st = st;
    requestAnimationFrame(function (t) { st.t0 = t; step(t); });
  }

  { /* 挂载到 DEMO，共用 mountAll */ }

  return { start: startConcept, SEQ: S, mount: function (root) {
    if (!root || !root.querySelectorAll) return;
    var list = root.querySelectorAll('.conceptbox');
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.getAttribute('data-mounted') === '1') continue;
      el.setAttribute('data-mounted', '1');
      startConcept(el, el.getAttribute('data-concept'));
    }
  } };
})();
