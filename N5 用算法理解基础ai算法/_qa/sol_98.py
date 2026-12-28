# ===== 98 重复惩罚：高频内容降权采样，让每个知识点被看到的次数接近 =====

COUNT = {'维基条目A': 5000, '维基条目B': 1200, '新闻C': 300, '博客D': 40, '论坛E': 5}
BUDGET = 100_000        # 这一轮总共要看 10 万条


def expected(count, alpha):
    # p ∝ count^(1-α)：α=0 就是「原始有多少看多少」，α=1 变成「每个内容一样多」
    w = {k: v ** (1 - alpha) for k, v in count.items()}
    tot = sum(w.values())
    return {k: round(BUDGET * w[k] / tot, 1) for k in count}


def spread(exp):
    # 最多/最少 期望次数之比：越接近 1，覆盖越均匀
    return round(max(exp.values()) / min(exp.values()), 2)


print('原始条数:', COUNT)
for alpha in (0.0, 0.5, 1.0):
    exp = expected(COUNT, alpha)
    print('α=%.1f 期望次数: %s' % (alpha, exp))
    print('      覆盖均匀度（最多/最少）= %.2f 倍' % spread(exp))

# 取个折中：α=0.5 既压住高频，又不至于把短内容捧成主角
print('结论: α=0 时最高频内容被看 %.0f 倍于最低频，α=0.5 降到 %.1f 倍'
      % (spread(expected(COUNT, 0.0)), spread(expected(COUNT, 0.5))))
