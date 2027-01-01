# -*- coding: utf-8 -*-
"""把 .sb3 里的积木脚本还原成中文伪代码（只读，用来备课时核对真实脚本）
   本文件的 ROOT / picks 已按 图形化编程4（素材2 鱼缸系列 + 素材3 运动的小球）改好
"""
import zipfile, json, os, io

ROOTS = {
    "2": r"F:\python class\正式课程\N0 图形化编程3\素材2",
    "3": r"F:\python class\正式课程\N0 图形化编程3\素材3",
}
OUT = r"F:\python class\正式课程\N0 图形化编程3\图形化编程4闯关网站\_备课资料\_sb3_scripts.txt"

CN = {
    "event_whenflagclicked": "当绿旗被点击",
    "event_whenkeypressed": "当按下 [{KEY}] 键",
    "event_whenthisspriteclicked": "当角色被点击",
    "event_whenbroadcastreceived": "当接收到 [{MSG}]",
    "event_broadcast": "广播 [{MSG}]",
    "event_broadcastandwait": "广播 [{MSG}] 并等待",
    "control_forever": "重复执行",
    "control_repeat": "重复执行 {TIMES} 次",
    "control_repeat_until": "重复执行直到 <{COND}>",
    "control_if": "如果 <{COND}> 那么",
    "control_if_else": "如果 <{COND}> 那么 … 否则",
    "control_wait": "等待 {DUR} 秒",
    "control_wait_until": "等待直到 <{COND}>",
    "control_stop": "停止 [{OPT}]",
    "control_create_clone_of": "克隆 [{CLONE}]",
    "control_start_as_clone": "当作为克隆体启动时",
    "control_delete_this_clone": "删除此克隆体",
    "motion_movesteps": "移动 {STEPS} 步",
    "motion_turnright": "右转 {DEG} 度",
    "motion_turnleft": "左转 {DEG} 度",
    "motion_goto": "移到 [{B}]",
    "motion_gotoxy": "移到 x: {X} y: {Y}",
    "motion_glidesecstoxy": "在 {SECS} 秒内滑行到 x: {X} y: {Y}",
    "motion_glideto": "在 {SECS} 秒内滑行到 [{B}]",
    "motion_pointindirection": "面向 {DIR} 方向",
    "motion_pointtowards": "面向 [{TOWARDS}]",
    "motion_changexby": "将 x 坐标增加 {DX}",
    "motion_setx": "将 x 坐标设为 {X}",
    "motion_changeyby": "将 y 坐标增加 {DY}",
    "motion_sety": "将 y 坐标设为 {Y}",
    "motion_ifonedgebounce": "碰到边缘就反弹",
    "looks_sayforsecs": "说「{MSG}」{SECS} 秒",
    "looks_say": "说「{MSG}」",
    "looks_thinkforsecs": "思考「{MSG}」{SECS} 秒",
    "looks_think": "思考「{MSG}」",
    "looks_show": "显示",
    "looks_hide": "隐藏",
    "looks_switchcostumeto": "换成 [{COSTUME}] 造型",
    "looks_nextcostume": "下一个造型",
    "looks_setsizeto": "将大小设为 {SIZE}",
    "looks_changesizeby": "将大小增加 {SIZE}",
    "looks_changeeffectby": "将 [{EFFECT}] 特效增加 {VALUE}",
    "looks_seteffectto": "将 [{EFFECT}] 特效设为 {VALUE}",
    "looks_gotofrontback": "移到 [{LAYER}]",
    "looks_goforwardbackward": "前移 {NUM} 层",
    "looks_cleargraphiceffects": "清除图形特效",
    "sensing_touchingobject": "碰到 [{OBJ}]？",
    "sensing_touchingcolor": "碰到颜色 {COLOR}？",
    "sensing_coloristouchingcolor": "{COLOR} 碰到 {COLOR2}？",
    "sensing_keypressed": "按下 [{KEY}] 键？",
    "sensing_mousedown": "按下鼠标？",
    "sensing_mousex": "鼠标的 x 坐标",
    "sensing_mousey": "鼠标的 y 坐标",
    "sensing_askandwait": "询问「{MSG}」并等待",
    "sensing_answer": "回答",
    "sensing_distanceto": "到 [{OBJ}] 的距离",
    "sensing_timer": "计时器",
    "sensing_resettimer": "计时器归零",
    "data_setvariableto": "将 [{VAR}] 设为 {VALUE}",
    "data_changevariableby": "将 [{VAR}] 增加 {VALUE}",
    "data_showvariable": "显示变量 [{VAR}]",
    "data_hidevariable": "隐藏变量 [{VAR}]",
    "operator_add": "({A} + {B})",
    "operator_subtract": "({A} - {B})",
    "operator_multiply": "({A} × {B})",
    "operator_divide": "({A} ÷ {B})",
    "operator_random": "在 {A} 到 {B} 之间取随机数",
    "operator_gt": "<{A} > {B}>",
    "operator_lt": "<{A} < {B}>",
    "operator_equals": "<{A} = {B}>",
    "operator_and": "<{A} 且 {B}>",
    "operator_or": "<{A} 或 {B}>",
    "operator_not": "<不成立 {A}>",
    "operator_mod": "({A} 除以 {B} 的余数)",
    "operator_round": "({A} 四舍五入)",
    "operator_join": "连接 {MSG} {SECS}",
    "operator_letter_of": "{A} 的第 {B} 个字符",
    "operator_length": "{A} 的字符数",
    "pen_clear": "全部擦除",
    "pen_penDown": "落笔",
    "pen_penUp": "抬笔",
    "pen_stamp": "图章",
    "pen_setPenSizeTo": "将笔的粗细设为 {SIZE}",
    "pen_setPenColorToColor": "将笔的颜色设为 {COLOR}",
    "sound_play": "播放声音 [{SOUND}] 等待播完",
    "sound_playuntildone": "播放声音 [{SOUND}] 等待播完",
    "data_addtolist": "将 {ITEM} 加入列表 [{LIST}]",
    "data_deletealloflist": "删除列表 [{LIST}] 的全部项目",
    "data_itemoflist": "列表 [{LIST}] 的第 {I} 项",
    "data_listlength": "列表 [{LIST}] 的长度",
    "data_showlist": "显示列表 [{LIST}]",
    "data_hidelist": "隐藏列表 [{LIST}]",
    "data_replaceitemoflist": "将列表 [{LIST}] 的第 {I} 项替换为 {ITEM}",
    "data_deleteoflist": "删除列表 [{LIST}] 的第 {I} 项",
    "sensing_of": "[{OBJ}] 的 [{PROP}]",
    "procedures_call": "调用自定义积木「{PROC}」",
    "procedures_definition": "定义自定义积木",
    "motion_xposition": "(x 坐标)",
    "motion_yposition": "(y 坐标)",
    "motion_direction": "(方向)",
    "looks_size": "(大小)",
    "looks_costumenumbername": "(造型编号)",
    "motion_setrotationstyle": "将旋转方式设为 [{STYLE}]",
}

