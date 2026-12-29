# -*- coding: utf-8 -*-
"""Build the Word skill guide for the two-page brain-teaser picture book."""
from __future__ import annotations

from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_ALIGN_VERTICAL, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING, WD_TAB_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

HERE = Path(__file__).resolve().parent
PREVIEW = HERE.parent / "脑筋急转弯图画书_大象冰箱" / "00_两页连排_预览.png"
OUT_DOCX = HERE / "脑筋急转弯图画书_SKILL.docx"

INK = "223247"
INK_SOFT = "526174"
CORAL = "FF6B4A"
CORAL_DARK = "D94A30"
YELLOW = "FFD15C"
MINT_DARK = "4FB8AC"
PAPER = "FFF6E6"
CALL_FILL = "FFF8EA"
CODE_FILL = "F8F5EE"
LINE_SOFT = "E3D6BE"
TABLE_ALT = "FBF7EF"
WHITE = "FFFFFF"
FONT_BODY = "Microsoft YaHei"
FONT_HEAD = "Microsoft YaHei"
FONT_MONO = "Consolas"

TOTAL_PROMPT = """你是一名儿童图画书编辑兼插画导演。请把下面这个脑筋急转弯，做成一套“两页式”图画书。

【输入】
题目：{{题目}}
目标年龄：{{6–10 岁}}
画风：{{温暖、扁平矢量、粗描边、纸张质感；不填则使用默认风格}}

【必须遵守】
1. 第 1 页只提问，不出现答案。包含：栏目“脑筋急转弯”、主标题、一句引导语、一个一眼能看懂的疑问场景；可在顶部加一句可选金句。
2. 第 2 页把答案拆成恰好 3 个连续动作，用三格分镜呈现。每格只有：编号、动作标签、一句短注解和一个画面。最后用一句拟人化吐槽收尾。
3. 文案短、口语化、有梗；不解释原理。答案必须严格符合题目；如果答案不能自然拆成 3 个动作，先停下来告诉我，建议换题或改用 2–4 格版式，不要硬凑。
4. 先只输出分镜稿（JSON），字段包括 question、page1、page2（page2.steps 必须恰好 3 项）、punchline；每格附 visual 备注；等我确认后再生成图片。
5. 生成图片时，中文必须准确。优先用代码/排版层生成文字和版式；如果使用图像模型，只生成无字底图，再把文字排上去。不要让图像模型直接写中文字。
6. 画幅 3:4，建议 2160×2880px；输出两张 PNG 和一个两页 PDF。第 1 页和第 2 页的标题、页脚、色板保持一致。
7. 视觉规则：主体夸张、道具迷你、粗深色描边、奶油纸底；第 2 页最后一格用“撑爆 / 变形 / 拟人化”制造笑点；角色和道具在三个分镜中保持同一识别特征。
8. 第 2 页每格的“分镜注解”必须与步骤标签同一字体，只比标签小一号，常规字重、不加粗，颜色用纯黑 #000000；字号要足够大，不能做成小号灰字。一行放不下时优先换行或增加卡片高度，不要缩小字号。"""

IMAGE_PROMPT_1 = """生成一张 3:4 竖版儿童图画书插画底图，不要任何文字、字母、数字或水印。
风格：温暖扁平矢量、粗深蓝描边、奶油纸质感、少量纸张颗粒。
画面：一只巨大的蓝灰色小象，耳朵内侧粉色，表情好奇；旁边是一台迷你薄荷绿复古冰箱，冰箱有一张简单的脸。小象看着冰箱，头顶漂浮一个问号。
构图：画面顶部留出约 28% 的干净空白给标题，底部留出约 12% 给页脚；只有一个视觉中心。"""

IMAGE_PROMPT_2 = """生成一张 3:4 竖版儿童图画书页面底图，不要任何文字、字母、数字或水印。
版式：页面纵向分成三行等高分镜，每行左侧留出标签栏，右侧画一个小场景。主角和道具与第 1 页完全一致：巨大的蓝灰色小象、带脸的迷你薄荷绿冰箱。
三格内容：第一格冰箱开门，小象期待地看；第二格小象被塞进冰箱，头和耳朵挤满格口；第三格冰箱被撑圆，冰箱脸无奈流汗，小象的鼻子从顶部伸出来。
风格：温暖扁平矢量、粗深蓝描边、奶油纸质感。每一格只画一个动作，背景干净。"""


# ---------------------------------------------------------------------------
# Low-level formatting helpers
# ---------------------------------------------------------------------------
def rgb(hex_color: str) -> RGBColor:
    return RGBColor.from_string(hex_color.replace("#", ""))


def set_run_font(run, size=10.5, bold=False, color=INK, name=FONT_BODY,
                 eastasia=FONT_BODY, italic=False, spacing=None):
    run.font.name = name
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.italic = italic
    run.font.color.rgb = rgb(color)
    rPr = run._element.get_or_add_rPr()
    rFonts = rPr.find(qn("w:rFonts"))
    if rFonts is None:
        rFonts = OxmlElement("w:rFonts")
        rPr.insert(0, rFonts)
    for attr in ("w:ascii", "w:hAnsi", "w:cs"):
        rFonts.set(qn(attr), name)
    rFonts.set(qn("w:eastAsia"), eastasia)
    if spacing is not None:
        sp = OxmlElement("w:spacing")
        sp.set(qn("w:val"), str(int(round(spacing * 20))))
        rPr.append(sp)
    return run


def shade_cell(cell, fill: str):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = tcPr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tcPr.append(shd)
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), fill.replace("#", ""))


def shade_paragraph(paragraph, fill: str):
    pPr = paragraph._p.get_or_add_pPr()
    shd = pPr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        pPr.append(shd)
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), fill.replace("#", ""))


