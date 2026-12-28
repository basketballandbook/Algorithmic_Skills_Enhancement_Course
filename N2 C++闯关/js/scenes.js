/* ============================================================
   js/scenes.js  ——  每关一套「背景 + 机械小伙伴」
   每一关换一个场景：小火车 / 挖掘机 / 热气球 / 潜水艇
   全部是手写 SVG，没有图片文件，离线也能用、放大不糊
   ============================================================ */

const SCENES = {

/* ---------------------------------------------------------------- 首页：车间 */
home:{
  name:'车间',
  accent:'#3f7cae', accentD:'#2c5c86', accentL:'#eaf2f8',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="hSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#dcecf7"/><stop offset="60%" stop-color="#eef6fb"/>
        <stop offset="100%" stop-color="#f7fbfd"/>
      </linearGradient>
      <pattern id="hGrid" width="60" height="60" patternUnits="userSpaceOnUse">
        <path d="M60 0 H0 V60" fill="none" stroke="#cfe0ec" stroke-width="1.4"/>
      </pattern>
      <linearGradient id="hGear" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#c3d8e6"/><stop offset="100%" stop-color="#a8c4d6"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#hSky)"/>
    <rect width="1200" height="700" fill="url(#hGrid)" opacity=".55"/>

    <!-- 齿轮（装饰） -->
    <g class="gear g1" fill="url(#hGear)" opacity=".55">
      <circle cx="120" cy="120" r="52"/>
      <g stroke="url(#hGear)" stroke-width="16" stroke-linecap="round">
        <line x1="120" y1="44" x2="120" y2="72"/><line x1="120" y1="168" x2="120" y2="196"/>
        <line x1="44" y1="120" x2="72" y2="120"/><line x1="168" y1="120" x2="196" y2="120"/>
        <line x1="66" y1="66" x2="86" y2="86"/><line x1="174" y1="174" x2="154" y2="154"/>
        <line x1="174" y1="66" x2="154" y2="86"/><line x1="66" y1="174" x2="86" y2="154"/>
      </g>
      <circle cx="120" cy="120" r="22" fill="#f7fbfd"/>
    </g>
    <g class="gear g2" fill="url(#hGear)" opacity=".4">
      <circle cx="1080" cy="540" r="64"/>
      <g stroke="url(#hGear)" stroke-width="18" stroke-linecap="round">
        <line x1="1080" y1="450" x2="1080" y2="484"/><line x1="1080" y1="596" x2="1080" y2="630"/>
        <line x1="990" y1="540" x2="1024" y2="540"/><line x1="1136" y1="540" x2="1170" y2="540"/>
        <line x1="1016" y1="476" x2="1042" y2="502"/><line x1="1144" y1="604" x2="1118" y2="578"/>
      </g>
      <circle cx="1080" cy="540" r="28" fill="#f7fbfd"/>
    </g>
    <g class="gear g3" fill="url(#hGear)" opacity=".3">
      <circle cx="980" cy="120" r="26"/>
      <circle cx="980" cy="120" r="10" fill="#f7fbfd"/>
    </g>

    <!-- 工作台 -->
    <path d="M0 622 Q300 596 600 614 T1200 606 V700 H0 Z" fill="#c9dcea" opacity=".85"/>
    <path d="M0 664 Q360 644 720 660 T1200 654 V700 H0 Z" fill="#b6cfe0" opacity=".8"/>

    <!-- 铆钉带 -->
    <g fill="#a8c4d6" opacity=".85">
      <circle cx="60" cy="636" r="6"/><circle cx="180" cy="630" r="6"/><circle cx="300" cy="626" r="6"/>
      <circle cx="900" cy="620" r="6"/><circle cx="1020" cy="618" r="6"/><circle cx="1140" cy="616" r="6"/>
    </g>
  </svg>`,
  pal:''
},

/* ---------------------------------------------------------------- 小火车 */
train:{
  name:'小火车',
  accent:'#e0663a', accentD:'#b8441f', accentL:'#fdeee8',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="tSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#86c6ee"/><stop offset="58%" stop-color="#c9e9fa"/>
        <stop offset="100%" stop-color="#eef9ff"/>
      </linearGradient>
      <linearGradient id="tHill1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#a8dd8c"/><stop offset="100%" stop-color="#79c264"/>
      </linearGradient>
      <linearGradient id="tHill2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#84cb74"/><stop offset="100%" stop-color="#55a445"/>
      </linearGradient>
      <linearGradient id="tGrass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8fd275"/><stop offset="100%" stop-color="#4e9a3c"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#tSky)"/>

    <g class="rays" opacity=".5">
      <g stroke="#ffe066" stroke-width="7" stroke-linecap="round">
        <line x1="1070" y1="60" x2="1070" y2="88"/><line x1="1070" y1="150" x2="1070" y2="178"/>
        <line x1="1010" y1="120" x2="1038" y2="120"/><line x1="1102" y1="120" x2="1130" y2="120"/>
        <line x1="1028" y1="78" x2="1048" y2="58"/><line x1="1092" y1="162" x2="1112" y2="182"/>
        <line x1="1112" y1="78" x2="1092" y2="58"/><line x1="1048" y1="162" x2="1028" y2="182"/>
      </g>
    </g>
    <circle cx="1070" cy="120" r="52" fill="#ffd93d"/><circle cx="1070" cy="120" r="40" fill="#ffe873"/>

    <g class="cloud" opacity=".92">
      <ellipse cx="130" cy="104" rx="56" ry="32" fill="#fff"/>
      <ellipse cx="184" cy="112" rx="42" ry="26" fill="#fff"/>
      <ellipse cx="82"  cy="116" rx="38" ry="23" fill="#fff"/>
      <ellipse cx="138" cy="80"  rx="38" ry="28" fill="#fff"/>
    </g>
    <g class="cloud c2" opacity=".78">
      <ellipse cx="340" cy="190" rx="44" ry="25" fill="#fff"/>
      <ellipse cx="382" cy="196" rx="32" ry="20" fill="#fff"/>
      <ellipse cx="304" cy="198" rx="28" ry="18" fill="#fff"/>
    </g>

    <path d="M0 470 Q170 372 340 456 T690 452 T1040 464 T1200 444 V700 H0 Z" fill="url(#tHill1)" opacity=".92"/>
    <path d="M0 528 Q210 442 430 512 T830 508 T1200 516 V700 H0 Z" fill="url(#tHill2)"/>
    <path d="M0 604 Q300 566 600 592 T1200 584 V700 H0 Z" fill="url(#tGrass)"/>

    <!-- 铁轨 -->
    <rect x="0" y="600" width="1200" height="100" fill="#c2ad8f"/>
    <line x1="0" y1="648" x2="1200" y2="648" stroke="#9c876b" stroke-width="16" stroke-dasharray="12 26"/>
    <line x1="0" y1="614" x2="1200" y2="614" stroke="#6d7b86" stroke-width="8"/>
    <line x1="0" y1="674" x2="1200" y2="674" stroke="#6d7b86" stroke-width="8"/>
    <line x1="0" y1="611" x2="1200" y2="611" stroke="#a9b6bf" stroke-width="2.5"/>

    <!-- 树（两侧，避开中间卡片） -->
    <g>
      <rect x="86" y="514" width="16" height="76" rx="5" fill="#8a6a48"/>
      <circle cx="94" cy="492" r="46" fill="#5aa848"/><circle cx="70" cy="508" r="30" fill="#65b551"/>
      <circle cx="120" cy="510" r="28" fill="#65b551"/>
      <rect x="1096" y="520" width="15" height="70" rx="5" fill="#8a6a48"/>
      <circle cx="1103" cy="496" r="42" fill="#5aa848"/><circle cx="1128" cy="512" r="26" fill="#65b551"/>
      <circle cx="1078" cy="512" r="26" fill="#65b551"/>
    </g>

    <!-- 草丛小花 -->
    <g stroke="#3f8a2f" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75">
      <path d="M210 588 q6 -22 14 -30"/><path d="M224 588 q2 -18 11 -25"/>
      <path d="M700 596 q6 -22 14 -30"/><path d="M714 596 q2 -18 11 -25"/>
      <path d="M980 600 q6 -22 14 -30"/>
    </g>
    <g>
      <circle cx="470" cy="576" r="6" fill="#ffb3c8"/><circle cx="470" cy="576" r="2.6" fill="#ffe066"/>
      <circle cx="620" cy="586" r="6" fill="#fff3a0"/><circle cx="620" cy="586" r="2.6" fill="#ffb3c8"/>
      <circle cx="860" cy="580" r="6" fill="#c8b3ff"/><circle cx="860" cy="580" r="2.6" fill="#fff"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 210">
    <g class="body">
      <ellipse cx="100" cy="196" rx="72" ry="10" fill="#000" opacity=".14"/>
      <!-- 烟 -->
      <g opacity=".75">
        <circle class="smoke" cx="100" cy="40" r="9" fill="#fff"/>
        <circle class="smoke s2" cx="112" cy="28" r="12" fill="#fff"/>
        <circle class="smoke s3" cx="128" cy="16" r="8" fill="#fff"/>
      </g>
      <!-- 烟囱 -->
      <rect x="92" y="50" width="16" height="30" rx="4" fill="#4a5a66"/>
      <rect x="85" y="44" width="30" height="10" rx="4" fill="#5f7180"/>
      <!-- 车顶 -->
      <rect x="38" y="78" width="124" height="18" rx="9" fill="#b8441f"/>
      <circle cx="100" cy="70" r="8" fill="#ffe082" stroke="#b8441f" stroke-width="3"/>
      <!-- 车身 -->
      <rect x="34" y="92" width="132" height="72" rx="16" fill="#e0663a"/>
      <rect x="34" y="92" width="132" height="16" rx="8" fill="#f2906c"/>
      <!-- 锅炉正面：脸 -->
      <circle cx="100" cy="126" r="33" fill="#f7a887" stroke="#b8441f" stroke-width="4"/>
      <ellipse cx="89" cy="120" rx="6" ry="7" fill="#22303c"/>
      <ellipse cx="111" cy="120" rx="6" ry="7" fill="#22303c"/>
      <circle cx="91" cy="117" r="2" fill="#fff"/><circle cx="113" cy="117" r="2" fill="#fff"/>
      <path class="m-mouth" d="M90 138 q10 8 20 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="79" cy="134" r="4.5" fill="#fff" opacity=".5"/>
      <circle cx="121" cy="134" r="4.5" fill="#fff" opacity=".5"/>
      <!-- 排障器 -->
      <path d="M44 166 h112 l12 18 h-136 Z" fill="#7e8c96"/>
      <!-- 轮子 -->
      <circle cx="62" cy="176" r="19" fill="#3b4750"/><circle cx="62" cy="176" r="7" fill="#93a7b4"/>
      <circle cx="138" cy="176" r="19" fill="#3b4750"/><circle cx="138" cy="176" r="7" fill="#93a7b4"/>
      <!-- 侧灯 -->
      <circle cx="40" cy="112" r="5" fill="#ffe082" opacity=".9"/>
      <circle cx="160" cy="112" r="5" fill="#ffe082" opacity=".9"/>
    </g>
  </svg>`
},

/* ---------------------------------------------------------------- 挖掘机 */
digger:{
  name:'挖掘机',
  accent:'#c9871a', accentD:'#9c6410', accentL:'#fdf3e2',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="dSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffd9a8"/><stop offset="60%" stop-color="#ffeccb"/>
        <stop offset="100%" stop-color="#fff8e6"/>
      </linearGradient>
      <linearGradient id="dSand" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#eed6a4"/><stop offset="100%" stop-color="#d9b87c"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#dSky)"/>
    <circle cx="200" cy="150" r="66" fill="#ffcf6b" opacity=".95"/>
    <circle cx="200" cy="150" r="50" fill="#ffe49b"/>

    <!-- 远处塔吊剪影 -->
    <g stroke="#b98f5e" stroke-width="7" fill="none" opacity=".65" stroke-linecap="round">
      <line x1="1042" y1="560" x2="1042" y2="236"/>
      <line x1="1042" y1="236" x2="1176" y2="236"/>
      <line x1="1042" y1="282" x2="1120" y2="236"/>
      <line x1="1010" y1="560" x2="1074" y2="560"/>
      <line x1="1030" y1="268" x2="1030" y2="560"/>
      <line x1="1092" y1="236" x2="1092" y2="300"/>
    </g>
    <rect x="1082" y="300" width="20" height="16" rx="3" fill="#b98f5e" opacity=".7"/>

    <!-- 地面 -->
    <path d="M0 588 Q300 548 600 576 T1200 566 V700 H0 Z" fill="url(#dSand)"/>
    <path d="M0 636 Q340 610 700 632 T1200 622 V700 H0 Z" fill="#cfae74" opacity=".85"/>

    <!-- 土堆 -->
    <path d="M60 640 q90 -86 190 -8 q-96 34 -190 8 Z" fill="#c19355"/>
    <path d="M980 646 q76 -66 150 -6 q-76 26 -150 6 Z" fill="#c19355"/>
    <!-- 石子 -->
    <g fill="#b08b52" opacity=".8">
      <ellipse cx="330" cy="660" rx="16" ry="8"/><ellipse cx="368" cy="668" rx="10" ry="6"/>
      <ellipse cx="880" cy="666" rx="14" ry="7"/>
    </g>

    <!-- 围栏 -->
    <g stroke="#a8794a" stroke-width="9" stroke-linecap="round" opacity=".8">
      <line x1="0" y1="560" x2="1200" y2="560"/>
      <line x1="0" y1="596" x2="1200" y2="596"/>
    </g>
    <g stroke="#8a6138" stroke-width="11" stroke-linecap="round" opacity=".75">
      <line x1="60" y1="530" x2="60" y2="632"/><line x1="300" y1="530" x2="300" y2="632"/>
      <line x1="540" y1="530" x2="540" y2="632"/><line x1="780" y1="530" x2="780" y2="632"/>
      <line x1="1020" y1="530" x2="1020" y2="632"/><line x1="1180" y1="530" x2="1180" y2="632"/>
    </g>

    <!-- 远处小房子 -->
    <g opacity=".55">
      <rect x="700" y="486" width="86" height="60" fill="#e7cfa6"/>
      <path d="M692 486 l50 -40 l50 40 Z" fill="#c08a5a"/>
      <rect x="730" y="512" width="22" height="34" fill="#a8794a"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 210">
    <g class="body">
      <ellipse cx="100" cy="198" rx="74" ry="9" fill="#000" opacity=".14"/>
      <!-- 履带 -->
      <rect x="24" y="156" width="152" height="34" rx="17" fill="#3f4a52"/>
      <circle cx="46" cy="173" r="10" fill="#8b9aa6"/><circle cx="80" cy="173" r="10" fill="#8b9aa6"/>
      <circle cx="120" cy="173" r="10" fill="#8b9aa6"/><circle cx="154" cy="173" r="10" fill="#8b9aa6"/>
      <!-- 车身 -->
      <rect x="40" y="102" width="112" height="58" rx="14" fill="#f2b134"/>
      <rect x="40" y="102" width="112" height="12" rx="6" fill="#ffc85c"/>
      <!-- 大臂 + 小臂 -->
      <path d="M148 128 L182 84" stroke="#3f4a52" stroke-width="13" stroke-linecap="round"/>
      <path d="M182 84 L168 140" stroke="#3f4a52" stroke-width="12" stroke-linecap="round"/>
      <circle cx="182" cy="84" r="7" fill="#8b9aa6"/>
      <!-- 铲斗 -->
      <path d="M154 140 h30 l8 24 h-40 Z" fill="#8b9aa6" stroke="#5c6b76" stroke-width="3" stroke-linejoin="round"/>
      <path d="M152 164 h44" stroke="#5c6b76" stroke-width="4" stroke-linecap="round"/>
      <!-- 驾驶室：脸 -->
      <rect x="56" y="58" width="86" height="50" rx="13" fill="#ffd166" stroke="#c98a12" stroke-width="3.5"/>
      <ellipse cx="84" cy="80" rx="6" ry="7" fill="#22303c"/>
      <ellipse cx="114" cy="80" rx="6" ry="7" fill="#22303c"/>
      <circle cx="86" cy="77" r="2" fill="#fff"/><circle cx="116" cy="77" r="2" fill="#fff"/>
      <path class="m-mouth" d="M86 96 q14 9 28 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="70" cy="92" r="4.5" fill="#ff9d6b" opacity=".55"/>
      <circle cx="128" cy="92" r="4.5" fill="#ff9d6b" opacity=".55"/>
      <!-- 排气管 -->
      <rect x="46" y="40" width="9" height="24" rx="3" fill="#5c6b76"/>
      <circle class="smoke" cx="50" cy="34" r="7" fill="#fff" opacity=".8"/>
      <circle class="smoke s2" cx="60" cy="24" r="9" fill="#fff" opacity=".6"/>
      <!-- 小旗 -->
      <line x1="140" y1="58" x2="140" y2="34" stroke="#5c6b76" stroke-width="4"/>
      <path d="M140 34 l24 8 l-24 8 Z" fill="#e0663a"/>
    </g>
  </svg>`
},

/* ---------------------------------------------------------------- 热气球 */
balloon:{
  name:'热气球',
  accent:'#d9527a', accentD:'#b03a5c', accentL:'#fdeef2',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="bSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7cc4ef"/><stop offset="55%" stop-color="#cfe6fb"/>
        <stop offset="100%" stop-color="#ffe2cf"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#bSky)"/>

    <!-- 太阳 -->
    <circle cx="960" cy="170" r="70" fill="#ffd7a0" opacity=".55"/>
    <circle cx="960" cy="170" r="48" fill="#ffe7bd"/>

    <!-- 远处小鸟 -->
    <g stroke="#5b7b90" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".6">
      <path d="M250 150 q10 -9 20 0 q10 -9 20 0"/>
      <path d="M312 118 q7 -7 14 0 q7 -7 14 0"/>
      <path d="M860 96 q8 -8 16 0 q8 -8 16 0"/>
    </g>

    <!-- 云海 -->
    <g fill="#fff" opacity=".95">
      <ellipse cx="240" cy="586" rx="180" ry="70"/>
      <ellipse cx="470" cy="608" rx="210" ry="62"/>
      <ellipse cx="760" cy="590" rx="200" ry="72"/>
      <ellipse cx="1020" cy="612" rx="180" ry="58"/>
    </g>
    <g fill="#fff" opacity=".8">
      <ellipse cx="120" cy="646" rx="200" ry="56"/>
      <ellipse cx="620" cy="656" rx="260" ry="50"/>
      <ellipse cx="1080" cy="650" rx="180" ry="46"/>
    </g>
    <g fill="#e9f4fd" opacity=".9">
      <ellipse cx="350" cy="676" rx="300" ry="42"/>
      <ellipse cx="900" cy="684" rx="320" ry="40"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 220">
    <g class="body">
      <ellipse cx="100" cy="206" rx="46" ry="8" fill="#000" opacity=".12"/>
      <!-- 气球主体 -->
      <path d="M100 14 C 56 14 30 54 30 96 C 30 138 64 166 100 176 C 136 166 170 138 170 96 C 170 54 144 14 100 14 Z"
            fill="#e8607e"/>
      <path d="M100 14 C 78 14 62 54 62 96 C 62 138 82 166 100 176 C 100 130 100 60 100 14 Z" fill="#f4839c"/>
      <path d="M100 14 C 122 14 138 54 138 96 C 138 138 118 166 100 176 Z" fill="#ffd166" opacity=".92"/>
      <!-- 脸 -->
      <ellipse cx="84" cy="88" rx="6.5" ry="8" fill="#3b2430"/>
      <ellipse cx="116" cy="88" rx="6.5" ry="8" fill="#3b2430"/>
      <circle cx="86" cy="85" r="2.2" fill="#fff"/><circle cx="118" cy="85" r="2.2" fill="#fff"/>
      <path class="m-mouth" d="M88 108 q12 10 24 0" stroke="#3b2430" stroke-width="3.6" fill="none" stroke-linecap="round"/>
      <circle cx="72" cy="104" r="5" fill="#fff" opacity=".55"/>
      <circle cx="128" cy="104" r="5" fill="#fff" opacity=".55"/>
      <!-- 吊绳 -->
      <line x1="72" y1="160" x2="80" y2="186" stroke="#8a6138" stroke-width="3"/>
      <line x1="128" y1="160" x2="120" y2="186" stroke="#8a6138" stroke-width="3"/>
      <line x1="100" y1="176" x2="100" y2="186" stroke="#8a6138" stroke-width="3"/>
      <!-- 燃烧器火焰 -->
      <g opacity=".95">
        <path class="flame" d="M100 182 q-7 -12 0 -18 q7 6 0 18 Z" fill="#ffb347"/>
        <path class="flame f2" d="M100 180 q-4 -8 0 -12 q4 4 0 12 Z" fill="#ffe066"/>
      </g>
      <!-- 吊篮 -->
      <rect x="74" y="186" width="52" height="26" rx="6" fill="#b9793f"/>
      <path d="M74 192 h52" stroke="#9c6232" stroke-width="3"/>
      <path d="M74 200 h52" stroke="#9c6232" stroke-width="3"/>
    </g>
  </svg>`
},

/* ---------------------------------------------------------------- 潜水艇 */
sub:{
  name:'潜水艇',
  accent:'#1f8fb5', accentD:'#14678a', accentL:'#e8f5fa',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="sSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0a3550"/><stop offset="45%" stop-color="#0d5578"/>
        <stop offset="100%" stop-color="#0b6b8c"/>
      </linearGradient>
      <linearGradient id="sRay" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#bff0ff" stop-opacity=".22"/>
        <stop offset="100%" stop-color="#bff0ff" stop-opacity="0"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#sSea)"/>

    <!-- 光柱 -->
    <g fill="url(#sRay)">
      <polygon points="120,0 240,0 420,700 240,700"/>
      <polygon points="520,0 600,0 700,700 570,700"/>
      <polygon points="880,0 960,0 1080,700 950,700"/>
    </g>

    <!-- 气泡 -->
    <g fill="#cdeefc" opacity=".5">
      <circle class="bub" cx="260" cy="600" r="7"/>
      <circle class="bub b2" cx="330" cy="660" r="10"/>
      <circle class="bub b3" cx="840" cy="640" r="6"/>
      <circle class="bub b4" cx="960" cy="620" r="9"/>
      <circle class="bub b2" cx="1080" cy="660" r="5"/>
      <circle class="bub b3" cx="180" cy="660" r="4"/>
    </g>

    <!-- 远处小鱼 -->
    <g fill="#9fd6e8" opacity=".45">
      <path d="M700 220 q14 -9 28 0 q-14 9 -28 0 Z"/>
      <path d="M700 220 l-10 -7 v14 Z"/>
      <path d="M780 268 q12 -8 24 0 q-12 8 -24 0 Z"/>
      <path d="M780 268 l-9 -6 v12 Z"/>
    </g>

    <!-- 海底沙地 -->
    <path d="M0 618 q220 -46 470 -16 q260 30 500 4 q140 -16 230 -2 V700 H0 Z" fill="#cbb98d"/>
    <path d="M0 660 q300 -34 620 -8 q300 24 580 -6 V700 H0 Z" fill="#b9a578" opacity=".85"/>

    <!-- 海草 -->
    <g fill="none" stroke="#2f9c74" stroke-width="13" stroke-linecap="round">
      <path class="weed"    d="M150 690 q-22 -60 6 -112 q22 -40 -4 -74"/>
      <path class="weed w2" d="M205 696 q18 -52 -6 -96 q-18 -34 8 -62"/>
      <path class="weed w3" d="M1030 692 q-20 -56 8 -104 q20 -36 -6 -66"/>
      <path class="weed w2" d="M1090 696 q16 -46 -4 -86"/>
    </g>
    <!-- 石头 -->
    <g fill="#8f7f5c" opacity=".8">
      <ellipse cx="420" cy="676" rx="26" ry="13"/><ellipse cx="466" cy="684" rx="15" ry="8"/>
      <ellipse cx="880" cy="680" rx="22" ry="11"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 200">
    <g class="body">
      <ellipse cx="100" cy="188" rx="66" ry="8" fill="#000" opacity=".16"/>
      <!-- 螺旋桨 -->
      <g opacity=".9">
        <rect x="8" y="112" width="22" height="8" rx="4" fill="#8b9aa6"/>
        <ellipse cx="10" cy="116" rx="5" ry="17" fill="#b8c6d0"/>
      </g>
      <!-- 艇身 -->
      <ellipse cx="102" cy="116" rx="76" ry="44" fill="#f2c744" stroke="#b98a12" stroke-width="4"/>
      <path d="M40 96 q62 -22 124 0" stroke="#ffe082" stroke-width="6" fill="none" opacity=".7"/>
      <!-- 指挥塔 -->
      <rect x="78" y="56" width="48" height="28" rx="9" fill="#f2c744" stroke="#b98a12" stroke-width="4"/>
      <!-- 潜望镜 -->
      <path d="M102 56 v-22 h16" stroke="#8b9aa6" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="118" cy="34" r="5" fill="#8b9aa6"/>
      <!-- 探照灯 -->
      <circle cx="176" cy="110" r="7" fill="#fff6c8"/>
      <path d="M182 110 l22 -12 v24 Z" fill="#fff6c8" opacity=".45"/>
      <!-- 舷窗：脸 -->
      <circle cx="100" cy="116" r="33" fill="#d7f0fb" stroke="#8b9aa6" stroke-width="5"/>
      <circle cx="100" cy="116" r="27" fill="#eaf8ff"/>
      <ellipse cx="89" cy="110" rx="6" ry="7" fill="#22303c"/>
      <ellipse cx="111" cy="110" rx="6" ry="7" fill="#22303c"/>
      <circle cx="91" cy="107" r="2" fill="#fff"/><circle cx="113" cy="107" r="2" fill="#fff"/>
      <path class="m-mouth" d="M90 128 q10 8 20 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <!-- 铆钉 -->
      <g fill="#b98a12" opacity=".8">
        <circle cx="52" cy="132" r="3"/><circle cx="70" cy="150" r="3"/><circle cx="140" cy="150" r="3"/>
        <circle cx="160" cy="130" r="3"/>
      </g>
      <!-- 小气泡 -->
      <circle class="smoke" cx="128" cy="44" r="5" fill="#dff4ff" opacity=".85"/>
      <circle class="smoke s2" cx="138" cy="30" r="7" fill="#dff4ff" opacity=".6"/>
    </g>
  </svg>`
}

};