MENU = {"_mouse_": "鼠标指针", "_random_": "随机位置", "_myself_": "自己", "_edge_": "舞台边缘"}
LAYER = {"front": "最前面", "back": "最后面", "forward": "前面", "backward": "后面"}
STOP = {"all": "全部", "this script": "这个脚本", "other scripts in sprite": "该角色的其他脚本"}
KEY = {"right arrow": "右移 →", "left arrow": "左移 ←", "up arrow": "上移 ↑",
       "down arrow": "下移 ↓", "space": "空格", "any": "任意"}
EFFECT = {"COLOR": "颜色", "GHOST": "虚像", "SIZE": "大小", "BRIGHTNESS": "亮度",
          "PIXELATE": "像素化", "FISHEYE": "鱼眼", "WHIRL": "漩涡", "MOSAIC": "马赛克"}

FIELDMAP = {
    "VARIABLE": "VAR", "LIST": "LIST", "KEY_OPTION": "KEY", "STOP_OPTION": "OPT",
    "FRONT_BACK": "LAYER", "BROADCAST_OPTION": "MSG", "EFFECT": "EFFECT",
    "COSTUME": "COSTUME", "TO": "TO", "TOWARDS": "TOWARDS", "CLONE_OPTION": "CLONE",
    "PROPERTY": "PROP", "OBJECT": "OBJ", "COSTUME_NAME": "COSTUME", "SOUND_MENU": "SOUND",
    "VARIABLE_NAME": "VAR", "LIST_NAME": "LIST",
}
INMAP = {
    "CONDITION": "COND", "CONDITION2": "COND2", "MESSAGE": "MSG", "SECS": "SECS",
    "DURATION": "DUR", "STEPS": "STEPS", "DEGREES": "DEG", "TIMES": "TIMES",
    "SIZE": "SIZE", "VALUE": "VALUE", "ITEM": "ITEM", "INDEX": "I", "FROM": "A",
    "TO": "B", "NUM1": "A", "NUM2": "B", "OPERAND1": "A", "OPERAND2": "B",
    "CLONE_OPTION": "CLONE", "COSTUME": "COSTUME", "COLOR": "COLOR",
    "COLOR2": "COLOR2", "COLOR1": "COLOR", "KEY_OPTION": "KEY", "TOWARDS": "TOWARDS",
    "TOUCHINGOBJECTMENU": "OBJ", "DISTANCETOMENU": "OBJ", "BROADCAST_INPUT": "MSG",
    "X": "X", "Y": "Y", "DX": "DX", "DY": "DY", "DIRECTION": "DIR", "PROPERTY": "PROP",
    "OBJECT": "OBJ", "STRING1": "MSG", "STRING2": "SECS", "LETTER": "B",
    "COSTUME_NAME": "COSTUME", "SOUND_MENU": "SOUND", "CHANGE": "SIZE", "QUESTION": "MSG",
}


