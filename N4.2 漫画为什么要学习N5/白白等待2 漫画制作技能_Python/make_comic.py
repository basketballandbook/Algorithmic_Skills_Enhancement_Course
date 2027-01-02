# -*- coding: utf-8 -*-
"""Two-page comic for 失败实验 01: 按样本行切分 vs 按棋局切分。

Style follows the two picture-book pages supplied in the parent folder:
cream paper, chunky STHUPO titles, navy outlines, coral/yellow/mint accents.
Output: 2160x2880 PNG (rendered at 2x and downsampled).
"""
from __future__ import annotations

import json
import math
import random
from functools import lru_cache
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H = 2160, 2880
S = 2
HERE = Path(__file__).resolve().parent
OUT_DIR = HERE.parent
COURSE_DIR = OUT_DIR.parent
TRAINING_DIR = COURSE_DIR / "training"

# ---------------------------------------------------------------- palette
CREAM = (252, 243, 224)
CREAM_LIGHT = (255, 250, 238)
WHITE = (255, 253, 246)
NAVY = (32, 52, 72)
NAVY_SOFT = (56, 78, 98)
CORAL = (241, 97, 75)
CORAL_DARK = (218, 74, 56)
YELLOW = (246, 200, 78)
YELLOW_LIGHT = (251, 222, 131)
MINT = (142, 216, 200)
MINT_LIGHT = (205, 238, 230)
BLUE = (128, 173, 207)
BLUE_LIGHT = (210, 230, 238)
BLUE_DARK = (76, 110, 139)
PINK = (244, 183, 174)
PINK_LIGHT = (250, 218, 210)
WOOD = (224, 178, 110)
WOOD_DARK = (151, 107, 54)
FLOOR = (247, 226, 190)
SHADOW = (114, 90, 55)
PAPER_SHADOW = (228, 215, 190)
MUTED = (114, 120, 119)
SKIN = (247, 204, 171)
SKIN_SHADE = (228, 164, 127)
HAIR = (36, 50, 67)
HOODIE = CORAL
HOODIE_DARK = (214, 77, 59)
DESK_TOP = (237, 202, 146)
DESK_FRONT = (230, 243, 237)
SCREEN = (18, 35, 53)
TEAR = (114, 195, 229)

FONT_FILES = {
    "title": r"C:\Windows\Fonts\STHUPO.TTF",
    "body": r"C:\Windows\Fonts\msyhbd.ttc",
    "body_r": r"C:\Windows\Fonts\msyh.ttc",
    "num": r"C:\Windows\Fonts\ARLRDBD.TTF",
    "code": r"C:\Windows\Fonts\consolab.ttf",
    "hand": r"C:\Windows\Fonts\Inkfree.ttf",
}


@lru_cache(maxsize=4096)
def font(kind: str, size: int):
    return ImageFont.truetype(FONT_FILES[kind], int(round(size * S)))


class Painter:
    def __init__(self, img: Image.Image):
        self.img = img
        self.d = ImageDraw.Draw(img, "RGBA")

    @staticmethod
    def sc(v):
        return int(round(v * S))

    @staticmethod
    def box(box):
        return tuple(int(round(v * S)) for v in box)

    def rr(self, box, radius, fill=None, outline=None, width=0):
        self.d.rounded_rectangle(self.box(box), radius=self.sc(radius), fill=fill,
                                 outline=outline, width=self.sc(width))

    def rect(self, box, fill=None, outline=None, width=0):
        self.d.rectangle(self.box(box), fill=fill, outline=outline,
                         width=self.sc(width))

    def ellipse(self, box, fill=None, outline=None, width=0):
        self.d.ellipse(self.box(box), fill=fill, outline=outline,
                       width=self.sc(width))

    def polygon(self, pts, fill=None, outline=None, width=0):
        self.d.polygon([(self.sc(x), self.sc(y)) for x, y in pts], fill=fill,
                       outline=outline, width=self.sc(width))

    def path(self, pts, width=10, fill=NAVY, round_caps=True):
        q = [(self.sc(x), self.sc(y)) for x, y in pts]
        self.d.line(q, fill=fill, width=self.sc(width), joint="curve")
        if round_caps:
            r = width / 2.0
            for x, y in (pts[0], pts[-1]):
                self.d.ellipse((self.sc(x - r), self.sc(y - r),
                                self.sc(x + r), self.sc(y + r)), fill=fill)

    def outlined_path(self, pts, width=70, fill=WHITE, outline=NAVY, ow=10):
        self.path(pts, width + ow * 2, outline)
        self.path(pts, width, fill)

    def text(self, x, y, s, size=40, kind="body", fill=NAVY, anchor="la",
             spacing=14, align="left", stroke_width=0, stroke_fill=None):
        self.d.multiline_text(
            (self.sc(x), self.sc(y)), s, font=font(kind, size), fill=fill,
            anchor=anchor, spacing=self.sc(spacing), align=align,
            stroke_width=self.sc(stroke_width),
            stroke_fill=stroke_fill,
        )

    def text_w(self, s, size=40, kind="body"):
        return self.d.textlength(s, font=font(kind, size)) / S

    def text_h(self, s, size=40, kind="body"):
        b = self.d.multiline_textbbox((0, 0), s, font=font(kind, size))
        return (b[3] - b[1]) / S

    def rich(self, x, y, parts, anchor="la", spacing=0):
        """parts = [(text, kind, size, fill), ...]; one baseline per call."""
        total = sum(self.d.textlength(t, font=font(k, sz)) for t, k, sz, c in parts) / S
        start = x
        if anchor[0] == "m":
            start = x - total / 2
        elif anchor[0] == "r":
            start = x - total
        va = "a"
        if len(anchor) > 1:
            va = anchor[1]
        cx = start
        for t, k, sz, c in parts:
            self.text(cx, y, t, size=sz, kind=k, fill=c, anchor="l" + va)
            cx += self.text_w(t, sz, k)
        return total

    def star5(self, cx, cy, r, fill=CORAL, outline=None, ow=0, rot=-math.pi / 2):
        pts = []
        for i in range(10):
            rr = r if i % 2 == 0 else r * 0.45
            a = rot + i * math.pi / 5
            pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
        self.polygon(pts, fill=fill, outline=outline, width=ow)

    def sparkle(self, cx, cy, r, fill=YELLOW):
        pts = []
        for i in range(8):
            rr = r if i % 2 == 0 else r * 0.22
            a = -math.pi / 2 + i * math.pi / 4
            pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
        self.polygon(pts, fill=fill)

    def dot(self, cx, cy, r, fill):
        self.ellipse((cx - r, cy - r, cx + r, cy + r), fill=fill)

    def dash_line(self, p1, p2, fill=NAVY, width=6, dash=22, gap=16):
        x1, y1 = p1
        x2, y2 = p2
        length = math.hypot(x2 - x1, y2 - y1)
        if length <= 0:
            return
        ux, uy = (x2 - x1) / length, (y2 - y1) / length
        pos = 0.0
        while pos < length:
            e = min(pos + dash, length)
            self.path([(x1 + ux * pos, y1 + uy * pos),
                       (x1 + ux * e, y1 + uy * e)], width=width, fill=fill,
                      round_caps=False)
            pos += dash + gap

    def outline_circle(self, cx, cy, r, fill, ow=10):
        self.dot(cx, cy, r + ow / 2, NAVY)
        self.dot(cx, cy, r - ow / 2, fill)


def paste_textured_base():
    pass


def finish(img: Image.Image) -> Image.Image:
    img = img.resize((W, H), Image.LANCZOS)
    arr = np.array(img).astype(np.float32)
    rng = np.random.default_rng(2026)
    arr += rng.normal(0.0, 1.45, (H, W, 1)).astype(np.float32)
    # a whisper of warm paper fibre
    arr += (np.sin(np.arange(W)[None, :, None] / 21.0) * 0.35).astype(np.float32)
    arr = np.clip(arr, 0, 255).astype(np.uint8)
    return Image.fromarray(arr, "RGB")


