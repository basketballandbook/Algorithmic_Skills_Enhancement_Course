# -*- coding: utf-8 -*-
"""Season 2: 训练前 100 个坑.

Five pages per episode: waiting opener, problem, answer, white-wait payoff,
technical explanation.  The palette, typography and characters follow the
first season's make_comic.py so the two sets can sit side by side.
"""
from __future__ import annotations

import math
import sys
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))

import make_comic as mc  # noqa: E402
from make_comic import W, H, S, Painter, finish  # noqa: E402

OUT_DIR = HERE.parent

CREAM = mc.CREAM
CREAM_LIGHT = mc.CREAM_LIGHT
WHITE = mc.WHITE
NAVY = mc.NAVY
NAVY_SOFT = mc.NAVY_SOFT
CORAL = mc.CORAL
CORAL_DARK = mc.CORAL_DARK
YELLOW = mc.YELLOW
YELLOW_LIGHT = mc.YELLOW_LIGHT
MINT = mc.MINT
MINT_LIGHT = mc.MINT_LIGHT
BLUE = mc.BLUE
BLUE_LIGHT = mc.BLUE_LIGHT
BLUE_DARK = mc.BLUE_DARK
PINK = mc.PINK
PINK_LIGHT = mc.PINK_LIGHT
WOOD = mc.WOOD
WOOD_DARK = mc.WOOD_DARK
FLOOR = mc.FLOOR
SHADOW = mc.SHADOW
PAPER_SHADOW = mc.PAPER_SHADOW
MUTED = mc.MUTED
SKIN = mc.SKIN
SKIN_SHADE = mc.SKIN_SHADE
HAIR = mc.HAIR
HOODIE = mc.HOODIE
HOODIE_DARK = mc.HOODIE_DARK
DESK_TOP = mc.DESK_TOP
DESK_FRONT = mc.DESK_FRONT
SCREEN = mc.SCREEN
TEAR = mc.TEAR


# ---------------------------------------------------------------- page furniture
def page_canvas(kind: str):
    if kind == "wait":
        img = Image.new("RGB", (W * S, H * S), (252, 241, 222))
        p = Painter(img)
        p.ellipse((120, 550, 1000, 1450), fill=(250, 224, 144))
        p.ellipse((1180, 400, 2260, 1500), fill=(216, 236, 241))
        p.ellipse((-160, 2280, 560, 2920), fill=(250, 214, 203))
        p.ellipse((1760, 1670, 2300, 2360), fill=(250, 224, 154))
    elif kind == "problem":
        img = Image.new("RGB", (W * S, H * S), (252, 241, 222))
        p = Painter(img)
        p.ellipse((150, 720, 1280, 2300), fill=(249, 222, 130))
        p.ellipse((980, 800, 2260, 2340), fill=(215, 235, 238))
        p.ellipse((-160, 2360, 600, 2950), fill=(250, 214, 203))
        p.ellipse((1730, 520, 2330, 1300), fill=(249, 218, 144))
    elif kind == "answer":
        img = Image.new("RGB", (W * S, H * S), (244, 248, 236))
        p = Painter(img)
        p.ellipse((-180, 80, 620, 900), fill=(250, 225, 152))
        p.ellipse((1480, 380, 2320, 1160), fill=(213, 235, 241))
        p.ellipse((1200, 2150, 2280, 3000), fill=(207, 238, 229))
        p.ellipse((-240, 2150, 720, 2980), fill=(251, 219, 211))
    elif kind == "pain":
        img = Image.new("RGB", (W * S, H * S), (252, 235, 228))
        p = Painter(img)
        p.ellipse((110, 720, 1080, 1880), fill=(250, 220, 209))
        p.ellipse((980, 1040, 2260, 2080), fill=(214, 236, 241))
        p.ellipse((1600, 720, 2320, 1510), fill=(249, 221, 151))
        p.ellipse((-150, 2380, 610, 2990), fill=(250, 210, 195))
    else:  # tech
        img = Image.new("RGB", (W * S, H * S), (249, 244, 231))
        p = Painter(img)
        p.ellipse((-260, 200, 780, 1120), fill=(213, 236, 230))
        p.ellipse((1450, 100, 2280, 960), fill=(250, 224, 151))
        p.ellipse((1320, 2160, 2360, 3050), fill=(249, 218, 211))
        p.ellipse((-240, 2240, 800, 2960), fill=(214, 232, 241))
        # faint grid paper
        for k in range(24):
            xx = 150 + k * 82
            p.path([(xx, 170), (xx, 2705)], width=2, fill=(38, 70, 61, 18),
                   round_caps=False)
        for k in range(32):
            yy = 220 + k * 82
            p.path([(150, yy), (2010, yy)], width=2, fill=(38, 70, 61, 18),
                   round_caps=False)
    return img, p


def draw_pill(p: Painter, x, y, text, fill=NAVY, text_fill=WHITE, size=42,
              pad_x=45, height=110, outline=None, outline_w=8):
    w = p.text_w(text, size, "body") + 2 * pad_x
    p.rr((x, y, x + w, y + height), height / 2, fill=fill,
         outline=outline, width=outline_w if outline else 0)
    p.text(x + w / 2, y + height / 2, text, size=size, kind="body",
           fill=text_fill, anchor="mm")
    return x + w


def draw_header(p, ep_no, page_no, section="五子棋失败实验",
                section_fill=NAVY, section_text=WHITE):
    end = draw_pill(p, 150, 90, section, fill=section_fill,
                    text_fill=section_text, size=42, height=110)
    p.dot(end + 42, 145, 11, CORAL)
    p.text(end + 66, 118, f"训练前100个坑 · 第{ep_no:02d}集", size=38,
           kind="body", fill=NAVY)
    p.text(1808, 112, "No.", size=34, kind="num", fill=NAVY)
    p.dot(1987, 142, 75, YELLOW)
    p.dot(1987, 142, 66, CREAM_LIGHT)
    p.text(1987, 142, f"{page_no:02d}", size=60, kind="num", fill=NAVY,
           anchor="mm")


def draw_footer(p, ep_no, page_no, hint, total=5):
    p.path([(150, 2720), (2010, 2720)], width=3, fill=(92, 100, 100))
    p.text(150, 2754, f"第 {ep_no:02d} 集 · 第 {page_no} 页 / 共 {total} 页",
           size=32, kind="body", fill=NAVY)
    p.text(1080, 2758, "训练前100个坑", size=25, kind="body_r",
           fill=MUTED, anchor="ma")
    p.text(2010, 2750, hint, size=34, kind="body", fill=CORAL, anchor="ra")


def title_block(p, title, highlight=None, subtitle=None, y=230, size=190,
                max_width=1780):
    s = size
    while p.text_w(title, s, "title") > max_width and s > 76:
        s -= 4
    if highlight and highlight in title:
        pre, rest = title.split(highlight, 1)
        post = rest
        pre_w = p.text_w(pre, s, "title") if pre else 0
        hi_w = p.text_w(highlight, s, "title")
        p.rr((150 + pre_w - 16, y + 16, 150 + pre_w + hi_w + 16, y + s + 12),
             14, fill=YELLOW)
        parts = []
        if pre:
            parts.append((pre, "title", s, NAVY))
        parts.append((highlight, "title", s, CORAL))
        if post:
            parts.append((post, "title", s, NAVY))
        p.rich(150, y, parts, anchor="la")
    else:
        p.text(150, y, title, size=s, kind="title", fill=NAVY)
    if subtitle:
        sy = y + s + 40
        sub_size = 39
        while p.text_w(subtitle, sub_size, "body") > max_width and sub_size > 26:
            sub_size -= 2
        p.text(150, sy, subtitle, size=sub_size, kind="body", fill=NAVY)
        pts = [(150 + i * 20, sy + 72 + math.sin(i * 0.55) * 5)
               for i in range(38)]
        p.path(pts, width=8, fill=YELLOW)
        p.dot(910, sy + 72, 9, CORAL)
        return sy + 88
    return y + s + 18


def bubble_auto(p, box, text, size=38, tail="bottom_right", tail_w=150,
                tail_len=90):
    lines = text.split("\n")
    maxw = (box[2] - box[0]) - 90
    maxh = (box[3] - box[1]) - 34
    s = size
    while s > 23:
        widths = [p.text_w(ln, s, "body") for ln in lines]
        h = p.text_h(text, s, "body")
        if max(widths or [0]) <= maxw and h <= maxh:
            break
        s -= 2
    mc.draw_speech_bubble(p, box, text, text_size=s, tail=tail,
                          tail_w=tail_w, tail_len=tail_len)


def quote_strip(p, text, y=2388, size=43, box=(330, 2388, 1830, 2547)):
    x0, y0, x1, y1 = box
    p.rr((x0 + 8, y0 + 14, x1 + 8, y1 + 14), 78, fill=(70, 50, 25, 35))
    p.rr((x0, y0, x1, y1), 78, fill=CREAM_LIGHT, outline=NAVY, width=10)
    p.text(x0 + 95, y0 + 80, "“", size=90, kind="title", fill=CORAL,
           anchor="mm")
    p.text(x1 - 95, y0 + 80, "”", size=90, kind="title", fill=CORAL,
           anchor="mm")
    s = size
    while p.text_w(text, s, "body") > (x1 - x0 - 220) and s > 28:
        s -= 2
    p.text((x0 + x1) / 2, (y0 + y1) / 2, text, size=s, kind="body",
           fill=NAVY, anchor="mm")


def tag(p, x, y, text, fill=WHITE, outline=CORAL, text_fill=CORAL, size=27,
        pad_x=22, height=54):
    w = p.text_w(text, size, "body") + 2 * pad_x
    p.rr((x, y, x + w, y + height), height / 2, fill=fill, outline=outline,
         width=4)
    p.text(x + w / 2, y + height / 2, text, size=size, kind="body",
           fill=text_fill, anchor="mm")
    return x + w


# ---------------------------------------------------------------- custom characters
def draw_rule_teacher_icon(p, cx, cy, r=120):
    """A small robot teacher badge used on explanation pages."""
    # body under head
    p.rr((cx - r * 1.25, cy + r * 0.58, cx + r * 1.25, cy + r * 1.75),
         r * 0.38, fill=MINT, outline=NAVY, width=9)
    p.rr((cx - r * 0.62, cy + r * 0.98, cx + r * 0.62, cy + r * 1.52),
         r * 0.2, fill=WHITE, outline=NAVY, width=4)
    p.text(cx, cy + r * 1.28, "规则", size=int(r * 0.32), kind="body",
           fill=CORAL, anchor="mm")
    # antenna
    p.path([(cx + r * 0.72, cy - r * 0.62), (cx + r * 0.90, cy - r * 1.13)],
           width=7, fill=NAVY)
    p.dot(cx + r * 0.92, cy - r * 1.17, r * 0.12, CORAL)
    # ears
    for sx in (-1, 1):
        p.ellipse((cx + sx * r * 1.04 - r * 0.12, cy - r * 0.2,
                   cx + sx * r * 1.04 + r * 0.12, cy + r * 0.28),
                  fill=BLUE, outline=NAVY, width=5)
    # head
    p.rr((cx - r, cy - r * 0.85, cx + r, cy + r * 0.78), r * 0.55,
         fill=BLUE_LIGHT, outline=NAVY, width=9)
    # eyes and glasses
    for sx in (-1, 1):
        ex = cx + sx * r * 0.42
        p.ellipse((ex - r * 0.27, cy - r * 0.34, ex + r * 0.27, cy + r * 0.16),
                  fill=WHITE, outline=NAVY, width=5)
        p.dot(ex, cy - r * 0.08, r * 0.11, NAVY)
        p.ellipse((ex - r * 0.34, cy - r * 0.42, ex + r * 0.34, cy + r * 0.22),
                  outline=CORAL, width=5)
    p.path([(cx - r * 0.12, cy - r * 0.12), (cx + r * 0.12, cy - r * 0.12)],
           width=5, fill=CORAL)
    # brows
    p.path([(cx - r * 0.75, cy - r * 0.66), (cx - r * 0.22, cy - r * 0.50)],
           width=7, fill=NAVY)
    p.path([(cx + r * 0.75, cy - r * 0.66), (cx + r * 0.22, cy - r * 0.50)],
           width=7, fill=NAVY)
    # mouth
    p.path([(cx - r * 0.28, cy + r * 0.43), (cx + r * 0.28, cy + r * 0.43)],
           width=7, fill=NAVY)
    p.text(cx, cy + r * 1.90, "规则老师", size=int(r * 0.30), kind="body",
           fill=NAVY, anchor="mm")


def draw_rule_teacher_robot(p, cx, top):
    """Full-size robot teacher for the big problem scenes."""
    mc.draw_robot(p, cx=cx, top=top)
    # Replace the old RAPFI badge with the course's rule teacher badge.
    p.rr((cx - 108, top + 390, cx + 108, top + 548), 34, fill=WHITE,
         outline=NAVY, width=7)
    p.text(cx, top + 442, "规则", size=46, kind="body", fill=NAVY,
           anchor="mm")
    p.text(cx, top + 505, "老师", size=30, kind="body", fill=CORAL,
           anchor="mm")


