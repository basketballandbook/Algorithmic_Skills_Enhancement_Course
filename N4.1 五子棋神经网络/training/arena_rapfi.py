"""和 Gomocup 官方 Rapfi 2025（Piskvork 协议）打 10 局。"""
import argparse
import json
import math
import re
import subprocess
import time
from pathlib import Path

import torch

ROOT = Path(__file__).resolve().parent
ENGINE_DIR = ROOT / 'engines' / 'rapfi_gomocup' / 'rapfi25'

from gomoku import new_board, drop, check_win, board_full  # noqa: E402
from model import PolicyValueNet, ValueNet  # noqa: E402
from mcts import choose_move  # noqa: E402

COORD = re.compile(r'^(\d+),(\d+)$')


class Rapfi:
    def __init__(self, exe='pbrain-rapfi_avx2.exe'):
        self.p = subprocess.Popen(
            [str(ENGINE_DIR / exe)], cwd=str(ENGINE_DIR),
            stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
            text=True, encoding='utf-8', errors='replace', bufsize=1)

    def send(self, cmd):
        self.p.stdin.write(cmd + '\n')
        self.p.stdin.flush()

    def read_until(self, kind='move', timeout=120):
        start = time.time()
        while time.time() - start < timeout:
            line = self.p.stdout.readline()
            if not line:
                raise RuntimeError('Rapfi closed stdout')
            s = line.strip()
            if kind == 'ok' and s.upper() == 'OK':
                return s
            if kind == 'move':
                m = COORD.match(s)
                if m:
                    return int(m.group(1)), int(m.group(2))
                if s.upper().startswith('ERROR'):
                    raise RuntimeError('Rapfi error: ' + s)
        raise TimeoutError('Rapfi reply timeout')

    def start(self, turn_ms=1000):
        self.send('START 15')
        self.read_until('ok')
        self.send('INFO RULE 0')
        self.send(f'INFO TIMEOUT_TURN {turn_ms}')
        self.send('INFO TIMEOUT_MATCH 600000')
        self.send('INFO MAX_DEPTH 99')

    def begin(self):
        self.send('BEGIN')
        return self.read_until('move')

    def turn(self, r, c):
        self.send(f'TURN {r},{c}')
        return self.read_until('move')

    def close(self):
        try:
            self.send('END')
        except Exception:
            pass
        try:
            self.p.terminate()
        except Exception:
            pass


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--games', type=int, default=10)
    ap.add_argument('--simulations', type=int, default=64)
    ap.add_argument('--turn-ms', type=int, default=1000)
    ap.add_argument('--policy', default='checkpoints/policy_iter2.pt')
    ap.add_argument('--value', default='checkpoints/value_net.pt')
    ap.add_argument('--seed', type=int, default=2029)
    ap.add_argument('--out', default='eval/rapfi_match_10.json')
    args = ap.parse_args()
    torch.manual_seed(args.seed)
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    policy = PolicyValueNet().to(device)
    policy.load_state_dict(torch.load(ROOT / args.policy, map_location='cpu', weights_only=True), strict=False)
    policy.eval()
    value = ValueNet().to(device)
    value.load_state_dict(torch.load(ROOT / args.value, map_location='cpu', weights_only=True))
    value.eval()
    engine = Rapfi()
    wins = losses = draws = 0
    games_log = []
    t0 = time.time()
    for gi in range(args.games):
        engine.start(args.turn_ms)
        board = new_board()
        my_color = 1 if gi % 2 == 0 else 2
        player = 1
        moves = 0
        move_log = []
        result = 0
        try:
            if my_color == 1:
                # 我方先手：先由网络下第一手，再把这一手作为对手着法告诉 Rapfi
                r, c = choose_move(policy, value, board, 1, device, simulations=args.simulations, temperature=0)
            else:
                # Rapfi 先手
                r, c = engine.begin()
                player = 1
            while moves < 225:
                if board[r][c] != 0:
                    raise RuntimeError(f'illegal move {(r, c)}')
                drop(board, r, c, player)
                move_log.append({'no': moves + 1, 'player': 'X' if player == 1 else 'O', 'r': r, 'c': c})
                moves += 1
                if check_win(board, r, c, player):
                    result = 1 if player == my_color else 2
                    break
                if board_full(board):
                    result = 0
                    break
                other = 3 - player
                if other == my_color:
                    r, c = choose_move(policy, value, board, other, device, simulations=args.simulations, temperature=0)
                else:
                    r, c = engine.turn(r, c)
                player = other
        except Exception as e:
            print('game error', e, flush=True)
            result = -1
            break
        if result == 1:
            wins += 1
        elif result == 2:
            losses += 1
        elif result == 0:
            draws += 1
        games_log.append({'game': gi + 1, 'my_color': 'X' if my_color == 1 else 'O', 'result': result,
                          'moves': move_log, 'elapsed': time.time() - t0})
        print(f'game {gi+1}/{args.games} my_color {"X" if my_color==1 else "O"} result {result} moves {moves} elapsed {time.time()-t0:.1f}s', flush=True)
    engine.close()
    score = (wins + 0.5 * draws) / max(1, args.games)
    if 0 < score < 1:
        elo = -400 * math.log10(1 / score - 1)
    else:
        elo = 800 if score >= 1 else -800
    out = ROOT / args.out
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({'games': games_log, 'wins': wins, 'losses': losses, 'draws': draws, 'elo': elo}, ensure_ascii=False, indent=2), encoding='utf-8')
    print(f'FINAL network {wins} wins, {losses} losses, {draws} draws, score {score:.3f}, Elo {elo:+.1f}', flush=True)
    print('saved', out, flush=True)


if __name__ == '__main__':
    main()
