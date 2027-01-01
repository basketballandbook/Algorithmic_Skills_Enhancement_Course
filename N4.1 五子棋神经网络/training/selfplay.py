"""用当前策略网络 + 价值网络 + MCTS 自我对弈，记录访问次数分布和胜负。"""
import argparse
import random
import time
from pathlib import Path

import numpy as np
import torch

from gomoku import new_board, random_opening, drop, check_win, board_full, encode
from model import load_from_policy, ValueNet
from mcts import choose_move

ROOT = Path(__file__).resolve().parent


def play_game(policy, value, device, rng, simulations, add_noise):
    board = new_board()
    random_opening(board, rng, 4)
    player = 1
    ply = 4
    xs, ps, targets = [], [], []
    while True:
        if ply >= 4:
            xs.append(encode(board, player))
            ps.append(player)
            temp = 1.0 if ply < 8 else 0.0
            move, counts, _ = choose_move(policy, value, board, player, device,
                                       simulations=simulations, temperature=temp,
                                       add_noise=add_noise, rng=rng, return_counts=True)
            total = sum(counts)
            if total > 0:
                target = np.array(counts, dtype=np.float32) / total
            else:
                target = np.zeros(225, dtype=np.float32)
            targets.append(target.astype(np.float16))
        else:
            cells = [(r, c) for r in range(15) for c in range(15) if board[r][c] == 0]
            move = cells[rng.randrange(len(cells))]
        r, c = move
        drop(board, r, c, player)
        ply += 1
        if check_win(board, r, c, player):
            return xs, ps, targets, player
        if board_full(board):
            return xs, ps, targets, 0
        player = 3 - player


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--games', type=int, default=50)
    ap.add_argument('--simulations', type=int, default=64)
    ap.add_argument('--out', default='data/selfplay_iter0.npz')
    ap.add_argument('--seed', type=int, default=2027)
    ap.add_argument('--noise', action='store_true')
    ap.add_argument('--policy', default='../code/data/policy_cnn.pt')
    ap.add_argument('--value', default='checkpoints/value_net.pt')
    args = ap.parse_args()
    torch.manual_seed(args.seed)
    rng = random.Random(args.seed)
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    policy = load_from_policy(device, policy_ckpt=ROOT / args.policy)[0].eval()
    value = ValueNet().to(device)
    value.load_state_dict(torch.load(ROOT / args.value, map_location='cpu', weights_only=True))
    value.eval()
    print('device', device, 'games', args.games, 'sims', args.simulations, flush=True)
    t0 = time.time()
    all_x, all_p, all_t, all_y, all_g = [], [], [], [], []
    outcomes = [0, 0, 0]
    for g in range(1, args.games + 1):
        xs, ps, targets, winner = play_game(policy, value, device, rng, args.simulations, args.noise)
        for x, p, target in zip(xs, ps, targets):
            y = 0.0 if winner == 0 else (1.0 if winner == p else -1.0)
            all_x.append(x); all_p.append(p); all_t.append(target)
            all_y.append(y); all_g.append(g)
        if winner == 1: outcomes[0] += 1
        elif winner == 2: outcomes[1] += 1
        else: outcomes[2] += 1
        if g % max(1, args.games // 10) == 0:
            print(f'game {g}/{args.games} positions {len(all_x)} outcomes {outcomes} elapsed {time.time()-t0:.1f}s', flush=True)
    X = np.stack(all_x).astype(np.uint8)
    P = np.stack(all_t).astype(np.float16)
    Y = np.array(all_y, dtype=np.float32)
    G = np.array(all_g, dtype=np.int32)
    out = ROOT / args.out
    out.parent.mkdir(parents=True, exist_ok=True)
    np.savez(out, X=X, P=P, Y=Y, G=G)
    print('saved', out, 'shape', X.shape, 'value mean', float(Y.mean()), 'outcomes', outcomes, flush=True)


if __name__ == '__main__':
    main()