def draw_stone_kid(p, cx, cy, r, mood="normal", label=True):
    """The 217-parameter network as a little black-stone kid."""
    # shadow, feet
    p.ellipse((cx - r * 0.92, cy + r * 1.02, cx + r * 1.05, cy + r * 1.28),
              fill=(80, 60, 30, 45))
    for sx in (-1, 1):
        p.ellipse((cx + sx * r * 0.42 - r * 0.26, cy + r * 0.80,
                   cx + sx * r * 0.42 + r * 0.26, cy + r * 1.20),
                  fill=WHITE, outline=NAVY, width=7)
        p.path([(cx + sx * r * 0.42 - r * 0.16, cy + r * 1.07),
                (cx + sx * r * 0.42 + r * 0.16, cy + r * 1.07)],
               width=6, fill=CORAL, round_caps=True)
    # arms
    if mood in ("shock", "sad"):
        arms = [((cx - r * 0.88, cy + r * 0.08), (cx - r * 1.22, cy + r * 0.55)),
                ((cx + r * 0.88, cy + r * 0.08), (cx + r * 1.22, cy + r * 0.55))]
    elif mood == "think":
        arms = [((cx - r * 0.88, cy + r * 0.08), (cx - r * 1.14, cy + r * 0.48)),
                ((cx + r * 0.88, cy + r * 0.08), (cx + r * 1.10, cy - r * 0.28))]
    elif mood == "up":
        arms = [((cx - r * 0.88, cy - r * 0.10), (cx - r * 1.16, cy - r * 0.55)),
                ((cx + r * 0.88, cy - r * 0.10), (cx + r * 1.16, cy - r * 0.55))]
    else:
        arms = [((cx - r * 0.88, cy + r * 0.08), (cx - r * 1.20, cy + r * 0.40)),
                ((cx + r * 0.88, cy + r * 0.08), (cx + r * 1.20, cy + r * 0.40))]
    for a, b in arms:
        mc.draw_arm(p, [a, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + r * 0.10), b],
                    width=r * 0.18, fill=(30, 45, 62), hand=b, hand_r=r * 0.14)
    # stone body
    p.ellipse((cx - r, cy - r * 1.04, cx + r, cy + r * 1.02),
              fill=(24, 38, 54), outline=(12, 24, 38), width=12)
    p.ellipse((cx - r * 0.82, cy - r * 0.80, cx - r * 0.06, cy - r * 0.04),
              fill=(46, 64, 85))
    p.ellipse((cx - r * 0.75, cy - r * 0.72, cx - r * 0.28, cy - r * 0.25),
              fill=(70, 94, 120, 110))
    # face
    ey = cy - r * 0.26
    for sx in (-1, 1):
        ex = cx + sx * r * 0.34
        if mood == "sad":
            ew, eh = r * 0.22, r * 0.19
        elif mood == "shock":
            ew, eh = r * 0.24, r * 0.27
        else:
            ew, eh = r * 0.22, r * 0.24
        p.ellipse((ex - ew, ey - eh, ex + ew, ey + eh), fill=WHITE,
                  outline=NAVY, width=6)
        p.dot(ex + r * 0.04, ey + r * 0.02, r * 0.095, NAVY)
        p.dot(ex + r * 0.08, ey - r * 0.03, r * 0.032, WHITE)
        if mood in ("shock", "sad"):
            p.path([(cx + sx * r * 0.12, cy - r * 0.55),
                    (cx + sx * r * 0.52, cy - r * 0.52)],
                   width=6, fill=NAVY)
        elif mood == "think":
            p.path([(cx + sx * r * 0.14, cy - r * 0.55),
                    (cx + sx * r * 0.50, cy - r * 0.44)],
                   width=6, fill=NAVY)
        else:
            p.path([(cx + sx * r * 0.14, cy - r * 0.55),
                    (cx + sx * r * 0.50, cy - r * 0.61)],
                   width=6, fill=NAVY)
    # cheeks
    p.ellipse((cx - r * 0.70, cy + r * 0.13, cx - r * 0.47, cy + r * 0.25),
              fill=(185, 98, 98, 160))
    p.ellipse((cx + r * 0.47, cy + r * 0.13, cx + r * 0.70, cy + r * 0.25),
              fill=(185, 98, 98, 160))
    # mouth
    if mood == "sad":
        p.path([(cx - r * 0.20, cy + r * 0.40), (cx - r * 0.06, cy + r * 0.30),
                (cx + r * 0.08, cy + r * 0.41), (cx + r * 0.20, cy + r * 0.32)],
               width=7, fill=NAVY)
    elif mood == "shock":
        p.ellipse((cx - r * 0.15, cy + r * 0.30, cx + r * 0.15, cy + r * 0.57),
                  fill=(90, 36, 48), outline=NAVY, width=5)
    elif mood == "think":
        p.path([(cx - r * 0.18, cy + r * 0.40), (cx + r * 0.16, cy + r * 0.38)],
               width=7, fill=NAVY)
    else:
        p.path([(cx - r * 0.18, cy + r * 0.40), (cx - r * 0.04, cy + r * 0.48),
                (cx + r * 0.12, cy + r * 0.39), (cx + r * 0.22, cy + r * 0.44)],
               width=7, fill=NAVY)
    if mood == "sad":
        p.ellipse((cx - r * 0.48, cy + r * 0.20, cx - r * 0.42, cy + r * 0.42),
                  fill=TEAR, outline=NAVY, width=3)
    if label:
        p.rr((cx - r * 0.42, cy + r * 0.76, cx + r * 0.42, cy + r * 0.99),
             r * 0.17, fill=WHITE, outline=NAVY, width=4)
        p.text(cx, cy + r * 0.88, "小棋", size=int(r * 0.24), kind="body",
               fill=NAVY, anchor="mm")


def draw_stone_sign(p, cx, cy, r, top="我……", big="0.5", color=CORAL):
    """A worried stone kid holding a sign (for pain pages)."""
    # feet
    for sx in (-1, 1):
        p.ellipse((cx + sx * r * 0.48 - r * 0.24, cy + r * 0.83,
                   cx + sx * r * 0.48 + r * 0.24, cy + r * 1.12),
                  fill=WHITE, outline=NAVY, width=6)
    # raised arms
    for sx in (-1, 1):
        p.outlined_path([(cx + sx * r * 0.72, cy - r * 0.28),
                         (cx + sx * r * 1.25, cy - r * 1.80)], width=18,
                        fill=(25, 39, 54), outline=NAVY, ow=5)
    # body
    p.ellipse((cx - r * 1.04, cy - r * 1.04, cx + r * 1.04, cy + r * 1.04),
              fill=(25, 39, 54), outline=(12, 24, 38), width=9)
    p.ellipse((cx - r * 0.85, cy - r * 0.82, cx - r * 0.12, cy - r * 0.08),
              fill=(47, 65, 86))
    # worried eyes
    for sx in (-1, 1):
        ex = cx + sx * r * 0.33
        ey = cy - r * 0.20
        p.ellipse((ex - r * 0.21, ey - r * 0.24, ex + r * 0.21, ey + r * 0.24),
                  fill=WHITE, outline=NAVY, width=5)
        p.dot(ex + r * 0.05, ey + r * 0.05, r * 0.095, NAVY)
        p.path([(cx + sx * r * 0.14, cy - r * 0.58),
                (cx + sx * r * 0.51, cy - r * 0.49)], width=6, fill=NAVY)
    p.path([(cx - r * 0.23, cy + r * 0.37), (cx - r * 0.06, cy + r * 0.29),
            (cx + r * 0.10, cy + r * 0.40), (cx + r * 0.24, cy + r * 0.31)],
           width=7, fill=NAVY)
    p.ellipse((cx + r * 0.77, cy - r * 0.68, cx + r * 0.97, cy - r * 0.33),
              fill=TEAR, outline=NAVY, width=4)
    # sign
    p.rr((cx - r * 1.38, cy - r * 3.18, cx + r * 1.38, cy - r * 1.58), 14,
         fill=CREAM_LIGHT, outline=NAVY, width=7)
    p.text(cx, cy - r * 2.80, top, size=int(r * 0.31), kind="body",
           fill=NAVY_SOFT, anchor="mm")
    p.text(cx, cy - r * 2.04, big, size=int(r * 0.62), kind="num", fill=color,
           anchor="mm")
    for sx in (-1, 1):
        hx = cx + sx * r * 1.31
        hy = cy - r * 1.78
        p.ellipse((hx - r * 0.10, hy - r * 0.10, hx + r * 0.10, hy + r * 0.10),
                  fill=SKIN, outline=NAVY, width=4)


# ---------------------------------------------------------------- boards and cards
def board_xy(x, y, size, row, col):
    margin = 44 / 640 * size
    step = (size - margin * 2) / 14.0
    return x + margin + col * step, y + margin + row * step


def draw_course_board(p, x, y, size, stones, marks=None, winning=None,
                      title=None):
    p.rr((x - 14 + 12, y - 14 + 24, x + size + 14 + 12, y + size + 14 + 24),
         34, fill=(80, 55, 25, 50))
    p.rr((x - 14, y - 14, x + size + 14, y + size + 14), 32, fill=WOOD,
         outline=NAVY, width=13)
    margin = 44 / 640 * size
    for i in range(15):
        v = y + margin + i * (size - margin * 2) / 14.0
        p.path([(x + margin, v), (x + size - margin, v)], width=3,
               fill=(105, 74, 39), round_caps=False)
        v = x + margin + i * (size - margin * 2) / 14.0
        p.path([(v, y + margin), (v, y + size - margin)], width=3,
               fill=(105, 74, 39), round_caps=False)
    for i, j in [(3, 3), (3, 11), (7, 7), (11, 3), (11, 11)]:
        cx, cy = board_xy(x, y, size, i, j)
        p.dot(cx, cy, 6, (105, 74, 39))
    if winning:
        a = board_xy(x, y, size, *winning[0])
        b = board_xy(x, y, size, *winning[-1])
        p.path([a, b], width=size * 0.055, fill=(241, 97, 75, 85))
    step = (size - margin * 2) / 14.0
    r = step * 0.41
    for row, col, color in stones:
        cx, cy = board_xy(x, y, size, row, col)
        p.ellipse((cx - r + 4, cy - r + 7, cx + r + 4, cy + r + 7),
                  fill=(70, 45, 20, 60))
        if color == "X":
            p.dot(cx, cy, r, (35, 48, 63))
            p.ellipse((cx - r * 0.65, cy - r * 0.72, cx - r * 0.05,
                       cy - r * 0.14), fill=(96, 116, 136, 180))
        else:
            p.dot(cx, cy, r + 3, NAVY)
            p.dot(cx, cy, r - 3, WHITE)
            p.ellipse((cx - r * 0.58, cy - r * 0.68, cx - r * 0.02,
                       cy - r * 0.12), fill=(255, 255, 255, 200))
    for m in marks or []:
        row, col = m["at"]
        cx, cy = board_xy(x, y, size, row, col)
        colr = m.get("color", CORAL)
        p.dot(cx, cy, step * 0.48, colr)
        p.dot(cx, cy, step * 0.37, CREAM_LIGHT)
        p.text(cx, cy + 2, m.get("text", ""), size=int(step * 0.52),
               kind="num", fill=colr, anchor="mm")
    if title:
        p.rr((x + size * 0.06, y - 54, x + size * 0.52, y + 2), 22,
             fill=NAVY)
        p.text(x + size * 0.29, y - 25, title, size=int(size * 0.038),
               kind="body", fill=WHITE, anchor="mm")
    return x, y, size


def draw_judge(p, cx, cy, r, color=MINT, label=None):
    """One of the 12 hidden judges."""
    p.rr((cx - r * 0.62, cy + r * 0.55, cx + r * 0.62, cy + r * 1.45), r * 0.28,
         fill=BLUE_LIGHT, outline=NAVY, width=6)
    p.ellipse((cx - r, cy - r, cx + r, cy + r), fill=color, outline=NAVY,
              width=7)
    for sx in (-1, 1):
        ex = cx + sx * r * 0.34
        p.ellipse((ex - r * 0.24, cy - r * 0.32, ex + r * 0.24, cy + r * 0.14),
                  fill=WHITE, outline=NAVY, width=4)
        p.dot(ex, cy - r * 0.08, r * 0.10, NAVY)
    p.path([(cx - r * 0.28, cy + r * 0.38), (cx - r * 0.08, cy + r * 0.31),
            (cx + r * 0.10, cy + r * 0.40), (cx + r * 0.28, cy + r * 0.33)],
           width=5, fill=NAVY)
    if label is not None:
        p.text(cx, cy + r * 1.15, str(label), size=int(r * 0.30), kind="num",
               fill=NAVY, anchor="mm")


def draw_loss_screen(p, x, y, w, h, wild=True):
    p.rr((x + 10, y + 14, x + w + 10, y + h + 14), 30, fill=(70, 50, 25, 35))
    p.rr((x, y, x + w, y + h), 30, fill=BLUE_LIGHT, outline=NAVY, width=10)
    p.rr((x + 18, y + 18, x + w - 18, y + h - 18), 20, fill=SCREEN,
         outline=NAVY, width=5)
    p.text(x + 48, y + 38, "loss curve", size=24, kind="code",
           fill=(180, 204, 219))
    ax0, ay0 = x + 90, y + 110
    ax1, ay1 = x + w - 60, y + h - 80
    p.path([(ax0, ay0), (ax0, ay1), (ax1, ay1)], width=4,
           fill=(160, 184, 199), round_caps=False)
    p.text(x + 48, y + 78, "loss", size=22, kind="body_r",
           fill=(180, 204, 219))
    p.text((ax0 + ax1) / 2, ay1 + 34, "epoch", size=22, kind="body_r",
           fill=(180, 204, 219), anchor="mm")
    pts = []
    n = 30
    for i in range(n):
        u = i / (n - 1)
        px = ax0 + (ax1 - ax0) * u
        if wild:
            py = ay0 + 140 + 180 * (i % 2) + 20 * math.sin(i * 1.7)
        else:
            py = ay1 - 80 - (ay1 - ay0 - 180) * u
        py = max(ay0 + 40, min(ay1 - 20, py))
        pts.append((px, py))
    p.path(pts, width=8, fill=CORAL if wild else MINT)
    if wild:
        p.text(x + w - 80, y + 100, "LR=100", size=30, kind="num",
               fill=YELLOW, anchor="ra")
    return x, y, w, h


def draw_disk(p, cx, cy, r, label="weights.txt", sub="第80轮"):
    p.rr((cx - r * 1.15 + 10, cy - r * 1.15 + 14, cx + r * 1.15 + 10,
          cy + r * 1.15 + 14), 26, fill=(70, 50, 25, 35))
    p.rr((cx - r * 1.15, cy - r * 1.15, cx + r * 1.15, cy + r * 1.15), 26,
         fill=BLUE, outline=NAVY, width=10)
    p.rr((cx - r * 0.72, cy - r * 1.02, cx + r * 0.72, cy - r * 0.46), 10,
         fill=CREAM_LIGHT, outline=NAVY, width=5)
    p.rr((cx - r * 0.50, cy - r * 0.86, cx + r * 0.48, cy - r * 0.64), 4,
         fill=(215, 223, 228), outline=NAVY, width=3)
    p.text(cx, cy + r * 0.20, label, size=int(r * 0.24), kind="num",
           fill=WHITE, anchor="mm")
    p.text(cx, cy + r * 0.62, sub, size=int(r * 0.26), kind="body",
           fill=YELLOW, anchor="mm")


def draw_paddle(p, cx, cy, angle=0.0, color=CORAL, r=70):
    ux, uy = math.cos(angle), math.sin(angle)
    hx, hy = cx - ux * r * 0.9, cy - uy * r * 0.9
    p.path([(hx, hy), (hx - ux * r * 1.2, hy - uy * r * 1.2)],
           width=r * 0.22, fill=WOOD_DARK)
    p.ellipse((cx - r, cy - r * 0.82, cx + r, cy + r * 0.82), fill=color,
              outline=NAVY, width=8)
    p.ellipse((cx - r * 0.62, cy - r * 0.50, cx + r * 0.35, cy + r * 0.18),
              fill=(255, 255, 255, 70))


def draw_pingpong_table(p, x, y, w, h):
    # shadow
    p.ellipse((x + w * 0.08, y + h * 0.76, x + w * 0.92, y + h * 1.04),
              fill=(80, 60, 30, 35))
    # table top
    p.polygon([(x + w * 0.06, y + h * 0.35), (x + w * 0.94, y + h * 0.35),
               (x + w * 0.80, y + h * 0.78), (x + w * 0.20, y + h * 0.78)],
              fill=(86, 194, 141), outline=NAVY, width=10)
    # white edge lines
    p.path([(x + w * 0.18, y + h * 0.42), (x + w * 0.82, y + h * 0.42)],
           width=4, fill=WHITE, round_caps=False)
    p.path([(x + w * 0.28, y + h * 0.70), (x + w * 0.72, y + h * 0.70)],
           width=4, fill=WHITE, round_caps=False)
    # net
    p.path([(x + w * 0.50, y + h * 0.26), (x + w * 0.50, y + h * 0.82)],
           width=7, fill=NAVY)
    for k in range(5):
        yy = y + h * (0.31 + k * 0.10)
        p.path([(x + w * 0.44, yy), (x + w * 0.56, yy)], width=3,
               fill=(220, 230, 232), round_caps=False)
    # legs
    for sx in (0.25, 0.75):
        p.path([(x + w * sx, y + h * 0.77),
                (x + w * sx, y + h * 0.98)], width=10, fill=NAVY)
    # one ball above the table
    p.dot(x + w * 0.60, y + h * 0.20, 18, WHITE)
    p.dot(x + w * 0.60, y + h * 0.20, 18, YELLOW)
    p.dot(x + w * 0.60, y + h * 0.20, 11, WHITE)
    return x, y, w, h


