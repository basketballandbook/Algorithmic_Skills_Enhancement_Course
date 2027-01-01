/* ============================================================
   动物形象库
   ------------------------------------------------------------
   ① 五只手绘的（画图篇 1–5 课用，细节最多）
   ② 参数化生成器：耳朵 + 鼻子 + 花纹 + 配色，组合出大量角色
      用法：ANIMALS.fox.svg('happy')  /  renderAnimal('fox','sad')
   ============================================================ */
(function (global) {
  'use strict';

  const INK = '#2c3a2f';

  /* ---------------- 共用零件 ---------------- */
  function eyes(lx, rx, cy, r, mood) {
    if (mood === 'happy') {
      const d1 = `M${lx - r} ${cy + r * 0.45} q${r} ${-r * 1.5} ${r * 2} 0`;
      const d2 = `M${rx - r} ${cy + r * 0.45} q${r} ${-r * 1.5} ${r * 2} 0`;
      return `<path d="${d1}" stroke="${INK}" stroke-width="${r * 0.55}" fill="none" stroke-linecap="round"/>
              <path d="${d2}" stroke="${INK}" stroke-width="${r * 0.55}" fill="none" stroke-linecap="round"/>`;
    }
    return `<circle cx="${lx}" cy="${cy}" r="${r}" fill="${INK}"/>
            <circle cx="${rx}" cy="${cy}" r="${r}" fill="${INK}"/>
            <circle cx="${lx - r * 0.3}" cy="${cy - r * 0.34}" r="${r * 0.36}" fill="#fff"/>
            <circle cx="${rx - r * 0.3}" cy="${cy - r * 0.34}" r="${r * 0.36}" fill="#fff"/>`;
  }
  function brows(lx, rx, cy, r, mood) {
    if (mood !== 'sad') return '';
    return `<path d="M${lx - r} ${cy} l${r * 1.7} ${r * 0.75}" stroke="${INK}" stroke-width="3.6"
              fill="none" stroke-linecap="round"/>
            <path d="M${rx + r} ${cy} l${-r * 1.7} ${r * 0.75}" stroke="${INK}" stroke-width="3.6"
              fill="none" stroke-linecap="round"/>`;
  }
  function mouth(cx, cy, w, mood) {
    if (mood === 'happy') {
      return `<path d="M${cx - w / 2} ${cy} q${w / 2} ${w * 0.66} ${w} 0"
                stroke="${INK}" stroke-width="3.8" fill="none" stroke-linecap="round"/>`;
    }
    if (mood === 'sad') {
      return `<path d="M${cx - w / 2} ${cy + w * 0.34} q${w / 2} ${-w * 0.6} ${w} 0"
                stroke="${INK}" stroke-width="3.8" fill="none" stroke-linecap="round"/>`;
    }
    return `<path d="M${cx - w / 2} ${cy} q${w / 2} ${w * 0.45} ${w} 0"
              stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
  }
  function blush(lx, rx, cy, r) {
    return `<circle cx="${lx}" cy="${cy}" r="${r}" fill="#ff9d9d" opacity=".5"/>
            <circle cx="${rx}" cy="${cy}" r="${r}" fill="#ff9d9d" opacity=".5"/>`;
  }
  function tear(cx, cy) {
    return `<path d="M${cx} ${cy} q-7 11 0 16 q7 -5 0 -16 Z" fill="#7cc7f0" opacity=".95"/>`;
  }
  function sparkle(cx, cy, r) {
    return `<path d="M${cx} ${cy - r} l${r * 0.28} ${r * 0.72} l${r * 0.72} ${r * 0.28}
               l${-r * 0.72} ${r * 0.28} l${-r * 0.28} ${r * 0.72}
               l${-r * 0.28} ${-r * 0.72} l${-r * 0.72} ${-r * 0.28}
               l${r * 0.72} ${-r * 0.28} Z" fill="#ffd93d"/>`;
  }

  /* ============================================================
     ① 五只手绘的
     ============================================================ */
  function turtle(mood) {
    return `
      <ellipse cx="52" cy="150" rx="20" ry="12" fill="#6fbf4a" transform="rotate(-22 52 150)"/>
      <ellipse cx="148" cy="150" rx="20" ry="12" fill="#6fbf4a" transform="rotate(22 148 150)"/>
      <ellipse cx="54" cy="70" rx="17" ry="11" fill="#6fbf4a" transform="rotate(22 54 70)"/>
      <ellipse cx="146" cy="70" rx="17" ry="11" fill="#6fbf4a" transform="rotate(-22 146 70)"/>
      <path d="M100 162 l-9 16 l18 0 Z" fill="#6fbf4a"/>
      <ellipse cx="100" cy="112" rx="64" ry="54" fill="#9ad863" stroke="#4f8f2f" stroke-width="5"/>
      <ellipse cx="100" cy="112" rx="44" ry="36" fill="none" stroke="#4f8f2f" stroke-width="4" opacity=".6"/>
      <g stroke="#4f8f2f" stroke-width="3.5" opacity=".5" stroke-linecap="round">
        <line x1="100" y1="60" x2="100" y2="80"/>
        <line x1="100" y1="144" x2="100" y2="164"/>
        <line x1="48" y1="112" x2="68" y2="112"/>
        <line x1="132" y1="112" x2="152" y2="112"/>
      </g>
      <circle cx="100" cy="44" r="29" fill="#b4e37e" stroke="#4f8f2f" stroke-width="4.5"/>
      ${eyes(89, 111, 40, 6.5, mood)}
      ${brows(89, 111, 27, 8, mood)}
      ${mouth(100, 55, 21, mood)}
      ${blush(76, 124, 52, 5.5)}
      ${mood === 'sad' ? tear(120, 52) : ''}
      ${mood === 'happy' ? sparkle(150, 30, 13) : ''}`;
  }

  function rabbit(mood) {
    return `
      <g transform="rotate(-11 78 52)"><ellipse cx="78" cy="52" rx="17" ry="46" fill="#fff6f8" stroke="#e6c9d2" stroke-width="4"/></g>
      <g transform="rotate(-11 78 52)"><ellipse cx="78" cy="56" rx="8.5" ry="33" fill="#ffc6d6"/></g>
      <g transform="rotate(11 122 52)"><ellipse cx="122" cy="52" rx="17" ry="46" fill="#fff6f8" stroke="#e6c9d2" stroke-width="4"/></g>
      <g transform="rotate(11 122 52)"><ellipse cx="122" cy="56" rx="8.5" ry="33" fill="#ffc6d6"/></g>
      <circle cx="100" cy="112" r="54" fill="#fff6f8" stroke="#e6c9d2" stroke-width="4.5"/>
      ${eyes(79, 121, 104, 8.5, mood)}
      ${brows(79, 121, 88, 10, mood)}
      <path d="M100 118 l-7 6 l7 5 l7 -5 Z" fill="#ff9db4"/>
      <path d="M100 129 v6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      ${mouth(100, 138, 20, mood)}
      ${blush(60, 140, 128, 7)}
      ${mood === 'sad' ? tear(133, 122) : ''}
      ${mood === 'happy' ? sparkle(48, 62, 13) : ''}`;
  }

  function cat(mood) {
    return `
      <path d="M52 74 L62 16 L104 52 Z" fill="#f6a94a" stroke="#c97c1e" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M64 62 L70 34 L92 53 Z" fill="#ffc6cf"/>
      <path d="M148 74 L138 16 L96 52 Z" fill="#f6a94a" stroke="#c97c1e" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M136 62 L130 34 L108 53 Z" fill="#ffc6cf"/>
      <circle cx="100" cy="112" r="54" fill="#f6a94a" stroke="#c97c1e" stroke-width="4.5"/>
      ${eyes(79, 121, 104, 8.5, mood)}
      ${brows(79, 121, 88, 10, mood)}
      <path d="M100 118 l-8 6 l8 5 l8 -5 Z" fill="#e8748c"/>
      <path d="M100 129 v5" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      ${mouth(100, 137, 20, mood)}
      <g stroke="${INK}" stroke-width="2.4" stroke-linecap="round" opacity=".8">
        <line x1="42" y1="118" x2="68" y2="123"/><line x1="40" y1="130" x2="67" y2="131"/>
        <line x1="44" y1="142" x2="68" y2="138"/><line x1="158" y1="118" x2="132" y2="123"/>
        <line x1="160" y1="130" x2="133" y2="131"/><line x1="156" y1="142" x2="132" y2="138"/>
      </g>
      ${blush(58, 142, 126, 6.5)}
      ${mood === 'sad' ? tear(134, 120) : ''}
      ${mood === 'happy' ? sparkle(152, 40, 12) : ''}`;
  }

  function penguin(mood) {
    return `
      <ellipse cx="72" cy="184" rx="20" ry="11" fill="#f0a02c"/>
      <ellipse cx="128" cy="184" rx="20" ry="11" fill="#f0a02c"/>
      <ellipse cx="100" cy="118" rx="60" ry="66" fill="#3d5570" stroke="#28405a" stroke-width="4.5"/>
      <ellipse cx="100" cy="130" rx="41" ry="50" fill="#f7fbfe"/>
      <ellipse cx="40" cy="128" rx="13" ry="30" fill="#3d5570" stroke="#28405a" stroke-width="3.5" transform="rotate(12 40 128)"/>
      <ellipse cx="160" cy="128" rx="13" ry="30" fill="#3d5570" stroke="#28405a" stroke-width="3.5" transform="rotate(-12 160 128)"/>
      ${eyes(82, 118, 84, 8, mood)}
      ${brows(82, 118, 69, 9, mood)}
      <path d="M100 96 l-14 11 l14 9 l14 -9 Z" fill="#f0a02c" stroke="#c97c1e" stroke-width="2.5" stroke-linejoin="round"/>
      ${mouth(100, 132, 18, mood)}
      ${blush(62, 138, 108, 6)}
      ${mood === 'sad' ? tear(130, 98) : ''}
      ${mood === 'happy' ? sparkle(156, 52, 13) : ''}`;
  }

  function panda(mood) {
    return `
      <circle cx="56" cy="58" r="25" fill="#2f3437"/>
      <circle cx="144" cy="58" r="25" fill="#2f3437"/>
      <circle cx="100" cy="110" r="55" fill="#ffffff" stroke="#dad5cc" stroke-width="4.5"/>
      <ellipse cx="77" cy="101" rx="19" ry="23" fill="#2f3437" transform="rotate(-16 77 101)"/>
      <ellipse cx="123" cy="101" rx="19" ry="23" fill="#2f3437" transform="rotate(16 123 101)"/>
      ${eyes(77, 123, 101, 7.5, mood)}
      ${brows(77, 123, 82, 9, mood)}
      <ellipse cx="100" cy="124" rx="9" ry="7" fill="#2f3437"/>
      <path d="M100 131 v5" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      ${mouth(100, 139, 20, mood)}
      ${blush(56, 144, 128, 6.5)}
      ${mood === 'sad' ? tear(138, 116) : ''}
      ${mood === 'happy' ? sparkle(154, 44, 13) : ''}`;
  }

  /* ============================================================
     ② 参数化生成器
     ============================================================ */
  const PAL = {
    fox:    { fur: '#f0912f', belly: '#fff3e2', inner: '#ffc39b', dark: '#a85a12' },
    bear:   { fur: '#a9744f', belly: '#f5e3d5', inner: '#d7a98b', dark: '#6d4629' },
    frog:   { fur: '#7ec24f', belly: '#e9f8cd', inner: '#a9dd7a', dark: '#4d8a2c' },
    duck:   { fur: '#ffd84d', belly: '#fff6cf', inner: '#ffb84d', dark: '#c99a1e' },
    koala:  { fur: '#a8b3bd', belly: '#eef3f6', inner: '#d6dfe6', dark: '#6f7d89' },
    pig:    { fur: '#ffb1c4', belly: '#ffe2ea', inner: '#ff8fae', dark: '#d1748f' },
    owl:    { fur: '#b98a5c', belly: '#f1e2cf', inner: '#e0c3a0', dark: '#7a5533' },
    sheep:  { fur: '#fbfbf7', belly: '#ffffff', inner: '#f0e2d8', dark: '#9a938c' },
    mouse:  { fur: '#c9c5cf', belly: '#f5f4f8', inner: '#f3c4d4', dark: '#807a8c' },
    deer:   { fur: '#d9a25f', belly: '#f8ead7', inner: '#efc79b', dark: '#96632b' },
    seal:   { fur: '#9fb8c9', belly: '#eaf2f7', inner: '#c3d6e2', dark: '#64808f' },
    chick:  { fur: '#ffe066', belly: '#fff7cc', inner: '#ffc93c', dark: '#c9a11e' },
    wolf:   { fur: '#8d9aa8', belly: '#eef2f5', inner: '#c6d1da', dark: '#5d6874' },
    hippo:  { fur: '#b39bd6', belly: '#e9e2f6', inner: '#cbb8e6', dark: '#7c66a3' },
    squir:  { fur: '#d98b4a', belly: '#fbe8d4', inner: '#f0bb8a', dark: '#96562a' },
    tiger:  { fur: '#f2a03c', belly: '#fff0d6', inner: '#ffd0a0', dark: '#b4651a' },
    cow:    { fur: '#f7f7f7', belly: '#ffffff', inner: '#f5c8d2', dark: '#4a4a4a' },
    monkey: { fur: '#b07b4f', belly: '#f6e0c8', inner: '#e8c2a0', dark: '#7a5232' },
    otter:  { fur: '#8a6247', belly: '#f0dcc8', inner: '#c9a184', dark: '#5b3d2a' },
    bee:    { fur: '#ffcf3d', belly: '#fff2bf', inner: '#ffb300', dark: '#3a3a3a' },
    blue:   { fur: '#8fc9e8', belly: '#eaf6fd', inner: '#bfe2f5', dark: '#4b87a8' },
    pink:   { fur: '#f5b8cb', belly: '#ffe8ef', inner: '#ffd0de', dark: '#b87e92' },
    mint:   { fur: '#9fdcbf', belly: '#eafaf2', inner: '#c4eeda', dark: '#5b9b7d' },
    sand:   { fur: '#e8c88f', belly: '#fbf3e2', inner: '#f2ddb8', dark: '#a8863f' },
    lav:    { fur: '#c3b3e8', belly: '#f1ecfb', inner: '#d8ccf2', dark: '#7f6bab' },
    coral:  { fur: '#ff9e80', belly: '#ffe6dc', inner: '#ffc4b0', dark: '#c25a3c' },
    cream:  { fur: '#f7e6c4', belly: '#fffaf0', inner: '#efd9ae', dark: '#b39b6a' },
    steel:  { fur: '#8fa3b8', belly: '#e9eff5', inner: '#c0cfdd', dark: '#566b80' },
    peach:  { fur: '#ffc9a8', belly: '#fff1e6', inner: '#ffdcc4', dark: '#c47d55' },
    sky:    { fur: '#a9d8f5', belly: '#eaf7ff', inner: '#cbe8fa', dark: '#5d94b8' },
    rose:   { fur: '#f2a0b5', belly: '#ffe9ef', inner: '#ffc3d4', dark: '#b0627a' },
    olive:  { fur: '#b3c07a', belly: '#f2f6dc', inner: '#d3dda6', dark: '#7a8542' },
    cocoa:  { fur: '#a87f63', belly: '#f2e2d6', inner: '#cbab93', dark: '#6d4c36' },
    ice:    { fur: '#dff0f7', belly: '#ffffff', inner: '#bfdfeb', dark: '#8aa9b8' },
    gold:   { fur: '#f5cb63', belly: '#fff6d9', inner: '#f7dd94', dark: '#b58f21' },
    plum:   { fur: '#b491c9', belly: '#f0e6f6', inner: '#d0b8e0', dark: '#7a5a90' }
  };

  function ears(type, p, mood) {
    const s = `stroke="${p.dark}" stroke-width="4.5" stroke-linejoin="round"`;
    switch (type) {
      case 'pointy':
        return `<path d="M50 76 L60 14 L106 52 Z" fill="${p.fur}" ${s}/>
                <path d="M63 63 L69 33 L93 53 Z" fill="${p.inner}"/>
                <path d="M150 76 L140 14 L94 52 Z" fill="${p.fur}" ${s}/>
                <path d="M137 63 L131 33 L107 53 Z" fill="${p.inner}"/>`;
      case 'round':
        return `<circle cx="54" cy="56" r="26" fill="${p.fur}" stroke="${p.dark}" stroke-width="4.5"/>
                <circle cx="146" cy="56" r="26" fill="${p.fur}" stroke="${p.dark}" stroke-width="4.5"/>
                <circle cx="54" cy="56" r="13" fill="${p.inner}"/>
                <circle cx="146" cy="56" r="13" fill="${p.inner}"/>`;
      case 'long':
        return `<g transform="rotate(-11 78 52)"><ellipse cx="78" cy="52" rx="17" ry="46" fill="${p.fur}" stroke="${p.dark}" stroke-width="4"/></g>
                <g transform="rotate(-11 78 52)"><ellipse cx="78" cy="56" rx="8.5" ry="33" fill="${p.inner}"/></g>
                <g transform="rotate(11 122 52)"><ellipse cx="122" cy="52" rx="17" ry="46" fill="${p.fur}" stroke="${p.dark}" stroke-width="4"/></g>
                <g transform="rotate(11 122 52)"><ellipse cx="122" cy="56" rx="8.5" ry="33" fill="${p.inner}"/></g>`;
      case 'floppy':
        return `<ellipse cx="44" cy="112" rx="20" ry="42" fill="${p.fur}" stroke="${p.dark}" stroke-width="4.5" transform="rotate(12 44 112)"/>
                <ellipse cx="156" cy="112" rx="20" ry="42" fill="${p.fur}" stroke="${p.dark}" stroke-width="4.5" transform="rotate(-12 156 112)"/>
                <ellipse cx="46" cy="120" rx="10" ry="28" fill="${p.inner}" transform="rotate(12 46 120)"/>
                <ellipse cx="154" cy="120" rx="10" ry="28" fill="${p.inner}" transform="rotate(-12 154 120)"/>`;
      case 'wide':
        return `<circle cx="42" cy="70" r="34" fill="${p.fur}" stroke="${p.dark}" stroke-width="4.5"/>
                <circle cx="158" cy="70" r="34" fill="${p.fur}" stroke="${p.dark}" stroke-width="4.5"/>
                <circle cx="42" cy="70" r="20" fill="${p.inner}"/>
                <circle cx="158" cy="70" r="20" fill="${p.inner}"/>`;
      case 'tuft':
        return `<ellipse cx="64" cy="30" rx="16" ry="12" fill="${p.fur}" transform="rotate(-24 64 30)"/>
                <ellipse cx="136" cy="30" rx="16" ry="12" fill="${p.fur}" transform="rotate(24 136 30)"/>`;
      default:
        return '';
    }
  }

  function nose(kind, p, mood) {
    switch (kind) {
      case 'snout':
        return `<ellipse cx="100" cy="126" rx="26" ry="19" fill="${p.belly}" opacity=".95"/>
                <ellipse cx="100" cy="118" rx="9" ry="6.5" fill="${INK}"/>
                <path d="M100 125 v6" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
                ${mouth(100, 137, 18, mood)}`;
      case 'beak':
        return `<path d="M100 108 l-14 11 l14 9 l14 -9 Z" fill="${p.inner}" stroke="${p.dark}" stroke-width="2.5" stroke-linejoin="round"/>
                ${mouth(100, 138, 16, mood)}`;
      case 'trunk':
        return `<ellipse cx="100" cy="128" rx="22" ry="16" fill="${p.inner}" opacity=".8"/>
                <path d="M100 132 q-4 24 -16 30 q-8 4 -10 -4" stroke="${p.fur}" stroke-width="13"
                      fill="none" stroke-linecap="round"/>
                ${mouth(100, 148, 14, mood)}`;
      case 'round':
      default:
        return `<ellipse cx="100" cy="122" rx="8" ry="6" fill="${INK}"/>
                ${mouth(100, 134, 20, mood)}`;
    }
  }

  function extras(list, p, mood) {
    let out = '';
    (list || []).forEach(x => {
      if (x === 'whiskers') {
        out += `<g stroke="${INK}" stroke-width="2.3" stroke-linecap="round" opacity=".75">
          <line x1="40" y1="118" x2="66" y2="123"/><line x1="38" y1="130" x2="65" y2="131"/>
          <line x1="42" y1="142" x2="66" y2="138"/><line x1="160" y1="118" x2="134" y2="123"/>
          <line x1="162" y1="130" x2="135" y2="131"/><line x1="158" y1="142" x2="134" y2="138"/>
        </g>`;
      } else if (x === 'spots') {
        out += `<g fill="${p.dark}" opacity=".28">
          <ellipse cx="62" cy="86" rx="12" ry="9"/><ellipse cx="140" cy="132" rx="10" ry="8"/>
          <ellipse cx="122" cy="72" rx="8" ry="7"/>
        </g>`;
      } else if (x === 'stripes') {
        out += `<g stroke="${p.dark}" stroke-width="6" stroke-linecap="round" opacity=".42">
          <path d="M62 56 q10 10 8 22"/><path d="M100 46 q4 12 0 22"/><path d="M138 56 q-10 10 -8 22"/>
          <path d="M56 128 q12 6 10 18"/><path d="M144 128 q-12 6 -10 18"/>
        </g>`;
      } else if (x === 'horn') {
        out += `<path d="M92 26 l8 -20 l8 20 Z" fill="#ffe6a8" stroke="#c9a11e" stroke-width="3" stroke-linejoin="round"/>`;
      } else if (x === 'mane') {
        out += `<g fill="${p.inner}" opacity=".95">
          <circle cx="58" cy="86" r="15"/><circle cx="142" cy="86" r="15"/>
          <circle cx="48" cy="128" r="15"/><circle cx="152" cy="128" r="15"/>
          <circle cx="74" cy="52" r="14"/><circle cx="126" cy="52" r="14"/>
        </g>`;
      } else if (x === 'fin') {
        out += `<path d="M100 168 q-16 6 -22 20 q18 4 22 -6 q4 10 22 6 q-6 -14 -22 -20 Z"
                 fill="${p.fur}" stroke="${p.dark}" stroke-width="3.5"/>`;
      }
    });
    return out;
  }

  function generate(cfg, mood) {
    const p = PAL[cfg.pal] || PAL.bear;
    const headR = cfg.headR || 55;
    return `
      ${extras(['mane', 'fin'], p, mood).length && (cfg.extras || []).some(e => e === 'mane' || e === 'fin')
        ? extras((cfg.extras || []).filter(e => e === 'mane' || e === 'fin'), p, mood) : ''}
      ${ears(cfg.ear || 'round', p, mood)}
      <circle cx="100" cy="112" r="${headR}" fill="${p.fur}" stroke="${p.dark}" stroke-width="4.5"/>
      ${(cfg.extras || []).some(e => e === 'stripes' || e === 'spots')
        ? extras((cfg.extras || []).filter(e => e === 'stripes' || e === 'spots'), p, mood) : ''}
      ${eyes(79, 121, 104, 8.5, mood)}
      ${brows(79, 121, 86, 10, mood)}
      ${nose(cfg.nose || 'round', p, mood)}
      ${blush(58, 142, 126, 6.5)}
      ${(cfg.extras || []).some(e => e === 'whiskers') ? extras(['whiskers'], p, mood) : ''}
      ${(cfg.extras || []).some(e => e === 'horn') ? extras(['horn'], p, mood) : ''}
      ${mood === 'sad' ? tear(134, 120) : ''}
      ${mood === 'happy' ? sparkle(152, 40, 12) : ''}`;
  }

  /* ---------------- 登记表 ---------------- */
  const DEFS = [
    /* 五只手绘的 */
    { key: 'turtle', name: '小海龟', draw: turtle },
    { key: 'rabbit', name: '小兔子', draw: rabbit },
    { key: 'cat', name: '小猫咪', draw: cat },
    { key: 'penguin', name: '小企鹅', draw: penguin },
    { key: 'panda', name: '小熊猫', draw: panda },
    /* 生成的 */
    { key: 'fox', name: '小狐狸', cfg: { pal: 'fox', ear: 'pointy', nose: 'snout', extras: ['whiskers'] } },
    { key: 'bear', name: '小熊', cfg: { pal: 'bear', ear: 'round', nose: 'snout' } },
    { key: 'frog', name: '小青蛙', cfg: { pal: 'frog', ear: 'wide', nose: 'round' } },
    { key: 'duck', name: '小鸭子', cfg: { pal: 'duck', ear: 'tuft', nose: 'beak', extras: ['fin'] } },
    { key: 'koala', name: '小考拉', cfg: { pal: 'koala', ear: 'wide', nose: 'round' } },
    { key: 'pig', name: '小猪', cfg: { pal: 'pig', ear: 'tuft', nose: 'snout' } },
    { key: 'owl', name: '小猫头鹰', cfg: { pal: 'owl', ear: 'tuft', nose: 'beak', extras: ['stripes'] } },
    { key: 'sheep', name: '小绵羊', cfg: { pal: 'sheep', ear: 'floppy', nose: 'round', extras: ['mane'] } },
    { key: 'mouse', name: '小老鼠', cfg: { pal: 'mouse', ear: 'round', nose: 'round', extras: ['whiskers'] } },
    { key: 'deer', name: '小鹿', cfg: { pal: 'deer', ear: 'long', nose: 'snout', extras: ['horn'] } },
    { key: 'seal', name: '小海豹', cfg: { pal: 'seal', ear: 'none', nose: 'round', extras: ['fin'] } },
    { key: 'chick', name: '小黄鸡', cfg: { pal: 'chick', ear: 'tuft', nose: 'beak' } },
    { key: 'wolf', name: '小狼', cfg: { pal: 'wolf', ear: 'pointy', nose: 'snout', extras: ['whiskers'] } },
    { key: 'hippo', name: '小河马', cfg: { pal: 'hippo', ear: 'tuft', nose: 'snout' } },
    { key: 'squirrel', name: '小松鼠', cfg: { pal: 'squir', ear: 'tuft', nose: 'round', extras: ['whiskers'] } },
    { key: 'tiger', name: '小老虎', cfg: { pal: 'tiger', ear: 'round', nose: 'snout', extras: ['stripes', 'whiskers'] } },
    { key: 'cow', name: '小奶牛', cfg: { pal: 'cow', ear: 'floppy', nose: 'snout', extras: ['spots', 'horn'] } },
    { key: 'monkey', name: '小猴子', cfg: { pal: 'monkey', ear: 'round', nose: 'snout' } },
    { key: 'otter', name: '小水獭', cfg: { pal: 'otter', ear: 'tuft', nose: 'round', extras: ['whiskers'] } },
    { key: 'bee', name: '小蜜蜂', cfg: { pal: 'bee', ear: 'none', nose: 'round', extras: ['stripes'] } },
    { key: 'snowbear', name: '小白熊', cfg: { pal: 'cow', ear: 'round', nose: 'snout' } },
    { key: 'redpanda', name: '小浣熊', cfg: { pal: 'squir', ear: 'round', nose: 'snout', extras: ['whiskers', 'spots'] } },
    { key: 'alpaca', name: '小羊驼', cfg: { pal: 'sheep', ear: 'long', nose: 'snout', extras: ['mane'] } },
    { key: 'hamster', name: '小仓鼠', cfg: { pal: 'deer', ear: 'round', nose: 'snout', extras: ['whiskers'] } },
    { key: 'bluefox', name: '小蓝狐', cfg: { pal: 'blue', ear: 'pointy', nose: 'snout', extras: ['whiskers'] } },
    { key: 'pinkbear', name: '小粉熊', cfg: { pal: 'pink', ear: 'round', nose: 'snout' } },
    { key: 'mintfrog', name: '小薄荷蛙', cfg: { pal: 'mint', ear: 'wide', nose: 'round' } },
    { key: 'sandcat', name: '小沙猫', cfg: { pal: 'sand', ear: 'pointy', nose: 'snout', extras: ['whiskers'] } },
    { key: 'lavbear', name: '薰衣草熊', cfg: { pal: 'lav', ear: 'round', nose: 'snout' } },
    { key: 'coralfox', name: '小珊瑚狐', cfg: { pal: 'coral', ear: 'pointy', nose: 'snout', extras: ['whiskers'] } },
    { key: 'creamsheep', name: '奶油羊', cfg: { pal: 'cream', ear: 'long', nose: 'snout', extras: ['mane'] } },
    { key: 'steelwolf', name: '小钢狼', cfg: { pal: 'steel', ear: 'pointy', nose: 'snout', extras: ['whiskers'] } },
    { key: 'peachpig', name: '蜜桃猪', cfg: { pal: 'peach', ear: 'tuft', nose: 'snout' } },
    { key: 'lavowl', name: '薰衣草鸮', cfg: { pal: 'lav', ear: 'tuft', nose: 'beak', extras: ['stripes'] } },
    { key: 'sandseal', name: '小沙海豹', cfg: { pal: 'sand', ear: 'none', nose: 'round', extras: ['fin'] } },
    { key: 'skybear', name: '天蓝熊', cfg: { pal: 'sky', ear: 'round', nose: 'snout' } },
    { key: 'rosefox', name: '小玫瑰狐', cfg: { pal: 'rose', ear: 'pointy', nose: 'snout', extras: ['whiskers'] } },
    { key: 'olivefrog', name: '橄榄蛙', cfg: { pal: 'olive', ear: 'wide', nose: 'round' } },
    { key: 'cocoabear', name: '可可熊', cfg: { pal: 'cocoa', ear: 'round', nose: 'snout' } },
    { key: 'icesheep', name: '冰雪羊', cfg: { pal: 'ice', ear: 'long', nose: 'snout', extras: ['mane'] } },
    { key: 'goldchick', name: '小金鸡', cfg: { pal: 'gold', ear: 'tuft', nose: 'beak' } },
    { key: 'plumowl', name: '梅子鸮', cfg: { pal: 'plum', ear: 'tuft', nose: 'beak', extras: ['stripes'] } },
    { key: 'mintmouse', name: '薄荷鼠', cfg: { pal: 'mint', ear: 'round', nose: 'round', extras: ['whiskers'] } },
    { key: 'coralseal', name: '珊瑚海豹', cfg: { pal: 'coral', ear: 'none', nose: 'round', extras: ['fin'] } },
    { key: 'lavrabbit', name: '薰衣草兔', cfg: { pal: 'lav', ear: 'long', nose: 'snout' } },
    { key: 'sandbear', name: '沙沙熊', cfg: { pal: 'sand', ear: 'round', nose: 'snout' } },
    { key: 'iceduck', name: '冰鸭', cfg: { pal: 'ice', ear: 'tuft', nose: 'beak', extras: ['fin'] } },
    { key: 'roseowl', name: '玫瑰鸮', cfg: { pal: 'rose', ear: 'tuft', nose: 'beak', extras: ['stripes'] } },
    { key: 'sunbear', name: '小太阳熊', cfg: { pal: 'gold', ear: 'round', nose: 'snout' } },
    { key: 'mintowl', name: '薄荷鸮', cfg: { pal: 'mint', ear: 'tuft', nose: 'beak', extras: ['stripes'] } },
    { key: 'coralrabbit', name: '珊瑚兔', cfg: { pal: 'coral', ear: 'long', nose: 'snout' } },
    { key: 'plumfox', name: '梅子狐', cfg: { pal: 'plum', ear: 'pointy', nose: 'snout', extras: ['whiskers'] } },
    { key: 'goldbear', name: '小金熊', cfg: { pal: 'gold', ear: 'round', nose: 'snout' } },
    { key: 'mintcat', name: '薄荷猫', cfg: { pal: 'mint', ear: 'pointy', nose: 'snout', extras: ['whiskers'] } },
    { key: 'lavfrog', name: '薰衣草蛙', cfg: { pal: 'lav', ear: 'wide', nose: 'round' } },
    { key: 'sandowl', name: '沙沙鸮', cfg: { pal: 'sand', ear: 'tuft', nose: 'beak', extras: ['stripes'] } }
  ];

  const ANIMALS = {};
  DEFS.forEach(d => {
    ANIMALS[d.key] = {
      key: d.key,
      name: d.name,
      svg: d.draw ? d.draw : (mood => generate(d.cfg, mood))
    };
  });

  const ORDER = DEFS.map(d => d.key);

  /** 返回完整 <svg> 字符串 */
  function render(key, mood, extraClass) {
    const a = ANIMALS[key] || ANIMALS.turtle;
    const inner = a.svg(mood || 'normal');
    return `<svg viewBox="0 0 200 200" class="${extraClass || ''}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  }

  global.ANIMALS = ANIMALS;
  global.ANIMAL_ORDER = ORDER;
  global.renderAnimal = render;

})(window);
