/* ============================================================
   GAME · 17 个可玩的小游戏（放在每课最前面，先玩再学）
   ------------------------------------------------------------
   用法：<div class="gamebox" data-game="maze"></div>
        GAME.mount(容器)
   操作：方向键移动，空格跳跃/发射，鼠标点击互动
   ============================================================ */
window.GAME = (function () {
  'use strict';
  var W = 320, H = 200;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function rect(c, x, y, w, h, col, r) {
    c.beginPath();
    if (c.roundRect) c.roundRect(x, y, w, h, r || 0); else c.rect(x, y, w, h);
    c.fillStyle = col; c.fill();
  }
  function circ(c, x, y, r, col) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = col; c.fill(); }
  function text(c, s, x, y, size, col, align) {
    c.font = 'bold ' + (size || 12) + 'px -apple-system,PingFang SC,sans-serif';
    c.fillStyle = col || '#2f4a5a'; c.textAlign = align || 'center'; c.textBaseline = 'middle';
    c.fillText(s, x, y);
  }
  function hit(a, b) { return Math.abs(a.x - b.x) < a.r + b.r && Math.abs(a.y - b.y) < a.r + b.r; }

  var G = {};

  /* ---------- 初级 1 迷宫游戏 ---------- */
  G.maze = {
    hint: '方向键移动，绕开灰墙走到星星',
    init: function (s) {
      s.p = { x: 30, y: 170, r: 7 };
      s.walls = [[40, 30, 12, 110], [52, 30, 90, 12], [150, 30, 12, 90], [150, 120, 90, 12],
                 [240, 30, 12, 90], [40, 150, 80, 12], [100, 60, 60, 12]];
      s.goal = { x: 288, y: 46, r: 10 }; s.win = false;
    },
    update: function (s, dt, k) {
      if (s.win) return;
      var sp = 90 * dt, dx = 0, dy = 0;
      if (k.left) dx -= sp; if (k.right) dx += sp;
      if (k.up) dy -= sp; if (k.down) dy += sp;
      var nx = clamp(s.p.x + dx, 8, W - 8), ny = clamp(s.p.y + dy, 8, H - 8);
      var blocked = s.walls.some(function (w) {
        return nx > w[0] - 7 && nx < w[0] + w[2] + 7 && ny > w[1] - 7 && ny < w[1] + w[3] + 7;
      });
      if (!blocked) { s.p.x = nx; s.p.y = ny; }
      if (Math.hypot(s.p.x - s.goal.x, s.p.y - s.goal.y) < 16) s.win = true;
    },
    draw: function (c, s) {
      c.fillStyle = '#f3f7fb'; c.fillRect(0, 0, W, H);
      s.walls.forEach(function (w) { rect(c, w[0], w[1], w[2], w[3], '#cfdcea', 3); });
      circ(c, s.goal.x, s.goal.y, 9, '#ffd166');
      text(c, '★', s.goal.x, s.goal.y, 14, '#a97a00');
      circ(c, s.p.x, s.p.y, 7, '#e8873a');
      text(c, s.win ? '到达终点！' : '走到星星那里', 160, 190, 11, s.win ? '#2f9e6b' : '#7a8b9b');
    }
  };

  /* ---------- 初级 2 猜数字 ---------- */
  G.guess = {
    hint: '按数字键输入，回车确认，猜 1~100',
    init: function (s) { s.n = 1 + Math.floor(Math.random() * 100); s.try_ = 0; s.buf = ''; s.msg = '输入一个数'; s.done = false; },
    key: function (s, e) {
      if (s.done) return;
      if (/^[0-9]$/.test(e.key) && s.buf.length < 3) s.buf += e.key;
      if (e.key === 'Backspace') s.buf = s.buf.slice(0, -1);
      if (e.key === 'Enter' && s.buf) {
        var v = +s.buf; s.buf = ''; s.try_++;
        if (v === s.n) { s.msg = '猜对了！用了 ' + s.try_ + ' 次'; s.done = true; }
        else s.msg = v > s.n ? '太大了 ↓' : '太小了 ↑';
      }
    },
    draw: function (c, s) {
      c.fillStyle = '#f6fbf4'; c.fillRect(0, 0, W, H);
      circ(c, 60, 96, 26, '#f4b860');
      text(c, '🐸', 60, 96, 26, '#000');
      rect(c, 100, 60, 190, 54, '#fff', 12);
      c.strokeStyle = '#cfe3c6'; c.lineWidth = 2; c.stroke();
      text(c, s.msg, 195, 78, 12, '#2f66aa');
      text(c, '输入：' + (s.buf || '___'), 195, 100, 13, '#c2470a');
      text(c, '已猜 ' + s.try_ + ' 次', 160, 150, 11, '#7a8b9b');
      text(c, '按数字键 → 回车', 160, 176, 11, '#8aa27f');
    }
  };

  /* ---------- 初级 3 爬杆比赛 ---------- */
  G.climb = {
    hint: '点你自己（红队），谁先爬到顶',
    init: function (s) { s.a = 0; s.b = 0; s.win = ''; s.t = 0; },
    click: function (s, x, y) {
      if (s.win) return;
      if (Math.abs(x - 90) < 26) s.a = Math.min(100, s.a + 9);
    },
    update: function (s, dt) {
      s.t += dt;
      if (!s.win && s.t > 0.7) { s.t = 0; s.b = Math.min(100, s.b + rand(1, 7)); }
      if (!s.win) { if (s.a >= 100) s.win = '红队赢了！'; else if (s.b >= 100) s.win = '蓝队赢了'; }
    },
    draw: function (c, s) {
      c.fillStyle = '#eef6ff'; c.fillRect(0, 0, W, H);
      [90, 210].forEach(function (x) { rect(c, x - 4, 26, 8, 140, '#d8c4a8', 3); });
      rect(c, 82, 164, 16, 8, '#c2ab8e', 2); rect(c, 202, 164, 16, 8, '#c2ab8e', 2);
      var ya = 160 - s.a * 1.2, yb = 160 - s.b * 1.2;
      circ(c, 90, ya, 12, '#e8873a'); circ(c, 210, yb, 12, '#5b8fd6');
      text(c, s.a + '%', 90, 18, 11, '#c46a20');
      text(c, s.b + '%', 210, 18, 11, '#3a6cb0');
      text(c, s.win || '快点红队！', 160, 188, 11, s.win ? '#2f9e6b' : '#7a8b9b');
    }
  };

  /* ---------- 初级 4 疯狂金币 ---------- */
  G.coins = {
    hint: '← → 移动小车，接住金币',
    init: function (s) {
      s.car = { x: 160, y: 172, r: 14 }; s.score = 0; s.miss = 0;
      s.items = []; for (var i = 0; i < 4; i++) s.items.push({ x: rand(20, 300), y: rand(-120, 0), r: 7, v: rand(50, 90) });
    },
    update: function (s, dt, k) {
      if (k.left) s.car.x -= 150 * dt;
      if (k.right) s.car.x += 150 * dt;
      s.car.x = clamp(s.car.x, 20, W - 20);
      s.items.forEach(function (it) {
        it.y += it.v * dt;
        if (it.y > 160 && Math.abs(it.x - s.car.x) < 22) { s.score++; it.y = -10; it.x = rand(20, 300); }
        if (it.y > H + 10) { s.miss++; it.y = -10; it.x = rand(20, 300); }
      });
    },
    draw: function (c, s) {
      c.fillStyle = '#eef4fb'; c.fillRect(0, 0, W, H);
      s.items.forEach(function (it) { circ(c, it.x, it.y, 7, '#ffd166'); });
      rect(c, s.car.x - 20, s.car.y, 40, 14, '#5b8fd6', 5);
      rect(c, s.car.x - 11, s.car.y - 10, 22, 10, '#3a6cb0', 4);
      text(c, '得分 ' + s.score + '　漏 ' + s.miss, 160, 14, 11, '#a97a00');
      text(c, '← → 接金币', 160, 190, 11, '#7a8b9b');
    }
  };

  /* ---------- 初级 5 变魔术 ---------- */
  G.magic = {
    hint: '点帽子，看看变出什么',
    init: function (s) { s.out = ''; s.t = 0; s.n = 0; },
    click: function (s, x, y) {
      if (Math.abs(x - 160) < 40 && y > 100 && y < 160) {
        s.out = ['🍎', '🍌', '🎁', '🌟'][Math.floor(Math.random() * 4)];
        s.t = 1.2; s.n++;
      }
    },
    update: function (s, dt) { if (s.t > 0) s.t -= dt; },
    draw: function (c, s) {
      c.fillStyle = '#fbf6ff'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#3a2a66';
      c.beginPath(); c.moveTo(120, 150); c.lineTo(136, 96); c.lineTo(184, 96); c.lineTo(200, 150); c.closePath(); c.fill();
      rect(c, 110, 148, 100, 14, '#2a1d4d', 7);
      if (s.t > 0) text(c, s.out, 160, 70, 26, '#000');
      text(c, '变了 ' + s.n + ' 次', 160, 178, 11, '#6b5aa0');
      text(c, '点帽子试试', 160, 194, 10, '#8a7ab0');
    }
  };

  /* ---------- 初级 6 砖块游戏 ---------- */
  G.brick = {
    hint: '← → 移动挡板，别让球掉下去',
    init: function (s) {
      s.pad = { x: 160, w: 60 }; s.ball = { x: 160, y: 120, vx: 90, vy: -110, r: 5 };
      s.bricks = []; for (var r = 0; r < 3; r++) for (var k = 0; k < 6; k++)
        s.bricks.push({ x: 26 + k * 46, y: 20 + r * 16, w: 40, h: 12, on: true });
      s.score = 0; s.life = 3;
    },
    update: function (s, dt, k) {
      if (k.left) s.pad.x -= 180 * dt;
      if (k.right) s.pad.x += 180 * dt;
      s.pad.x = clamp(s.pad.x, 40, W - 40);
      var b = s.ball;
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < 8 || b.x > W - 8) b.vx *= -1;
      if (b.y < 8) b.vy *= -1;
      if (b.y > 164 && b.y < 178 && Math.abs(b.x - s.pad.x) < s.pad.w / 2 + 6) { b.vy = -Math.abs(b.vy); b.y = 162; }
      if (b.y > H + 10) { s.life--; b.x = 160; b.y = 120; b.vx = 90; b.vy = -110; }
      s.bricks.forEach(function (br) {
        if (!br.on) return;
        if (b.x > br.x - 4 && b.x < br.x + br.w + 4 && b.y > br.y - 4 && b.y < br.y + br.h + 4) {
          br.on = false; b.vy *= -1; s.score++;
        }
      });
    },
    draw: function (c, s) {
      c.fillStyle = '#f2f7fc'; c.fillRect(0, 0, W, H);
      s.bricks.forEach(function (b, i) {
        if (b.on) rect(c, b.x, b.y, b.w, b.h, ['#e8873a', '#5b8fd6', '#7bbf6a'][Math.floor(i / 6)], 3);
      });
      rect(c, s.pad.x - s.pad.w / 2, 168, s.pad.w, 9, '#3a4a58', 4);
      circ(c, s.ball.x, s.ball.y, s.ball.r, '#ff5a5a');
      text(c, '分 ' + s.score + '　命 ' + s.life, 160, 12, 11, '#5b7791');
      text(c, '← → 接球', 160, 190, 11, '#7a8b9b');
    }
  };

  /* ---------- 初级 7 小猫跳圈 ---------- */
  G.hoop = {
    hint: '按空格跳起来，穿过圈圈',
    init: function (s) {
      s.y = 150; s.vy = 0; s.score = 0; s.life = 3;
      s.hoops = []; for (var i = 0; i < 3; i++) s.hoops.push({ x: 340 + i * 120, y: 140, r: 18 });
    },
    update: function (s, dt, k) {
      s.vy += 460 * dt;
      s.y = Math.min(150, s.y + s.vy * dt);
      if (s.y >= 150) s.vy = 0;
      if (k.space && s.y >= 150) s.vy = -210;
      s.hoops.forEach(function (h) {
        h.x -= 110 * dt;
        if (h.x < -30) { h.x = 340; s.life--; }
        if (Math.abs(h.x - 70) < 16 && Math.abs(h.y - s.y) < 16) { s.score++; h.x = 340; }
      });
    },
    draw: function (c, s) {
      c.fillStyle = '#eef8ff'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#dfe9f2'; c.fillRect(0, 150, W, 50);
      s.hoops.forEach(function (h) {
        c.strokeStyle = '#59C059'; c.lineWidth = 4;
        c.beginPath(); c.arc(h.x, h.y, h.r, 0, Math.PI * 2); c.stroke();
      });
      circ(c, 70, s.y, 12, '#f4b860');
      text(c, '🐱', 70, s.y, 14, '#000');
      text(c, '分 ' + s.score + '　命 ' + s.life, 160, 14, 11, '#5b7791');
      text(c, '空格跳', 160, 190, 11, '#7a8b9b');
    }
  };

  /* ---------- 初级 8 汽车大战 ---------- */
  G.carwar = {
    hint: '方向键开车，躲开红色敌车',
    init: function (s) {
      s.me = { x: 160, y: 160, r: 12 }; s.score = 0;
      s.cars = []; for (var i = 0; i < 3; i++) s.cars.push({ x: rand(40, 280), y: -40 - i * 70, r: 12, v: rand(60, 100) });
    },
    update: function (s, dt, k) {
      var sp = 120 * dt;
      if (k.left) s.me.x -= sp; if (k.right) s.me.x += sp;
      if (k.up) s.me.y -= sp; if (k.down) s.me.y += sp;
      s.me.x = clamp(s.me.x, 20, W - 20); s.me.y = clamp(s.me.y, 120, 180);
      s.cars.forEach(function (car) {
        car.y += car.v * dt;
        if (hit(s.me, car)) { s.score = Math.max(0, s.score - 1); car.y = -40; car.x = rand(40, 280); }
        if (car.y > H + 20) { s.score++; car.y = -40; car.x = rand(40, 280); }
      });
    },
    draw: function (c, s) {
      c.fillStyle = '#eef1f6'; c.fillRect(0, 0, W, H);
      rect(c, 0, 110, W, 90, '#d7dee8');
      s.cars.forEach(function (car) { rect(c, car.x - 12, car.y - 10, 24, 20, '#e05a5a', 4); });
      rect(c, s.me.x - 12, s.me.y - 12, 24, 20, '#5b8fd6', 4);
      text(c, '分 ' + s.score, 160, 14, 11, '#5b7791');
      text(c, '方向键躲车', 160, 190, 11, '#7a8b9b');
    }
  };

  /* ---------- 中级 1 整理房间 ---------- */
  G.room = {
    hint: '点房间里的东西，把它们收进箱子',
    init: function (s) {
      s.box = { x: 160, y: 150, w: 110, h: 34 }; s.got = 0;
      s.items = [{ x: 70, y: 66, e: '🍎', on: true }, { x: 150, y: 96, e: '🧸', on: true },
                 { x: 240, y: 60, e: '✏️', on: true }];
    },
    click: function (s, x, y) {
      s.items.forEach(function (it) {
        if (it.on && Math.abs(x - it.x) < 18 && Math.abs(y - it.y) < 18) { it.on = false; s.got++; }
      });
    },
    draw: function (c, s) {
      c.fillStyle = '#fdf7ee'; c.fillRect(0, 0, W, H);
      c.strokeStyle = '#e0cdb4'; c.lineWidth = 3; c.strokeRect(16, 20, 288, 116);
      s.items.forEach(function (it) { if (it.on) text(c, it.e, it.x, it.y, 24, '#000'); });
      rect(c, s.box.x - s.box.w / 2, s.box.y, s.box.w, s.box.h, '#c9a06a', 8);
      text(c, '收纳箱 ' + s.got + '/3', s.box.x, s.box.y + 17, 11, '#5a4526');
      text(c, s.got === 3 ? '整理完成！' : '点物品收进箱子', 160, 190, 11, s.got === 3 ? '#2f9e6b' : '#8a6a3a');
    }
  };

  /* ---------- 中级 2 寻路 ---------- */
  G.path = {
    hint: '按空格让它出发，看它自己找路',
    init: function (s) { s.run = false; s.i = 0; s.t = 0; s.done = false; s.pts = [[40, 30], [40, 110], [100, 110], [100, 40], [180, 40], [180, 150], [250, 150], [250, 40], [300, 40]]; },
    update: function (s, dt, k) {
      if (k.space) s.run = true;
      if (!s.run || s.done) return;
      s.t += dt * 2.2;
      if (s.t >= 1) { s.t = 0; s.i++; if (s.i >= s.pts.length - 1) { s.i = s.pts.length - 1; s.done = true; } }
    },
    draw: function (c, s) {
      c.fillStyle = '#f4f8f2'; c.fillRect(0, 0, W, H);
      var walls = [[60, 0, 12, 110], [140, 70, 12, 130], [220, 0, 12, 120], [60, 130, 90, 12], [220, 120, 80, 12]];
      walls.forEach(function (w) { rect(c, w[0], w[1], w[2], w[3], '#d9e4d4'); });
      c.strokeStyle = '#ff5a5a'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(s.pts[0][0], s.pts[0][1]);
      for (var i = 1; i <= s.i; i++) c.lineTo(s.pts[i][0], s.pts[i][1]);
      c.stroke();
      var a = s.pts[Math.min(s.i, s.pts.length - 1)];
      var b = s.pts[Math.min(s.i + 1, s.pts.length - 1)];
      var x = a[0] + (b[0] - a[0]) * s.t, y = a[1] + (b[1] - a[1]) * s.t;
      circ(c, x, y, 7, '#7d5bd6');
      text(c, s.done ? '走出来了！' : (s.run ? '自己找路中…' : '按空格出发'), 160, 190, 11, '#5b7791');
    }
  };

  /* ---------- 中级 3 程序作画 ---------- */
  G.draw = {
    hint: '按空格画一笔，看图案一点点长出来',
    init: function (s) { s.ang = 0; s.r = 6; s.pts = [[160, 100]]; s.n = 0; },
    update: function (s, dt, k) {
      if (!k.space) return;
      s.n += dt * 60;
      while (s.n >= 1) {
        s.n -= 1; s.ang += 0.32; s.r += 0.55;
        var p = s.pts[s.pts.length - 1];
        s.pts.push([p[0] + Math.cos(s.ang) * 2, p[1] + Math.sin(s.ang) * 2]);
        if (s.r > 92) { s.ang = 0; s.r = 6; s.pts = [[160, 100]]; }
      }
    },
    draw: function (c, s) {
      c.fillStyle = '#fffdf8'; c.fillRect(0, 0, W, H);
      c.strokeStyle = '#4C97FF'; c.lineWidth = 2; c.lineCap = 'round';
      c.beginPath();
      s.pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
      c.stroke();
      text(c, '按住空格：落笔 + 转向 + 重复', 160, 188, 11, '#5b7791');
    }
  };

  /* ---------- 中级 4 贪吃蛇 ---------- */
  G.snake = {
    hint: '方向键转向，吃红点变长',
    init: function (s) {
      s.body = [{ x: 120, y: 100 }, { x: 104, y: 100 }, { x: 88, y: 100 }];
      s.dir = { x: 1, y: 0 }; s.food = { x: 220, y: 80 }; s.score = 0; s.t = 0; s.dead = false;
    },
    update: function (s, dt, k) {
      if (s.dead) return;
      if (k.up && s.dir.y === 0) s.dir = { x: 0, y: -1 };
      if (k.down && s.dir.y === 0) s.dir = { x: 0, y: 1 };
      if (k.left && s.dir.x === 0) s.dir = { x: -1, y: 0 };
      if (k.right && s.dir.x === 0) s.dir = { x: 1, y: 0 };
      s.t += dt;
      if (s.t < 0.12) return;
      s.t = 0;
      var head = { x: s.body[0].x + s.dir.x * 16, y: s.body[0].y + s.dir.y * 16 };
      if (head.x < 8 || head.x > W - 8 || head.y < 8 || head.y > H - 8) { s.dead = true; return; }
      if (s.body.some(function (b) { return Math.abs(b.x - head.x) < 8 && Math.abs(b.y - head.y) < 8; })) { s.dead = true; return; }
      s.body.unshift(head);
      if (Math.abs(head.x - s.food.x) < 14 && Math.abs(head.y - s.food.y) < 14) {
        s.score++; s.food = { x: rand(30, 290), y: rand(30, 170) };
      } else s.body.pop();
    },
    draw: function (c, s) {
      c.fillStyle = '#f2fbf5'; c.fillRect(0, 0, W, H);
      c.strokeStyle = '#e2f0e6'; c.lineWidth = 1;
      for (var g = 0; g < W; g += 16) { c.beginPath(); c.moveTo(g, 0); c.lineTo(g, H); c.stroke(); }
      for (var g2 = 0; g2 < H; g2 += 16) { c.beginPath(); c.moveTo(0, g2); c.lineTo(W, g2); c.stroke(); }
      circ(c, s.food.x, s.food.y, 6, '#e05a5a');
      s.body.forEach(function (b, i) { circ(c, b.x, b.y, 7, i ? '#7bd39b' : '#2f9e6b'); });
      text(c, s.dead ? '撞到了，重开' : '分数 ' + s.score, 160, 14, 11, '#2f7d52');
    }
  };

  /* ---------- 中级 5 小猫寻宝 ---------- */
  G.treasure = {
    hint: '方向键移动小猫，把 3 个礼物都捡到',
    init: function (s) {
      s.p = { x: 60, y: 100 }; s.got = 0; s.time = 30;
      s.gifts = [{ x: 210, y: 60 }, { x: 250, y: 140 }, { x: 120, y: 40 }];
    },
    update: function (s, dt, k) {
      var sp = 110 * dt;
      if (k.left) s.p.x -= sp; if (k.right) s.p.x += sp;
      if (k.up) s.p.y -= sp; if (k.down) s.p.y += sp;
      s.p.x = clamp(s.p.x, 14, W - 14); s.p.y = clamp(s.p.y, 14, H - 14);
      s.time = Math.max(0, s.time - dt);
      s.gifts.forEach(function (g) {
        if (g.on !== false && Math.abs(g.x - s.p.x) < 16 && Math.abs(g.y - s.p.y) < 16) { g.on = false; s.got++; }
      });
    },
    draw: function (c, s) {
      c.fillStyle = '#eef6ff'; c.fillRect(0, 0, W, H);
      s.gifts.forEach(function (g) {
        if (g.on === false) return;
        rect(c, g.x - 9, g.y - 9, 18, 18, '#e05a8a', 4);
        c.fillStyle = '#ffd166'; c.fillRect(g.x - 2, g.y - 9, 4, 18);
      });
      circ(c, s.p.x, s.p.y, 11, '#f4b860');
      text(c, '🐱', s.p.x, s.p.y, 13, '#000');
      text(c, '礼物 ' + s.got + '/3　时间 ' + Math.ceil(s.time), 160, 14, 11, '#2f66aa');
      text(c, s.got >= 3 ? '全部收齐！' : '方向键找礼物', 160, 190, 11, s.got >= 3 ? '#2f9e6b' : '#7a8b9b');
    }
  };

  /* ---------- 中级 6 太空旅行 ---------- */
  G.space = {
    hint: '方向键开飞船，躲开陨石',
    init: function (s) {
      s.p = { x: 160, y: 160 }; s.time = 0;
      s.rock = []; for (var i = 0; i < 4; i++) s.rock.push({ x: rand(20, 300), y: rand(-160, 0), r: 8, v: rand(50, 90) });
    },
    update: function (s, dt, k) {
      var sp = 130 * dt;
      if (k.left) s.p.x -= sp; if (k.right) s.p.x += sp;
      if (k.up) s.p.y -= sp; if (k.down) s.p.y += sp;
      s.p.x = clamp(s.p.x, 16, W - 16); s.p.y = clamp(s.p.y, 120, 182);
      s.time += dt;
      s.rock.forEach(function (r) {
        r.y += r.v * dt;
        if (Math.hypot(r.x - s.p.x, r.y - s.p.y) < r.r + 9) { r.y = -20; r.x = rand(20, 300); s.time = Math.max(0, s.time - 3); }
        if (r.y > H + 20) { r.y = -20; r.x = rand(20, 300); }
      });
    },
    draw: function (c, s) {
      c.fillStyle = '#0b1630'; c.fillRect(0, 0, W, H);
      for (var i = 0; i < 30; i++) { c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect((i * 73) % W, (i * 37) % H, 2, 2); }
      s.rock.forEach(function (r) { circ(c, r.x, r.y, r.r, '#8b93a8'); });
      c.fillStyle = '#9fe8ff';
      c.beginPath(); c.moveTo(s.p.x, s.p.y - 14); c.lineTo(s.p.x - 10, s.p.y + 10); c.lineTo(s.p.x + 10, s.p.y + 10); c.closePath(); c.fill();
      c.fillStyle = '#ff8a3d';
      c.beginPath(); c.moveTo(s.p.x - 4, s.p.y + 10); c.lineTo(s.p.x + 4, s.p.y + 10); c.lineTo(s.p.x, s.p.y + 22); c.closePath(); c.fill();
      text(c, '坚持 ' + s.time.toFixed(1) + ' 秒', 160, 14, 11, '#9fb6d6');
      text(c, '方向键躲陨石', 160, 190, 11, '#7f97b8');
    }
  };

  /* ---------- 中级 7 主谓宾 ---------- */
  G.sentence = {
    hint: '依次点主语、谓语、宾语，拼成一句话',
    init: function (s) { s.picked = []; s.words = [['小猫', '主'], ['吃', '谓'], ['鱼', '宾']]; s.ok = 0; },
    click: function (s, x, y) {
      s.words.forEach(function (w, i) {
        var wx = 62 + i * 98;
        if (Math.abs(x - wx) < 40 && Math.abs(y - 96) < 26) {
          if (s.picked.length === i) {
            s.picked.push(i);
            if (s.picked.length === 3) { s.ok++; s.picked = []; }
          }
        }
      });
    },
    draw: function (c, s) {
      c.fillStyle = '#fbf9ff'; c.fillRect(0, 0, W, H);
      s.words.forEach(function (w, i) {
        var x = 62 + i * 98, on = s.picked.indexOf(i) >= 0;
        rect(c, x - 40, 74, 80, 44, on ? ['#9966FF', '#FFAB19', '#59C059'][i] : '#e6e2f0', 10);
        text(c, w[0], x, 90, 16, on ? '#fff' : '#9b93b0');
        text(c, w[1], x, 108, 10, on ? 'rgba(255,255,255,.9)' : '#b3abc7');
      });
      text(c, '完成 ' + s.ok + ' 句　已选 ' + s.picked.length + '/3', 160, 150, 11, '#6b4fa8');
      text(c, '按顺序点：主语 → 谓语 → 宾语', 160, 180, 10, '#8a7ab0');
    }
  };

  /* ---------- 中级 8 打靶游戏 ---------- */
  G.target = {
    hint: '鼠标瞄准，点靶子得分',
    init: function (s) {
      s.score = 0; s.life = 3;
      s.tg = []; for (var i = 0; i < 3; i++) s.tg.push({ x: rand(50, 270), y: rand(50, 150), r: 16, vx: rand(-40, 40), vy: rand(-30, 30) });
      s.m = { x: 160, y: 100 };
    },
    move: function (s, x, y) { s.m.x = x; s.m.y = y; },
    click: function (s, x, y) {
      var hitOne = false;
      s.tg.forEach(function (t) {
        if (Math.hypot(t.x - x, t.y - y) < t.r) { s.score++; t.x = rand(40, 280); t.y = rand(40, 160); hitOne = true; }
      });
      if (!hitOne) s.life = Math.max(0, s.life - 1);
    },
    update: function (s, dt) {
      s.tg.forEach(function (t) {
        t.x += t.vx * dt; t.y += t.vy * dt;
        if (t.x < 30 || t.x > W - 30) t.vx *= -1;
        if (t.y < 40 || t.y > H - 40) t.vy *= -1;
      });
    },
    draw: function (c, s) {
      c.fillStyle = '#fdf6ef'; c.fillRect(0, 0, W, H);
      s.tg.forEach(function (t) {
        c.strokeStyle = '#e05a5a'; c.lineWidth = 3;
        c.beginPath(); c.arc(t.x, t.y, t.r, 0, Math.PI * 2); c.stroke();
        circ(c, t.x, t.y, 4, '#e05a5a');
      });
      c.strokeStyle = '#3a4a58'; c.lineWidth = 2;
      c.beginPath(); c.arc(s.m.x, s.m.y, 9, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.moveTo(s.m.x - 14, s.m.y); c.lineTo(s.m.x - 5, s.m.y); c.moveTo(s.m.x + 5, s.m.y); c.lineTo(s.m.x + 14, s.m.y); c.stroke();
      text(c, '分 ' + s.score + '　命 ' + s.life, 160, 14, 11, '#c0453f');
      text(c, '鼠标瞄准，点靶子', 160, 190, 11, '#8a6a3a');
    }
  };

  /* ---------- 中级 9 钓鱼大作战 ---------- */
  G.fish = {
    hint: '按空格放钩，碰到鱼就收线',
    init: function (s) { s.hy = 90; s.down = false; s.caught = 0; s.time = 30; s.fishes = [{ x: 120, y: 150, v: 40 }, { x: 240, y: 140, v: -50 }]; },
    update: function (s, dt, k) {
      s.time = Math.max(0, s.time - dt);
      if (k.space) s.down = true;
      if (s.down) { s.hy += 110 * dt; if (s.hy > 180) { s.hy = 180; } }
      else if (s.hy < 90) s.hy += 60 * dt;
      s.fishes.forEach(function (f) {
        f.x += f.v * dt;
        if (f.x < 20 || f.x > W - 20) f.v *= -1;
        if (s.down && Math.abs(f.x - 206) < 16 && Math.abs(f.y - s.hy) < 14) { s.caught++; s.down = false; s.hy = 90; f.x = rand(60, 280); }
      });
      if (!k.space && s.hy >= 178) s.down = false;
    },
    draw: function (c, s) {
      c.fillStyle = '#e8f6fb'; c.fillRect(0, 0, W, H);
      rect(c, 0, 90, W, 110, '#bfe4f2');
      rect(c, 120, 70, 80, 16, '#c98a4a', 6);
      c.strokeStyle = '#7a5b3a'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(160, 70); c.lineTo(206, 30); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(206, 30); c.lineTo(206, s.hy); c.stroke();
      c.strokeStyle = '#8a9aa8'; c.lineWidth = 2;
      c.beginPath(); c.arc(206, s.hy + 6, 6, 0.6, 3.6); c.stroke();
      s.fishes.forEach(function (f) {
        c.fillStyle = '#ff8a3d';
        c.beginPath(); c.ellipse(f.x, f.y, 11, 7, 0, 0, Math.PI * 2); c.fill();
      });
      text(c, '钓到 ' + s.caught + ' 条　' + Math.ceil(s.time) + ' 秒', 160, 14, 11, '#2f66aa');
      text(c, '按住空格放钩', 160, 190, 11, '#4a7a92');
    }
  };

  /* ---------------- 播放器 ---------------- */
  function start(el, key) {
    var g = G[key];
    if (!g || !el) return;

    var wrap = document.createElement('div');
    wrap.className = 'gamewrap';

    var cv = document.createElement('canvas');
    var DPR = Math.min(2, (window.devicePixelRatio || 1));
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cv.style.width = '100%'; cv.style.display = 'block'; cv.style.cursor = 'pointer';
    cv.tabIndex = 0;
    wrap.appendChild(cv);

    var bar = document.createElement('div');
    bar.className = 'gamebar';
    var tip = document.createElement('span');
    tip.className = 'gtip'; tip.textContent = g.hint || '点一下，用键盘玩';
    var re = document.createElement('button');
    re.className = 'gbtn'; re.textContent = '重来';
    bar.appendChild(tip); bar.appendChild(re);
    wrap.appendChild(bar);

    el.innerHTML = '';
    el.appendChild(wrap);

    var c = cv.getContext('2d');
    c.scale(DPR, DPR);

    var s = {};
    var keys = { left: 0, right: 0, up: 0, down: 0, space: 0 };
    var MAP = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', a: 'left', d: 'right', w: 'up', s: 'down', ' ': 'space' };

    function reset() { s = {}; g.init(s); }
    reset();

    function setKey(e, v) {
      var k = MAP[e.key];
      if (k) { keys[k] = v; if (v) e.preventDefault(); }
    }
    cv.addEventListener('keydown', function (e) {
      setKey(e, 1);
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown') e.preventDefault();
      if (g.key) g.key(s, e);
    });
    cv.addEventListener('keyup', function (e) { setKey(e, 0); });
    cv.addEventListener('mousemove', function (e) {
      var r = cv.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
      if (g.move) g.move(s, x, y);
    });
    cv.addEventListener('click', function (e) {
      cv.focus();
      var r = cv.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
      if (g.click) g.click(s, x, y);
    });
    re.addEventListener('click', function () { reset(); cv.focus(); });

    var last = performance.now();
    function loop(now) {
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      try { if (g.update) g.update(s, dt, keys); } catch (e) { }
      c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
      try { g.draw(c, s); } catch (e) { }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  function mount(root) {
    if (!root || !root.querySelectorAll) return;
    var list = root.querySelectorAll('.gamebox');
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.getAttribute('data-mounted') === '1') continue;
      el.setAttribute('data-mounted', '1');
      start(el, el.getAttribute('data-game'));
    }
  }

  return { mount: mount, start: start, GAMES: G };
})();