def draw_data_card(p, x, y, w=320, h=420, label="1", game=None, rot=None):
    p.rr((x + 10, y + 14, x + w + 10, y + h + 14), 20, fill=(70, 50, 25, 35))
    p.rr((x, y, x + w, y + h), 18, fill=CREAM_LIGHT, outline=NAVY, width=8)
    p.text(x + w / 2, y + 32, "题卡", size=22, kind="body", fill=NAVY_SOFT,
           anchor="mm")
    p.path([(x + 40, y + 58), (x + w - 40, y + 58)], width=4, fill=YELLOW)
    p.rr((x + 32, y + 82, x + w - 32, y + h - 70), 12, fill=WHITE,
         outline=BLUE_LIGHT, width=4)
    p.text(x + w / 2, y + h * 0.46, "x[16]", size=int(w * 0.17), kind="code",
           fill=NAVY_SOFT, anchor="mm")
    p.text(x + w / 2, y + h - 90, "label", size=20, kind="body",
           fill=NAVY_SOFT, anchor="mm")
    p.dot(x + w / 2, y + h - 42, 23, CORAL if label == "1" else BLUE)
    p.text(x + w / 2, y + h - 43, label, size=30, kind="num", fill=WHITE,
           anchor="mm")
    if game:
        p.rr((x + w * 0.64, y - 14, x + w * 0.64 + 88, y + 20), 17,
             fill=YELLOW, outline=NAVY, width=4)
        p.text(x + w * 0.64 + 44, y + 3, f"G={game}", size=20, kind="num",
               fill=NAVY, anchor="mm")
    return x, y, w, h


def draw_check_card(p, x, y, w, h, item, title="本集检查项"):
    p.rr((x + 8, y + 12, x + w + 8, y + h + 12), 28, fill=(70, 50, 25, 35))
    p.rr((x, y, x + w, y + h), 26, fill=CREAM_LIGHT, outline=MINT, width=8)
    p.dot(x + 46, y + 44, 24, MINT)
    p.path([(x + 31, y + 44), (x + 43, y + 56), (x + 63, y + 32)], width=7,
           fill=NAVY)
    p.text(x + 84, y + 24, title, size=28, kind="body", fill=NAVY)
    p.text(x + 28, y + 76, item, size=26, kind="body_r", fill=NAVY_SOFT)


# ---------------------------------------------------------------- monitors
def draw_monitor2(p, x, y, w, h, state="start", percent=0, epoch=1, total=80,
                  window="train.cpp", desk_y=None, title=None, big=None,
                  sub=None, bad=False, big_kind="num"):
    if desk_y is not None:
        p.rr((x + w * 0.42, y + h - 6, x + w * 0.58, desk_y + 6), 14,
             fill=BLUE, outline=NAVY, width=8)
        p.ellipse((x + w * 0.30, desk_y - 4, x + w * 0.70, desk_y + 24),
                  fill=BLUE_LIGHT, outline=NAVY, width=8)
    p.rr((x + 10, y + 14, x + w + 10, y + h + 14), 28,
         fill=(70, 50, 25, 35))
    p.rr((x, y, x + w, y + h), 28, fill=BLUE_LIGHT, outline=NAVY, width=11)
    sx0, sy0, sx1, sy1 = x + 18, y + 18, x + w - 18, y + h - 48
    p.rr((sx0, sy0, sx1, sy1), 16, fill=SCREEN, outline=NAVY, width=5)
    for i, c in enumerate((CORAL, YELLOW, MINT)):
        p.dot(sx0 + 25 + i * 22, sy0 + 29, 7, c)
    p.text(sx0 + 98, sy0 + 20, window, size=max(13, int(w * 0.044)),
           kind="code", fill=(189, 215, 230))
    if state == "start":
        bw = w * 0.52
        p.rr((x + w / 2 - bw / 2, y + h * 0.38,
              x + w / 2 + bw / 2, y + h * 0.58), 24, fill=CORAL,
             outline=NAVY, width=7)
        p.text(x + w / 2, y + h * 0.48, "开始训练", size=max(18, int(w * 0.082)),
               kind="body", fill=WHITE, anchor="mm")
        p.text(x + w / 2, y + h * 0.68, "80 轮 · 1254 张",
               size=max(12, int(w * 0.040)), kind="body_r",
               fill=(180, 204, 219), anchor="mm")
    elif state == "training":
        p.text(x + w / 2, sy0 + (sy1 - sy0) * 0.34, f"{percent}%",
               size=max(46, int(w * 0.23)), kind="num", fill=MINT,
               anchor="mm")
        p.text(x + w / 2, sy0 + (sy1 - sy0) * 0.63,
               f"EPOCH {epoch} / {total}", size=max(14, int(w * 0.046)),
               kind="code", fill=(185, 211, 226), anchor="mm")
        bar_x0, bar_x1 = sx0 + 30, sx1 - 30
        bar_y = sy1 - 40
        p.rr((bar_x0, bar_y, bar_x1, bar_y + 20), 10,
             fill=(255, 255, 255, 32))
        fill_w = max(10, (bar_x1 - bar_x0) * percent / 100.0)
        p.rr((bar_x0, bar_y, bar_x0 + fill_w, bar_y + 20), 10, fill=MINT)
    elif state == "complete":
        p.text(x + w / 2, sy0 + (sy1 - sy0) * 0.33, "100%",
               size=max(44, int(w * 0.20)), kind="num", fill=YELLOW,
               anchor="mm")
        p.text(x + w / 2, sy0 + (sy1 - sy0) * 0.62, "训练完成",
               size=max(20, int(w * 0.078)), kind="body", fill=MINT,
               anchor="mm")
    else:  # result
        tt = title or "训练结果"
        p.text(x + w / 2, sy0 + (sy1 - sy0) * 0.18, tt,
               size=max(18, int(w * 0.052)), kind="body",
               fill=(185, 211, 226), anchor="mm")
        p.text(x + w / 2, sy0 + (sy1 - sy0) * 0.42, big or "--",
               size=max(46, int(w * 0.21)), kind=big_kind, fill=MINT,
               anchor="mm")
        p.text(x + w / 2, sy0 + (sy1 - sy0) * 0.68, sub or "",
               size=max(15, int(w * 0.047)), kind="body_r",
               fill=(227, 190, 178), anchor="mm")
        if bad:
            p.path([(sx1 - 74, sy0 + 28), (sx1 - 38, sy0 + 42)], width=7,
                   fill=CORAL, round_caps=True)
            p.path([(sx1 - 38, sy0 + 28), (sx1 - 74, sy0 + 42)], width=7,
                   fill=CORAL, round_caps=True)
    p.dot(x + w - 40, y + h - 24, 7, MINT)
    return x, y, w, h


# ---------------------------------------------------------------- page 0
def page0(ep, data):
    img, p = page_canvas("wait")
    draw_header(p, ep, 0, section="五子棋失败实验", section_fill=NAVY)
    title_block(p, data["p0_title"], highlight=data.get("p0_highlight"),
                 subtitle=data["p0_sub"])
    p.sparkle(1700, 610, 30, CORAL)
    p.sparkle(1090, 760, 24, MINT)
    p.dot(1480, 610, 8, BLUE)
    p.dot(2060, 700, 9, CORAL)

    boxes = [(130, 660, 1065, 1465), (1095, 660, 2030, 1465),
             (130, 1495, 1065, 2300), (1095, 1495, 2030, 2300)]
    fills = [YELLOW_LIGHT, (220, 237, 246), (211, 239, 231), (250, 223, 212)]
    num_cols = [YELLOW, MINT, BLUE, CORAL]
    titles = ["就两小时，稳了！", "怎么才 3%？", "等待姿势大全", "终于 100%！"]
    times = ["0:00:00", "0:12:37", "1:07:45", "2:00:00"]
    progs = ["0%", "3%", "56%", "100%"]
    for i, (x0, y0, x1, y1) in enumerate(boxes):
        p.rr((x0 + 8, y0 + 14, x1 + 8, y1 + 14), 36, fill=(70, 50, 25, 31))
        p.rr((x0, y0, x1, y1), 36, fill=CREAM_LIGHT, outline=NAVY, width=12)
        p.ellipse((x0 + 35, y0 + 155, x0 + 560, y0 + 700), fill=fills[i])
        p.dot(x0 + 70, y0 + 73, 48, num_cols[i])
        p.dot(x0 + 70, y0 + 73, 39, num_cols[i])
        p.text(x0 + 70, y0 + 74, str(i + 1), size=50, kind="num", fill=NAVY,
               anchor="mm")
        p.text(x0 + 140, y0 + 48, titles[i], size=44, kind="title", fill=NAVY)
        p.text(x1 - 32, y0 + 32, times[i], size=25, kind="num", fill=NAVY,
               anchor="ra")
        p.text(x1 - 32, y0 + 70, f"进度 {progs[i]}", size=22, kind="body_r",
               fill=NAVY_SOFT, anchor="ra")

    # panel 1
    x0, y0, x1, y1 = boxes[0]
    hx, hy, hr = x0 + 330, y0 + 385, 72
    mc.draw_trainer_body(p, hx, hy, hr)
    mc.draw_trainer_head(p, hx, hy, hr, mood="confident")
    mc.draw_desk(p, x0 + 40, x1 - 40, y0 + 610, front_h=155)
    draw_monitor2(p, x0 + 585, y0 + 175, 295, 375, state="start",
                  desk_y=y0 + 610)
    p.rr((x0 + 390, y0 + 586, x0 + 730, y0 + 626), 12, fill=WHITE,
         outline=NAVY, width=6)
    for k in range(8):
        p.dot(x0 + 425 + k * 34, y0 + 606, 5, BLUE_LIGHT)
    p.ellipse((x0 + 752, y0 + 588, x0 + 812, y0 + 622), fill=WHITE,
              outline=NAVY, width=6)
    mc.draw_arm(p, [(x0 + 380, y0 + 460), (x0 + 485, y0 + 555),
                    (x0 + 505, y0 + 602)], width=42,
                hand=(x0 + 505, y0 + 600), hand_r=25)
    bubble_auto(p, (x0 + 55, y0 + 150, x0 + 560, y0 + 300),
                data["p0_speech"], size=34, tail="bottom_right",
                tail_w=150, tail_len=85)

    # panel 2
    x0, y0, x1, y1 = boxes[1]
    hx, hy, hr = x0 + 245, y0 + 425, 95
    mc.draw_trainer_body(p, hx, hy, hr)
    mc.draw_trainer_head(p, hx, hy, hr, mood="stare", sweat=True)
    mc.draw_desk(p, x0 + 40, x1 - 40, y0 + 610, front_h=155)
    draw_monitor2(p, x0 + 405, y0 + 165, 475, 415, state="training",
                  percent=3, epoch=1, total=80, desk_y=y0 + 610)
    p.rr((x0 + 205, y0 + 585, x0 + 430, y0 + 625), 12, fill=WHITE,
         outline=NAVY, width=6)
    for k in range(5):
        p.dot(x0 + 240 + k * 38, y0 + 605, 5, BLUE_LIGHT)
    mc.draw_arm(p, [(x0 + 345, y0 + 485), (x0 + 345, y0 + 560),
                    (x0 + 322, y0 + 598)], width=38,
                hand=(x0 + 322, y0 + 600), hand_r=23)
    bubble_auto(p, (x0 + 55, y0 + 155, x0 + 405, y0 + 286),
                "怎么才\n3%？", size=36, tail="bottom_right", tail_w=150,
                tail_len=95)

    # panel 3
    x0, y0, x1, y1 = boxes[2]
    hx, hy, hr = x0 + 280, y0 + 395, 76
    mc.draw_trainer_body(p, hx, hy, hr)
    mc.draw_trainer_head(p, hx, hy, hr, mood="tired", sweat=True)
    mc.draw_desk(p, x0 + 40, x1 - 40, y0 + 610, front_h=155)
    draw_monitor2(p, x0 + 610, y0 + 160, 285, 355, state="training",
                  percent=56, epoch=45, total=80, desk_y=y0 + 610)
    p.rr((x0 + 520, y0 + 512, x0 + 610, y0 + 610), 22, fill=WHITE,
         outline=NAVY, width=7)
    p.ellipse((x0 + 508, y0 + 512, x0 + 622, y0 + 558), fill=CORAL,
              outline=NAVY, width=6)
    for k in (-24, 0, 24):
        p.path([(x0 + 565 + k, y0 + 500), (x0 + 558 + k, y0 + 468),
                (x0 + 568 + k, y0 + 438)], width=6, fill=(180, 210, 218))
    p.rr((x0 + 405, y0 + 575, x0 + 475, y0 + 625), 10, fill=NAVY,
         outline=NAVY, width=3)
    p.rr((x0 + 412, y0 + 581, x0 + 468, y0 + 595), 5, fill=MINT)
    mc.draw_arm(p, [(x0 + 335, y0 + 486), (x0 + 400, y0 + 560),
                    (x0 + 425, y0 + 600)], width=38,
                hand=(x0 + 428, y0 + 601), hand_r=22)
    p.path([(x0 + 300, y0 + 470), (x0 + 290, y0 + 440),
            (x0 + 304, y0 + 410)], width=6, fill=(180, 210, 218))
    bubble_auto(p, (x0 + 60, y0 + 158, x0 + 440, y0 + 282),
                "怎么才\n一半……", size=32, tail="bottom_right",
                tail_w=145, tail_len=90)
    for k, (lab, col) in enumerate([("走两圈", BLUE), ("泡面 ×2", CORAL),
                                     ("刷手机", NAVY_SOFT), ("盯风扇", MINT)]):
        w = p.text_w(lab, 21, "body") + 34
        cxx = x0 + 65 + k * 205
        p.rr((cxx, y0 + 705, cxx + w, y0 + 749), 22, fill=WHITE,
             outline=col, width=4)
        p.text(cxx + w / 2, y0 + 726, lab, size=21, kind="body", fill=col,
               anchor="mm")

    # panel 4
    x0, y0, x1, y1 = boxes[3]
    hx, hy, hr = x0 + 310, y0 + 400, 76
    mc.draw_trainer_body(p, hx, hy, hr)
    mc.draw_trainer_head(p, hx, hy, hr, mood="tired", messy=True, sweat=True)
    mc.draw_desk(p, x0 + 40, x1 - 40, y0 + 610, front_h=155)
    draw_monitor2(p, x0 + 610, y0 + 160, 285, 355, state="complete",
                  desk_y=y0 + 610)
    for k in range(16):
        xx = x0 + 470 + (k * 37) % 380
        yy = y0 + 185 + (k * 53) % 290
        col = (YELLOW, CORAL, MINT, BLUE)[k % 4]
        p.polygon([(xx, yy), (xx + 12, yy - 16), (xx + 24, yy + 4),
                   (xx + 10, yy + 12)], fill=col)
    mc.draw_arm(p, [(x0 + 380, y0 + 500), (x0 + 450, y0 + 590),
                    (x0 + 455, y0 + 602)], width=40,
                hand=(x0 + 455, y0 + 600), hand_r=24)
    bubble_auto(p, (x0 + 65, y0 + 155, x0 + 570, y0 + 300),
                data["p0_hook"], size=34, tail="bottom_right",
                tail_w=150, tail_len=85)
    p.rr((x0 + 55, y0 + 640, x0 + 300, y0 + 698), 26, fill=YELLOW,
         outline=NAVY, width=6)
    p.text(x0 + 177, y0 + 668, "2 小时到账", size=25, kind="body",
           fill=NAVY, anchor="mm")

    quote_strip(p, "训练前没搞清，错一个就是两小时白等。", box=(330, 2388, 1830, 2547))
    p.text(1080, 2612, "情景漫画 · 训练 2 小时为等待设定", size=23,
           kind="body_r", fill=MUTED, anchor="ma")
    draw_footer(p, ep, 0, f"下一页：{data['p1_title']}  →")
    return img