def set_paragraph_bottom_border(paragraph, color=CORAL, size=18, space=6):
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = pPr.find(qn("w:pBdr"))
    if pBdr is None:
        pBdr = OxmlElement("w:pBdr")
        pPr.append(pBdr)
    bottom = OxmlElement("w:bottom")
    bottom.set(qn("w:val"), "single")
    bottom.set(qn("w:sz"), str(size))
    bottom.set(qn("w:space"), str(space))
    bottom.set(qn("w:color"), color)
    pBdr.append(bottom)


def set_table_borders(table, color=LINE_SOFT, size=4):
    tblPr = table._tbl.tblPr
    borders = tblPr.find(qn("w:tblBorders"))
    if borders is None:
        borders = OxmlElement("w:tblBorders")
        tblPr.append(borders)
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        el = borders.find(qn("w:" + edge))
        if el is None:
            el = OxmlElement("w:" + edge)
            borders.append(el)
        el.set(qn("w:val"), "single")
        el.set(qn("w:sz"), str(size))
        el.set(qn("w:space"), "0")
        el.set(qn("w:color"), color.replace("#", ""))


def set_table_no_borders(table):
    tblPr = table._tbl.tblPr
    borders = tblPr.find(qn("w:tblBorders"))
    if borders is None:
        borders = OxmlElement("w:tblBorders")
        tblPr.append(borders)
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        el = borders.find(qn("w:" + edge))
        if el is None:
            el = OxmlElement("w:" + edge)
            borders.append(el)
        el.set(qn("w:val"), "nil")


def set_cell_margins(cell, top=100, left=150, bottom=100, right=150):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = tcPr.find(qn("w:tcMar"))
    if tcMar is None:
        tcMar = OxmlElement("w:tcMar")
        tcPr.append(tcMar)
    for side, val in (("top", top), ("left", left), ("bottom", bottom), ("right", right)):
        el = tcMar.find(qn("w:" + side))
        if el is None:
            el = OxmlElement("w:" + side)
            tcMar.append(el)
        el.set(qn("w:w"), str(val))
        el.set(qn("w:type"), "dxa")


def row_cant_split(row):
    trPr = row._tr.get_or_add_trPr()
    if trPr.find(qn("w:cantSplit")) is None:
        trPr.append(OxmlElement("w:cantSplit"))


def repeat_header(row):
    trPr = row._tr.get_or_add_trPr()
    if trPr.find(qn("w:tblHeader")) is None:
        trPr.append(OxmlElement("w:tblHeader"))


def add_page_field(paragraph, instr="PAGE", size=8.0, color=INK_SOFT):
    begin = paragraph.add_run()
    set_run_font(begin, size=size, color=color)
    fld_begin = OxmlElement("w:fldChar")
    fld_begin.set(qn("w:fldCharType"), "begin")
    begin._r.append(fld_begin)

    instr_run = paragraph.add_run()
    set_run_font(instr_run, size=size, color=color)
    instr_el = OxmlElement("w:instrText")
    instr_el.set(qn("xml:space"), "preserve")
    instr_el.text = f" {instr} "
    instr_run._r.append(instr_el)

    sep = paragraph.add_run()
    set_run_font(sep, size=size, color=color)
    fld_sep = OxmlElement("w:fldChar")
    fld_sep.set(qn("w:fldCharType"), "separate")
    sep._r.append(fld_sep)

    txt_run = paragraph.add_run("1")
    set_run_font(txt_run, size=size, color=color)

    end = paragraph.add_run()
    set_run_font(end, size=size, color=color)
    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")
    end._r.append(fld_end)
    return begin


# ---------------------------------------------------------------------------
# Document-level helpers
# ---------------------------------------------------------------------------
def make_document() -> Document:
    doc = Document()
    section = doc.sections[0]
    section.page_width = Cm(21.0)
    section.page_height = Cm(29.7)
    section.top_margin = Cm(1.95)
    section.bottom_margin = Cm(1.9)
    section.left_margin = Cm(2.2)
    section.right_margin = Cm(2.2)
    section.header_distance = Cm(0.9)
    section.footer_distance = Cm(0.9)
    section.different_first_page_header_footer = True

    # Normal style
    normal = doc.styles["Normal"]
    normal.font.name = FONT_BODY
    normal.font.size = Pt(10.5)
    normal.font.color.rgb = rgb(INK)
    normal.element.rPr.rFonts.set(qn("w:eastAsia"), FONT_BODY)
    normal.paragraph_format.line_spacing = 1.42
    normal.paragraph_format.space_after = Pt(4)
    # Chinese language tag
    lang = OxmlElement("w:lang")
    lang.set(qn("w:val"), "en-US")
    lang.set(qn("w:eastAsia"), "zh-CN")
    normal.element.rPr.append(lang)

    # Heading 1
    h1 = doc.styles["Heading 1"]
    h1.font.name = FONT_HEAD
    h1.font.size = Pt(16)
    h1.font.bold = True
    h1.font.color.rgb = rgb(INK)
    h1.element.rPr.rFonts.set(qn("w:eastAsia"), FONT_HEAD)
    h1.paragraph_format.space_before = Pt(17)
    h1.paragraph_format.space_after = Pt(7)
    h1.paragraph_format.keep_with_next = True
    h1.paragraph_format.line_spacing = 1.1

    # Heading 2
    h2 = doc.styles["Heading 2"]
    h2.font.name = FONT_HEAD
    h2.font.size = Pt(11.5)
    h2.font.bold = True
    h2.font.color.rgb = rgb(CORAL_DARK)
    h2.element.rPr.rFonts.set(qn("w:eastAsia"), FONT_HEAD)
    h2.paragraph_format.space_before = Pt(13)
    h2.paragraph_format.space_after = Pt(4)
    h2.paragraph_format.keep_with_next = True
    h2.paragraph_format.line_spacing = 1.1

    # Heading 3 for process steps
    h3 = doc.styles["Heading 3"]
    h3.font.name = FONT_HEAD
    h3.font.size = Pt(10.8)
    h3.font.bold = True
    h3.font.color.rgb = rgb(INK)
    h3.element.rPr.rFonts.set(qn("w:eastAsia"), FONT_HEAD)
    h3.paragraph_format.space_before = Pt(9)
    h3.paragraph_format.space_after = Pt(2)
    h3.paragraph_format.keep_with_next = True
    h3.paragraph_format.line_spacing = 1.1

    # List bullet
    lb = doc.styles["List Bullet"]
    lb.font.name = FONT_BODY
    lb.font.size = Pt(10.2)
    lb.element.rPr.rFonts.set(qn("w:eastAsia"), FONT_BODY)
    lb.paragraph_format.left_indent = Cm(0.68)
    lb.paragraph_format.first_line_indent = Cm(-0.34)
    lb.paragraph_format.space_after = Pt(2.5)
    lb.paragraph_format.line_spacing = 1.38

    return doc


