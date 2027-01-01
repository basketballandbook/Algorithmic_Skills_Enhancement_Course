# -*- coding: utf-8 -*-
"""_checkq.py —— 算法题答案体检：字段齐不齐 + 每条 sol 真跑一遍不报错。

用法：
    python _checkq.py 1                 # 检查已合入的母本 stagesprobs/src/1.json
    python _checkq.py 2 --shard s2-61-80.json   # 检查子代理刚交付的分片
    python _checkq.py 1 --show 88 89    # 顺便把这几条的 stdout 打出来（人工对样例用）

规则（按用户确认的口径）：
  · 只要求答案能跑通、不报错，不存 expect、不做输出比对；
  · 但会把真实 stdout 打出来，写题时必须照抄真实输出，不许手编数字。
"""
import io
import json
import os
import sys
import contextlib
import traceback

HERE = os.path.dirname(os.path.abspath(__file__))
FIELDS = ['t', 'q', 'io', 'sol', 'why']


def run_sol(src):
    """在当前进程内跑答案，返回 (stdout, 异常文本)。不 spawn 子进程。"""
    buf = io.StringIO()
    env = {'__name__': '__main__'}
    try:
        with contextlib.redirect_stdout(buf):
            exec(compile(src, '<sol>', 'exec'), env)
    except Exception:
        return None, traceback.format_exc(limit=3)
    return buf.getvalue(), None


def main():
    args = sys.argv[1:]
    if not args:
        print('用法: python _checkq.py {环节号} [--shard 文件名] [--show 号 号 ...]')
        return 2
    stage = args[0]
    shard = None
    if '--shard' in args:
        shard = args[args.index('--shard') + 1]
    show = []
    if '--show' in args:
        i = args.index('--show') + 1
        while i < len(args) and args[i].isdigit():
            show.append(args[i])
            i += 1

    if shard:
        path = os.path.join(HERE, 'stagesprobs', 'shards', shard)
    else:
        path = os.path.join(HERE, 'stagesprobs', 'src', stage + '.json')
    if not os.path.exists(path):
        print('找不到文件: ' + path)
        return 2
    with open(path, encoding='utf-8') as f:
        probs = json.load(f)

    nums = sorted(probs, key=lambda x: int(x))
    problems = []
    for k in nums:
        p = probs[k]
        for fld in FIELDS:
            if not isinstance(p.get(fld), str) or not p.get(fld).strip():
                problems.append('#%s 字段 %s 缺失或为空' % (k, fld))
        if p.get('expect') is not None:
            problems.append('#%s 不应有 expect 字段' % k)
        if 'print(' not in (p.get('sol') or ''):
            problems.append('#%s 答案里没有 print' % k)

    run_fail = 0
    for k in nums:
        out, err = run_sol(probs[k].get('sol', ''))
        if err:
            run_fail += 1
            last = [l for l in err.strip().splitlines() if l.strip()][-1]
            problems.append('#%s 运行报错: %s' % (k, last.strip()[:160]))
        elif k in show or (stage in show):
            print('--- #%s %s ---\n%s' % (k, probs[k].get('t', ''), out.rstrip()))

    print('环节%s%s：共 %d 条，运行失败 %d，字段问题 %d'
          % (stage, ('（分片 %s）' % shard) if shard else '', len(nums), run_fail,
             len(problems) - run_fail))
    for p in problems[:60]:
        print('  ' + p)
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
