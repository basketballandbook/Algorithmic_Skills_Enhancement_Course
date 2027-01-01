"""把 Jack Alpha-Beta 引擎 10 局对局 JSON 转成可逐手回放的 HTML 报告。"""
import json
import random
from pathlib import Path

from gomoku import new_board, check_win, board_full

ROOT = Path(__file__).resolve().parent
SEED = 2028


def opening_moves(seed):
    rng = random.Random(seed)
    board = new_board()
    moves = []
    for k in range(4):
        cells = []
        for r in range(3, 12):
            for c in range(3, 12):
                if board[r][c] == 0:
                    cells.append((r, c))
        r, c = cells[rng.randrange(len(cells))]
        p = (k % 2) + 1
        board[r][c] = p
        moves.append({'no': k + 1, 'player': 'X' if p == 1 else 'O', 'r': r, 'c': c})
    return board, moves


def main():
    data = json.loads((ROOT / 'eval' / 'jack_student_match_10.json').read_text(encoding='utf-8'))
    games = []
    for gi, g in enumerate(data['games']):
        seed = SEED + gi
        board, opening = opening_moves(seed)
        # 4 手开局后，脚本里记录的才是第 5 手开始的每一步
        full = opening[:]
        for m in g['moves']:
            board[m['r']][m['c']] = 1 if m['player'] == 'X' else 2
            full.append(m)
        winner = 0
        for r in range(15):
            for c in range(15):
                if board[r][c] and check_win(board, r, c, board[r][c]):
                    winner = board[r][c]
        # 记录里的 result 是相对“我方”的：1 我胜，2 我负，0 和棋
        games.append({
            'game': g['game'],
            'my_color': g['my_color'],
            'result': g['result'],
            'moves': full,
            'moves_count': len(full),
            'winner': winner,
            'elapsed': g['elapsed'],
        })
    html = r'''<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>五子棋网络 vs Jack Alpha-Beta 引擎 · 10 局回放</title>
<style>
:root{--bg:#f4f0e6;--wood:#e7c88d;--line:#9e7b3f;--ink:#2c2418;--green:#2e7d32;--red:#c62828}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Microsoft YaHei",system-ui,sans-serif}
main{max-width:1200px;margin:0 auto;padding:24px}
h1{font-size:26px;margin:0 0 8px}
.sub{color:#6a5b42;margin-bottom:18px}
.summary{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:16px 0 24px}
.card{background:#fffaf0;border:1px solid #d8c59f;border-radius:10px;padding:12px}
.card b{display:block;font-size:24px;margin-top:4px}
.game{background:#fffaf0;border:1px solid #d8c59f;border-radius:12px;padding:16px;margin:18px 0}
.ghead{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.ghead h2{margin:0;font-size:20px}
.badge{padding:4px 10px;border-radius:999px;font-size:13px;font-weight:700}
.win{background:#dff2df;color:#1b5e20}.loss{background:#fde0e0;color:#8e1b1b}.draw{background:#eee;color:#333}
.layout{display:grid;grid-template-columns:420px 1fr;gap:20px;margin-top:14px}
.board{display:grid;grid-template-columns:repeat(15,24px);grid-template-rows:repeat(15,24px);background:var(--wood);border:2px solid var(--line);width:max-content}
.cell{width:24px;height:24px;position:relative;border:1px solid rgba(158,123,63,.35)}
.cell::before,.cell::after{content:"";position:absolute;background:rgba(158,123,63,.55)}
.cell::before{left:0;right:0;top:11px;height:1px}
.cell::after{top:0;bottom:0;left:11px;width:1px}
.stone{position:absolute;width:18px;height:18px;border-radius:50%;left:2px;top:2px;z-index:2;box-shadow:0 1px 2px rgba(0,0,0,.35)}
.stone.x{background:#1b1b1b;border:2px solid #000}
.stone.o{background:#f8f8f8;border:2px solid #555}
.controls{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0}
button{padding:7px 12px;border:1px solid #b99a63;background:#fff;border-radius:8px;cursor:pointer}
input[type=range]{width:100%}
.status{font-weight:700;color:#5d4a2a}
.moves{max-height:360px;overflow:auto;border:1px solid #e0d2b4;border-radius:8px;padding:8px;background:#fffdf7;font-size:13px;line-height:1.7}
.moves span{display:inline-block;min-width:110px}
.moves .cur{background:#fff1b8;border-radius:4px;padding:0 4px}
.legend{font-size:12px;color:#6a5b42;margin-top:6px}
@media(max-width:850px){.layout{grid-template-columns:1fr}.summary{grid-template-columns:repeat(2,1fr)}}
</style>
</head>
<body>
<main>
<h1>93,025 参数五子棋网络 vs Jack Alpha-Beta 引擎</h1>
<div class="sub">10 局 · 每步 64 次 MCTS · 随机中心 4 手开局 · 我方执 X / O 各 5 局<br>
对方：GitHub GomokuAI 的 Alpha-Beta + Zobrist 置换表 + 迭代加深（high 档，2 秒/步）；我方：<code>rapfi_policy.pt</code> + <code>value_net.pt</code> + MCTS 64 次/步。随机中心 4 手开局。</div>
<div class="summary">
  <div class="card">战绩<b>9 胜 1 负</b></div>
  <div class="card">胜率<b>90%</b></div>
  <div class="card">估算 Elo 差<b>+381.7</b></div>
  <div class="card">总耗时<b>230.4 秒</b></div>
</div>
<div id="games"></div>
</main>
<script>
const GAMES = __GAMES__;
const all = document.getElementById('games');
GAMES.forEach((g, gi) => {
  const myWin = g.result === 1, myLoss = g.result === 2;
  const resultText = myWin ? '我方胜' : (myLoss ? '我方负' : '和棋');
  const cls = myWin ? 'win' : (myLoss ? 'loss' : 'draw');
  const sec = document.createElement('section');
  sec.className = 'game';
  sec.innerHTML = `<div class="ghead"><h2>第 ${g.game} 局 · 我方执 ${g.my_color}</h2><span class="badge ${cls}">${resultText}</span></div>
    <div class="layout">
      <div>
        <div class="board" id="board${gi}"></div>
        <div class="controls">
          <button id="prev${gi}">上一手</button>
          <button id="next${gi}">下一手</button>
          <button id="auto${gi}">自动回放</button>
          <span class="status" id="status${gi}"></span>
        </div>
        <input type="range" id="range${gi}" min="0" max="${g.moves.length}" value="${g.moves.length}">
        <div class="legend">黑色 = X，白色 = O。滑块可回到任意一手。</div>
      </div>
      <div>
        <div class="moves" id="moves${gi}"></div>
      </div>
    </div>`;
  all.appendChild(sec);
  const boardEl = document.getElementById('board' + gi);
  const cells = [];
  for (let i = 0; i < 225; i++) {
    const c = document.createElement('div');
    c.className = 'cell';
    boardEl.appendChild(c);
    cells.push(c);
  }
  const status = document.getElementById('status' + gi);
  const range = document.getElementById('range' + gi);
  const movesEl = document.getElementById('moves' + gi);
  let step = g.moves.length;
  let timer = null;
  function render(n) {
    step = Math.max(0, Math.min(g.moves.length, n));
    for (let i = 0; i < 225; i++) {
      const old = cells[i].querySelector('.stone');
      if (old) old.remove();
    }
    for (let i = 0; i < step; i++) {
      const m = g.moves[i];
      const d = document.createElement('div');
      d.className = 'stone ' + (m.player === 'X' ? 'x' : 'o');
      d.title = `第 ${m.no} 手 ${m.player} (${m.r},${m.c})`;
      cells[m.r * 15 + m.c].appendChild(d);
    }
    status.textContent = step === 0 ? '开局前' : `第 ${step} 手：${g.moves[step-1].player} (${g.moves[step-1].r},${g.moves[step-1].c})`;
    range.value = step;
    movesEl.innerHTML = g.moves.map((m, i) => `<span class="${i < step ? 'cur' : ''}">${m.no}. ${m.player} (${m.r},${m.c})</span>`).join('');
    const cur = movesEl.querySelector('.cur:last-child');
    if (cur) cur.scrollIntoView({block:'nearest'});
  }
  range.oninput = () => { clearInterval(timer); timer = null; render(+range.value); };
  document.getElementById('prev' + gi).onclick = () => { clearInterval(timer); timer = null; render(step - 1); };
  document.getElementById('next' + gi).onclick = () => { clearInterval(timer); timer = null; render(step + 1); };
  document.getElementById('auto' + gi).onclick = () => {
    clearInterval(timer);
    if (step >= g.moves.length) render(0);
    timer = setInterval(() => {
      if (step >= g.moves.length) { clearInterval(timer); timer = null; return; }
      render(step + 1);
    }, 500);
  };
  render(step);
});
</script>
</body>
</html>'''
    html = html.replace('__GAMES__', json.dumps(games, ensure_ascii=False))
    out = ROOT / 'eval' / 'jack_student_match_10.html'
    out.write_text(html, encoding='utf-8')
    print('saved', out, 'games', len(games))
    for g in games:
        print(g['game'], g['my_color'], g['result'], g['moves_count'], 'winner', g['winner'])


if __name__ == '__main__':
    main()
