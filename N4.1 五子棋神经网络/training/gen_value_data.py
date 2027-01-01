"""用当前策略网络（不加 MCTS、不用老师）自对弈，生成带胜负的价值训练数据。"""
import argparse
import random
import time
from pathlib import Path

import numpy as np
import torch

from gomoku import new_board, encode, check_win, board_full, drop, random_opening
from model import load_from_policy

ROOT = Path(__file__).resolve().parent


def choose_move(net, board, player, ply, rng, device):
    x = torch.from_numpy(encode(board, player)).float().unsqueeze(0).to(device)
    with torch.inference_mode():
        logits = net.policy_only(x)[0]
    mask = torch.tensor([[v != 0 for v in row] for row in board], dtype=torch.bool, device=device).reshape(-1)
    logits = logits.masked_fill(mask, -1e9)
    # 前几手温度高一点，后面更接近网络强棋
    temperature = 1.0 if ply < 8 else (0.4 if ply < 20 else 0.1)
    probs = torch.softmax(logits / temperature, dim=0).cpu().numpy()
    idx = rng.choices(range(225), weights=probs, k=1)[0]
    return idx // 15, idx % 15


def play_game(net, rng, device):
    board = new_board()
    random_opening(board, rng, 4)
    player = 1
    ply = 4
    xs, ps = [], []
    while True:
        if ply >= 4:
            xs.append(encode(board, player))
            ps.append(player)
        r, c = choose_move(net, board, player, ply, rng, device)
        drop(board, r, c, player)
        ply += 1
        if check_win(board, r, c, player):
            return xs, ps, player
        if board_full(board):
            return xs, ps, 0
        player = 3 - player


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--games', type=int, default=2000)
    ap.add_argument('--out', default='data/value_bootstrap.npz')
    ap.add_argument('--seed', type=int, default=2026)
    args = ap.parse_args()
    torch.manual_seed(args.seed)
    rng = random.Random(args.seed)
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    net, _, _ = load_from_policy(device)
    net.eval()
    print('device', device, 'games', args.games, flush=True)
    t0 = time.time()
    all_x, all_p, all_y, all_g = [], [], [], []
    outcome_count = [0, 0, 0]  # 黑胜、白胜、平
    positions = 0
    for g in range(1, args.games + 1):
        xs, ps, winner = play_game(net, rng, device)
        for x, p in zip(xs, ps):
            y = 0.0
            if winner:
                y = 1.0 if winner == p else -1.0
            all_x.append(x)
            all_p.append(p)
            all_y.append(y)
            all_g.append(g)
        positions += len(xs)
        if winner == 1:
            outcome_count[0] += 1
        elif winner == 2:
            outcome_count[1] += 1
        else:
            outcome_count[2] += 1
        if g % max(1, args.games // 10) == 0:
            print(f'game {g}/{args.games} positions {positions} outcomes {outcome_count} elapsed {time.time()-t0:.1f}s', flush=True)
    X = np.stack(all_x).astype(np.uint8)
    P = np.array(all_p, dtype=np.uint8)
    Y = np.array(all_y, dtype=np.float32)
    G = np.array(all_g, dtype=np.int32)
    out = ROOT / args.out
    out.parent.mkdir(parents=True, exist_ok=True)
    np.savez(out, X=X, P=P, Y=Y, G=G)
    print('saved', out, 'shape', X.shape, 'value mean', float(Y.mean()), 'outcomes', outcome_count, flush=True)


if __name__ == '__main__':
    main()