# ---------------------------------------------------------------- page 1/2/3/4 templates
def page1(ep, data, scene_fn):
    img, p = page_canvas("problem")
    draw_header(p, ep, 1, section="问题现场", section_fill=CORAL)
    title_block(p, data["p1_title"], highlight=data.get("p1_highlight"),
                 subtitle=data["p1_sub"])
    p.sparkle(1700, 610, 30, CORAL)
    p.dot(1480, 610, 8, BLUE)
    scene_fn(p, ep, data)
    draw_footer(p, ep, 1, f"翻页看答案  →")
    return img


def _fit_body(p, text, size, width, min_size=24):
    s = size
    lines = text.split("\n")
    while s > min_size and max(p.text_w(ln, s, "body") for ln in lines) > width:
        s -= 2
    return s


def draw_card(p, box, num, title, lines, accent=CORAL, fill=CREAM_LIGHT,
              fill_pill=None):
    x0, y0, x1, y1 = box
    p.rr((x0 + 8, y0 + 12, x1 + 8, y1 + 12), 34, fill=(70, 50, 25, 32))
    p.rr((x0, y0, x1, y1), 32, fill=fill, outline=NAVY, width=10)
    p.ellipse((x0 + 28, y0 + 28, x0 + 112, y0 + 112), fill=fill_pill or accent,
              outline=NAVY, width=7)
    p.text(x0 + 70, y0 + 70, str(num), size=43, kind="num", fill=NAVY,
           anchor="mm")
    p.text(x0 + 136, y0 + 38, title, size=48, kind="title", fill=NAVY)
    p.path([(x0 + 136, y0 + 106), (x1 - 60, y0 + 106)], width=5, fill=accent)
    body = "\n".join(lines)
    size = _fit_body(p, body, 35, (x1 - x0) - 110, min_size=24)
    p.text(x0 + 60, (y0 + 140 + y1 - 20) / 2, body, size=size,
           kind="body_r", fill=NAVY, spacing=16, anchor="lm")


def draw_four_demo(p, x, y, label):
    """A six-point close-up: four stones in the middle and two open ends."""
    w, h = 250, 210
    p.rr((x + 8, y + 10, x + w + 8, y + h + 10), 16, fill=(70, 50, 25, 30))
    p.rr((x, y, x + w, y + h), 16, fill=WHITE, outline=NAVY, width=6)
    p.text(x + w / 2, y + 28, label, size=25, kind="body",
           fill=CORAL, anchor="mm")
    cy = y + 95
    for i in range(6):
        cx = x + 45 + i * 33
        if i in (0, 5):
            p.ellipse((cx - 17, cy - 17, cx + 17, cy + 17), fill=WHITE,
                      outline=BLUE, width=4)
            p.path([(cx - 11, cy - 11), (cx + 11, cy + 11)], width=3,
                   fill=BLUE)
            p.path([(cx - 11, cy + 11), (cx + 11, cy - 11)], width=3,
                   fill=BLUE)
        else:
            p.dot(cx, cy, 17, (35, 48, 63))
            p.ellipse((cx - 10, cy - 12, cx + 1, cy - 3),
                      fill=(96, 116, 136, 180))
    p.text(x + w / 2, y + 158, "两端空 → 活四", size=24, kind="body",
           fill=NAVY, anchor="ma")


def page2(ep, data):
    img, p = page_canvas("answer")
    draw_header(p, ep, 2, section="答案揭晓", section_fill=CORAL)
    title_block(p, data["p2_title"], highlight=data.get("p2_highlight"),
                 subtitle=data["p2_sub"])
    p.sparkle(1740, 610, 30, CORAL)
    p.dot(1480, 610, 8, BLUE)
    cards = data["p2_cards"]
    accents = [YELLOW, MINT, CORAL]
    fills = [CREAM_LIGHT, (240, 249, 245), (255, 243, 243)]
    y = 700
    for i, c in enumerate(cards):
        draw_card(p, (130, y, 2030, y + 500), i + 1, c["title"],
                  c["lines"], accent=accents[i], fill=fills[i])
        y += 540
    if ep == 2:
        draw_four_demo(p, 1370, 820, "落 (7,4) → 四")
        draw_four_demo(p, 1660, 820, "落 (7,8) → 四")
    quote_strip(p, data.get("p2_quote", "先修题卡，再谈分数。"),
                box=(330, 2368, 1830, 2527))
    p.text(1080, 2588, data.get("p2_note", "错误方案示意 · 技术解释见第 4 页"),
           size=23, kind="body_r", fill=MUTED, anchor="ma")
    draw_footer(p, ep, 2, "翻页看后果  →")
    return img


def page3(ep, data):
    img, p = page_canvas("pain")
    draw_header(p, ep, 3, section="痛苦画面", section_fill=CORAL)
    title_block(p, data["p3_title"], highlight=data.get("p3_highlight"),
                 subtitle=data["p3_sub"], size=180)
    p.sparkle(1120, 1580, 32, CORAL)
    p.sparkle(1010, 1160, 24, MINT)
    p.dot(1270, 1030, 10, CORAL)
    p.dot(2050, 930, 9, BLUE)

    draw_check_card(p, 1240, 690, 760, 150, data["p3_check"])
    mc.draw_wall_clock(p, 1680, 1085, 150, label="2:00:00")
    bubble_auto(p, (100, 845, 680, 1015), data.get("p3_ghost", "两小时……\n就这？"),
                size=42, tail="bottom_right", tail_w=160, tail_len=130)
    mc.draw_ghost(p, cx=305, cy=1265, r=125)
    for k in range(7):
        xx = 470 + k * 80
        p.path([(xx, 1530 - (k % 3) * 20), (xx - 12, 1600),
                (xx + 4, 1660 + (k % 2) * 18)], width=8,
               fill=(79, 125, 158, 110))
    hx, hy, hr = 720, 1845, 160
    mc.draw_trainer_body(p, hx, hy, hr)
    mc.draw_desk(p, 120, 2040, 2070, front_h=270)
    draw_monitor2(p, 1445, 1320, 505, 610, state="result",
                  window=data.get("p3_window", "result.json"),
                  title=data.get("p3_screen_title"),
                  big=data.get("p3_screen_big", "0.5"),
                  sub=data.get("p3_screen_sub", ""), bad=True,
                  desk_y=2070, big_kind=data.get("p3_screen_big_kind", "num"))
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
    p.outlined_path([(545, 2005), (905, 2030)], width=70, fill=CORAL,
                    outline=NAVY, ow=10)
    p.ellipse((880, 1998, 952, 2066), fill=SKIN, outline=NAVY, width=8)
    p.outlined_path([(895, 2018), (535, 2048)], width=70, fill=CORAL,
                    outline=NAVY, ow=10)
    p.ellipse((475, 2018, 547, 2086), fill=SKIN, outline=NAVY, width=8)
    p.ellipse((570, 2040, 930, 2083), fill=(166, 219, 238, 150))
    mc.draw_trainer_head(p, hx, hy, hr, mood="cry", messy=True, tears=True,
                         sweat=True)
    for xx, yy in [(870, 1960), (925, 1995), (530, 1962), (475, 1980)]:
        p.ellipse((xx - 12, yy - 20, xx + 12, yy + 18), fill=TEAR,
                  outline=NAVY, width=4)
    draw_stone_sign(p, 1150, 1990, 75, top=data.get("p3_sign_top", "我……"),
                    big=data.get("p3_sign", "0.5"), color=CORAL)
    stamp = mc.make_stamp("白等", CORAL, size=78, width=300, height=132)
    mc.paste_rgba(img, stamp, (int(945 * S), int(2095 * S)), 0.92)
    p.rr((-40, 2340, W + 40, 2470), 48, fill=(250, 227, 216))
    p.path([(120, 2340), (2040, 2340)], width=11, fill=NAVY,
           round_caps=False)
    for k in range(12):
        xx = 220 + k * 155
        p.path([(xx, 2378), (xx - 30, 2414)], width=4,
               fill=(224, 192, 172), round_caps=True)
    quote_strip(p, data["p3_quote"], box=(280, 2450, 1880, 2620), size=42)
    p.text(1080, 2665, data.get("p3_note", "2 小时白等 · 技术解释见第 4 页"),
           size=22, kind="body_r", fill=MUTED, anchor="ma")
    draw_footer(p, ep, 3, data.get("p3_next", "技术页  →"))
    return img


def page4(ep, data):
    img, p = page_canvas("tech")
    draw_header(p, ep, 4, section="技术解释", section_fill=BLUE_DARK)
    title_block(p, data["p4_title"], highlight=data.get("p4_highlight"),
                 subtitle=data["p4_sub"], size=160)
    p.sparkle(1710, 610, 30, CORAL)
    p.dot(1480, 610, 8, BLUE)
    cards = data["p4_cards"]
    coords = [(130, 660, 1030, 1460), (1130, 660, 2030, 1460),
              (130, 1510, 1030, 2310), (1130, 1510, 2030, 2310)]
    accents = [YELLOW, MINT, CORAL, BLUE]
    fills = [CREAM_LIGHT, (238, 249, 244), (255, 243, 239), (239, 246, 250)]
    for i, (c, box) in enumerate(zip(cards, coords)):
        x0, y0, x1, y1 = box
        p.rr((x0 + 8, y0 + 12, x1 + 8, y1 + 12), 28, fill=(70, 50, 25, 32))
        p.rr(box, 26, fill=fills[i], outline=NAVY, width=9)
        p.dot(x0 + 60, y0 + 55, 31, accents[i])
        p.text(x0 + 60, y0 + 56, str(i + 1), size=34, kind="num", fill=NAVY,
               anchor="mm")
        p.text(x0 + 108, y0 + 28, c["title"], size=40, kind="body", fill=NAVY)
        p.path([(x0 + 108, y0 + 88), (x1 - 38, y0 + 88)], width=4,
               fill=accents[i])
        body = c["body"]
        size = 32
        lines = body.split("\n")
        while size > 21 and (max(p.text_w(ln, size, "body") for ln in lines)
                             > (x1 - x0) - 76 or
                             p.text_h(body, size, "body") > (y1 - y0) - 150):
            size -= 1
        p.text(x0 + 38, (y0 + 118 + y1 - 24) / 2, body, size=size,
               kind="body_r", fill=NAVY, spacing=10, anchor="lm")
    quote_strip(p, data.get("p4_takeaway", "先修标签，再看分数。"),
                box=(360, 2350, 1800, 2490), size=36)
    p.text(1080, 2555, data.get("p4_note", "按课程第 12 / 23 / 24 课口径整理；代码细节以当前仓库为准。"),
           size=23, kind="body_r", fill=MUTED, anchor="ma")
    draw_footer(p, ep, 4, "本集完 · 可截图存查")
    return img


