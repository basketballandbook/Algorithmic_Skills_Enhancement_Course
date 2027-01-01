# 全盘策略网络训练脚本：在 code 目录运行，需要 PyTorch 和 GPU
# 数据来自 data/policy_data.jsonl；训练好的模型写到 data/policy_cnn.pt
import json, time
from pathlib import Path
import numpy as np
import torch
import torch.nn as nn
from torch.utils.data import Dataset, DataLoader

ROOT = Path(__file__).resolve().parent
records = []
with open(ROOT / 'data/policy_data.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        rec = json.loads(line)
        b = rec['b']; p = int(rec['p']); a = [(int(r), int(c)) for r, c in rec['a']]
        board = np.frombuffer(b.encode('ascii'), dtype=np.uint8).reshape(15, 15) - 48
        records.append((int(rec['g']), board, p, a, int(rec['r'])))
print('records', len(records))

games = sorted({r[0] for r in records})
rng = np.random.default_rng(20250303)
gperm = rng.permutation(len(games))
val_games = {games[i] for i in gperm[:max(1, len(games) // 10)]}
train_recs = [r for r in records if r[0] not in val_games]
val_recs = [r for r in records if r[0] in val_games]
print('train', len(train_recs), 'val', len(val_recs))

def make_x(board, p):
    x = np.zeros((2, 15, 15), dtype=np.uint8)
    x[0] = (board == p)
    x[1] = (board != 0) & (board != p)
    return x

def trans_board(board, f):
    if f == 0: return board
    if f == 1: return board[:, ::-1]
    if f == 2: return board[::-1, :]
    return board[::-1, ::-1]

def trans_labels(a, f):
    out = []
    for r, c in a:
        if f == 0: rr, cc = r, c
        elif f == 1: rr, cc = r, 14 - c
        elif f == 2: rr, cc = 14 - r, c
        else: rr, cc = 14 - r, 14 - c
        out.append((rr, cc))
    return out

xs_tr = []; ys_tr = []; rs_tr = []
for g, board, p, a, reason in train_recs:
    for f in range(4):
        b2 = trans_board(board, f)
        xs_tr.append(make_x(b2, p))
        ys_tr.append(trans_labels(a, f))
        rs_tr.append(reason)
xs_tr = np.stack(xs_tr)
ys_tr = [np.array([r * 15 + c for r, c in a], dtype=np.int64) for a in ys_tr]
print('train aug', xs_tr.shape)

xs_va = np.stack([make_x(b, p) for g, b, p, a, reason in val_recs])
ys_va = [np.array([r * 15 + c for r, c in a], dtype=np.int64) for g, b, p, a, reason in val_recs]
rs_va = np.array([r for g, b, p, a, r in val_recs])

class DS(Dataset):
    def __len__(self): return len(xs_tr)
    def __getitem__(self, i): return xs_tr[i], ys_tr[i], rs_tr[i]

def collate(batch):
    x = torch.from_numpy(np.stack([b[0] for b in batch])).float()
    q = torch.zeros(len(batch), 225, dtype=torch.float32)
    r = []
    for i, (_, a, reason) in enumerate(batch):
        q[i, torch.from_numpy(a)] = 1.0 / len(a)
        r.append(reason)
    return x, q, r

loader = DataLoader(DS(), batch_size=256, shuffle=True, collate_fn=collate, num_workers=0)
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
print('device', device)

class Net(nn.Module):
    def __init__(self):
        super().__init__()
        self.c1 = nn.Conv2d(2, 32, 3, padding=1)
        self.c2 = nn.Conv2d(32, 64, 3, padding=1)
        self.c3 = nn.Conv2d(64, 64, 3, padding=1)
        self.c4 = nn.Conv2d(64, 64, 3, padding=1)
        self.head = nn.Conv2d(64, 1, 1)
    def forward(self, x):
        x = torch.relu(self.c1(x))
        x = torch.relu(self.c2(x))
        x = torch.relu(self.c3(x))
        x = torch.relu(self.c4(x))
        return self.head(x).reshape(-1, 225)

net = Net().to(device)
print('params', sum(p.numel() for p in net.parameters()))
opt = torch.optim.Adam(net.parameters(), lr=0.002, weight_decay=1e-4)

def eval_np(xs, ys, rs):
    net.eval()
    total_top1 = 0; total_top5 = 0; total = 0; loss = 0.0
    cats = {0:[0,0],1:[0,0],2:[0,0],3:[0,0],4:[0,0],5:[0,0]}
    with torch.no_grad():
        for s in range(0, len(xs), 512):
            xb = torch.from_numpy(xs[s:s+512]).float().to(device)
            lb = ys[s:s+512]; rb = rs[s:s+512]
            logits = net(xb)
            occ = (xb[:, 0] + xb[:, 1]) > 0
            logits = logits.masked_fill(occ.reshape(-1, 225), -1e9)
            p = torch.softmax(logits, dim=1).cpu().numpy()
            for i, a in enumerate(lb):
                order = np.argsort(-p[i])[:5]
                hit1 = int(order[0]) in a; hit5 = any(int(v) in a for v in order)
                total_top1 += hit1; total_top5 += hit5; total += 1
                reason = int(rb[i])
                cats[reason][0] += hit1; cats[reason][1] += 1
                loss += -np.log(max(p[i, a].sum() / len(a), 1e-12))
    net.train()
    return total_top1/total, total_top5/total, loss/total, {k:(v[0]/v[1] if v[1] else 0, v[1]) for k,v in cats.items()}

history = []
best = -1; best_state = None
t0 = time.time()
for ep in range(1, 26):
    net.train(); total_loss = 0.0; n = 0
    for x, q, r in loader:
        x = x.to(device); q = q.to(device)
        logits = net(x)
        occ = (x[:, 0] + x[:, 1]) > 0
        logits = logits.masked_fill(occ.reshape(-1, 225), -1e9)
        logp = torch.log_softmax(logits, dim=1)
        loss = -(q * logp).sum(dim=1).mean()
        opt.zero_grad(); loss.backward(); opt.step()
        total_loss += loss.item() * len(x); n += len(x)
    va1, va5, valoss, cats = eval_np(xs_va, ys_va, rs_va)
    history.append({'ep': ep, 'loss': total_loss/n, 'top1': va1, 'top5': va5, 'val_loss': valoss,
                    'cats': {str(k): v[0] for k,v in cats.items()}})
    print(f'ep {ep:2d} loss {total_loss/n:.4f} top1 {va1*100:.2f}% top5 {va5*100:.2f}% cats 0/1/2/3/4 {cats[0][0]*100:.1f}/{cats[1][0]*100:.1f}/{cats[2][0]*100:.1f}/{cats[3][0]*100:.1f}/{cats[4][0]*100:.1f} time {time.time()-t0:.1f}s')
    if va1 > best:
        best = va1
        best_state = {k: v.detach().cpu().clone() for k, v in net.state_dict().items()}

net.load_state_dict(best_state)
va1, va5, valoss, cats = eval_np(xs_va, ys_va, rs_va)
print('BEST', va1, va5, valoss, {k: round(v[0]*100,2) for k,v in cats.items()})
state = {k: v.cpu().numpy() for k, v in best_state.items()}
(ROOT / 'data/policy_history.json').write_text(json.dumps(history, ensure_ascii=False, default=float), encoding='utf-8')
torch.save(best_state, ROOT / 'data/policy_cnn.pt')
