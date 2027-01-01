# ===== 100 数据卡：把来源/配比/清洗规则写成一张可校验的卡 =====

CARDS = [
    {'名称': 'news-2024', '来源': '爬虫A', '条数': 120000, '时间': '2024-01~2024-12',
     '语言': {'zh': 1.00}, '领域': {'新闻': 0.90, '其他': 0.10}, '清洗': '去广告/去重'},
    {'名称': 'wiki-cn', '来源': '维基', '条数': 50000, '时间': '2024-06',
     '语言': {'zh': 0.95, 'en': 0.05}, '领域': {'百科': 1.00}, '清洗': '去模板'},
    {'名称': 'code-mix', '来源': 'GitHub', '条数': 80000, '时间': '2024-01~2024-12',
     '语言': {'en': 0.90, 'zh': 0.10}, '领域': {'代码': 0.80, '新闻': 0.20}, '清洗': '去 license'},
]
REQUIRED = ['名称', '来源', '条数', '语言', '领域']


def audit(cards):
    # 卡的第一道关：必填字段齐不齐、各占比加起来是不是 1
    issues = []
    for c in cards:
        name = c.get('名称', '<无名称>')
        for f in REQUIRED:
            if f not in c or c[f] in ('', None, [], {}):
                issues.append('%s 缺字段「%s」' % (name, f))
        for key in ('语言', '领域'):
            part = c.get(key)
            if isinstance(part, dict):
                s = sum(part.values())
                if abs(s - 1) > 0.01:
                    issues.append('%s 的「%s」占比和为 %.2f，不等于 1' % (name, key, s))
    return issues


def summary(cards):
    # 第二道关：按条数加权，把多张卡合成一份总配比
    total = sum(c.get('条数', 0) for c in cards)
    lang, dom = {}, {}
    for c in cards:
        n = c.get('条数', 0)
        for k, v in (c.get('语言') or {}).items():
            lang[k] = lang.get(k, 0) + n * v
        for k, v in (c.get('领域') or {}).items():
            dom[k] = dom.get(k, 0) + n * v
    return total, {k: round(v / total, 3) for k, v in lang.items()}, \
        {k: round(v / total, 3) for k, v in dom.items()}


total, lang, dom = summary(CARDS)
print('总条数:', total)
print('语言配比:', lang)
print('领域配比:', dom)
print('校验问题:', audit(CARDS) or '无')

print()
print('--- 样例② 混进一张来源不明、占比不足的卡 ---')
bad = CARDS + [{'名称': 'forum-raw', '条数': 3000,
                '语言': {'zh': 1.00}, '领域': {'论坛': 0.60, '新闻': 0.30}}]
print('校验问题:', audit(bad))