class Decomp:
    def __init__(self, blocks):
        self.blocks = blocks

    def val(self, inp):
        if not inp:
            return ""
        v = inp[1] if len(inp) > 1 else None
        if v is None:
            return ""
        if isinstance(v, list):
            return str(v[1])
        if isinstance(v, str):
            b = self.blocks.get(v)
            if isinstance(b, dict):
                return self.render(b)
            return ""
        return str(v)

    def render(self, b):
        op = b.get("opcode", "?")
        if op.endswith("_menu") or op in ("looks_costume", "looks_backdrops", "sound_sounds_menu",
                                          "sensing_keyoptions", "control_create_clone_of_menu",
                                          "motion_goto_menu", "motion_glideto_menu",
                                          "motion_pointtowards_menu", "event_broadcast_menu",
                                          "sensing_touchingobjectmenu", "sensing_distancetomenu"):
            f = b.get("fields", {})
            for k, v in f.items():
                s = str(v[0])
                s = MENU.get(s, s)
                if k == "KEY_OPTION":
                    s = KEY.get(s, s)
                return s
            return op
        kw = {}
        for fname, fv in b.get("fields", {}).items():
            key = FIELDMAP.get(fname, fname)
            s = str(fv[0])
            if fname == "FRONT_BACK":
                s = LAYER.get(s, s)
            elif fname == "STOP_OPTION":
                s = STOP.get(s, s)
            elif fname == "KEY_OPTION":
                s = KEY.get(s, s)
            elif fname == "EFFECT":
                s = EFFECT.get(s, s)
            elif fname in ("VARIABLE", "LIST") and isinstance(fv[0], list):
                s = str(fv[0][0]) if fv[0] else ""
            kw[key] = s
        for iname, inp in b.get("inputs", {}).items():
            if iname.startswith("SUBSTACK"):
                continue
            key = INMAP.get(iname, iname)
            if key == "KEY":
                s = self.val(inp)
                kw[key] = KEY.get(s, s)
            else:
                kw[key] = self.val(inp)
        if op == "procedures_call":
            mut = b.get("mutation", {})
            kw["PROC"] = mut.get("proccode", "?").replace("%s", "□")
        tpl = CN.get(op, "[" + op + "]")
        try:
            return tpl.format_map(_Safe(kw))
        except Exception:
            return tpl + " " + json.dumps(kw, ensure_ascii=False)


