# ===== 94 课程式配比：前期打通用，后期堆领域 =====

STAGES = [
    ('前期', 0.60, {'通用': 0.8, '领域': 0.2}),
    ('中期', 0.25, {'通用': 0.5, '领域': 0.5}),
    ('后期', 0.15, {'通用': 0.2, '领域': 0.8}),
]
STEPS, BATCH = 100_000, 32
total_samples = STEPS * BATCH

print('总样本 %.2fM 条' % (total_samples / 1e6))
acc = {'通用': 0.0, '领域': 0.0}
for name, frac, mix in STAGES:
    n = total_samples * frac            # 这个阶段能采多少条
    print('  %s：占 %.0f%% 步数（%.2fM 条），配比 通用 %.0f%% / 领域 %.0f%%'
          % (name, frac * 100, n / 1e6, mix['通用'] * 100, mix['领域'] * 100))
    for k in acc:
        acc[k] += n * mix[k]            # 按阶段步数加权累计

fixed = {'通用': 0.6, '领域': 0.4}
print('课程式累计条数(M):', {k: round(acc[k] / 1e6, 3) for k in acc})
print('固定 6:4 累计条数(M):', {k: round(total_samples * fixed[k] / 1e6, 3) for k in fixed})
later = total_samples * STAGES[-1][1] * STAGES[-1][2]['领域']
print('领域数据里有 %.1f%% 是在「后期」才见到的（这就是课程式的意义）' % (later / acc['领域'] * 100))
