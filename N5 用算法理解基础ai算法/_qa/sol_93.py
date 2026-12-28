# ===== 93 配比搜索：先用小模型筛，再放大到大模型 =====

CANDS = [
    ('A 通用为主',     78.2, 12),
    ('B 通用:领域7:3', 79.5, 12),
    ('C 领域为主',     77.9, 12),
    ('D 三层混合',     79.2, 14),
]
FULL_COST = 400     # 一次全量训练的卡时
TIE = 0.3           # 分差小于 0.3 视为并列，不能只靠小模型定生死

rank = sorted(CANDS, key=lambda c: -c[1])
print('--- 小模型试了 %d 种配比，按验证指标排序 ---' % len(CANDS))
for i, (name, score, cost) in enumerate(rank, 1):
    print('  %d. %-13s 指标 %.1f  成本 %d 卡时' % (i, name, score, cost))

best = rank[0]
search_cost = sum(c[2] for c in CANDS)
full_all = FULL_COST * len(CANDS)
print('小模型跑完 %d 种共 %d 卡时；若直接全量试同样 %d 种 = %d 卡时，省掉 %.1f%%'
      % (len(CANDS), search_cost, len(CANDS), full_all, (1 - search_cost / full_all) * 100))

# 并列的候选全部保留，交给大模型验一次，别让 0.1 分决定几万卡时
tied = [c for c in rank if best[1] - c[1] <= TIE]
print('分差 ≤ %.1f 的候选（建议都送全量验证）: %s' % (TIE, [c[0] for c in tied]))
print('放大验证成本 = %d 卡时 × %d 个 = %d 卡时（仍远低于全量盲试 %d 卡时）'
      % (FULL_COST, len(tied), FULL_COST * len(tied), full_all))
