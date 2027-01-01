"""用 Rapfi 老师数据训练新的 93,025 参数策略网络。"""
import argparse
import json
import random
import time
from pathlib import Path

import numpy as np
import torch
import torch.nn.functional as F

from model import PolicyNet

ROOT = Path(__file__).resolve().parent
SIZE = 15


def transform_x(x, k):
    if k & 1:
        x = x[:, :, ::-1]
    if k & 2:
        x = x[:, ::-1, :]
    if k & 4:
        x = x[::-1, ::-1, :]
    return x


def transform_y(y, k):
    r, c = divmod(int(y), SIZE)
    if k & 1:
        c = SIZE - 1 - c
    if k & 2:
        r = SIZE - 1 - r
    if k & 4:
        r, c = SIZE - 1 - r, SIZE - 1 - c
    return r * SIZE + c


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--data', default='data/rapfi_policy_data.npz')
    ap.add_argument('--out', default='checkpoints/rapfi_policy.pt')
    ap.add_argument('--epochs', type=int, default=25)
    ap.add_argument('--batch', type=int, default=256)
    ap.add_argument('--lr', type=float, default=0.002)
    ap.add_argument('--seed', type=int, default=2026)
    args = ap.parse_args()
    torch.manual_seed(args.seed)
    np.random.seed(args.seed)
    data = np.load(ROOT / args.data)
    X = data['X']; Y = data['Y'].astype(np.int64); G = data['G']
    games = sorted(set(int(g) for g in G))
    rng = random.Random(args.seed)
    rng.shuffle(games)
    val_games = set(games[:max(1, len(games) // 10)])
    val_mask = np.array([int(g) in val_games for g in G])
    tr = np.where(~val_mask)[0]
    va = np.where(val_mask)[0]
    print('positions', len(X), 'train', len(tr), 'val', len(va), 'games', len(games), flush=True)
    # 4 倍对称增强
    Xa, Ya = [], []
    for k in range(4):
        for idx in tr:
            Xa.append(transform_x(X[idx], k))
            Ya.append(transform_y(Y[idx], k))
    Xa = np.stack(Xa).astype(np.uint8)
    Ya = np.array(Ya, dtype=np.int64)
    print('augmented train', Xa.shape, flush=True)
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    net = PolicyNet().to(device)
    print('params', sum(p.numel() for p in net.parameters()), flush=True)
    opt = torch.optim.Adam(net.parameters(), lr=args.lr)
    history = []
    t0 = time.time()
    for ep in range(1, args.epochs + 1):
        net.train()
        perm = np.random.permutation(len(Xa))
        total = 0.0
        n = 0
        for s in range(0, len(perm), args.batch):
            ids = perm[s:s + args.batch]
            xb = torch.from_numpy(Xa[ids]).float().to(device)
            yb = torch.from_numpy(Ya[ids]).to(device)
            logits = net(xb)
            occ = (xb[:, 0] + xb[:, 1]) > 0
            logits = logits.masked_fill(occ.reshape(-1, SIZE * SIZE), -1e9)
            loss = F.cross_entropy(logits, yb)
            opt.zero_grad(); loss.backward(); opt.step()
            total += loss.item() * len(ids); n += len(ids)
        # validation
        net.eval()
        with torch.no_grad():
            xv = torch.from_numpy(X[va]).float().to(device)
            yv = torch.from_numpy(Y[va]).to(device)
            logits = net(xv)
            occ = (xv[:, 0] + xv[:, 1]) > 0
            logits = logits.masked_fill(occ.reshape(-1, SIZE * SIZE), -1e9)
            top = torch.topk(logits, 5).indices
            top1 = int((top[:, 0] == yv).sum())
            top5 = int((top == yv[:, None]).any(dim=1).sum())
        print(f'epoch {ep}/{args.epochs} loss {total/n:.4f} val_top1 {top1/len(va)*100:.2f}% val_top5 {top5/len(va)*100:.2f}% elapsed {time.time()-t0:.1f}s', flush=True)
        history.append({'epoch': ep, 'loss': total / n, 'top1': top1 / len(va), 'top5': top5 / len(va)})
    out = ROOT / args.out
    out.parent.mkdir(parents=True, exist_ok=True)
    torch.save(net.state_dict(), out)
    (out.with_suffix('.history.json')).write_text(json.dumps(history, ensure_ascii=False, indent=2), encoding='utf-8')
    print('saved', out, flush=True)


if __name__ == '__main__':
    main()
