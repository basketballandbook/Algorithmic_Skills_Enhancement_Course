# ===== 99 去重后重算配比：去重前统计的占比会骗人 =====

# 每个源一批内容 id；跨源撞车用同一个 id 表示（x0 同时出现在 X/Y/Z 里）
SRC = {
    '源X': ['x%d' % i for i in range(1000)],
    '源Y': ['x%d' % i for i in range(300)] + ['y%d' % i for i in range(300)],
    '源Z': ['x%d' % i for i in range(50)] + ['z%d' % i for i in range(350)],
}


def shares(cnt):
    tot = sum(cnt.values())
    return {k: round(v / tot, 4) for k, v in cnt.items()}


raw = {k: len(v) for k, v in SRC.items()}
print('去重前条数:', raw)
print('去重前占比:', shares(raw))

# 全局去重：按源顺序走，第一次出现的内容保留，后面撞车的一律丢掉
seen, kept = set(), {}
for name, items in SRC.items():
    n = 0
    for it in items:
        if it not in seen:
            seen.add(it)
            n += 1
    kept[name] = n

print('去重后条数:', kept)
print('去重后占比:', shares(kept))
for k in raw:
    delta = shares(kept)[k] - shares(raw)[k]
    tag = '实际比设计少' if delta < 0 else '实际比设计多'
    print('  %s 偏差 %+.4f（%s）' % (k, delta, tag))

print('结论: 按去重前的 %.0f%% 去定配比，源Y 实际只剩 %.1f%%，差了 %.1f 个百分点'
      % (shares(raw)['源Y'] * 100, shares(kept)['源Y'] * 100,
         (shares(raw)['源Y'] - shares(kept)['源Y']) * 100))
