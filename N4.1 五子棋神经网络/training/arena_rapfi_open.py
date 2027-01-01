"""Rapfi 学生 + 旧价值 + MCTS vs Rapfi 2025，10 局，随机 4 手开局。"""
import argparse
import json
import math
import random
import time
from pathlib import Path

import torch

from gomoku import new_board, random_opening, drop, check_win, board_full
from model import PolicyValueNet, ValueNet
from mcts import choose_move
from rapfi_protocol import RapfiBoard

ROOT = Path(__file__).resolve().parent


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--games', type=int, default=10)
    ap.add_argument('--simulations', type=int, default=64)
    ap.add_argument('--turn-ms', type=int, default=1000)
    ap.add_argument('--policy', default='checkpoints/rapfi_policy.pt')
    ap.add_argument('--value', default='checkpoints/value_net.pt')
    ap.add_argument('--seed', type=int, default=2030)
    ap.add_argument('--out', default='eval/rapfi_student_match_10.json')
    args = ap.parse_args()
    torch.manual_seed(args.seed)
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    policy = PolicyValueNet().to(device)
    policy.load_state_dict(torch.load(ROOT / args.policy, map_location='cpu', weights_only=True), strict=False)
    policy.eval()
    value = ValueNet().to(device)
    value.load_state_dict(torch.load(ROOT / args.value, map_location='cpu', weights_only=True))
    value.eval()
    engine = RapfiBoard(turn_ms=args.turn_ms)
    wins = losses = draws = 0
    games_log = []
    t0 = time.time()
    for gi in range(args.games):
        rng = random.Random(args.seed + gi)
        board = new_board()
        random_opening(board, rng, 4)
        history = []
        for r in range(15):
            for c in range(15):
                if board[r][c] != 0:
                    history.append((r, c, board[r][c]))
        my_color = 1 if gi % 2 == 0 else 2
        player = 1
        moves = 4
        move_log = []
        result = 0
        try:
            while moves < 225:
                if player == my_color:
                    r, c = choose_move(policy, value, board, player, device,
                                       simulations=args.simulations, temperature=0)
                else:
                    r, c = engine.query(history)
                if board[r][c] != 0:
                    raise RuntimeError(f'illegal {(r, c)}')
                drop(board, r, c, player)
                history.append((r, c, player))
                move_log.append({'no': moves + 1, 'player': 'X' if player == 1 else 'O', 'r': r, 'c': c})
                moves += 1
                if check_win(board, r, c, player):
                    result = 1 if player == my_color else 2
                    break
                if board_full(board):
                    result = 0
                    break
                player = 3 - player
        except Exception as e:
            print('game error', gi + 1, e, flush=True)
            result = -1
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
