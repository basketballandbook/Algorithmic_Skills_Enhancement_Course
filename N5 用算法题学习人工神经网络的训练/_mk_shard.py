# -*- coding: utf-8 -*-
"""_mk_shard.py —— 手写题的分片组装器（sol 从独立 .py 读，避免转义出错）

用法：
    python _mk_shard.py 1 88-100
读取：
    _qa/meta_s{环节}.py   —— 含 META = {"88": dict(t=.., q=.., io=.., why=..), ...}
    _qa/sol_{技巧号}.py   —— 答案代码
写出：
    stagesprobs/shards/s{环节}-{起}-{止}.json
"""
import importlib
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def main():
    stage, rng = sys.argv[1], sys.argv[2]
    sys.path.insert(0, os.path.join(HERE, '_qa'))
    mod = importlib.import_module('meta_s%s' % stage)
    meta = mod.META

    out = {}
    for no in sorted(meta, key=int):
        sol_path = os.path.join(HERE, '_qa', 'sol_%s.py' % no)
        with open(sol_path, encoding='utf-8') as f:
            sol = f.read().rstrip('\n') + '\n'
        m = meta[no]
        out[no] = {'t': m['t'], 'q': m['q'], 'io': m['io'], 'sol': sol, 'why': m['why']}

    path = os.path.join(HERE, 'stagesprobs', 'shards', 's%s-%s.json' % (stage, rng))
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print('写出分片 %s：%d 条（#%s–#%s）' % (os.path.basename(path), len(out),
                                          min(out, key=int), max(out, key=int)))


if __name__ == '__main__':
    main()
