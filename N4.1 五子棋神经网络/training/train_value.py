"""用自对弈胜负训练价值头。策略网络和卷积主干冻结，只训练 vf1/vf2。"""
import argparse
import json
import random
import time
from pathlib import Path

import numpy as np
import torch
import torch.nn as nn

from model import load_from_policy

ROOT = Path(__file__).resolve().parent


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--data', default='data/value_bootstrap.npz')
    ap.add_argument('--out', default='checkpoints/value_bootstrap.pt')
    ap.add_argument('--epochs', type=int, default=8)
    ap.add_argument('--batch', type=int, default=512)
    ap.add_argument('--lr', type=float, default=0.001)
    ap.add_argument('--unfreeze', action='store_true')
    args = ap.parse_args()
    data = np.load(ROOT / args.data)
    X = data['X']
    Y = data['Y'].astype(np.float32)
    G = data['G']
    games = sorted(set(int(g) for g in G))
    rng = random.Random(2026)
    rng.shuffle(games)
    nval = max(1, len(games) // 10)
    val_games = set(games[:nval])
    val_mask = np.array([int(g) in val_games for g in G])
    tr_idx = np.where(~val_mask)[0]
    va_idx = np.where(val_mask)[0]
    print('positions', len(X), 'train', len(tr_idx), 'val', len(va_idx), 'games', len(games), flush=True)
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    net, _, _ = load_from_policy(device)
    if not args.unfreeze:
        for p in net.c1.parameters(): p.requires_grad = False
        for p in net.c2.parameters(): p.requires_grad = False
        for p in net.c3.parameters(): p.requires_grad = False
        for p in net.c4.parameters(): p.requires_grad = False
        for p in net.head.parameters(): p.requires_grad = False
        trainable = list(net.vf1.parameters()) + list(net.vf2.parameters())
    else:
        for p in net.head.parameters(): p.requires_grad = False
        trainable = [p for p in net.parameters() if p.requires_grad]
    opt = torch.optim.Adam(trainable, lr=args.lr)
    loss_fn = nn.MSELoss()
    ytr = torch.from_numpy(Y[tr_idx])
    yva = torch.from_numpy(Y[va_idx])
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
            _, v = net(xb)
            loss = loss_fn(v, yb)
            opt.zero_grad(); loss.backward(); opt.step()
            total += loss.item() * len(ids); n += len(ids)
        # validation
        net.eval()
        se = 0.0; correct = 0; decisive = 0; preds = []
        with torch.no_grad():
            for s in range(0, len(va_idx), args.batch):
                ids = va_idx[s:s + args.batch]
                xb = torch.from_numpy(X[ids]).float().to(device)
                _, v = net(xb)
                preds.append(v.cpu())
        pv = torch.cat(preds).numpy()
        yv = Y[va_idx]
        se = float(np.mean((pv - yv) ** 2))
        m = yv != 0
        if m.any():
            correct = int(np.sum(np.sign(pv[m]) == np.sign(yv[m])))
            decisive = int(m.sum())
        sign_acc = correct / decisive if decisive else 0.0
        print(f'epoch {ep}/{args.epochs} train_mse {total/n:.4f} val_mse {se:.4f} sign_acc {sign_acc*100:.2f}% ({correct}/{decisive}) elapsed {time.time()-t0:.1f}s', flush=True)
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
