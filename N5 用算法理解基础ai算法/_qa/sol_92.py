# ===== 92 噪声源隔离：把可疑来源单独开实验，显著才采纳 =====

# 每个混入比例跑 3 个随机种子，记录验证集分数
EXP = {
    0.00: [81.2, 81.5, 80.9],   # 基线：完全不混
    0.05: [81.8, 81.6, 82.0],   # 混 5%
    0.10: [80.4, 80.1, 80.6],   # 混 10%
}


def stat(xs):
    # 均值 + 总体标准差：种子之间本来就抖，抖动幅度决定了「多少算真涨」
    m = sum(xs) / len(xs)
    var = sum((x - m) ** 2 for x in xs) / len(xs)
    return m, var ** 0.5


base_m, base_s = stat(EXP[0.00])
print('基线（不混入）: 均值 %.2f，标准差 %.2f' % (base_m, base_s))
print('判定门槛：|提升| 要大于 %.2f（两个标准差）才算显著' % (2 * max(base_s, 0.0001)))

verdicts = {}
for r in sorted(EXP):
    if r == 0:
        continue
    m, s = stat(EXP[r])
    diff = m - base_m
    band = 2 * max(s, base_s)          # 用两组里更大的抖动当门槛，宁可保守
    if diff > band:
        v = '涨'
    elif diff < -band:
        v = '跌'
    else:
        v = '不确定'
    verdicts[r] = v
    print('混入 %2.0f%%: 均值 %.2f ± %.2f，相对基线 %+.2f → %s' % (r * 100, m, s, diff, v))

# 只采纳「显著涨」的比例，其余一律不并进主桶
good = [r for r in verdicts if verdicts[r] == '涨']
print('可并入主桶的比例:', ['%.0f%%' % (r * 100) for r in good])
print('保留独立桶（可一键摘掉）:', ['%.0f%%' % (r * 100) for r in verdicts if verdicts[r] != '涨'])
