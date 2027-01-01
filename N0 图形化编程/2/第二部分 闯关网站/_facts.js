/* 事实审计：课文里出现的角色名、颜色值，是否都属于它那个作品
   用法：node _facts.js
   规则：
     · 某个角色名只在一个作品里出现 → 它就是那个作品的「专有角色」
       在别的作品的课文里出现，就报警
     · 课文里的 #rrggbb 颜色值，必须在该作品的真实脚本里出现过
*/
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const SCRIPT = path.join(ROOT, '_备课资料', '_sb3_scripts.txt');
const DATA = path.join(ROOT, 'js', 'data');

const BASE = {
  1: '迷宫游戏', 2: '猜数字', 3: '爬杆比赛', 4: '疯狂金币', 5: '变魔术',
  6: '砖块游戏', 7: '小猫跳圈', 8: '汽车大战', 9: '整理房间', 10: '寻路',
  11: '程序作画', 12: '贪吃蛇', 13: '小猫寻宝', 14: '太空旅行', 15: '主谓宾',
  16: '打靶游戏', 17: '钓鱼大作战'
};
function projOf(lesson) { return BASE[Math.ceil(lesson / 3)]; }

/* ---------- 解析还原出来的脚本 ---------- */
const src = fs.readFileSync(SCRIPT, 'utf8');
const sections = {};
let cur = null;
src.split(/\r?\n/).forEach(line => {
  const m = line.match(/^# (.+)$/);
  if (m) { cur = m[1].replace(/\.sb3$/, ''); sections[cur] = []; return; }
  if (cur) sections[cur].push(line);
});
const alias = f => Object.keys(sections).find(k => k.includes(f));

const proj = {};   // 作品 → {sprites:Set, colors:Set}
Object.keys(BASE).forEach(k => {
  const name = alias(BASE[k]);
  const text = (sections[name] || []).join('\n');
  const sprites = new Set();
  text.split('\n').forEach(l => {
    const m = l.match(/^## (\S+) ｜/);
    if (m && m[1] !== '舞台') sprites.add(m[1]);
  });
  const colors = new Set((text.match(/#[0-9a-fA-F]{6}/g) || []).map(c => c.toLowerCase()));
  proj[BASE[k]] = { sprites, colors, text };
});

/* 专有角色：只在一个作品里出现 */
const owner = {};
Object.keys(proj).forEach(p => proj[p].sprites.forEach(s => {
  (owner[s] = owner[s] || []).push(p);
}));
const unique = {};
Object.keys(owner).forEach(s => { if (owner[s].length === 1) unique[s] = owner[s][0]; });

/* ---------- 载入课程 ---------- */
const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
let bad = 0;
for (let i = 1; i <= 51; i++) {
  const f = path.join(DATA, 'lesson' + String(i).padStart(2, '0') + '.js');
  vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
  const L = ctx['LESSON_' + String(i).padStart(2, '0')];
  const me = projOf(i);
  const txt = JSON.stringify([L.teach, L.tf, L.mc, L.fill]);

  /* 1. 专有角色跑到别的作品里 */
  Object.keys(unique).forEach(sp => {
    if (unique[sp] === me) return;
    if (sp.length < 4) return;                    // 太短的名字容易误伤
    if (txt.includes(sp)) {
      console.log(`  ✗ 课 ${i}（${me}）出现了「${sp}」，那是「${unique[sp]}」的角色`);
      bad++;
    }
  });

  /* 2. 讲解正文里的颜色值，必须来自本作品的脚本
        （选择题的干扰项可以是任意颜色；故意写错一位的「反例」放行） */
  const prose = JSON.stringify([L.teach]);
  const cols = new Set((prose.match(/#[0-9a-fA-F]{6}/g) || []).map(c => c.toLowerCase()));
  const near = c => [...proj[me].colors].some(real =>
    real.length === c.length &&
    [...c].filter((ch, k) => ch !== real[k]).length <= 1);
  cols.forEach(c => {
    if (!proj[me].colors.has(c) && !near(c)) {
      console.log(`  ✗ 课 ${i}（${me}）讲解里用到颜色 ${c}，但该作品的脚本里没有这个颜色`);
      bad++;
    }
  });
}

console.log(bad ? `\n✗ ${bad} 处可疑` : '\n✓ 角色名与颜色值全部对得上作品');
process.exit(bad ? 1 : 0);
