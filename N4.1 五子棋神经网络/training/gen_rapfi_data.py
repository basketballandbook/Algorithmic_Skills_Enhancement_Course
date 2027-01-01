"""用 Rapfi 2025 作为老师生成 100,000 个局面（8 进程，100ms/步）。

每个局面记录：
- X: 当前玩家视角的 2x15x15 棋盘
- Y: Rapfi 最佳落点的一热标签（0..224）
- G: 棋局编号
"""
import argparse
import json
import math
import multiprocessing as mp
import os
import random
import time
from pathlib import Path

import numpy as np
import torch

ROOT = Path(__file__).resolve().parent


def worker(wid, target, seed, turn_ms, out_dir, policy_path):
    os.environ['OMP_NUM_THREADS'] = '1'
    torch.set_num_threads(1)
    from rapfi_protocol import RapfiBoard
    from gomoku import new_board, random_opening, drop, check_win, board_full, encode
    from model import PolicyValueNet

    rng = random.Random(seed)
    device = torch.device('cpu')
    policy = PolicyValueNet()
    policy.load_state_dict(torch.load(ROOT / policy_path, map_location='cpu', weights_only=True), strict=False)
    policy.eval()
    engine = RapfiBoard(turn_ms=turn_ms)
    xs, ys, gs = [], [], []
    count = 0
    game_no = 0
    t0 = time.time()

    def policy_move(board, player, sample):
        x = torch.from_numpy(encode(board, player)).float().unsqueeze(0)
        with torch.no_grad():
            logits = policy.policy_only(x)[0].clone()
        for r in range(15):
            for c in range(15):
                if board[r][c] != 0:
                    logits[r * 15 + c] = -1e9
        if sample:
            probs = torch.softmax(logits, dim=0)
            idx = int(torch.multinomial(probs, 1).item())
        else:
            idx = int(torch.argmax(logits))
        return idx // 15, idx % 15

    try:
        while count < target:
            game_no += 1
            game_id = wid * 1000000 + game_no
            board = new_board()
            random_opening(board, rng, 4)
            history = []
            for r in range(15):
                for c in range(15):
                    if board[r][c] != 0:
                        history.append((r, c, board[r][c]))
            player = 1
            while count < target:
                if board_full(board):
                    break
                if not any(board[r][c] == 0 for r in range(15) for c in range(15)):
                    break
                # 当前局面的 Rapfi 最佳落子（老师标签）
                lr, lc = engine.query(history)
                if board[lr][lc] != 0:
                    raise RuntimeError(f'Rapfi illegal label {(lr,lc)} game {game_id}')
                xs.append(encode(board, player))
                ys.append(lr * 15 + lc)
                gs.append(game_id)
                count += 1

                # 原逻辑混合：82% 老师、8% 规则/当前策略、6% 旧网络/当前策略采样、4% 随机
                u = rng.random()
                if u < 0.82:
                    r, c = lr, lc
                elif u < 0.90:
                    r, c = policy_move(board, player, sample=False)
                elif u < 0.96:
                    r, c = policy_move(board, player, sample=True)
                else:
                    legal = [(rr, cc) for rr in range(15) for cc in range(15) if board[rr][cc] == 0]
                    r, c = legal[rng.randrange(len(legal))]

                drop(board, r, c, player)
                history.append((r, c, player))
                if check_win(board, r, c, player):
                    break
                player = 3 - player
            if count % 1000 == 0:
                print(f'[w{wid}] {count}/{target} games {game_no} elapsed {time.time()-t0:.1f}s', flush=True)
            if count >= target:
                break
    finally:
        engine.close()

    X = np.stack(xs).astype(np.uint8)
    Y = np.array(ys, dtype=np.int16)
    G = np.array(gs, dtype=np.int32)
    out = Path(out_dir) / f'rapfi_worker_{wid}.npz'
    np.savez(out, X=X[:target], Y=Y[:target], G=G[:target])
    print(f'[w{wid}] SAVED {out} positions {len(X[:target])} games {game_no}', flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--workers', type=int, default=8)
    ap.add_argument('--positions', type=int, default=100000)
    ap.add_argument('--turn-ms', type=int, default=100)
    ap.add_argument('--out', default='data/rapfi_policy_data.npz')
    ap.add_argument('--seed', type=int, default=2026)
    args = ap.parse_args()
    out_dir = ROOT / 'data' / 'rapfi_workers'
    out_dir.mkdir(parents=True, exist_ok=True)
    target = args.positions // args.workers
    ctx = mp.get_context('spawn')
    procs = []
    t0 = time.time()
    for wid in range(args.workers):
        p = ctx.Process(target=worker, args=(wid, target, args.seed + wid, args.turn_ms, str(out_dir), 'checkpoints/policy_iter2.pt'))
        p.start()
        procs.append(p)
    for p in procs:
        p.join()
        if p.exitcode != 0:
            print('worker failed', p.exitcode, flush=True)
    xs, ys, gs = [], [], []
    for wid in range(args.workers):
        f = out_dir / f'rapfi_worker_{wid}.npz'
        if not f.exists():
            raise RuntimeError(f'missing {f}')
        d = np.load(f)
        xs.append(d['X']); ys.append(d['Y']); gs.append(d['G'])
    X = np.concatenate(xs)[:args.positions]
    Y = np.concatenate(ys)[:args.positions]
    G = np.concatenate(gs)[:args.positions]
    out = ROOT / args.out
    out.parent.mkdir(parents=True, exist_ok=True)
    np.savez(out, X=X, Y=Y, G=G)
    meta = {
        'positions': int(len(X)), 'games': int(len(set(G.tolist()))),
        'workers': args.workers, 'turn_ms': args.turn_ms,
        'elapsed': time.time() - t0,
        'target': args.positions,
        'seed': args.seed,
    }
    (out.with_suffix('.json')).write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding='utf-8')
    print('SAVED', out, meta, flush=True)


if __name__ == '__main__':
    main()
