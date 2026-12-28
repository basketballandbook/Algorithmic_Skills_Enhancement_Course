# ===== 89 来源加权：采样概率 ∝ 可信度权重，再加单来源上限 =====

def weight_share(sources, cap=0.3):
    # 原始概率 ∝ 权重 × 该来源条数（量大的来源本来就有优势）
    raw = {s: sources[s]['w'] * sources[s]['n'] for s in sources}
    total = sum(raw.values())
    share = {s: raw[s] / total for s in sources}

    # 单来源占比超过上限的，先砍到 cap，剩下的份额按其它来源的相对权重再分一轮
    over = [s for s in share if share[s] > cap]
    if over:
        locked = {s: cap for s in over}
        rest = 1 - cap * len(over)
        others = [s for s in share if s not in locked]
        tw = sum(raw[s] for s in others)
        for s in others:
            locked[s] = rest * raw[s] / tw if tw else 0.0
        share = locked
    return share


def plan(sources, budget, cap=0.3):
    share = weight_share(sources, cap)
    # 概率转条数：先向下取整，差额按小数部分补足
    quota = {s: share[s] * budget for s in sources}
    got = {s: int(quota[s]) for s in sources}
    left = budget - sum(got.values())
    order = sorted(sources, key=lambda s: (-(quota[s] - int(quota[s])), s))
    for s in order[:left]:
        got[s] += 1
    return got, share


sources = {
    '政府站':   {'n': 12000, 'w': 1.0},
    '行业媒体': {'n': 9000,  'w': 0.7},
    '论坛':     {'n': 30000, 'w': 0.2},
    '采集站':   {'n': 50000, 'w': 0.05},
}
total_n = sum(v['n'] for v in sources.values())

print('--- 样例① 加权后抽 10000 条（单来源占比上限 30%）---')
got, share = plan(sources, 10000)
for s in sources:
    print('  %-5s 原始占比 %.3f → 加权占比 %.4f → 抽 %d 条'
          % (s, sources[s]['n'] / total_n, share[s], got[s]))

print()
print('--- 样例② 采集站权重从 0.05 提到 0.5：权重一改，配比立刻不同 ---')
sources2 = {k: dict(v) for k, v in sources.items()}
sources2['采集站']['w'] = 0.5
got2, share2 = plan(sources2, 10000)
print('  采集站 加权占比 %.4f → 抽 %d 条（原来是 %d 条）'
      % (share2['采集站'], got2['采集站'], got['采集站']))