# ---------------------------------------------------------------- episode data
EPISODES = {
    1: {
        "title": "照片飞了，答案还在原地",
        "p0_title": "整张卡一起洗",
        "p0_highlight": "一起",
        "p0_sub": "训练前漏查：洗牌时只交换 x[16]，标签没动。",
        "p0_speech": "洗牌嘛，\n洗 x[16] 就行！",
        "p0_hook": "图和答案对不上，\n这题怎么练？",
        "p1_title": "照片飞了",
        "p1_highlight": "飞了",
        "p1_sub": "只洗 x[16]，标签留在原地；特征和答案的配对被打乱。",
        "p2_title": "整张卡一起洗",
        "p2_highlight": "整张卡",
        "p2_sub": "一条样本是一个整体：16 个特征和 label 不能分家。",
        "p2_cards": [
            {"title": "题卡是一个整体", "lines": [
                "Sample = x[16] + label",
                "1254 条样本，一条就是一张题卡",
                "特征和标签是一对一的关系",
                "训练时按整条记录读入",
            ]},
            {"title": "只洗 x 会怎样", "lines": [
                "照片在飞，标签留在原位",
                "第 i 行变成：甲的 x + 乙的 label",
                "配对被打乱，模型学到的是噪声",
                "训练 loss 抖，测试准确率上不去",
            ]},
            {"title": "正确洗法", "lines": [
                "Sample t = train_set[i];",
                "train_set[i] = train_set[j];",
                "train_set[j] = t;",
                "整条记录一起交换；测试集不要跟着乱",
            ]},
        ],
        "p2_quote": "洗牌，洗的是整张卡，不是半张卡。",
        "p3_title": "两小时，洗了个寂寞",
        "p3_highlight": "寂寞",
        "p3_sub": "图和答案错位，模型学的是乱配题。",
        "p3_check": "洗牌必须交换整个 Sample，特征和标签一起走。",
        "p3_screen_title": "训练结果",
        "p3_screen_big": "?",
        "p3_screen_sub": "图和答案对不上",
        "p3_sign": "?",
        "p3_quote": "两小时，洗了个寂寞：图和答案没配成对。",
        "p3_next": "下次，先洗整张卡  →",
        "p4_title": "洗牌为什么要洗全部",
        "p4_highlight": "全部",
        "p4_sub": "特征和标签是一个整体；只换一半，等于制造错题。",
        "p4_cards": [
            {"title": "数据结构", "body": "struct Sample {\ndouble x[16];\nint label;\n};\n\n一条样本 = 一张题卡。\n1254 条就是 1254 张。"},
            {"title": "错误洗法", "body": "只交换 x[16]，label 留在原处。\n(照片换了，答案没换。)\n标签的数量仍可能是 628/626，\n但它们和特征已经配错。\n这时的训练数据是“错题集”。"},
            {"title": "正确代码", "body": "Sample t = train_set[i];\ntrain_set[i] = train_set[j];\ntrain_set[j] = t;\n\n交换整个结构体，\n不要只写 for(k) swap(x[k])。"},
            {"title": "怎么检查", "body": "洗牌后抽 5 条，人工核对 x 与 label。\n洗牌应该保持配对，只改变顺序。\n测试集固定不洗；\n训练集每轮洗时同样整条交换。"},
        ],
        "p4_takeaway": "洗牌 = 整条记录一起挪；不是把照片单独洗一遍。",
        "p4_note": "课程第 12 课：照片和答案要一起洗。",
    },
    3: {
        "title": "负样本只挑臭棋",
        "p0_title": "只挑臭棋",
        "p0_highlight": "臭棋",
        "p0_sub": "训练前漏查：负样本只从最差的那一端取。",
        "p0_speech": "负样本？\n挑最臭的就行！",
        "p0_hook": "遇到不臭的棋，\n它就不会了？",
        "p1_title": "只会打软柿子",
        "p1_highlight": "软柿子",
        "p1_sub": "负样本全是臭棋；规则老师每一步都不臭，小棋 0:20。",
        "p2_title": "负样本不能全是软柿子",
        "p2_highlight": "软柿子",
        "p2_sub": "只挑最臭的棋，模型只学会区分“天才和傻瓜”。",
        "p2_cards": [
            {"title": "训练里只有两种棋", "lines": [
                "正样本：老师选的最佳点",
                "负样本：只挑最差的单子、送子",
                "中间那些“还不错的棋”没上过课",
                "模型只学了一个很粗的边界",
            ]},
            {"title": "为什么到实战就坏", "lines": [
                "真实对手每一步都不臭",
                "模型分不清“不错”和“稍差”",
                "训练分可能不低；对规则老师 0:20",
                "这不是网络笨，是训练分布太窄",
            ]},
            {"title": "怎么修", "lines": [
                "负样本要覆盖难、中、易",
                "从老师分数下一层取“难负样本”",
                "不要随机抽到好棋当 0，也不要只挑臭棋",
                "检查卡：看正负样本的老师分数分布",
            ]},
        ],
        "p2_quote": "负样本不能全是软柿子。",
        "p3_title": "两小时，只会打孩子",
        "p3_highlight": "打孩子",
        "p3_sub": "练的全是送死棋，遇到强手 0:20。",
        "p3_check": "负样本要有难有易，不能只挑最臭的。",
        "p3_screen_title": "对局结果",
        "p3_screen_big": "0:20",
        "p3_screen_sub": "对规则老师",
        "p3_sign": "0:20",
        "p3_quote": "两小时，练成了一把只会挥空拳的剑。",
        "p3_next": "下次，负样本加点难的  →",
        "p4_title": "负样本分布为什么会骗人",
        "p4_highlight": "负样本",
        "p4_sub": "只挑臭棋，模型只需要一个很粗的边界。",
        "p4_cards": [
            {"title": "数据里的正负", "body": "正样本：老师最佳点。\n负样本：只有单子、送子、漏防。\n两类差别很大，\n模型用简单规则就能分开。"},
            {"title": "真实局面", "body": "强手每步都不臭。\n模型没见过“还不错的棋”。\n它可能把“不是臭棋”都当好棋，\n或者全部给一个模糊分数。"},
            {"title": "课程里的风险", "body": "当前代码：随机抽另一个候选当 0。\n抽到好棋 → 标签噪声。\n只挑臭棋 → 训练分布太窄。\n两种极端都不好。"},
            {"title": "修法", "body": "按老师分数分层取负样本。\n正样本可含同层好点；\n负样本要有明显的，也要有接近边界的。\n检查正负样本的分数分布。"},
        ],
        "p4_takeaway": "负样本不是越臭越好；要覆盖难和易。",
        "p4_note": "课程原始生成：一正一随机负；新版按层取点。",
    },
    9: {
        "title": "12 个小评委一模一样",
        "p0_title": "从零开始？",
        "p0_highlight": "零",
        "p0_sub": "训练前漏查：217 个权重全部初始化成 0。",
        "p0_speech": "从零开始，\n最公平！",
        "p0_hook": "12 个小评委，\n怎么全一样？",
        "p1_title": "12 个评委，1 个脑袋",
        "p1_highlight": "1 个脑袋",
        "p1_sub": "全 0 初始化：12 个隐藏神经元永远同步，12 票等于 1 票。",
        "p2_title": "要让 12 个评委投票",
        "p2_highlight": "投票",
        "p2_sub": "随机初始化才能打破对称；net_init 给每个评委不同起点。",
        "p2_cards": [
            {"title": "全 0 初始化", "lines": [
                "217 个权重全是 0：w1、b1、w2、b2",
                "12 个隐藏神经元初始输出全是 0.5",
                "初始输出也是 0.5",
                "12 个评委从一个模子刻出来",
            ]},
            {"title": "为什么永远一样", "lines": [
                "所有隐藏神经元收到相同梯度",
                "w1 的 12 行、w2 的 12 个数始终同步",
                "对称性打不破，12 个等于 1 个",
                "不是“完全学不动”，是容量塌缩",
            ]},
            {"title": "怎么修", "lines": [
                "用 net_init 随机初始化",
                "每个权重取 -0.5～0.5，种子 12345",
                "12 个小评委从不同起点出发",
                "检查卡：随机初始化，不要全 0",
            ]},
        ],
        "p2_quote": "12 个小评委从同一个起点出发，投的也是同一票。",
        "p3_title": "两小时，养出 12 个复读机",
        "p3_highlight": "复读机",
        "p3_sub": "从零开始，12 个隐藏神经元从头到尾同步。",
        "p3_check": "用随机权重初始化：12 个评委要从不同起点出发。",
        "p3_screen_title": "隐藏层",
        "p3_screen_big": "×12",
        "p3_screen_big_kind": "title",
        "p3_screen_sub": "12 个一样的评委",
        "p3_sign_top": "×",
        "p3_sign": "12",
        "p3_quote": "两小时，买了 12 份一样的意见。",
        "p3_next": "下次，先 rand 再开训  →",
        "p4_title": "零初始化为什么是坑",
        "p4_highlight": "零初始化",
        "p4_sub": "对称性；初始输出 0.5；有效容量从 12 降到 1。",
        "p4_cards": [
            {"title": "初始状态", "body": "16 → 12 → 1，共 217 个参数。\n全 0 时隐藏输入 z=0，\nsigmoid(0)=0.5；\n输出也是 0.5。"},
            {"title": "为什么一样", "body": "每个隐藏神经元收到相同梯度，\n更新后的 w1、b1、w2 仍然相同。\n12 个隐藏神经元是彼此的复制。\n对称性从未被打破。"},
            {"title": "后果", "body": "网络仍能训练，但等效于\n只有一组隐藏特征。\n初始输出 0.5；\n容量从 12 个小评委降到 1 个。"},
            {"title": "正确做法", "body": "net_init 随机初始化：\n权重取 -0.5～0.5，种子 12345。\n12 个隐藏神经元从不同起点出发。\n检查每个 w1 行是否不同。"},
        ],
        "p4_takeaway": "零初始化不是从零学习，是把 12 个评委锁成一个人。",
        "p4_note": "课程网络：16→12→1，217 个参数；net_init 已随机初始化。",
    },
    17: {
        "title": "251 张考卷太少，分数在跳舞",
        "p0_title": "251 张考卷",
        "p0_highlight": "251",
        "p0_sub": "训练前漏查：测试集只有 251 张，却拿最高分当真实力。",
        "p0_speech": "251 张考卷，\n够了！",
        "p0_hook": "84.86% 和 82.07%，\n到底差几道题？",
        "p1_title": "只打一个球",
        "p1_highlight": "一个球",
        "p1_sub": "251 张考卷，84.86 和 82.07 只差 7 张卡；只打一个球，谁都是世界冠军。",
        "p2_title": "一套小考卷，量不出 2%",
        "p2_highlight": "2%",
        "p2_sub": "测试集越小，采样误差越大；挑最高分等于挑运气。",
        "p2_cards": [
            {"title": "251 张的分辨率", "lines": [
                "1 张卡 = 1/251 ≈ 0.4 个百分点",
                "84.86% = 213 / 251",
                "82.07% = 206 / 251",
                "两者只差 7 张卡",
            ]},
            {"title": "只打一个球", "lines": [
                "只打一个球，赢的人就是世界冠军？",
                "同一套模型，分数会上下跳",
                "81.27 → 84.86 → 82.07",
                "挑最高分，就是挑运气",
            ]},
            {"title": "怎么修", "lines": [
                "用更大的测试集",
                "固定测试集，多次评估，报告波动",
                "不要用测试集反复挑模型",
                "最终模型只考一次；选模用验证集",
            ]},
        ],
        "p2_quote": "只打一个球，谁都是世界冠军。",
        "p3_title": "两小时，挑了个最高分",
        "p3_highlight": "最高分",
        "p3_sub": "251 张考卷，差 7 张卡就能让分数跳；84.86% 只是本轮最高。",
        "p3_check": "不要挑一次最高分；测试集要够大，最终只考一次。",
        "p3_screen_title": "考卷",
        "p3_screen_big": "84.86%",
        "p3_screen_sub": "比 82.07% 只多 7 张",
        "p3_sign_top": "只差",
        "p3_sign": "7",
        "p3_quote": "两小时，挑了个最高分当冠军。",
        "p3_next": "下次，别只看一个球  →",
        "p4_title": "251 张考卷的采样误差",
        "p4_highlight": "采样误差",
        "p4_sub": "1 张卡 = 0.4 个百分点；±5 个百分点的波动可能只是运气。",
        "p4_cards": [
            {"title": "分辨率", "body": "251 张考卷：\n1 张 = 1/251 ≈ 0.4 个百分点。\n84.86% = 213 张；\n82.07% = 206 张；\n差 7 张卡。"},
            {"title": "采样误差", "body": "p≈0.82，n=251：\n标准误 ≈ 2.4 个百分点。\n95% 区间大约 ±5 个百分点。\n84.86 与 82.07 差 2.8 点，\n不足以证明谁更稳。"},
            {"title": "最高分陷阱", "body": "同一套测试集反复挑最高；\n最高分可能是抽题运气。\n用测试集选模型，测试分失真。\n选择要用验证集；\n测试集只评一次。"},
            {"title": "修法", "body": "测试集更大：\n能分出 2～3 点差别需要更多题。\n或多次独立评估、报告置信区间。\n最终模型只考一次。\n乒乓球：一个球不够。"},
        ],
        "p4_takeaway": "一个球不够，一场比赛也不够；测试集要够大。",
        "p4_note": "课程第 23 课：251 张考卷，几张卡一变百分比就跳。",
    },
    14: {
        "title": "最高分在第 60 轮，你只留了第 80 轮",
        "p0_title": "只留最后一轮",
        "p0_highlight": "最后",
        "p0_sub": "训练前漏查：只保存最后一份权重，没有 checkpoint。",
        "p0_speech": "跑完 80 轮再存，\n省事！",
        "p0_hook": "第 60 轮 84.86%，\n怎么没留下？",
        "p1_title": "最高分在第 60 轮",
        "p1_highlight": "60 轮",
        "p1_sub": "第 60 轮 84.86%，第 80 轮 82.07%；但只保存了第 80 轮。",
        "p2_title": "保存历史，不只留最后",
        "p2_highlight": "历史",
        "p2_sub": "每 10 轮存一个 checkpoint；中断能续，别把最好的轮次扔掉。",
        "p2_cards": [
            {"title": "日志里有，磁盘里没有", "lines": [
                "每 10 轮打印测试准确率",
                "第 60 轮约 84.86%，第 80 轮约 82.07%",
                "程序只在最后保存一份权重",
                "打印出来的成绩不等于存下来的模型",
            ]},
            {"title": "两个坑", "lines": [
                "坑 1：最好的轮次没有保存",
                "坑 2：拿测试集挑 best 会泄漏",
                "如果要用 84.86% 选模型，需要验证集",
                "课程目前只有训练/测试，没有验证集",
            ]},
            {"title": "修法", "lines": [
                "每 10 轮保存 checkpoint",
                "保存时带上 epoch、数据切分、随机种子",
                "用验证集选模型；测试集最后只评一次",
                "中断后能够续跑，不从头再来",
            ]},
        ],
        "p2_quote": "只保存最后一轮，等于把第 60 轮扔了。",
        "p3_title": "两小时，只留下第 80 轮",
        "p3_highlight": "第 80 轮",
        "p3_sub": "第 60 轮 84.86% 没存；磁盘里只有 final。",
        "p3_check": "每 10 轮存 checkpoint；选 best 用验证集，不用测试集。",
        "p3_screen_title": "日志",
        "p3_screen_big": "84.86%",
        "p3_screen_sub": "第 60 轮 · 未保存",
        "p3_sign_top": "第60轮",
        "p3_sign": "404",
        "p3_quote": "两小时，只留下第 80 轮。",
        "p3_next": "下次，每 10 轮存一次  →",
        "p4_title": "存盘、选模与考卷",
        "p4_highlight": "存盘",
        "p4_sub": "先保存历史；再想清楚用谁选模型。",
        "p4_cards": [
            {"title": "现象", "body": "训练每 10 轮打印测试分，\n最后只 net_save 一份 weights.txt。\n84.86% = 213/251，\n82.07% = 206/251，\n第 60 轮和第 80 轮只差 7 张卡。"},
            {"title": "保存 checkpoint", "body": "每 10 轮：保存 weights_epochXX.txt。\n同时保存数据切分、随机种子、超参数。\n这样第 60 轮模型才能重现。\n最好和不稳定都要有记录。"},
            {"title": "测试集不能选模型", "body": "如果拿测试集挑选 best，\n测试集就变成了验证集。\n应该另设验证集，\n从训练数据里分出一部分。\n测试只评最终一次。"},
            {"title": "还要注意", "body": "84.86 vs 82.07 只差 7 张卡，\n也可能是测试集噪声。\n保存所有轮次 ≠ 选最高分；\n先存历史，再用验证集选。"},
        ],
        "p4_takeaway": "先存每一轮，再用验证集选；测试集只考一次。",
        "p4_note": "课程第 23 课测试分：81.27 / 84.86 / 82.07；测试集 251 张。",
    },
    13: {
        "title": "不洗牌，它记住了题卡顺序",
        "p0_title": "不洗牌",
        "p0_highlight": "洗牌",
        "p0_sub": "训练前漏查：删掉了每轮训练集的 shuffle。",
        "p0_speech": "顺序固定，\n省一次随机！",
        "p0_hook": "怎么总在\n同一条路上打转？",
        "p1_title": "不洗牌，同一条路",
        "p1_highlight": "同一条路",
        "p1_sub": "每轮题卡顺序固定，梯度顺序也固定；优化容易被带偏。",
        "p2_title": "每轮重新打乱",
        "p2_highlight": "打乱",
        "p2_sub": "训练集每轮 shuffle，测试集固定；交换整个 Sample。",
        "p2_cards": [
            {"title": "固定顺序", "lines": [
                "每轮不洗：题卡始终同一顺序",
                "数据按棋局生成，相邻样本相关",
                "每轮的梯度序列一模一样",
                "优化容易锁在同一节奏里",
            ]},
            {"title": "严格说不是背卡号", "lines": [
                "小棋没有“第几张卡”这个输入",
                "不会真的记住卡号",
                "batch=1 时，顺序影响更新路径",
                "漫画里的“记住顺序”是拟人化",
            ]},
            {"title": "正确写法", "lines": [
                "初始切分前打乱全部样本",
                "每个 epoch 前再打乱训练集",
                "交换整个 Sample，不是只换 x",
                "测试集固定，不要跟着洗",
            ]},
        ],
        "p2_quote": "不洗牌，每轮都在同一条梯度路上走。",
        "p3_title": "两小时，总在同一条路",
        "p3_highlight": "同一条路",
        "p3_sub": "每轮固定顺序，梯度在循环；测试不稳。",
        "p3_check": "每轮训练前打乱训练集；测试集不洗。",
        "p3_screen_title": "训练日志",
        "p3_screen_big": "循环",
        "p3_screen_big_kind": "title",
        "p3_screen_sub": "每轮同一个顺序",
        "p3_sign": "1003",
        "p3_sign_top": "每轮",
        "p3_quote": "两小时，总在同一条路上来回跑。",
        "p3_next": "下次，每轮都洗一遍  →",
        "p4_title": "不洗牌到底影响什么",
        "p4_highlight": "影响",
        "p4_sub": "严格说不是背卡号；是固定顺序让梯度高度相关。",
        "p4_cards": [
            {"title": "严格事实", "body": "这个 MLP 没有“第几张卡”输入。\n它不会真的把卡号背下来。\n顺序只通过梯度更新影响优化。\n“记住题卡顺序”是拟人化。"},
            {"title": "真正影响", "body": "数据按棋局生成，相邻样本相关。\n每轮顺序不变 → 梯度序列相同。\nbatch=1 时更容易被某串样本带偏。\n收敛慢，测试波动。"},
            {"title": "正确写法", "body": "初始切分前洗全部样本。\n每个 epoch 前洗训练集。\n交换整个 Sample；标签跟着走。\n测试集固定，不参与训练。"},
            {"title": "检查", "body": "每轮打印第一张题卡编号，确认已变。\n当前 train.cpp 每轮 shuffle，\n初始 seed 777，可复现。\n不要为了省一次随机删掉。"},
        ],
        "p4_takeaway": "不洗牌不是记住卡号，是每轮走同一条梯度路。",
        "p4_note": "严格表述以课程第 22 课为准；漫画里的“记住顺序”是拟人化说法。",
    },
    11: {
        "title": "学习率 100 的巨人",
        "p0_title": "步子太大",
        "p0_highlight": "太大",
        "p0_sub": "训练前漏查：学习率设成了 100。",
        "p0_speech": "学习率 100，\n大步跑得快！",
        "p0_hook": "怎么每步都\n跨过谷底？",
        "p1_title": "一步跨过山谷",
        "p1_highlight": "跨过",
        "p1_sub": "学习率 100：本来该往谷底走，却一步跨到对面山坡。",
        "p2_title": "把步子收回来",
        "p2_highlight": "收回来",
        "p2_sub": "更新量 = 学习率 × 梯度；学习率太大，方向对也会走过头。",
        "p2_cards": [
            {"title": "更新公式", "lines": [
                "w = w - lr * d * x",
                "梯度 d 只负责方向",
                "学习率 lr 决定每一步走多远",
                "lr 太大 = 步子跨过头",
            ]},
            {"title": "LR=100 的后果", "lines": [
                "权重更新量放大几十到上百倍",
                "loss 上下震荡，甚至发散",
                "sigmoid 饱和，12 个隐藏输出乱跳",
                "不一定 NaN，但会非常不稳定",
            ]},
            {"title": "正常怎么试", "lines": [
                "第 16 课的正常值是 0.5",
                "当前训练程序用 0.3",
                "先确保 loss 稳定向下，再谈加快",
                "检查卡：学习率不是越大越好",
            ]},
        ],
        "p2_quote": "步子大不等于学得快；跨过谷底就是摔。",
        "p3_title": "两小时，学了个地震",
        "p3_highlight": "地震",
        "p3_sub": "学习率 100，loss 在屏幕上坐过山车。",
        "p3_check": "学习率不是越大越好；本课正常 0.5 / 当前 0.3。",
        "p3_screen_title": "训练日志",
        "p3_screen_big": "震荡",
        "p3_screen_big_kind": "title",
        "p3_screen_sub": "LR=100",
        "p3_sign_top": "LR=",
        "p3_sign": "100",
        "p3_quote": "两小时，权重没学会，先学会了地震。",
        "p3_next": "下次，先把步子调回来  →",
        "p4_title": "学习率多大算大",
        "p4_highlight": "多大",
        "p4_sub": "梯度只给方向；学习率控制一步走多远。",
        "p4_cards": [
            {"title": "更新公式", "body": "w = w - lr * d * x\nd = out - label (本轮课程)\n\nlr 越大，一步越远；\n但方向对不代表不会跨过头。"},
            {"title": "LR=100 的后果", "body": "每步更新量放大几十到上百倍。\nloss 可能上下震荡、发散。\n权重变大，sigmoid 饱和。\n不一定 NaN；不稳定的表现更常见。"},
            {"title": "正常范围", "body": "课程第 16 课：0.5 是正常值。\n当前 train.cpp：0.3。\n两者都远小于 100。\n先用正常值，确认稳定再调。"},
            {"title": "怎么排查", "body": "每 10 轮打印 loss 与准确率。\nloss 乱跳/增大 → 先降学习率。\n观察权重是否越来越大。\n保存随机种子，方便复现。"},
        ],
        "p4_takeaway": "先要稳定下降，再谈快；学习率 100 不是勇敢，是越界。",
        "p4_note": "课程第 16 课：学习率太大 → 震荡或发散。",
    },
    10: {
        "title": "平方差老师",
        "p0_title": "平方差老师",
        "p0_highlight": "平方差",
        "p0_sub": "训练前漏查：用 MSE 却只盯 loss，不看准确率。",
        "p0_speech": "交叉熵太难，\n换平方差！",
        "p0_hook": "loss 一路降，\n怎么还答 0.5？",
        "p1_title": "平方差，和稀泥",
        "p1_highlight": "和稀泥",
        "p1_sub": "MSE 遇到同一输入两个答案，最优点落在 0.5；loss 低了，分类没上去。",
        "p2_title": "loss 低，不等于答对",
        "p2_highlight": "答对",
        "p2_sub": "MSE 量的是差多少；标签打架时，它会选中间。",
        "p2_cards": [
            {"title": "本集的 MSE", "lines": [
                "loss = (out - label)^2",
                "平方差量的是“差多少”",
                "它不直接量“答没答对”",
                "loss 可以很低，题却还是错",
            ]},
            {"title": "标签打架时", "lines": [
                "同一个 x，一条 label=1，一条 label=0",
                "预测 0.5，两个平方误差各 0.25",
                "预测 1 就错一条，预测 0 也错一条",
                "MSE 的最小点就在 0.5",
            ]},
            {"title": "修法 / 代码警告", "lines": [
                "先修标签冲突：同层好点都标 1",
                "训练时同时看准确率",
                "用 MSE 就要用 MSE 的梯度",
                "当前 d2=out-label 不能直接配 MSE",
            ]},
        ],
        "p2_quote": "loss 下降，不等于分类正确。",
        "p3_title": "两小时，练成 0.5 复读机",
        "p3_highlight": "0.5",
        "p3_sub": "平方差把两个答案平均成 0.5；loss 漂亮，准确率卡住。",
        "p3_check": "MSE 可以用，但要和准确率一起看；换损失必须换梯度。",
        "p3_screen_title": "训练日志",
        "p3_screen_big": "0.5",
        "p3_screen_sub": "loss 降了，准确率不动",
        "p3_sign": "0.5",
        "p3_quote": "两小时，loss 很低，答案很“佛”。",
        "p3_next": "下次，先修标签再看 acc  →",
        "p4_title": "均方误差的正确梯度",
        "p4_highlight": "梯度",
        "p4_sub": "本集按你的要求用 MSE；先看清公式，再谈修复。",
        "p4_cards": [
            {"title": "MSE 公式", "body": "L = (out - y)^2\n(或乘 1/2；不影响位置)\nout = sigmoid(z)\ny ∈ {0,1}\n\n量的是“差多少”，不是分类概率。"},
            {"title": "MSE 的梯度", "body": "dL/dz = (out - y) * out * (1 - out)\n(带 1/2 时再乘 1/2)\n\n当前代码 d2 = out - label，\n是 sigmoid + 交叉熵的梯度。\n只改 loss 不改 d2：报告与更新不一致。"},
            {"title": "标签冲突时", "body": "同一 x：y=1 和 y=0 各一条。\nMSE 最优点是 out=0.5。\n每条误差 0.25。\n用 0.5 阈值分类，至少错一条。\nloss 低，准确率不动。"},
            {"title": "另一个坑 / 用法", "body": "sigmoid 饱和时 out(1-out) 很小：\n自信答错反而难改。\n若坚持 MSE：修标签、控初始化、\n监控准确率和饱和；\n本集不要求改用交叉熵。"},
        ],
        "p4_takeaway": "MSE 能用；换损失必须换梯度，而且不能只看 loss。",
        "p4_note": "按你的要求用均方误差讲解；当前 nn.cpp 仍是交叉熵实现，切换时需同时改 loss 与 d2。",
    },
    4: {
        "title": "1254 张题卡没有棋局号",
        "p0_title": "没有棋局号",
        "p0_highlight": "棋局号",
        "p0_sub": "训练前漏查：题卡只有 x[16] + label，没有 G。",
        "p0_speech": "1254 张卡，\n按行切，开始！",
        "p0_hook": "82.07% 的考卷，\n怎么一换棋就不行？",
        "p1_title": "一换棋就不行",
        "p1_highlight": "不行",
        "p1_sub": "测试 82.07%，对规则老师 0:20；考卷里可能混着练过的同盘题。",
        "p2_title": "题卡缺一列 G",
        "p2_highlight": "G",
        "p2_sub": "1254 张卡只有 16 特征 + label；程序按行洗，同盘棋可能进两边。",
        "p2_cards": [
            {"title": "当前数据格式", "lines": [
                "每条样本：16 个特征 + 1 个 label",
                "1254 条，按行 80/20：1003 / 251",
                "没有 game_id，也没有“第几盘棋”",
                "训练程序不知道哪些卡是同一盘",
            ]},
            {"title": "泄漏怎么发生", "lines": [
                "按行洗牌，同一盘棋的多个轮次被拆开",
                "练习册和考卷都有同一盘棋的题",
                "考卷像“开卷”；82.07% 可能偏高",
                "注意：0:20 还有“只会一步、不会搜索”的原因",
            ]},
            {"title": "修法", "lines": [
                "数据生成时记录 int game_id",
                "把同一个 game_id 的所有题卡当成一组",
                "按组 80/20：整盘进练习册，或整盘进考卷",
                "测试集锁定：不训练，不调参",
            ]},
        ],
        "p2_quote": "同一盘棋，不能一边练习、一边考试。",
        "p3_title": "两小时，买了张开卷考",
        "p3_highlight": "开卷考",
        "p3_sub": "测试分可能有同盘题陪练；0:20 也因它只会一步棋感。",
        "p3_check": "先给每张卡写 game_id，再按棋局整盘 80/20。",
        "p3_screen_title": "测试",
        "p3_screen_big": "82.07%",
        "p3_screen_sub": "可能掺了同盘题",
        "p3_sign": "82.07%",
        "p3_quote": "两小时，买了个不能全信的 82.07%。",
        "p3_next": "下次，先按 G 切分  →",
        "p4_title": "为什么按行切会泄漏",
        "p4_highlight": "泄漏",
        "p4_sub": "同一盘棋的多个轮次，不能一半进练习册、一半进考卷。",
        "p4_cards": [
            {"title": "当前数据结构", "body": "struct Sample { double x[16]; int label; };\n\n没有 game_id。\n1254 行，1003 训练 / 251 测试。\n切分按“行”，不是按“棋局”。"},
            {"title": "泄漏路径", "body": "同一盘棋会产生很多样本：\n有的行进了训练集，有的行进测试集。\n测试集里出现“同盘邻居”。\n模型可能记住这盘棋，而不是棋理。\n81～84% 的测试分可能虚高。"},
            {"title": "按棋局切", "body": "给每个样本加 int game_id。\n按 game_id 分组，整组进训练或测试。\n例如 100 盘：80 盘练习，20 盘考卷；\n那 20 盘里的任何一步都不能训练。\n测试集锁定，不碰。"},
            {"title": "改后要注意", "body": "1003 / 251 会变，这是正常的。\n按行切的旧分数不能直接比较。\n另外，0:20 不全是泄漏：\n网络只给单步打分，不会搜索整盘。"},
        ],
        "p4_takeaway": "切分单位是棋局，不是样本行。",
        "p4_note": "按课程第 12 / 23 / 24 课口径整理；若继续用当前 6197 行数据，数量需重算。",
    },
    2: {
        "title": "两个一样好的点，一个 1 一个 0",
        "p0_title": "两边都能成四",
        "p0_highlight": "四",
        "p0_sub": "训练前漏查：两个同样好的点怎么标？",
        "p0_speech": "老师选 (7,8)，\n另一个随机标 0，开始！",
        "p0_hook": "两个都成四，\n怎么一个 1 一个 0？",
        "p1_title": "两个都成四",
        "p1_highlight": "两个",
        "p1_sub": "两个点都能连成四；一个被肯定，一个被随机否定。",
        "p2_title": "同一个输入，两个答案",
        "p2_highlight": "同一",
        "p2_sub": "两个点的 16 个特征相同，标签却是 1 和 0。",
        "p2_seal_top": "12 位",
        "p2_seal_bottom": "评委分裂",
        "p2_cards": [
            {"title": "两个点都能成四", "lines": [
                "X：第 7 行 (7,5)(7,6)(7,7)",
                "第 7 行两端： (7,4) 和 (7,8)",
                "落 (7,4)：形成活四",
                "落 (7,8)：也形成活四",
            ]},
            {"title": "为什么出现 1 和 0", "lines": [
                "规则老师只选 (7,8)，标 1",
                "随机负样本可能抽到 (7,4)，标 0",
                "两个点的 16 特征完全相同",
                "老师打分只差 2 分，差在中心奖励",
            ]},
            {"title": "怎么修", "lines": [
                "同一层的好点都标 1",
                "不要把“老师没选”自动当成 0",
                "当前第 1~4 层已这样改；第 5 层仍是老办法",
                "检查卡：同一输入出现 1 和 0，先查标签",
            ]},
        ],
        "p2_quote": "两个都成四，不能一个 1 一个 0。",
        "p3_title": "两小时，左右为难",
        "p3_highlight": "左右为难",
        "p3_sub": "两个好点打架，12 个小评委也打架。",
        "p3_check": "同层好点都标 1；不要把老师的第一选择当唯一答案。",
        "p3_screen_title": "训练日志",
        "p3_screen_big": "0.5",
        "p3_screen_sub": "同一输入：标签 1 / 0 各一半",
        "p3_sign": "0.5",
        "p3_quote": "两小时，12 个评委只学会说“0.5”。",
        "p3_next": "下次，同层好点都算 1  →",
        "p4_title": "标签为什么会打架",
        "p4_highlight": "标签",
        "p4_sub": "详细技术解释：两个活四，一个 1，一个 0。",
        "p4_cards": [
            {"title": "盘面", "body": "X：(7,5) (7,6) (7,7)\nO：(6,6) (8,6)\n\n(7,4) 落子：活四\n(7,8) 落子：也活四\n两幅图都是“下一步可成五”。"},
            {"title": "老师的两个分数", "body": "score(7,4) = 45088\nscore(7,8) = 45090\n\n只差 2 分，来自中心奖励。\n老师选 (7,8)，标 1。"},
            {"title": "16 个特征完全相同", "body": "两个点的 x[16] 完全一样：\n[0.8,1,0.2,0.5, 0.2,1,0.2,1, ...]\n\n若随机负样本抽到 (7,4)：\n同一个 x 同时出现 1 和 0。"},
            {"title": "后果与现状", "body": "同一 x 一半 1 一半 0\n→ 二分类最优输出 0.5。\n\n当前第 1~4 层：同层最多 2 个都标 1。\n第 5 层：仍是“一正一随机负”。\n修法：同层都标 1；补位置特征；负样本取低层。"},
        ],
        "p4_note": "按课程主局面计算；45088/45090 为示意打分，特征值取四方向形状。",
        "p4_takeaway": "同一输入出现 1 和 0，先查标签，不要先怪网络。",
    },
}


