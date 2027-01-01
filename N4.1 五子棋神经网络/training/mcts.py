"""带策略先验和价值头评估的 MCTS。无随机 rollout，不使用任何规则老师。"""
import math
import random

import torch

from gomoku import SIZE, clone, drop, check_win, board_full, encode

C_PUCT = 1.5
TOPK = 16


class Node:
    __slots__ = ('board', 'player', 'prior', 'visits', 'value_sum', 'children',
                 'expanded', 'terminal', 'terminal_value')

    def __init__(self, board, player, prior=0.0, terminal=False, terminal_value=0.0):
        self.board = board
        self.player = player
        self.prior = prior
        self.visits = 0
        self.value_sum = 0.0
        self.children = None
        self.expanded = False
        self.terminal = terminal
        self.terminal_value = terminal_value


def evaluate(policy_net, value_net, board, player, device):
    x = torch.from_numpy(encode(board, player)).float().unsqueeze(0).to(device)
    with torch.inference_mode():
        logits = policy_net.policy_only(x)
        value = value_net(x) if value_net is not None else policy_net(x)[1]
    logits = logits[0]
    mask = torch.tensor([[v != 0 for v in row] for row in board], dtype=torch.bool, device=device).reshape(-1)
    logits = logits.masked_fill(mask, -1e9)
    probs = torch.softmax(logits, dim=0).cpu().numpy()
    return probs, float(value[0].cpu())


def expand(node, policy_net, value_net, device):
    probs, value = evaluate(policy_net, value_net, node.board, node.player, device)
    node.expanded = True
    cand = []
    for r in range(SIZE):
        for c in range(SIZE):
            if node.board[r][c] == 0:
                cand.append((probs[r * SIZE + c], r, c))
    cand.sort(reverse=True)
    node.children = []
    for prior, r, c in cand[:TOPK]:
        b = clone(node.board)
        drop(b, r, c, node.player)
        terminal = False
        tv = 0.0
        if check_win(b, r, c, node.player):
            terminal = True
            tv = -1.0
        elif board_full(b):
            terminal = True
            tv = 0.0
        node.children.append(Node(b, 3 - node.player, prior, terminal, tv))
    return value


def select_child(node):
    best = None
    best_score = -1e18
    sqrt_n = math.sqrt(node.visits + 1)
    for c in node.children:
        if c.terminal:
            q = -c.terminal_value
        else:
            q = -c.value_sum / c.visits if c.visits else 0.0
        u = C_PUCT * c.prior * sqrt_n / (1 + c.visits)
        s = q + u
        if s > best_score:
            best_score = s
            best = c
    return best


def simulate(root, policy_net, value_net, device):
    node = root
    path = []
    while True:
        path.append(node)
        if node.terminal:
            v = node.terminal_value
            break
        if not node.expanded:
            v = expand(node, policy_net, value_net, device)
            break
        node = select_child(node)
    # 从最深节点向根节点反传；每向上一层视角翻转
    for n in reversed(path):
        n.visits += 1
        n.value_sum += v
        v = -v


def add_dirichlet(node, alpha=0.03, eps=0.25, rng=None):
    if not node.children:
        return
    rng = rng or random
    noise = [rng.gammavariate(alpha, 1.0) for _ in node.children]
    s = sum(noise)
    if s <= 0:
        return
    for c, noise_i in zip(node.children, noise):
        c.prior = (1 - eps) * c.prior + eps * noise_i / s


def search(policy_net, value_net, board, player, device, simulations=100, add_noise=False, rng=None):
    root = Node(board, player)
    # 先展开根，得到合法的子节点
    expand(root, policy_net, value_net, device)
    if add_noise:
        add_dirichlet(root, rng=rng)
    for _ in range(simulations):
        simulate(root, policy_net, value_net, device)
    # 返回访问次数分布
    counts = [0] * (SIZE * SIZE)
    for c in root.children:
        # 从棋盘差异找落点
        for r in range(SIZE):
            for col in range(SIZE):
                if root.board[r][col] == 0 and c.board[r][col] == player:
                    counts[r * SIZE + col] = c.visits
                    break
            else:
                continue
            break
    return root, counts


def choose_move(policy_net, value_net, board, player, device, simulations=100, temperature=0.0,
                add_noise=False, rng=None, return_counts=False):
    root, counts = search(policy_net, value_net, board, player, device, simulations, add_noise, rng)
    total = sum(counts)
    if total == 0:
        legal = [(r, c) for r in range(SIZE) for c in range(SIZE) if board[r][c] == 0]
        move = legal[0]
    elif temperature <= 0:
        idx = max(range(SIZE * SIZE), key=lambda i: counts[i])
        move = (idx // SIZE, idx % SIZE)
    else:
        weights = [c ** (1.0 / temperature) if c else 0 for c in counts]
        idx = (rng or random).choices(range(SIZE * SIZE), weights=weights, k=1)[0]
        move = (idx // SIZE, idx % SIZE)
    if return_counts:
        return move, counts, root
    return move