def add_body(doc, text, size=10.5, bold=False, color=INK, space_after=4,
             line_spacing=1.42, first_line_indent=None, keep_with_next=False):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = line_spacing
    p.paragraph_format.keep_with_next = keep_with_next
    if first_line_indent is not None:
        p.paragraph_format.first_line_indent = Cm(first_line_indent)
    r = p.add_run(text)
    set_run_font(r, size=size, bold=bold, color=color)
    return p


def add_bullet(doc, text, bold_prefix=None):
    p = doc.add_paragraph(style="List Bullet")
    if bold_prefix:
        r = p.add_run(bold_prefix)
        set_run_font(r, size=10.2, bold=True, color=INK)
    r = p.add_run(text)
    set_run_font(r, size=10.2, color=INK)
    return p


def add_h1(doc, number, title):
    p = doc.add_paragraph(style="Heading 1")
    r = p.add_run(f"{number}  ")
    set_run_font(r, size=16, bold=True, color=CORAL, name=FONT_HEAD, eastasia=FONT_HEAD)
    r = p.add_run(title)
    set_run_font(r, size=16, bold=True, color=INK, name=FONT_HEAD, eastasia=FONT_HEAD)
    set_paragraph_bottom_border(p, color=CORAL, size=14, space=5)
    return p


def add_h2(doc, text):
    p = doc.add_paragraph(style="Heading 2")
    r = p.add_run(text)
    set_run_font(r, size=11.5, bold=True, color=CORAL_DARK)
    return p


def add_h3(doc, number, title):
    p = doc.add_paragraph(style="Heading 3")
    r = p.add_run(f"{number}")
    set_run_font(r, size=11.3, bold=True, color=CORAL, name=FONT_HEAD, eastasia=FONT_HEAD)
    r = p.add_run(f"  {title}")
    set_run_font(r, size=10.8, bold=True, color=INK, name=FONT_HEAD, eastasia=FONT_HEAD)
    return p


def add_caption(doc, text):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(4)
    p.paragraph_format.space_after = Pt(9)
    r = p.add_run(text)
    set_run_font(r, size=8.6, color=INK_SOFT, italic=False)
    return p


def add_one_cell_box(doc, fill=CALL_FILL, border=LINE_SOFT, paragraphs=None,
                     width_cm=16.6, padding=(140, 220, 140, 220)):
    """paragraphs: list of (text, dict of run options) ; each is a new paragraph."""
    table = doc.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    set_table_borders(table, color=border, size=4)
    cell = table.cell(0, 0)
    cell.width = Cm(width_cm)
    table.columns[0].width = Cm(width_cm)
    shade_cell(cell, fill)
    set_cell_margins(cell, *padding)
    row_cant_split(table.rows[0])
    cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
    cell.text = ""
    first = True
    for text, opts in (paragraphs or []):
        p = cell.paragraphs[0] if first else cell.add_paragraph()
        first = False
        p.paragraph_format.space_after = Pt(opts.get("space_after", 3))
        p.paragraph_format.line_spacing = opts.get("line_spacing", 1.3)
        if opts.get("align"):
            p.alignment = opts["align"]
        r = p.add_run(text)
        set_run_font(
            r,
            size=opts.get("size", 10.0),
            bold=opts.get("bold", False),
            color=opts.get("color", INK),
            name=opts.get("name", FONT_BODY),
            eastasia=opts.get("eastasia", FONT_BODY),
            spacing=opts.get("spacing"),
        )
    return table


def add_formula_box(doc):
    return add_one_cell_box(
        doc,
        fill="FFF3D6",
        border="F0D39B",
        paragraphs=[
            ("一句话公式", {"size": 8.8, "bold": True, "color": CORAL_DARK, "space_after": 2}),
            ("一个反常识的问题 + 三个具体动作 + 一个物理上说不通的幽默收尾。",
             {"size": 11.4, "bold": True, "color": INK, "space_after": 0, "line_spacing": 1.25}),
        ],
        padding=(150, 230, 150, 230),
    )


def add_flow_box(doc):
    return add_one_cell_box(
        doc,
        fill="EEF9F4",
        border="C8E6DA",
        paragraphs=[
            ("接题  →  拆三步  →  找笑点  →  写文案  →  画分镜  →  出图  →  验收",
             {"size": 10.3, "bold": True, "color": MINT_DARK, "space_after": 0, "align": WD_ALIGN_PARAGRAPH.CENTER}),
        ],
        padding=(120, 160, 120, 160),
    )


def add_note_box(doc, label, text, fill="FFF4F0", border="F2C3B5"):
    return add_one_cell_box(
        doc,
        fill=fill,
        border=border,
        paragraphs=[
            (label, {"size": 8.8, "bold": True, "color": CORAL_DARK, "space_after": 2}),
            (text, {"size": 9.8, "color": INK, "space_after": 0}),
        ],
        padding=(120, 200, 120, 200),
    )