# ---------------------------------------------------------------- page 1 scenes
def scene_17(p, ep, data):
    bubble_auto(p, (150, 790, 900, 980), "84.86%，\n最强！", size=42,
                tail="bottom_right", tail_w=150, tail_len=100)
    draw_rule_teacher_icon(p, 1860, 1080, 110)
    bubble_auto(p, (1160, 770, 1880, 960), "只打一个球，\n谁都是世界冠军？", size=34,
                tail="bottom_left", tail_w=150, tail_len=90)
    hx, hy, hr = 440, 1750, 145
    mc.draw_trainer_body(p, hx, hy, hr)
    mc.draw_trainer_head(p, hx, hy, hr, mood="confident")
    # stack of 251 test papers
    x0, y0 = 680, 1510
    for k in range(5, 0, -1):
        p.rr((x0 - k * 6 + 8, y0 + k * 8 + 10, x0 + 170 + k * 6 + 8,
              y0 + 330 + k * 8 + 10), 18, fill=(70, 50, 25, 35))
        p.rr((x0 - k * 6, y0 + k * 8, x0 + 170 + k * 6, y0 + 330 + k * 8),
             18, fill=CREAM_LIGHT, outline=NAVY, width=5)
    p.text(x0 + 85, y0 + 58, "考卷", size=28, kind="body", fill=NAVY,
           anchor="mm")
    p.text(x0 + 85, y0 + 152, "251", size=72, kind="num", fill=CORAL,
           anchor="mm")
    p.text(x0 + 85, y0 + 236, "张", size=34, kind="body", fill=NAVY,
           anchor="mm")
    p.text(x0 + 85, y0 + 286, "只考一次？", size=22, kind="body",
           fill=NAVY_SOFT, anchor="mm")
    # scoreboard
    p.rr((1060, 1120, 1580, 1290), 32, fill=CREAM_LIGHT, outline=NAVY,
         width=8)
    p.text(1320, 1176, "84.86%  vs  82.07%", size=40, kind="num",
           fill=CORAL, anchor="mm")
    p.text(1320, 1242, "只差 7 张卡", size=28, kind="body", fill=NAVY,
           anchor="mm")
    # ping-pong table
    draw_pingpong_table(p, 850, 1470, 920, 580)
    draw_stone_kid(p, 1905, 2080, 115, mood="think")
    # caption
    p.rr((900, 2120, 1720, 2210), 40, fill=NAVY)
    p.text(1310, 2165, "只打一个球，谁都是世界冠军", size=28, kind="body",
           fill=WHITE, anchor="mm")
    p.star5(820, 1230, 24, fill=YELLOW, outline=NAVY, ow=3)
    p.dot(810, 1700, 10, CORAL)
    p.dot(1980, 1450, 9, BLUE)


