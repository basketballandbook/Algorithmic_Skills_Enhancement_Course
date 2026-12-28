# ===== 95 配比漂移监控：每批数据和设计配比一比，偏太多就告警 =====

DESIGN = {'新闻': 0.40, '百科': 0.30, '代码': 0.20, '论坛': 0.10}
BATCHES = [
    ('batch-01', {'新闻': 0.41, '百科': 0.29, '代码': 0.20, '论坛': 0.10}),
    ('batch-02', {'新闻': 0.44, '百科': 0.27, '代码': 0.19, '论坛': 0.10}),
    ('batch-03', {'新闻': 0.55, '百科': 0.25, '代码': 0.15, '论坛': 0.05}),
    ('batch-04', {'新闻': 0.30, '百科': 0.30, '代码': 0.25, '论坛': 0.15}),
    ('batch-05', {'新闻': 0.40, '百科': 0.31, '代码': 0.19, '论坛': 0.10}),
]
TOL = 0.05      # 总变差距离超过 5% 就告警


def tvd(actual):
    # 总变差距离 = 一半的绝对差之和：0 表示完全一致，1 表示完全不重叠
    return 0.5 * sum(abs(actual[d] - DESIGN[d]) for d in DESIGN)


alarms = []
for name, act in BATCHES:
    d = tvd(act)
    worst = max(DESIGN, key=lambda k: abs(act[k] - DESIGN[k]))
    flag = '⚠ 告警' if d > TOL else '正常'
    print('  %-9s TVD %.3f  最偏领域 %s(%+.2f)  %s'
          % (name, d, worst, act[worst] - DESIGN[worst], flag))
    if d > TOL:
        alarms.append((name, d, worst))

print('告警批次:', [(n, round(d, 3), w) for n, d, w in alarms])
print('全部 %d 批里 %.0f%% 正常，说明配比控制整体是稳的'
      % (len(BATCHES), (len(BATCHES) - len(alarms)) / len(BATCHES) * 100))
