/* ============================================================
   Scratch 积木渲染器 v2（更接近原版 + 行内小积木 + 文字自动标注）
   ------------------------------------------------------------
   SB.render(specs)     整张积木图
   SB.editor()          Scratch 界面示意图
   SB.chip(text, cat)   行内小积木（题目里用）
   SB.highlight(html)   把题目/讲解里的积木名自动变成小积木
   ============================================================ */
window.SB = (function () {
  'use strict';

  var C = {
    motion:    { bg: '#4C97FF', dk: '#3373CC' },
    looks:     { bg: '#9966FF', dk: '#774DCB' },
    sound:     { bg: '#CF63CF', dk: '#A63FA6' },
    events:    { bg: '#FFBF00', dk: '#CC9900' },
    control:   { bg: '#FFAB19', dk: '#CF8B17' },
    sensing:   { bg: '#5CB1D6', dk: '#2E8EB8' },
    operators: { bg: '#59C059', dk: '#389438' },
    variables: { bg: '#FF8C1A', dk: '#DB6E00' },
    list:      { bg: '#FF661A', dk: '#E64D00' },
    pen:       { bg: '#0FBD8C', dk: '#0B8E69' },
    custom:    { bg: '#FF6680', dk: '#FF3355' }
  };

  var FONT = 'font-family="-apple-system,BlinkMacSystemFont,PingFang SC,Microsoft Yahei,sans-serif"';

  /* ---------------- 图标（16×16，白色） ---------------- */
  function icon(name) {
    switch (name) {
      case 'flag':
        return '<path d="M3.6 1.4 V15" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' +
               '<path d="M3.6 2.2 C6 1.2 7.6 3 9.6 2.4 C11.4 1.9 12.8 2.4 14 3.2 V8.4 C12.8 7.6 11.4 7.1 9.6 7.6 C7.6 8.2 6 6.4 3.6 7.4 Z" fill="#fff"/>';
      case 'stop':
        return '<path d="M5.4 1.4 H10.6 L14.6 5.4 V10.6 L10.6 14.6 H5.4 L1.4 10.6 V5.4 Z" fill="#EC5959" stroke="#fff" stroke-width="1.3"/>' +
               '<path d="M5.6 8 H10.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>';
      case 'arrow':
        return '<path d="M2.4 8 H11.4" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' +
               '<path d="M8.6 4.4 L12.4 8 L8.6 11.6 Z" fill="#fff"/>';
      case 'rotate':
        return '<path d="M13.2 8 A5.2 5.2 0 1 1 9.4 2.9" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/>' +
               '<path d="M8.6 1.2 L10.9 3.1 L8.3 4.6 Z" fill="#fff"/>';
      case 'goto':
        return '<path d="M8 2 V14 M2 8 H14" stroke="#fff" stroke-width="1.5" stroke-dasharray="2.4 2.4"/>' +
               '<circle cx="8" cy="8" r="2.6" fill="#fff"/>';
      case 'pen':
        return '<path d="M8 1.6 L11.6 8.6 L8 11 L4.4 8.6 Z" fill="#fff"/>' +
               '<path d="M8 11 V14.6" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>';
      case 'loop':
        return '<path d="M2.8 6.2 A5.2 5.2 0 0 1 13.2 6.2" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>' +
               '<path d="M10.6 3.9 L13.3 6.2 L10.7 8.1 Z" fill="#fff"/>' +
               '<path d="M13.2 9.8 A5.2 5.2 0 0 1 2.8 9.8" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>' +
               '<path d="M5.4 12.1 L2.7 9.8 L5.3 7.9 Z" fill="#fff"/>';
      case 'if':
        return '<path d="M8 1.4 V6.4" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/>' +
               '<path d="M8 6.4 L3.6 11.6" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>' +
               '<path d="M8 6.4 L12.4 11.6" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>' +
               '<circle cx="3.6" cy="12.6" r="1.5" fill="#fff"/><circle cx="12.4" cy="12.6" r="1.5" fill="#fff"/>';
      case 'var':
        return '<path d="M3.8 3.8 L12.2 12.2 M12.2 3.8 L3.8 12.2" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/>';
      case 'list':
        return '<circle cx="2.6" cy="4.4" r="1.2" fill="#fff"/><path d="M5.4 4.4 H13.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>' +
               '<circle cx="2.6" cy="8" r="1.2" fill="#fff"/><path d="M5.4 8 H13.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>' +
               '<circle cx="2.6" cy="11.6" r="1.2" fill="#fff"/><path d="M5.4 11.6 H13.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>';
      case 'say':
        return '<path d="M2 2.6 H14 V9.8 H7.4 L4.2 13 V9.8 H2 Z" fill="#fff"/>';
      case 'wait':
        return '<circle cx="8" cy="8" r="6" fill="none" stroke="#fff" stroke-width="1.8"/>' +
               '<path d="M8 4.4 V8 L10.8 9.8" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>';
      case 'rand':
        return '<rect x="2.2" y="2.2" width="11.6" height="11.6" rx="2.6" fill="#fff"/>' +
               '<circle cx="5.6" cy="5.6" r="1" fill="#59C059"/><circle cx="10.4" cy="5.6" r="1" fill="#59C059"/>' +
               '<circle cx="8" cy="8" r="1" fill="#59C059"/><circle cx="5.6" cy="10.4" r="1" fill="#59C059"/>' +
               '<circle cx="10.4" cy="10.4" r="1" fill="#59C059"/>';
      default: return '';
    }
  }

  /* ---------------- 文字宽度估算 ---------------- */
  function textW(s, size) {
    var w = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      w += c > 255 ? (size || 13.5) * 0.99 : (size || 13.5) * 0.55;
    }
    return w;
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* 数字变白色小胶囊 */
  function layoutText(text, x, y, size) {
    var out = '', cx = x;
    var parts = String(text).match(/[0-9]+(?:\.[0-9]+)?|[^\s0-9]+|\s+/g) || [];
    parts.forEach(function (p) {
      if (/^[0-9]/.test(p)) {
        var w = Math.max(20, textW(p, size - 1) + 13);
        out += '<rect x="' + (cx - 2) + '" y="' + (y - size * 0.66) + '" width="' + w + '" height="' + (size + 5) + '" rx="' + ((size + 5) / 2) + '" fill="#ffffff"/>';
        out += '<text x="' + (cx + w / 2 - 3) + '" y="' + (y + size * 0.34) + '" font-size="' + (size - 1.5) + '" font-weight="700" fill="#2b3a45" text-anchor="middle" ' + FONT + '>' + p + '</text>';
        cx += w + 5;
      } else {
        out += '<text x="' + cx + '" y="' + (y + size * 0.34) + '" font-size="' + size + '" font-weight="700" fill="#ffffff" ' + FONT + '>' + esc(p) + '</text>';
        cx += textW(p, size);
      }
    });
    return { svg: out, w: cx - x };
  }

  /* ---------------- 形状（拼图凹口 12×4，距左 16，圆角 6） ---------------- */
  var NL = 16, NW = 12, ND = 4, R = 6;
  function notchTop(x0) {
    return ' H' + (x0 + NL) +
      ' c0 ' + ND + ' ' + (NW * 0.18) + ' ' + ND + ' ' + (NW * 0.34) + ' ' + ND +
      ' h' + (NW * 0.32) +
      ' c' + (NW * 0.16) + ' 0 ' + (NW * 0.34) + ' 0 ' + (NW * 0.34) + ' -' + ND;
  }
  function notchBottom(x0) {
    return ' H' + (x0 + NL + NW) +
      ' c0 ' + ND + ' -' + (NW * 0.18) + ' ' + ND + ' -' + (NW * 0.34) + ' ' + ND +
      ' h-' + (NW * 0.32) +
      ' c-' + (NW * 0.16) + ' 0 -' + (NW * 0.34) + ' 0 -' + (NW * 0.34) + ' -' + ND;
  }

  function pathStack(w, h) {
    return 'M' + R + ' 0' + notchTop(0) +
      ' H' + (w - R) + ' a' + R + ' ' + R + ' 0 0 1 ' + R + ' ' + R +
      ' V' + (h - R) + ' a' + R + ' ' + R + ' 0 0 1 -' + R + ' ' + R +
      notchBottom(0) +
      ' H' + R + ' a' + R + ' ' + R + ' 0 0 1 -' + R + ' -' + R +
      ' V' + R + ' a' + R + ' ' + R + ' 0 0 1 ' + R + ' -' + R + ' Z';
  }

  function pathHat(w, h) {
    return 'M0 ' + (R + 9) +
      ' C0 ' + (R + 1) + ' ' + (R + 2) + ' ' + (R - 4) + ' ' + (R + 12) + ' ' + (R - 8) +
      ' C' + (R + 26) + ' ' + (R - 12) + ' ' + (w * 0.45) + ' ' + (R - 13) + ' ' + (w * 0.66) + ' ' + (R - 10) +
      ' C' + (w * 0.82) + ' ' + (R - 7) + ' ' + (w - R) + ' ' + (R - 1) + ' ' + w + ' ' + (R + 5) +
      ' V' + (h - R) + ' a' + R + ' ' + R + ' 0 0 1 -' + R + ' ' + R +
      notchBottom(0) +
      ' H' + R + ' a' + R + ' ' + R + ' 0 0 1 -' + R + ' -' + R + ' Z';
  }

  /* ---------------- 单块 ---------------- */
  function block(b, x, y) {
    var cat = C[b.cat] || C.motion;
    var size = b.size || 13.5;
    var iconW = b.icon ? 21 : 0;
    var label = b.text || '';

    if (b.shape === 'reporter') {
      var w0 = Math.max(48, textW(label, size) + 30);
      var h0 = 28;
      var s0 = '<rect x="' + x + '" y="' + y + '" width="' + w0 + '" height="' + h0 + '" rx="' + (h0 / 2) + '" fill="' + cat.bg + '" stroke="' + cat.dk + '" stroke-width="1.4"/>';
      var t0 = layoutText(label, x + 15, y + h0 / 2 - 1, size);
      return { svg: s0 + t0.svg, h: h0, w: w0 };
    }

    if (b.shape === 'c') {
      var inner = b.inner || [];
      var innerSvgs = [], iy = y + 44, maxW = 172;
      inner.forEach(function (it) {
        var r0 = block(it, x + 22, iy);
        innerSvgs.push(r0.svg);
        iy += r0.h + 3;
        maxW = Math.max(maxW, r0.w + 46);
      });
      var innerH = Math.max(32, iy - (y + 44) + 4);
      var barW = Math.max(172, 14 + iconW + textW(label, size) + 34);
      var w = Math.max(barW, maxW);
      var h = 44 + innerH + 28;

      var topBar = 'M0 ' + R + ' a' + R + ' ' + R + ' 0 0 1 ' + R + ' -' + R + notchTop(0) +
        ' H' + (w - R) + ' a' + R + ' ' + R + ' 0 0 1 ' + R + ' ' + R + ' V42 H0 Z';
      var leftCol = 'M0 40 H22 V' + (42 + innerH) + ' H0 Z';
      var botBar = 'M0 ' + (42 + innerH) + ' H' + w + ' V' + (h - R) +
        ' a' + R + ' ' + R + ' 0 0 1 -' + R + ' ' + R + notchBottom(0) +
        ' H' + R + ' a' + R + ' ' + R + ' 0 0 1 -' + R + ' -' + R + ' Z';

      var fill = '<path d="' + topBar + '" fill="' + cat.bg + '"/>' +
                 '<path d="' + leftCol + '" fill="' + cat.bg + '"/>' +
                 '<path d="' + botBar + '" fill="' + cat.bg + '"/>';
      var stroke = '<path d="' + topBar + '" fill="none" stroke="' + cat.dk + '" stroke-width="1.3"/>' +
                   '<path d="' + leftCol + '" fill="none" stroke="' + cat.dk + '" stroke-width="1.3"/>' +
                   '<path d="' + botBar + '" fill="none" stroke="' + cat.dk + '" stroke-width="1.3"/>';
      var ic = b.icon ? '<g transform="translate(' + (x + 9) + ',' + (y + 13) + ')">' + icon(b.icon) + '</g>' : '';
      var tt = layoutText(label, x + 12 + iconW, y + 23, size);
      var wrap = '<g transform="translate(' + x + ',' + y + ')">' + fill + stroke + '</g>';
      return { svg: wrap + ic + tt.svg + innerSvgs.join(''), h: h, w: w };
    }

    var w2 = Math.max(116, 14 + iconW + textW(label, size) + 20);
    var h2 = b.shape === 'hat' ? 48 : 38;
    var d2 = b.shape === 'hat' ? pathHat(w2, h2) : pathStack(w2, h2);
    var shape = '<g transform="translate(' + x + ',' + y + ')">' +
      '<path d="' + d2 + '" fill="' + cat.bg + '" stroke="' + cat.dk + '" stroke-width="1.3"/>' +
      '</g>';
    var ic2 = b.icon ? '<g transform="translate(' + (x + 9) + ',' + (y + (b.shape === 'hat' ? 16 : 11)) + ')">' + icon(b.icon) + '</g>' : '';
    var tt2 = layoutText(label, x + 11 + iconW, y + (b.shape === 'hat' ? 28 : 20), size);
    return { svg: shape + ic2 + tt2.svg, h: h2, w: w2 };
  }

  /* ---------------- 整张图 ---------------- */
  function render(items, opt) {
    opt = opt || {};
    var pad = opt.pad == null ? 16 : opt.pad;
    var y = pad, x = pad, w = 280, parts = [];
    items.forEach(function (it) {
      if (!it || it.ui) return;
      var r = block(it, x, y);
      parts.push(r.svg);
      y += r.h + 3;
      w = Math.max(w, r.w + pad * 2);
    });
    var h = y + pad - 4;
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0.5" y="0.5" width="' + (w - 1) + '" height="' + (h - 1) + '" rx="14" fill="#f7fbf4" stroke="#cfe3c6" stroke-width="2"/>' +
      parts.join('') + '</svg>';
  }

  /* ---------------- 行内小积木 ---------------- */
  function chip(text, cat, ic) {
    var c = C[cat] || C.motion;
    var size = 12.5;
    var iconW = ic ? 16 : 0;
    var w = Math.max(34, 12 + iconW + textW(text, size) + 12);
    var h = 25;
    var d = pathStack(w, h);
    var svg = '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="' + d + '" fill="' + c.bg + '" stroke="' + c.dk + '" stroke-width="1.1"/>';
    if (ic) svg += '<g transform="translate(4,4.5) scale(.62)">' + icon(ic) + '</g>';
    var t = layoutText(text, 8 + iconW * 0.9, h / 2 + 1, size);
    svg += t.svg + '</svg>';
    return svg;
  }

  /* ---------------- 自动识别积木名 ---------------- */
  var DICT = [
    [/(当\s*(?:🏳|绿旗)\s*被点击)/g, 'events', 'flag'],
    [/(重复执行\s*直到[^，。；、\n]{1,18})/g, 'control', 'loop'],
    [/(重复执行\s*\d+\s*次)/g, 'control', 'loop'],
    [/(重复执行(?!\s*\d))/g, 'control', 'loop'],
    [/(如果[^，。；\n]{1,16}那么)/g, 'control', 'if'],
    [/(将\s*[^\s，。；]{1,8}\s*设为\s*[^\s，。；]{1,12})/g, 'variables', 'var'],
    [/(将\s*[^\s，。；]{1,8}\s*增加\s*\d+)/g, 'variables', 'var'],
    [/(在\s*\d+\s*和\s*\d+\s*之间取随机数)/g, 'operators', 'rand'],
    [/(移到\s*x[^\s，。；]{0,12}\s*y\s*[^\s，。；]{1,8})/g, 'motion', 'goto'],
    [/(面向\s*-?\d+\s*方向)/g, 'motion', 'arrow'],
    [/(右转\s*\d+\s*度)/g, 'motion', 'rotate'],
    [/(左转\s*\d+\s*度)/g, 'motion', 'rotate'],
    [/(移动\s*[^\s，。；]{1,8}\s*步)/g, 'motion', 'arrow'],
    [/(落笔|抬笔|清空)/g, 'pen', 'pen'],
    [/(说\s*[^，。；\n]{1,14}?\s*秒)/g, 'looks', 'say'],
    [/(等待\s*\d+\s*秒)/g, 'control', 'wait'],
    [/(删除\s*[^\s，。；]{0,10}全部项目)/g, 'list', 'list'],
    [/(将\s*[^\s，。；]{1,8}\s*加入列表)/g, 'list', 'list'],
    [/(第\s*\d+\s*项)/g, 'list', 'list'],
    /* —— 概念词也给一个小图标 —— */
    [/(重复\s*\d+\s*次)/g, 'control', 'loop'],
    [/(绿旗)/g, 'events', 'flag'],
    [/(停止|红点)/g, 'events', 'stop'],
    [/(随机数)/g, 'operators', 'rand'],
    [/(循环)/g, 'control', 'loop'],
    [/(如果)/g, 'control', 'if'],
    [/(变量)/g, 'variables', 'var'],
    [/(列表)/g, 'list', 'list'],
    [/(坐标)/g, 'motion', 'goto'],
    [/(画笔)/g, 'pen', 'pen'],
    [/(右转|左转)/g, 'motion', 'rotate']
  ];

  function highlight(html) {
    if (!html) return '';
    var out = String(html);
    var store = [];
    DICT.forEach(function (d) {
      out = out.replace(d[0], function (m) {
        store.push({ t: m.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(), c: d[1], i: d[2] });
        return '\u0001' + (store.length - 1) + '\u0001';
      });
    });
    return out.replace(/\u0001(\d+)\u0001/g, function (_, i) {
      var it = store[+i];
      return '<span class="sbchip">' + chip(it.t, it.c, it.i) + '</span>';
    });
  }

  /* ---------------- Scratch 界面示意 ---------------- */
  function editor() {
    var W = 320, H = 200, s = '';
    s += '<rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="12" fill="#eef3f9" stroke="#cfe3c6" stroke-width="2"/>';
    s += '<rect x="1" y="1" width="' + (W - 2) + '" height="21" rx="11" fill="#4C97FF"/><rect x="1" y="11" width="' + (W - 2) + '" height="11" fill="#4C97FF"/>';
    s += '<text x="11" y="15" font-size="10.5" font-weight="800" fill="#fff" ' + FONT + '>Scratch</text>';
    s += '<circle cx="250" cy="11" r="5.5" fill="#3ddc84"/><circle cx="266" cy="11" r="5.5" fill="#ffbf00"/><circle cx="282" cy="11" r="5.5" fill="#ff5c5c"/>';
    s += '<rect x="7" y="28" width="84" height="164" rx="8" fill="#e4ebf4" stroke="#c6d3e2"/>';
    s += '<text x="13" y="43" font-size="9.5" font-weight="800" fill="#5b7791" ' + FONT + '>积木区</text>';
    [['#4C97FF', '运动'], ['#9966FF', '外观'], ['#FFBF00', '事件'], ['#FFAB19', '控制'], ['#FF8C1A', '变量']].forEach(function (p, i) {
      s += '<rect x="13" y="' + (50 + i * 18) + '" width="70" height="14" rx="4" fill="' + p[0] + '"/>';
      s += '<text x="18" y="' + (60 + i * 18) + '" font-size="8" font-weight="700" fill="#fff" ' + FONT + '>' + p[1] + '</text>';
    });
    s += '<rect x="97" y="28" width="134" height="164" rx="8" fill="#f4f8fc" stroke="#c6d3e2"/>';
    s += '<text x="103" y="43" font-size="9.5" font-weight="800" fill="#5b7791" ' + FONT + '>脚本区</text>';
    s += '<path d="M105 50 h82 a4 4 0 0 1 4 4 v10 h-86 z" fill="#FFBF00"/>';
    s += '<path d="M105 70 h72 a4 4 0 0 1 4 4 v10 h-76 z" fill="#4C97FF"/>';
    s += '<path d="M105 90 h80 a4 4 0 0 1 4 4 v10 h-84 z" fill="#FFAB19"/>';
    s += '<text x="110" y="61" font-size="7.5" font-weight="700" fill="#fff" ' + FONT + '>当 🏳 被点击</text>';
    s += '<text x="110" y="81" font-size="7.5" font-weight="700" fill="#fff" ' + FONT + '>移动 10 步</text>';
    s += '<text x="110" y="101" font-size="7.5" font-weight="700" fill="#fff" ' + FONT + '>重复执行 4 次</text>';
    s += '<rect x="237" y="28" width="76" height="94" rx="8" fill="#ffffff" stroke="#c6d3e2"/>';
    s += '<text x="243" y="43" font-size="9.5" font-weight="800" fill="#5b7791" ' + FONT + '>舞台</text>';
    s += '<path d="M247 98 q11 -26 22 -6 q9 -17 19 6 z" fill="#9ad863"/>';
    s += '<circle cx="290" cy="57" r="6.5" fill="#ffd166"/>';
    s += '<text x="249" y="112" font-size="8" font-weight="700" fill="#8aa27f" ' + FONT + '>小猫在舞台上</text>';
    s += '<rect x="237" y="128" width="76" height="64" rx="8" fill="#e4ebf4" stroke="#c6d3e2"/>';
    s += '<text x="243" y="143" font-size="9.5" font-weight="800" fill="#5b7791" ' + FONT + '>角色</text>';
    s += '<circle cx="251" cy="159" r="9" fill="#ffb060"/><text x="247" y="163" font-size="9">🐱</text>';
    s += '<circle cx="274" cy="159" r="9" fill="#d7e7d0"/><text x="270" y="163" font-size="10" font-weight="800" fill="#4a7a52">+</text>';
    s += '<circle cx="297" cy="159" r="9" fill="#bddfa8"/><text x="294" y="163" font-size="9">B</text>';
    s += '<g transform="translate(142,178)">' + icon('flag') + '</g>';
    s += '<text x="160" y="190" font-size="9" font-weight="800" fill="#4a6b52" ' + FONT + '>点绿旗开始</text>';
    s += '<g transform="translate(238,178)">' + icon('stop') + '</g>';
    s += '<text x="256" y="190" font-size="9" font-weight="800" fill="#a85a5a" ' + FONT + '>红点停止</text>';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }

  return { render: render, block: block, chip: chip, highlight: highlight, editor: editor, icon: icon, colors: C };
})();
