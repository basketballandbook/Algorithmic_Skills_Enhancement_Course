# ===== 88 领域配比：按目标占比抽，但某个领域量不够时怎么办 =====

def plan_mix(counts, target, budget):
    # ① 按目标占比算出每个领域的理论配额（浮点数）
    quota = {d: target[d] * budget for d in counts}

    # ② 原始量不够的领域当场封顶，让出来的预算交给其它领域按占比重分一轮
    capped = {d: counts[d] for d in counts if counts[d] < quota[d]}
    free = [d for d in counts if d not in capped]
    rest = budget - sum(capped.values())
    tw = sum(target[d] for d in free)
    for d in free:
        quota[d] = rest * (target[d] / tw) if tw else 0.0

    # ③ 向下取整打底，先把整数部分定下来
    plan = dict(capped)
    for d in free:
        plan[d] = int(quota[d])

    # ④ 取整会少几条，差额按「小数部分大」优先补 1（并列看目标占比，再按名字）
    left = budget - sum(plan.values())
    order = sorted(free, key=lambda d: (-(quota[d] - int(quota[d])), -target[d], d))
    for d in order[:left]:
        plan[d] += 1
    return plan


def report(counts, target, budget):
    plan = plan_mix(counts, target, budget)
    total = sum(plan.values())
    print('计划条数:', plan)
    # 逐领域对比「目标占比」与「实际占比」，偏差就是要监控的东西
    for d in counts:
        share = round(plan[d] / total, 4)
        print('  %-4s 目标 %.2f  实际 %.4f  偏差 %+.4f' % (d, target[d], share, share - target[d]))
    capped = [d for d in counts if counts[d] < target[d] * budget]
    print('原始量不足、被迫封顶的领域:', capped)
    return plan


counts = {'新闻': 5000, '百科': 800, '代码': 2000, '论坛': 300}
target = {'新闻': 0.4, '百科': 0.25, '代码': 0.25, '论坛': 0.1}

print('--- 样例① 四个领域量都够，按 40/25/25/10 抽 1000 条 ---')
report(counts, target, 1000)

print()
print('--- 样例② 论坛只剩 40 条，预算仍是 1000：缺口会摊给其它领域 ---')
report({'新闻': 5000, '百科': 800, '代码': 2000, '论坛': 40}, target, 1000)
