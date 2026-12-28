# ===== 96 分层混合：先控领域，再控领域里的子类 =====

POOL = {
    '新闻': {'财经': 6000, '体育': 3000, '时政': 1000},
    '百科': {'人物': 2000, '地理': 1500, '其他': 500},
}
DOMAIN_T = {'新闻': 0.6, '百科': 0.4}
SUB_T = {
    '新闻': {'财经': 0.5, '体育': 0.3, '时政': 0.2},
    '百科': {'人物': 0.5, '地理': 0.35, '其他': 0.15},
}
BUDGET = 10000

domain_quota = {d: int(DOMAIN_T[d] * BUDGET) for d in POOL}
print('第一层（领域配额）:', domain_quota)


def one_layer(quota):
    # 只控第一层：领域内按「原始条数比例」抽 —— 省事，但下层全歪
    out = {}
    for d, subs in POOL.items():
        tot = sum(subs.values())
        out[d] = {s: round(quota[d] * subs[s] / tot) for s in subs}
    return out


def two_layer(quota):
    # 两层都控：领域内再按子类目标占比分一次
    out = {}
    for d, subs in POOL.items():
        out[d] = {s: round(quota[d] * SUB_T[d][s]) for s in subs}
    return out


def show(tag, plan):
    flat = {s: n for d in plan for s, n in plan[d].items()}
    total = sum(flat.values())
    print(tag + '（共 %d 条）' % total)
    worst, worst_dev = None, 0.0
    for d in plan:
        for s in plan[d]:
            goal = SUB_T[d][s] * DOMAIN_T[d]      # 全局目标 = 领域目标 × 子类目标
            got = flat[s] / total
            dev = got - goal
            if abs(dev) > worst_dev:
                worst, worst_dev = (d, s), abs(dev)
            print('   %s/%-3s 目标 %.3f  实际 %.3f  偏差 %+.3f' % (d, s, goal, got, dev))
    print('   最大偏差: %s/%s %.3f' % (worst[0], worst[1], worst_dev))


print()
show('【只控第一层】', one_layer(domain_quota))
print()
show('【两层都控】', two_layer(domain_quota))
