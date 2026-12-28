# ===== 91 长短文本配比：按「条数」配比和按「token」配比是两回事 =====

TEXTS = [80, 120, 90, 140, 900, 1500, 3000, 7000, 12000]   # 每条的 token 数
BUCKETS = [('短 <128', 0, 128), ('中 128~1k', 128, 1000),
           ('长 1k~8k', 1000, 8000), ('超长 >8k', 8000, 10 ** 9)]


def bucket_of(n):
    # 左闭右开地找这个长度落在哪个桶
    for name, lo, hi in BUCKETS:
        if lo <= n < hi:
            return name
    return BUCKETS[-1][0]


def report(texts, budget=1_000_000):
    cnt, tok = {}, {}
    for n in texts:
        b = bucket_of(n)
        cnt[b] = cnt.get(b, 0) + 1
        tok[b] = tok.get(b, 0) + n
    total_c, total_t = len(texts), sum(texts)
    print('%-11s %5s %8s %8s %8s' % ('桶', '条数', '条数占比', 'token占比', '均长'))
    for name, _, _ in BUCKETS:
        c, t = cnt.get(name, 0), tok.get(name, 0)
        print('%-11s %5d %8.3f %8.3f %8.0f'
              % (name, c, c / total_c, t / total_t, t / c if c else 0))
    # 同样是「长文本占多少」，两种口径差多少？差多少 token 预算？
    print('按条数口径 vs token 口径的差额（预算 %d token）：' % budget)
    for name, _, _ in BUCKETS:
        c, t = cnt.get(name, 0), tok.get(name, 0)
        by_cnt = c / total_c * budget
        by_tok = t / total_t * budget
        print('  %-11s 按条数 %8.0f  按token %8.0f  差额 %+9.0f' % (name, by_cnt, by_tok, by_tok - by_cnt))


print('--- 样例① 长短混在一起：超长文本条数只占 1/9，token 却占了近一半 ---')
report(TEXTS)

print()
print('--- 样例② 全是短文本：两种口径几乎没差别，长上下文能力却没数据可学 ---')
report([80, 120, 90, 140, 100, 110])
