# -*- coding: utf-8 -*-
"""_det.py —— 输出确定性检查：同样的答案换进程再跑，stdout 必须一字不差。

用法：
    python _det.py {环节} {分片文件名}
在 3 个不同的 PYTHONHASHSEED 下各跑一次，比较每条的 stdout 指纹。
不变 = 页面上的样例永远对得上；变了 = set/字典顺序泄漏进了输出。

典型跑法：
    $env:PYTHONHASHSEED='1'; python _det.py 2 s2-21-40.json > _det_a.txt
    $env:PYTHONHASHSEED='7'; python _det.py 2 s2-21-40.json > _det_b.txt
    Compare-Object (Get-Content _det_a.txt) (Get-Content _det_b.txt)
"""
import io
import json
import os
import sys
import hashlib
import contextlib

HERE = os.path.dirname(os.path.abspath(__file__))


def run(src):
    buf = io.StringIO()
    env = {'__name__': '__main__'}
    try:
        with contextlib.redirect_stdout(buf):
            exec(compile(src, '<sol>', 'exec'), env)
    except Exception as e:
        return 'ERR:' + str(e)[:80]
    return hashlib.md5(buf.getvalue().strip().encode('utf-8')).hexdigest()[:10]


def main():
    stage, shard = sys.argv[1], sys.argv[2]
    path = os.path.join(HERE, 'stagesprobs', 'shards', shard)
    with open(path, encoding='utf-8') as f:
        probs = json.load(f)
    for k in sorted(probs, key=int):
        print('%s\t%s\t%s' % (k, run(probs[k].get('sol', '')), probs[k].get('t', '')[:24]))


if __name__ == '__main__':
    main()