def add_code_block(doc, text, fill=CODE_FILL, border=LINE_SOFT, font_size=8.5):
    table = doc.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    set_table_no_borders(table)
    cell = table.cell(0, 0)
    cell.width = Cm(16.6)
    table.columns[0].width = Cm(16.6)
    shade_cell(cell, fill)
    # light border around the code block
    set_table_borders(table, color=border, size=4)
    set_cell_margins(cell, 130, 180, 130, 180)
    row_cant_split(table.rows[0])
    cell.text = ""
    p = cell.paragraphs[0]
    p.paragraph_format.space_after = Pt(0)
    p.paragraph_format.line_spacing = 1.24
    lines = text.split("\n")
    for i, line in enumerate(lines):
        r = p.add_run(line)
        set_run_font(r, size=font_size, name=FONT_MONO, eastasia=FONT_BODY,
                     color=INK)
        if i < len(lines) - 1:
            r.add_break()
    return table


def add_data_table(doc, headers, rows, widths_cm, font_size=9.2):
    table = doc.add_table(rows=1 + len(rows), cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    set_table_borders(table, color="DED4C3", size=4)
    for i, width in enumerate(widths_cm):
        table.columns[i].width = Cm(width)
    # header
    for j, h in enumerate(headers):
        cell = table.rows[0].cells[j]
        cell.width = Cm(widths_cm[j])
        shade_cell(cell, INK)
        set_cell_margins(cell, 80, 120, 80, 120)
        cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        p = cell.paragraphs[0]
        p.paragraph_format.space_after = Pt(0)
        p.paragraph_format.line_spacing = 1.15
        r = p.add_run(h)
        set_run_font(r, size=9.0, bold=True, color=WHITE)
    repeat_header(table.rows[0])
    row_cant_split(table.rows[0])
    # body
    for i, row in enumerate(rows, start=1):
        fill = TABLE_ALT if i % 2 == 0 else WHITE
        row_cant_split(table.rows[i])
        for j, value in enumerate(row):
            cell = table.rows[i].cells[j]
            cell.width = Cm(widths_cm[j])
            shade_cell(cell, fill)
            set_cell_margins(cell, 70, 120, 70, 120)
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.28
            r = p.add_run(str(value))
            set_run_font(r, size=font_size, color=INK, bold=(j == 0))
    return table


def add_swatch_table(doc):
    colors = [
        ("奶油纸", "FFF6E6", "第 1 页背景", INK),
        ("墨蓝", "223247", "描边 / 正文", WHITE),
        ("珊瑚橙", "FF6B4A", "答案 / 强调", WHITE),
        ("亮黄", "FFD15C", "高亮 / 徽章", INK),
        ("薄荷绿", "98E0D2", "冰箱 / 分镜", INK),
        ("大象蓝", "9CBBD2", "主角身体", INK),
        ("耳内粉", "F2B1AD", "耳内 / 腮红", INK),
        ("薄荷纸", "F1FBF6", "第 2 页背景", INK),
        ("纸白", "FFFDF7", "卡片 / 气泡", INK),
    ]
    table = doc.add_table(rows=3, cols=3)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    set_table_no_borders(table)
    for idx, (name, hex_color, use, text_color) in enumerate(colors):
        r, c = divmod(idx, 3)
        cell = table.rows[r].cells[c]
        cell.width = Cm(5.53)
        table.columns[c].width = Cm(5.53)
        shade_cell(cell, hex_color)
        set_cell_margins(cell, 150, 150, 150, 150)
        cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        p = cell.paragraphs[0]
        p.paragraph_format.space_after = Pt(0)
        p.paragraph_format.line_spacing = 1.15
        rr = p.add_run(name)
        set_run_font(rr, size=10.2, bold=True, color=text_color)
        rr.add_break()
        rr2 = p.add_run("#" + hex_color)
        set_run_font(rr2, size=8.2, color=text_color)
        rr2.add_break()
        rr3 = p.add_run(use)
        set_run_font(rr3, size=8.2, color=text_color)
    return table


def add_copy_two_col(doc):
    # A side-by-side look at the example copy.
    table = doc.add_table(rows=2, cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    set_table_borders(table, color="DDD1BD", size=4)
    widths = [8.3, 8.3]
    for j, header in enumerate(["第 1 页 · 问题", "第 2 页 · 答案"]):
        table.columns[j].width = Cm(widths[j])
        cell = table.rows[0].cells[j]
        cell.width = Cm(widths[j])
        shade_cell(cell, CORAL if j == 0 else INK)
        set_cell_margins(cell, 80, 140, 80, 140)
        p = cell.paragraphs[0]
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(header)
        set_run_font(r, size=9.5, bold=True, color=WHITE)
    content = [
        [
            ("顶部金句", "智慧就是把大的问题分解成小的子问题。"),
            ("主标题", "把大象关进冰箱，要几步？"),
            ("引导语", "先别翻页，认真数一数。"),
            ("画面", "巨大的小象 + 迷你冰箱 + 头顶“？”"),
        ],
        [
            ("标题", "三步，搞定！"),
            ("规则句", "脑筋急转弯的规矩：只数步骤，不讲物理。"),
            ("三格", "打开冰箱门 / 把大象放进去 / 关上门"),
            ("收尾", "冰箱：我承受了太多……"),
        ],
    ]
    for j in range(2):
        cell = table.rows[1].cells[j]
        cell.width = Cm(widths[j])
        shade_cell(cell, TABLE_ALT if j == 0 else WHITE)
        set_cell_margins(cell, 150, 170, 150, 170)
        cell.vertical_alignment = WD_ALIGN_VERTICAL.TOP
        cell.text = ""
        first = True
        for label, text in content[j]:
            p = cell.paragraphs[0] if first else cell.add_paragraph()
            first = False
            p.paragraph_format.space_after = Pt(5)
            p.paragraph_format.line_spacing = 1.35
            r = p.add_run(label + "：")
            set_run_font(r, size=8.7, bold=True, color=CORAL_DARK if j == 0 else INK_SOFT)
            r = p.add_run(text)
            set_run_font(r, size=8.9, color=INK)
    row_cant_split(table.rows[0])
    row_cant_split(table.rows[1])
    return table


# ---------------------------------------------------------------------------
# Build
# ---------------------------------------------------------------------------
def build():
    doc = make_document()
    doc.core_properties.title = "脑筋急转弯两页图画书 · AI 生成技能说明书"
    doc.core_properties.subject = "AI skill guide for two-page brain-teaser picture books"
    doc.core_properties.author = "DSH"
    doc.core_properties.keywords = "脑筋急转弯, 图画书, AI, 提示词, 技能"

    # ---------------- cover ----------------
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(4)
    r = p.add_run("AI  SKILL  FILE   ·   V1.0")
    set_run_font(r, size=8.8, bold=True, color=CORAL, spacing=1.3)

    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.line_spacing = 0.98
    r = p.add_run("脑筋急转弯两页图画书")
    set_run_font(r, size=29, bold=True, color=INK, name=FONT_HEAD, eastasia=FONT_HEAD)

    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(6)
    r = p.add_run("一个题目，两页成书：第 1 页出题，第 2 页三步拆解 + 幽默收尾")
    set_run_font(r, size=12.0, color=INK_SOFT)

    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(10)
    set_paragraph_bottom_border(p, color=CORAL, size=24, space=0)

    add_body(doc,
             "这是一份可以交给 AI 直接使用的技能说明书。它把一个脑筋急转弯做成两页图画书："
             "先用一个问题勾起好奇，再用三个画面拆解答案，最后让道具替你说出笑点。"
             "它让“把大问题拆成小子问题”不只停在口号里，而是变成看得见的画面。",
             size=10.8, color=INK, space_after=9, line_spacing=1.5)

    add_formula_box(doc)

    # breathing room
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(4)
    p.paragraph_format.space_after = Pt(2)

    if PREVIEW.exists():
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.space_before = Pt(2)
        p.paragraph_format.space_after = Pt(0)
        run = p.add_run()
        run.add_picture(str(PREVIEW), width=Cm(14.4))
        add_caption(doc, "图 1 · 本技能生成的示例：第 1 页问题 / 第 2 页答案")

    # quick-use strip at the bottom of the cover
    add_one_cell_box(
        doc,
        fill="F5F9F7",
        border="D7E8E1",
        paragraphs=[
            ("怎么用", {"size": 8.8, "bold": True, "color": MINT_DARK, "space_after": 2}),
            ("上传本文件或 SKILL.md  →  复制第 05 节总提示词  →  替换 {{题目}}  →  先生成分镜，确认后再出图",
             {"size": 9.4, "color": INK, "space_after": 0}),
        ],
        padding=(110, 170, 110, 170),
    )

    doc.add_page_break()

    # ---------------- 01 ----------------
    add_h1(doc, "01", "技能速览")
    add_body(doc,
             "一句话：第 1 页只让人想翻页，第 2 页把答案拆开、讲清楚、再逗笑。",
             size=10.8, bold=True, space_after=6)

    table_rows = [
        ("技能名称", "脑筋急转弯两页图画书（brain-teaser-picturebook）"),
        ("触发条件", "用户给出一个脑筋急转弯，希望做成“第 1 页问题、第 2 页答案”的图画书"),
        ("输入", "题目（必填）；目标年龄、画风、角色、尺寸（可选）"),
        ("输出", "2 张 PNG + 1 个两页 PDF + 1 份分镜 JSON"),
        ("推荐画幅", "3:4 竖版；2160×2880 px；PDF 7.5×10 英寸"),
        ("适用题目", "答案能自然拆成 3 个连续动作的脑筋急转弯；不适合时换题或改 2–4 格"),
        ("核心原则", "只数步骤，不讲物理；先文案、后画面；中文必须清晰"),
        ("默认风格", "扁平矢量、粗深色描边、奶油纸质感、珊瑚 / 薄荷 / 亮黄"),
    ]
    add_data_table(doc, ["项目", "说明"], table_rows, [3.4, 13.2], font_size=9.0)

    add_h2(doc, "适合，与不太适合")
    add_bullet(doc, "课堂导入、亲子共读、知识类账号、思维训练。",
               bold_prefix="适合：")
    add_bullet(doc, "答案无法自然拆成三步、主要靠谐音或文字梗的题目。不要为了格式硬凑。",
               bold_prefix="不太适合：")

    add_h2(doc, "它为什么能训练思维")
    add_body(doc,
             "它训练的不是背答案，而是“分解问题”：第 2 页把一句话拆成三个动作，"
             "读者会在几秒内看到——复杂的题目，其实可以一步步解决。"
             "顶部金句和页脚都在点题，让“大问题 → 小子问题”变成看得见的结构。",
             size=10.3, space_after=4)

    # ---------------- 02 ----------------
    add_h1(doc, "02", "七步生成流程")
    add_flow_box(doc)
    doc.add_paragraph().paragraph_format.space_after = Pt(2)

    add_h3(doc, "01", "接题：先判断能不能做")
    add_bullet(doc, "确认题目、目标年龄和语言；默认 6–10 岁、中文、温暖幽默。")
    add_bullet(doc, "先写出标准答案，再检查它能否拆成 3 个连续动作。不能的话，建议换题或改用 2–4 格版式，不要硬凑。")

    add_h3(doc, "02", "拆答案：恰好三个动作")
    add_bullet(doc, "每格以动词开头，2–7 个字；三个动作首尾相接。")
    add_bullet(doc, "示例：打开冰箱门 → 把大象放进去 → 关上门。")
    add_bullet(doc, "它们是“动作”，不是“解释”；把原理、背景和数字都拿掉。")

    add_h3(doc, "03", "找笑点：让物理常识下线")
    add_bullet(doc, "公式：比例反差 + 常理失效 + 角色反应。")
    add_bullet(doc, "主体越大、容器越小，越好笑；让冰箱、门、道具长出一张脸。")
    add_bullet(doc, "最后一格要“撑爆”或“变形”，但保持可爱，不低俗、不恐怖。")

    add_h3(doc, "04", "写两页文案")
    add_bullet(doc, "第 1 页：栏目、主标题、引导语、可选金句；绝不出现答案。")
    add_bullet(doc, "第 2 页：标题、规则句、3 个动作标签 + 一句短注解、拟人化收尾、页脚。")
    add_bullet(doc, "主标题不超过两行；每格只讲一件事；收尾只留一句台词。")

    add_h3(doc, "05", "写分镜：先文字，后图片")
    add_bullet(doc, "给每一格写清：谁、在哪里、做什么、什么表情、旁边有什么。")
    add_bullet(doc, "用分镜 JSON 或表格先出草稿，确认后再出图；不要一边画一边改文案。")

    add_h3(doc, "06", "出图：文字一定要“排”出来")
    add_bullet(doc, "首选：让 AI 用代码 / 矢量方式直接绘制并排版，中文最稳。")
    add_bullet(doc, "备选：图像模型只画“无字底图”，再在 Canva / PPT / 代码里加字。")
    add_bullet(doc, "不要让图像模型直接写中文——容易缺字、错字、乱码。")

    add_h3(doc, "07", "验收：先缩到手机大小")
    add_bullet(doc, "3 秒内能读出问题；5 秒内能看懂三步答案；最后一格能让人笑或会心一笑。")
    add_bullet(doc, "检查错字、裁切、页码、角色一致性，再导出 2 张 PNG + 两页 PDF。")

    add_note_box(doc, "建议",
                 "先做 1 个样张，再批量。把角色、色板、页眉页脚固定下来，"
                 "后面每一题只换文案与场景，风格就不会散。")

    # ---------------- 03 ----------------
    add_h1(doc, "03", "版式与视觉规范")
    add_body(doc,
             "下面数值以 720×960 的设计单位计，输出时整体 ×3。你可以按自己的模板微调，"
             "但同一系列内要保持一致。", size=10.3)

    layout_rows = [
        ("画幅", "720×960（3:4 竖版）"),
        ("成品", "2160×2880 px，288 dpi"),
        ("PDF", "2 页，7.5×10 英寸"),
        ("安全边距", "左右 42；正文尽量不贴边；页脚基线 923"),
        ("第 1 页", "标题基线 145 / 218；引导语 257；主体场景 300–850"),
        ("第 2 页", "标题 151；规则句 195；三格 y=216 / 400 / 584，单格 636×174；收尾气泡 778–836"),
        ("三格结构", "左侧标签栏 + 右侧小场景；第三格是笑点；气泡在下方居中"),
    ]
    add_data_table(doc, ["版块", "规格"], layout_rows, [3.1, 13.5], font_size=8.9)

    add_h2(doc, "固定色板")
    add_swatch_table(doc)
    add_caption(doc, "图 2 · 示例使用的色板；可直接取色，也可按系列主题替换")

    add_h2(doc, "字号层级")
    type_rows = [
        ("主标题", "62–64，特粗展示字；2 行以内；关键词高亮"),
        ("答案标题", "64，与主标题同一字体；如“三步，搞定！”"),
        ("栏目 / 页眉", "15.5；可配胶囊底色"),
        ("引导语", "17.5；1–2 行"),
        ("分镜标签", "23.5（3 步两页版）/ 22 或 19.2（多集版），黑体加粗；动词，最多 7 字"),
        ("分镜注解", "与标签同字体，只小一号；常规字重、不加粗；纯黑 #000000；字号必须足够大（如 23.5→22.5、22→21、19.2→18.2）"),
        ("收尾气泡", "19.5，加粗；一句台词"),
        ("页脚", "14；右页脚可放点题句"),
    ]
    add_data_table(doc, ["元素", "字体与字号建议"], type_rows, [3.1, 13.5], font_size=8.9)

    add_note_box(doc, "分镜注解不是小号灰字",
                 "分镜注解与步骤标签同一字体，只比标签小一号；常规字重、不加粗；颜色纯黑 #000000。"
                 "示例：两页样张标签 23.5 / 注解 22.5；3 步页 22 / 21；4 步页 19.2 / 18.2。"
                 "如果一行放不下，优先换行或增加卡片高度，不要把字号缩回 12–14。")

    add_h2(doc, "视觉规则")
    add_bullet(doc, "标题用一套粗圆展示字（如华文琥珀 / 思源黑体 Heavy / 阿里巴巴普惠体 Heavy），正文用一套干净黑体（思源黑体 / Noto Sans SC / 微软雅黑）。示例用华文琥珀；商用发布前请确认字体授权并换成可商用字体。",
               bold_prefix="字体：")
    add_bullet(doc, "统一墨蓝描边，4–5.5 单位；线宽、圆角、阴影全篇一致，不混用风格。",
               bold_prefix="线条：")
    add_bullet(doc, "第 1 页奶油纸色，第 2 页薄荷纸色；可加淡色大圆、点阵、星星，但不要抢标题。",
               bold_prefix="背景：")
    add_bullet(doc, "标题区占上方约 28%；每页只留一个视觉中心；文字不要压在复杂纹理上。",
               bold_prefix="留白：")
    add_bullet(doc, "主角与道具跨格保持同一造型和配色；最后一格可以夸张变形，但保留识别特征。",
               bold_prefix="角色：")
    add_bullet(doc, "文字离页面边缘至少 42；长标题提前换行；不要把字放进角落。",
               bold_prefix="安全区：")
    add_bullet(doc, "分镜注解使用与标签相同的字体，只小一号；常规字重、不加粗；颜色纯黑 #000000。",
               bold_prefix="层级：")
    add_bullet(doc, "代码排版 > 图像模型无字底图 + 后期文字 > 图像模型直接写中文（不推荐）。",
               bold_prefix="文字：")

    # ---------------- 04 ----------------
    add_h1(doc, "04", "文案模板与分镜结构")
    add_body(doc, "所有文案都为“让人一眼看懂、马上能画”服务。下面是可以直接改写的骨架。",
             size=10.3)

    add_h2(doc, "第 1 页 · 问题")
    p1_rows = [
        ("栏目名", "脑筋急转弯"),
        ("主标题", "{反常识问题}？（≤2 行；可把数字或关键词高亮）"),
        ("引导语", "先别翻页，认真数一数。 / 别急着翻页，先猜一猜。"),
        ("顶部金句（可选）", "智慧就是把大的问题分解成小的子问题。"),
        ("画面", "巨大的{主角} + 迷你的{容器} + 一个“？”；不出现答案"),
    ]
    add_data_table(doc, ["位置", "模板"], p1_rows, [3.5, 13.1], font_size=9.0)

    add_h2(doc, "第 2 页 · 答案")
    p2_rows = [
        ("标题", "三步，搞定！ / 答案是：三步！"),
        ("规则句", "脑筋急转弯的规矩：只数步骤，不讲物理。"),
        ("三格", "打开冰箱门 / 把大象放进去 / 关上门"),
        ("分镜注解", "冰箱：请进请进。 / 别问怎么放，先放为敬。 / 咔哒——关门大吉。"),
        ("收尾气泡", "冰箱：我承受了太多……"),
        ("页脚", "把大问题拆成几个子问题"),
    ]
    add_data_table(doc, ["位置", "模板"], p2_rows, [3.5, 13.1], font_size=9.0)

    add_h2(doc, "喜剧收尾的几种写法")
    add_bullet(doc, "冰箱：我承受了太多……")
    add_bullet(doc, "门：我尽力了。")
    add_bullet(doc, "大象：我只是想凉快一下。")
    add_bullet(doc, "物理：我先走了。")
    add_bullet(doc, "这单，我不接。")
    add_body(doc, "原则：一句就好；让道具说人话；不要解释笑话。", size=9.8, color=INK_SOFT)

    add_h2(doc, "分镜 JSON（给 AI 的中间稿）")
    add_code_block(doc, """{
  "id": "brain-teaser-001",
  "question": "……？",
  "page1": {
    "tag": "脑筋急转弯",
    "title": "……？",
    "lead": "……",
    "top_line": "……",
    "visual": "谁 + 在哪 + 做什么 + 什么表情 + 什么符号"
  },
  "page2": {
    "title": "三步，搞定！",
    "rule": "脑筋急转弯的规矩：只数步骤，不讲物理。",
    "steps": [
      {"no": 1, "label": "……", "note": "……", "visual": "……"},
      {"no": 2, "label": "……", "note": "……", "visual": "……"},
      {"no": 3, "label": "……", "note": "……", "visual": "……"}
    ],
    "punchline": "……",
    "footer": "……"
  }
}""")
    add_note_box(doc, "硬规则",
                 "steps 必须恰好 3 项；第 3 步之后不要加解释；分镜通过后再画图。")

    # ---------------- 05 ----------------
    add_h1(doc, "05", "可直接复制的提示词")
    add_body(doc,
             "把下面整段复制给 AI。若工具支持技能文件，可上传随附的 SKILL.md；"
             "若支持代码执行，再追加一句“先交分镜 JSON，确认后生成图片”。",
             size=10.3)
    add_h2(doc, "5.1 总提示词（复制整段）")
    add_code_block(doc, TOTAL_PROMPT, font_size=8.5)

    add_h2(doc, "5.2 无字底图提示词（给图像模型）")
    add_body(doc,
             "图像模型只负责插画，不负责中文。中文字后期用代码 / Canva / PPT 排。"
             "第 1 页和第 2 页分开生成，角色比例和色板更容易保持一致。", size=9.8)
    add_body(doc, "第 1 页 · 问题页底图", size=9.6, bold=True, color=MINT_DARK,
             space_after=2, keep_with_next=True)
    add_code_block(doc, IMAGE_PROMPT_1, font_size=8.5)
    add_body(doc, "第 2 页 · 三格答案页底图", size=9.6, bold=True, color=MINT_DARK,
             space_after=2, keep_with_next=True)
    add_code_block(doc, IMAGE_PROMPT_2, font_size=8.5)
    add_note_box(doc, "不要忘记",
                 "如果图像模型把中文写进画面，字很容易错。请明确写“no text, no letters, no numbers, no watermark”，"
                 "并另外做文字排版。")

    # ---------------- 06 ----------------
    add_h1(doc, "06", "质检清单与常见坑")
    add_body(doc, "先检查“能不能读懂”，再检查“好不好看”。下面 11 项全部打勾再交付。",
             size=10.3)
    checks = [
        "题目没有歧义，目标年龄合适",
        "第 1 页没有出现答案",
        "第 2 页答案正确，三格动作连续",
        "三个标签都以动词开头，且不超过 7 个字",
        "分镜注解与标签同字体、只小一号、常规字重、纯黑",
        "最后一格有明确的视觉笑点",
        "收尾只有一句，不解释笑话",
        "中文无错字、缺字、乱码、截断",
        "角色、道具、字体、颜色跨页一致",
        "第 1 页与第 2 页页眉/页脚一致",
        "已导出 2 张 PNG + 1 个两页 PDF",
    ]
    for item in checks:
        p = doc.add_paragraph()
        p.paragraph_format.left_indent = Cm(0.2)
        p.paragraph_format.space_after = Pt(1.5)
        p.paragraph_format.line_spacing = 1.25
        r = p.add_run("□  ")
        set_run_font(r, size=10.5, color=CORAL, bold=True)
        r = p.add_run(item)
        set_run_font(r, size=10.2, color=INK)

    add_h2(doc, "验收三问")
    add_one_cell_box(
        doc,
        fill="FFF8EA",
        border="F0D39B",
        paragraphs=[
            ("3 秒：能读出问题吗？    5 秒：能看懂三步答案吗？    1 次：能让人笑或会心一笑吗？",
             {"size": 10.2, "bold": True, "color": INK, "space_after": 0,
              "align": WD_ALIGN_PARAGRAPH.CENTER}),
        ],
        padding=(130, 180, 130, 180),
    )

    add_h2(doc, "常见坑")
    pit_rows = [
        ("画面里有乱码中文", "文字由代码 / 排版层生成；图像模型只做无字底图"),
        ("三格像三张无关的图", "固定同一角色、道具、配色和视角；角色先定稿"),
        ("答案硬凑三步", "换题；或明确改用 2–4 格版式，不要硬塞"),
        ("标题超过两行 / 字号太小", "删字、换行；主标题 62–64；正文不小于 14（设计单位）"),
        ("分镜注解又小又灰", "同字体、只小一号、常规字重、纯黑 #000000；优先换行或加高卡片"),
        ("笑点靠解释", "删掉解释，用最后一格的画面 + 一句台词"),
        ("每页都在抢注意力", "每页只留一个视觉中心；装饰退后"),
        ("商用字体 / 素材不明", "使用可商用字体和原创插画，保留授权记录"),
    ]
    add_data_table(doc, ["现象", "修正"], pit_rows, [5.2, 11.4], font_size=9.0)

    # ---------------- 07 ----------------
    add_h1(doc, "07", "示例拆解：把大象关进冰箱")
    add_body(doc, "用同一套技能生成的两页，文案和视觉是这样配合的。", size=10.3)
    add_copy_two_col(doc)

    add_h2(doc, "为什么这组有效")
    add_bullet(doc, "大象巨大、冰箱迷你，大小反差一眼可见。", bold_prefix="比例反差：")
    add_bullet(doc, "三格就是三个动作，读者能看到“大问题被拆成小问题”。",
               bold_prefix="视觉化分解：")
    add_bullet(doc, "冰箱有脸、会流汗，最后还被撑圆；“我承受了太多”替读者说出吐槽。",
               bold_prefix="拟人化：")
    add_bullet(doc, "顶部金句讲“分解”，页脚讲“子问题”，与答案页的三格互相呼应。",
               bold_prefix="首尾呼应：")

    # ---------------- 08 ----------------
    add_h1(doc, "08", "批量使用与交付包")
    add_body(doc,
             "一个题目就是一个文件夹。角色、色板、页眉页脚先定稿，后面批量换题时只换文案和场景。",
             size=10.3)
    add_code_block(doc, """brain-teaser-001/
  00_preview.png        # 两页连排，用于快速分享
  01_question.png       # 第 1 页，2160×2880
  02_answer.png         # 第 2 页，2160×2880
  brain-teaser-001.pdf  # 两页，7.5×10 in
  storyboard.json       # 分镜与文案，便于二次修改""")

    add_h2(doc, "批量工作流")
    add_bullet(doc, "维护一份题目清单；每题只填一行“题目 + 答案 + 笑点”。")
    add_bullet(doc, "固定同一个主角、同一个容器、同一套色板；页数从 01 开始编号。")
    add_bullet(doc, "先用一个样张确认字体、字号、留白；再批量生成。")
    add_bullet(doc, "最后统一做质检：中文、三步、笑点、两页 PDF、缩略图可读性。")
    add_bullet(doc, "系列化可以复用同一世界观，例如“大象还在冰箱里”作为下一题的钩子。")

    add_h2(doc, "本示例的交付文件")
    add_body(doc,
             "与本技能文档同级的示例文件夹中，包含两页独立 PNG、两页 PDF 和连排预览；"
             "可直接打印、投屏，或作为 AI 的参考样张。", size=9.8)

    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(14)
    p.paragraph_format.space_after = Pt(0)
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p.add_run("先拆问题，再画画面；先让人看懂，再让人笑。")
    set_run_font(r, size=12, bold=True, color=CORAL_DARK)

    # ---------------- header / footer ----------------
    section = doc.sections[0]
    # blank first-page header/footer
    section.first_page_header.is_linked_to_previous = False
    section.first_page_footer.is_linked_to_previous = False
    section.first_page_header.paragraphs[0].text = ""
    section.first_page_footer.paragraphs[0].text = ""

    header = section.header
    header.is_linked_to_previous = False
    hp = header.paragraphs[0]
    hp.text = ""
    hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    hp.paragraph_format.space_after = Pt(0)
    r = hp.add_run("AI SKILL FILE  ·  脑筋急转弯两页图画书")
    set_run_font(r, size=8.2, color=INK_SOFT, spacing=0.4)
    set_paragraph_bottom_border(hp, color="E7D8BE", size=6, space=3)

    footer = section.footer
    footer.is_linked_to_previous = False
    fp = footer.paragraphs[0]
    fp.text = ""
    fp.paragraph_format.space_after = Pt(0)
    fp.paragraph_format.tab_stops.add_tab_stop(Cm(16.6), WD_TAB_ALIGNMENT.RIGHT)
    r = fp.add_run("脑筋急转弯两页图画书 · 技能说明书")
    set_run_font(r, size=8.0, color=INK_SOFT)
    fp.add_run("\t")
    r = fp.add_run("第 ")
    set_run_font(r, size=8.0, color=INK_SOFT)
    add_page_field(fp, "PAGE")
    r = fp.add_run(" 页 / 共 ")
    set_run_font(r, size=8.0, color=INK_SOFT)
    add_page_field(fp, "NUMPAGES")
    r = fp.add_run(" 页")
    set_run_font(r, size=8.0, color=INK_SOFT)

    doc.save(OUT_DOCX)
    print("saved", OUT_DOCX)


if __name__ == "__main__":
    build()
