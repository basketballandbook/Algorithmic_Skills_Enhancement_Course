# ===== 97 反例：只用一个来源训练，自家切片更好看，线上却更差 =====

SLICES = ['来源A（自己家）', '来源B（别家）', '新来源C（没见过）']
SINGLE = [0.92, 0.58, 0.51]     # 只拿来源A训练的模型
MIXED = [0.86, 0.83, 0.80]      # 三个来源按比例混合训练的模型
TRAFFIC = [0.40, 0.40, 0.20]    # 线上真实流量分布：自己家只占四成


def wavg(scores):
    return sum(s * w for s, w in zip(scores, TRAFFIC))


print('%-3s %-22s %10s %10s' % ('', '切片', '单一来源', '三源混合'))
for i, s in enumerate(SLICES):
    print('%-3s %-22s %10.2f %10.2f' % ('', s, SINGLE[i], MIXED[i]))

print('线上加权平均: 单一来源 %.3f，三源混合 %.3f，差 %+.3f'
      % (wavg(SINGLE), wavg(MIXED), wavg(MIXED) - wavg(SINGLE)))
print('最差切片: 单一来源 %.2f，三源混合 %.2f'
      % (min(SINGLE), min(MIXED)))
print('结论: 单一来源在自家切片上高 %.2f 分，线上加权平均却低 %.2f 分；'
      % (SINGLE[0] - MIXED[0], wavg(MIXED) - wavg(SINGLE)))
print('      最差切片差了 %.2f 分 —— 偏置是系统性的，后处理修不回来。'
      % (min(MIXED) - min(SINGLE)))