def scene_14(p, ep, data):
    bubble_auto(p, (150, 790, 900, 980), "第 60 轮 84.86%，\n那就用它！", size=40,
                tail="bottom_right", tail_w=150, tail_len=100)
    draw_rule_teacher_icon(p, 1860, 1080, 110)
    bubble_auto(p, (1140, 770, 1880, 960), "磁盘里只有第 80 轮；\n第 60 轮没存。", size=34,
                tail="bottom_left", tail_w=150, tail_len=90)
    hx, hy, hr = 420, 1760, 145
    mc.draw_trainer_body(p, hx, hy, hr)
    mc.draw_trainer_head(p, hx, hy, hr, mood="confident")
    draw_stone_kid(p, 690, 2070, 115, mood="sad")
    # training log
    x0, y0, x1, y1 = 900, 1310, 1560, 1970
    p.rr((x0 + 10, y0 + 14, x1 + 10, y1 + 14), 26, fill=(70, 50, 25, 35))
    p.rr((x0, y0, x1, y1), 26, fill=CREAM_LIGHT, outline=NAVY, width=9)
    p.text((x0 + x1) / 2, y0 + 46, "训练日志", size=36, kind="body",
           fill=NAVY, anchor="mm")
    p.path([(x0 + 45, y0 + 85), (x1 - 45, y0 + 85)], width=5, fill=YELLOW)
    rows = [("epoch 10", "81.27%", "204 / 251", False),
            ("epoch 60", "84.86%", "213 / 251  ★", True),
            ("epoch 80", "82.07%", "206 / 251", False)]
    for i, (ep, acc, detail, best) in enumerate(rows):
        yy = y0 + 145 + i * 145
        if best:
            p.rr((x0 + 35, yy - 55, x1 - 35, yy + 68), 20, fill=YELLOW,
                 outline=NAVY, width=3)
        p.text(x0 + 55, yy, ep, size=30, kind="code", fill=NAVY)
        p.text(x0 + 305, yy, acc, size=54, kind="num", fill=CORAL,
               anchor="mm")
        p.text(x0 + 500, yy, detail, size=22, kind="body_r",
               fill=NAVY_SOFT, anchor="mm")
    p.text((x0 + x1) / 2, y1 - 64, "每 10 轮只打印，不保存", size=25,
           kind="body", fill=CORAL, anchor="mm")
    # the only disk left
    draw_disk(p, 1815, 1710, 128, label="weights.txt", sub="第 80 轮")
    p.rr((1600, 1905, 2030, 1985), 30, fill=CORAL)
    p.text(1815, 1945, "第 60 轮：checkpoint 不存在", size=23, kind="body",
           fill=WHITE, anchor="mm")
    # missing tag
    p.rr((900, 2025, 1560, 2100), 28, fill=WHITE, outline=CORAL, width=5)
    p.text(1230, 2062, "打印过的成绩 ≠ 留下来的模型", size=26, kind="body",
           fill=CORAL, anchor="mm")
    p.star5(820, 1230, 24, fill=YELLOW, outline=NAVY, ow=3)
    p.dot(780, 1620, 10, CORAL)
    p.dot(1980, 1320, 9, BLUE)


def scene_13(p, ep, data):
    bubble_auto(p, (150, 790, 900, 980), "顺序固定，\n省一次随机！", size=40,
                tail="bottom_right", tail_w=150, tail_len=100)
    draw_rule_teacher_icon(p, 1865, 1080, 110)
    bubble_auto(p, (1140, 770, 1880, 960), "它没有卡号输入；\n可每轮都走同一条梯度路。", size=32,
                tail="bottom_left", tail_w=150, tail_len=90)
    hx, hy, hr = 470, 1780, 145
    mc.draw_trainer_body(p, hx, hy, hr)
    mc.draw_trainer_head(p, hx, hy, hr, mood="confident")
    # loop
    cx, cy = 1460, 1700
    p.ellipse((cx - 500, cy - 380, cx + 500, cy + 380), outline=NAVY,
              width=12)
    # arrowheads on the loop
    p.polygon([(cx + 110, cy - 365), (cx + 160, cy - 385),
               (cx + 150, cy - 330)], fill=CORAL)
    p.polygon([(cx - 140, cy + 360), (cx - 180, cy + 380),
               (cx - 160, cy + 325)], fill=CORAL)
    # 5 cards around the loop
    card_pos = [(cx, cy - 265), (cx + 350, cy - 60), (cx + 280, cy + 225),
                (cx - 290, cy + 230), (cx - 360, cy - 40)]
    for i, (px, py) in enumerate(card_pos):
        p.rr((px - 80 + 8, py - 100 + 10, px + 80 + 8, py + 100 + 10), 16,
             fill=(70, 50, 25, 35))
        p.rr((px - 80, py - 100, px + 80, py + 100), 16, fill=CREAM_LIGHT,
             outline=NAVY, width=6)
        p.text(px, py - 24, f"题卡", size=22, kind="body",
               fill=NAVY_SOFT, anchor="mm")
        p.text(px, py + 38, str(i + 1), size=72, kind="num", fill=CORAL,
               anchor="mm")
    draw_stone_kid(p, cx, cy, 120, mood="think")
    p.text(cx, cy + 430, "epoch 1 = epoch 2 = epoch 3 ……", size=30,
           kind="code", fill=CORAL, anchor="mm")
    # caption
    p.rr((930, 2180, 1900, 2260), 40, fill=NAVY)
    p.text(1415, 2220, "每轮同一顺序：梯度走同一条路", size=28, kind="body",
           fill=WHITE, anchor="mm")
    p.star5(850, 1230, 24, fill=YELLOW, outline=NAVY, ow=3)
    p.dot(830, 1590, 10, CORAL)
    p.dot(1950, 1450, 9, BLUE)


def scene_11(p, ep, data):
    bubble_auto(p, (150, 790, 900, 980), "学习率 100，\n大步跑得快！", size=40,
                tail="bottom_right", tail_w=150, tail_len=100)
    bubble_auto(p, (1130, 790, 1880, 980), "步子大了，\n怎么在往上飞？", size=36,
                tail="bottom_left", tail_w=150, tail_len=90)
    hx, hy, hr = 470, 1770, 145
    mc.draw_trainer_body(p, hx, hy, hr)
    mc.draw_trainer_head(p, hx, hy, hr, mood="confident", sweat=True)
    # a little lr card in front of trainer
    p.rr((300, 1250, 640, 1350), 26, fill=YELLOW, outline=NAVY, width=7)
    p.text(470, 1300, "lr = 100", size=44, kind="num", fill=NAVY, anchor="mm")
    draw_loss_screen(p, 1050, 1240, 850, 720, wild=True)
    draw_stone_kid(p, 900, 2070, 120, mood="shock")
    p.star5(760, 1210, 24, fill=YELLOW, outline=NAVY, ow=3)
    p.dot(830, 1570, 10, CORAL)
    p.dot(1950, 1500, 9, BLUE)


def scene_10(p, ep, data):
    bubble_auto(p, (150, 790, 900, 980), "loss 一路降，\n平方差真好用！", size=40,
                tail="bottom_right", tail_w=150, tail_len=100)
    bubble_auto(p, (1140, 790, 1880, 980), "两个答案打架，\n我只能答 0.5……", size=36,
                tail="bottom_left", tail_w=150, tail_len=90)
    hx, hy, hr = 430, 1750, 140
    mc.draw_trainer_body(p, hx, hy, hr)
    mc.draw_trainer_head(p, hx, hy, hr, mood="confident")
    draw_stone_kid(p, 1830, 1900, 140, mood="sad")
    # dark MSE board
    bx0, by0, bx1, by1 = 820, 1300, 1560, 2050
    p.rr((bx0 + 10, by0 + 14, bx1 + 10, by1 + 14), 28, fill=(70, 50, 25, 35))
    p.rr((bx0, by0, bx1, by1), 28, fill=BLUE_LIGHT, outline=NAVY, width=10)
    p.rr((bx0 + 18, by0 + 18, bx1 - 18, by1 - 18), 18, fill=SCREEN,
         outline=NAVY, width=5)
    p.text((bx0 + bx1) / 2, by0 + 64, "平方差老师", size=42, kind="body",
           fill=CORAL, anchor="mm")
    p.text((bx0 + bx1) / 2, by0 + 160, "L = (out - y)^2", size=50,
           kind="code", fill=MINT, anchor="mm")
    # two label cards
    for k, (txt, col) in enumerate((("y=1", CORAL), ("y=0", BLUE))):
        cx = bx0 + 235 + k * 270
        p.rr((cx - 110, by0 + 235, cx + 110, by0 + 330), 20, fill=WHITE,
             outline=col, width=6)
        p.text(cx, by0 + 282, txt, size=40, kind="code", fill=col,
               anchor="mm")
    p.path([(bx0 + 345, by0 + 350), (bx0 + 345, by0 + 400),
            (bx0 + 470, by0 + 440)], width=6, fill=(180, 204, 219))
    p.path([(bx0 + 610, by0 + 350), (bx0 + 610, by0 + 400),
            (bx0 + 470, by0 + 440)], width=6, fill=(180, 204, 219))
    p.text((bx0 + bx1) / 2, by0 + 505, "out = 0.5", size=86, kind="num",
           fill=YELLOW, anchor="mm")
    p.text(bx0 + 300, by0 + 620, "loss ↓", size=40, kind="body",
           fill=MINT, anchor="mm")
    p.text(bx0 + 540, by0 + 620, "acc →", size=40, kind="body",
           fill=CORAL, anchor="mm")
    p.rr((bx0 + 90, by0 + 680, bx1 - 90, by0 + 735), 27, fill=CORAL)
    p.text((bx0 + bx1) / 2, by0 + 707, "两个答案取平均 → 0.5", size=24,
           kind="body", fill=WHITE, anchor="mm")
    p.star5(760, 1230, 24, fill=YELLOW, outline=NAVY, ow=3)
    p.dot(840, 1540, 10, CORAL)
    p.dot(1740, 1380, 9, BLUE)


def scene_09(p, ep, data):
    bubble_auto(p, (150, 790, 900, 970), "12 个小评委，\n怎么全一样？", size=40,
                tail="bottom_right", tail_w=150, tail_len=100)
    draw_rule_teacher_icon(p, 1860, 1045, 110)
    bubble_auto(p, (1160, 770, 1880, 960), "全 0 初始化：\n12 个神经元永远同步。", size=36,
                tail="bottom_left", tail_w=150, tail_len=90)
    draw_stone_kid(p, 520, 1900, 190, mood="think")
    # zero-weight card
    x0, y0, x1, y1 = 770, 1380, 1010, 1745
    p.rr((x0 + 8, y0 + 12, x1 + 8, y1 + 12), 26, fill=(70, 50, 25, 35))
    p.rr((x0, y0, x1, y1), 26, fill=CREAM_LIGHT, outline=NAVY, width=8)
    p.text((x0 + x1) / 2, y0 + 42, "权重卡", size=28, kind="body", fill=NAVY,
           anchor="mm")
    p.text((x0 + x1) / 2, y0 + 130, "w1", size=72, kind="num", fill=NAVY,
           anchor="mm")
    p.text((x0 + x1) / 2, y0 + 214, "12 × 16", size=32, kind="code",
           fill=NAVY_SOFT, anchor="mm")
    p.text((x0 + x1) / 2, y0 + 268, "全 0", size=52, kind="title",
           fill=CORAL, anchor="mm")
    # 12 identical judges panel
    jx0, jy0, jx1, jy1 = 1080, 1300, 1920, 2080
    p.rr((jx0 + 8, jy0 + 12, jx1 + 8, jy1 + 12), 28, fill=(70, 50, 25, 35))
    p.rr((jx0, jy0, jx1, jy1), 28, fill=CREAM_LIGHT, outline=NAVY, width=10)
    p.text((jx0 + jx1) / 2, jy0 + 48, "隐藏层 · 12 个小评委", size=34,
           kind="body", fill=NAVY, anchor="mm")
    p.path([(jx0 + 60, jy0 + 88), (jx1 - 60, jy0 + 88)], width=5,
           fill=YELLOW)
    n = 1
    for row in range(3):
        for col in range(4):
            cx = jx0 + 135 + col * 200
            cy = jy0 + 190 + row * 195
            draw_judge(p, cx, cy, 62, color=MINT, label=n)
            n += 1
    p.rr((1080, 1210, 1410, 1280), 28, fill=CORAL)
    p.text(1245, 1246, "12 个全一样", size=28, kind="body", fill=WHITE,
           anchor="mm")
    # caption
    p.rr((760, 2150, 1900, 2250), 40, fill=NAVY)
    p.text(1330, 2200, "217 个参数全 0 → 12 个隐藏神经元全 0.5", size=27,
           kind="body", fill=WHITE, anchor="mm")
    p.star5(720, 1260, 24, fill=YELLOW, outline=NAVY, ow=3)
    p.dot(1080, 1580, 10, CORAL)
    p.dot(2020, 1160, 9, BLUE)


