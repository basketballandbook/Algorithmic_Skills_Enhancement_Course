"""15x15 五子棋规则与当前玩家视角输入。无禁手。"""
import random
import numpy as np

SIZE = 15
DIRS = ((1, 0), (0, 1), (1, 1), (1, -1))


def new_board():
    return [[0] * SIZE for _ in range(SIZE)]


def clone(board):
    return [row[:] for row in board]


def drop(board, r, c, p):
    if r < 0 or r >= SIZE or c < 0 or c >= SIZE or board[r][c] != 0:
        return False
    board[r][c] = p
    return True


def check_win(board, r, c, p):
    for dr, dc in DIRS:
        count = 1
        rr, cc = r + dr, c + dc
        while 0 <= rr < SIZE and 0 <= cc < SIZE and board[rr][cc] == p:
            count += 1
            rr += dr
            cc += dc
        rr, cc = r - dr, c - dc
        while 0 <= rr < SIZE and 0 <= cc < SIZE and board[rr][cc] == p:
            count += 1
            rr -= dr
            cc -= dc
        if count >= 5:
            return True
    return False


def board_full(board):
    for row in board:
        for v in row:
            if v == 0:
                return False
    return True


def legal_moves(board):
    out = []
    for r in range(SIZE):
        for c in range(SIZE):
            if board[r][c] == 0:
                out.append((r, c))
    return out


def encode(board, player):
    """返回 2x15x15 的 uint8：通道0当前玩家，通道1对手。"""
    x = np.zeros((2, SIZE, SIZE), dtype=np.uint8)
    for r in range(SIZE):
        br = board[r]
        for c in range(SIZE):
            v = br[c]
            if v == player:
                x[0, r, c] = 1
            elif v != 0:
                x[1, r, c] = 1
    return x


def random_opening(board, rng, moves=4):
    """中心 9x9 随机开局，返回实际落子数。"""
    for k in range(moves):
        cells = []
        for r in range(3, 12):
            for c in range(3, 12):
                if board[r][c] == 0:
                    cells.append((r, c))
        if not cells:
            break
        r, c = cells[rng.randrange(len(cells))]
        drop(board, r, c, (k % 2) + 1)


def opening_variation(rng):
    """返回一个随机开局后的棋盘和下一手玩家。"""
    b = new_board()
    random_opening(b, rng, 4)
    return b, 1


def winner_from_board(board):
    for r in range(SIZE):
        for c in range(SIZE):
            p = board[r][c]
            if p and check_win(board, r, c, p):
                return p
    return 0
