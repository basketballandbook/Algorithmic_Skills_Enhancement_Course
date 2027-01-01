"""生成 Rapfi 10 局逐手回放 HTML。"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
data = json.loads((ROOT / 'eval' / 'rapfi_match_10.json').read_text(encoding='utf-8'))
games = data['games']
html = r'''<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>网络 vs Rapfi 2025 · 10局回放</title>
<style>
body{margin:0;background:#f4f0e6;color:#2c2418;font-family:"Microsoft YaHei",system-ui,sans-serif}
main{max-width:1200px;margin:0 auto;padding:24px}h1{font-size:25px;margin:0 0 8px}.sub{color:#6a5b42;margin-bottom:16px}
.summary{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:16px 0 24px}
.card{background:#fffaf0;border:1px solid #d8c59f;border-radius:10px;padding:12px}.card b{display:block;font-size:24px;margin-top:4px}
.game{background:#fffaf0;border:1px solid #d8c59f;border-radius:12px;padding:16px;margin:18px 0}
.ghead{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.ghead h2{margin:0;font-size:20px}
.badge{padding:4px 10px;border-radius:999px;font-size:13px;font-weight:700;background:#fde0e0;color:#8e1b1b}
.layout{display:grid;grid-template-columns:420px 1fr;gap:20px;margin-top:14px}
.board{display:grid;grid-template-columns:repeat(15,24px);grid-template-rows:repeat(15,24px);background:#e7c88d;border:2px solid #9e7b3f;width:max-content}
.cell{width:24px;height:24px;position:relative;border:1px solid rgba(158,123,63,.4)}
.stone{position:absolute;width:18px;height:18px;border-radius:50%;left:2px;top:2px;z-index:2;box-shadow:0 1px 2px rgba(0,0,0,.35)}
.stone.x{background:#1b1b1b;border:2px solid #000}.stone.o{background:#f8f8f8;border:2px solid #555}
.controls{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0}button{padding:7px 12px;border:1px solid #b99a63;background:#fff;border-radius:8px;cursor:pointer}
input[type=range]{width:100%}.status{font-weight:700;color:#5d4a2a}
.moves{max-height:380px;overflow:auto;border:1px solid #e0d2b4;border-radius:8px;padding:8px;background:#fffdf7;font-size:13px;line-height:1.8}
.moves span{display:inline-block;min-width:112px}.moves .cur{background:#fff1b8;border-radius:4px;padding:0 4px}
@media(max-width:850px){.layout{grid-template-columns:1fr}.summary{grid-template-columns:repeat(2,1fr)}}
</style></head><body><main>
<h1>93,025 参数网络 + 价值网络 + MCTS vs Rapfi 2025</h1>
<div class="sub">Gomocup 官方 Rapfi 2025（Piskvork 协议，AVX2） · 15×15 无禁手 · 1 秒/步 · 我方 MCTS 64 次模拟/步 · 不使用老师 · 从空棋盘开始，双方各 5 局</div>
<div class="summary">
<div class="card">战绩<b>0 胜 10 负</b></div><div class="card">胜率<b>0%</b></div><div class="card">估算 Elo 差<b>-800（封顶）</b></div><div class="card">总耗时<b>71.8 秒</b></div>
</div><div id="games"></div></main>
<script>
const GAMES=__GAMES__;
const all=document.getElementById('games');
GAMES.forEach((g,gi)=>{
  const sec=document.createElement('section');sec.className='game';
  sec.innerHTML=`<div class="ghead"><h2>第 ${g.game} 局 · 我方执 ${g.my_color}</h2><span class="badge">我方负</span></div>
  <div class="layout"><div><div class="board" id="board${gi}"></div>
  <div class="controls"><button id="prev${gi}">上一手</button><button id="next${gi}">下一手</button><button id="auto${gi}">自动回放</button><span class="status" id="status${gi}"></span></div>
  <input type="range" id="range${gi}" min="0" max="${g.moves.length}" value="${g.moves.length}"><div class="sub">黑色 = X，白色 = O。拖动滑块看任意一步。</div></div>
  <div class="moves" id="moves${gi}"></div></div>`;
  all.appendChild(sec);
  const boardEl=document.getElementById('board'+gi),cells=[];
  for(let i=0;i<225;i++){const c=document.createElement('div');c.className='cell';boardEl.appendChild(c);cells.push(c);}
  const range=document.getElementById('range'+gi),status=document.getElementById('status'+gi),movesEl=document.getElementById('moves'+gi);
  let step=g.moves.length,timer=null;
  function render(n){
    step=Math.max(0,Math.min(g.moves.length,n));
    cells.forEach(c=>{const s=c.querySelector('.stone');if(s)s.remove();});
    for(let i=0;i<step;i++){const m=g.moves[i];const d=document.createElement('div');d.className='stone '+(m.player==='X'?'x':'o');d.title=`第${m.no}手 ${m.player} (${m.r},${m.c})`;cells[m.r*15+m.c].appendChild(d);}
    status.textContent=step===0?'开局前':`第 ${step} 手：${g.moves[step-1].player} (${g.moves[step-1].r},${g.moves[step-1].c})`;
    range.value=step;movesEl.innerHTML=g.moves.map((m,i)=>`<span class="${i<step?'cur':''}">${m.no}. ${m.player} (${m.r},${m.c})</span>`).join('');
  }
  range.oninput=()=>{clearInterval(timer);timer=null;render(+range.value);};
  document.getElementById('prev'+gi).onclick=()=>{clearInterval(timer);timer=null;render(step-1);};
  document.getElementById('next'+gi).onclick=()=>{clearInterval(timer);timer=null;render(step+1);};
  document.getElementById('auto'+gi).onclick=()=>{clearInterval(timer);if(step>=g.moves.length)render(0);timer=setInterval(()=>{if(step>=g.moves.length){clearInterval(timer);timer=null;return;}render(step+1);},500);};
  render(step);
});
</script></body></html>'''
html = html.replace('__GAMES__', json.dumps(games, ensure_ascii=False))
out = ROOT / 'eval' / 'rapfi_match_10.html'
out.write_text(html, encoding='utf-8')
print('saved', out)
