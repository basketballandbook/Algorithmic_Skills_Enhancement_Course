/* ============================================================
   PLAY · 「整体演示」动画：把每个作品玩一遍的样子做成动画
   ------------------------------------------------------------
   17 个作品各一段，纯 Canvas 绘制，循环播放。
   用法：<div class="stagebox playbox" data-play="maze"></div>
   ============================================================ */
window.PLAY = (function () {
  'use strict';

  var W = 320, H = 200;

  function rr(c, x, y, w, h, r) {
    c.beginPath();
    if (c.roundRect) { c.roundRect(x, y, w, h, r); return; }
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function tx(c, s, x, y, f, col, a) {
    c.font = f || 'bold 12px sans-serif'; c.fillStyle = col || '#2f4a5a';
    c.textAlign = a || 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y);
  }
  function circle(c, x, y, r, col, stroke) {
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    c.fillStyle = col; c.fill();
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
  }
  function bug(c, x, y, col) {
    c.save(); c.translate(x, y);
    c.fillStyle = 'rgba(0,0,0,.12)'; c.beginPath(); c.ellipse(0, 9, 9, 3, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = col || '#7d5bd6'; c.beginPath(); c.ellipse(0, 0, 8.5, 6.2, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#3a2a66'; c.beginPath(); c.arc(6.6, -2, 4, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(7.8, -3.2, 1.3, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  function cat(c, x, y, s) {
    s = s || 1;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#f4b860';
    c.beginPath(); c.ellipse(0, 0, 11, 9, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(-9, -6); c.lineTo(-6, -13); c.lineTo(-2, -7); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(9, -6); c.lineTo(6, -13); c.lineTo(2, -7); c.closePath(); c.fill();
    c.fillStyle = '#3a2a2a';
    c.beginPath(); c.arc(-3.4, -1, 1.4, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(3.4, -1, 1.4, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  function star(c, x, y, r, col) {
    c.save(); c.translate(x, y); c.beginPath();
    for (var i = 0; i < 10; i++) {
      var ang = -Math.PI / 2 + i * Math.PI / 5;
      var rad = i % 2 ? r * 0.45 : r;
      i ? c.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad) : c.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    c.closePath(); c.fillStyle = col || '#ffd166'; c.fill(); c.restore();
  }

  var S = {};

  /* ---------- 初级 1 迷宫游戏 ---------- */
  S.maze = function (c, p) {
    c.fillStyle = '#f3f7fb'; c.fillRect(0, 0, W, H);
    /* 墙 */
    c.fillStyle = '#ffe400';
    [[30, 20, 10, 160], [40, 30, 120, 10], [150, 30, 10, 100], [150, 120, 130, 10],
     [230, 30, 10, 100], [40, 140, 90, 10], [100, 60, 60, 10]].forEach(function (w) { c.fillRect(w[0], w[1], w[2], w[3]); });
    /* 路径 */
    var pts = [[46, 150], [46, 90], [120, 90], [120, 150], [200, 150], [200, 60], [270, 60], [270, 150]];
    c.strokeStyle = 'rgba(124,255,178,.0)'; // 占位
    var n = pts.length - 1, tt = Math.min(1, p * 1.15) * n, i = Math.floor(tt), f = tt - i;
    var a = pts[Math.min(i, n)], b = pts[Math.min(i + 1, n)];
    var x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f;
    /* 走过的轨迹 */
    c.strokeStyle = 'rgba(76,151,255,.35)'; c.lineWidth = 4; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var k = 0; k <= i; k++) c.lineTo(pts[k][0], pts[k][1]);
    c.lineTo(x, y); c.stroke();
    bug(c, x, y, '#e8873a');
    star(c, 274, 44, 9, '#007cff');
    tx(c, p > 0.95 ? '碰到蓝色终点，赢了！' : '鼠标指到哪，小螃蟹就追到哪', 160, 186, 'bold 11.5px sans-serif', '#5b7791');
  };

  /* ---------- 初级 2 猜数字 ---------- */
  S.guess = function (c, p) {
    c.fillStyle = '#f6fbf4'; c.fillRect(0, 0, W, H);
    cat(c, 74, 96, 1.5);
    /* 对话框 */
    var stage = Math.floor(p * 4) % 4;
    var msgs = ['我想了一个 1~5 的数', '太大了！', '太小了！', '猜对了！真棒'];
    var cols = ['#2f66aa', '#c0453f', '#c98a10', '#2f9e6b'];
    c.fillStyle = '#fff'; c.strokeStyle = cols[stage]; c.lineWidth = 2;
    rr(c, 120, 60, 170, 52, 12); c.fill(); c.stroke();
    tx(c, msgs[stage], 205, 86, 'bold 13px sans-serif', cols[stage]);
    /* 次数 */
    for (var i = 0; i < 3; i++) circle(c, 158 + i * 26, 140, 8, i < Math.min(3, stage + 1) ? '#ffd166' : '#e2e9ef', '#c9d6e4');
    tx(c, '次数：' + Math.min(3, stage + 1), 230, 168, 'bold 11.5px sans-serif', '#7a8b9b');
    tx(c, '三次机会，猜 1~5 里的一个数', 160, 186, 'bold 11px sans-serif', '#8aa27f');
  };

  /* ---------- 初级 3 爬杆比赛 ---------- */
  S.climb = function (c, p) {
    c.fillStyle = '#eef6ff'; c.fillRect(0, 0, W, H);
    [90, 210].forEach(function (x, i) {
      c.fillStyle = '#d8c4a8'; c.fillRect(x - 5, 26, 10, 140);
      c.fillStyle = '#c2ab8e'; c.fillRect(x - 12, 160, 24, 8);
    });
    var a = Math.min(1, p * 1.2), b = Math.min(1, p * 0.95);
    var ya = 160 - a * 124, yb = 160 - b * 124;
    circle(c, 90, ya, 12, '#e8873a', '#c46a20');
    circle(c, 210, yb, 12, '#5b8fd6', '#3a6cb0');
    tx(c, '苹果 ' + Math.round(a * 100) + '%', 90, 18, 'bold 11px sans-serif', '#c46a20');
    tx(c, '蝴蝶 ' + Math.round(b * 100) + '%', 210, 18, 'bold 11px sans-serif', '#3a6cb0');
    if (a >= 1) { star(c, 90, 20, 8); }
    tx(c, p > 0.9 ? '苹果爬得最快，到顶了！' : '苹果自己往上爬，蝴蝶答对题才上升', 160, 188, 'bold 11.5px sans-serif', '#5b7791');
  };

  /* ---------- 初级 4 疯狂金币 ---------- */
  S.coins = function (c, p) {
    c.fillStyle = '#eef4fb'; c.fillRect(0, 0, W, H);
    var score = Math.floor(p * 12);
    for (var i = 0; i < 6; i++) {
      var y = ((p * 1.4 + i * 0.17) % 1) * 180 - 10;
      var x = 40 + ((i * 53) % 240);
      circle(c, x, y, 7, '#ffd166', '#e0a800');
    }
    /* 小车 */
    var cx = 160 + Math.sin(p * Math.PI * 4) * 70;
    c.fillStyle = '#5b8fd6'; rr(c, cx - 22, 150, 44, 18, 6); c.fill();
    c.fillStyle = '#3a6cb0'; rr(c, cx - 12, 140, 24, 12, 5); c.fill();
    circle(c, cx - 14, 170, 5, '#3a4a58'); circle(c, cx + 14, 170, 5, '#3a4a58');
    /* 计分 */
    c.fillStyle = 'rgba(255,255,255,.95)'; c.strokeStyle = '#e0a800'; c.lineWidth = 2;
    rr(c, 12, 10, 84, 26, 8); c.fill(); c.stroke();
    tx(c, '得分 ' + score, 54, 24, 'bold 12px sans-serif', '#a97a00');
    tx(c, '左右移动，接住掉下来的金币', 160, 188, 'bold 11px sans-serif', '#5b7791');
  };

  /* ---------- 初级 5 变魔术 ---------- */
  S.magic = function (c, p) {
    c.fillStyle = '#fbf6ff'; c.fillRect(0, 0, W, H);
    /* 小鼓（作品里的 Drum-snare），东西从鼓后面冒出来 */
    c.fillStyle = '#c98a4a'; rr(c, 116, 96, 88, 54, 10); c.fill();
    c.fillStyle = '#a86b32'; rr(c, 116, 130, 88, 20, 9); c.fill();
    c.fillStyle = '#f4e2c4';
    c.beginPath(); c.ellipse(160, 96, 44, 12, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#8a5526'; c.lineWidth = 2.5;
    c.beginPath(); c.ellipse(160, 96, 44, 12, 0, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#8a6a3a'; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(198, 122); c.lineTo(224, 96); c.stroke();
    /* 冒出东西 */
    var items = ['🍎', '🍌', '🎁'];
    for (var i = 0; i < 3; i++) {
      var local = (p * 3 - i) % 3;
      if (local < 0) local += 3;
      if (local < 0.8) {
        var yy = 96 - local * 70;
        c.globalAlpha = 1 - local / 1.0;
        tx(c, items[i], 160, yy, '22px sans-serif', '#000');
        c.globalAlpha = 1;
      }
    }
    star(c, 246, 60, 7, '#c9a0ff');
    tx(c, '点一下魔杖，帽子就变出一样东西', 160, 184, 'bold 11.5px sans-serif', '#6b5aa0');
  };

  /* ---------- 初级 6 砖块游戏 ---------- */
  S.brick = function (c, p) {
    c.fillStyle = '#f2f7fc'; c.fillRect(0, 0, W, H);
    var hit = Math.floor(p * 8);
    for (var r = 0; r < 3; r++) {
      for (var k = 0; k < 6; k++) {
        var idx = r * 6 + k;
        if (idx >= hit) {
          c.fillStyle = ['#e8873a', '#5b8fd6', '#7bbf6a'][r];
          rr(c, 30 + k * 44, 20 + r * 18, 38, 13, 4); c.fill();
        }
      }
    }
    /* 挡板 */
    var px = 160 + Math.sin(p * Math.PI * 3) * 90;
    c.fillStyle = '#3a4a58'; rr(c, px - 30, 168, 60, 9, 5); c.fill();
    /* 球 */
    var bx = 160 + Math.sin(p * Math.PI * 6) * 100;
    var by = 60 + Math.abs(Math.sin(p * Math.PI * 5)) * 96;
    circle(c, bx, by, 6, '#ff5a5a');
    tx(c, '打掉砖块就加分：已打掉 ' + hit + ' 块（满 5 分就赢）', 160, 190, 'bold 11.5px sans-serif', '#5b7791');
  };

  /* ---------- 初级 7 小猫跳圈 ---------- */
  S.hoop = function (c, p) {
    c.fillStyle = '#eef8ff'; c.fillRect(0, 0, W, H);
    var score = Math.floor(p * 7);
    /* 圈 */
    for (var i = 0; i < 3; i++) {
      var x = 90 + i * 70 + ((p * 60) % 70);
      if (x > 300) x -= 230;
      c.strokeStyle = '#59C059'; c.lineWidth = 5;
      c.beginPath(); c.arc(x, 120, 22, 0, Math.PI * 2); c.stroke();
    }
    /* 小猫 */
    var jy = 120 - Math.abs(Math.sin(p * Math.PI * 4)) * 40;
    cat(c, 150, jy, 1.1);
    c.fillStyle = 'rgba(255,255,255,.95)'; c.strokeStyle = '#e0a800'; c.lineWidth = 2;
    rr(c, 12, 10, 78, 24, 8); c.fill(); c.stroke();
    tx(c, '分数 ' + score, 51, 23, 'bold 11.5px sans-serif', '#a97a00');
    tx(c, '按 ↑ 跳起来，碰到圈就得分', 160, 188, 'bold 11.5px sans-serif', '#5b7791');
  };

  /* ---------- 初级 8 汽车大战 ---------- */
  S.carwar = function (c, p) {
    c.fillStyle = '#eef1f6'; c.fillRect(0, 0, W, H);
    /* 路 */
    c.fillStyle = '#d7dee8'; c.fillRect(0, 40, W, 120);
    for (var i = 0; i < 8; i++) {
      var y = 40 + ((i * 22 + p * 120) % 120);
      c.fillStyle = '#fff'; c.fillRect(14, y, 14, 8);
      c.fillRect(292, y, 14, 8);
    }
    /* 敌车 */
    var ex = 160 + Math.sin(p * Math.PI * 2) * 80, ey = 60 + ((p * 90) % 70);
    c.fillStyle = '#e05a5a'; rr(c, ex - 16, ey, 32, 20, 5); c.fill();
    /* 我的车 */
    var my = 150 - Math.sin(p * Math.PI * 3) * 40;
    c.fillStyle = '#5b8fd6'; rr(c, 146, my, 30, 20, 5); c.fill();
    /* 子弹 */
    for (var k = 0; k < 3; k++) {
      var by = ((p * 2 + k * 0.3) % 1) * 140 + 20;
      circle(c, 160, by, 3, '#ffd166');
    }
    tx(c, '撞到敌车，这一局就结束', 160, 186, 'bold 11.5px sans-serif', '#5b7791');
  };

  /* ---------- 中级 1 整理房间 ---------- */
  S.room = function (c, p) {
    c.fillStyle = '#fdf7ee'; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#e0cdb4'; c.lineWidth = 3;
    c.strokeRect(20, 24, 280, 150);
    /* 物品 */
    var items = [['🍎', 70, 70], ['🧸', 150, 90], ['✏️', 220, 60]];
    items.forEach(function (it, i) {
      var q = Math.min(1, Math.max(0, (p - 0.15 - i * 0.22) / 0.3));
      c.globalAlpha = 1 - q * 0.85;
      tx(c, it[0], it[1], it[2], '26px sans-serif', '#000');
      c.globalAlpha = 1;
    });
    /* 收纳箱 */
    c.fillStyle = '#c9a06a'; rr(c, 108, 130, 104, 40, 8); c.fill();
    tx(c, '收纳箱', 160, 150, 'bold 11px sans-serif', '#5a4526');
    tx(c, '挨个点物品，把它们收进箱子', 160, 188, 'bold 11.5px sans-serif', '#8a6a3a');
  };

  /* ---------- 中级 2 寻路 ---------- */
  S.path = function (c, p) {
    c.fillStyle = '#f4f8f2'; c.fillRect(0, 0, W, H);
    /* 墙 */
    c.fillStyle = '#d9e4d4';
    [[60, 0, 12, 130], [140, 70, 12, 130], [220, 0, 12, 120], [60, 130, 90, 12], [220, 120, 80, 12]]
      .forEach(function (w) { c.fillRect(w[0], w[1], w[2], w[3]); });
    /* 走过的轨迹 */
    var pts = [[40, 30], [40, 110], [100, 110], [100, 40], [180, 40], [180, 150], [250, 150], [250, 40], [300, 40]];
    var n = pts.length - 1, tt = Math.min(1, p) * n, i = Math.floor(tt), f = tt - i;
    var a = pts[Math.min(i, n)], b = pts[Math.min(i + 1, n)];
    var x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f;
    c.strokeStyle = '#ff5a5a'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var k = 0; k <= i; k++) c.lineTo(pts[k][0], pts[k][1]);
    c.lineTo(x, y); c.stroke();
    bug(c, x, y, '#7d5bd6');
    tx(c, '它自己一边试探一边往前走', 160, 188, 'bold 11.5px sans-serif', '#5b7791');
  };

  /* ---------- 中级 3 程序作画 ---------- */
  S.draw = function (c, p) {
    c.fillStyle = '#fffdf8'; c.fillRect(0, 0, W, H);
    var cx = 160, cy = 100, ang = 0, r = 6;
    c.strokeStyle = '#4C97FF'; c.lineWidth = 2.2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx, cy);
    var steps = Math.floor(p * 160);
    for (var i = 0; i < steps; i++) {
      ang += 0.32; r += 0.55;
      var nx = cx + Math.cos(ang) * r, ny = cy + Math.sin(ang) * r;
      if (r > 92) break;
      c.lineTo(nx, ny);
    }
    c.stroke();
    tx(c, '落笔 + 转向 + 重复 = 自动画图', 160, 188, 'bold 11.5px sans-serif', '#5b7791');
  };

  /* ---------- 中级 4 贪吃蛇 ---------- */
  S.snake = function (c, p) {
    c.fillStyle = '#f2fbf5'; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#d6ecdc'; c.lineWidth = 1;
    for (var gx = 0; gx < W; gx += 20) { c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, H); c.stroke(); }
    for (var gy = 0; gy < H; gy += 20) { c.beginPath(); c.moveTo(0, gy); c.lineTo(W, gy); c.stroke(); }
    var len = 3 + Math.floor(p * 9);
    var hx = 60 + Math.min(1, p * 1.1) * 180, hy = 100 + Math.sin(p * Math.PI * 2) * 50;
    for (var i = len; i >= 0; i--) {
      var x = hx - i * 16, y = hy + Math.sin((p * 6) - i * 0.5) * 3;
      circle(c, x, y, 7, i === 0 ? '#2f9e6b' : '#7bd39b');
    }
    circle(c, 250, 70, 6, '#e05a5a');
    tx(c, '吃到豆豆：蛇身变长一节（分数 ' + (len - 3) + '）', 160, 188, 'bold 11.5px sans-serif', '#3f7a5c');
  };

  /* ---------- 中级 5 小猫寻宝 ---------- */
  S.treasure = function (c, p) {
    c.fillStyle = '#eef6ff'; c.fillRect(0, 0, W, H);
    var x = 60 + Math.min(1, p * 1.2) * 190, y = 100 + Math.sin(p * Math.PI * 4) * 40;
    /* 礼物 */
    [[210, 60], [240, 130], [120, 40]].forEach(function (g, i) {
      if (p < 0.45 + i * 0.2) {
        c.fillStyle = '#e05a8a'; rr(c, g[0] - 9, g[1] - 9, 18, 18, 4); c.fill();
        c.fillStyle = '#ffd166'; c.fillRect(g[0] - 2, g[1] - 9, 4, 18);
      }
    });
    cat(c, x, y, 1.1);
    c.fillStyle = 'rgba(255,255,255,.95)'; c.strokeStyle = '#4C97FF'; c.lineWidth = 2;
    rr(c, 12, 10, 86, 24, 8); c.fill(); c.stroke();
    tx(c, '礼物 ' + Math.floor(p * 3) + ' 个　时间 60 秒', 55, 23, 'bold 11.5px sans-serif', '#2f66aa');
    tx(c, '方向键移动小猫，去拿礼物', 160, 188, 'bold 11.5px sans-serif', '#5b7791');
  };

  /* ---------- 中级 6 太空旅行 ---------- */
  S.space = function (c, p) {
    c.fillStyle = '#0b1630'; c.fillRect(0, 0, W, H);
    for (var i = 0; i < 40; i++) {
      var sx = (i * 71) % W, sy = ((i * 37) + p * 120) % H;
      c.fillStyle = 'rgba(255,255,255,' + (0.3 + (i % 5) * 0.14) + ')';
      c.fillRect(sx, sy, 2, 2);
    }
    /* 陨石 */
    for (var k = 0; k < 4; k++) {
      var my = ((p * 1.2 + k * 0.25) % 1) * 190 - 10;
      var mx = 60 + ((k * 67) % 200);
      circle(c, mx, my, 9, '#8b93a8', '#5c6478');
    }
    /* 飞船 */
    var fx = 160 + Math.sin(p * Math.PI * 3) * 60;
    c.fillStyle = '#9fe8ff';
    c.beginPath(); c.moveTo(fx, 120); c.lineTo(fx - 12, 146); c.lineTo(fx + 12, 146); c.closePath(); c.fill();
    c.fillStyle = '#ff8a3d';
    c.beginPath(); c.moveTo(fx - 4, 146); c.lineTo(fx + 4, 146); c.lineTo(fx, 162); c.closePath(); c.fill();
    tx(c, '躲开陨石，坚持得越久越好', 160, 186, 'bold 11.5px sans-serif', '#9fb6d6');
  };

  /* ---------- 中级 7 主谓宾 ---------- */
  S.sentence = function (c, p) {
    c.fillStyle = '#fbf9ff'; c.fillRect(0, 0, W, H);
    var words = [['爸爸', '主'], ['读', '谓'], ['小说', '宾']];
    var show = Math.min(3, Math.floor(p * 4.5));
    words.forEach(function (w, i) {
      var x = 62 + i * 98, on = i < show;
      c.save();
      if (!on) c.globalAlpha = 0.2;
      c.fillStyle = ['#9966FF', '#FFAB19', '#59C059'][i];
      rr(c, x - 40, 74, 80, 44, 10); c.fill();
      tx(c, w[0], x, 90, 'bold 17px sans-serif', '#fff');
      tx(c, w[1], x, 108, 'bold 10px sans-serif', 'rgba(255,255,255,.85)');
      c.restore();
    });
    if (show === 3) tx(c, '爸爸读小说 —— 句子组好了！', 160, 150, 'bold 13px sans-serif', '#6b4fa8');
    tx(c, '点按钮选词语，拼成一句完整的话', 160, 182, 'bold 11px sans-serif', '#7a8b9b');
  };

  /* ---------- 中级 8 打靶游戏 ---------- */
  S.target = function (c, p) {
    c.fillStyle = '#fdf6ef'; c.fillRect(0, 0, W, H);
    for (var i = 0; i < 3; i++) {
      var x = 70 + i * 90 + Math.sin(p * Math.PI * 2 + i) * 18;
      var y = 80 + Math.cos(p * Math.PI * 2 + i) * 22;
      c.strokeStyle = ['#e05a5a', '#5b8fd6', '#59C059'][i]; c.lineWidth = 4;
      c.beginPath(); c.arc(x, y, 18, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.arc(x, y, 9, 0, Math.PI * 2); c.stroke();
      circle(c, x, y, 3, '#e05a5a');
    }
    /* 准星 */
    var mx = 160 + Math.sin(p * Math.PI * 5) * 90, my = 110 + Math.cos(p * Math.PI * 4) * 40;
    c.strokeStyle = '#3a4a58'; c.lineWidth = 2;
    c.beginPath(); c.arc(mx, my, 10, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(mx - 16, my); c.lineTo(mx - 6, my); c.moveTo(mx + 6, my); c.lineTo(mx + 16, my); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.95)'; c.strokeStyle = '#e05a5a'; c.lineWidth = 2;
    rr(c, 12, 10, 96, 24, 8); c.fill(); c.stroke();
    tx(c, '分数 ' + Math.floor(p * 8) + '　生命 5', 60, 23, 'bold 11px sans-serif', '#c0453f');
    tx(c, '移动准星，点中靶心得分', 160, 188, 'bold 11.5px sans-serif', '#8a6a3a');
  };

  /* ---------- 中级 9 钓鱼大作战 ---------- */
  S.fish = function (c, p) {
    c.fillStyle = '#e8f6fb'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#bfe4f2'; c.fillRect(0, 90, W, 110);
    /* 船 */
    c.fillStyle = '#c98a4a'; rr(c, 120, 70, 80, 16, 6); c.fill();
    /* 鱼竿 */
    c.strokeStyle = '#7a5b3a'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(160, 70); c.lineTo(206, 30); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(206, 30); c.lineTo(206, 96 + Math.sin(p * Math.PI * 2) * 26); c.stroke();
    /* 鱼钩 */
    var hy = 96 + Math.sin(p * Math.PI * 2) * 26;
    c.strokeStyle = '#8a9aa8'; c.lineWidth = 2;
    c.beginPath(); c.arc(206, hy + 6, 6, Math.PI * 0.2, Math.PI * 1.2); c.stroke();
    /* 鱼 */
    var fx = 50 + ((p * 1.3) % 1) * 240, fy = 130 + Math.sin(p * Math.PI * 4) * 16;
    c.fillStyle = '#ff8a3d';
    c.beginPath(); c.ellipse(fx, fy, 11, 7, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(fx - 11, fy); c.lineTo(fx - 18, fy - 6); c.lineTo(fx - 18, fy + 6); c.closePath(); c.fill();
    c.fillStyle = '#2f4a5a'; c.beginPath(); c.arc(fx + 5, fy - 2, 1.6, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,.95)'; c.strokeStyle = '#3a6cb0'; c.lineWidth = 2;
    rr(c, 12, 10, 92, 24, 8); c.fill(); c.stroke();
    tx(c, '倒计时 ' + (60 - Math.floor(p * 60)) + ' 秒', 58, 23, 'bold 11px sans-serif', '#2f66aa');
    tx(c, '按空格放下鱼钩，碰到鱼就钓上来', 160, 188, 'bold 11.5px sans-serif', '#4a7a92');
  };

  /* ---------------- 播放器 ---------------- */
  var DUR = {
    maze: 5200, guess: 5200, climb: 5200, coins: 5200, magic: 5000, brick: 5400, hoop: 5000, carwar: 5000,
    room: 5400, path: 5600, draw: 5200, snake: 5400, treasure: 5400, space: 5200, sentence: 4800,
    target: 5200, fish: 5400
  };

  function start(el, key) {
    var scene = S[key];
    if (!scene || !el) return;

    var cv = document.createElement('canvas');
    var DPR = Math.min(2, (window.devicePixelRatio || 1));
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cv.className = 'stagecanvas';
    el.innerHTML = '';
    el.appendChild(cv);
    var c = cv.getContext('2d');
    c.scale(DPR, DPR);

    var dur = (DUR[key] || 5200) / 1000;
    var t0 = performance.now();
    var st = { maxP: 0 };

    function frame(now) {
      var t = (now - t0) / 1000;
      var p = (t % dur) / dur;
      if (p > st.maxP) st.maxP = p;
      st.p = p;

      c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
      try { scene(c, p, t); } catch (e) { }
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
    var list = root.querySelectorAll('.playbox');
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.getAttribute('data-mounted') === '1') continue;
      el.setAttribute('data-mounted', '1');
      start(el, el.getAttribute('data-play'));
    }
  }

  return { start: start, mount: mount, SCENES: S, DUR: DUR };
})();
