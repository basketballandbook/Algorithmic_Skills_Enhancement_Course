/* ============================================================
   js/scenes_extra2.js  ——  第 12–17 课的场景
   12 有轨电车 · 城市夜晚   13 消防车 · 街道白天   14 高铁 · 郊外白天
   15 直升机  · 天空        16 集装箱卡车 · 港口    17 火箭 · 太空
   全部是手写 SVG，没有图片文件；动态只用 style.css 里已有的类
   （cloud / rays / gear / smoke / flame / bub / weed），不新造动画名
   ============================================================ */

Object.assign(SCENES, {

/* ---------------------------------------------------------------- 12 有轨电车 · 城市夜晚 */
tram:{
  name:'有轨电车',
  accent:'#d24a8a', accentD:'#a1306a', accentL:'#fdeef5',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="tramSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#080f28"/><stop offset="48%" stop-color="#152549"/>
        <stop offset="100%" stop-color="#3d4c74"/>
      </linearGradient>
      <linearGradient id="tramRoad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2b3452"/><stop offset="100%" stop-color="#111726"/>
      </linearGradient>
      <radialGradient id="tramHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ff8fc4" stop-opacity=".42"/>
        <stop offset="100%" stop-color="#ff8fc4" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="tramLamp" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffe9b0" stop-opacity=".8"/>
        <stop offset="100%" stop-color="#ffe9b0" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#tramSky)"/>

    <!-- 星星 -->
    <g fill="#dce6ff">
      <circle cx="66" cy="58" r="2.2" opacity=".8"/><circle cx="182" cy="96" r="1.6" opacity=".55"/>
      <circle cx="302" cy="52" r="1.8" opacity=".5"/><circle cx="430" cy="104" r="1.5" opacity=".4"/>
      <circle cx="596" cy="62" r="1.9" opacity=".45"/><circle cx="762" cy="100" r="1.6" opacity=".4"/>
      <circle cx="900" cy="58" r="1.8" opacity=".5"/><circle cx="1042" cy="92" r="2" opacity=".6"/>
      <circle cx="1170" cy="46" r="1.7" opacity=".7"/><circle cx="488" cy="152" r="1.4" opacity=".35"/>
      <circle cx="682" cy="172" r="1.3" opacity=".3"/><circle cx="952" cy="150" r="1.4" opacity=".32"/>
    </g>
    <!-- 月牙 -->
    <path d="M1128 82 a32 32 0 1 0 20 54 a40 40 0 1 1 -20 -54 Z" fill="#f6f2da" opacity=".82"/>

    <!-- 霓虹光晕 -->
    <ellipse cx="110" cy="470" rx="220" ry="180" fill="url(#tramHalo)"/>
    <ellipse cx="1110" cy="430" rx="200" ry="160" fill="url(#tramHalo)" opacity=".7"/>

    <!-- 远景楼群剪影 -->
    <g fill="#1a2444">
      <rect x="0" y="418" width="92" height="182"/><rect x="92" y="462" width="66" height="138"/>
      <rect x="158" y="396" width="54" height="204"/><rect x="212" y="470" width="88" height="130"/>
      <rect x="300" y="440" width="60" height="160"/><rect x="360" y="486" width="104" height="114"/>
      <rect x="464" y="452" width="72" height="148"/><rect x="536" y="492" width="120" height="108"/>
      <rect x="656" y="446" width="64" height="154"/><rect x="720" y="478" width="96" height="122"/>
      <rect x="816" y="428" width="58" height="172"/><rect x="874" y="470" width="84" height="130"/>
      <rect x="958" y="440" width="66" height="160"/><rect x="1024" y="404" width="72" height="196"/>
      <rect x="1096" y="452" width="104" height="148"/>
    </g>
    <!-- 窗里的灯（只放两侧，中间留给卡片） -->
    <g fill="#ffd98a" opacity=".7">
      <rect x="18" y="440" width="7" height="10"/><rect x="44" y="440" width="7" height="10"/>
      <rect x="18" y="468" width="7" height="10"/><rect x="66" y="468" width="7" height="10"/>
      <rect x="44" y="496" width="7" height="10"/><rect x="18" y="524" width="7" height="10"/>
      <rect x="1076" y="476" width="7" height="10"/><rect x="1104" y="476" width="7" height="10"/>
      <rect x="1132" y="504" width="7" height="10"/><rect x="1160" y="476" width="7" height="10"/>
      <rect x="1104" y="532" width="7" height="10"/><rect x="1160" y="532" width="7" height="10"/>
    </g>
    <!-- 霓虹招牌 -->
    <g opacity=".92">
      <rect x="112" y="466" width="11" height="74" rx="5.5" fill="#ff6fae"/>
      <rect x="128" y="488" width="11" height="52" rx="5.5" fill="#6fe0ff"/>
      <circle cx="117" cy="554" r="5" fill="#ff6fae" opacity=".7"/>
      <rect x="1062" y="452" width="11" height="64" rx="5.5" fill="#8affc1"/>
      <rect x="1078" y="474" width="11" height="42" rx="5.5" fill="#ffd166"/>
    </g>

    <!-- 电车线网 -->
    <g stroke="#8a98b8" stroke-width="2.6" fill="none" opacity=".5">
      <path d="M0 96 Q300 118 600 100 T1200 92"/>
      <path d="M0 118 Q300 140 600 122 T1200 114"/>
    </g>
    <g stroke="#5f6d8c" stroke-width="4" opacity=".45">
      <line x1="38" y1="104" x2="38" y2="622"/><line x1="1162" y1="104" x2="1162" y2="622"/>
      <line x1="12" y1="112" x2="66" y2="112"/><line x1="1134" y1="112" x2="1188" y2="112"/>
    </g>
    <!-- 路灯 -->
    <g>
      <line x1="1162" y1="428" x2="1128" y2="428" stroke="#3c4664" stroke-width="6" stroke-linecap="round"/>
      <circle cx="1126" cy="430" r="8" fill="#ffe9b0"/>
      <circle cx="1126" cy="430" r="34" fill="url(#tramLamp)"/>
    </g>

    <!-- 湿路面 + 霓虹倒影 -->
    <rect x="0" y="600" width="1200" height="100" fill="url(#tramRoad)"/>
    <line x1="0" y1="600" x2="1200" y2="600" stroke="#46537a" stroke-width="3"/>
    <g opacity=".45">
      <rect x="58" y="610" width="10" height="66" rx="5" fill="#ff6fae"/>
      <rect x="96" y="624" width="7" height="52" rx="3.5" fill="#6fe0ff"/>
      <rect x="150" y="614" width="9" height="58" rx="4.5" fill="#ffd166"/>
      <rect x="1074" y="618" width="9" height="56" rx="4.5" fill="#8affc1"/>
      <rect x="1112" y="608" width="11" height="70" rx="5.5" fill="#ff6fae"/>
      <rect x="1150" y="626" width="7" height="48" rx="3.5" fill="#ffe9b0"/>
      <rect x="236" y="652" width="46" height="5" rx="2.5" fill="#7f8fb8"/>
      <rect x="862" y="664" width="52" height="5" rx="2.5" fill="#7f8fb8"/>
    </g>
    <!-- 轨道 -->
    <g stroke="#aab6cf" stroke-width="4" opacity=".5">
      <line x1="0" y1="652" x2="1200" y2="652"/><line x1="0" y1="678" x2="1200" y2="678"/>
    </g>
    <line x1="0" y1="666" x2="1200" y2="666" stroke="#6b7899" stroke-width="6" stroke-dasharray="14 22" opacity=".45"/>

    <!-- 街上的小飞虫 + 井盖冒出的蒸汽 -->
    <g fill="#ffe9b0" opacity=".85">
      <circle class="bub" cx="152" cy="662" r="3"/>
      <circle class="bub b2" cx="246" cy="690" r="2.4"/>
      <circle class="bub b3" cx="1042" cy="676" r="2.6"/>
      <circle class="bub b4" cx="1132" cy="698" r="2.2"/>
    </g>
    <g fill="#cfd8ea" opacity=".3">
      <circle class="smoke" cx="558" cy="690" r="9"/>
      <circle class="smoke s2" cx="572" cy="684" r="12"/>
      <circle class="smoke s3" cx="590" cy="678" r="8"/>
    </g>

    <!-- 站牌（前景） -->
    <g>
      <rect x="84" y="498" width="7" height="116" fill="#4a5878"/>
      <rect x="56" y="466" width="62" height="36" rx="9" fill="#d24a8a"/>
      <rect x="64" y="477" width="44" height="6" rx="3" fill="#ffe9f4"/>
      <rect x="64" y="489" width="26" height="6" rx="3" fill="#ffd6ea" opacity=".85"/>
    </g>
    <!-- 地面积水亮点 -->
    <g fill="#9fb0d6" opacity=".35">
      <ellipse cx="420" cy="690" rx="70" ry="6"/><ellipse cx="800" cy="694" rx="60" ry="5"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 210">
    <g class="body">
      <ellipse cx="100" cy="196" rx="72" ry="10" fill="#000" opacity=".14"/>
      <!-- 受电弓 -->
      <g stroke="#8b9aa6" stroke-width="4" fill="none" stroke-linecap="round">
        <path d="M74 66 L100 38 L126 66"/>
        <line x1="70" y1="34" x2="130" y2="34"/>
      </g>
      <!-- 车顶 -->
      <rect x="36" y="66" width="128" height="16" rx="8" fill="#a1306a"/>
      <!-- 车身 -->
      <rect x="30" y="82" width="140" height="86" rx="16" fill="#e0559b"/>
      <rect x="30" y="82" width="140" height="13" rx="6.5" fill="#f58bbd"/>
      <!-- 侧窗 -->
      <rect x="40" y="96" width="20" height="18" rx="5" fill="#ffe9a8" opacity=".92"/>
      <rect x="140" y="96" width="20" height="18" rx="5" fill="#ffe9a8" opacity=".92"/>
      <!-- 车头：脸 -->
      <circle cx="100" cy="120" r="33" fill="#fff3d6" stroke="#a1306a" stroke-width="4"/>
      <ellipse cx="89" cy="119" rx="6" ry="7" fill="#22303c"/>
      <ellipse cx="111" cy="119" rx="6" ry="7" fill="#22303c"/>
      <circle cx="91" cy="116" r="2" fill="#fff"/><circle cx="113" cy="116" r="2" fill="#fff"/>
      <path class="m-mouth" d="M90 138 q10 8 20 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="79" cy="133" r="4.5" fill="#ff9ec4" opacity=".7"/>
      <circle cx="121" cy="133" r="4.5" fill="#ff9ec4" opacity=".7"/>
      <!-- 保险杠 -->
      <rect x="26" y="166" width="148" height="11" rx="5.5" fill="#3f4a52"/>
      <circle cx="36" cy="150" r="6" fill="#ffe066"/>
      <circle cx="164" cy="150" r="6" fill="#ffe066"/>
      <!-- 轮子 -->
      <circle cx="62" cy="182" r="14" fill="#3b4750"/><circle cx="62" cy="182" r="5.5" fill="#93a7b4"/>
      <circle cx="138" cy="182" r="14" fill="#3b4750"/><circle cx="138" cy="182" r="5.5" fill="#93a7b4"/>
    </g>
  </svg>`
},

/* ---------------------------------------------------------------- 13 消防车 · 城市街道白天 */
firetruck:{
  name:'消防车',
  accent:'#d33f3f', accentD:'#a02828', accentL:'#fdeeee',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="firetruckSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#9fd4f2"/><stop offset="55%" stop-color="#d9eefb"/>
        <stop offset="100%" stop-color="#f5fbff"/>
      </linearGradient>
      <linearGradient id="firetruckBrick" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#c47a60"/><stop offset="100%" stop-color="#9a5240"/>
      </linearGradient>
      <linearGradient id="firetruckWalk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#dae1e6"/><stop offset="100%" stop-color="#b2bec6"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#firetruckSky)"/>

    <!-- 太阳 -->
    <g class="rays" opacity=".45">
      <g stroke="#ffcf4a" stroke-width="7" stroke-linecap="round">
        <line x1="1080" y1="54" x2="1080" y2="80"/><line x1="1080" y1="160" x2="1080" y2="186"/>
        <line x1="1014" y1="120" x2="1040" y2="120"/><line x1="1120" y1="120" x2="1146" y2="120"/>
        <line x1="1034" y1="74" x2="1052" y2="56"/><line x1="1126" y1="166" x2="1108" y2="184"/>
        <line x1="1126" y1="74" x2="1108" y2="56"/><line x1="1052" y1="166" x2="1034" y2="184"/>
      </g>
    </g>
    <circle cx="1080" cy="120" r="50" fill="#ffd94a"/><circle cx="1080" cy="120" r="38" fill="#ffe97f"/>

    <!-- 云 -->
    <g class="cloud" opacity=".92">
      <ellipse cx="150" cy="152" rx="58" ry="32" fill="#fff"/>
      <ellipse cx="206" cy="160" rx="40" ry="24" fill="#fff"/>
      <ellipse cx="100" cy="162" rx="36" ry="22" fill="#fff"/>
      <ellipse cx="160" cy="128" rx="38" ry="27" fill="#fff"/>
    </g>
    <g class="cloud c2" opacity=".7">
      <ellipse cx="430" cy="206" rx="44" ry="24" fill="#fff"/>
      <ellipse cx="474" cy="212" rx="30" ry="18" fill="#fff"/>
      <ellipse cx="396" cy="214" rx="26" ry="16" fill="#fff"/>
    </g>

    <!-- 远处街区 -->
    <g fill="#aac7d6" opacity=".6">
      <rect x="186" y="434" width="86" height="126"/><rect x="280" y="470" width="66" height="90"/>
      <rect x="354" y="446" width="96" height="114"/><rect x="458" y="482" width="70" height="78"/>
      <rect x="536" y="452" width="104" height="108"/><rect x="648" y="476" width="72" height="84"/>
      <rect x="728" y="442" width="92" height="118"/><rect x="828" y="478" width="66" height="82"/>
      <rect x="902" y="456" width="98" height="104"/>
    </g>

    <!-- 左侧红砖楼 -->
    <g>
      <rect x="-10" y="252" width="164" height="308" fill="url(#firetruckBrick)"/>
      <rect x="-10" y="244" width="164" height="16" rx="6" fill="#8a4735"/>
      <g fill="#cfe6f2" stroke="#7e3f2f" stroke-width="3">
        <rect x="20" y="280" width="34" height="44" rx="4"/><rect x="78" y="280" width="34" height="44" rx="4"/>
        <rect x="20" y="352" width="34" height="44" rx="4"/><rect x="78" y="352" width="34" height="44" rx="4"/>
        <rect x="20" y="424" width="34" height="44" rx="4"/><rect x="78" y="424" width="34" height="44" rx="4"/>
      </g>
      <rect x="50" y="502" width="46" height="58" rx="5" fill="#7b3f30"/>
      <rect x="-10" y="550" width="164" height="10" fill="#7e4231"/>
    </g>

    <!-- 右侧红砖楼 + 云梯剪影 -->
    <g>
      <rect x="1050" y="210" width="160" height="350" fill="url(#firetruckBrick)"/>
      <rect x="1050" y="202" width="160" height="16" rx="6" fill="#8a4735"/>
      <g fill="#cfe6f2" stroke="#7e3f2f" stroke-width="3">
        <rect x="1070" y="240" width="34" height="44" rx="4"/><rect x="1128" y="240" width="34" height="44" rx="4"/>
        <rect x="1070" y="312" width="34" height="44" rx="4"/><rect x="1128" y="312" width="34" height="44" rx="4"/>
        <rect x="1070" y="384" width="34" height="44" rx="4"/><rect x="1128" y="384" width="34" height="44" rx="4"/>
      </g>
      <g stroke="#8a4735" stroke-width="7" stroke-linecap="round" opacity=".85">
        <line x1="1040" y1="552" x2="1174" y2="254"/><line x1="1064" y1="563" x2="1198" y2="265"/>
        <line x1="1067" y1="492" x2="1091" y2="503"/><line x1="1087" y1="448" x2="1111" y2="459"/>
        <line x1="1107" y1="403" x2="1131" y2="414"/><line x1="1127" y1="358" x2="1151" y2="369"/>
        <line x1="1147" y1="314" x2="1171" y2="325"/>
      </g>
    </g>

    <!-- 人行道 + 马路 -->
    <rect x="0" y="560" width="1200" height="140" fill="url(#firetruckWalk)"/>
    <rect x="0" y="556" width="1200" height="9" fill="#eef3f6"/>
    <rect x="0" y="608" width="1200" height="92" fill="#6f7d88"/>
    <line x1="0" y1="608" x2="1200" y2="608" stroke="#98a5ae" stroke-width="6"/>
    <g stroke="#eef4f7" stroke-width="7" opacity=".75">
      <line x1="60" y1="672" x2="150" y2="672"/><line x1="1030" y1="672" x2="1120" y2="672"/>
      <line x1="224" y1="672" x2="290" y2="672"/><line x1="900" y1="672" x2="966" y2="672"/>
    </g>

    <!-- 消防栓（前景左） -->
    <g>
      <rect x="86" y="566" width="30" height="36" rx="8" fill="#d94141"/>
      <rect x="78" y="578" width="46" height="9" rx="4.5" fill="#bb332b"/>
      <path d="M86 566 q15 -14 30 0 Z" fill="#c0392b"/>
      <circle cx="101" cy="561" r="6" fill="#e8615a"/>
      <rect x="74" y="598" width="54" height="10" rx="4" fill="#8c9aa4"/>
    </g>
    <!-- 路障锥（前景右） -->
    <g>
      <path d="M1146 598 l10 -40 h14 l10 40 Z" fill="#f0a63a"/>
      <rect x="1149" y="574" width="26" height="7" rx="3" fill="#fff" opacity=".9"/>
      <rect x="1139" y="594" width="46" height="9" rx="4" fill="#39424c"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 210">
    <g class="body">
      <ellipse cx="100" cy="196" rx="72" ry="10" fill="#000" opacity=".14"/>
      <!-- 云梯 -->
      <g stroke="#cfdae2" stroke-width="5" stroke-linecap="round">
        <line x1="42" y1="34" x2="158" y2="22"/><line x1="42" y1="52" x2="158" y2="40"/>
        <line x1="54" y1="33" x2="54" y2="51"/><line x1="80" y1="30" x2="80" y2="48"/>
        <line x1="106" y1="28" x2="106" y2="46"/><line x1="132" y1="25" x2="132" y2="43"/>
        <line x1="156" y1="23" x2="156" y2="41"/>
      </g>
      <!-- 车顶 + 警灯 -->
      <rect x="34" y="58" width="132" height="14" rx="7" fill="#f2f6f8"/>
      <rect x="80" y="46" width="40" height="12" rx="6" fill="#d33f3f"/>
      <circle cx="100" cy="43" r="4" fill="#ffe066"/>
      <!-- 车身 -->
      <rect x="30" y="72" width="140" height="94" rx="16" fill="#d94141"/>
      <rect x="30" y="72" width="140" height="13" rx="6.5" fill="#ef6a6a"/>
      <rect x="30" y="148" width="140" height="7" fill="#f4c542" opacity=".95"/>
      <!-- 挡风玻璃：脸 -->
      <rect x="60" y="84" width="80" height="64" rx="14" fill="#eaf6ff" stroke="#a02828" stroke-width="4"/>
      <ellipse cx="89" cy="112" rx="6" ry="7" fill="#22303c"/>
      <ellipse cx="111" cy="112" rx="6" ry="7" fill="#22303c"/>
      <circle cx="91" cy="109" r="2" fill="#fff"/><circle cx="113" cy="109" r="2" fill="#fff"/>
      <path class="m-mouth" d="M90 138 q10 8 20 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="79" cy="129" r="4.5" fill="#ff9d9d" opacity=".6"/>
      <circle cx="121" cy="129" r="4.5" fill="#ff9d9d" opacity=".6"/>
      <!-- 车灯 + 保险杠 -->
      <circle cx="42" cy="148" r="6" fill="#ffe066"/><circle cx="158" cy="148" r="6" fill="#ffe066"/>
      <rect x="40" y="157" width="120" height="9" rx="4.5" fill="#3f4a52"/>
      <!-- 轮子 -->
      <circle cx="60" cy="180" r="15" fill="#3b4750"/><circle cx="60" cy="180" r="6" fill="#93a7b4"/>
      <circle cx="140" cy="180" r="15" fill="#3b4750"/><circle cx="140" cy="180" r="6" fill="#93a7b4"/>
    </g>
  </svg>`
},

/* ---------------------------------------------------------------- 14 高铁 · 郊外白天 */
bullet:{
  name:'高铁',
  accent:'#2f7fc1', accentD:'#1d5e96', accentL:'#eaf3fb',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="bulletSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4f9ee0"/><stop offset="52%" stop-color="#bfe4fb"/>
        <stop offset="100%" stop-color="#ecf9ff"/>
      </linearGradient>
      <linearGradient id="bulletFar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#9dbdd4"/><stop offset="100%" stop-color="#b9d3e2"/>
      </linearGradient>
      <linearGradient id="bulletMid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#93c9a5"/><stop offset="100%" stop-color="#6cae83"/>
      </linearGradient>
      <linearGradient id="bulletField" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#bcd96e"/><stop offset="100%" stop-color="#88b348"/>
      </linearGradient>
      <linearGradient id="bulletDeck" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e3eaee"/><stop offset="100%" stop-color="#b2c0c9"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#bulletSky)"/>

    <!-- 太阳 -->
    <g class="rays" opacity=".4">
      <g stroke="#ffe066" stroke-width="6" stroke-linecap="round">
        <line x1="1080" y1="58" x2="1080" y2="82"/><line x1="1080" y1="158" x2="1080" y2="182"/>
        <line x1="1018" y1="120" x2="1042" y2="120"/><line x1="1118" y1="120" x2="1142" y2="120"/>
        <line x1="1036" y1="76" x2="1053" y2="59"/><line x1="1124" y1="164" x2="1107" y2="181"/>
        <line x1="1124" y1="76" x2="1107" y2="59"/><line x1="1053" y1="164" x2="1036" y2="181"/>
      </g>
    </g>
    <circle cx="1080" cy="120" r="48" fill="#ffe066"/><circle cx="1080" cy="120" r="36" fill="#fff3a8"/>

    <!-- 云 -->
    <g class="cloud" opacity=".9">
      <ellipse cx="128" cy="112" rx="54" ry="30" fill="#fff"/>
      <ellipse cx="180" cy="120" rx="38" ry="22" fill="#fff"/>
      <ellipse cx="84" cy="122" rx="34" ry="20" fill="#fff"/>
      <ellipse cx="136" cy="88" rx="36" ry="25" fill="#fff"/>
    </g>
    <g class="cloud c3" opacity=".72">
      <ellipse cx="330" cy="196" rx="40" ry="21" fill="#fff"/>
      <ellipse cx="368" cy="202" rx="26" ry="15" fill="#fff"/>
    </g>

    <!-- 远山 -->
    <path d="M0 470 L90 402 L150 442 L250 366 L340 450 L430 400 L520 466 L600 412 L690 462 L780 404 L880 458 L980 396 L1080 452 L1160 410 L1200 448 V536 H0 Z"
          fill="url(#bulletFar)" opacity=".75"/>
    <!-- 近丘 -->
    <path d="M0 552 q150 -64 300 -20 q150 44 300 2 q150 -42 300 6 q120 32 300 -2 V700 H0 Z" fill="url(#bulletMid)"/>
    <!-- 小房子（左侧） -->
    <g>
      <rect x="44" y="520" width="70" height="46" fill="#f4e6d2"/>
      <path d="M36 520 l43 -34 l43 34 Z" fill="#c07a5a"/>
      <rect x="70" y="540" width="18" height="26" fill="#a9805f"/>
    </g>
    <!-- 树（右侧） -->
    <g>
      <rect x="1102" y="524" width="12" height="56" rx="4" fill="#8a6a48"/>
      <circle cx="1108" cy="506" r="34" fill="#5aa848"/><circle cx="1132" cy="520" r="22" fill="#6cbb56"/>
      <circle cx="1084" cy="520" r="22" fill="#6cbb56"/>
      <rect x="1160" y="540" width="10" height="40" rx="4" fill="#8a6a48"/>
      <circle cx="1165" cy="526" r="24" fill="#5aa848"/>
    </g>
    <!-- 田野 -->
    <path d="M0 600 q300 -18 600 6 q300 24 600 -6 V700 H0 Z" fill="url(#bulletField)"/>
    <path d="M0 612 q600 34 1200 8 v14 q-600 26 -1200 -8 Z" fill="#cfe482" opacity=".55"/>
    <path d="M0 664 q600 26 1200 4 v16 q-600 20 -1200 -2 Z" fill="#74a23c" opacity=".45"/>

    <!-- 高架桥 -->
    <rect x="0" y="636" width="1200" height="26" fill="url(#bulletDeck)"/>
    <line x1="0" y1="631" x2="1200" y2="631" stroke="#eef4f7" stroke-width="7"/>
    <line x1="0" y1="652" x2="1200" y2="652" stroke="#98a7b0" stroke-width="3"/>
    <g fill="#c3ced5">
      <rect x="56" y="662" width="34" height="38"/><rect x="230" y="662" width="34" height="38"/>
      <rect x="560" y="662" width="34" height="38"/><rect x="890" y="662" width="34" height="38"/>
      <rect x="1120" y="662" width="34" height="38"/>
    </g>
    <!-- 桥上的接触网杆 -->
    <g stroke="#8fa0aa" stroke-width="5" stroke-linecap="round" opacity=".8">
      <line x1="150" y1="636" x2="150" y2="548"/><line x1="1050" y1="636" x2="1050" y2="548"/>
      <line x1="128" y1="552" x2="172" y2="552"/><line x1="1028" y1="552" x2="1072" y2="552"/>
    </g>
    <!-- 前景草 + 田埂 + 篱笆 -->
    <g stroke="#6f9c3a" stroke-width="4" fill="none" opacity=".45">
      <path d="M0 678 q300 -18 600 4 q300 22 600 -6"/>
      <path d="M0 692 q300 -14 600 2"/>
    </g>
    <g stroke="#a8834f" stroke-width="5" stroke-linecap="round" opacity=".6">
      <line x1="182" y1="676" x2="182" y2="700"/><line x1="300" y1="679" x2="300" y2="700"/>
      <line x1="420" y1="682" x2="420" y2="700"/><line x1="540" y1="685" x2="540" y2="700"/>
      <line x1="660" y1="688" x2="660" y2="700"/>
    </g>
    <g fill="#6f9c3a" opacity=".4">
      <ellipse cx="230" cy="700" rx="46" ry="12"/><ellipse cx="330" cy="702" rx="38" ry="10"/>
      <ellipse cx="600" cy="700" rx="50" ry="12"/><ellipse cx="720" cy="702" rx="36" ry="10"/>
    </g>
    <g stroke="#62923a" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7">
      <path d="M196 696 q6 -22 15 -30"/><path d="M212 696 q2 -18 12 -25"/>
      <path d="M960 698 q6 -22 15 -30"/><path d="M976 698 q2 -18 12 -25"/>
    </g>
    <g stroke="#5b7b90" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5">
      <path d="M236 186 q8 -8 16 0 q8 -8 16 0"/><path d="M300 156 q6 -6 12 0 q6 -6 12 0"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 210">
    <g class="body">
      <ellipse cx="100" cy="196" rx="72" ry="10" fill="#000" opacity=".14"/>
      <!-- 受电弓 -->
      <g stroke="#8b9aa6" stroke-width="3.6" fill="none" stroke-linecap="round">
        <path d="M78 54 L100 32 L122 54"/>
        <line x1="74" y1="28" x2="126" y2="28"/>
      </g>
      <!-- 车顶 -->
      <rect x="36" y="54" width="128" height="16" rx="8" fill="#eef4f8" stroke="#b7c6d1" stroke-width="2.5"/>
      <rect x="46" y="58" width="26" height="8" rx="4" fill="#c3d0da"/>
      <!-- 车身 -->
      <path d="M34 72 q4 -6 12 -6 h108 q8 0 12 6 v48 q0 30 -30 38 h-72 q-30 -8 -30 -38 Z"
            fill="#f8fbfd" stroke="#b7c6d1" stroke-width="3"/>
      <rect x="40" y="74" width="120" height="8" rx="4" fill="#2f7fc1" opacity=".9"/>
      <!-- 车头：脸 -->
      <circle cx="100" cy="120" r="32" fill="#e3f2fe" stroke="#2f7fc1" stroke-width="4"/>
      <ellipse cx="89" cy="118" rx="6" ry="7" fill="#22303c"/>
      <ellipse cx="111" cy="118" rx="6" ry="7" fill="#22303c"/>
      <circle cx="91" cy="115" r="2" fill="#fff"/><circle cx="113" cy="115" r="2" fill="#fff"/>
      <path class="m-mouth" d="M90 138 q10 8 20 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="79" cy="132" r="4.5" fill="#8fc9ef" opacity=".75"/>
      <circle cx="121" cy="132" r="4.5" fill="#8fc9ef" opacity=".75"/>
      <!-- 裙板 + 车灯 -->
      <path d="M36 146 q64 22 128 0 v12 q-64 20 -128 0 Z" fill="#93a8b7"/>
      <circle cx="44" cy="140" r="5" fill="#ffe066"/><circle cx="156" cy="140" r="5" fill="#ffe066"/>
      <rect x="86" y="160" width="28" height="7" rx="3.5" fill="#5d6b78"/>
    </g>
  </svg>`
},

/* ---------------------------------------------------------------- 15 直升机 · 天空 */
heli:{
  name:'直升机',
  accent:'#2f9aa8', accentD:'#1d707c', accentL:'#e9f6f8',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="heliSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#6bb8e4"/><stop offset="46%" stop-color="#b9e2f8"/>
        <stop offset="100%" stop-color="#f2fdff"/>
      </linearGradient>
      <linearGradient id="heliHill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#bcd9cc"/><stop offset="100%" stop-color="#9dc4b4"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#heliSky)"/>

    <!-- 太阳 -->
    <g class="rays" opacity=".5">
      <g stroke="#ffe066" stroke-width="7" stroke-linecap="round">
        <line x1="1080" y1="50" x2="1080" y2="80"/><line x1="1080" y1="160" x2="1080" y2="190"/>
        <line x1="1010" y1="120" x2="1040" y2="120"/><line x1="1120" y1="120" x2="1150" y2="120"/>
        <line x1="1030" y1="70" x2="1051" y2="49"/><line x1="1130" y1="170" x2="1109" y2="191"/>
        <line x1="1130" y1="70" x2="1109" y2="49"/><line x1="1051" y1="170" x2="1030" y2="191"/>
      </g>
    </g>
    <circle cx="1080" cy="120" r="60" fill="#ffe08a" opacity=".55"/>
    <circle cx="1080" cy="120" r="46" fill="#ffd94a"/><circle cx="1080" cy="120" r="34" fill="#ffee9a"/>

    <!-- 大朵云 -->
    <g class="cloud" opacity=".94">
      <ellipse cx="180" cy="230" rx="76" ry="44" fill="#fff"/>
      <ellipse cx="252" cy="242" rx="52" ry="32" fill="#fff"/>
      <ellipse cx="112" cy="246" rx="48" ry="28" fill="#fff"/>
      <ellipse cx="196" cy="196" rx="50" ry="34" fill="#fff"/>
    </g>
    <g class="cloud c2" opacity=".85">
      <ellipse cx="560" cy="300" rx="62" ry="36" fill="#fff"/>
      <ellipse cx="620" cy="310" rx="42" ry="25" fill="#fff"/>
      <ellipse cx="504" cy="314" rx="38" ry="23" fill="#fff"/>
    </g>
    <g class="cloud c3" opacity=".7">
      <ellipse cx="930" cy="392" rx="54" ry="30" fill="#fff"/>
      <ellipse cx="982" cy="400" rx="34" ry="20" fill="#fff"/>
    </g>

    <!-- 远处小鸟 -->
    <g stroke="#5b7b90" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".55">
      <path d="M232 122 q10 -9 20 0 q10 -9 20 0"/>
      <path d="M292 92 q7 -7 14 0 q7 -7 14 0"/>
      <path d="M866 158 q8 -8 16 0 q8 -8 16 0"/>
      <path d="M918 128 q6 -6 12 0 q6 -6 12 0"/>
    </g>

    <!-- 远处小山 -->
    <path d="M0 642 q120 -46 240 -18 q120 28 240 -8 q120 -36 240 6 q120 42 240 -2 q120 -44 240 4 V700 H0 Z"
          fill="url(#heliHill)" opacity=".7"/>

    <!-- 云海 -->
    <g fill="#cfe6f5" opacity=".6">
      <ellipse cx="240" cy="694" rx="210" ry="42"/>
      <ellipse cx="700" cy="700" rx="250" ry="38"/>
      <ellipse cx="1090" cy="696" rx="190" ry="36"/>
    </g>
    <g fill="#fff" opacity=".95">
      <ellipse cx="180" cy="648" rx="180" ry="52"/>
      <ellipse cx="520" cy="662" rx="200" ry="46"/>
      <ellipse cx="860" cy="650" rx="190" ry="54"/>
      <ellipse cx="1120" cy="664" rx="170" ry="44"/>
    </g>
    <g fill="#e6f4fd" opacity=".9">
      <ellipse cx="360" cy="690" rx="260" ry="36"/><ellipse cx="900" cy="696" rx="280" ry="34"/>
    </g>
    <!-- 云底阴影，让下面不至于一片白 -->
    <g fill="#c8e0f0" opacity=".55">
      <ellipse cx="180" cy="678" rx="150" ry="24"/><ellipse cx="520" cy="692" rx="170" ry="22"/>
      <ellipse cx="860" cy="680" rx="160" ry="26"/><ellipse cx="1080" cy="694" rx="130" ry="20"/>
    </g>

    <!-- 风向袋（前景左） -->
    <g>
      <rect x="64" y="486" width="7" height="176" rx="3.5" fill="#93a7b4"/>
      <circle cx="67" cy="482" r="5" fill="#93a7b4"/>
      <path d="M71 488 Q106 490 130 497 L130 505 Q106 509 71 511 Z" fill="#f2994a"/>
      <path d="M71 494 Q88 496 100 498 v9 q-12 -1 -29 -4 Z" fill="#fff" opacity=".9"/>
      <path d="M104 498 q9 2 16 3 v7 q-7 -1 -16 -2.5 Z" fill="#e07c2e" opacity=".8"/>
    </g>
    <!-- 远处热气球（前景右） -->
    <g opacity=".8">
      <ellipse cx="1136" cy="470" rx="22" ry="26" fill="#d9527a"/>
      <path d="M1114 470 q22 12 44 0" stroke="#f4c1d0" stroke-width="4" fill="none"/>
      <rect x="1128" y="498" width="16" height="12" rx="3" fill="#b9793f"/>
      <line x1="1122" y1="490" x2="1128" y2="498" stroke="#8a6138" stroke-width="2.5"/>
      <line x1="1150" y1="490" x2="1144" y2="498" stroke="#8a6138" stroke-width="2.5"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 210">
    <g class="body">
      <ellipse cx="100" cy="196" rx="72" ry="10" fill="#000" opacity=".14"/>
      <!-- 主旋翼 -->
      <line x1="24" y1="34" x2="176" y2="34" stroke="#93a7b4" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="100" cy="34" rx="16" ry="5" fill="#cfdae2"/>
      <rect x="94" y="34" width="12" height="20" rx="3" fill="#8b9aa6"/>
      <!-- 尾梁 + 尾桨 -->
      <path d="M146 102 h40 v18 h-40 Z" fill="#2f9aa8"/>
      <path d="M170 94 q22 -8 24 6 q-2 16 -24 12 Z" fill="#2f9aa8"/>
      <circle cx="188" cy="110" r="12" fill="#cfdae2" opacity=".85"/>
      <!-- 机身 -->
      <ellipse cx="96" cy="124" rx="66" ry="50" fill="#2f9aa8"/>
      <ellipse cx="92" cy="110" rx="56" ry="30" fill="#5ec8c4" opacity=".5"/>
      <!-- 机舱：脸 -->
      <circle cx="100" cy="118" r="32" fill="#eafcff" stroke="#1d707c" stroke-width="4"/>
      <ellipse cx="89" cy="116" rx="6" ry="7" fill="#22303c"/>
      <ellipse cx="111" cy="116" rx="6" ry="7" fill="#22303c"/>
      <circle cx="91" cy="113" r="2" fill="#fff"/><circle cx="113" cy="113" r="2" fill="#fff"/>
      <path class="m-mouth" d="M90 138 q10 8 20 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="79" cy="131" r="4.5" fill="#9fe4e0" opacity=".85"/>
      <circle cx="121" cy="131" r="4.5" fill="#9fe4e0" opacity=".85"/>
      <!-- 起落架 -->
      <g stroke="#8b9aa6" stroke-width="5" stroke-linecap="round">
        <path d="M64 166 v12"/><path d="M134 166 v12"/>
        <line x1="48" y1="178" x2="150" y2="178"/>
      </g>
      <!-- 航行灯 -->
      <circle cx="150" cy="140" r="5" fill="#ff6b6b"/>
      <circle cx="44" cy="128" r="4" fill="#8affc1"/>
      <!-- 螺旋桨气流 -->
      <circle class="smoke" cx="112" cy="28" r="6" fill="#fff" opacity=".7"/>
      <circle class="smoke s2" cx="84" cy="26" r="5" fill="#fff" opacity=".55"/>
    </g>
  </svg>`
},

/* ---------------------------------------------------------------- 16 集装箱卡车 · 港口 */
container:{
  name:'集装箱卡车',
  accent:'#b5761f', accentD:'#8a5811', accentL:'#fbf1e2',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="containerSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#9cc3da"/><stop offset="48%" stop-color="#d7e8f1"/>
        <stop offset="100%" stop-color="#f6ecdc"/>
      </linearGradient>
      <linearGradient id="containerSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8fb2c4"/><stop offset="100%" stop-color="#6f96ab"/>
      </linearGradient>
      <linearGradient id="containerQuay" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#c8ccc6"/><stop offset="100%" stop-color="#a6ada6"/>
      </linearGradient>
      <radialGradient id="containerSunG" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffe7b8" stop-opacity=".85"/>
        <stop offset="55%" stop-color="#ffe7b8" stop-opacity=".26"/>
        <stop offset="100%" stop-color="#ffe7b8" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#containerSky)"/>

    <!-- 淡淡的太阳 -->
    <circle cx="1080" cy="118" r="104" fill="url(#containerSunG)"/>
    <circle cx="1080" cy="118" r="40" fill="#fff4d8" opacity=".95"/>

    <!-- 云（海风大） -->
    <g class="cloud" opacity=".85">
      <ellipse cx="170" cy="140" rx="60" ry="30" fill="#fff"/>
      <ellipse cx="228" cy="148" rx="42" ry="22" fill="#fff"/>
      <ellipse cx="116" cy="150" rx="36" ry="20" fill="#fff"/>
      <ellipse cx="180" cy="118" rx="38" ry="24" fill="#fff"/>
    </g>
    <g class="cloud c2" opacity=".65">
      <ellipse cx="470" cy="96" rx="46" ry="22" fill="#fff"/>
      <ellipse cx="516" cy="102" rx="32" ry="16" fill="#fff"/>
    </g>
    <g class="cloud c3" opacity=".6">
      <ellipse cx="860" cy="200" rx="50" ry="24" fill="#fff"/>
      <ellipse cx="906" cy="206" rx="32" ry="16" fill="#fff"/>
    </g>

    <!-- 海天线 + 海面 -->
    <rect x="0" y="470" width="1200" height="90" fill="url(#containerSea)"/>
    <line x1="0" y1="470" x2="1200" y2="470" stroke="#cddde6" stroke-width="3"/>
    <g stroke="#d6e6ee" stroke-width="3" opacity=".55" fill="none">
      <path d="M120 502 h56"/><path d="M250 518 h44"/><path d="M880 506 h60"/>
      <path d="M960 528 h40"/><path d="M1040 498 h48"/><path d="M60 530 h38"/>
    </g>
    <!-- 远处船影 -->
    <g fill="#7d99aa" opacity=".55">
      <path d="M180 470 h86 l-8 12 h-70 Z"/>
      <rect x="212" y="452" width="10" height="20"/>
      <path d="M1010 470 h74 l-8 12 h-60 Z"/>
      <rect x="1036" y="456" width="8" height="16"/>
    </g>

    <!-- 更远的码头仓库剪影 -->
    <g fill="#9db4c1" opacity=".55">
      <rect x="150" y="418" width="110" height="52"/>
      <rect x="280" y="436" width="80" height="34"/>
      <rect x="790" y="424" width="120" height="46"/>
      <rect x="930" y="440" width="72" height="30"/>
    </g>

    <!-- 龙门吊剪影（左右各一台，只露出卡片外侧的那一半） -->
    <g stroke="#64798c" stroke-width="9" fill="none" stroke-linecap="round" opacity=".8">
      <line x1="18" y1="556" x2="18" y2="352"/><line x1="132" y1="556" x2="132" y2="352"/>
      <line x1="-12" y1="352" x2="170" y2="352"/>
      <line x1="-12" y1="394" x2="152" y2="394"/>
      <line x1="18" y1="468" x2="132" y2="530"/><line x1="132" y1="468" x2="18" y2="530"/>
      <line x1="18" y1="352" x2="48" y2="394"/><line x1="132" y1="352" x2="102" y2="394"/>
    </g>
    <rect x="52" y="394" width="32" height="18" rx="3" fill="#64798c" opacity=".8"/>
    <line x1="68" y1="412" x2="68" y2="466" stroke="#64798c" stroke-width="4" opacity=".7"/>
    <rect x="50" y="466" width="36" height="12" rx="3" fill="#64798c" opacity=".7"/>

    <g stroke="#64798c" stroke-width="9" fill="none" stroke-linecap="round" opacity=".8">
      <line x1="1078" y1="556" x2="1078" y2="352"/><line x1="1184" y1="556" x2="1184" y2="352"/>
      <line x1="1036" y1="352" x2="1214" y2="352"/>
      <line x1="1052" y1="394" x2="1214" y2="394"/>
      <line x1="1078" y1="468" x2="1184" y2="530"/><line x1="1184" y1="468" x2="1078" y2="530"/>
      <line x1="1078" y1="352" x2="1108" y2="394"/><line x1="1184" y1="352" x2="1154" y2="394"/>
    </g>
    <rect x="1116" y="394" width="32" height="18" rx="3" fill="#64798c" opacity=".8"/>
    <line x1="1132" y1="412" x2="1132" y2="466" stroke="#64798c" stroke-width="4" opacity=".7"/>
    <rect x="1114" y="466" width="36" height="12" rx="3" fill="#64798c" opacity=".7"/>

    <!-- 码头面 -->
    <rect x="0" y="556" width="1200" height="144" fill="url(#containerQuay)"/>
    <line x1="0" y1="556" x2="1200" y2="556" stroke="#eef1ec" stroke-width="8"/>
    <line x1="0" y1="584" x2="1200" y2="584" stroke="#98a09a" stroke-width="3" opacity=".6"/>
    <!-- 白色标线 + 轮胎痕 + 系缆桩 -->
    <g stroke="#f2f4ef" stroke-width="7" opacity=".55">
      <line x1="150" y1="663" x2="1050" y2="663"/>
    </g>
    <g fill="#5d666e" opacity=".45">
      <ellipse cx="380" cy="690" rx="28" ry="5"/><ellipse cx="700" cy="694" rx="32" ry="5"/>
      <ellipse cx="950" cy="686" rx="24" ry="4"/>
    </g>
    <g fill="#59636b">
      <rect x="418" y="652" width="13" height="30" rx="5"/><rect x="694" y="656" width="13" height="30" rx="5"/>
    </g>

    <!-- 堆叠的集装箱（前景两侧） -->
    <g>
      <rect x="8" y="596" width="66" height="30" rx="3" fill="#c1553f"/>
      <rect x="8" y="626" width="66" height="30" rx="3" fill="#2f7f8f"/>
      <rect x="8" y="656" width="66" height="32" rx="3" fill="#d69a35"/>
      <rect x="80" y="628" width="62" height="28" rx="3" fill="#4a6f9e"/>
      <rect x="80" y="656" width="62" height="32" rx="3" fill="#b8564a"/>
      <g stroke="#000" stroke-width="2" opacity=".12">
        <line x1="22" y1="598" x2="22" y2="686"/><line x1="40" y1="598" x2="40" y2="686"/>
        <line x1="58" y1="598" x2="58" y2="686"/><line x1="96" y1="630" x2="96" y2="686"/>
        <line x1="114" y1="630" x2="114" y2="686"/><line x1="132" y1="630" x2="132" y2="686"/>
      </g>
      <rect x="1078" y="606" width="62" height="28" rx="3" fill="#2f7f8f"/>
      <rect x="1078" y="634" width="62" height="28" rx="3" fill="#d69a35"/>
      <rect x="1078" y="662" width="62" height="28" rx="3" fill="#c1553f"/>
      <rect x="1146" y="620" width="54" height="32" rx="3" fill="#4a6f9e"/>
      <rect x="1146" y="652" width="54" height="38" rx="3" fill="#b8564a"/>
      <g stroke="#000" stroke-width="2" opacity=".12">
        <line x1="1094" y1="608" x2="1094" y2="688"/><line x1="1112" y1="608" x2="1112" y2="688"/>
        <line x1="1128" y1="608" x2="1128" y2="688"/><line x1="1160" y1="622" x2="1160" y2="688"/>
        <line x1="1178" y1="622" x2="1178" y2="688"/>
      </g>
    </g>
    <!-- 系缆桩 -->
    <g fill="#59636b">
      <rect x="196" y="628" width="16" height="34" rx="6"/><rect x="190" y="620" width="28" height="10" rx="5"/>
      <rect x="990" y="638" width="16" height="34" rx="6"/><rect x="984" y="630" width="28" height="10" rx="5"/>
    </g>
    <!-- 海鸥 -->
    <g stroke="#7d99aa" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".6">
      <path d="M300 250 q9 -8 18 0 q9 -8 18 0"/><path d="M356 224 q6 -6 12 0 q6 -6 12 0"/>
      <path d="M948 262 q8 -8 16 0 q8 -8 16 0"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 210">
    <g class="body">
      <ellipse cx="100" cy="196" rx="72" ry="10" fill="#000" opacity=".14"/>
      <!-- 两只小集装箱 -->
      <rect x="28" y="34" width="64" height="42" rx="6" fill="#2f9c8f"/>
      <rect x="28" y="34" width="64" height="8" rx="4" fill="#5cc2b4"/>
      <rect x="102" y="42" width="70" height="34" rx="6" fill="#e08a2e"/>
      <rect x="102" y="42" width="70" height="7" rx="3.5" fill="#f2b263"/>
      <g stroke="#000" stroke-width="2" opacity=".16">
        <line x1="42" y1="42" x2="42" y2="76"/><line x1="56" y1="42" x2="56" y2="76"/>
        <line x1="70" y1="42" x2="70" y2="76"/><line x1="118" y1="49" x2="118" y2="76"/>
        <line x1="136" y1="49" x2="136" y2="76"/><line x1="154" y1="49" x2="154" y2="76"/>
      </g>
      <!-- 车头 -->
      <rect x="34" y="74" width="132" height="10" rx="4" fill="#1d5b67" opacity=".55"/>
      <rect x="40" y="78" width="120" height="88" rx="14" fill="#2f7f8f"/>
      <rect x="40" y="78" width="120" height="12" rx="6" fill="#59a8b3"/>
      <!-- 挡风玻璃：脸 -->
      <rect x="64" y="90" width="72" height="60" rx="12" fill="#eaf8fa" stroke="#1d5b67" stroke-width="3.5"/>
      <ellipse cx="89" cy="112" rx="6" ry="7" fill="#22303c"/>
      <ellipse cx="111" cy="112" rx="6" ry="7" fill="#22303c"/>
      <circle cx="91" cy="109" r="2" fill="#fff"/><circle cx="113" cy="109" r="2" fill="#fff"/>
      <path class="m-mouth" d="M90 138 q10 8 20 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="78" cy="128" r="4.5" fill="#8fd8d0" opacity=".8"/>
      <circle cx="122" cy="128" r="4.5" fill="#8fd8d0" opacity=".8"/>
      <!-- 保险杠 + 车灯 -->
      <rect x="44" y="156" width="112" height="10" rx="5" fill="#3f4a52"/>
      <circle cx="54" cy="150" r="5" fill="#ffe066"/><circle cx="146" cy="150" r="5" fill="#ffe066"/>
      <!-- 轮子 -->
      <circle cx="64" cy="180" r="16" fill="#3b4750"/><circle cx="64" cy="180" r="6.5" fill="#93a7b4"/>
      <circle cx="136" cy="180" r="16" fill="#3b4750"/><circle cx="136" cy="180" r="6.5" fill="#93a7b4"/>
    </g>
  </svg>`
},

/* ---------------------------------------------------------------- 17 火箭 · 太空 */
rocket:{
  name:'火箭',
  accent:'#6a4fc0', accentD:'#4a338f', accentL:'#f0edfb',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="rocketSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#05061c"/><stop offset="45%" stop-color="#0e1440"/>
        <stop offset="100%" stop-color="#1b2358"/>
      </linearGradient>
      <radialGradient id="rocketNebula" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#7a5bd0" stop-opacity=".38"/>
        <stop offset="100%" stop-color="#7a5bd0" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="rocketPad" cx="50%" cy="100%" r="70%">
        <stop offset="0%" stop-color="#ff9a55" stop-opacity=".7"/>
        <stop offset="100%" stop-color="#ff9a55" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="rocketPlanet" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#9b7ce8"/><stop offset="100%" stop-color="#4a2f9e"/>
      </linearGradient>
      <linearGradient id="rocketHorizon" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffb070" stop-opacity=".55"/>
        <stop offset="100%" stop-color="#ffb070" stop-opacity="0"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#rocketSky)"/>

    <!-- 星云光晕 -->
    <ellipse cx="140" cy="250" rx="270" ry="240" fill="url(#rocketNebula)"/>
    <ellipse cx="1110" cy="430" rx="250" ry="220" fill="url(#rocketNebula)" opacity=".65"/>

    <!-- 星星 -->
    <g fill="#eaf0ff">
      <circle cx="520" cy="64" r="1.8" opacity=".6"/><circle cx="612" cy="120" r="1.4" opacity=".45"/>
      <circle cx="700" cy="52" r="2" opacity=".55"/><circle cx="806" cy="96" r="1.5" opacity=".4"/>
      <circle cx="880" cy="180" r="1.7" opacity=".45"/><circle cx="964" cy="70" r="1.4" opacity=".4"/>
      <circle cx="1046" cy="150" r="1.9" opacity=".55"/><circle cx="1148" cy="60" r="1.6" opacity=".6"/>
      <circle cx="392" cy="108" r="1.3" opacity=".35"/><circle cx="300" cy="60" r="1.6" opacity=".45"/>
      <circle cx="612" cy="210" r="1.3" opacity=".25"/><circle cx="742" cy="250" r="1.2" opacity=".22"/>
      <circle cx="60" cy="360" r="1.6" opacity=".45"/><circle cx="1140" cy="330" r="1.5" opacity=".4"/>
      <circle cx="1180" cy="470" r="1.8" opacity=".5"/><circle cx="40" cy="480" r="1.4" opacity=".4"/>
    </g>
    <!-- 闪烁上升的星屑 -->
    <g fill="#cfe0ff">
      <circle class="bub" cx="176" cy="580" r="4"/>
      <circle class="bub b2" cx="268" cy="632" r="6"/>
      <circle class="bub b3" cx="1010" cy="612" r="5"/>
      <circle class="bub b4" cx="1102" cy="648" r="4"/>
      <circle class="bub b3" cx="84" cy="640" r="3"/>
    </g>

    <!-- 大行星（左侧） -->
    <g>
      <circle cx="86" cy="152" r="84" fill="url(#rocketPlanet)"/>
      <path d="M6 106 q80 -26 160 0" stroke="#bfaef5" stroke-width="11" fill="none" opacity=".5"/>
      <path d="M4 176 q82 28 164 2" stroke="#d3c6fa" stroke-width="8" fill="none" opacity=".38"/>
      <ellipse cx="86" cy="154" rx="130" ry="26" fill="none" stroke="#cbb8ff" stroke-width="9" opacity=".5"
               transform="rotate(-16 86 154)"/>
    </g>
    <!-- 小月亮（右侧） -->
    <g>
      <circle cx="1150" cy="92" r="30" fill="#e9e5cf" opacity=".9"/>
      <circle cx="1140" cy="84" r="6" fill="#cdc8b0" opacity=".8"/>
      <circle cx="1158" cy="102" r="4" fill="#cdc8b0" opacity=".7"/>
      <circle cx="1143" cy="108" r="3" fill="#cdc8b0" opacity=".6"/>
    </g>

    <!-- 发射台地面 -->
    <rect x="0" y="640" width="1200" height="60" fill="#0b0e22"/>
    <rect x="0" y="640" width="1200" height="6" fill="#2b3560"/>
    <g stroke="#39466f" stroke-width="3" opacity=".7">
      <line x1="0" y1="668" x2="1200" y2="668"/><line x1="0" y1="690" x2="1200" y2="690"/>
    </g>
    <!-- 地面上的暖光（画在地面之后才亮得起来） -->
    <ellipse cx="600" cy="700" rx="420" ry="70" fill="url(#rocketPad)"/>
    <ellipse cx="600" cy="700" rx="230" ry="42" fill="url(#rocketPad)"/>
    <!-- 两盏探照灯：只留小光点，别做成火堆 -->
    <line x1="150" y1="646" x2="1050" y2="646" stroke="url(#rocketHorizon)" stroke-width="6"/>
    <g fill="#ffd8a0">
      <circle cx="300" cy="656" r="3.2"/><circle cx="900" cy="656" r="3.2"/>
      <circle cx="470" cy="660" r="2.4" opacity=".8"/><circle cx="680" cy="660" r="2.4" opacity=".8"/>
    </g>
    <!-- 发射台上的小设备（都在卡片下沿那条带里） -->
    <g fill="#1a2244">
      <rect x="196" y="662" width="62" height="38" rx="5"/>
      <rect x="296" y="674" width="42" height="26" rx="4"/>
      <rect x="878" y="668" width="70" height="32" rx="5"/>
    </g>
    <g fill="#ffd166" opacity=".6">
      <circle cx="192" cy="658" r="3"/><circle cx="262" cy="658" r="3"/>
      <circle cx="872" cy="664" r="3"/><circle cx="952" cy="664" r="3"/>
    </g>
    <g stroke="#2b3560" stroke-width="4" opacity=".85">
      <line x1="150" y1="686" x2="1050" y2="686"/>
    </g>

    <!-- 发射塔架（右侧） -->
    <g stroke="#3b4675" stroke-width="6" fill="none" opacity=".92">
      <line x1="1082" y1="640" x2="1082" y2="330"/><line x1="1136" y1="640" x2="1136" y2="330"/>
      <path d="M1082 384 L1109 344 L1136 384"/><line x1="1082" y1="470" x2="1136" y2="520"/>
      <line x1="1136" y1="470" x2="1082" y2="520"/><line x1="1082" y1="556" x2="1136" y2="596"/>
      <line x1="1048" y1="330" x2="1170" y2="330"/>
    </g>
    <circle cx="1109" cy="322" r="7" fill="#ff8a6b"/>
    <circle cx="1082" cy="470" r="3.5" fill="#ffd166"/><circle cx="1136" cy="520" r="3.5" fill="#ffd166"/>

    <!-- 燃料罐（左侧前景） -->
    <g fill="#222b52">
      <rect x="48" y="588" width="32" height="52" rx="11"/>
      <rect x="88" y="602" width="26" height="38" rx="9"/>
      <rect x="40" y="634" width="84" height="8" rx="4" fill="#2e3a66"/>
    </g>
    <circle cx="64" cy="580" r="4" fill="#7a5bd0" opacity=".85"/>
    <circle cx="101" cy="596" r="3.4" fill="#7a5bd0" opacity=".7"/>
    <!-- 地面小灯 -->
    <g fill="#ffd166" opacity=".8">
      <circle cx="220" cy="652" r="3"/><circle cx="380" cy="656" r="3"/>
      <circle cx="820" cy="656" r="3"/><circle cx="980" cy="652" r="3"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 210">
    <g class="body">
      <ellipse cx="100" cy="196" rx="72" ry="10" fill="#000" opacity=".14"/>
      <!-- 尾翼 -->
      <path d="M64 112 q-26 12 -24 44 q0 14 11 16 q12 2 15 -10 Z" fill="#6a4fc0"/>
      <path d="M136 112 q26 12 24 44 q0 14 -11 16 q-12 2 -15 -10 Z" fill="#6a4fc0"/>
      <!-- 喷口 -->
      <path d="M76 156 h48 l-8 18 h-32 Z" fill="#4a338f"/>
      <!-- 箭体 -->
      <path d="M62 78 q0 -30 38 -56 q38 26 38 56 v78 h-76 Z"
            fill="#f6f8fc" stroke="#c3cbdd" stroke-width="3"/>
      <path d="M100 22 q38 26 38 56 v78 h-38 Z" fill="#e7ecf6"/>
      <rect x="62" y="72" width="76" height="11" fill="#6a4fc0" opacity=".85"/>
      <!-- 舷窗：脸 -->
      <circle cx="100" cy="120" r="28" fill="#eaf6ff" stroke="#6a4fc0" stroke-width="4"/>
      <ellipse cx="90" cy="118" rx="6" ry="7" fill="#22303c"/>
      <ellipse cx="110" cy="118" rx="6" ry="7" fill="#22303c"/>
      <circle cx="92" cy="115" r="2" fill="#fff"/><circle cx="112" cy="115" r="2" fill="#fff"/>
      <path class="m-mouth" d="M90 138 q10 8 20 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="79" cy="132" r="4.5" fill="#c3b5f2" opacity=".9"/>
      <circle cx="121" cy="132" r="4.5" fill="#c3b5f2" opacity=".9"/>
      <!-- 铆钉 -->
      <g fill="#c3cbdd">
        <circle cx="68" cy="94" r="2.6"/><circle cx="132" cy="94" r="2.6"/>
        <circle cx="68" cy="150" r="2.6"/><circle cx="132" cy="150" r="2.6"/>
      </g>
      <!-- 尾焰（画在箭体之后才看得见） -->
      <g opacity=".95">
        <ellipse cx="100" cy="178" rx="30" ry="12" fill="#ffd08a" opacity=".45"/>
        <path class="flame" d="M82 170 q18 10 36 0 q-2 17 -18 24 q-16 -7 -18 -24 Z" fill="#ffb347"/>
        <path class="flame f2" d="M89 172 q11 6 22 0 q-2 11 -11 16 q-9 -5 -11 -16 Z" fill="#ffe066"/>
      </g>
    </g>
  </svg>`
}

});