# ---------------------------------------------------------------- project facts
def load_stats():
    data = np.load(TRAINING_DIR / "data" / "rapfi_policy_data.npz")
    G = data["G"].astype(np.int64)
    games_sorted = sorted(set(int(g) for g in G))
    shuffled = games_sorted[:]
    rng = random.Random(2026)
    rng.shuffle(shuffled)
    val_games = set(shuffled[:max(1, len(shuffled) // 10)])
    val_mask = np.array([int(g) in val_games for g in G])
    tr = np.where(~val_mask)[0]
    va = np.where(val_mask)[0]
    val_indices = {i for i, g in enumerate(games_sorted) if g in val_games}

    # illustrative row split (same seed as the animation draft)
    rr = random.Random(2026)
    perm = list(range(len(G)))
    rr.shuffle(perm)
    row_val = set(perm[: len(G) // 10])
    row_train = set(perm[len(G) // 10:])
    row_train_games = {int(G[i]) for i in row_train}
    row_val_games = {int(G[i]) for i in row_val}
    overlap = len(row_train_games & row_val_games)
    leaked = sum(1 for i in row_val if int(G[i]) in row_train_games)

    hist_path = TRAINING_DIR / "checkpoints" / "rapfi_policy.history.json"
    hist = json.loads(hist_path.read_text(encoding="utf-8"))
    return {
        "positions": len(G),
        "games": len(games_sorted),
        "positions_per_game": len(G) / len(games_sorted),
        "val_positions": int(len(va)),
        "train_positions": int(len(tr)),
        "val_games": len(val_games),
        "train_games": len(games_sorted) - len(val_games),
        "row_val": len(row_val),
        "row_overlap": int(overlap),
        "row_leaked": int(leaked),
        "row_val_games": len(row_val_games),
        "val_indices": val_indices,
        "top1": hist[-1]["top1"] * 100.0,
        "top5": hist[-1]["top5"] * 100.0,
    }


# The shared drawing library also contains the first season's advanced pages.
# Those pages need the Rapfi training files; the season-2 renderer only imports
# the character / bubble / monitor helpers.  Keep the import usable without
# those files.
try:
    STATS = load_stats()
except Exception:
    STATS = {}


# ---------------------------------------------------------------- shared pieces
def draw_speech_bubble(p: Painter, box, parts, tail="bottom_right", text_size=50,
                       pad_x=48, radius=54, tail_w=150, tail_len=120):
    """A rounded bubble whose tail joins smoothly to the box edge."""
    x0, y0, x1, y1 = box
    # shadow
    p.rr((x0 + 10, y0 + 14, x1 + 10, y1 + 14), radius, fill=(60, 45, 25, 36))
    # tail (filled first, then box, then the two side strokes again)
    if tail == "bottom_right":
        b1, b2 = (x1 - tail_w - 20, y1 - 8), (x1 - 20, y1 - 8)
        tip = (x1 - 28, y1 + tail_len)
    elif tail == "bottom_left":
        b1, b2 = (x0 + 20, y1 - 8), (x0 + tail_w + 20, y1 - 8)
        tip = (x0 + 58, y1 + tail_len)
    elif tail == "top_left":
        b1, b2 = (x0 + 20, y0 + 8), (x0 + tail_w + 20, y0 + 8)
        tip = (x0 + 64, y0 - tail_len)
    else:  # top_right
        b1, b2 = (x1 - tail_w - 20, y0 + 8), (x1 - 20, y0 + 8)
        tip = (x1 - 40, y0 - tail_len)
    p.polygon([b1, b2, tip], fill=WHITE)
    p.rr(box, radius, fill=WHITE, outline=NAVY, width=10)
    p.polygon([b1, b2, tip], fill=WHITE)
    p.path([b1, tip], width=10, fill=NAVY, round_caps=False)
    p.path([b2, tip], width=10, fill=NAVY, round_caps=False)
    # round the tip a little
    p.dot(tip[0], tip[1], 2, NAVY)
    if isinstance(parts, str):
        p.text((x0 + x1) / 2, (y0 + y1) / 2, parts, size=text_size,
               kind="body", fill=NAVY, anchor="mm")
    else:
        total = sum(p.d.textlength(t, font=font(k, sz)) for t, k, sz, c in parts) / S
        p.rich((x0 + x1) / 2 - total / 2, (y0 + y1) / 2, parts, anchor="lm")


def draw_star_sticker(p: Painter, cx, cy, r=84, fill=YELLOW, text="A+"):
    p.star5(cx, cy, r, fill=fill, outline=NAVY, ow=8, rot=-math.pi / 2 + 0.15)
    p.text(cx, cy + 4, text, size=56, kind="num", fill=NAVY, anchor="mm")


# ---------------------------------------------------------------- robot teacher
def draw_robot(p: Painter, cx=1920, top=1210):
    """RAPFI teacher: light-blue retro robot with round spectacles."""
    # legs & shoes
    for lx in (cx - 96, cx + 28):
        p.rr((lx, top + 840, lx + 68, top + 1030), 26, fill=BLUE, outline=NAVY,
             width=10)
        p.ellipse((lx - 24, top + 990, lx + 92, top + 1090), fill=WHITE,
                  outline=NAVY, width=10)
        p.path([(lx - 10, top + 1064), (lx + 80, top + 1064)], width=10,
               fill=CORAL, round_caps=False)
    # torso
    p.rr((cx - 150, top + 292, cx + 150, top + 880), 90, fill=MINT,
         outline=NAVY, width=13)
    # chest badge
    p.rr((cx - 108, top + 390, cx + 108, top + 548), 34, fill=WHITE,
         outline=NAVY, width=7)
    p.text(cx, top + 442, "RAPFI", size=48, kind="num", fill=NAVY, anchor="mm")
    p.text(cx, top + 505, "老师", size=30, kind="body", fill=CORAL, anchor="mm")
    # right arm, relaxed
    p.outlined_path([(cx + 105, top + 360), (cx + 180, top + 520),
                     (cx + 145, top + 640)], width=58, fill=MINT, outline=NAVY,
                    ow=10)
    p.ellipse((cx + 107, top + 606, cx + 193, top + 684), fill=MINT,
              outline=NAVY, width=10)
    # neck
    p.rr((cx - 62, top + 248, cx + 62, top + 316), 18, fill=BLUE_LIGHT,
         outline=NAVY, width=8)
    # head
    p.rr((cx - 170, top, cx + 170, top + 282), 92, fill=BLUE_LIGHT,
         outline=NAVY, width=13)
    # antenna
    p.path([(cx + 125, top + 4), (cx + 158, top - 70)], width=10, fill=NAVY)
    p.dot(cx + 160, top - 82, 26, CORAL)
    p.dot(cx + 160, top - 82, 26, CORAL, )
    p.ellipse((cx + 132, top - 110, cx + 188, top - 54), fill=CORAL,
              outline=NAVY, width=8)
    # ears
    for ex in (cx - 184, cx + 184):
        p.ellipse((ex - 22, top + 108, ex + 22, top + 170), fill=BLUE,
                  outline=NAVY, width=8)
    # eyes
    for ex in (cx - 72, cx + 72):
        p.ellipse((ex - 54, top + 70, ex + 54, top + 168), fill=WHITE,
                  outline=NAVY, width=8)
        p.ellipse((ex - 38, top + 92, ex - 2, top + 142), fill=NAVY)
        p.dot(ex - 24, top + 104, 8, WHITE)
    # spectacles
    p.ellipse((cx - 134, top + 62, cx - 18, top + 178), outline=CORAL, width=9)
    p.ellipse((cx + 12, top + 62, cx + 128, top + 178), outline=CORAL, width=9)
    p.path([(cx - 18, top + 116), (cx + 14, top + 116)], width=8, fill=CORAL)
    # stern eyebrows
    p.path([(cx - 124, top + 42), (cx - 38, top + 66)], width=11, fill=NAVY)
    p.path([(cx + 124, top + 42), (cx + 38, top + 66)], width=11, fill=NAVY)
    # mouth: a little firm line
    p.path([(cx - 38, top + 218), (cx + 38, top + 218)], width=11, fill=NAVY)
    # cheek specks
    p.ellipse((cx - 150, top + 198, cx - 118, top + 226), fill=PINK_LIGHT)
    p.ellipse((cx + 118, top + 198, cx + 150, top + 226), fill=PINK_LIGHT)


def draw_robot_pointing_arm(p: Painter, cx=1920, top=1210):
    # arm reaching across the board edge, drawn after the board
    p.outlined_path([(cx - 118, top + 380), (cx - 250, top + 500),
                     (cx - 370, top + 538)], width=56, fill=MINT, outline=NAVY,
                    ow=10)
    p.ellipse((cx - 424, top + 506, cx - 326, top + 590), fill=MINT,
              outline=NAVY, width=10)
    # pointing finger
    p.outlined_path([(cx - 410, top + 540), (cx - 500, top + 560)], width=30,
                    fill=MINT, outline=NAVY, ow=9)


# ---------------------------------------------------------------- board
def board_xy(x, y, size, row, col):
    margin = 44 / 640 * size
    step = (size - margin * 2) / 14.0
    return x + margin + col * step, y + margin + row * step


def draw_board(p: Painter, x=1130, y=1680, size=640):
    # shadow
    p.rr((x - 14 + 12, y - 14 + 24, x + size + 14 + 12, y + size + 14 + 24),
         34, fill=(80, 55, 25, 50))
    p.rr((x - 14, y - 14, x + size + 14, y + size + 14), 32, fill=WOOD,
         outline=NAVY, width=13)
    margin = 44 / 640 * size
    step = (size - margin * 2) / 14.0
    # grid
    for i in range(15):
        v = y + margin + i * step
        p.path([(x + margin, v), (x + size - margin, v)], width=3,
               fill=(105, 74, 39), round_caps=False)
        v = x + margin + i * step
        p.path([(v, y + margin), (v, y + size - margin)], width=3,
               fill=(105, 74, 39), round_caps=False)
    for i, j in [(3, 3), (3, 11), (7, 7), (11, 3), (11, 11)]:
        cx, cy = board_xy(x, y, size, i, j)
        p.dot(cx, cy, 6, (105, 74, 39))
    # winning line (white): (4,10) -> (8,6)
    white_line = [(4, 10), (5, 9), (6, 8), (7, 7), (8, 6)]
    a = board_xy(x, y, size, *white_line[0])
    b = board_xy(x, y, size, *white_line[-1])
    p.path([a, b], width=size * 0.055, fill=(241, 97, 75, 90), round_caps=True)
    # stones
    whites = white_line + [(3, 11), (10, 4), (9, 12), (5, 4)]
    blacks = [(5, 7), (4, 8), (6, 6), (7, 9), (8, 8), (9, 5), (3, 9),
              (6, 10), (5, 11), (10, 8)]
    r = step * 0.41
    for row, col in blacks:
        cx, cy = board_xy(x, y, size, row, col)
        p.ellipse((cx - r + 4, cy - r + 7, cx + r + 4, cy + r + 7),
                  fill=(70, 45, 20, 60))
        p.dot(cx, cy, r, (35, 48, 63))
        p.ellipse((cx - r * 0.65, cy - r * 0.72, cx - r * 0.05, cy - r * 0.14),
                  fill=(96, 116, 136, 180))
    for row, col in whites:
        cx, cy = board_xy(x, y, size, row, col)
        p.ellipse((cx - r + 4, cy - r + 7, cx + r + 4, cy + r + 7),
                  fill=(70, 45, 20, 60))
        p.dot(cx, cy, r + 3, NAVY)
        p.dot(cx, cy, r - 3, WHITE)
        p.ellipse((cx - r * 0.58, cy - r * 0.68, cx - r * 0.02, cy - r * 0.12),
                  fill=(255, 255, 255, 200))
    # little sparkles along the five
    for row, col in white_line:
        cx, cy = board_xy(x, y, size, row, col)
        p.sparkle(cx + 2, cy - r - 10, 8, CORAL)
    return x, y, size


# ---------------------------------------------------------------- stone kid
def draw_stone_kid(p: Painter, cx=730, cy=1760, r=280):
    # shadow and legs
    p.ellipse((cx - 220, cy + 442, cx + 230, cy + 548), fill=(80, 60, 30, 45))
    for lx in (cx - 125, cx + 35):
        p.rr((lx, cy + 190, lx + 90, cy + 480), 40, fill=(31, 45, 60),
             outline=(15, 28, 42), width=10)
    # shoes (white sneakers)
    for sx in (cx - 164, cx + 8):
        p.ellipse((sx, cy + 390, sx + 190, cy + 500), fill=WHITE,
                  outline=NAVY, width=11)
        p.path([(sx + 30, cy + 468), (sx + 160, cy + 468)], width=10,
               fill=CORAL, round_caps=True)
    # raised right arm (behind the body)
    p.outlined_path([(cx + 202, cy - 48), (cx + 290, cy - 220),
                     (cx + 326, cy - 260)], width=64, fill=(31, 45, 60),
                    outline=(15, 28, 42), ow=11)
    p.ellipse((cx + 276, cy - 330, cx + 388, cy - 214), fill=(31, 45, 60),
              outline=(15, 28, 42), width=11)
    # little gold star in the raised hand
    p.star5(cx + 334, cy - 292, 42, fill=YELLOW, outline=NAVY, ow=6)
    # body
    p.ellipse((cx - r - 10, cy - r - 10, cx + r + 10, cy + r + 10),
              fill=(24, 38, 54), outline=(12, 24, 38), width=14)
    # shine and subtle facets
    p.ellipse((cx - r * 0.84, cy - r * 0.80, cx - r * 0.06, cy - r * 0.04),
              fill=(45, 63, 84))
    p.ellipse((cx - r * 0.78, cy - r * 0.74, cx - r * 0.28, cy - r * 0.24),
              fill=(70, 94, 120, 110))
    # cheeks
    p.ellipse((cx - 204, cy + 48, cx - 126, cy + 94), fill=PINK)
    p.ellipse((cx + 122, cy + 48, cx + 200, cy + 94), fill=PINK)
    # eyes: looking sideways at the stern teacher
    ey = cy - 95
    for ex in (cx - 100, cx + 100):
        p.ellipse((ex - 57, ey - 70, ex + 57, ey + 76), fill=WHITE,
                  outline=NAVY, width=8)
        p.ellipse((ex - 16, ey - 38, ex + 34, ey + 34), fill=NAVY)
        p.dot(ex + 16, ey - 24, 9, WHITE)
    # eyebrows: one nervous, one naive
    p.path([(cx - 142, ey - 108), (cx - 44, ey - 132)], width=11, fill=NAVY)
    p.path([(cx + 48, ey - 140), (cx + 146, ey - 106)], width=11, fill=NAVY)
    # mouth: a wobbly little smile
    p.path([(cx - 36, cy + 128), (cx - 14, cy + 144), (cx + 8, cy + 126),
            (cx + 30, cy + 142), (cx + 50, cy + 124)], width=10, fill=NAVY)
    # sweat drop
    p.ellipse((cx + r * 0.65, cy - r * 0.74, cx + r * 0.65 + 58,
               cy - r * 0.74 + 88), fill=(114, 196, 230), outline=NAVY, width=7)
    p.ellipse((cx + r * 0.65 + 13, cy - r * 0.74 + 14,
               cx + r * 0.65 + 31, cy - r * 0.74 + 39), fill=WHITE)
    # tiny AI name tag
    p.rr((cx - 60, cy + 190, cx + 60, cy + 246), 22, fill=WHITE, outline=NAVY,
         width=5)
    p.text(cx, cy + 216, "小棋", size=28, kind="body", fill=NAVY, anchor="mm")


def draw_report_card(p: Painter, x=185, y=1360, w=420, h=580):
    p.rr((x + 12, y + 18, x + w + 12, y + h + 18), 28, fill=(70, 50, 25, 40))
    p.rr((x, y, x + w, y + h), 26, fill=CREAM_LIGHT, outline=NAVY, width=12)
    # top header
    p.text(x + w / 2, y + 52, "验证成绩单", size=37, kind="body", fill=NAVY,
           anchor="mm")
    p.path([(x + 90, y + 86), (x + w - 90, y + 86)], width=8, fill=YELLOW)
    # giant score
    p.text(x + w / 2, y + 220, "99%", size=150, kind="num", fill=CORAL,
           anchor="mm")
    p.text(x + w / 2, y + 330, "top-1", size=34, kind="num", fill=NAVY,
           anchor="mm")
    # star sticker, half outside the card edge
    draw_star_sticker(p, x + w - 8, y + 64, r=52, fill=YELLOW, text="A+")
    # three little stars
    for i in range(3):
        p.star5(x + 150 + i * 58, y + 392, 22, fill=YELLOW, outline=NAVY, ow=3)
    p.text(x + w / 2, y + 456, "看起来，全都会。", size=27, kind="body_r",
           fill=NAVY_SOFT, anchor="mm")
    # a rubber stamp: open-book
    p.rr((x + 88, y + 486, x + w - 88, y + 542), 16, fill=(255, 241, 220),
         outline=CORAL, width=6)
    p.text(x + w / 2, y + 512, "错误方案示意", size=23, kind="body", fill=CORAL,
           anchor="mm")


# ---------------------------------------------------------------- page 1
# ---------------------------------------------------------------- the trainer
def draw_trainer_head(p: Painter, cx, cy, r=95, mood="calm", messy=False,
                      tears=False, sweat=False):
    # ears
    for sx in (-1, 1):
        p.ellipse((cx + sx * r * 1.03 - r * 0.16, cy - r * 0.08 - r * 0.23,
                   cx + sx * r * 1.03 + r * 0.16, cy - r * 0.08 + r * 0.23),
                  fill=SKIN, outline=NAVY, width=7)
    # face
    p.ellipse((cx - r, cy - r * 1.04, cx + r, cy + r * 1.04), fill=SKIN,
              outline=NAVY, width=9)
    # hair cap
    p.ellipse((cx - r * 1.08, cy - r * 1.36, cx + r * 1.08, cy - r * 0.50),
              fill=HAIR, outline=NAVY, width=9)
    # side locks
    for sx in (-1, 1):
        p.ellipse((cx + sx * r * 1.02 - r * 0.18, cy - r * 0.62,
                   cx + sx * r * 1.02 + r * 0.18, cy + r * 0.18),
                  fill=HAIR, outline=NAVY, width=8)
    # fringe wedges
    for a, b, c in [(-0.82, -0.48, -0.20), (-0.52, -0.18, 0.10),
                    (0.18, 0.48, 0.82)]:
        p.polygon([(cx + r * a, cy - r * 0.58),
                   (cx + r * b, cy - r * 0.27),
                   (cx + r * c, cy - r * 0.58)], fill=HAIR, outline=NAVY,
                  width=5)
    # cowlick / messy spikes
    if messy:
        p.polygon([(cx - r * 0.55, cy - r * 1.30),
                   (cx - r * 0.78, cy - r * 1.62),
                   (cx - r * 0.30, cy - r * 1.42)], fill=HAIR, outline=NAVY,
                  width=6)
        p.polygon([(cx - r * 0.08, cy - r * 1.40),
                   (cx + r * 0.05, cy - r * 1.74),
                   (cx + r * 0.35, cy - r * 1.42)], fill=HAIR, outline=NAVY,
                  width=6)
        p.polygon([(cx + r * 0.62, cy - r * 1.28),
                   (cx + r * 0.92, cy - r * 1.48),
                   (cx + r * 0.86, cy - r * 1.12)], fill=HAIR, outline=NAVY,
                  width=6)
    else:
        p.path([(cx + r * 0.10, cy - r * 1.34), (cx + r * 0.32, cy - r * 1.58),
                (cx + r * 0.50, cy - r * 1.42)], width=9, fill=HAIR)
    # brows
    brow_y = cy - r * 0.40
    if mood in ("confident",):
        for sx in (-1, 1):
            p.path([(cx + sx * r * 0.18, brow_y),
                    (cx + sx * r * 0.58, brow_y - r * 0.10)], width=9,
                   fill=NAVY)
    elif mood == "stare":
        for sx in (-1, 1):
            p.path([(cx + sx * r * 0.18, brow_y - r * 0.12),
                    (cx + sx * r * 0.60, brow_y - r * 0.16)], width=9,
                   fill=NAVY)
    elif mood == "tired":
        for sx in (-1, 1):
            p.path([(cx + sx * r * 0.18, brow_y - r * 0.04),
                    (cx + sx * r * 0.58, brow_y + r * 0.08)], width=9,
                   fill=NAVY)
    elif mood == "cry":
        for sx in (-1, 1):
            p.path([(cx + sx * r * 0.18, brow_y - r * 0.14),
                    (cx + sx * r * 0.58, brow_y + r * 0.04)], width=9,
                   fill=NAVY)
    # eyes
    ey = cy + r * 0.04
    for side, ex in ((-1, cx - r * 0.38), (1, cx + r * 0.38)):
        ew, eh = r * 0.22, r * 0.25
        if mood == "stare":
            ew, eh = r * 0.24, r * 0.28
        p.ellipse((ex - ew, ey - eh, ex + ew, ey + eh), fill=WHITE,
                  outline=NAVY, width=6)
        if mood == "stare":
            p.dot(ex + r * 0.08, ey + r * 0.01, r * 0.075, NAVY)
            p.dot(ex + r * 0.12, ey - r * 0.03, r * 0.026, WHITE)
        else:
            p.dot(ex + r * 0.04, ey + r * 0.01, r * 0.11, NAVY)
            p.dot(ex + r * 0.09, ey - r * 0.04, r * 0.04, WHITE)
        if mood == "tired":
            # droopy upper lid and eye bag
            p.ellipse((ex - ew - r * 0.01, ey - eh - r * 0.01,
                       ex + ew * 0.15, ey - eh + r * 0.12), fill=SKIN)
            p.path([(ex - ew - r * 0.02, ey - r * 0.08),
                    (ex + ew + r * 0.02, ey - r * 0.08)], width=8, fill=NAVY)
            p.path([(ex - r * 0.20, ey + r * 0.31), (ex, ey + r * 0.38),
                    (ex + r * 0.20, ey + r * 0.30)], width=5, fill=SKIN_SHADE)
        if mood == "cry":
            # tear drop in the corner of each eye
            p.ellipse((ex - r * 0.10, ey + r * 0.22, ex + r * 0.12, ey + r * 0.46),
                      fill=TEAR, outline=NAVY, width=4)
    # nose
    p.path([(cx - r * 0.05, cy + r * 0.28), (cx + r * 0.02, cy + r * 0.33),
            (cx + r * 0.09, cy + r * 0.28)], width=5, fill=SKIN_SHADE)
    # mouth
    my = cy + r * 0.60
    if mood == "confident":
        p.path([(cx - r * 0.22, my), (cx - r * 0.07, my + r * 0.10),
                (cx + r * 0.09, my + r * 0.10), (cx + r * 0.24, my)],
               width=9, fill=NAVY)
    elif mood == "stare":
        p.path([(cx - r * 0.12, my + r * 0.04),
                (cx + r * 0.12, my + r * 0.04)], width=9, fill=NAVY)
    elif mood == "tired":
        p.path([(cx - r * 0.22, my + r * 0.02), (cx - r * 0.10, my),
                (cx + r * 0.02, my + r * 0.08), (cx + r * 0.14, my),
                (cx + r * 0.23, my + r * 0.05)], width=9, fill=NAVY)
    else:  # cry / wail
        p.ellipse((cx - r * 0.22, my - r * 0.04, cx + r * 0.22, my + r * 0.24),
                  fill=(103, 44, 52), outline=NAVY, width=6)
        p.ellipse((cx - r * 0.10, my + r * 0.11, cx + r * 0.10, my + r * 0.19),
                  fill=PINK)
    # cheeks
    p.ellipse((cx - r * 0.78, cy + r * 0.27, cx - r * 0.56, cy + r * 0.42),
              fill=PINK)
    p.ellipse((cx + r * 0.56, cy + r * 0.27, cx + r * 0.78, cy + r * 0.42),
              fill=PINK)
    if tears:
        for sx in (-1, 1):
            p.path([(cx + sx * r * 0.44, cy + r * 0.45),
                    (cx + sx * r * 0.50, cy + r * 0.83),
                    (cx + sx * r * 0.53, cy + r * 1.16)], width=r * 0.085,
                   fill=TEAR)
            p.ellipse((cx + sx * r * 0.50 - r * 0.08, cy + r * 1.05,
                       cx + sx * r * 0.50 + r * 0.08, cy + r * 1.24),
                      fill=TEAR, outline=NAVY, width=4)
    if sweat:
        p.ellipse((cx + r * 0.88, cy - r * 0.62, cx + r * 1.10, cy - r * 0.26),
                  fill=TEAR, outline=NAVY, width=5)


def draw_trainer_body(p: Painter, cx, cy, r=95):
    # neck
    p.rr((cx - r * 0.36, cy + r * 0.80, cx + r * 0.36, cy + r * 1.35), 14,
         fill=SKIN, outline=NAVY, width=7)
    # hoodie
    p.rr((cx - r * 1.55, cy + r * 1.06, cx + r * 1.55, cy + r * 3.55), 60,
         fill=CORAL, outline=NAVY, width=10)
    # hood rim
    p.ellipse((cx - r * 1.15, cy + r * 0.88, cx + r * 1.15, cy + r * 1.66),
              fill=HOODIE_DARK, outline=NAVY, width=8)
    p.ellipse((cx - r * 0.58, cy + r * 0.94, cx + r * 0.58, cy + r * 1.38),
              fill=HOODIE, outline=NAVY, width=6)
    # drawstrings
    for sx in (-1, 1):
        p.path([(cx + sx * r * 0.30, cy + r * 1.38),
                (cx + sx * r * 0.34, cy + r * 2.00)], width=7, fill=WHITE)
    # pocket and zip
    p.path([(cx, cy + r * 1.65), (cx, cy + r * 3.25)], width=5, fill=HOODIE_DARK,
           round_caps=True)
    p.path([(cx - r * 0.55, cy + r * 2.40), (cx - r * 0.55, cy + r * 3.0),
            (cx + r * 0.55, cy + r * 3.0), (cx + r * 0.55, cy + r * 2.40)],
           width=6, fill=HOODIE_DARK, round_caps=True)


def draw_arm(p: Painter, pts, width=45, hand=None, hand_r=27, fill=CORAL):
    p.outlined_path(pts, width=width, fill=fill, outline=NAVY, ow=8)
    if hand is not None:
        p.ellipse((hand[0] - hand_r, hand[1] - hand_r,
                   hand[0] + hand_r, hand[1] + hand_r), fill=SKIN,
                  outline=NAVY, width=8)


def draw_desk(p: Painter, x0, x1, y, front_h=150, label=None):
    p.rr((x0, y, x1, y + front_h), 26, fill=DESK_FRONT, outline=NAVY, width=11)
    p.rr((x0 - 12, y - 14, x1 + 12, y + 30), 16, fill=DESK_TOP, outline=NAVY,
         width=11)
    if label:
        p.text((x0 + x1) / 2, y + 95, label, size=27, kind="body", fill=NAVY_SOFT,
               anchor="mm")


def draw_monitor(p: Painter, x, y, w, h, state="training", percent=0,
                 time_text="0:00:00", epoch=0, desk_y=None,
                 window_label="train_rapfi_policy.py"):
    # stand and base
    if desk_y is not None:
        p.rr((x + w * 0.42, y + h - 6, x + w * 0.58, desk_y + 6), 14,
             fill=BLUE, outline=NAVY, width=8)
        p.ellipse((x + w * 0.30, desk_y - 4, x + w * 0.70, desk_y + 24),
                  fill=BLUE_LIGHT, outline=NAVY, width=8)
    # frame
    p.rr((x + 10, y + 14, x + w + 10, y + h + 14), 28, fill=(70, 50, 25, 35))
    p.rr((x, y, x + w, y + h), 28, fill=BLUE_LIGHT, outline=NAVY, width=11)
    # screen
    sx0, sy0, sx1, sy1 = x + 18, y + 18, x + w - 18, y + h - 48
    p.rr((sx0, sy0, sx1, sy1), 16, fill=SCREEN, outline=NAVY, width=5)
    # window chrome
    for i, c in enumerate((CORAL, YELLOW, MINT)):
        p.dot(sx0 + 26 + i * 22, sy0 + 30, 7, c)
    p.text(sx0 + 96, sy0 + 22, window_label, size=max(13, int(w * 0.044)),
           kind="code", fill=(189, 215, 230))
    # content
    if state == "start":
        bw = w * 0.52
        p.rr((x + w / 2 - bw / 2, y + h * 0.38, x + w / 2 + bw / 2, y + h * 0.58),
             24, fill=CORAL, outline=NAVY, width=7)
        p.text(x + w / 2, y + h * 0.48, "开始训练", size=max(20, int(w * 0.085)),
               kind="body", fill=WHITE, anchor="mm")
        p.text(x + w / 2, y + h * 0.68, "100,000 个局面 · 25 轮",
               size=max(13, int(w * 0.043)), kind="body_r", fill=(180, 204, 219),
               anchor="mm")
        # cursor
        p.polygon([(x + w * 0.68, y + h * 0.52), (x + w * 0.68, y + h * 0.67),
                   (x + w * 0.73, y + h * 0.63), (x + w * 0.78, y + h * 0.60)],
                  fill=YELLOW, outline=NAVY, width=4)
    elif state == "training":
        p.text(x + w / 2, sy0 + (sy1 - sy0) * 0.34, f"{percent}%",
               size=max(48, int(w * 0.23)), kind="num", fill=MINT,
               anchor="mm")
        p.text(x + w / 2, sy0 + (sy1 - sy0) * 0.63, f"EPOCH {epoch} / 25",
               size=max(15, int(w * 0.052)), kind="code", fill=(185, 211, 226),
               anchor="mm")
        bar_x0, bar_x1 = sx0 + 30, sx1 - 30
        bar_y = sy1 - 40
        p.rr((bar_x0, bar_y, bar_x1, bar_y + 20), 10,
             fill=(255, 255, 255, 32))
        fill_w = max(10, (bar_x1 - bar_x0) * percent / 100.0)
        p.rr((bar_x0, bar_y, bar_x0 + fill_w, bar_y + 20), 10, fill=MINT)
    elif state == "result":
        p.text(x + w / 2, sy0 + (sy1 - sy0) * 0.20, "验证",
               size=max(20, int(w * 0.065)), kind="body", fill=(185, 211, 226),
               anchor="mm")
        p.text(x + w / 2, sy0 + (sy1 - sy0) * 0.43, "99%",
               size=max(50, int(w * 0.24)), kind="num", fill=MINT,
               anchor="mm")
        p.text(x + w / 2, sy0 + (sy1 - sy0) * 0.68, "真实对局：输了",
               size=max(18, int(w * 0.058)), kind="body", fill=CORAL,
               anchor="mm")
        # red cross marks the false confidence
        p.path([(sx1 - 82, sy0 + 30), (sx1 - 40, sy0 + 44)], width=7,
               fill=CORAL, round_caps=True)
        p.path([(sx1 - 40, sy0 + 30), (sx1 - 82, sy0 + 44)], width=7,
               fill=CORAL, round_caps=True)
    else:
        p.text(x + w / 2, sy0 + (sy1 - sy0) * 0.33, "100%",
               size=max(46, int(w * 0.20)), kind="num", fill=YELLOW,
               anchor="mm")
        p.text(x + w / 2, sy0 + (sy1 - sy0) * 0.62, "训练完成", size=max(22, int(w * 0.085)),
               kind="body", fill=MINT, anchor="mm")
        for k in range(7):
            xx = sx0 + 50 + (k * 71) % max(1, int(w - 90))
            yy = sy0 + 95 + (k * 53) % max(1, int((sy1 - sy0) * 0.45))
            p.polygon([(xx, yy), (xx + 12, yy - 18), (xx + 18, yy + 2),
                       (xx + 36, yy + 8), (xx + 14, yy + 14)], fill=(1, 1, 1, 0))
            p.star5(xx, yy, 10, fill=(YELLOW, CORAL, MINT, BLUE)[k % 4])
    # bottom bezel LED
    p.dot(x + w - 40, y + h - 24, 7, MINT)


# ---------------------------------------------------------------- page 0: 4-panel waiting
def draw_page0() -> Image.Image:
    img = Image.new("RGB", (W * S, H * S), (251, 240, 220))
    p = Painter(img)

    # background
    p.ellipse((120, 550, 1000, 1450), fill=(250, 224, 144))
    p.ellipse((1180, 400, 2260, 1500), fill=(216, 236, 241))
    p.ellipse((-160, 2280, 560, 2920), fill=(250, 214, 203))
    p.ellipse((1760, 1670, 2300, 2360), fill=(250, 224, 154))

    # header
    p.rr((150, 90, 590, 200), 55, fill=NAVY)
    p.text(370, 145, "五子棋失败实验", size=42, kind="body", fill=WHITE,
           anchor="mm")
    p.dot(612, 146, 11, CORAL)
    p.text(636, 118, "点击开始，剩下的交给时间。", size=42, kind="body",
           fill=NAVY)
    p.text(1808, 112, "No.", size=34, kind="num", fill=NAVY)
    p.ellipse((1912, 68, 2062, 218), fill=YELLOW, outline=NAVY, width=10)
    p.text(1987, 142, "00", size=62, kind="num", fill=NAVY, anchor="mm")

    # title
    tsize = 202
    w0 = p.text_w("等", tsize, "title")
    p.rr((150 - 14, 252 + 20, 150 + w0 + 14, 252 + tsize + 16), 18, fill=YELLOW)
    p.rich(150, 252, [("等", "title", tsize, CORAL),
                      ("！", "title", tsize, NAVY),
                      ("等", "title", tsize, NAVY),
                      ("！", "title", tsize, NAVY),
                      ("等", "title", tsize, NAVY),
                      ("！", "title", tsize, NAVY)], anchor="la")
    p.text(150, 492, "训练 2 小时，我在电脑前把这辈子的等法都用了一遍。",
           size=45, kind="body", fill=NAVY)
    pts = [(150 + i * 20, 585 + math.sin(i * 0.55) * 5) for i in range(45)]
    p.path(pts, width=8, fill=YELLOW)
    p.dot(1050, 585, 10, CORAL)

    # decorative wall clock
    ccx, ccy, ccr = 1770, 410, 145
    p.dot(ccx + 10, ccy + 16, ccr + 28, (70, 50, 25, 35))
    p.dot(ccx, ccy, ccr + 26, YELLOW)
    p.dot(ccx, ccy, ccr + 14, NAVY)
    p.dot(ccx, ccy, ccr, CREAM_LIGHT)
    p.dot(ccx, ccy, ccr - 14, CREAM_LIGHT)
    for k in range(12):
        a = math.radians(k * 30 - 90)
        x0 = ccx + (ccr - 28) * math.cos(a)
        y0 = ccy + (ccr - 28) * math.sin(a)
        x1 = ccx + (ccr - 10) * math.cos(a)
        y1 = ccy + (ccr - 10) * math.sin(a)
        p.path([(x0, y0), (x1, y1)], width=5, fill=NAVY)
    p.path([(ccx, ccy), (ccx - 10, ccy - 74)], width=10, fill=NAVY)
    p.path([(ccx, ccy), (ccx + 58, ccy + 38)], width=8, fill=CORAL)
    p.dot(ccx, ccy, 10, NAVY)
    p.text(ccx, ccy + ccr + 42, "2 小时", size=30, kind="body", fill=CORAL,
           anchor="mm")

    # panels
    panel_boxes = [
        (130, 660, 1065, 1465),
        (1095, 660, 2030, 1465),
        (130, 1495, 1065, 2300),
        (1095, 1495, 2030, 2300),
    ]
    fills = [YELLOW_LIGHT, (220, 237, 246), (211, 239, 231), (250, 223, 212)]
    nums = ["1", "2", "3", "4"]
    num_cols = [YELLOW, MINT, BLUE, CORAL]
    titles = ["就两小时，稳了！", "怎么才 3%？", "等待姿势大全", "终于 100%！"]
    times = ["0:00:00", "0:12:37", "1:07:45", "2:00:00"]
    progs = ["0%", "3%", "56%", "100%"]

    for i, (x0, y0, x1, y1) in enumerate(panel_boxes):
        p.rr((x0 + 8, y0 + 14, x1 + 8, y1 + 14), 36, fill=(70, 50, 25, 31))
        p.rr((x0, y0, x1, y1), 36, fill=CREAM_LIGHT, outline=NAVY, width=12)
        # soft illustration field
        p.ellipse((x0 + 35, y0 + 155, x0 + 560, y0 + 700), fill=fills[i])
        # number badge
        p.ellipse((x0 + 22, y0 + 25, x0 + 118, y0 + 121), fill=num_cols[i],
                  outline=NAVY, width=9)
        p.text(x0 + 70, y0 + 73, nums[i], size=52, kind="num", fill=NAVY,
               anchor="mm")
        # title
        if i == 3:
            p.rich(x0 + 140, y0 + 72,
                   [("终于 ", "title", 44, NAVY), ("100%", "num", 46, CORAL),
                    ("！", "title", 44, NAVY)], anchor="lm")
        else:
            p.text(x0 + 140, y0 + 48, titles[i], size=44, kind="title", fill=NAVY)
        p.text(x1 - 32, y0 + 32, times[i], size=25, kind="num", fill=NAVY,
               anchor="ra")
        p.text(x1 - 32, y0 + 70, f"进度 {progs[i]}", size=22, kind="body_r",
               fill=NAVY_SOFT, anchor="ra")

    # ---- panel 1: start
    x0, y0, x1, y1 = panel_boxes[0]
    hx, hy, hr = x0 + 330, y0 + 385, 72
    draw_trainer_body(p, hx, hy, hr)
    draw_trainer_head(p, hx, hy, hr, mood="confident")
    draw_desk(p, x0 + 40, x1 - 40, y0 + 610, front_h=155)
    draw_monitor(p, x0 + 585, y0 + 175, 295, 375, state="start",
                 desk_y=y0 + 610)
    # keyboard, mouse
    p.rr((x0 + 390, y0 + 586, x0 + 730, y0 + 626), 12, fill=WHITE, outline=NAVY,
         width=6)
    for k in range(8):
        p.dot(x0 + 425 + k * 34, y0 + 606, 5, BLUE_LIGHT)
    p.ellipse((x0 + 752, y0 + 588, x0 + 812, y0 + 622), fill=WHITE, outline=NAVY,
              width=6)
    # pointing arm
    draw_arm(p, [(x0 + 380, y0 + 460), (x0 + 485, y0 + 555),
                 (x0 + 505, y0 + 602)], width=42, hand=(x0 + 505, y0 + 600),
             hand_r=25)
    draw_speech_bubble(p, (x0 + 55, y0 + 150, x0 + 540, y0 + 292),
                       "两小时？小意思。", text_size=34, tail="bottom_right",
                       tail_w=150, tail_len=85)

    # ---- panel 2: 3%
    x0, y0, x1, y1 = panel_boxes[1]
    hx, hy, hr = x0 + 245, y0 + 425, 95
    draw_trainer_body(p, hx, hy, hr)
    draw_trainer_head(p, hx, hy, hr, mood="stare", sweat=True)
    draw_desk(p, x0 + 40, x1 - 40, y0 + 610, front_h=155)
    draw_monitor(p, x0 + 405, y0 + 165, 475, 415, state="training", percent=3,
                 time_text="0:12:37", epoch=1, desk_y=y0 + 610)
    p.rr((x0 + 205, y0 + 585, x0 + 430, y0 + 625), 12, fill=WHITE, outline=NAVY,
         width=6)
    for k in range(5):
        p.dot(x0 + 240 + k * 38, y0 + 605, 5, BLUE_LIGHT)
    draw_arm(p, [(x0 + 345, y0 + 485), (x0 + 345, y0 + 560),
                 (x0 + 322, y0 + 598)], width=38, hand=(x0 + 322, y0 + 600),
             hand_r=23)
    draw_speech_bubble(p, (x0 + 55, y0 + 155, x0 + 405, y0 + 286),
                       [("才 ", "body", 36, NAVY), ("3%", "num", 38, CORAL),
                        ("？", "body", 36, NAVY)],
                       text_size=36, tail="bottom_right", tail_w=150, tail_len=95)
    # little snail on the progress bar
    p.ellipse((x0 + 700, y0 + 493, x0 + 748, y0 + 523), fill=YELLOW,
              outline=NAVY, width=4)
    p.path([(x0 + 703, y0 + 505), (x0 + 686, y0 + 496)], width=4, fill=NAVY)
    p.dot(x0 + 685, y0 + 494, 4, NAVY)
    p.path([(x0 + 690, y0 + 520), (x0 + 706, y0 + 520)], width=4, fill=CORAL)

    # ---- panel 3: waiting poses
    x0, y0, x1, y1 = panel_boxes[2]
    hx, hy, hr = x0 + 280, y0 + 395, 76
    draw_trainer_body(p, hx, hy, hr)
    draw_trainer_head(p, hx, hy, hr, mood="tired", sweat=True)
    draw_desk(p, x0 + 40, x1 - 40, y0 + 610, front_h=155)
    draw_monitor(p, x0 + 610, y0 + 160, 285, 355, state="training", percent=56,
                 time_text="1:07:45", epoch=14, desk_y=y0 + 610)
    # noodle cups, phone, wrappers
    p.rr((x0 + 520, y0 + 512, x0 + 610, y0 + 610), 22, fill=WHITE, outline=NAVY,
         width=7)
    p.ellipse((x0 + 508, y0 + 512, x0 + 622, y0 + 558), fill=CORAL, outline=NAVY,
              width=6)
    for k in (-24, 0, 24):
        p.path([(x0 + 565 + k, y0 + 500), (x0 + 558 + k, y0 + 468),
                (x0 + 568 + k, y0 + 438)], width=6, fill=(180, 210, 218))
    p.rr((x0 + 405, y0 + 575, x0 + 475, y0 + 625), 10, fill=NAVY, outline=NAVY,
         width=3)
    p.rr((x0 + 412, y0 + 581, x0 + 468, y0 + 595), 5, fill=MINT)
    # one arm resting on the phone
    draw_arm(p, [(x0 + 335, y0 + 486), (x0 + 400, y0 + 560),
                 (x0 + 425, y0 + 600)], width=38, hand=(x0 + 428, y0 + 601),
             hand_r=22)
    # sleepy steam
    p.path([(x0 + 300, y0 + 470), (x0 + 290, y0 + 440),
            (x0 + 304, y0 + 410)], width=6, fill=(180, 210, 218))
    draw_speech_bubble(p, (x0 + 60, y0 + 158, x0 + 440, y0 + 282),
                       "怎么才一半……", text_size=32, tail="bottom_right",
                       tail_w=145, tail_len=90)
    # waiting-pose chips
    for k, (lab, col) in enumerate([("走两圈", BLUE), ("泡面 ×2", CORAL),
                                     ("刷手机", NAVY_SOFT), ("盯风扇", MINT)]):
        w = p.text_w(lab, 21, "body") + 34
        cxx = x0 + 65 + k * 205
        p.rr((cxx, y0 + 705, cxx + w, y0 + 749), 22, fill=WHITE, outline=col,
             width=4)
        p.text(cxx + w / 2, y0 + 726, lab, size=21, kind="body", fill=col,
               anchor="mm")

    # ---- panel 4: 100%
    x0, y0, x1, y1 = panel_boxes[3]
    hx, hy, hr = x0 + 310, y0 + 400, 76
    draw_trainer_body(p, hx, hy, hr)
    draw_trainer_head(p, hx, hy, hr, mood="tired", messy=True, sweat=True)
    draw_desk(p, x0 + 40, x1 - 40, y0 + 610, front_h=155)
    draw_monitor(p, x0 + 610, y0 + 160, 285, 355, state="complete", percent=100,
                 time_text="2:00:00", epoch=25, desk_y=y0 + 610)
    # confetti
    for k in range(16):
        xx = x0 + 470 + (k * 37) % 380
        yy = y0 + 185 + (k * 53) % 290
        col = (YELLOW, CORAL, MINT, BLUE)[k % 4]
        p.polygon([(xx, yy), (xx + 12, yy - 16), (xx + 24, yy + 4),
                   (xx + 10, yy + 12)], fill=col)
    # weak arm on desk
    draw_arm(p, [(x0 + 380, y0 + 500), (x0 + 450, y0 + 590),
                 (x0 + 455, y0 + 602)], width=40, hand=(x0 + 455, y0 + 600),
             hand_r=24)
    draw_speech_bubble(p, (x0 + 65, y0 + 155, x0 + 555, y0 + 290),
                       "终于……结束了……", text_size=34, tail="bottom_right",
                       tail_w=150, tail_len=85)
    # small badge on the desk front, away from the face
    p.rr((x0 + 55, y0 + 640, x0 + 300, y0 + 698), 26, fill=YELLOW,
         outline=NAVY, width=6)
    p.text(x0 + 177, y0 + 668, "2 小时到账", size=25, kind="body", fill=NAVY,
           anchor="mm")

    # bottom quote
    qx0, qy0, qx1, qy1 = 330, 2388, 1830, 2547
    p.rr((qx0 + 8, qy0 + 14, qx1 + 8, qy1 + 14), 78, fill=(70, 50, 25, 35))
    p.rr((qx0, qy0, qx1, qy1), 78, fill=CREAM_LIGHT, outline=NAVY, width=10)
    p.text(qx0 + 95, qy0 + 80, "“", size=90, kind="title", fill=CORAL,
           anchor="mm")
    p.text(qx1 - 95, qy0 + 80, "”", size=90, kind="title", fill=CORAL,
           anchor="mm")
    p.rich(1080, qy0 + 78,
           [("训练进度 +100%，", "body", 43, NAVY),
            ("我的耐心 -100%。", "body", 43, CORAL)], anchor="mm")

    # footer
    p.text(1080, 2612, "情景漫画 · 训练 2 小时为等待设定", size=23,
           kind="body_r", fill=MUTED, anchor="ma")
    p.path([(150, 2720), (2010, 2720)], width=3, fill=(92, 100, 100))
    p.text(150, 2754, "第 0 页 · 四格序章", size=34, kind="body", fill=NAVY)
    p.text(1080, 2758, "失败实验 01 · 按行切分", size=25, kind="body_r",
           fill=MUTED, anchor="ma")
    p.text(2010, 2750, "下一页：它说它 99%  →", size=36, kind="body",
           fill=CORAL, anchor="ra")

    # accents
    p.sparkle(1700, 610, 30, CORAL)
    p.sparkle(1090, 760, 24, MINT)
    p.dot(1480, 610, 8, BLUE)
    p.dot(2060, 700, 9, CORAL)
    return img


def draw_page1() -> Image.Image:
    img = Image.new("RGB", (W * S, H * S), CREAM)
    p = Painter(img)

    # soft background colour fields
    p.ellipse((120, 1130, 1260, 2500), fill=(249, 222, 130))
    p.ellipse((920, 1180, 2140, 2580), fill=(215, 235, 238))
    p.ellipse((1560, 1080, 2210, 1730), fill=(208, 232, 237))
    p.ellipse((-170, 2220, 520, 2890), fill=(250, 214, 202))
    p.ellipse((1720, 1810, 2260, 2350), fill=(250, 222, 154))
    # floor
    p.rr((40, 2320, 2120, 2700), 115, fill=FLOOR)
    for k in range(6):
        p.path([(100 + k * 18, 2338), (300 + k * 18, 2338)], width=4,
               fill=(230, 195, 139), round_caps=True)
    # floor hatch marks
    for i in range(16):
        xx = 190 + i * 118
        p.path([(xx, 2410), (xx - 28, 2442)], width=4, fill=(218, 181, 118),
               round_caps=True)
    # warm shadows
    p.ellipse((350, 2325, 1110, 2415), fill=(102, 73, 30, 34))
    p.ellipse((1110, 2295, 1810, 2370), fill=(102, 73, 30, 30))
    p.ellipse((1760, 2300, 2150, 2375), fill=(102, 73, 30, 28))

    # header
    p.rr((150, 90, 590, 200), 55, fill=NAVY)
    p.text(370, 145, "五子棋失败实验", size=42, kind="body", fill=WHITE,
           anchor="mm")
    p.dot(612, 146, 11, CORAL)
    p.text(636, 118, "分数漂亮，不等于棋力高。", size=44, kind="body",
           fill=NAVY)
    p.text(1808, 112, "No.", size=34, kind="num", fill=NAVY)
    p.ellipse((1912, 68, 2062, 218), fill=YELLOW, outline=NAVY, width=10)
    p.text(1987, 142, "01", size=62, kind="num", fill=NAVY, anchor="mm")

    # title
    title_size = 225
    def title_line(x, y, parts, highlight_index):
        total = sum(p.text_w(t, sz, k) for t, k, sz, c in parts)
        # highlighter blocks first
        cx = x
        for idx, (t, k, sz, c) in enumerate(parts):
            w = p.text_w(t, sz, k)
            if idx in highlight_index:
                p.rr((cx - 12, y + 24, cx + w + 12, y + sz + 22), 18,
                     fill=YELLOW)
            cx += w
        p.rich(x, y, parts, anchor="la")
    title_line(140, 248, [("验证 ", "title", title_size, NAVY),
                          ("99%", "title", title_size, CORAL),
                          ("，", "title", title_size, NAVY)], {1})
    title_line(140, 540, [("上场还是", "title", title_size, NAVY),
                          ("输", "title", title_size, CORAL),
                          ("？", "title", title_size, NAVY)], {1})
    # subtitle
    p.text(150, 808, "先别翻页，猜猜它漏看了什么。", size=54, kind="body",
           fill=NAVY)
    # wavy underline
    pts = [(150 + i * 20, 900 + math.sin(i * 0.55) * 5) for i in range(49)]
    p.path(pts, width=8, fill=YELLOW)
    p.dot(1128, 900, 10, CORAL)

    # robot & board
    draw_robot(p, cx=1920, top=1210)
    draw_board(p, x=1130, y=1680, size=640)
    draw_robot_pointing_arm(p, cx=1920, top=1210)
    # board tags
    p.rr((1090, 1598, 1376, 1672), 24, fill=CREAM_LIGHT, outline=NAVY, width=8)
    p.text(1233, 1635, "真实对局", size=31, kind="body", fill=NAVY, anchor="mm")
    p.rr((1536, 1588, 1702, 1664), 32, fill=CORAL, outline=NAVY, width=8)
    p.text(1619, 1624, "五连！", size=40, kind="body", fill=WHITE, anchor="mm")

    # kid
    draw_stone_kid(p, cx=755, cy=1760, r=280)
    draw_report_card(p, x=150, y=1360, w=420, h=580)

    # speech bubbles (after the characters so tails sit on top)
    draw_speech_bubble(
        p, (180, 964, 900, 1242),
        [("我验证 ", "body", 52, NAVY), ("99%", "num", 54, CORAL),
         (" 呢！", "body", 52, NAVY)],
        tail="bottom_right", text_size=52, tail_w=180, tail_len=130,
    )
    draw_speech_bubble(
        p, (1210, 908, 1900, 1172),
        [("换一盘，你怎么", "body", 45, NAVY), ("不会了？", "body", 45, CORAL)],
        tail="bottom_right", text_size=45, tail_w=190, tail_len=80,
    )

    # little accents
    p.sparkle(1130, 1328, 36, YELLOW)
    p.sparkle(1018, 1488, 24, CORAL)
    p.sparkle(1006, 1068, 28, MINT)
    p.sparkle(1702, 760, 36, CORAL)
    p.star5(1832, 880, 27, fill=YELLOW, outline=NAVY, ow=4)
    p.dot(1170, 880, 13, BLUE)
    p.dot(496, 1138, 9, CORAL)
    p.dot(2030, 1044, 11, YELLOW)
    p.dot(1128, 2130, 8, MINT)
    p.dot(1660, 1400, 9, CORAL)
    # question marks floating softly
    p.text(1060, 1250, "?", size=96, kind="title", fill=CORAL, anchor="mm")
    p.text(1128, 1170, "?", size=58, kind="title", fill=BLUE, anchor="mm")

    # footer
    p.path([(150, 2728), (2010, 2728)], width=3, fill=(92, 100, 100))
    p.text(150, 2762, "第 1 页 · 问题", size=34, kind="body", fill=NAVY)
    p.text(1080, 2766, "错误方案示意 · 教学演示", size=25, kind="body_r",
           fill=MUTED, anchor="ma")
    p.text(2010, 2758, "翻页看答案  →", size=38, kind="body", fill=CORAL,
           anchor="ra")
    return img


# ---------------------------------------------------------------- page 2 pieces
def data_board(p: Painter, x, y, size, label="G=042"):
    p.rr((x - 9 + 8, y - 9 + 16, x + size + 9 + 8, y + size + 9 + 16), 24,
         fill=(80, 55, 25, 45))
    p.rr((x - 9, y - 9, x + size + 9, y + size + 9), 22, fill=WOOD,
         outline=NAVY, width=9)
    margin = size * 0.085
    step = (size - margin * 2) / 14.0
    for i in range(15):
        v = y + margin + i * step
        p.path([(x + margin, v), (x + size - margin, v)], width=2,
               fill=(105, 74, 39), round_caps=False)
        v = x + margin + i * step
        p.path([(v, y + margin), (v, y + size - margin)], width=2,
               fill=(105, 74, 39), round_caps=False)
    # a handful of stones
    stones = [(7, 7, "b"), (7, 8, "w"), (8, 8, "b"), (6, 7, "w"),
              (8, 6, "b"), (9, 9, "w")]
    rr = step * 0.41
    for row, col, colr in stones:
        cx = x + margin + col * step
        cy = y + margin + row * step
        p.dot(cx, cy, rr + 2, NAVY)
        p.dot(cx, cy, rr - 2, WHITE if colr == "w" else (30, 44, 60))
        if colr == "b":
            p.ellipse((cx - rr * 0.6, cy - rr * 0.7, cx - rr * 0.05,
                       cy - rr * 0.1), fill=(86, 108, 130, 170))
    p.rr((x + size * 0.27, y - 34, x + size * 0.73, y + 18), 18,
         fill=CORAL, outline=NAVY, width=5)
    p.text(x + size / 2, y - 8, label, size=22, kind="code", fill=WHITE,
           anchor="mm")


def mini_board(p: Painter, x, y, size):
    p.rr((x, y, x + size, y + size), 9, fill=WOOD, outline=NAVY, width=4)
    margin = size * 0.12
    step = (size - margin * 2) / 7.0
    for i in range(8):
        v = y + margin + i * step
        p.path([(x + margin, v), (x + size - margin, v)], width=1.5,
               fill=(105, 74, 39), round_caps=False)
        v = x + margin + i * step
        p.path([(v, y + margin), (v, y + size - margin)], width=1.5,
               fill=(105, 74, 39), round_caps=False)
    for row, col, colr in [(3, 3, "b"), (3, 4, "w"), (4, 4, "b"),
                           (4, 2, "w"), (2, 2, "b")]:
        cx = x + margin + col * step
        cy = y + margin + row * step
        p.dot(cx, cy, step * 0.34, (30, 44, 60) if colr == "b" else WHITE)


def row_card(p: Painter, x, y, w=140, h=210, suffix="17"):
    p.rr((x + 7, y + 11, x + w + 7, y + h + 11), 16, fill=(70, 50, 25, 35))
    p.rr((x, y, x + w, y + h), 16, fill=CREAM_LIGHT, outline=NAVY, width=6)
    mini_board(p, x + (w - 86) / 2, y + 18, 86)
    p.text(x + w / 2, y + 130, "G=042", size=22, kind="code", fill=NAVY,
           anchor="mm")
    p.text(x + w / 2, y + 166, f"第 {suffix} 手", size=20, kind="body_r",
           fill=NAVY_SOFT, anchor="mm")
    p.path([(x + 26, y + 193), (x + w - 26, y + 193)], width=4, fill=YELLOW)


def scissors(p: Painter, cx, cy, scale=1.0):
    # loops
    for sx in (-48, 48):
        p.ellipse((cx + (sx - 32) * scale, cy + (44 - 30) * scale,
                   cx + (sx + 32) * scale, cy + (44 + 32) * scale),
                  fill=CORAL, outline=NAVY, width=6)
        p.ellipse((cx + (sx - 14) * scale, cy + (44 - 14) * scale,
                   cx + (sx + 14) * scale, cy + (44 + 14) * scale),
                  fill=CREAM, outline=NAVY, width=4)
    # blades crossing
    p.outlined_path([(cx - 24 * scale, cy + 38 * scale),
                     (cx + 72 * scale, cy - 82 * scale)], width=18 * scale,
                    fill=(197, 216, 227), outline=NAVY, ow=5)
    p.outlined_path([(cx + 24 * scale, cy + 38 * scale),
                     (cx - 72 * scale, cy - 82 * scale)], width=18 * scale,
                    fill=(197, 216, 227), outline=NAVY, ow=5)
    p.dot(cx, cy, 8 * scale, YELLOW)
    p.dot(cx, cy, 8 * scale, YELLOW, )


def alarm_clock(p: Painter, cx, cy, r=78):
    # bells and feet
    for sx in (-50, 50):
        p.ellipse((cx + sx - 28, cy - r - 28, cx + sx + 28, cy - r + 28),
                  fill=YELLOW, outline=NAVY, width=8)
        p.path([(cx + sx * 0.7, cy + r - 2), (cx + sx * 0.9, cy + r + 26)],
               width=12, fill=NAVY)
    p.ellipse((cx - r, cy - r, cx + r, cy + r), fill=WHITE, outline=NAVY,
              width=11)
    p.ellipse((cx - r + 16, cy - r + 16, cx + r - 16, cy + r - 16),
              outline=MINT, width=5)
    # tick marks
    for k in range(12):
        a = math.radians(k * 30 - 90)
        x0, y0 = cx + (r - 20) * math.cos(a), cy + (r - 20) * math.sin(a)
        x1, y1 = cx + (r - 8) * math.cos(a), cy + (r - 8) * math.sin(a)
        p.path([(x0, y0), (x1, y1)], width=5, fill=NAVY, round_caps=True)
    # hands
    p.path([(cx, cy), (cx - 8, cy - 44)], width=8, fill=NAVY)
    p.path([(cx, cy), (cx + 34, cy + 26)], width=6, fill=CORAL)
    p.dot(cx, cy, 8, NAVY)
    p.text(cx, cy + r + 50, "白等约 5h", size=28, kind="body", fill=CORAL,
           anchor="mm")


def error_box(p: Painter, x, y, w=760, h=114):
    p.rr((x, y, x + w, y + h), 20, fill=(253, 231, 224), outline=CORAL,
         width=5)
    # little X
    p.dot(x + 48, y + 44, 24, CORAL)
    p.path([(x + 39, y + 35), (x + 57, y + 53)], width=7, fill=WHITE,
           round_caps=True)
    p.path([(x + 57, y + 35), (x + 39, y + 53)], width=7, fill=WHITE,
           round_caps=True)
    p.text(x + 92, y + 28, "错误点：按行打乱，不看 G", size=31, kind="body",
           fill=CORAL_DARK)
    p.text(x + 34, y + 76, "idx = np.random.permutation(len(X))", size=24,
           kind="code", fill=NAVY)


def strip(p: Painter, x, y, text, w=None, color=NAVY, size=44):
    pass


def report_paper(p: Painter, x, y, w=370, h=250):
    p.rr((x + 8, y + 14, x + w + 8, y + h + 14), 20, fill=(70, 50, 25, 38))
    p.rr((x, y, x + w, y + h), 20, fill=WHITE, outline=NAVY, width=9)
    p.text(x + 34, y + 30, "验证考卷", size=30, kind="body", fill=NAVY)
    p.path([(x + 34, y + 65), (x + 200, y + 65)], width=6, fill=CORAL)
    p.text(x + w / 2, y + 143, "99%", size=104, kind="num", fill=CORAL,
           anchor="mm")
    p.text(x + w / 2, y + 207, "top-1", size=27, kind="num", fill=NAVY,
           anchor="mm")
    # tilted red stamp, at the top right without covering the header
    sw, sh = 128, 50
    piece = Image.new("RGBA", ((sw + 40) * S, (sh + 40) * S), (0, 0, 0, 0))
    pp = Painter(piece)
    pp.rr((20, 20, sw + 20, sh + 20), 10, fill=(255, 250, 238, 235),
          outline=CORAL, width=6)
    pp.text(sw / 2 + 20, sh / 2 + 20, "开卷", size=31, kind="body", fill=CORAL,
            anchor="mm")
    piece = piece.rotate(-10, expand=True, resample=Image.BICUBIC)
    px = int((x + w - 78) * S - piece.width / 2)
    py = int((y + 64) * S - piece.height / 2)
    p.img.paste(piece, (px, py), piece)


def bin_box(p: Painter, box, title, count, fill, note):
    x0, y0, x1, y1 = box
    p.rr((x0 + 8, y0 + 12, x1 + 8, y1 + 12), 24, fill=(70, 50, 25, 35))
    p.rr(box, 24, fill=fill, outline=NAVY, width=9)
    p.text(x0 + 24, y0 + 20, title, size=28, kind="body", fill=NAVY)
    p.text(x1 - 20, y0 + 25, note, size=19, kind="body_r", fill=NAVY_SOFT,
           anchor="ra")
    p.text((x0 + x1) / 2, y0 + 112, str(count), size=90, kind="num",
           fill=CORAL if count == 2 else NAVY, anchor="mm")
    p.text((x0 + x1) / 2, y0 + 172, "个局面", size=21, kind="body",
           fill=NAVY_SOFT, anchor="mm")


def draw_page2() -> Image.Image:
    img = Image.new("RGB", (W * S, H * S), (239, 248, 242))
    p = Painter(img)

    # background shapes
    p.ellipse((1550, 70, 2310, 830), fill=YELLOW_LIGHT)
    p.ellipse((-220, 2300, 620, 2980), fill=PINK_LIGHT)
    p.ellipse((1450, 1480, 2300, 2250), fill=(225, 243, 235))
    p.ellipse((60, 500, 720, 1150), fill=(226, 244, 236))

    # header
    p.rr((150, 90, 570, 200), 55, fill=CORAL)
    p.text(360, 145, "答案揭晓", size=48, kind="body", fill=WHITE, anchor="mm")
    p.dot(612, 146, 11, CORAL)
    p.text(636, 118, "五子棋失败实验 01", size=38, kind="body", fill=NAVY)
    p.text(1808, 112, "No.", size=34, kind="num", fill=NAVY)
    p.ellipse((1912, 68, 2062, 218), fill=YELLOW, outline=NAVY, width=10)
    p.text(1987, 142, "02", size=62, kind="num", fill=NAVY, anchor="mm")

    # title
    title_size = 190
    w0 = p.text_w("按行切", title_size, "title")
    p.rr((150 - 12, 250 + 20, 150 + w0 + 12, 250 + title_size + 18), 18,
         fill=YELLOW)
    p.rich(150, 250, [("按行切", "title", title_size, CORAL),
                      ("，惹的祸！", "title", title_size, NAVY)], anchor="la")
    # subtitle
    p.text(150, 548, "同一盘棋，不能既当教材，又当考卷。", size=50, kind="body",
           fill=NAVY)
    # underline
    pts = [(150 + i * 20, 634 + math.sin(i * 0.55) * 5) for i in range(42)]
    p.path(pts, width=8, fill=YELLOW)
    p.dot(1020, 634, 10, CORAL)

    # "0 泄漏" sticker
    scx, scy, scr = 1885, 398, 148
    p.ellipse((scx - scr, scy - scr, scx + scr, scy + scr), fill=CORAL,
              outline=NAVY, width=12)
    p.text(scx, scy - 50, "0", size=116, kind="num", fill=WHITE, anchor="mm")
    p.text(scx, scy + 26, "泄漏", size=50, kind="body", fill=WHITE,
           anchor="mm")
    p.text(scx, scy + 82, "按 G 切", size=30, kind="body", fill=WHITE,
           anchor="mm")

    # panels
    px0, px1 = 130, 2030
    panel_h = 565
    panel_ys = [690, 1290, 1890]

    # panel 1
    y0 = panel_ys[0]
    p.rr((px0 + 8, y0 + 12, px1 + 8, y0 + panel_h + 12), 38,
         fill=(70, 50, 25, 30))
    p.rr((px0, y0, px1, y0 + panel_h), 38, fill=CREAM_LIGHT, outline=NAVY,
         width=12)
    p.ellipse((162, y0 + 42, 270, y0 + 150), fill=YELLOW, outline=NAVY, width=9)
    p.text(216, y0 + 96, "1", size=58, kind="num", fill=NAVY, anchor="mm")
    p.text(305, y0 + 42, "一盘棋，剪成很多行", size=84, kind="title", fill=NAVY)
    p.text(310, y0 + 148, "100,000 个局面，来自 4,671 盘棋。", size=37,
           kind="body", fill=NAVY)
    p.text(310, y0 + 200, "平均每盘 21.4 个；每一行都带着 G。", size=37,
           kind="body", fill=NAVY)
    # schema chips
    chips = [("X  棋盘", BLUE, 300), ("Y  落点", MINT, 470), ("G  棋局号", CORAL, 640)]
    for txt, col, cx in chips:
        w = 158 if txt.startswith(("X", "Y")) else 190
        p.rr((cx, y0 + 280, cx + w, y0 + 340), 24, fill=col,
             outline=NAVY, width=5)
        p.text(cx + w / 2, y0 + 310, txt, size=26, kind="body", fill=WHITE,
               anchor="mm")
    p.text(310, y0 + 380, "G 相同 = 同一盘棋", size=34, kind="body", fill=CORAL)
    p.text(310, y0 + 435, "行是局面，局是棋局；切分时要看 G。", size=30,
           kind="body_r", fill=NAVY_SOFT)
    # dotted divider
    p.dash_line((1170, y0 + 70), (1170, y0 + panel_h - 70),
                fill=(201, 187, 156), width=5, dash=15, gap=15)
    # panel 1 illustration
    p.text(1220, y0 + 64, "一盘棋 = 很多个局面", size=27, kind="body",
           fill=CORAL)
    data_board(p, 1220, y0 + 155, 285)
    # cards
    for k, cx in enumerate((1562, 1698, 1834)):
        row_card(p, cx, y0 + 170 + (0 if k != 1 else -12), 142, 212,
                 suffix=str(8 + k))
    # a quiet cut line between the board and the row cards
    p.dash_line((1512, y0 + 285), (1552, y0 + 285), fill=CORAL, width=4,
                dash=10, gap=7)
    p.polygon([(1552, y0 + 285), (1538, y0 + 275), (1538, y0 + 295)],
              fill=CORAL)
    p.rr((1785, y0 + 85, 1975, y0 + 135), 22, fill=YELLOW, outline=NAVY,
         width=5)
    p.text(1880, y0 + 110, "× 21.4 张 / 盘", size=24, kind="body", fill=NAVY,
           anchor="mm")

    # panel 2
    y0 = panel_ys[1]
    p.rr((px0 + 8, y0 + 12, px1 + 8, y0 + panel_h + 12), 38,
         fill=(70, 50, 25, 30))
    p.rr((px0, y0, px1, y0 + panel_h), 38, fill=CREAM_LIGHT, outline=NAVY,
         width=12)
    p.ellipse((162, y0 + 42, 270, y0 + 150), fill=MINT, outline=NAVY, width=9)
    p.text(216, y0 + 96, "2", size=58, kind="num", fill=NAVY, anchor="mm")
    p.rich(305, y0 + 88, [("按行切 ", "title", 84, NAVY),
                           ("=", "num", 84, NAVY),
                           (" 开卷考试", "title", 84, NAVY)], anchor="lm")
    p.text(310, y0 + 146, "同一盘棋，刚在训练集见过，", size=37, kind="body",
           fill=NAVY)
    p.text(310, y0 + 198, "又在验证集考一遍。", size=37, kind="body", fill=NAVY)
    error_box(p, 300, y0 + 262, 770, 114)
    p.text(310, y0 + 402, f"{STATS['row_val']:,} 个验证局面，全部泄漏", size=31,
           kind="body", fill=CORAL)
    p.text(310, y0 + 447, f"{STATS['row_overlap']:,} 盘棋同时进入两边", size=31,
           kind="body", fill=NAVY)
    p.text(310, y0 + 492, f"验证集真正没见过的棋局：{STATS['row_val_games'] - STATS['row_overlap']:,} 盘", size=31,
           kind="body", fill=NAVY)
    p.dash_line((1170, y0 + 70), (1170, y0 + panel_h - 70),
                fill=(201, 187, 156), width=5, dash=15, gap=15)
    # alarm clock
    alarm_clock(p, 1315, y0 + 160, r=74)
    # report paper
    report_paper(p, 1560, y0 + 30, 370, 250)
    # bins
    bin_box(p, (1215, y0 + 330, 1565, y0 + 535), "训练集", 19, BLUE_LIGHT,
            "含 G=042")
    bin_box(p, (1610, y0 + 330, 1965, y0 + 535), "验证集", 2, PINK_LIGHT,
            "同一个 G")
    # red dashed link
    p.dash_line((1575, y0 + 438), (1600, y0 + 438), fill=CORAL, width=4,
                dash=8, gap=6)
    p.text(1588, y0 + 300, "同一个 G", size=21, kind="body", fill=CORAL,
           anchor="mm")

    # panel 3
    y0 = panel_ys[2]
    p.rr((px0 + 8, y0 + 12, px1 + 8, y0 + panel_h + 12), 38,
         fill=(70, 50, 25, 30))
    p.rr((px0, y0, px1, y0 + panel_h), 38, fill=CREAM_LIGHT, outline=NAVY,
         width=12)
    p.ellipse((162, y0 + 42, 270, y0 + 150), fill=CORAL, outline=NAVY, width=9)
    p.text(216, y0 + 96, "3", size=58, kind="num", fill=WHITE, anchor="mm")
    p.rich(305, y0 + 88, [("按 ", "title", 84, NAVY),
                           ("G", "num", 84, CORAL),
                           (" 切 ", "title", 84, NAVY),
                           ("=", "num", 84, NAVY),
                           (" 闭卷考试", "title", 84, NAVY)], anchor="lm")
    p.text(310, y0 + 146, "整盘进训练，或整盘进验证；", size=37, kind="body",
           fill=NAVY)
    p.text(310, y0 + 198, "先切分，再增强，验证集不动。", size=37, kind="body",
           fill=NAVY)
    # code chip
    p.rr((300, y0 + 262, 850, y0 + 326), 20, fill=(232, 247, 239),
         outline=MINT, width=5)
    p.path([(324, y0 + 294), (341, y0 + 310), (370, y0 + 274)], width=8,
           fill=(48, 160, 135), round_caps=True)
    p.text(390, y0 + 294, "games = sorted(set(G))", size=25, kind="code",
           fill=NAVY, anchor="lm")
    # metrics
    p.rr((300, y0 + 350, 690, y0 + 480), 22, fill=WHITE, outline=MINT,
         width=5)
    p.text(495, y0 + 386, "真实 top-1", size=25, kind="body", fill=NAVY_SOFT,
           anchor="mm")
    p.text(495, y0 + 436, f"{STATS['top1']:.2f}%", size=54, kind="num",
           fill=(34, 143, 121), anchor="mm")
    p.rr((710, y0 + 350, 1100, y0 + 480), 22, fill=WHITE, outline=BLUE,
         width=5)
    p.text(905, y0 + 386, "真实 top-5", size=25, kind="body", fill=NAVY_SOFT,
           anchor="mm")
    p.text(905, y0 + 436, f"{STATS['top5']:.2f}%", size=54, kind="num",
           fill=(45, 112, 150), anchor="mm")
    p.rr((300, y0 + 488, 620, y0 + 538), 25, fill=(232, 247, 239),
         outline=(48, 160, 135), width=4)
    p.text(460, y0 + 513, "G 重叠 = 0", size=25, kind="body",
           fill=(34, 143, 121), anchor="mm")

    p.dash_line((1170, y0 + 70), (1170, y0 + panel_h - 70),
                fill=(201, 187, 156), width=5, dash=15, gap=15)
    # game grid
    p.text(1218, y0 + 64, "每格 = 1 盘棋（共 4,671 盘）", size=27, kind="body",
           fill=NAVY_SOFT)
    p.rr((1812, y0 + 48, 2010, y0 + 100), 26, fill=(232, 247, 239),
         outline=(48, 160, 135), width=4)
    p.text(1911, y0 + 74, "0 重叠", size=25, kind="body", fill=(34, 143, 121),
           anchor="mm")
    gx, gy = 1220, y0 + 134
    cols, total = 76, STATS["games"]
    cw, ch, gapx, gapy = 8, 4, 2, 1
    val_idx = STATS["val_indices"]
    for idx in range(total):
        r, c = divmod(idx, cols)
        xx = gx + c * (cw + gapx)
        yy = gy + r * (ch + gapy)
        if idx in val_idx:
            col = (112, 211, 188)
        else:
            col = (172, 201, 219)
        p.rect((xx, yy, xx + cw, yy + ch), fill=col)
    p.rr((1210, y0 + 114, 1990, y0 + 457), 14, outline=(172, 193, 203), width=3)
    p.text(1218, y0 + 470, f"训练 {STATS['train_games']:,} 盘  ·  验证 {STATS['val_games']} 盘",
           size=28, kind="body", fill=NAVY)
    p.text(1218, y0 + 510, f"验证局面 {STATS['val_positions']:,} 个，全部整盘留出",
           size=25, kind="body_r", fill=NAVY_SOFT)

    # 80/20 split rule (replaces the old one-line quote)
    qx0, qy0, qx1, qy1 = 300, 2488, 1860, 2690
    p.rr((qx0 + 8, qy0 + 14, qx1 + 8, qy1 + 14), 86, fill=(70, 50, 25, 35))
    p.rr((qx0, qy0, qx1, qy1), 86, fill=CREAM_LIGHT, outline=NAVY, width=10)
    p.text(qx0 + 105, qy0 + 92, "“", size=100, kind="title", fill=CORAL,
           anchor="mm")
    p.text(qx1 - 105, qy0 + 92, "”", size=100, kind="title", fill=CORAL,
           anchor="mm")
    p.text(1080, 2538, "如果有 100 场对局，我们把其中 80 场用来训练，",
           size=38, kind="body", fill=NAVY, anchor="mm", align="center")
    p.text(1080, 2588, "其中 20 场用来验证。20 场中任何一轮的盘面，",
           size=38, kind="body", fill=NAVY, anchor="mm", align="center")
    p.rich(1080, 2638,
           [("都不可以拿来训练，", "body", 38, NAVY),
            ("会让 AI 提前知道考试内容。", "body", 38, CORAL)],
           anchor="mm")

    # footer
    p.text(1080, 2712, "错误方案数值为教学示意，5h 为清单估算；真实数据来自本项目 Rapfi 策略训练记录。当前脚本已按 G 切分。",
           size=22, kind="body_r", fill=MUTED, anchor="ma")
    p.path([(150, 2754), (2010, 2754)], width=3, fill=(92, 100, 100))
    p.text(150, 2788, "第 2 页 · 答案", size=34, kind="body", fill=NAVY)
    p.text(1080, 2792, "数据切分 · 失败清单 #11", size=25, kind="body_r",
           fill=MUTED, anchor="ma")
    p.text(2000, 2784, "先按 G 切，再谈分数。", size=36, kind="body",
           fill=CORAL, anchor="ra")

    # accents
    p.sparkle(1700, 580, 34, CORAL)
    p.sparkle(1120, 720, 26, MINT)
    p.dot(150, 620, 11, CORAL)
    p.dot(204, 560, 8, BLUE)
    p.dot(1160, 226, 12, MINT)
    p.dot(2062, 660, 9, CORAL)
    return img


# ---------------------------------------------------------------- page 3: the bill
def paste_rgba(img, tile, xy, opacity=1.0):
    if opacity >= 0.999:
        img.paste(tile, xy, tile)
    else:
        mask = tile.getchannel("A").point(lambda v: int(v * opacity))
        img.paste(tile, xy, mask)


def make_stamp(label, color, size=80, width=330, height=146):
    piece = Image.new("RGBA", ((width + 80) * S, (height + 80) * S),
                      (0, 0, 0, 0))
    pp = Painter(piece)
    pp.rr((40, 40, width + 40, height + 40), 22,
          fill=(255, 250, 238, 205), outline=color, width=10)
    pp.rr((52, 52, width + 28, height + 28), 14,
          outline=(color[0], color[1], color[2], 140), width=3)
    pp.text(width / 2 + 40, height / 2 + 40, label, size=size, kind="body",
            fill=color, anchor="mm")
    return piece.rotate(-8, expand=True, resample=Image.BICUBIC)


def draw_wall_clock(p: Painter, cx, cy, r, label=None):
    p.dot(cx + 10, cy + 16, r + 24, (70, 50, 25, 35))
    p.dot(cx, cy, r + 24, YELLOW)
    p.dot(cx, cy, r + 12, NAVY)
    p.dot(cx, cy, r, CREAM_LIGHT)
    for k in range(12):
        a = math.radians(k * 30 - 90)
        x0, y0 = cx + (r - 26) * math.cos(a), cy + (r - 26) * math.sin(a)
        x1, y1 = cx + (r - 9) * math.cos(a), cy + (r - 9) * math.sin(a)
        p.path([(x0, y0), (x1, y1)], width=5, fill=NAVY)
    p.path([(cx, cy), (cx - 8, cy - r * 0.52)], width=10, fill=NAVY)
    p.path([(cx, cy), (cx + r * 0.39, cy + r * 0.27)], width=8, fill=CORAL)
    p.dot(cx, cy, 9, NAVY)
    if label:
        p.text(cx, cy + r + 42, label, size=30, kind="body", fill=CORAL,
               anchor="mm")


def draw_ghost(p: Painter, cx, cy, r=120):
    # sheet body
    p.rr((cx - r * 1.15, cy - r * 1.35, cx + r * 1.15, cy + r * 1.15),
         r * 1.05, fill=(221, 245, 238), outline=NAVY, width=9)
    # wavy hem
    p.path([(cx - r * 0.78, cy + r * 1.10), (cx - r * 0.58, cy + r * 1.28),
            (cx - r * 0.30, cy + r * 1.10), (cx - r * 0.02, cy + r * 1.28),
            (cx + r * 0.27, cy + r * 1.10), (cx + r * 0.55, cy + r * 1.28),
            (cx + r * 0.80, cy + r * 1.10)], width=8, fill=NAVY)
    # hair tuft
    p.polygon([(cx - r * 0.35, cy - r * 1.27),
               (cx - r * 0.10, cy - r * 1.56),
               (cx + r * 0.12, cy - r * 1.30)], fill=HAIR, outline=NAVY, width=5)
    p.polygon([(cx + r * 0.20, cy - r * 1.30),
               (cx + r * 0.48, cy - r * 1.50),
               (cx + r * 0.50, cy - r * 1.20)], fill=HAIR, outline=NAVY, width=5)
    # eyes, brows, mouth
    for sx in (-1, 1):
        ex = cx + sx * r * 0.34
        ey = cy - r * 0.28
        p.ellipse((ex - r * 0.18, ey - r * 0.22, ex + r * 0.18, ey + r * 0.22),
                  fill=WHITE, outline=NAVY, width=5)
        p.dot(ex - r * 0.04, ey + r * 0.04, r * 0.09, NAVY)
        p.path([(cx + sx * r * 0.14, cy - r * 0.58),
                (cx + sx * r * 0.52, cy - r * 0.48)], width=7, fill=NAVY)
    p.path([(cx - r * 0.22, cy + r * 0.29), (cx - r * 0.05, cy + r * 0.21),
            (cx + r * 0.12, cy + r * 0.30)], width=8, fill=NAVY)
    # tears
    for sx in (-1, 1):
        p.path([(cx + sx * r * 0.34, cy - r * 0.02),
                (cx + sx * r * 0.40, cy + r * 0.45)], width=r * 0.08, fill=TEAR)
        p.ellipse((cx + sx * r * 0.36 - r * 0.07, cy + r * 0.40,
                   cx + sx * r * 0.36 + r * 0.07, cy + r * 0.58), fill=TEAR,
                  outline=NAVY, width=3)
    p.text(cx, cy + r * 0.67, "2h", size=int(r * 0.60), kind="num", fill=CORAL,
           anchor="mm")
    # little hands
    for sx in (-1, 1):
        p.ellipse((cx + sx * r * 1.10 - r * 0.12, cy + r * 0.25,
                   cx + sx * r * 1.10 + r * 0.12, cy + r * 0.50), fill=SKIN,
                  outline=NAVY, width=5)


def draw_mini_stone_guilty(p: Painter, cx, cy, r=78):
    # feet
    for sx in (-1, 1):
        p.ellipse((cx + sx * r * 0.50 - r * 0.26, cy + r * 0.78,
                   cx + sx * r * 0.50 + r * 0.26, cy + r * 1.05), fill=WHITE,
                  outline=NAVY, width=6)
    # body
    p.ellipse((cx - r * 1.05, cy - r * 1.05, cx + r * 1.05, cy + r * 1.05),
              fill=(25, 39, 54), outline=(12, 24, 38), width=9)
    p.ellipse((cx - r * 0.85, cy - r * 0.82, cx - r * 0.12, cy - r * 0.08),
              fill=(47, 65, 86))
    # worried eyes
    for sx in (-1, 1):
        ex = cx + sx * r * 0.34
        ey = cy - r * 0.18
        p.ellipse((ex - r * 0.22, ey - r * 0.25, ex + r * 0.22, ey + r * 0.25),
                  fill=WHITE, outline=NAVY, width=5)
        p.dot(ex + r * 0.05, ey + r * 0.05, r * 0.10, NAVY)
        p.path([(cx + sx * r * 0.14, cy - r * 0.57),
                (cx + sx * r * 0.52, cy - r * 0.50)], width=6, fill=NAVY)
    p.path([(cx - r * 0.22, cy + r * 0.38), (cx - r * 0.06, cy + r * 0.30),
            (cx + r * 0.10, cy + r * 0.40), (cx + r * 0.24, cy + r * 0.32)],
           width=7, fill=NAVY)
    # sweat
    p.ellipse((cx + r * 0.78, cy - r * 0.68, cx + r * 0.98, cy - r * 0.34),
              fill=TEAR, outline=NAVY, width=4)
    # raised arms holding the 99% sign
    for sx in (-1, 1):
        p.outlined_path([(cx + sx * r * 0.72, cy - r * 0.35),
                         (cx + sx * r * 1.28, cy - r * 1.82)], width=20,
                        fill=(25, 39, 54), outline=NAVY, ow=5)
    # sign
    p.rr((cx - r * 1.38, cy - r * 3.18, cx + r * 1.38, cy - r * 1.58), 14,
         fill=CREAM_LIGHT, outline=NAVY, width=7)
    p.text(cx, cy - r * 2.78, "我……", size=int(r * 0.32), kind="body",
           fill=NAVY_SOFT, anchor="mm")
    p.text(cx, cy - r * 2.02, "99%", size=int(r * 0.68), kind="num", fill=CORAL,
           anchor="mm")
    # hands on sign edges
    for sx in (-1, 1):
        hx = cx + sx * r * 1.32
        hy = cy - r * 1.79
        p.ellipse((hx - r * 0.11, hy - r * 0.11, hx + r * 0.11, hy + r * 0.11),
                  fill=SKIN, outline=NAVY, width=4)


def draw_page3() -> Image.Image:
    img = Image.new("RGB", (W * S, H * S), (252, 235, 228))
    p = Painter(img)

    # background: pale pain, big warm blobs
    p.ellipse((110, 720, 1080, 1880), fill=(250, 220, 209))
    p.ellipse((980, 1040, 2260, 2080), fill=(214, 236, 241))
    p.ellipse((1600, 720, 2320, 1510), fill=(249, 221, 151))
    p.ellipse((-150, 2380, 610, 2990), fill=(250, 210, 195))

    # header
    p.rr((150, 90, 570, 200), 55, fill=CORAL)
    p.text(360, 145, "痛苦画面", size=48, kind="body", fill=WHITE, anchor="mm")
    p.dot(612, 146, 11, CORAL)
    p.text(636, 118, "五子棋失败实验 01", size=38, kind="body", fill=NAVY)
    p.text(1808, 112, "No.", size=34, kind="num", fill=NAVY)
    p.ellipse((1912, 68, 2062, 218), fill=YELLOW, outline=NAVY, width=10)
    p.text(1987, 142, "03", size=62, kind="num", fill=NAVY, anchor="mm")

    # title
    tsize = 190
    w0 = p.text_w("白等", tsize, "title")
    p.rr((150 - 12, 250 + 20, 150 + w0 + 12, 250 + tsize + 18), 18, fill=YELLOW)
    p.rich(150, 250, [("白等", "title", tsize, CORAL),
                      ("两小时！", "title", tsize, NAVY)], anchor="la")
    p.text(150, 525, "GPU 风扇还在转，我的心已经凉了。", size=47, kind="body",
           fill=NAVY)
    pts = [(150 + i * 20, 610 + math.sin(i * 0.55) * 5) for i in range(42)]
    p.path(pts, width=8, fill=YELLOW)
    p.dot(1020, 610, 10, CORAL)

    # wall clock
    draw_wall_clock(p, 1680, 1085, 150, label="2:00:00")

    # speech bubble from the floating soul
    draw_speech_bubble(
        p, (100, 845, 650, 1005),
        [("两小时……", "body", 42, NAVY), ("就这？", "body", 42, CORAL)],
        text_size=42, tail="bottom_right", tail_w=160, tail_len=130,
    )
    draw_ghost(p, cx=305, cy=1265, r=125)
    # gloomy aura lines above the trainer
    for k in range(7):
        xx = 470 + k * 80
        p.path([(xx, 1530 - (k % 3) * 20), (xx - 12, 1600),
                (xx + 4, 1660 + (k % 2) * 18)], width=8, fill=(79, 125, 158, 110))
    # the trainer, body behind desk
    hx, hy, hr = 720, 1845, 160
    draw_trainer_body(p, hx, hy, hr)

    # desk
    draw_desk(p, 120, 2040, 2070, front_h=270)

    # monitor on the desk
    draw_monitor(p, 1445, 1320, 505, 610, state="result", percent=99,
                 time_text="2:00:00", epoch=25, desk_y=2070,
                 window_label="result.json")

    # desk clutter: empty cups, tissues, energy drink
    p.rr((885, 1930, 985, 2050), 28, fill=WHITE, outline=NAVY, width=7)
    p.ellipse((875, 1922, 995, 1975), fill=CORAL, outline=NAVY, width=6)
    p.text(935, 1995, "空", size=32, kind="body", fill=NAVY_SOFT, anchor="mm")
    p.rr((1010, 1965, 1060, 2070), 14, fill=MINT, outline=NAVY, width=6)
    p.rr((1016, 1976, 1054, 2002), 8, fill=WHITE, outline=NAVY, width=3)
    for k in range(3):
        p.ellipse((950 + k * 35, 2040, 1010 + k * 35, 2072), fill=WHITE,
                  outline=NAVY, width=4)
    p.rr((900, 1910, 955, 1980), 9, fill=YELLOW, outline=NAVY, width=4)
    p.text(927, 1945, "?", size=34, kind="title", fill=CORAL, anchor="mm")

    # folded arms on the desk, then the crying head on top
    p.outlined_path([(545, 2005), (905, 2030)], width=70, fill=CORAL,
                    outline=NAVY, ow=10)
    p.ellipse((880, 1998, 952, 2066), fill=SKIN, outline=NAVY, width=8)
    p.outlined_path([(895, 2018), (535, 2048)], width=70, fill=CORAL,
                    outline=NAVY, ow=10)
    p.ellipse((475, 2018, 547, 2086), fill=SKIN, outline=NAVY, width=8)
    # tear puddle on the desk
    p.ellipse((570, 2040, 930, 2083), fill=(166, 219, 238, 150))
    draw_trainer_head(p, hx, hy, hr, mood="cry", messy=True, tears=True,
                      sweat=True)
    # small extra tear drops
    for k, (xx, yy) in enumerate([(870, 1960), (925, 1995), (530, 1962),
                                   (475, 1980)]):
        p.ellipse((xx - 12, yy - 20, xx + 12, yy + 18), fill=TEAR,
                  outline=NAVY, width=4)

    # mini AI kid holding up a guilty 99% sign
    draw_mini_stone_guilty(p, cx=1150, cy=1990, r=75)

    # big rubber stamp on the desk front
    stamp = make_stamp("白等", CORAL, size=78, width=300, height=132)
    paste_rgba(img, stamp, (int(945 * S), int(2095 * S)), 0.92)

    # a floor band in front of the desk hides the lower torso; restore the desk edge
    p.rr((-40, 2340, W + 40, 2470), 48, fill=(250, 227, 216))
    p.path([(120, 2340), (2040, 2340)], width=11, fill=NAVY, round_caps=False)
    for k in range(12):
        xx = 220 + k * 155
        p.path([(xx, 2378), (xx - 30, 2414)], width=4, fill=(224, 192, 172),
               round_caps=True)

    # bottom quote
    qx0, qy0, qx1, qy1 = 280, 2450, 1880, 2620
    p.rr((qx0 + 8, qy0 + 14, qx1 + 8, qy1 + 14), 86, fill=(70, 50, 25, 35))
    p.rr((qx0, qy0, qx1, qy1), 86, fill=CREAM_LIGHT, outline=NAVY, width=10)
    p.text(qx0 + 105, qy0 + 92, "“", size=100, kind="title", fill=CORAL,
           anchor="mm")
    p.text(qx1 - 105, qy0 + 92, "”", size=100, kind="title", fill=CORAL,
           anchor="mm")
    p.rich(1080, qy0 + 90,
           [("最贵的不是 GPU，", "body", 47, NAVY),
            ("是那 2 小时我以为它在变强。", "body", 47, CORAL)], anchor="mm")

    # footer
    p.text(1080, 2672, "情景漫画：2 小时为等待设定；真实项目记录见第 2 页。",
           size=22, kind="body_r", fill=MUTED, anchor="ma")
    p.path([(150, 2750), (2010, 2750)], width=3, fill=(92, 100, 100))
    p.text(150, 2784, "第 3 页 · 结局", size=34, kind="body", fill=NAVY)
    p.text(1080, 2788, "失败实验 01 · 按行切分", size=25, kind="body_r",
           fill=MUTED, anchor="ma")
    p.text(2010, 2780, "下次，先按 G 切分。", size=36, kind="body", fill=CORAL,
           anchor="ra")

    # accents
    p.sparkle(1120, 1580, 32, CORAL)
    p.sparkle(1010, 1160, 24, MINT)
    p.dot(1270, 1030, 10, CORAL)
    p.dot(2050, 930, 9, BLUE)
    return img


def main():
    OUT_DIR.mkdir(exist_ok=True)
    prev = OUT_DIR / "_preview"
    prev.mkdir(exist_ok=True)
    finals = []
    for name, fn in [("page0", draw_page0), ("page1", draw_page1),
                     ("page2", draw_page2), ("page3", draw_page3)]:
        page = finish(fn())
        page.save(prev / f"{name}_preview.png")
        finals.append(page)
        print("saved", name, page.size)

    names = ["00_等待_两小时四格.png", "01_问题_验证99.png",
             "02_答案_按行切分惹的祸.png", "03_痛苦_白等两小时.png"]
    for page, name in zip(finals, names):
        page.save(OUT_DIR / name)
    finals[0].save(OUT_DIR / "白白等待1.pdf", "PDF",
                   resolution=200.0, save_all=True,
                   append_images=finals[1:])
    print("saved final pages + 4-page pdf")


if __name__ == "__main__":
    main()
