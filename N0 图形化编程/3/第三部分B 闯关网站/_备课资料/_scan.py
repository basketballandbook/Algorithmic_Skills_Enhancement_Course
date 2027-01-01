# -*- coding: utf-8 -*-
"""扫描素材2 / 素材3 里所有 .sb3：大小、角色数、积木数、mtime（只读）"""
import zipfile, json, os, io, datetime

ROOTS = [
    r"F:\python class\正式课程\N0 图形化编程3\素材2",
    r"F:\python class\正式课程\N0 图形化编程3\素材3",
]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "_sb3_stat.txt")


def stat(path):
    z = zipfile.ZipFile(path)
    pj = json.loads(z.read("project.json").decode("utf-8"))
    sprites = [t["name"] for t in pj["targets"] if not t.get("isStage")]
    blocks = 0
    scripts = 0
    for t in pj["targets"]:
        for k, b in t["blocks"].items():
            if isinstance(b, dict) and not b.get("shadow"):
                blocks += 1
                if b.get("topLevel"):
                    scripts += 1
    mt = datetime.datetime.fromtimestamp(os.path.getmtime(path)).strftime("%Y-%m-%d %H:%M:%S")
    return {
        "size": os.path.getsize(path),
        "sprites": len(sprites),
        "names": sprites,
        "blocks": blocks,
        "scripts": scripts,
        "mtime": mt,
    }


rows = []
for root in ROOTS:
    for f in sorted(os.listdir(root)):
        if not f.lower().endswith(".sb3"):
            continue
        p = os.path.join(root, f)
        try:
            s = stat(p)
            rows.append((root, f, s))
        except Exception as e:
            rows.append((root, f, {"err": str(e)}))

lines = []
for root, f, s in rows:
    tag = "素材2" if "素材2" in root else "素材3"
    if "err" in s:
        lines.append("%s\t%s\t读不出：%s" % (tag, f, s["err"]))
        continue
    lines.append("%s\t%s\t%.2f MB\t角色 %d（%s）\t积木 %d（顶层脚本 %d）\t%s" % (
        tag, f, s["size"] / 1048576.0, s["sprites"], "、".join(s["names"]),
        s["blocks"], s["scripts"], s["mtime"]))
txt = "\n".join(lines)
io.open(OUT, "w", encoding="utf-8").write(txt)
print(txt)
