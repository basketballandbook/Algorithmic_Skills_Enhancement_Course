"""两个策略/价值模型的对局评估。默认用 MCTS；加 --policy-only 只比策略头。"""
import argparse
import math
import random
import time
from pathlib import Path

import torch

from gomoku import new_board, random_opening, drop, check_win, board_full, encode
from model import PolicyValueNet, ValueNet
from mcts import choose_move

ROOT = Path(__file__).resolve().parent


def load_policy(path, device):
    net = PolicyValueNet().to(device)
    sd = torch.load(ROOT / path, map_location='cpu', weights_only=True)
    net.load_state_dict(sd, strict=False)
    net.eval()
    return net


def load_value(path, device):
    net = ValueNet().to(device)
    net.load_state_dict(torch.load(ROOT / path, map_location='cpu', weights_only=True))
    net.eval()
    return net


def policy_argmax(net, board, player, device):
    x = torch.from_numpy(encode(board, player)).float().unsqueeze(0).to(device)
    with torch.no_grad():
        logits = net.policy_only(x)[0].detach().clone()
    for r in range(15):
        for c in range(15):
            if board[r][c] != 0:
                logits[r * 15 + c] = -1e9
    idx = int(torch.argmax(logits))
    return idx // 15, idx % 15


def play_game(pa, va, pb, vb, device, seed, sims, policy_only):
    rng = random.Random(seed)
    board = new_board()
    random_opening(board, rng, 4)
    player = 1
    while True:
        if player == 1:
            if policy_only:
                move = policy_argmax(pa, board, player, device)
            else:
                move = choose_move(pa, va, board, player, device, simulations=sims, temperature=0)
        else:
            if policy_only:
                move = policy_argmax(pb, board, player, device)
            else:
                move = choose_move(pb, vb, board, player, device, simulations=sims, temperature=0)
        r, c = move
        drop(board, r, c, player)
        if check_win(board, r, c, player):
            return player
        if board_full(board):
            return 0
        player = 3 - player


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--policy-a', default='../code/data/policy_cnn.pt')
    ap.add_argument('--value-a', default='checkpoints/value_net.pt')
    ap.add_argument('--policy-b', default='checkpoints/policy_iter1.pt')
    ap.add_argument('--value-b', default='checkpoints/value_iter1.pt')
    ap.add_argument('--games', type=int, default=12)
    ap.add_argument('--simulations', type=int, default=64)
    ap.add_argument('--seed', type=int, default=3000)
    ap.add_argument('--policy-only', action='store_true')
    args = ap.parse_args()
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    pa = load_policy(args.policy_a, device); pb = load_policy(args.policy_b, device)
    va = None if args.policy_only else load_value(args.value_a, device)
    vb = None if args.policy_only else load_value(args.value_b, device)
    w = 0; l = 0; d = 0
    t0 = time.time()
    for i in range(args.games):
        # 偶数局 A 先手，奇数局 B 先手
        if i % 2 == 0:
            res = play_game(pa, va, pb, vb, device, args.seed + i, args.simulations, args.policy_only)
            if res == 1: w += 1
            elif res == 2: l += 1
            else: d += 1
        else:
            res = play_game(pb, vb, pa, va, device, args.seed + i, args.simulations, args.policy_only)
            if res == 2: w += 1
            elif res == 1: l += 1
            else: d += 1
        if (i + 1) % max(1, args.games // 10) == 0:
            print(f'game {i+1}/{args.games} score {w}-{l}-{d} elapsed {time.time()-t0:.1f}s', flush=True)
    score = (w + 0.5 * d) / max(1, args.games)
    if 0 < score < 1:
        elo = -400 * math.log10(1 / score - 1)
    else:
        elo = 800 if score >= 1 else -800
    print(f'FINAL A vs B: {w} wins, {l} losses, {d} draws, score {score:.3f}, Elo diff {elo:+.1f}', flush=True)


if __name__ == '__main__':
    main()
