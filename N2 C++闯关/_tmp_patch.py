# -*- coding: utf-8 -*-
import io
p = r"F:\python class\正式课程\N2 C++闯关\_tmp_bridge.js"
s = io.open(p, encoding="utf-8").read()
s = s.replace("const P = ctx.PROBLEM;", "const P = vm.runInContext('PROBLEM', ctx);")
s = s.replace("const Q = ctx.QUEST;",
              "const Q = vm.runInContext('typeof QUEST !== \\'undefined\\' ? QUEST : null', ctx);")
s = s.replace("  ctx.gotoPhase ? ctx.gotoPhase('bridge') : null;\n", "")
io.open(p, "w", encoding="utf-8", newline="\n").write(s)
print("ok")
