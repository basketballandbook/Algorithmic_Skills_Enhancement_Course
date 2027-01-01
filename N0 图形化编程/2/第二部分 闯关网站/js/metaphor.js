/* ============================================================
   META · 概念比喻动画（不讲程序，只讲「这个东西是什么」）
   ------------------------------------------------------------
   变量 = 盒子，把数字放进去
   列表 = 一排格子，数字一个个掉进去
   循环 = 绕圈跑，每圈做一次
   如果 = 岔路口，看条件走哪边
   随机数 = 摇骰子
   计数器 = 爬台阶，一步加一
   角度 = 转盘，转一圈 360°
   画笔 = 笔尖碰到纸才留痕
   绿旗 = 按钮，按下去灯亮
   帽子块 = 有帽子才启动
   顺序 = 积木从上往下依次亮
   边长 = 正方形的边变长，周长跟着变
   用法：<div class="stagebox" data-meta="box"></div>
   ============================================================ */
window.META = (function () {
  'use strict';

  var W = 320, H = 200;

  /* ---------------- 小工具 ---------------- */
  function rr(c, x, y, w, h, r) {
    c.beginPath();
    if (c.roundRect) { c.roundRect(x, y, w, h, r); return; }
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function tx(c, s, x, y, font, color, align) {
    c.font = font; c.fillStyle = color;
    c.textAlign = align || 'center'; c.textBaseline = 'middle';
    c.fillText(s, x, y);
  }
  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function seg(p, a, b) { return clamp01((p - a) / (b - a)); }

  /* ---------------- 场景 ---------------- */
  var SCENES = {};

  /* 顺序执行：积木从上往下依次亮 */
  SCENES.order = function (c, p) {
    var blocks = [['当 🏳 被点击', '#FFBF00'], ['移动 10 步', '#4C97FF'], ['右转 90 度', '#4C97FF']];
    var k = Math.min(2, Math.floor(p * 3));
    blocks.forEach(function (b, i) {
      var y = 44 + i * 40, on = (i === k);
      c.save();
      if (on) { c.shadowColor = 'rgba(255,190,0,.9)'; c.shadowBlur = 14; }
      c.fillStyle = b[1];
      rr(c, 46, y, 176, 30, 8); c.fill();
      c.restore();
      if (on) { c.strokeStyle = '#fff'; c.lineWidth = 2.4; rr(c, 46, y, 176, 30, 8); c.stroke(); }
      tx(c, b[0], 58, y + 15, 'bold 13px sans-serif', '#fff', 'left');
      if (i <= k) {
        c.fillStyle = '#7cffb2';
        c.beginPath(); c.arc(268, y + 15, 9, 0, Math.PI * 2); c.fill();
        tx(c, String(i + 1), 268, y + 15, 'bold 11px sans-serif', '#0b3b26');
      }
    });
    tx(c, '积木从上往下，一块一块执行', 160, 180, 'bold 12px sans-serif', '#5b7791');
  };

  /* 帽子块：有帽子才启动 */
  SCENES.hat = function (c, p) {
    var tick = seg(p, 0.05, 0.2);
    /* 左：有帽子 */
    c.fillStyle = '#FFBF00'; rr(c, 30, 34, 118, 26, 7); c.fill();
    tx(c, '当 🏳 被点击', 40, 47, 'bold 11px sans-serif', '#fff', 'left');
    c.fillStyle = '#4C97FF'; rr(c, 34, 62, 110, 24, 7); c.fill();
    tx(c, '移动 10 步', 44, 74, 'bold 11px sans-serif', '#fff', 'left');

    /* 右：没帽子 */
    c.fillStyle = '#4C97FF'; rr(c, 186, 34, 110, 24, 7); c.fill();
    tx(c, '移动 10 步', 196, 46, 'bold 11px sans-serif', '#fff', 'left');

    /* 绿旗闪烁 */
    c.save();
    c.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(p * Math.PI * 4));
    c.fillStyle = '#2f9e6b';
    c.beginPath(); c.moveTo(160, 96); c.lineTo(160, 118); c.lineTo(178, 107); c.closePath(); c.fill();
    c.restore();

    var mv = ease(seg(p, 0.25, 0.85)) * 60;
    /* 左角色动 */
    drawBug(c, 62 + mv, 140, '#7d5bd6');
    /* 右角色不动 */
    drawBug(c, 210, 140, '#9aa7b3');
    tx(c, '戴帽子 → 动了', 78, 168, 'bold 11px sans-serif', '#2f9e6b');
    tx(c, '没帽子 → 不动', 212, 168, 'bold 11px sans-serif', '#9aa7b3');
  };

  /* 循环：绕圈跑，每圈做一次 */
  SCENES.loop = function (c, p) {
    var cx = 160, cy = 96, r = 48;
    c.save();
    c.strokeStyle = '#FFAB19'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.arc(cx, cy, r, -Math.PI * 0.75, Math.PI * 1.35); c.stroke();
    /* 箭头 */
    var a = Math.PI * 1.35;
    c.beginPath();
    c.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    c.lineTo(cx + Math.cos(a + 0.35) * (r + 10), cy + Math.sin(a + 0.35) * (r + 10));
    c.lineTo(cx + Math.cos(a - 0.05) * (r + 14), cy + Math.sin(a - 0.05) * (r + 14));
    c.closePath(); c.fillStyle = '#FFAB19'; c.fill();
    c.restore();

    /* 跑动的小点 */
    var laps = p * 2, ang = -Math.PI * 0.75 + laps * Math.PI * 2;
    c.fillStyle = '#fff';
    c.strokeStyle = '#CF8B17'; c.lineWidth = 2.4;
    c.beginPath(); c.arc(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, 7, 0, Math.PI * 2); c.fill(); c.stroke();

    tx(c, '重复执行', cx, cy - 6, 'bold 14px sans-serif', '#8a5a10');
    tx(c, '第 ' + (Math.floor(laps) + 1) + ' 次', cx, cy + 14, 'bold 12px sans-serif', '#b07a1a');
    tx(c, '一圈 = 做一次', 160, 178, 'bold 12px sans-serif', '#5b7791');
  };

  /* 变量 = 盒子，数字放进去 */
  SCENES.box = function (c, p) {
    c.fillStyle = '#e9f2ea'; rr(c, 0, 156, 320, 44, 14); c.fill();

    var bx = 104, by = 92, bw = 112, bh = 58;
    /* 盒子 */
    c.fillStyle = '#fff6e8'; c.strokeStyle = '#FF8C1A'; c.lineWidth = 2.6;
    rr(c, bx, by, bw, bh, 10); c.fill(); c.stroke();
    /* 标签 */
    c.fillStyle = '#FF8C1A'; rr(c, bx + 22, by - 13, 68, 20, 6); c.fill();
    tx(c, '边长', bx + bw / 2, by - 3, 'bold 11px sans-serif', '#fff');

    /* 盒子里的值 */
    var showVal = '', flash = 0;
    if (p < 0.45) showVal = '';
    else if (p < 0.9) showVal = '100';
    else showVal = '50';
    if (p > 0.42 && p < 0.5) flash = 1 - (p - 0.42) / 0.08;
    if (p > 0.87) flash = 1 - (p - 0.87) / 0.13;

    if (flash > 0) {
      c.save();
      c.globalAlpha = flash * 0.75;
      c.shadowColor = '#ffb64d'; c.shadowBlur = 22;
      c.strokeStyle = '#ffd166'; c.lineWidth = 4;
      rr(c, bx - 4, by - 4, bw + 8, bh + 8, 12); c.stroke();
      c.restore();
    }
    if (showVal) tx(c, showVal, bx + bw / 2, by + bh / 2 + 4, 'bold 27px sans-serif', '#e07b12');
    else tx(c, '?', bx + bw / 2, by + bh / 2 + 4, 'bold 24px sans-serif', '#d9b48c');

    /* 飞进来的数字 */
    function chip(val, q) {
      if (q <= 0 || q >= 1) return;
      var e = ease(q);
      var x = 24 + (bx + bw / 2 - 24) * e;
      var y = 24 + (by + bh / 2 - 24) * e - Math.sin(Math.PI * q) * 44;
      c.save();
      c.globalAlpha = 1 - Math.pow(q, 3);
      c.fillStyle = '#FFD9A0'; c.strokeStyle = '#E08A20'; c.lineWidth = 2;
      rr(c, x - 26, y - 15, 52, 30, 8); c.fill(); c.stroke();
      tx(c, val, x, y + 1, 'bold 16px sans-serif', '#8a4a05');
      c.restore();
    }
    chip('100', seg(p, 0.02, 0.42));
    chip('50', seg(p, 0.5, 0.88));

    tx(c, p < 0.45 ? '把 100 放进「边长」盒子' :
      (p < 0.9 ? '盒子里装着 100' : '换成 50，盒子里的数就变了'),
      160, 178, 'bold 12.5px sans-serif', '#5b7791');
  };

  /* 两个变量 = 两个盒子 */
  SCENES.var2 = function (c, p) {
    c.fillStyle = '#e9f2ea'; rr(c, 0, 156, 320, 44, 14); c.fill();
    [['长', '170', 34], ['宽', '80', 178]].forEach(function (b, i) {
      var bx = b[2], by = 96, bw = 108, bh = 54;
      c.fillStyle = '#fff6e8'; c.strokeStyle = '#FF8C1A'; c.lineWidth = 2.4;
      rr(c, bx, by, bw, bh, 10); c.fill(); c.stroke();
      c.fillStyle = '#FF8C1A'; rr(c, bx + 32, by - 12, 44, 19, 6); c.fill();
      tx(c, b[0], bx + bw / 2, by - 2, 'bold 11px sans-serif', '#fff');
      var q = seg(p, 0.1 + i * 0.2, 0.5 + i * 0.2);
      var show = q >= 0.95 ? b[1] : '';
      if (show) tx(c, show, bx + bw / 2, by + bh / 2 + 2, 'bold 22px sans-serif', '#e07b12');
      else tx(c, '?', bx + bw / 2, by + bh / 2 + 2, 'bold 20px sans-serif', '#d9b48c');
      if (q > 0 && q < 1) {
        var e = ease(q);
        var x = bx + bw / 2, y = 20 + (by + bh / 2 - 20) * e - Math.sin(Math.PI * q) * 30;
        c.save(); c.globalAlpha = 1 - Math.pow(q, 2.5);
        c.fillStyle = '#FFD9A0'; c.strokeStyle = '#E08A20'; c.lineWidth = 2;
        rr(c, x - 26, y - 14, 52, 28, 8); c.fill(); c.stroke();
        tx(c, b[1], x, y, 'bold 15px sans-serif', '#8a4a05');
        c.restore();
      }
    });
    tx(c, '一个盒子管一种数：长、宽各一个', 160, 176, 'bold 12px sans-serif', '#5b7791');
  };

  /* 列表 = 一排格子 */
  SCENES.list = function (c, p) {
    var x = 74, y0 = 42, w = 92, h = 30;
    c.fillStyle = '#fff2ea'; c.strokeStyle = '#FF661A'; c.lineWidth = 2.6;
    rr(c, x, y0, w, h * 3 + 8, 10); c.fill(); c.stroke();
    tx(c, '数据', x + w / 2, y0 - 10, 'bold 11px sans-serif', '#c2470a');

    var vals = ['6', '3', '9'];
    vals.forEach(function (v, i) {
      var q = seg(p, 0.08 + i * 0.22, 0.42 + i * 0.22);
      var sy = y0 + 6 + i * h;
      c.strokeStyle = 'rgba(255,102,26,.35)'; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(x + 4, sy + h - 4); c.lineTo(x + w - 4, sy + h - 4); c.stroke();
      if (q >= 1) {
        var on = p > 0.86 && i === 0;
        c.fillStyle = on ? '#FFD9C2' : '#fff';
        rr(c, x + 6, sy, w - 12, h - 8, 6); c.fill();
        tx(c, v, x + w / 2, sy + (h - 8) / 2, 'bold 15px sans-serif', '#a8410c');
        if (on) { tx(c, '< 第 1 项', x + w + 40, sy + (h - 8) / 2, 'bold 11px sans-serif', '#c2470a'); }
      } else if (q > 0) {
        var e = ease(q), fy = -20 + (sy + 6) * e;
        c.save(); c.globalAlpha = 0.9;
        c.fillStyle = '#FFD9A0'; c.strokeStyle = '#E08A20'; c.lineWidth = 2;
        rr(c, x + 16, fy, w - 32, 22, 6); c.fill(); c.stroke();
        tx(c, v, x + w / 2, fy + 12, 'bold 13px sans-serif', '#8a4a05');
        c.restore();
      }
    });
    tx(c, '数字一个个加进列表，第 1 项就是第一个', 160, 178, 'bold 11.5px sans-serif', '#5b7791');
  };

  /* 如果 = 岔路口 */
  SCENES.if = function (c, p, lap) {
    var pass = (lap % 2 === 0);
    var mx = 118, my = 96;
    /* 岔路 */
    c.strokeStyle = 'rgba(150,175,195,.75)'; c.lineWidth = 3;
    c.beginPath();
    c.moveTo(20, my); c.lineTo(mx - 26, my);
    c.moveTo(mx + 26, my); c.lineTo(200, 56); c.lineTo(300, 56);
    c.moveTo(mx + 26, my); c.lineTo(200, 136); c.lineTo(300, 136);
    c.stroke();

    /* 判断牌 */
    c.save();
    c.translate(mx, my); c.rotate(Math.PI / 4);
    c.fillStyle = '#FFAB19'; c.strokeStyle = '#CF8B17'; c.lineWidth = 2;
    rr(c, -20, -20, 40, 40, 6); c.fill(); c.stroke();
    c.restore();
    tx(c, '> 5 ?', mx, my + 1, 'bold 9.5px sans-serif', '#fff');

    /* 小球 */
    var ballP = seg(p, 0.05, 0.35);
    var branchP = seg(p, 0.4, 0.85);
    var bx, by;
    if (ballP < 1) { bx = 22 + (mx - 30 - 22) * ease(ballP); by = my; }
    else {
      bx = mx + 10 + (pass ? 180 : 176) * ease(branchP);
      by = my + (pass ? -40 : 40) * ease(branchP);
    }
    c.fillStyle = pass ? '#2f9e6b' : '#c05a5a';
    c.beginPath(); c.arc(bx, by, 9, 0, Math.PI * 2); c.fill();

    tx(c, pass ? '成立 → 说「我很大」' : '不成立 → 跳过', 250, pass ? 30 : 162,
      'bold 11.5px sans-serif', pass ? '#2f9e6b' : '#c05a5a');
    tx(c, '条件成立走这边，不成立走那边', 160, 184, 'bold 11.5px sans-serif', '#5b7791');
  };

  /* 随机数 = 摇骰子 */
  SCENES.rand = function (c, p, lap) {
    var faces = [5, 2, 6, 1, 3, 4];
    var settled = p > 0.55;
    var v = settled ? faces[lap % faces.length] : faces[Math.floor(p * 30) % faces.length];
    var shake = settled ? 0 : Math.sin(p * 60) * 6;
    var rot = settled ? 0 : Math.sin(p * 40) * 0.25;

    c.save();
    c.translate(160 + shake, 96);
    c.rotate(rot);
    c.fillStyle = '#fff'; c.strokeStyle = '#59C059'; c.lineWidth = 3;
    rr(c, -34, -34, 68, 68, 14); c.fill(); c.stroke();
    /* 点数 */
    var layout = {
      1: [[0, 0]],
      2: [[-16, -16], [16, 16]],
      3: [[-16, -16], [0, 0], [16, 16]],
      4: [[-16, -16], [16, -16], [-16, 16], [16, 16]],
      5: [[-16, -16], [16, -16], [0, 0], [-16, 16], [16, 16]],
      6: [[-16, -16], [16, -16], [-16, 0], [16, 0], [-16, 16], [16, 16]]
    };
    c.fillStyle = '#2f7d2f';
    (layout[v] || [[0, 0]]).forEach(function (d) {
      c.beginPath(); c.arc(d[0], d[1], 5.5, 0, Math.PI * 2); c.fill();
    });
    c.restore();

    tx(c, settled ? '结果：' + v : '摇一摇…', 160, 158, 'bold 15px sans-serif', settled ? '#2f7d2f' : '#7aa87a');
    tx(c, '每次运行，数字都可能不一样', 160, 182, 'bold 11.5px sans-serif', '#5b7791');
  };

  /* 计数器 = 爬台阶 */
  SCENES.counter = function (c, p) {
    var n = Math.min(5, Math.floor(p * 6));
    for (var i = 0; i < 5; i++) {
      var x = 26 + i * 40, y = 150 - i * 20;
      c.fillStyle = i < n ? '#c8e9c8' : '#e7eef3';
      c.strokeStyle = i < n ? '#59C059' : '#c9d6e4'; c.lineWidth = 2;
      rr(c, x, y, 40, 20, 4); c.fill(); c.stroke();
    }
    var bx = 26 + n * 40 - 4, by = 150 - n * 20 - 12;
    drawBug(c, Math.min(bx, 226), Math.max(by, 40), '#7d5bd6');

    /* 计数器盒子 */
    c.fillStyle = '#fff6e8'; c.strokeStyle = '#FF8C1A'; c.lineWidth = 2.4;
    rr(c, 228, 34, 76, 46, 10); c.fill(); c.stroke();
    tx(c, '步数', 266, 48, 'bold 10.5px sans-serif', '#a5600c');
    tx(c, String(n), 266, 66, 'bold 20px sans-serif', '#e07b12');

    tx(c, '上一级台阶，盒子里就加 1', 160, 182, 'bold 11.5px sans-serif', '#5b7791');
  };

  /* 角度 = 转盘转一圈 360° */
  SCENES.angle = function (c, p) {
    var cx = 160, cy = 92, r = 58;
    c.strokeStyle = '#dbe6ee'; c.lineWidth = 10;
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();

    var deg = p * 360;
    c.strokeStyle = '#4C97FF'; c.lineWidth = 10; c.lineCap = 'round';
    c.beginPath(); c.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + deg * Math.PI / 180); c.stroke();

    /* 半径指针 */
    var a = -Math.PI / 2 + deg * Math.PI / 180;
    c.strokeStyle = '#3373CC'; c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6)); c.stroke();
    c.fillStyle = '#3373CC';
    c.beginPath(); c.arc(cx, cy, 5, 0, Math.PI * 2); c.fill();

    /* 直角标记 */
    [0, 90, 180, 270].forEach(function (d) {
      var aa = -Math.PI / 2 + d * Math.PI / 180;
      c.fillStyle = 'rgba(76,151,255,.35)';
      c.beginPath(); c.arc(cx + Math.cos(aa) * (r + 12), cy + Math.sin(aa) * (r + 12), 3, 0, Math.PI * 2); c.fill();
    });

    tx(c, Math.round(deg) + '°', cx, cy - 2, 'bold 20px sans-serif', '#2f66aa');
    tx(c, '转一圈是 360°，四个 90° 正好一圈', 160, 180, 'bold 11.5px sans-serif', '#5b7791');
  };

  /* 画笔：笔尖碰到纸才留痕 */
  SCENES.pen = function (c, p) {
    var y = 110;
    c.fillStyle = '#fffdf8'; c.strokeStyle = '#e3dccb'; c.lineWidth = 2;
    rr(c, 16, 70, 288, 80, 8); c.fill(); c.stroke();

    var down = p < 0.5;
    var x = 26 + ease(p) * 262;
    /* 已经画出的线 */
    var endX = down ? x : 26 + ease(0.5) * 262;
    c.strokeStyle = '#ff5a5a'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(26, y + 16); c.lineTo(endX, y + 16); c.stroke();
    /* 抬笔之后只画虚线 */
    if (!down) {
      c.save(); c.setLineDash([6, 7]);
      c.strokeStyle = 'rgba(150,165,180,.9)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(endX, y + 16); c.lineTo(x, y + 16); c.stroke();
      c.restore();
    }
    /* 笔 */
    var penY = down ? y + 8 : y - 16;
    c.fillStyle = '#0FBD8C';
    c.beginPath();
    c.moveTo(x, penY + 18); c.lineTo(x - 6, penY - 8); c.lineTo(x + 6, penY - 8);
    c.closePath(); c.fill();
    c.fillStyle = '#0B8E69'; rr(c, x - 7, penY - 30, 14, 24, 3); c.fill();

    tx(c, down ? '落笔：画出实线' : '抬笔：只走路，不留线', 160, 172,
      'bold 13px sans-serif', down ? '#c0453f' : '#7a8b9b');
    tx(c, down ? '笔尖碰到纸' : '笔尖离开纸', 160, 192, 'bold 11px sans-serif', '#8fa0af');
  };

  /* 边长变了，周长跟着变 */
  SCENES.perimeter = function (c, p) {
    var side = 60 + Math.sin(p * Math.PI * 2) * 32;
    var x = 92, y = 120 - side;
    c.fillStyle = 'rgba(255,244,225,.95)'; c.strokeStyle = '#FF8C1A'; c.lineWidth = 3;
    rr(c, x, y, side, side, 6); c.fill(); c.stroke();

    /* 边长标注 */
    c.strokeStyle = '#c2470a'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(x, y - 10); c.lineTo(x + side, y - 10); c.stroke();
    tx(c, Math.round(side), x + side / 2, y - 20, 'bold 12px sans-serif', '#c2470a');
    tx(c, '边长', x + side / 2, y - 34, 'bold 10px sans-serif', '#c2470a');

    /* 周长 */
    c.fillStyle = '#fff6e8'; c.strokeStyle = '#FF8C1A'; c.lineWidth = 2;
    rr(c, 232, 40, 74, 52, 10); c.fill(); c.stroke();
    tx(c, '周长', 269, 54, 'bold 10.5px sans-serif', '#a5600c');
    tx(c, String(Math.round(side * 4)), 269, 74, 'bold 19px sans-serif', '#e07b12');

    tx(c, '边长一变，周长跟着变 4 倍', 160, 182, 'bold 11.5px sans-serif', '#5b7791');
  };

  /* 绿旗 = 按钮 */
  SCENES.event = function (c, p) {
    /* 按钮 */
    c.save();
    var press = p > 0.1 && p < 0.3 ? 1 : 0;
    c.translate(0, press * 3);
    c.fillStyle = '#e7eef3'; c.strokeStyle = '#c2d1de'; c.lineWidth = 2;
    rr(c, 108, 26, 104, 52, 12); c.fill(); c.stroke();
    /* 绿旗 */
    c.fillStyle = '#2f9e6b';
    c.beginPath(); c.moveTo(136, 34); c.lineTo(136, 70); c.lineTo(160, 60); c.lineTo(160, 44); c.closePath(); c.fill();
    tx(c, '绿旗', 178, 52, 'bold 13px sans-serif', '#3f7a5c');
    c.restore();

    /* 按下时的光圈 */
    if (p > 0.08 && p < 0.42) {
      var q = seg(p, 0.08, 0.42);
      c.save(); c.globalAlpha = (1 - q) * 0.7;
      c.strokeStyle = '#3ddc84'; c.lineWidth = 3;
      c.beginPath(); c.arc(160, 52, 30 + q * 46, 0, Math.PI * 2); c.stroke();
      c.restore();
    }

    /* 灯泡 */
    var on = p > 0.32;
    c.fillStyle = on ? '#ffd166' : '#e3e9ee';
    c.strokeStyle = on ? '#e0a800' : '#c9d6e4'; c.lineWidth = 2;
    c.beginPath(); c.arc(86, 130, 20, 0, Math.PI * 2); c.fill(); c.stroke();
    if (on) {
      c.save(); c.globalAlpha = 0.35;
      c.fillStyle = '#ffe9a8';
      c.beginPath(); c.arc(86, 130, 34, 0, Math.PI * 2); c.fill();
      c.restore();
    }
    tx(c, on ? '灯亮：程序开始' : '还没按', 86, 164, 'bold 11.5px sans-serif', on ? '#b8860b' : '#8b9aa8');

    drawBug(c, 214 + (on ? ease(seg(p, 0.35, 0.9)) * 56 : 0), 132, '#7d5bd6');
    tx(c, '按下 → 角色动', 242, 164, 'bold 11.5px sans-serif', on ? '#2f9e6b' : '#9aa7b3');
  };


  /* 设为 vs 增加 */
  SCENES.setv = function (c, p) {
    /* 左：设为 */
    var q1 = seg(p, 0.15, 0.45);
    var v1 = q1 < 0.55 ? '100' : '50';
    c.fillStyle = '#fff6e8'; c.strokeStyle = '#FF8C1A'; c.lineWidth = 2.4;
    rr(c, 22, 68, 116, 60, 10); c.fill(); c.stroke();
    c.fillStyle = '#FF8C1A'; rr(c, 54, 56, 52, 18, 6); c.fill();
    tx(c, '边长', 80, 65, 'bold 10.5px sans-serif', '#fff');
    tx(c, v1, 80, 98, 'bold 24px sans-serif', '#e07b12');
    if (q1 > 0.5) {
      c.save(); c.globalAlpha = 0.6 * Math.sin(Math.PI * (q1 - 0.5) * 2);
      c.strokeStyle = '#ffd166'; c.lineWidth = 3;
      rr(c, 19, 65, 122, 66, 12); c.stroke(); c.restore();
    }
    tx(c, '设为 → 整个换掉', 80, 146, 'bold 11.5px sans-serif', '#c2470a');
    tx(c, '100 → 50', 80, 166, 'bold 10.5px sans-serif', '#a5600c');

    /* 右：增加 */
    var n = Math.min(3, Math.floor(seg(p, 0.1, 0.9) * 4));
    c.fillStyle = '#eaf7ee'; c.strokeStyle = '#59C059'; c.lineWidth = 2.4;
    rr(c, 178, 68, 116, 60, 10); c.fill(); c.stroke();
    c.fillStyle = '#59C059'; rr(c, 210, 56, 52, 18, 6); c.fill();
    tx(c, '步数', 236, 65, 'bold 10.5px sans-serif', '#fff');
    tx(c, String(n), 236, 98, 'bold 24px sans-serif', '#2f7d2f');
    tx(c, '增加 → 在原来的数上加', 236, 146, 'bold 11.5px sans-serif', '#2f7d2f');
    tx(c, '0 → 1 → 2 → 3', 236, 166, 'bold 10.5px sans-serif', '#3f8f5c');

    tx(c, '两个都是变量，用法不一样', 160, 188, 'bold 11px sans-serif', '#6d8a78');
  };

  /* 重复 = 把积木复制很多遍 */
  SCENES.copy = function (c, p) {
    var n = 1 + Math.floor(seg(p, 0.12, 0.8) * 3);   /* 1 → 4 块 */
    for (var i = 0; i < 4; i++) {
      var y = 26 + i * 30, on = i < n;
      c.save();
      if (!on) c.globalAlpha = 0.18;
      c.fillStyle = '#4C97FF';
      rr(c, 130, y, 120, 24, 7); c.fill();
      tx(c, '移动 10 步', 142, y + 12, 'bold 11px sans-serif', '#fff', 'left');
      c.restore();
    }
    /* 括号：重复 4 次 */
    c.strokeStyle = '#FFAB19'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(112, 26); c.lineTo(104, 26); c.lineTo(104, 116); c.lineTo(112, 116); c.stroke();
    tx(c, '重复 4 次', 64, 70, 'bold 11.5px sans-serif', '#b07a1a');
    tx(c, '一遍', 64, 90, 'bold 10.5px sans-serif', '#b07a1a');
    tx(c, '积木没变，只是一遍遍做', 160, 176, 'bold 11.5px sans-serif', '#5b7791');
    tx(c, '4 遍 = 4 块积木', 160, 192, 'bold 10.5px sans-serif', '#8aa27f');
  };

  /* 直到条件成立就停 */
  SCENES.until = function (c, p) {
    var edge = 262;
    var x = 34 + ease(seg(p, 0.05, 0.62)) * (edge - 34);
    /* 地面 */
    c.strokeStyle = 'rgba(150,175,195,.6)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(20, 132); c.lineTo(300, 132); c.stroke();
    /* 边缘墙 */
    c.strokeStyle = '#c05a5a'; c.lineWidth = 4; c.setLineDash([6, 6]);
    c.beginPath(); c.moveTo(edge + 14, 60); c.lineTo(edge + 14, 132); c.stroke();
    c.setLineDash([]);

    drawBug(c, x, 120, '#7d5bd6');

    /* 循环箭头 */
    var running = p < 0.66;
    c.save();
    c.globalAlpha = running ? 1 : 0.35;
    c.strokeStyle = '#FFAB19'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.arc(80, 46, 18, -0.6, 4.2); c.stroke();
    c.fillStyle = '#FFAB19';
    c.beginPath(); c.moveTo(96, 30); c.lineTo(106, 40); c.lineTo(92, 44); c.closePath(); c.fill();
    c.restore();
    tx(c, '重复执行直到 碰到边缘', 170, 44, 'bold 11.5px sans-serif', running ? '#b07a1a' : '#9aa7b3');

    /* 停止标志 */
    if (!running) {
      var q = seg(p, 0.66, 0.8);
      c.save();
      c.globalAlpha = q;
      c.translate(edge + 14, 96);
      c.fillStyle = '#e05a5a';
      c.beginPath();
      for (var k = 0; k < 8; k++) {
        var a = Math.PI / 8 + k * Math.PI / 4;
        var x2 = Math.cos(a) * 16, y2 = Math.sin(a) * 16;
        k ? c.lineTo(x2, y2) : c.moveTo(x2, y2);
      }
      c.closePath(); c.fill();
      c.fillStyle = '#fff'; rr(c, -8, -2.5, 16, 5, 2); c.fill();
      c.restore();
      tx(c, '碰到边缘 → 循环停止', 170, 96, 'bold 12px sans-serif', '#c0453f');
    } else {
      tx(c, '还没到边缘，一直走', 170, 96, 'bold 11.5px sans-serif', '#7a8b9b');
    }
    tx(c, '条件成立，循环就结束', 160, 178, 'bold 11.5px sans-serif', '#5b7791');
  };

  /* ---------------- 小虫子 ---------------- */
  function drawBug(c, x, y, color) {
    c.save();
    c.translate(x, y);
    c.fillStyle = 'rgba(0,0,0,.10)';
    c.beginPath(); c.ellipse(0, 10, 10, 3.4, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = color;
    c.beginPath(); c.ellipse(0, 0, 9, 6.6, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)';
    c.beginPath(); c.ellipse(-2, -2, 5.4, 3.8, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#3a2a66';
    c.beginPath(); c.arc(7, -2, 4.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff';
    c.beginPath(); c.arc(8.4, -3.2, 1.4, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  /* ---------------- 播放器 ---------------- */
  var DUR = { order: 4200, hat: 5000, loop: 4200, box: 6000, var2: 5600, list: 5600,
              'if': 5200, rand: 5000, counter: 5200, angle: 5200, pen: 5000,
              perimeter: 5200, event: 5000, setv: 5200, copy: 4600, until: 5400 };

  function start(el, key) {
    var scene = SCENES[key];
    if (!scene || !el) return;

    var cv = document.createElement('canvas');
    var DPR = Math.min(2, (window.devicePixelRatio || 1));
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cv.className = 'stagecanvas';
    el.innerHTML = '';
    el.appendChild(cv);
    var c = cv.getContext('2d');
    c.scale(DPR, DPR);

    var dur = DUR[key] || 5000;
    var t0 = performance.now();
    var st = { maxP: 0 };

    function frame(now) {
      var t = (now - t0) / 1000;
      var p = (t % (dur / 1000)) / (dur / 1000);
      var lap = Math.floor(t / (dur / 1000));
      st.p = p; st.lap = lap;
      if (p > st.maxP) st.maxP = p;

      /* 背景 */
      var g = c.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#fbfeff'); g.addColorStop(1, '#eef7f0');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.strokeStyle = 'rgba(140,180,210,.13)'; c.lineWidth = 1;
      for (var gx = 0; gx < W; gx += 20) { c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, H); c.stroke(); }
      for (var gy = 0; gy < H; gy += 20) { c.beginPath(); c.moveTo(0, gy); c.lineTo(W, gy); c.stroke(); }

      try { scene(c, p, lap, W, H); } catch (e) { }
      requestAnimationFrame(frame);
    }

    cv.style.cursor = 'pointer';
    cv.title = '点一下，重新播一遍';
    cv.addEventListener('click', function () { t0 = performance.now(); });
    el.__st = st;
    requestAnimationFrame(function (n) { t0 = n; frame(n); });
  }

  function mount(root) {
    if (!root || !root.querySelectorAll) return;
    var list = root.querySelectorAll('.metabox');
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.getAttribute('data-mounted') === '1') continue;
      el.setAttribute('data-mounted', '1');
      start(el, el.getAttribute('data-meta'));
    }
  }

  return { start: start, mount: mount, SCENES: SCENES, DUR: DUR };
})();