class _Safe(dict):
    def __missing__(self, k):
        return "…"


def dump_project(path):
    pj = json.loads(zipfile.ZipFile(path).read("project.json").decode("utf-8"))
    lines = []
    for t in pj["targets"]:
        blocks = t["blocks"]
        d = Decomp(blocks)
        roots = [k for k, b in blocks.items()
                 if isinstance(b, dict) and b.get("topLevel") and not b.get("shadow")]
        if not roots:
            continue
        name = "舞台" if t.get("isStage") else t["name"]
        lines.append("\n## %s ｜造型: %s%s" % (
            name,
            ",".join(c["name"] for c in t["costumes"]),
            (" ｜变量: " + ", ".join("%s=%s" % (v[0], v[1]) for v in t["variables"].values()))
            if t["variables"] else ""))
        for r in roots:
            stack(r, 0, lines, blocks, d)
    return lines


def stack(id_, depth, out, blocks, d):
    while id_ and id_ in blocks:
        b = blocks[id_]
        if not isinstance(b, dict):
            break
        out.append("  " * depth + d.render(b))
        for sub in ("SUBSTACK", "SUBSTACK2"):
            inp = b.get("inputs", {}).get(sub)
            if inp and isinstance(inp[1], str) and inp[1] in blocks:
                if sub == "SUBSTACK2":
                    out.append("  " * depth + "否则")
                stack(inp[1], depth + 1, out, blocks, d)
        id_ = b.get("next")


def main():
    # 每个阶段挑「最后、最完整」的那一版（对比见 _sb3_scan.txt）
    picks = [
        ("2", "鱼缸1", "中国探月11.1 鱼缸1.sb3"),
        ("2", "鱼缸2", "中国探月11.1 鱼缸2.sb3"),
        ("2", "鱼缸3 声音", "中国探月11.1 鱼缸3 声音 .sb3"),
        ("2", "鱼缸4 两个小球", "中国探月11.1 鱼缸4 两个小球bk.sb3"),
        ("2", "鱼缸5 多个小鱼", "中国探月11.1 鱼缸5 多个小鱼bk.sb3"),
        ("2", "鱼缸6.5 移动的海带", "中国探月11.1 鱼缸6.5  移动的海带 克隆体 遮挡效果 .sb3"),
        ("2", "鱼缸7 气泡", "中国探月11.1 鱼缸7 气泡 移动的海带 克隆体 遮挡效果 .sb3"),
        ("2", "鱼缸8 鲨鱼", "中国探月11.1 鱼缸8 鲨鱼 .sb3"),
        ("3", "小球6 运动的小球", "中国探月11.1 6 运动的小球 .sb3"),
        ("3", "小球7 固定高度", "中国探月11.1 7 运动的小球 固定高度 .sb3"),
        ("3", "小球8 表示数字", "中国探月11.1 8 运动的小球 表示数字 .sb3"),
    ]
    parts = []
    for n, (src, label, fname) in enumerate(picks, 1):
        f = os.path.join(ROOTS[src], fname)
        parts.append("\n" + "#" * 72)
        parts.append("# 第 %d 个作品 · %s · %s" % (n, label, fname.replace(".sb3", "")))
        parts.extend(dump_project(f))
    txt = "\n".join(parts)
    io.open(OUT, "w", encoding="utf-8").write(txt)
    print("ok", len(txt))


main()
