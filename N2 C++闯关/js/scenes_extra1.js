/* ============================================================
   js/scenes_extra1.js  ——  第 5–11 课的场景
   bus 校车 / forklift 叉车 / crane 吊车 / lathe 车床
   tractor 拖拉机 / mixer 搅拌车 / roller 压路机
   全部手写 SVG，没有图片文件；写法与 scenes.js 完全一致：
   每个场景有 name / accent / accentD / accentL / bg / pal，
   bg 是整屏背景（中间留给浅色卡片），pal 是右下角的小伙伴。
   动画只用 style.css 里现成的类：cloud / rays / gear / smoke / weed
   ============================================================ */

Object.assign(SCENES, {

/* ---------------------------------------------------------------- 校车 · 早晨的城市街道 */
bus:{
  name:'校车',
  accent:'#2f7fd0', accentD:'#1f5f9e', accentL:'#e9f2fc',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="busSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#a4d1f2"/><stop offset="45%" stop-color="#d6ebfa"/>
        <stop offset="100%" stop-color="#fdf3e4"/>
      </linearGradient>
      <linearGradient id="busRoad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#a2b0bb"/><stop offset="100%" stop-color="#7b8994"/>
      </linearGradient>
      <linearGradient id="busRowA" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#cfe5f3"/><stop offset="100%" stop-color="#b6d3e8"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#busSky)"/>

    <!-- 左边升起的晨光 -->
    <g class="rays" style="transform-origin:108px 100px" opacity=".5">
      <g stroke="#ffe08a" stroke-width="7" stroke-linecap="round">
        <line x1="108" y1="16" x2="108" y2="46"/><line x1="108" y1="154" x2="108" y2="184"/>
        <line x1="24" y1="100" x2="54" y2="100"/><line x1="162" y1="100" x2="192" y2="100"/>
        <line x1="48" y1="40" x2="70" y2="62"/><line x1="146" y1="138" x2="168" y2="160"/>
        <line x1="168" y1="40" x2="146" y2="62"/><line x1="70" y1="138" x2="48" y2="160"/>
      </g>
    </g>
    <circle cx="108" cy="100" r="42" fill="#ffeaa8" opacity=".5"/>
    <circle cx="108" cy="100" r="28" fill="#fff2c0"/>

    <!-- 早晨的云（很薄） -->
    <g class="cloud" opacity=".8">
      <ellipse cx="430" cy="64" rx="56" ry="18" fill="#fff"/>
      <ellipse cx="484" cy="70" rx="38" ry="13" fill="#fff"/>
      <ellipse cx="384" cy="72" rx="32" ry="11" fill="#fff"/>
    </g>
    <g class="cloud c2" opacity=".55">
      <ellipse cx="900" cy="40" rx="48" ry="15" fill="#fff"/>
      <ellipse cx="948" cy="46" rx="30" ry="11" fill="#fff"/>
    </g>

    <!-- 远景楼群 -->
    <g fill="url(#busRowA)">
      <rect x="-10" y="404" width="88" height="186"/>
      <rect x="86" y="446" width="64" height="144"/>
      <rect x="152" y="472" width="42" height="118"/>
      <rect x="1008" y="428" width="74" height="158"/>
      <rect x="1090" y="388" width="60" height="198"/>
      <rect x="1152" y="448" width="68" height="138"/>
    </g>
    <g fill="#a9cbe6" opacity=".75">
      <rect x="40" y="352" width="52" height="238"/>
      <rect x="12" y="384" width="30" height="206"/>
      <rect x="1128" y="330" width="42" height="260"/>
    </g>
    <g fill="#eef8fd" opacity=".85">
      <rect x="54" y="372" width="12" height="16"/><rect x="76" y="372" width="12" height="16"/>
      <rect x="54" y="404" width="12" height="16"/><rect x="76" y="404" width="12" height="16"/>
      <rect x="1140" y="352" width="13" height="16"/><rect x="1140" y="384" width="13" height="16"/>
      <rect x="1140" y="416" width="13" height="16"/>
      <rect x="1026" y="452" width="14" height="16"/><rect x="1056" y="452" width="14" height="16"/>
      <rect x="1026" y="486" width="14" height="16"/><rect x="1056" y="486" width="14" height="16"/>
    </g>
    <rect x="0" y="500" width="1200" height="86" fill="#cfe4f3" opacity=".5"/>

    <!-- 人行道 + 马路 -->
    <rect x="0" y="574" width="1200" height="28" fill="#e4eaee"/>
    <line x1="0" y1="574" x2="1200" y2="574" stroke="#cbd7de" stroke-width="3"/>
    <rect x="0" y="600" width="1200" height="100" fill="url(#busRoad)"/>
    <line x1="0" y1="600" x2="1200" y2="600" stroke="#b7c3cc" stroke-width="7"/>

    <!-- 斑马线 -->
    <g fill="#f4f7f9" opacity=".82">
      <path d="M300 612 h30 l-16 88 h-38 Z"/><path d="M384 612 h30 l-16 88 h-38 Z"/>
      <path d="M468 612 h30 l-16 88 h-38 Z"/><path d="M552 612 h30 l-16 88 h-38 Z"/>
      <path d="M636 612 h30 l-16 88 h-38 Z"/><path d="M720 612 h30 l-16 88 h-38 Z"/>
      <path d="M804 612 h30 l-16 88 h-38 Z"/>
    </g>
    <line x1="0" y1="678" x2="1200" y2="678" stroke="#eef3f6" stroke-width="5"
          stroke-dasharray="44 34" opacity=".45"/>

    <!-- 右侧：路灯 + 小树 -->
    <g stroke="#8d9aa5" stroke-width="9" fill="none" stroke-linecap="round">
      <path d="M1138 576 V340 q0 -20 -18 -20 H1084"/>
    </g>
    <rect x="1058" y="308" width="30" height="14" rx="7" fill="#5f7180"/>
    <ellipse cx="1073" cy="322" rx="15" ry="5" fill="#fff3c4" opacity=".9"/>
    <rect x="1178" y="466" width="14" height="112" rx="5" fill="#8a6a48"/>
    <circle cx="1185" cy="442" r="38" fill="#69b057"/>
    <circle cx="1160" cy="458" r="26" fill="#7cbf66"/>
    <circle cx="1206" cy="460" r="24" fill="#7cbf66"/>

    <!-- 左侧：公交站牌 -->
    <rect x="66" y="388" width="7" height="216" rx="3" fill="#7d8b97"/>
    <rect x="24" y="344" width="96" height="54" rx="10" fill="#2f7fd0"/>
    <rect x="24" y="344" width="96" height="54" rx="10" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>
    <rect x="40" y="358" width="30" height="16" rx="4" fill="#fff"/>
    <circle cx="47" cy="376" r="3" fill="#fff"/><circle cx="63" cy="376" r="3" fill="#fff"/>
    <g stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".85">
      <line x1="80" y1="362" x2="110" y2="362"/><line x1="80" y1="372" x2="104" y2="372"/>
      <line x1="80" y1="382" x2="98" y2="382"/>
    </g>

    <!-- 前景小物件：人行道上的消防栓 + 马路上的井盖、圆锥 -->
    <g>
      <ellipse cx="60" cy="590" rx="22" ry="6" fill="#8f9da8" opacity=".35"/>
      <rect x="38" y="534" width="44" height="10" rx="4" fill="#b8441f"/>
      <rect x="44" y="546" width="32" height="40" rx="8" fill="#d94f47"/>
      <rect x="34" y="558" width="12" height="13" rx="5" fill="#b8441f"/>
      <rect x="74" y="558" width="12" height="13" rx="5" fill="#b8441f"/>
      <path d="M42 544 h36 l-5 -9 h-26 Z" fill="#b8441f"/>
      <circle cx="60" cy="530" r="5.5" fill="#e0663a"/>
    </g>
    <g>
      <ellipse cx="760" cy="668" rx="34" ry="11" fill="#6f7c87"/>
      <ellipse cx="760" cy="666" rx="26" ry="8" fill="#7d8a95"/>
      <line x1="734" y1="666" x2="786" y2="666" stroke="#66727c" stroke-width="3"/>
    </g>
    <g>
      <path d="M946 700 h58 l-14 -44 a15 15 0 0 0 -30 0 Z" fill="#ef7d3a"/>
      <rect x="958" y="664" width="34" height="10" rx="4" fill="#fff"/>
      <rect x="938" y="694" width="74" height="10" rx="4" fill="#f4a06a"/>
    </g>
    <ellipse cx="620" cy="668" rx="180" ry="12" fill="#8f9da8" opacity=".25"/>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 210">
    <g class="body">
      <ellipse cx="100" cy="196" rx="72" ry="10" fill="#000" opacity=".14"/>
      <!-- 车顶黄色小灯 -->
      <rect x="84" y="12" width="32" height="12" rx="6" fill="#f2c14e"/>
      <line x1="100" y1="24" x2="100" y2="38" stroke="#8b9aa6" stroke-width="4"/>
      <!-- 车身 -->
      <rect x="24" y="38" width="152" height="134" rx="20" fill="#f6c144"/>
      <rect x="24" y="38" width="152" height="18" rx="9" fill="#ffd76e"/>
      <!-- 后视镜 -->
      <line x1="24" y1="100" x2="12" y2="100" stroke="#5f7180" stroke-width="4"/>
      <line x1="176" y1="100" x2="188" y2="100" stroke="#5f7180" stroke-width="4"/>
      <rect x="2" y="90" width="12" height="22" rx="6" fill="#5f7180"/>
      <rect x="186" y="90" width="12" height="22" rx="6" fill="#5f7180"/>
      <!-- 挡风玻璃：脸 -->
      <rect x="38" y="60" width="124" height="90" rx="16" fill="#daf0fa" stroke="#c98a12" stroke-width="4"/>
      <rect x="38" y="60" width="124" height="24" rx="12" fill="#fff" opacity=".45"/>
      <ellipse cx="80" cy="116" rx="6.5" ry="8" fill="#22303c"/>
      <ellipse cx="120" cy="116" rx="6.5" ry="8" fill="#22303c"/>
      <circle cx="82" cy="113" r="2.2" fill="#fff"/><circle cx="122" cy="113" r="2.2" fill="#fff"/>
      <path class="m-mouth" d="M90 138 q10 8 20 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="62" cy="128" r="5" fill="#ff9d8a" opacity=".5"/>
      <circle cx="138" cy="128" r="5" fill="#ff9d8a" opacity=".5"/>
      <!-- 雨刷 -->
      <path d="M48 146 l28 -6" stroke="#8b9aa6" stroke-width="3" stroke-linecap="round"/>
      <!-- 黑黄条 + 车灯 -->
      <rect x="24" y="150" width="152" height="8" fill="#3f4a52" opacity=".85"/>
      <circle cx="50" cy="165" r="7.5" fill="#fff6cc" stroke="#c98a12" stroke-width="3"/>
      <circle cx="150" cy="165" r="7.5" fill="#fff6cc" stroke="#c98a12" stroke-width="3"/>
      <!-- 保险杠 + 轮子 -->
      <rect x="20" y="178" width="160" height="13" rx="7" fill="#4a5a66"/>
      <circle cx="58" cy="184" r="14" fill="#3b4750"/><circle cx="58" cy="184" r="5.5" fill="#93a7b4"/>
      <circle cx="142" cy="184" r="14" fill="#3b4750"/><circle cx="142" cy="184" r="5.5" fill="#93a7b4"/>
    </g>
  </svg>`
},

/* ---------------------------------------------------------------- 叉车 · 白天的仓库码头 */
forklift:{
  name:'叉车',
  accent:'#dd7f2b', accentD:'#ad5c14', accentL:'#fdf1e3',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="forkliftWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e5edf2"/><stop offset="52%" stop-color="#eef3f6"/>
        <stop offset="100%" stop-color="#dde5ea"/>
      </linearGradient>
      <linearGradient id="forkliftFloor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#dfe4e7"/><stop offset="100%" stop-color="#c1cad0"/>
      </linearGradient>
      <linearGradient id="forkliftRack" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#bccbd6"/><stop offset="100%" stop-color="#9fb1be"/>
      </linearGradient>
      <linearGradient id="forkliftDoor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f6f9fb"/><stop offset="100%" stop-color="#dfeaf1"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#forkliftWall)"/>

    <!-- 屋顶天窗（白天日光） -->
    <g fill="#fbf8e6" opacity=".9">
      <rect x="150" y="14" width="150" height="26" rx="6"/>
      <rect x="520" y="14" width="150" height="26" rx="6"/>
      <rect x="890" y="14" width="150" height="26" rx="6"/>
    </g>
    <g stroke="#c9d5de" stroke-width="4">
      <line x1="0" y1="50" x2="1200" y2="50"/>
      <line x1="0" y1="68" x2="1200" y2="68" opacity=".55"/>
    </g>

    <!-- 右墙：卷帘门（外面的天光） -->
    <rect x="1044" y="250" width="156" height="310" rx="8" fill="url(#forkliftDoor)"/>
    <g stroke="#c3d1db" stroke-width="4">
      <line x1="1044" y1="284" x2="1200" y2="284"/><line x1="1044" y1="318" x2="1200" y2="318"/>
      <line x1="1044" y1="352" x2="1200" y2="352"/><line x1="1044" y1="386" x2="1200" y2="386"/>
      <line x1="1044" y1="420" x2="1200" y2="420"/><line x1="1044" y1="454" x2="1200" y2="454"/>
      <line x1="1044" y1="488" x2="1200" y2="488"/><line x1="1044" y1="522" x2="1200" y2="522"/>
    </g>
    <rect x="1044" y="236" width="156" height="18" rx="6" fill="#b7c6d1"/>

    <!-- 左：远处货架 -->
    <g fill="url(#forkliftRack)" opacity=".85">
      <rect x="16" y="286" width="13" height="302" rx="5"/>
      <rect x="124" y="286" width="13" height="302" rx="5"/>
      <rect x="8" y="316" width="136" height="11" rx="4"/>
      <rect x="8" y="418" width="136" height="11" rx="4"/>
      <rect x="8" y="520" width="136" height="11" rx="4"/>
    </g>
    <g fill="#d3bf9d" opacity=".6">
      <rect x="24" y="284" width="46" height="32" rx="3"/><rect x="76" y="290" width="40" height="26" rx="3"/>
      <rect x="24" y="386" width="52" height="32" rx="3"/><rect x="82" y="392" width="36" height="26" rx="3"/>
      <rect x="24" y="488" width="44" height="32" rx="3"/><rect x="74" y="494" width="42" height="26" rx="3"/>
    </g>
    <!-- 门口码放的货（托盘 + 纸箱） -->
    <g>
      <rect x="1048" y="540" width="128" height="14" rx="4" fill="#b98a4e"/>
      <rect x="1048" y="554" width="128" height="8" rx="4" fill="#9e7439"/>
      <rect x="1052" y="498" width="58" height="42" rx="4" fill="#c9b291"/>
      <rect x="1052" y="498" width="58" height="10" rx="4" fill="#ded0b6"/>
      <rect x="1114" y="506" width="60" height="34" rx="4" fill="#cdb694"/>
      <rect x="1114" y="506" width="60" height="9" rx="4" fill="#e0d2b8"/>
      <rect x="1060" y="460" width="46" height="38" rx="4" fill="#d3bd9b"/>
      <rect x="1060" y="460" width="46" height="9" rx="4" fill="#e5d7bd"/>
      <rect x="1070" y="448" width="70" height="12" rx="5" fill="#dfeaf1" opacity=".7"/>
    </g>

    <!-- 地面：水泥地 -->
    <rect x="0" y="588" width="1200" height="112" fill="url(#forkliftFloor)"/>
    <line x1="0" y1="588" x2="1200" y2="588" stroke="#b3c0c9" stroke-width="4"/>
    <g stroke="#cdd7dd" stroke-width="3" opacity=".85">
      <line x1="250" y1="588" x2="224" y2="700"/>
      <line x1="640" y1="588" x2="664" y2="700"/>
      <line x1="968" y1="588" x2="1000" y2="700"/>
    </g>
    <path d="M0 620 H1200" stroke="#e6c04a" stroke-width="9" opacity=".5"/>
    <path d="M0 624 H1200" stroke="#8e979e" stroke-width="2" opacity=".5"/>

    <!-- 前景：托盘 + 纸箱 -->
    <g>
      <rect x="26" y="664" width="176" height="14" rx="4" fill="#b98a4e"/>
      <rect x="26" y="678" width="176" height="10" rx="4" fill="#a2763d"/>
      <rect x="40" y="616" width="70" height="48" rx="4" fill="#d8be97"/>
      <rect x="116" y="626" width="60" height="38" rx="4" fill="#cbb08a"/>
      <rect x="52" y="630" width="46" height="8" rx="4" fill="#b99a70" opacity=".7"/>
      <rect x="128" y="638" width="36" height="7" rx="3" fill="#b99a70" opacity=".7"/>
    </g>
    <g>
      <rect x="700" y="646" width="64" height="44" rx="4" fill="#d8be97"/>
      <rect x="716" y="662" width="32" height="8" rx="4" fill="#b99a70" opacity=".7"/>
    </g>
    <path d="M900 700 h50 l-13 -40 a13 13 0 0 0 -24 0 Z" fill="#e8913a"/>
    <rect x="906" y="676" width="32" height="9" rx="4" fill="#fff"/>
    <rect x="892" y="694" width="66" height="9" rx="4" fill="#f0aa66"/>

    <!-- 一点点灰（叉车开过的尘） -->
    <g fill="#c9b59c" opacity=".55">
      <circle class="smoke" cx="300" cy="682" r="13"/>
      <circle class="smoke s2" cx="342" cy="690" r="9"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 210">
    <g class="body">
      <ellipse cx="100" cy="196" rx="72" ry="10" fill="#000" opacity=".14"/>
      <!-- 轮子 -->
      <circle cx="62" cy="184" r="13" fill="#3f4a52"/><circle cx="62" cy="184" r="5" fill="#8b9aa6"/>
      <circle cx="138" cy="184" r="13" fill="#3f4a52"/><circle cx="138" cy="184" r="5" fill="#8b9aa6"/>
      <!-- 门架立柱 -->
      <rect x="18" y="32" width="13" height="146" rx="6" fill="#5c6b76"/>
      <rect x="169" y="32" width="13" height="146" rx="6" fill="#5c6b76"/>
      <rect x="18" y="44" width="13" height="10" fill="#8b9aa6"/>
      <rect x="169" y="44" width="13" height="10" fill="#8b9aa6"/>
      <!-- 顶棚 -->
      <path d="M26 60 h148 l-14 -32 H40 Z" fill="#f2b134"/>
      <rect x="22" y="56" width="156" height="11" rx="5" fill="#ffd166"/>
      <!-- 车身 -->
      <rect x="32" y="128" width="136" height="48" rx="14" fill="#f2b134"/>
      <rect x="32" y="128" width="136" height="11" rx="5" fill="#ffd166"/>
      <circle cx="44" cy="158" r="6" fill="#fff3b0"/>
      <circle cx="156" cy="158" r="6" fill="#fff3b0"/>
      <!-- 驾驶室：脸 -->
      <rect x="42" y="66" width="116" height="94" rx="16" fill="#fff6dd" stroke="#c98a12" stroke-width="4"/>
      <ellipse cx="80" cy="114" rx="6" ry="7.5" fill="#22303c"/>
      <ellipse cx="120" cy="114" rx="6" ry="7.5" fill="#22303c"/>
      <circle cx="82" cy="111" r="2" fill="#fff"/><circle cx="122" cy="111" r="2" fill="#fff"/>
      <path class="m-mouth" d="M90 138 q10 8 20 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="64" cy="128" r="4.5" fill="#ff9d6b" opacity=".5"/>
      <circle cx="136" cy="128" r="4.5" fill="#ff9d6b" opacity=".5"/>
      <!-- 货叉 -->
      <rect x="24" y="172" width="64" height="12" rx="6" fill="#8b9aa6"/>
      <rect x="112" y="172" width="64" height="12" rx="6" fill="#8b9aa6"/>
      <rect x="60" y="165" width="80" height="14" rx="6" fill="#5c6b76"/>
    </g>
  </svg>`
},

/* ---------------------------------------------------------------- 吊车 · 黄昏的港口 */
crane:{
  name:'吊车',
  accent:'#c96a3b', accentD:'#9c4d26', accentL:'#fbeade',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="craneSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5a6394"/><stop offset="34%" stop-color="#9a7290"/>
        <stop offset="66%" stop-color="#e5936a"/><stop offset="100%" stop-color="#ffd6a4"/>
      </linearGradient>
      <linearGradient id="craneSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4c5b83"/><stop offset="100%" stop-color="#2c3a58"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#craneSky)"/>

    <!-- 落日余晖（落在海平线上，压得很低、很淡） -->
    <ellipse cx="640" cy="548" rx="540" ry="118" fill="#ffcb8a" opacity=".3"/>
    <ellipse cx="560" cy="540" rx="260" ry="56" fill="#ffe0ab" opacity=".28"/>

    <!-- 黄昏的云 -->
    <g class="cloud" opacity=".5" fill="#ffe0bd">
      <ellipse cx="300" cy="116" rx="76" ry="15"/>
      <ellipse cx="362" cy="122" rx="48" ry="11"/>
    </g>
    <g class="cloud c2" opacity=".38" fill="#f7c9a3">
      <ellipse cx="780" cy="84" rx="64" ry="12"/>
      <ellipse cx="836" cy="90" rx="40" ry="9"/>
    </g>
    <g class="cloud c3" opacity=".3" fill="#f2b892">
      <ellipse cx="180" cy="206" rx="58" ry="10"/>
      <ellipse cx="232" cy="212" rx="34" ry="8"/>
    </g>

    <!-- 海鸥 -->
    <g stroke="#43395c" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".6">
      <path d="M250 158 q10 -9 20 0 q10 -9 20 0"/>
      <path d="M318 122 q7 -7 14 0 q7 -7 14 0"/>
      <path d="M930 168 q9 -8 18 0 q9 -8 18 0"/>
    </g>

    <!-- 远处对岸的小山 + 城市剪影 -->
    <path d="M0 530 q140 -34 300 -12 q160 22 300 -6 q150 -28 300 6 q120 22 300 -8 V700 H0 Z"
          fill="#6a5c86" opacity=".42"/>

    <!-- 远处的岸线 -->
    <rect x="0" y="548" width="1200" height="12" fill="#56536f"/>
    <!-- 海面（从岸线一直铺到画面底） -->
    <rect x="0" y="558" width="1200" height="142" fill="url(#craneSea)"/>

    <!-- 左边的货轮 -->
    <g fill="#3d4363" opacity=".88">
      <path d="M-20 526 h300 v26 q0 14 -16 14 H-4 q-16 0 -16 -14 Z"/>
      <rect x="70" y="490" width="28" height="38" rx="6"/>
      <rect x="30" y="502" width="34" height="26" rx="3"/>
      <rect x="106" y="502" width="34" height="26" rx="3"/>
      <rect x="144" y="502" width="34" height="26" rx="3"/>
    </g>
    <!-- 右边的货轮 -->
    <g fill="#3d4363" opacity=".92">
      <path d="M872 518 h308 v26 q0 14 -16 14 H888 q-16 0 -16 -14 Z"/>
      <rect x="1064" y="476" width="30" height="42" rx="6"/>
      <rect x="1096" y="488" width="18" height="30" rx="4"/>
      <rect x="898" y="490" width="34" height="28" rx="3"/>
      <rect x="936" y="490" width="34" height="28" rx="3"/>
      <rect x="974" y="490" width="34" height="28" rx="3"/>
    </g>
    <!-- 货轮烟囱的烟 -->
    <g fill="#f8dcc2" opacity=".55">
      <circle class="smoke" cx="1102" cy="464" r="9"/>
      <circle class="smoke s2" cx="1118" cy="446" r="12"/>
      <circle class="smoke s3" cx="1134" cy="430" r="8"/>
    </g>

    <!-- 港口吊机剪影（立在左右两侧，避开中间） -->
    <g stroke="#3b3f5e" stroke-width="10" fill="none" stroke-linecap="round" opacity=".92">
      <line x1="1030" y1="556" x2="1030" y2="144"/>
      <line x1="1190" y1="556" x2="1190" y2="144"/>
      <line x1="1004" y1="144" x2="1200" y2="144"/>
      <line x1="1030" y1="224" x2="1190" y2="144"/>
      <line x1="1030" y1="300" x2="1190" y2="226"/>
      <line x1="1030" y1="380" x2="1190" y2="306" opacity=".55"/>
    </g>
    <g stroke="#3b3f5e" stroke-width="3" fill="none" opacity=".8">
      <line x1="1110" y1="146" x2="1110" y2="330"/>
    </g>
    <rect x="1088" y="330" width="44" height="34" rx="6" fill="#3b3f5e"/>

    <g stroke="#3b3f5e" stroke-width="8" fill="none" stroke-linecap="round" opacity=".85">
      <line x1="28" y1="556" x2="28" y2="204"/>
      <line x1="158" y1="556" x2="158" y2="204"/>
      <line x1="6" y1="204" x2="196" y2="204"/>
      <line x1="28" y1="272" x2="158" y2="204"/>
    </g>
    <!-- 水面上的一点点反光 -->
    <g fill="#ffc48a" opacity=".16">
      <rect x="240" y="576" width="120" height="6" rx="3"/>
      <rect x="420" y="586" width="90" height="5" rx="3"/>
      <rect x="700" y="578" width="140" height="6" rx="3"/>
    </g>

    <!-- 水面上的波纹 -->
    <g stroke="#9aabcd" stroke-width="3" fill="none" opacity=".28" stroke-linecap="round">
      <path d="M0 612 q22 -8 44 0 t44 0 t44 0"/>
      <path d="M220 636 q22 -8 44 0 t44 0 t44 0"/>
      <path d="M700 616 q22 -8 44 0 t44 0 t44 0"/>
      <path d="M980 646 q22 -8 44 0 t44 0 t44 0"/>
      <path d="M120 662 q22 -8 44 0 t44 0 t44 0"/>
      <path d="M820 678 q22 -8 44 0 t44 0 t44 0"/>
    </g>
    <!-- 船灯的倒影 -->
    <g fill="#ffbf85" opacity=".22">
      <rect x="1096" y="580" width="9" height="58" rx="4"/>
      <rect x="1116" y="584" width="6" height="40" rx="3"/>
      <rect x="84" y="584" width="7" height="34" rx="3"/>
    </g>
    <!-- 近处浪头 -->
    <g fill="#33456a" opacity=".5">
      <path d="M0 690 q64 -22 128 0 q64 22 128 0 V700 H0 Z"/>
      <path d="M860 700 q70 -18 140 0 Z"/>
    </g>
    <!-- 码头缝里的小草 -->
    <g fill="none" stroke="#3f6b58" stroke-width="8" stroke-linecap="round" opacity=".85">
      <path class="weed"    d="M92 700 q-14 -40 4 -66"/>
      <path class="weed w2" d="M120 700 q10 -34 -4 -56"/>
      <path class="weed w3" d="M148 700 q-12 -28 6 -48"/>
    </g>
    <!-- 浮标 -->
    <g>
      <circle cx="1010" cy="648" r="11" fill="#c9583c"/>
      <rect x="1006" y="656" width="8" height="14" rx="3" fill="#8f3f2c"/>
      <circle cx="1010" cy="646" r="4" fill="#ffe0a8" opacity=".9"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 210">
    <g class="body">
      <ellipse cx="100" cy="196" rx="72" ry="10" fill="#000" opacity=".14"/>
      <!-- 吊臂 -->
      <path d="M124 96 L186 30" stroke="#e0a02a" stroke-width="15" stroke-linecap="round"/>
      <path d="M124 96 L186 30" stroke="#ffd166" stroke-width="5" stroke-linecap="round" opacity=".75"/>
      <!-- 吊索 + 吊钩 -->
      <line x1="182" y1="36" x2="182" y2="70" stroke="#5c6b76" stroke-width="3"/>
      <rect x="171" y="70" width="22" height="17" rx="6" fill="#8b9aa6"/>
      <path d="M182 87 q0 17 -14 17 q-9 0 -9 -10" stroke="#8b9aa6" stroke-width="5"
            fill="none" stroke-linecap="round"/>
      <!-- 车顶警示灯 -->
      <rect x="96" y="60" width="8" height="16" rx="3" fill="#b98a12"/>
      <circle cx="100" cy="56" r="7" fill="#ff9d3a" stroke="#b9741e" stroke-width="3"/>
      <!-- 车身 -->
      <rect x="28" y="86" width="144" height="80" rx="18" fill="#f2c744"/>
      <rect x="28" y="86" width="144" height="14" rx="7" fill="#ffe082"/>
      <!-- 驾驶室：脸 -->
      <rect x="42" y="74" width="116" height="88" rx="16" fill="#fff8e0" stroke="#c98a12" stroke-width="4"/>
      <ellipse cx="80" cy="114" rx="6" ry="7.5" fill="#22303c"/>
      <ellipse cx="120" cy="114" rx="6" ry="7.5" fill="#22303c"/>
      <circle cx="82" cy="111" r="2" fill="#fff"/><circle cx="122" cy="111" r="2" fill="#fff"/>
      <path class="m-mouth" d="M90 138 q10 8 20 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="64" cy="128" r="4.5" fill="#ff9d6b" opacity=".5"/>
      <circle cx="136" cy="128" r="4.5" fill="#ff9d6b" opacity=".5"/>
      <!-- 底盘 + 轮子 -->
      <rect x="30" y="160" width="140" height="13" rx="6" fill="#4a5a66"/>
      <circle cx="62" cy="182" r="15" fill="#3b4750"/><circle cx="62" cy="182" r="6" fill="#93a7b4"/>
      <circle cx="138" cy="182" r="15" fill="#3b4750"/><circle cx="138" cy="182" r="6" fill="#93a7b4"/>
    </g>
  </svg>`
},

/* ---------------------------------------------------------------- 车床 · 日光灯下的车间 */
lathe:{
  name:'车床',
  accent:'#4a7591', accentD:'#325a72', accentL:'#eaf1f6',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="latheWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#dbe4ec"/><stop offset="55%" stop-color="#e8eff5"/>
        <stop offset="100%" stop-color="#cdd9e3"/>
      </linearGradient>
      <linearGradient id="latheWin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f4fcff"/><stop offset="100%" stop-color="#cfe6f5"/>
      </linearGradient>
      <linearGradient id="latheGear" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#a9bdcb"/><stop offset="100%" stop-color="#748c9e"/>
      </linearGradient>
      <linearGradient id="latheBench" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#aabbc7"/><stop offset="100%" stop-color="#7b8fa0"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#latheWall)"/>

    <!-- 顶上三根日光灯 -->
    <g>
      <rect x="118" y="18" width="200" height="13" rx="6" fill="#fffdf4"/>
      <rect x="470" y="18" width="200" height="13" rx="6" fill="#fffdf4"/>
      <rect x="822" y="18" width="200" height="13" rx="6" fill="#fffdf4"/>
      <g fill="#fffbe8" opacity=".26">
        <polygon points="118,31 318,31 372,124 64,124"/>
        <polygon points="470,31 670,31 724,124 416,124"/>
        <polygon points="822,31 1022,31 1076,124 768,124"/>
      </g>
    </g>

    <!-- 左窗（冷调的日光） -->
    <g>
      <rect x="26" y="296" width="118" height="216" rx="6" fill="url(#latheWin)" stroke="#95a5b3" stroke-width="5"/>
      <line x1="85" y1="296" x2="85" y2="512" stroke="#95a5b3" stroke-width="5"/>
      <line x1="26" y1="370" x2="144" y2="370" stroke="#95a5b3" stroke-width="5"/>
      <line x1="26" y1="440" x2="144" y2="440" stroke="#95a5b3" stroke-width="5"/>
      <polygon points="144,300 144,512 306,598 152,598" fill="#f4fbff" opacity=".2"/>
    </g>
    <!-- 右窗 -->
    <g>
      <rect x="1056" y="296" width="118" height="216" rx="6" fill="url(#latheWin)" stroke="#95a5b3" stroke-width="5"/>
      <line x1="1115" y1="296" x2="1115" y2="512" stroke="#95a5b3" stroke-width="5"/>
      <line x1="1056" y1="370" x2="1174" y2="370" stroke="#95a5b3" stroke-width="5"/>
      <line x1="1056" y1="440" x2="1174" y2="440" stroke="#95a5b3" stroke-width="5"/>
      <polygon points="1056,300 1056,512 894,598 1048,598" fill="#f4fbff" opacity=".2"/>
    </g>

    <!-- 墙上的齿轮（会转） -->
    <g class="gear g1" fill="url(#latheGear)" opacity=".92">
      <circle cx="1084" cy="196" r="42"/>
      <g stroke="url(#latheGear)" stroke-width="13" stroke-linecap="round">
        <line x1="1084" y1="134" x2="1084" y2="158"/><line x1="1084" y1="234" x2="1084" y2="258"/>
        <line x1="1022" y1="196" x2="1046" y2="196"/><line x1="1122" y1="196" x2="1146" y2="196"/>
        <line x1="1040" y1="152" x2="1057" y2="169"/><line x1="1128" y1="240" x2="1111" y2="223"/>
        <line x1="1128" y1="152" x2="1111" y2="169"/><line x1="1040" y1="240" x2="1057" y2="223"/>
      </g>
      <circle cx="1084" cy="196" r="15" fill="#e9eff4"/>
    </g>
    <g class="gear g2" fill="url(#latheGear)" opacity=".72">
      <circle cx="72" cy="178" r="50"/>
      <g stroke="url(#latheGear)" stroke-width="15" stroke-linecap="round">
        <line x1="72" y1="106" x2="72" y2="132"/><line x1="72" y1="224" x2="72" y2="250"/>
        <line x1="-4" y1="178" x2="22" y2="178"/><line x1="122" y1="178" x2="148" y2="178"/>
        <line x1="22" y1="128" x2="40" y2="146"/><line x1="122" y1="228" x2="104" y2="210"/>
      </g>
      <circle cx="72" cy="178" r="17" fill="#e9eff4"/>
    </g>
    <g class="gear g3" fill="url(#latheGear)" opacity=".55">
      <circle cx="1180" cy="452" r="22"/>
      <circle cx="1180" cy="452" r="9" fill="#e9eff4"/>
    </g>

    <!-- 工作台 -->
    <rect x="0" y="586" width="1200" height="30" fill="url(#latheBench)"/>
    <rect x="0" y="586" width="1200" height="9" fill="#c8d6e0"/>
    <rect x="0" y="616" width="1200" height="84" fill="#6b7e8f"/>
    <line x1="0" y1="644" x2="1200" y2="644" stroke="#6b7c8c" stroke-width="4"/>
    <path d="M0 620 H1200" stroke="#e6c04a" stroke-width="7" opacity=".4"/>

    <!-- 台面工具 -->
    <g fill="#93a8b8">
      <rect x="40" y="552" width="54" height="26" rx="6"/>
      <rect x="106" y="562" width="36" height="16" rx="5"/>
    </g>
    <g stroke="#b9c8d3" stroke-width="3" stroke-linecap="round" opacity=".85">
      <line x1="180" y1="578" x2="232" y2="570"/>
      <line x1="188" y1="584" x2="240" y2="578"/>
      <line x1="978" y1="580" x2="1030" y2="572"/>
    </g>
    <!-- 铁屑 -->
    <g fill="#c8d6e0" opacity=".9">
      <circle cx="262" cy="580" r="3"/><circle cx="288" cy="586" r="2.4"/>
      <circle cx="962" cy="584" r="3"/><circle cx="934" cy="578" r="2.2"/>
    </g>
    <!-- 前景：油桶 + 工具箱 -->
    <g>
      <rect x="58" y="642" width="54" height="58" rx="8" fill="#7fa2b5"/>
      <rect x="58" y="654" width="54" height="7" fill="#9dbbc9"/>
      <rect x="58" y="676" width="54" height="7" fill="#9dbbc9"/>
      <ellipse cx="85" cy="642" rx="27" ry="7" fill="#a8c4d0"/>
    </g>
    <g>
      <rect x="1064" y="666" width="76" height="34" rx="7" fill="#b9553f"/>
      <rect x="1064" y="666" width="76" height="9" rx="4" fill="#d3705a"/>
      <rect x="1094" y="676" width="16" height="5" rx="2" fill="#ffd8c8"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 210">
    <g class="body">
      <ellipse cx="100" cy="196" rx="72" ry="10" fill="#000" opacity=".14"/>
      <!-- 床身 -->
      <rect x="8" y="166" width="184" height="24" rx="10" fill="#5c6b76"/>
      <rect x="8" y="166" width="184" height="8" rx="4" fill="#7d8f9c"/>
      <!-- 主轴箱 -->
      <rect x="22" y="44" width="156" height="122" rx="18" fill="#aec2ce"/>
      <rect x="22" y="44" width="156" height="13" rx="6" fill="#cad9e2"/>
      <!-- 卡盘 -->
      <circle cx="100" cy="118" r="48" fill="#8296a3" stroke="#5c6b76" stroke-width="4"/>
      <rect x="93" y="70" width="14" height="16" rx="6" fill="#cad9e2"/>
      <rect x="55" y="134" width="15" height="10" rx="5" fill="#cad9e2"/>
      <rect x="130" y="134" width="15" height="10" rx="5" fill="#cad9e2"/>
      <circle cx="100" cy="118" r="34" fill="#dfeaf1"/>
      <!-- 脸 -->
      <ellipse cx="86" cy="112" rx="6" ry="7.5" fill="#22303c"/>
      <ellipse cx="114" cy="112" rx="6" ry="7.5" fill="#22303c"/>
      <circle cx="88" cy="109" r="2" fill="#fff"/><circle cx="116" cy="109" r="2" fill="#fff"/>
      <path class="m-mouth" d="M90 138 q10 8 20 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="74" cy="130" r="4" fill="#9fb6c4" opacity=".8"/>
      <circle cx="126" cy="130" r="4" fill="#9fb6c4" opacity=".8"/>
      <!-- 控制面板 -->
      <circle cx="44" cy="66" r="6" fill="#6fd06f"/>
      <circle cx="62" cy="66" r="6" fill="#f2c14e"/>
      <!-- 手轮 -->
      <circle cx="36" cy="150" r="14" fill="none" stroke="#5c6b76" stroke-width="5"/>
      <line x1="36" y1="136" x2="36" y2="164" stroke="#5c6b76" stroke-width="4"/>
      <line x1="22" y1="150" x2="50" y2="150" stroke="#5c6b76" stroke-width="4"/>
    </g>
  </svg>`
},

/* ---------------------------------------------------------------- 拖拉机 · 晴天的农场田野 */
tractor:{
  name:'拖拉机',
  accent:'#3f8d46', accentD:'#2c6c33', accentL:'#eaf6e8',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="tractorSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#79c2ef"/><stop offset="52%" stop-color="#c4e6f9"/>
        <stop offset="100%" stop-color="#f2fbef"/>
      </linearGradient>
      <linearGradient id="tractorHillA" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#a8d99b"/><stop offset="100%" stop-color="#7cc26c"/>
      </linearGradient>
      <linearGradient id="tractorHillB" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8bc97c"/><stop offset="100%" stop-color="#59a548"/>
      </linearGradient>
      <linearGradient id="tractorField" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ecd083"/><stop offset="100%" stop-color="#d2ac50"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#tractorSky)"/>

    <!-- 大太阳 -->
    <g class="rays" style="transform-origin:1112px 116px" opacity=".45">
      <g stroke="#ffe066" stroke-width="7" stroke-linecap="round">
        <line x1="1112" y1="36" x2="1112" y2="64"/><line x1="1112" y1="168" x2="1112" y2="196"/>
        <line x1="1032" y1="116" x2="1060" y2="116"/><line x1="1164" y1="116" x2="1192" y2="116"/>
        <line x1="1056" y1="60" x2="1076" y2="80"/><line x1="1148" y1="152" x2="1168" y2="172"/>
        <line x1="1168" y1="60" x2="1148" y2="80"/><line x1="1076" y1="152" x2="1056" y2="172"/>
      </g>
    </g>
    <circle cx="1112" cy="116" r="46" fill="#ffe066"/>
    <circle cx="1112" cy="116" r="34" fill="#fff2ab"/>

    <!-- 云 -->
    <g class="cloud" opacity=".95">
      <ellipse cx="180" cy="96" rx="58" ry="30" fill="#fff"/>
      <ellipse cx="236" cy="104" rx="42" ry="24" fill="#fff"/>
      <ellipse cx="128" cy="108" rx="36" ry="21" fill="#fff"/>
    </g>
    <g class="cloud c2" opacity=".8">
      <ellipse cx="560" cy="70" rx="50" ry="24" fill="#fff"/>
      <ellipse cx="606" cy="78" rx="34" ry="18" fill="#fff"/>
    </g>
    <g class="cloud c3" opacity=".62">
      <ellipse cx="860" cy="150" rx="46" ry="20" fill="#fff"/>
      <ellipse cx="900" cy="158" rx="30" ry="15" fill="#fff"/>
    </g>

    <!-- 远山 / 缓坡 -->
    <path d="M0 470 q150 -74 320 -28 q92 22 172 -6 q130 -46 296 6 q150 32 412 -16 V700 H0 Z"
          fill="url(#tractorHillA)" opacity=".9"/>
    <path d="M0 534 q200 -54 420 -12 q220 42 420 -8 q160 -26 360 4 V700 H0 Z"
          fill="url(#tractorHillB)"/>

    <!-- 右侧：谷仓 + 粮仓 -->
    <g>
      <rect x="1024" y="430" width="150" height="140" rx="4" fill="#c65b45"/>
      <path d="M1012 432 l88 -66 l88 66 Z" fill="#8f3f2f"/>
      <rect x="1056" y="482" width="46" height="88" fill="#f6ece0"/>
      <path d="M1056 482 l46 88 M1102 482 l-46 88" stroke="#c65b45" stroke-width="4"/>
      <rect x="1130" y="444" width="56" height="126" fill="#cfd8dd"/>
      <ellipse cx="1158" cy="444" rx="28" ry="13" fill="#e3eaef"/>
      <line x1="1130" y1="482" x2="1186" y2="482" stroke="#b8c4cb" stroke-width="4"/>
      <line x1="1130" y1="522" x2="1186" y2="522" stroke="#b8c4cb" stroke-width="4"/>
    </g>

    <!-- 篱笆（立在麦田边上） -->
    <g stroke="#a98a5f" stroke-width="7" stroke-linecap="round" opacity=".8">
      <line x1="0" y1="568" x2="1200" y2="568"/>
      <line x1="0" y1="590" x2="1200" y2="590"/>
    </g>
    <g stroke="#8c6f47" stroke-width="9" stroke-linecap="round" opacity=".75">
      <line x1="20" y1="552" x2="20" y2="614"/><line x1="180" y1="552" x2="180" y2="614"/>
      <line x1="340" y1="552" x2="340" y2="614"/><line x1="500" y1="552" x2="500" y2="614"/>
      <line x1="660" y1="552" x2="660" y2="614"/><line x1="820" y1="552" x2="820" y2="614"/>
      <line x1="980" y1="552" x2="980" y2="614"/><line x1="1140" y1="552" x2="1140" y2="614"/>
    </g>

    <!-- 麦田：一层层麦垄（越靠前越宽） -->
    <rect x="0" y="596" width="1200" height="104" fill="url(#tractorField)"/>
    <g fill="#cf9f42" opacity=".5">
      <path d="M0 612 q300 12 600 6 t600 8 V636 H0 Z"/>
      <path d="M0 652 q300 14 600 6 t600 10 V682 H0 Z"/>
    </g>
    <g fill="#f8e8b6" opacity=".6">
      <path d="M0 638 q300 12 600 4 t600 8 V648 H0 Z"/>
      <path d="M0 686 q300 14 600 6 t600 10 V697 H0 Z"/>
    </g>
    <!-- 麦茬小短线 -->
    <g stroke="#bf9a45" stroke-width="4" stroke-linecap="round" opacity=".45">
      <path d="M70 662 v14"/><path d="M200 666 v15"/><path d="M330 668 v14"/>
      <path d="M460 666 v15"/><path d="M600 668 v14"/><path d="M730 666 v15"/>
      <path d="M860 664 v14"/><path d="M980 662 v15"/><path d="M1100 660 v14"/>
      <path d="M270 630 v10"/><path d="M700 632 v10"/><path d="M900 630 v10"/>
    </g>
    <!-- 拖拉机压过的车辙 -->
    <g stroke="#bf9a45" stroke-width="6" fill="none" opacity=".28" stroke-linecap="round">
      <path d="M0 626 q220 22 440 14 t420 -20"/>
      <path d="M0 672 q230 26 450 16 t430 -26"/>
    </g>
    <!-- 田里的麦穗（会摇） -->
    <g fill="none" stroke="#c9a03c" stroke-width="6" stroke-linecap="round">
      <path class="weed"    d="M420 690 q-10 -34 6 -52"/>
      <path class="weed w2" d="M700 694 q10 -30 -4 -46"/>
      <path class="weed w3" d="M740 694 q-8 -26 8 -42"/>
    </g>

    <!-- 田埂上的麦穗（会摇） -->
    <g fill="none" stroke="#c9a03c" stroke-width="7" stroke-linecap="round">
      <path class="weed"    d="M96 698 q-10 -40 8 -62"/>
      <path class="weed w2" d="M126 700 q12 -34 -4 -54"/>
      <path class="weed w3" d="M158 700 q-8 -30 10 -50"/>
      <path class="weed w2" d="M1052 700 q-12 -42 8 -64"/>
      <path class="weed"    d="M1086 700 q10 -34 -4 -52"/>
      <path class="weed w3" d="M1118 700 q-10 -28 8 -46"/>
    </g>
    <!-- 麦穗头 -->
    <g fill="#d8ad4a" opacity=".9">
      <ellipse cx="106" cy="638" rx="6" ry="12" transform="rotate(-12 106 638)"/>
      <ellipse cx="120" cy="648" rx="6" ry="12" transform="rotate(10 120 648)"/>
      <ellipse cx="1062" cy="638" rx="6" ry="12" transform="rotate(12 1062 638)"/>
      <ellipse cx="1082" cy="650" rx="6" ry="12" transform="rotate(-10 1082 650)"/>
    </g>

    <!-- 前景：草捆 + 麦束 -->
    <g>
      <ellipse cx="86" cy="684" rx="66" ry="7" fill="#a98a3c" opacity=".3"/>
      <rect x="26" y="628" width="120" height="56" rx="28" fill="#c99b3c"/>
      <rect x="32" y="634" width="108" height="16" rx="8" fill="#e6c37a"/>
      <g stroke="#a97f2c" stroke-width="3.5" opacity=".7">
        <path d="M60 631 v50"/><path d="M86 631 v50"/><path d="M112 631 v50"/>
      </g>
      <path d="M40 676 q46 10 92 0" stroke="#a97f2c" stroke-width="3" fill="none" opacity=".45"/>
    </g>
    <g>
      <path d="M1150 700 q-16 -52 6 -78 q22 26 6 78 Z" fill="#d3ac54"/>
      <path d="M1166 700 q-10 -44 10 -66 q16 24 2 66 Z" fill="#e2bd66"/>
      <path d="M1136 700 q-6 -36 12 -54" stroke="#b99b41" stroke-width="5" fill="none" stroke-linecap="round"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 210">
    <g class="body">
      <ellipse cx="100" cy="196" rx="72" ry="10" fill="#000" opacity=".14"/>
      <!-- 大后轮 -->
      <circle cx="42" cy="162" r="30" fill="#2f3a42"/><circle cx="42" cy="162" r="12" fill="#8b9aa6"/>
      <circle cx="158" cy="162" r="30" fill="#2f3a42"/><circle cx="158" cy="162" r="12" fill="#8b9aa6"/>
      <!-- 排气管 + 烟 -->
      <rect x="126" y="20" width="12" height="36" rx="5" fill="#5c6b76"/>
      <rect x="122" y="16" width="20" height="8" rx="4" fill="#7d8f9c"/>
      <circle class="smoke" cx="132" cy="10" r="7" fill="#fff" opacity=".85"/>
      <circle class="smoke s2" cx="144" cy="2" r="6" fill="#fff" opacity=".65"/>
      <!-- 引擎盖 -->
      <rect x="40" y="42" width="120" height="42" rx="14" fill="#3f8d46"/>
      <rect x="40" y="42" width="120" height="12" rx="6" fill="#57a95d"/>
      <!-- 大灯 -->
      <circle cx="56" cy="64" r="8" fill="#fff3b0" stroke="#2c6c33" stroke-width="3"/>
      <circle cx="144" cy="64" r="8" fill="#fff3b0" stroke="#2c6c33" stroke-width="3"/>
      <!-- 散热格栅：脸 -->
      <rect x="44" y="80" width="112" height="80" rx="16" fill="#eef7ea" stroke="#2c6c33" stroke-width="4"/>
      <ellipse cx="80" cy="116" rx="6" ry="7.5" fill="#22303c"/>
      <ellipse cx="120" cy="116" rx="6" ry="7.5" fill="#22303c"/>
      <circle cx="82" cy="113" r="2" fill="#fff"/><circle cx="122" cy="113" r="2" fill="#fff"/>
      <path class="m-mouth" d="M90 138 q10 8 20 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="64" cy="130" r="4.5" fill="#f6b3a0" opacity=".6"/>
      <circle cx="136" cy="130" r="4.5" fill="#f6b3a0" opacity=".6"/>
      <!-- 保险杠 -->
      <rect x="36" y="160" width="128" height="16" rx="8" fill="#3f4a52"/>
      <circle cx="66" cy="172" r="4" fill="#ffe082"/>
      <circle cx="134" cy="172" r="4" fill="#ffe082"/>
    </g>
  </svg>`
},

/* ---------------------------------------------------------------- 搅拌车 · 正午的工地 */
mixer:{
  name:'搅拌车',
  accent:'#d9a51c', accentD:'#a87809', accentL:'#fdf6e1',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="mixerSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f2d69a"/><stop offset="52%" stop-color="#fbeec9"/>
        <stop offset="100%" stop-color="#fdf7e6"/>
      </linearGradient>
      <linearGradient id="mixerGround" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ecd4a4"/><stop offset="100%" stop-color="#d4b578"/>
      </linearGradient>
      <linearGradient id="mixerSand" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e6c281"/><stop offset="100%" stop-color="#bb9550"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#mixerSky)"/>

    <!-- 正午的太阳（白得发亮） -->
    <g class="rays" style="transform-origin:1090px 104px" opacity=".38">
      <g stroke="#fff3c0" stroke-width="8" stroke-linecap="round">
        <line x1="1090" y1="20" x2="1090" y2="50"/><line x1="1090" y1="158" x2="1090" y2="188"/>
        <line x1="1006" y1="104" x2="1036" y2="104"/><line x1="1144" y1="104" x2="1174" y2="104"/>
        <line x1="1030" y1="44" x2="1052" y2="66"/><line x1="1128" y1="142" x2="1150" y2="164"/>
        <line x1="1150" y1="44" x2="1128" y2="66"/><line x1="1052" y1="142" x2="1030" y2="164"/>
      </g>
    </g>
    <circle cx="1090" cy="104" r="42" fill="#fffbe4"/>
    <circle cx="1090" cy="104" r="28" fill="#fffef8"/>

    <!-- 中午的热气 / 尘雾 -->
    <ellipse cx="600" cy="556" rx="580" ry="120" fill="#fff3cf" opacity=".22"/>

    <!-- 远处没盖完的楼：柱子和楼板 -->
    <g fill="#dcc79e" opacity=".5">
      <rect x="330" y="418" width="540" height="12"/>
      <rect x="330" y="470" width="540" height="12"/>
      <rect x="330" y="522" width="540" height="12"/>
    </g>
    <g fill="#d3bd93" opacity=".45">
      <rect x="350" y="418" width="16" height="160"/><rect x="470" y="418" width="16" height="160"/>
      <rect x="600" y="418" width="16" height="160"/><rect x="730" y="418" width="16" height="160"/>
      <rect x="860" y="418" width="16" height="160"/>
    </g>

    <!-- 右侧塔吊（竖在边上） -->
    <g stroke="#c9a86c" stroke-width="7" fill="none" opacity=".8" stroke-linecap="round">
      <line x1="1146" y1="560" x2="1146" y2="76"/>
      <line x1="1180" y1="560" x2="1180" y2="76"/>
      <line x1="1146" y1="120" x2="1180" y2="140"/>
      <line x1="1180" y1="120" x2="1146" y2="140"/>
      <line x1="1028" y1="78" x2="1200" y2="78"/>
      <line x1="1146" y1="78" x2="1084" y2="42"/>
      <line x1="1162" y1="78" x2="1162" y2="128"/>
    </g>
    <rect x="1152" y="128" width="20" height="16" rx="3" fill="#c9a86c" opacity=".9"/>

    <!-- 左右脚手架 -->
    <g stroke="#a98552" stroke-width="8" fill="none" stroke-linecap="round" opacity=".85">
      <line x1="26" y1="580" x2="26" y2="196"/>
      <line x1="150" y1="580" x2="150" y2="196"/>
      <line x1="26" y1="230" x2="150" y2="230"/>
      <line x1="26" y1="320" x2="150" y2="320"/>
      <line x1="26" y1="410" x2="150" y2="410"/>
      <line x1="26" y1="500" x2="150" y2="500"/>
      <line x1="26" y1="500" x2="150" y2="320"/>
      <line x1="150" y1="500" x2="26" y2="320"/>
    </g>
    <g stroke="#a98552" stroke-width="8" fill="none" stroke-linecap="round" opacity=".85">
      <line x1="1042" y1="580" x2="1042" y2="150"/>
      <line x1="1188" y1="580" x2="1188" y2="150"/>
      <line x1="1042" y1="190" x2="1188" y2="190"/>
      <line x1="1042" y1="290" x2="1188" y2="290"/>
      <line x1="1042" y1="390" x2="1188" y2="390"/>
      <line x1="1042" y1="490" x2="1188" y2="490"/>
      <line x1="1042" y1="490" x2="1188" y2="290"/>
    </g>
    <g fill="#bd9256" opacity=".75">
      <rect x="30" y="300" width="116" height="10"/>
      <rect x="30" y="480" width="116" height="10"/>
      <rect x="1050" y="280" width="132" height="10"/>
      <rect x="1050" y="470" width="132" height="10"/>
    </g>

    <!-- 沙土地面 -->
    <rect x="0" y="576" width="1200" height="124" fill="url(#mixerGround)"/>
    <path d="M0 576 q300 -16 600 -4 t600 -8 V700 H0 Z" fill="#e7cd9a" opacity=".65"/>
    <!-- 车辙 -->
    <g stroke="#c4a468" stroke-width="6" fill="none" opacity=".45" stroke-linecap="round">
      <path d="M240 700 q60 -52 190 -56"/>
      <path d="M300 700 q50 -44 160 -52"/>
      <path d="M980 700 q-70 -48 -190 -52"/>
    </g>
    <g fill="#bd9256" opacity=".75">
      <ellipse cx="470" cy="672" rx="16" ry="7"/><ellipse cx="520" cy="686" rx="10" ry="5"/>
      <ellipse cx="760" cy="666" rx="13" ry="6"/>
    </g>

    <!-- 沙土堆 -->
    <path d="M0 700 q34 -86 150 -62 q62 12 74 62 Z" fill="url(#mixerSand)" stroke="#a9853f" stroke-width="3"/>
    <path d="M1024 700 q34 -74 104 -58 q58 12 72 58 Z" fill="url(#mixerSand)" stroke="#a9853f" stroke-width="3"/>
    <path d="M1044 664 q60 -18 118 0" stroke="#b4914f" stroke-width="5" fill="none" opacity=".5"/>

    <!-- 前景：水泥袋 + 模板 -->
    <g>
      <rect x="188" y="650" width="76" height="30" rx="6" fill="#cfbc98"/>
      <rect x="196" y="622" width="76" height="28" rx="6" fill="#c8b48e"/>
      <rect x="262" y="646" width="70" height="32" rx="6" fill="#c8b48e"/>
      <line x1="196" y1="636" x2="272" y2="636" stroke="#a89573" stroke-width="3"/>
      <line x1="188" y1="666" x2="264" y2="666" stroke="#a89573" stroke-width="3"/>
    </g>
    <g stroke="#b08a4e" stroke-width="6" stroke-linecap="round" opacity=".8">
      <line x1="700" y1="690" x2="820" y2="684"/>
      <line x1="704" y1="700" x2="822" y2="694"/>
    </g>
    <g>
      <rect x="860" y="652" width="46" height="34" rx="5" fill="#b98a4e"/>
      <path d="M860 652 h46" stroke="#96693a" stroke-width="4"/>
    </g>

    <!-- 扬尘 -->
    <g fill="#fff6dd" opacity=".85">
      <circle class="smoke" cx="420" cy="678" r="12"/>
      <circle class="smoke s2" cx="462" cy="686" r="8"/>
      <circle class="smoke s3" cx="880" cy="666" r="7"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 210">
    <g class="body">
      <ellipse cx="100" cy="196" rx="72" ry="10" fill="#000" opacity=".14"/>
      <!-- 搅拌罐（斜着架在车上） -->
      <g transform="rotate(-16 108 58)">
        <rect x="46" y="26" width="124" height="64" rx="30" fill="#e8e0cc" stroke="#b98a12" stroke-width="4"/>
        <line x1="76" y1="28" x2="76" y2="88" stroke="#cfc3a4" stroke-width="5"/>
        <line x1="146" y1="28" x2="146" y2="88" stroke="#cfc3a4" stroke-width="5"/>
        <ellipse cx="166" cy="58" rx="9" ry="30" fill="#d8cbaa" stroke="#b98a12" stroke-width="3"/>
        <path d="M84 46 q26 12 52 0" stroke="#cfc3a4" stroke-width="4" fill="none"/>
        <path d="M84 72 q26 12 52 0" stroke="#cfc3a4" stroke-width="4" fill="none" opacity=".7"/>
      </g>
      <!-- 车身 -->
      <rect x="28" y="96" width="144" height="72" rx="16" fill="#eeb92f"/>
      <rect x="28" y="96" width="144" height="13" rx="6" fill="#ffd96b"/>
      <!-- 驾驶室：脸 -->
      <rect x="44" y="74" width="112" height="80" rx="16" fill="#fffdf2" stroke="#b98a12" stroke-width="4"/>
      <ellipse cx="80" cy="114" rx="6" ry="7.5" fill="#22303c"/>
      <ellipse cx="120" cy="114" rx="6" ry="7.5" fill="#22303c"/>
      <circle cx="82" cy="111" r="2" fill="#fff"/><circle cx="122" cy="111" r="2" fill="#fff"/>
      <path class="m-mouth" d="M90 138 q10 8 20 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="62" cy="128" r="4.5" fill="#ffb08a" opacity=".55"/>
      <circle cx="138" cy="128" r="4.5" fill="#ffb08a" opacity=".55"/>
      <!-- 出料槽 -->
      <path d="M152 152 L180 172" stroke="#8b9aa6" stroke-width="12" stroke-linecap="round"/>
      <circle cx="180" cy="172" r="6" fill="#6d7b86"/>
      <!-- 车灯 + 保险杠 -->
      <circle cx="42" cy="150" r="7" fill="#fff6cc" stroke="#b98a12" stroke-width="3"/>
      <circle cx="158" cy="150" r="7" fill="#fff6cc" stroke="#b98a12" stroke-width="3"/>
      <rect x="26" y="168" width="148" height="14" rx="7" fill="#4a5a66"/>
      <!-- 轮子 -->
      <circle cx="58" cy="184" r="14" fill="#3b4750"/><circle cx="58" cy="184" r="5.5" fill="#93a7b4"/>
      <circle cx="146" cy="184" r="14" fill="#3b4750"/><circle cx="146" cy="184" r="5.5" fill="#93a7b4"/>
    </g>
  </svg>`
},

/* ---------------------------------------------------------------- 压路机 · 午后的新马路 */
roller:{
  name:'压路机',
  accent:'#556f80', accentD:'#3a5160', accentL:'#eef3f6',
  bg:`
  <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="rollerSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#9bcdec"/><stop offset="55%" stop-color="#d7ebf7"/>
        <stop offset="100%" stop-color="#ffeecd"/>
      </linearGradient>
      <linearGradient id="rollerMtnA" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#bbcedb"/><stop offset="100%" stop-color="#9db2c4"/>
      </linearGradient>
      <linearGradient id="rollerMtnB" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#92a9bd"/><stop offset="100%" stop-color="#798fa3"/>
      </linearGradient>
      <linearGradient id="rollerRoad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5b636e"/><stop offset="100%" stop-color="#3b434d"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="700" fill="url(#rollerSky)"/>

    <!-- 午后的云 -->
    <g class="cloud" opacity=".85">
      <ellipse cx="220" cy="88" rx="62" ry="26" fill="#fff"/>
      <ellipse cx="276" cy="96" rx="42" ry="20" fill="#fff"/>
      <ellipse cx="172" cy="100" rx="34" ry="17" fill="#fff"/>
    </g>
    <g class="cloud c2" opacity=".6">
      <ellipse cx="700" cy="60" rx="52" ry="20" fill="#fff"/>
      <ellipse cx="748" cy="68" rx="34" ry="15" fill="#fff"/>
    </g>

    <!-- 远处三层山 -->
    <path d="M0 470 l110 -92 l84 58 l118 -82 l106 72 l146 -58 l118 94 l128 -68 l154 104 l96 -48 V700 H0 Z"
          fill="url(#rollerMtnA)" opacity=".85"/>
    <path d="M0 512 l146 -60 l116 42 l138 -54 l150 58 l126 -32 l168 64 l148 -38 l118 36 V700 H0 Z"
          fill="url(#rollerMtnB)" opacity=".9"/>

    <!-- 路边的草坡 + 护栏 -->
    <rect x="0" y="534" width="1200" height="46" fill="#8dbb72"/>
    <line x1="0" y1="540" x2="1200" y2="540" stroke="#79a862" stroke-width="4"/>
    <g stroke="#c8d3d9" stroke-width="7" stroke-linecap="round" opacity=".95">
      <line x1="0" y1="552" x2="1200" y2="552"/>
    </g>
    <g stroke="#9dabb4" stroke-width="8" stroke-linecap="round">
      <line x1="60" y1="546" x2="60" y2="580"/><line x1="260" y1="546" x2="260" y2="580"/>
      <line x1="460" y1="546" x2="460" y2="580"/><line x1="660" y1="546" x2="660" y2="580"/>
      <line x1="860" y1="546" x2="860" y2="580"/><line x1="1060" y1="546" x2="1060" y2="580"/>
    </g>

    <!-- 新铺的柏油路 -->
    <rect x="0" y="578" width="1200" height="122" fill="url(#rollerRoad)"/>
    <path d="M0 578 H1200 V590 H0 Z" fill="#6d7680" opacity=".7"/>
    <line x1="0" y1="586" x2="1200" y2="586" stroke="#f2f6f8" stroke-width="6" opacity=".8"/>
    <g fill="#6d7883" opacity=".55">
      <circle cx="120" cy="616" r="3"/><circle cx="214" cy="640" r="2.6"/><circle cx="330" cy="608" r="2.4"/>
      <circle cx="452" cy="648" r="3"/><circle cx="560" cy="618" r="2.6"/><circle cx="668" cy="650" r="2.4"/>
      <circle cx="790" cy="610" r="3"/><circle cx="892" cy="642" r="2.6"/><circle cx="1010" cy="614" r="2.4"/>
      <circle cx="1120" cy="648" r="3"/>
    </g>
    <g stroke="#f2f6f8" stroke-width="7" stroke-linecap="round" opacity=".65">
      <line x1="40" y1="664" x2="120" y2="664"/><line x1="190" y1="664" x2="270" y2="664"/>
      <line x1="340" y1="664" x2="420" y2="664"/><line x1="490" y1="664" x2="570" y2="664"/>
      <line x1="640" y1="664" x2="720" y2="664"/><line x1="790" y1="664" x2="870" y2="664"/>
      <line x1="940" y1="664" x2="1020" y2="664"/><line x1="1090" y1="664" x2="1170" y2="664"/>
    </g>

    <!-- 左右路锥 -->
    <g>
      <path d="M60 700 h58 l-14 -46 a15 15 0 0 0 -30 0 Z" fill="#ef7d3a"/>
      <rect x="72" y="666" width="34" height="10" rx="4" fill="#fff"/>
      <rect x="52" y="694" width="74" height="10" rx="4" fill="#f4a06a"/>
    </g>
    <g>
      <path d="M1082 700 h58 l-14 -46 a15 15 0 0 0 -30 0 Z" fill="#ef7d3a"/>
      <rect x="1094" y="666" width="34" height="10" rx="4" fill="#fff"/>
      <rect x="1074" y="694" width="74" height="10" rx="4" fill="#f4a06a"/>
    </g>

    <!-- 施工告示牌 -->
    <g>
      <rect x="196" y="500" width="8" height="82" rx="4" fill="#8d9aa5"/>
      <path d="M200 462 l40 34 l-40 34 l-40 -34 Z" fill="#f2c14e" stroke="#b98a12" stroke-width="4"/>
      <path d="M200 478 v18" stroke="#8a6a00" stroke-width="6" stroke-linecap="round"/>
      <circle cx="200" cy="506" r="3.6" fill="#8a6a00"/>
    </g>

    <!-- 压路机滚过的热汽 -->
    <g fill="#e9eef2" opacity=".7">
      <circle class="smoke" cx="330" cy="690" r="12"/>
      <circle class="smoke s2" cx="372" cy="682" r="9"/>
      <circle class="smoke s3" cx="880" cy="694" r="10"/>
    </g>

    <!-- 路边小草 -->
    <g fill="none" stroke="#5f9c4a" stroke-width="7" stroke-linecap="round" opacity=".9">
      <path class="weed"    d="M262 582 q-10 -34 6 -52"/>
      <path class="weed w2" d="M292 582 q10 -28 -4 -44"/>
      <path class="weed w3" d="M930 582 q-8 -26 8 -42"/>
      <path class="weed w2" d="M962 582 q10 -22 -4 -36"/>
    </g>
  </svg>`,
  pal:`
  <svg viewBox="0 0 200 210">
    <g class="body">
      <ellipse cx="100" cy="196" rx="72" ry="10" fill="#000" opacity=".14"/>
      <!-- 顶灯 -->
      <circle cx="100" cy="20" r="8" fill="#ffb347" stroke="#b97b1e" stroke-width="3"/>
      <rect x="94" y="26" width="12" height="8" rx="3" fill="#6d7b86"/>
      <!-- 车顶 -->
      <rect x="38" y="34" width="124" height="14" rx="7" fill="#4e6676"/>
      <!-- 车身 -->
      <rect x="30" y="44" width="140" height="112" rx="18" fill="#6f8b9c"/>
      <rect x="30" y="44" width="140" height="14" rx="7" fill="#8ba4b3"/>
      <!-- 驾驶室：脸 -->
      <rect x="42" y="62" width="116" height="86" rx="16" fill="#eef4f8" stroke="#4e6676" stroke-width="4"/>
      <ellipse cx="80" cy="116" rx="6" ry="7.5" fill="#22303c"/>
      <ellipse cx="120" cy="116" rx="6" ry="7.5" fill="#22303c"/>
      <circle cx="82" cy="113" r="2" fill="#fff"/><circle cx="122" cy="113" r="2" fill="#fff"/>
      <path class="m-mouth" d="M90 138 q10 8 20 0" stroke="#22303c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="64" cy="126" r="4.5" fill="#ffb08a" opacity=".5"/>
      <circle cx="136" cy="126" r="4.5" fill="#ffb08a" opacity=".5"/>
      <!-- 前面的大钢滚 -->
      <rect x="14" y="152" width="172" height="40" rx="20" fill="#9fb0bd"/>
      <rect x="14" y="152" width="172" height="12" rx="6" fill="#c3d1da"/>
      <g stroke="#7d8f9c" stroke-width="4">
        <line x1="62" y1="154" x2="62" y2="190"/><line x1="100" y1="154" x2="100" y2="190"/>
        <line x1="138" y1="154" x2="138" y2="190"/>
      </g>
      <ellipse cx="22" cy="172" rx="8" ry="19" fill="#7d8f9c"/>
      <ellipse cx="178" cy="172" rx="8" ry="19" fill="#7d8f9c"/>
      <!-- 刮泥板 -->
      <rect x="26" y="196" width="148" height="8" rx="4" fill="#6d7b86"/>
    </g>
  </svg>`
}

});