def scene_01(p, ep, data):
    bubble_auto(p, (150, 790, 900, 980), "这些题，\n图和答案对不上！", size=42,
                tail="bottom_right", tail_w=150, tail_len=100)
    draw_rule_teacher_icon(p, 1875, 1085, 110)
    bubble_auto(p, (1120, 770, 1860, 960), "洗牌要整张卡一起走了；\n别只洗照片。", size=34,
                tail="bottom_left", tail_w=150, tail_len=90)
    draw_stone_kid(p, 570, 1870, 200, mood="shock")
    # a large sample card split into x and label
    x0, y0, x1, y1 = 880, 1350, 1700, 2030
    p.rr((x0 + 10, y0 + 14, x1 + 10, y1 + 14), 30, fill=(70, 50, 25, 35))
    p.rr((x0, y0, x1, y1), 30, fill=CREAM_LIGHT, outline=NAVY, width=10)
    p.text((x0 + x1) / 2, y0 + 48, "一条题卡：Sample", size=38, kind="body",
           fill=NAVY, anchor="mm")
    p.path([(x0 + 60, y0 + 86), (x1 - 60, y0 + 86)], width=5, fill=YELLOW)
    # x panel
    p.rr((x0 + 34, y0 + 112, x0 + 390, y1 - 96), 22, fill=(224, 241, 248),
         outline=NAVY, width=7)
    p.text(x0 + 212, y0 + 154, "x[16]", size=46, kind="code", fill=NAVY,
           anchor="mm")
    for r in range(4):
        for c in range(4):
            xx = x0 + 76 + c * 76
            yy = y0 + 206 + r * 76
            p.rr((xx, yy, xx + 58, yy + 58), 12, fill=WHITE, outline=BLUE,
                 width=3)
            p.text(xx + 29, yy + 29, "0.2", size=17, kind="code",
                   fill=NAVY_SOFT, anchor="mm")
    # motion marks
    for k in range(3):
        yy = y0 + 240 + k * 115
        p.path([(x0 + 40, yy), (x0 + 14, yy - 20)], width=6,
               fill=BLUE_DARK)
        p.path([(x0 + 40, yy + 30), (x0 + 20, yy + 50)], width=6,
               fill=BLUE_DARK)
    # label panel with a lock
    p.rr((x0 + 424, y0 + 112, x1 - 34, y1 - 196), 22, fill=(255, 245, 219),
         outline=NAVY, width=7)
    p.text((x0 + 424 + x1 - 34) / 2, y0 + 154, "label", size=36, kind="code",
           fill=NAVY, anchor="mm")
    p.ellipse((x0 + 525, y0 + 218, x0 + 665, y0 + 358), fill=WHITE,
              outline=NAVY, width=7)
    p.text(x0 + 595, y0 + 286, "1", size=72, kind="num", fill=CORAL,
           anchor="mm")
    # padlock
    p.rr((x0 + 585, y0 + 392, x0 + 687, y0 + 482), 18, fill=YELLOW,
         outline=NAVY, width=6)
    p.path([(x0 + 606, y0 + 392), (x0 + 606, y0 + 366),
            (x0 + 638, y0 + 348), (x0 + 668, y0 + 366),
            (x0 + 668, y0 + 392)], width=10, fill=NAVY)
    p.dot(x0 + 636, y0 + 436, 10, NAVY)
    p.text(x0 + 636, y0 + 512, "不动", size=28, kind="body", fill=CORAL,
           anchor="mm")
    # caption at card bottom
    p.rr((x0 + 120, y1 - 162, x1 - 120, y1 - 76), 26, fill=WHITE,
         outline=CORAL, width=5)
    p.text((x0 + x1) / 2, y1 - 119, "x 被换走，label 留在原地", size=28,
           kind="body", fill=CORAL, anchor="mm")
    # tiny arrows
    p.path([(x0 + 250, y0 + 706), (x0 + 250, y0 + 630)], width=7,
           fill=CORAL)
    p.polygon([(x0 + 250, y0 + 610), (x0 + 232, y0 + 652),
               (x0 + 268, y0 + 652)], fill=CORAL)
    p.rr((x0 + 34, y1 + 40, x1 - 34, y1 + 122), 30, fill=NAVY)
    p.text((x0 + x1) / 2, y1 + 80,
           "整张一起洗：x[16] 和 label 不能分家", size=25, kind="body",
           fill=WHITE, anchor="mm")
    p.star5(820, 1270, 24, fill=YELLOW, outline=NAVY, ow=3)
    p.dot(795, 1540, 10, CORAL)
    p.dot(1780, 1460, 9, BLUE)


def scene_03(p, ep, data):
    bubble_auto(p, (150, 790, 930, 980), "我只会区分\n臭棋和最好！", size=40,
                tail="bottom_right", tail_w=150, tail_len=100)
    draw_rule_teacher_robot(p, 1870, 1150)
    bubble_auto(p, (1180, 770, 1880, 960), "可对手不臭，\n你就不会了？", size=38,
                tail="bottom_left", tail_w=150, tail_len=90)
    draw_stone_kid(p, 560, 1880, 195, mood="sad")
    # score board
    p.rr((1040, 1020, 1640, 1190), 34, fill=CREAM_LIGHT, outline=NAVY,
         width=8)
    p.text(1105, 1095, "小棋", size=28, kind="body", fill=NAVY, anchor="mm")
    p.text(1580, 1095, "规则老师", size=28, kind="body", fill=NAVY,
           anchor="mm")
    p.rich(1340, 1095, [("0", "num", 58, NAVY), (":", "num", 48, CORAL),
                        ("20", "num", 58, CORAL)], anchor="mm")
    # negative-sample crate
    x0, y0, x1, y1 = 850, 1490, 1620, 2060
    p.rr((x0 + 10, y0 + 14, x1 + 10, y1 + 14), 28, fill=(70, 50, 25, 35))
    p.rr((x0, y0, x1, y1), 28, fill=CREAM_LIGHT, outline=WOOD_DARK, width=10)
    p.text((x0 + x1) / 2, y0 + 52, "负样本箱", size=34, kind="body",
           fill=NAVY, anchor="mm")
    p.text((x0 + x1) / 2, y0 + 96, "只挑最臭的棋", size=26, kind="body",
           fill=CORAL, anchor="mm")
    for i in range(6):
        cx = x0 + 160 + (i % 3) * 235
        cy = y0 + 275 + (i // 3) * 220
        p.rr((cx - 110, cy - 80, cx + 110, cy + 80), 18, fill=WHITE,
             outline=NAVY, width=6)
        p.text(cx, cy - 20, f"臭 {i + 1}", size=38, kind="body", fill=CORAL,
               anchor="mm")
        p.text(cx, cy + 35, "label=0", size=22, kind="body", fill=NAVY_SOFT,
               anchor="mm")
    # caption
    p.rr((900, 2110, 1700, 2220), 40, fill=NAVY)
    p.text(1300, 2165, "训练里：一正 + 一臭；真实对手：每一步都不臭",
           size=26, kind="body", fill=WHITE, anchor="mm")
    p.star5(820, 1350, 24, fill=YELLOW, outline=NAVY, ow=3)
    p.dot(810, 1700, 10, CORAL)
    p.dot(1740, 1400, 9, BLUE)


def scene_04(p, ep, data):
    bubble_auto(p, (150, 790, 900, 980), "我测试 82.07% 呢！", size=42,
                tail="bottom_right", tail_w=150, tail_len=100)
    draw_stone_sign(p, 600, 1845, 100, top="我……", big="82.07%")
    draw_rule_teacher_robot(p, 1870, 1150)
    bubble_auto(p, (1190, 770, 1880, 960), "换一盘，\n0:20。", size=40,
                tail="bottom_left", tail_w=150, tail_len=90)
    # two cards from the same game, with no game id
    draw_data_card(p, 960, 1435, 300, 390, "1")
    draw_data_card(p, 1245, 1650, 300, 390, "0")
    tag(p, 1010, 1390, "G=?")
    tag(p, 1295, 1605, "G=?")
    p.dash_line((1110, 1810), (1330, 1810), fill=CORAL, width=7, dash=20,
                gap=14)
    p.dot(1110, 1810, 9, CORAL)
    p.dot(1330, 1810, 9, CORAL)
    p.text(1220, 1865, "同一盘棋？", size=34, kind="body", fill=CORAL,
           anchor="mm")
    p.rr((930, 2000, 1660, 2114), 52, fill=CREAM_LIGHT, outline=CORAL,
         width=8)
    p.text(1295, 2057, "没有 G，程序不知道它们是同一盘棋", size=30,
           kind="body", fill=NAVY, anchor="mm")
    p.star5(900, 1280, 24, fill=YELLOW, outline=NAVY, ow=3)
    p.dot(820, 1540, 10, CORAL)
    p.dot(1720, 1500, 9, BLUE)


def scene_02(p, ep, data):
    # teacher icon + speech at top right
    bubble_auto(p, (1180, 790, 1900, 975), "我只选了一个分数高的；\n另一个被随机当成了负样本。",
                size=36, tail="bottom_left", tail_w=150, tail_len=90)
    draw_rule_teacher_icon(p, 1885, 1090, 105)
    # speech from stone kid
    bubble_auto(p, (160, 800, 880, 990), "两个点都能成四，\n为什么一个 1 一个 0？",
                size=40, tail="bottom_right", tail_w=150, tail_len=100)
    # board
    stones = [
        (7, 5, "X"), (7, 6, "X"), (7, 7, "X"),
        (6, 6, "O"), (8, 6, "O"),
    ]
    draw_course_board(p, 1120, 1420, 790, stones,
                      marks=[{"at": (7, 4), "color": CORAL, "text": "0"},
                             {"at": (7, 8), "color": (52, 150, 95), "text": "1"}],
                      title="X / O 主局面")
    draw_stone_kid(p, 610, 1845, 210, mood="think")
    # tiny labels
    p.rr((1150, 2250, 1760, 2328), 34, fill=CREAM_LIGHT, outline=NAVY,
         width=6)
    p.text(1455, 2289, "两个空点都是活四；标签却相反", size=30, kind="body",
           fill=NAVY, anchor="mm")
    # accents
    p.star5(980, 1260, 24, fill=YELLOW, outline=NAVY, ow=3)
    p.dot(880, 1530, 10, CORAL)
    p.dot(1960, 1450, 9, BLUE)


# ---------------------------------------------------------------- cover
COVER_EPISODES = [
    (1, "整张卡一起洗"), (2, "两边都能成四"), (3, "只挑臭棋"),
    (4, "没有棋局号"), (9, "从零开始？"), (10, "平方差老师"),
    (11, "步子太大"), (13, "不洗牌"), (14, "只留最后一轮"),
    (17, "251 张考卷"),
]


def cover():
    img, p = page_canvas("wait")
    end = draw_pill(p, 150, 90, "五子棋失败实验", fill=NAVY, size=42,
                    height=110)
    p.dot(end + 42, 145, 11, CORAL)
    p.text(end + 66, 118, "白白等待 · 第2季", size=38, kind="body",
           fill=NAVY)
    # cover stamp
    p.rr((1740, 96, 2020, 192), 48, fill=YELLOW, outline=NAVY, width=8)
    p.rich(1880, 144, [("10", "num", 44, NAVY), (" 集", "body", 34, NAVY)],
           anchor="mm")
    bottom = title_block(p, "白白等待", highlight="等待",
                         subtitle="第2季 · 训练前 100 个坑", y=220, size=285)
    p.text(150, bottom + 30, "错一个，两小时就白等。", size=48, kind="body",
           fill=NAVY)
    p.sparkle(1700, 610, 32, CORAL)
    p.dot(1480, 610, 8, BLUE)
    # characters and clock
    mc.draw_trainer_body(p, 430, 1140, 105)
    mc.draw_trainer_head(p, 430, 1140, 105, mood="confident")
    draw_stone_kid(p, 770, 1200, 128, mood="normal")
    mc.draw_wall_clock(p, 1720, 1130, 170, label="2:00:00")
    bubble_auto(p, (190, 790, 650, 930), "两小时，\n小意思。", size=34,
                tail="bottom_right", tail_w=130, tail_len=80)
    # episode chips
    p.rr((150, 1630, 570, 1692), 30, fill=CORAL)
    p.text(360, 1661, "本季 10 个坑", size=30, kind="body", fill=WHITE,
           anchor="mm")
    p.text(2010, 1628, "第 2 季 · 10 集 × 5 页", size=26, kind="body_r",
           fill=MUTED, anchor="ra")
    chip_fills = [YELLOW, MINT, (250, 218, 207), (209, 231, 242),
                  (214, 238, 228)]
    for i, (ep, name) in enumerate(COVER_EPISODES):
        col = i % 2
        row = i // 2
        x0 = 150 + col * 930
        y0 = 1715 + row * 146
        p.rr((x0 + 8, y0 + 10, x0 + 850 + 8, y0 + 124 + 10), 28,
             fill=(70, 50, 25, 30))
        p.rr((x0, y0, x0 + 850, y0 + 124), 26, fill=CREAM_LIGHT,
             outline=NAVY, width=7)
        p.dot(x0 + 64, y0 + 62, 38, chip_fills[i % len(chip_fills)])
        p.text(x0 + 64, y0 + 62, f"{ep:02d}", size=34, kind="num", fill=NAVY,
               anchor="mm")
        p.text(x0 + 126, y0 + 28, name, size=36, kind="body", fill=NAVY)
    quote_strip(p, "训练前多查一项，少等两小时。", box=(300, 2490, 1860, 2630),
                size=42)
    p.text(1080, 2670, "每集 5 页：第 0 页开训前 · 第 1 页问题 · 第 2 页答案 · 第 3 页白等 · 第 4 页技术解释",
           size=22, kind="body_r", fill=MUTED, anchor="ma")
    p.text(1080, 2765, "封面", size=26, kind="body_r", fill=MUTED, anchor="ma")
    return img


# ---------------------------------------------------------------- assemble
def build_episode(ep: int):
    data = EPISODES[ep]
    scenes = {1: scene_01, 2: scene_02, 3: scene_03, 4: scene_04, 9: scene_09,
              10: scene_10, 11: scene_11, 13: scene_13, 14: scene_14,
              17: scene_17}
    pages = [
        page0(ep, data),
        page1(ep, data, scenes.get(ep, scene_02)),
        page2(ep, data),
        page3(ep, data),
        page4(ep, data),
    ]
    return [finish(x) for x in pages]


SEASON_ORDER = [1, 2, 3, 4, 9, 10, 11, 13, 14, 17]
EP_SHORT = dict(COVER_EPISODES)
PAGE_LABELS = ["开训前", "问题", "答案", "白等结算", "技术解释"]


def export_all():
    pages_dir = OUT_DIR / "分页"
    pdf_dir = OUT_DIR / "单集PDF"
    pages_dir.mkdir(parents=True, exist_ok=True)
    pdf_dir.mkdir(parents=True, exist_ok=True)

    cover_img = finish(cover())
    cover_jpg = OUT_DIR / "00_封面.jpg"
    cover_img.save(cover_jpg, "JPEG", quality=95, subsampling=0, optimize=True)
    cover_pdf = pdf_dir / "00_封面.pdf"
    cover_img.save(cover_pdf, "PDF", resolution=200.0)
    print("saved", cover_jpg.name, cover_img.size)

    episode_pdfs = []
    for ep in SEASON_ORDER:
        images = build_episode(ep)
        pdf_pages = []
        for i, img in enumerate(images):
            name = f"第{ep:02d}集_{EP_SHORT[ep]}_页{i}_{PAGE_LABELS[i]}.jpg"
            path = pages_dir / name
            img.save(path, "JPEG", quality=95, subsampling=0, optimize=True)
            pdf_pages.append(img)
            print("saved", name, img.size)
        ep_pdf = pdf_dir / f"第{ep:02d}集_{EP_SHORT[ep]}.pdf"
        pdf_pages[0].save(ep_pdf, "PDF", resolution=200.0, save_all=True,
                          append_images=pdf_pages[1:])
        episode_pdfs.append(ep_pdf)

    try:
        from pypdf import PdfReader, PdfWriter
    except Exception as exc:  # pragma: no cover
        print("pypdf not available, skip combined PDF:", exc)
        return
    writer = PdfWriter()
    for pdf in [cover_pdf] + episode_pdfs:
        reader = PdfReader(str(pdf))
        for page in reader.pages:
            writer.add_page(page)
    combined = OUT_DIR / "白白等待2_训练前100个坑_10集.pdf"
    with open(combined, "wb") as f:
        writer.write(f)
    print("saved", combined.name, "pages", len(writer.pages))


def main():
    export_all()


if __name__ == "__main__":
    main()
