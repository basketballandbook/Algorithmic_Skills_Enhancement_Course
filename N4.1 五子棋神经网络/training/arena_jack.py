"""和 GitHub 上的 Jack 五子棋 Alpha-Beta 引擎（15×15）打 10 局。"""
import argparse
import json
import math
import random
import sys
import time
from pathlib import Path

import torch

ROOT = Path(__file__).resolve().parent
sys.path.append(str(ROOT / 'engines' / 'jack_gomoku' / 'src'))

from gomoku_engine.ai import AIPlayer, State  # noqa: E402

from gomoku import new_board, random_opening, drop, check_win, board_full  # noqa: E402
from model import PolicyValueNet, ValueNet  # noqa: E402
from mcts import choose_move  # noqa: E402


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--games', type=int, default=10)
    ap.add_argument('--simulations', type=int, default=64)
    ap.add_argument('--level', default='high', choices=['low', 'medium', 'high'])
    ap.add_argument('--policy', default='checkpoints/policy_iter2.pt')
    ap.add_argument('--value', default='checkpoints/value_net.pt')
    ap.add_argument('--seed', type=int, default=2027)
    ap.add_argument('--out', default='eval/jack_match_10.json')
    args = ap.parse_args()
    torch.manual_seed(args.seed)
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    policy = PolicyValueNet().to(device)
    policy.load_state_dict(torch.load(ROOT / args.policy, map_location='cpu', weights_only=True), strict=False)
    policy.eval()
    value = ValueNet().to(device)
    value.load_state_dict(torch.load(ROOT / args.value, map_location='cpu', weights_only=True))
    value.eval()
    presets = {
        'low': (2, 0.25, 12),
        'medium': (4, 0.8, 20),
        'high': (6, 2.0, 28),
    }
    depth, tlimit, branch = presets[args.level]
    engine = AIPlayer(size=15, max_depth=depth, time_limit=tlimit, max_branch=branch, seed=args.seed)
    wins = losses = draws = 0
    games_log = []
    t0 = time.time()
    for gi in range(args.games):
        rng = random.Random(args.seed + gi)
        board = new_board()
        random_opening(board, rng, 4)
        my_color = 1 if gi % 2 == 0 else 2
        player = 1
        moves = 4
        move_log = []
        result = 0
        while moves < 225:
            if player == my_color:
                r, c = choose_move(policy, value, board, player, device,
                                   simulations=args.simulations, temperature=0)
            else:
                state = State.from_board(board, turn=player)
                stats = engine.choose_move(state)
                m = stats.move
                r, c = m // 15, m % 15
            if board[r][c] != 0:
                print('illegal move', (r, c), 'by', 'net' if player == my_color else 'engine', flush=True)
                result = -1
                break
            drop(board, r, c, player)
            move_log.append({'no': moves + 1, 'player': 'X' if player == 1 else 'O', 'r': r, 'c': c})
            moves += 1
            if check_win(board, r, c, player):
                result = 1 if player == my_color else 2
                break
            if board_full(board):
                result = 0
                break
            player = 3 - player
        if result == 1:
            wins += 1
        elif result == 2:
            losses += 1
        elif result == 0:
            draws += 1
        games_log.append({'game': gi + 1, 'my_color': 'X' if my_color == 1 else 'O', 'result': result,
                          'moves': move_log, 'elapsed': time.time() - t0})
        print(f'game {gi+1}/{args.games} my_color {"X" if my_color==1 else "O"} result {result} moves {moves} elapsed {time.time()-t0:.1f}s', flush=True)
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
