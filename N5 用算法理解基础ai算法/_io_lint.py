# -*- coding: utf-8 -*-
"""_io_lint.py —— 抽查：io 里的数字到底有没有出现在答案的真实 stdout 里。

不是硬门槛（用户确认只要求能跑通），而是用来发现「样例是编的」的题：
某条题 io 里所有数字都与 stdout 无交集 → 高度可疑，值得人工看一眼。

用法：
    python _io_lint.py {环节} {分片或空}
    python _io_lint.py 2                 # 检查 src/2.json
    python _io_lint.py 2 s2-61-80.json   # 检查某个分片
"""
import io as _io
import json
import os
import re
import sys
import contextlib

HERE = os.path.dirname(os.path.abspath(__file__))
NUM = re.compile(r'-?\d+(?:\.\d+)?')


def run(src):
    buf = _io.StringIO()
    try:
        with contextlib.redirect_stdout(buf):
            exec(compile(src, '<sol>', 'exec'), {'__name__': '__main__'})
    except Exception:
        return ''
    return buf.getvalue()


def nums(text):
    out = set()
    for t in NUM.findall(text or ''):
        try:
            out.add(round(float(t), 4))
        except ValueError:
            pass
    return out


def main():
    stage = sys.argv[1]
    shard = sys.argv[2] if len(sys.argv) > 2 else None
    path = (os.path.join(HERE, 'stagesprobs', 'shards', shard) if shard
            else os.path.join(HERE, 'stagesprobs', 'src', stage + '.json'))
    with open(path, encoding='utf-8') as f:
        probs = json.load(f)

    weak = []
    for k in sorted(probs, key=int):
        p = probs[k]
        out = nums(run(p.get('sol', '')))
        sample = nums(p.get('io', ''))
        hit = len(out & sample)
        if sample and hit == 0:
            weak.append((k, p.get('t', ''), len(sample), len(out)))
    print('检查 %d 条：io 数字与 stdout 完全无交集的 %d 条' % (len(probs), len(weak)))
    for k, t, ns, nout in weak:
        print('  #%s %s（io 有 %d 个数字，stdout 有 %d 个，无一重合）' % (k, t, ns, nout))
    return 0


if __name__ == '__main__':
    sys.exit(main())
