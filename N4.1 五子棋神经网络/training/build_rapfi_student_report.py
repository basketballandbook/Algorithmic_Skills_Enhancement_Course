"""生成 Rapfi 单局逐手回放 HTML。"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
data = json.loads((ROOT / 'eval' / 'rapfi_student_one_game.json').read_text(encoding='utf-8'))
g = data['games'][0]
moves = g['moves']
result = '我方胜' if g['result'] == 1 else ('我方负' if g['result'] == 2 else '和棋')
html = r'''<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>Rapfi 学生 vs Rapfi 单局回放</title>
<style>
body{margin:0;background:#f4f0e6;color:#2c2418;font-family:"Microsoft YaHei",system-ui,sans-serif}
main{max-width:1100px;margin:0 auto;padding:24px}h1{font-size:24px;margin:0 0 8px}.sub{color:#6a5b42;margin-bottom:16px}
.layout{display:grid;grid-template-columns:430px 1fr;gap:22px;margin-top:18px}
.board{display:grid;grid-template-columns:repeat(15,24px);grid-template-rows:repeat(15,24px);background:#e7c88d;border:2px solid #9e7b3f;width:max-content}
.cell{width:24px;height:24px;position:relative;border:1px solid rgba(158,123,63,.4)}
.stone{position:absolute;width:18px;height:18px;border-radius:50%;left:2px;top:2px;z-index:2;box-shadow:0 1px 2px rgba(0,0,0,.35)}
.stone.x{background:#1b1b1b;border:2px solid #000}.stone.o{background:#f8f8f8;border:2px solid #555}
.controls{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0}.controls button{padding:7px 12px;border:1px solid #b99a63;border-radius:8px;background:#fff;cursor:pointer}
input[type=range]{width:100%}.status{font-weight:700;color:#5d4a2a}.moves{max-height:520px;overflow:auto;border:1px solid #e0d2b4;border-radius:8px;padding:8px;background:#fffdf7;font-size:13px;line-height:1.8}
.moves span{display:inline-block;min-width:112px}.moves .cur{background:#fff1b8;border-radius:4px;padding:0 4px}
.summary{background:#fffaf0;border:1px solid #d8c59f;border-radius:10px;padding:12px;margin:12px 0}.summary b{font-size:22px;margin-left:8px}
@media(max-width:850px){.layout{grid-template-columns:1fr}}
</style></head><body><main>
<h1>Rapfi 学生（93,025 参数） + 价值网络 + MCTS vs Rapfi 2025</h1>
<div class="sub">Gomocup 官方 Rapfi 2025（Piskvork 协议，AVX2） · 15×15 无禁手 · Rapfi 1 秒/步 · 我方 MCTS 64 次模拟/步 · 我方策略权重 rapfi_policy.pt</div>
<div class="summary">对手：Rapfi 2025　|　我方执 <b>X</b>　|　结果：<b>__RESULT__</b>　|　总步数：<b>__COUNT__</b></div>
<div class="layout"><div><div class="board" id="board"></div>
<div class="controls"><button id="prev">上一手</button><button id="next">下一手</button><button id="auto">自动回放</button><span class="status" id="status"></span></div>
<input type="range" id="range" min="0" max="__COUNT__" value="__COUNT__"><div class="sub">黑色 = X，白色 = O。拖动滑块可看任意一步。</div></div>
<div class="moves" id="moves"></div></div></main>
<script>
const MOVES = __MOVES__;
const cells = [];
const boardEl = document.getElementById('board');
for (let i=0;i<225;i++){const c=document.createElement('div');c.className='cell';boardEl.appendChild(c);cells.push(c);}
const range=document.getElementById('range'), status=document.getElementById('status'), movesEl=document.getElementById('moves');
let step=MOVES.length,timer=null;
function render(n){
  step=Math.max(0,Math.min(MOVES.length,n));
  cells.forEach(c=>{const s=c.querySelector('.stone');if(s)s.remove();});
  for(let i=0;i<step;i++){const m=MOVES[i];const d=document.createElement('div');d.className='stone '+(m.player==='X'?'x':'o');d.title=`第${m.no}手 ${m.player} (${m.r},${m.c})`;cells[m.r*15+m.c].appendChild(d);}
  status.textContent=step===0?'开局前':`第 ${step} 手：${MOVES[step-1].player} (${MOVES[step-1].r},${MOVES[step-1].c})`;
  range.value=step;
  movesEl.innerHTML=MOVES.map((m,i)=>`<span class="${i<step?'cur':''}">${m.no}. ${m.player} (${m.r},${m.c})</span>`).join('');
}
range.oninput=()=>{clearInterval(timer);timer=null;render(+range.value);};
document.getElementById('prev').onclick=()=>{clearInterval(timer);timer=null;render(step-1);};
document.getElementById('next').onclick=()=>{clearInterval(timer);timer=null;render(step+1);};
document.getElementById('auto').onclick=()=>{clearInterval(timer);if(step>=MOVES.length)render(0);timer=setInterval(()=>{if(step>=MOVES.length){clearInterval(timer);timer=null;return;}render(step+1);},500);};
render(step);
</script></body></html>'''
html = html.replace('__RESULT__', result).replace('__COUNT__', str(len(moves))).replace('__MOVES__', json.dumps(moves, ensure_ascii=False))
out = ROOT / 'eval' / 'rapfi_student_one_game.html'
out.write_text(html, encoding='utf-8')
print('saved', out, 'moves', len(moves))
