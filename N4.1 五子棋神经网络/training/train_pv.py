"""用 MCTS 自我对弈数据训练策略网络和价值网络。"""
import argparse
import json
import random
import time
from pathlib import Path

import numpy as np
import torch
import torch.nn as nn

from model import PolicyValueNet, ValueNet, load_from_policy
from gomoku import SIZE

ROOT = Path(__file__).resolve().parent


def transform_x(x, k):
    if k & 1:
        x = torch.flip(x, dims=[3])
    if k & 2:
        x = torch.flip(x, dims=[2])
    if k & 4:
        x = torch.rot90(x, 1, dims=[2, 3])
    return x


def transform_p(p, k):
    p = p.reshape(-1, SIZE, SIZE)
    if k & 1:
        p = torch.flip(p, dims=[2])
    if k & 2:
        p = torch.flip(p, dims=[1])
    if k & 4:
        p = torch.rot90(p, 1, dims=[1, 2])
    return p.reshape(-1, SIZE * SIZE)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--data', default='data/selfplay_iter0.npz')
    ap.add_argument('--policy-in', default='../code/data/policy_cnn.pt')
    ap.add_argument('--value-in', default='checkpoints/value_net.pt')
    ap.add_argument('--policy-out', default='checkpoints/policy_iter1.pt')
    ap.add_argument('--value-out', default='checkpoints/value_iter1.pt')
    ap.add_argument('--epochs', type=int, default=6)
    ap.add_argument('--batch', type=int, default=256)
    ap.add_argument('--lr-policy', type=float, default=0.0005)
    ap.add_argument('--lr-value', type=float, default=0.001)
    args = ap.parse_args()
    data = np.load(ROOT / args.data)
    X = data['X']
    P = data['P'].astype(np.float32)
    Y = data['Y'].astype(np.float32)
    G = data['G']
    games = sorted(set(int(g) for g in G))
    rng = random.Random(2026)
    rng.shuffle(games)
    val_games = set(games[:max(1, len(games) // 10)])
    val_mask = np.array([int(g) in val_games for g in G])
    tr_idx = np.where(~val_mask)[0]
    va_idx = np.where(val_mask)[0]
    print('positions', len(X), 'train', len(tr_idx), 'val', len(va_idx), flush=True)
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    policy, _, _ = load_from_policy(device)
    policy.load_state_dict(torch.load(ROOT / args.policy_in, map_location='cpu', weights_only=True), strict=False)
    value = ValueNet().to(device)
    value.load_state_dict(torch.load(ROOT / args.value_in, map_location='cpu', weights_only=True))
    policy.train(); value.train()
    opt_p = torch.optim.Adam(policy.parameters(), lr=args.lr_policy)
    opt_v = torch.optim.Adam(value.parameters(), lr=args.lr_value)
    history = []
    t0 = time.time()
    for ep in range(1, args.epochs + 1):
        perm = np.random.permutation(tr_idx)
        pl_sum = 0.0; vl_sum = 0.0; n = 0
        for s in range(0, len(perm), args.batch):
            ids = perm[s:s + args.batch]
            xb = torch.from_numpy(X[ids]).float().to(device)
            pb = torch.from_numpy(P[ids]).float().to(device)
            yb = torch.from_numpy(Y[ids]).to(device)
            k = np.random.randint(8)
            xb = transform_x(xb, k)
            pb = transform_p(pb, k)
            logits, _ = policy(xb)
            occ = (xb[:, 0] + xb[:, 1]) > 0
            logits = logits.masked_fill(occ.reshape(-1, SIZE * SIZE), -1e9)
            logp = torch.log_softmax(logits, dim=1)
            ploss = -(pb * logp).sum(dim=1).mean()
            v = value(xb)
            vloss = ((v - yb) ** 2).mean()
            opt_p.zero_grad(); opt_v.zero_grad()
            (ploss + vloss).backward()
            opt_p.step(); opt_v.step()
            pl_sum += ploss.item() * len(ids); vl_sum += vloss.item() * len(ids); n += len(ids)
        policy.eval(); value.eval()
        with torch.no_grad():
            xv = torch.from_numpy(X[va_idx]).float().to(device)
            pv = torch.from_numpy(P[va_idx]).float().to(device)
            yv = torch.from_numpy(Y[va_idx]).to(device)
            logits, _ = policy(xv)
            occ = (xv[:, 0] + xv[:, 1]) > 0
            logits = logits.masked_fill(occ.reshape(-1, SIZE * SIZE), -1e9)
            logp = torch.log_softmax(logits, dim=1)
            vploss = float(-(pv * logp).sum(dim=1).mean().item())
            vv = value(xv)
            vvloss = float(((vv - yv) ** 2).mean().item())
        print(f'epoch {ep}/{args.epochs} policy_loss {pl_sum/n:.4f} value_loss {vl_sum/n:.4f} val_policy {vploss:.4f} val_value {vvloss:.4f} elapsed {time.time()-t0:.1f}s', flush=True)
        history.append({'epoch': ep, 'policy_loss': pl_sum / n, 'value_loss': vl_sum / n,
                        'val_policy': vploss, 'val_value': vvloss})
        policy.train(); value.train()
    policy.eval(); value.eval()
    pout = ROOT / args.policy_out; vout = ROOT / args.value_out
    pout.parent.mkdir(parents=True, exist_ok=True)
    torch.save(policy.state_dict(), pout)
    torch.save(value.state_dict(), vout)
    (pout.with_suffix('.history.json')).write_text(json.dumps(history, ensure_ascii=False, indent=2), encoding='utf-8')
    print('saved', pout, vout, flush=True)


if __name__ == '__main__':
    main()
