"""训练独立的价值网络：输入当前玩家视角的 2 张棋盘，输出胜率。"""
import argparse
import json
import random
import time
from pathlib import Path

import numpy as np
import torch
import torch.nn as nn

from model import ValueNet

ROOT = Path(__file__).resolve().parent


def augment(x, k):
    # x: [B,2,15,15]
    if k & 1:
        x = torch.flip(x, dims=[3])
    if k & 2:
        x = torch.flip(x, dims=[2])
    if k & 4:
        x = torch.rot90(x, 1, dims=[2, 3])
    return x


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--data', default='data/value_bootstrap.npz')
    ap.add_argument('--out', default='checkpoints/value_net.pt')
    ap.add_argument('--epochs', type=int, default=12)
    ap.add_argument('--batch', type=int, default=512)
    ap.add_argument('--lr', type=float, default=0.001)
    ap.add_argument('--augment', action='store_true')
    args = ap.parse_args()
    data = np.load(ROOT / args.data)
    X = data['X']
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
    net = ValueNet().to(device)
    opt = torch.optim.Adam(net.parameters(), lr=args.lr)
    loss_fn = nn.MSELoss()
    best = 1e9
    best_state = None
    history = []
    t0 = time.time()
    for ep in range(1, args.epochs + 1):
        net.train()
        perm = np.random.permutation(tr_idx)
        total = 0.0
        n = 0
        for s in range(0, len(perm), args.batch):
            ids = perm[s:s + args.batch]
            xb = torch.from_numpy(X[ids]).float().to(device)
            yb = torch.from_numpy(Y[ids]).to(device)
            if args.augment:
                xb = augment(xb, np.random.randint(8))
            v = net(xb)
            loss = loss_fn(v, yb)
            opt.zero_grad(); loss.backward(); opt.step()
            total += loss.item() * len(ids); n += len(ids)
        net.eval()
        preds = []
        with torch.no_grad():
            for s in range(0, len(va_idx), args.batch):
                ids = va_idx[s:s + args.batch]
                xb = torch.from_numpy(X[ids]).float().to(device)
                preds.append(net(xb).cpu())
        pv = torch.cat(preds).numpy()
        yv = Y[va_idx]
        se = float(np.mean((pv - yv) ** 2))
        m = yv != 0
        sign_acc = float(np.mean(np.sign(pv[m]) == np.sign(yv[m]))) if m.any() else 0.0
        print(f'epoch {ep}/{args.epochs} train_mse {total/n:.4f} val_mse {se:.4f} sign_acc {sign_acc*100:.2f}% elapsed {time.time()-t0:.1f}s', flush=True)
        history.append({'epoch': ep, 'train_mse': total / n, 'val_mse': se, 'sign_acc': sign_acc})
        if se < best:
            best = se
            best_state = {k: v.detach().cpu().clone() for k, v in net.state_dict().items()}
    net.load_state_dict(best_state)
    out = ROOT / args.out
    out.parent.mkdir(parents=True, exist_ok=True)
    torch.save(best_state, out)
    (out.with_suffix('.history.json')).write_text(json.dumps(history, ensure_ascii=False, indent=2), encoding='utf-8')
    print('saved', out, 'best_val_mse', best, flush=True)


if __name__ == '__main__':
    main()
