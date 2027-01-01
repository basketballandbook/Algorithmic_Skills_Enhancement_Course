# ===== 90 语言配比：小语种要保底，只能靠重复采样，重复太多就告警 =====

LANG = {'中文': 5_000_000, '英文': 3_000_000, '日文': 40_000, '德文': 15_000, '阿拉伯文': 8_000}
MAX_REPEAT = 3.0        # 同一条数据最多被看 3 遍，超了就说明数据量撑不住这个配比


def report(tokens, target, budget):
    print('可用总量 %.3fM token，目标总量 %.1fM token' % (sum(tokens.values()) / 1e6, budget / 1e6))
    warn = []
    for lang in target:
        need = target[lang] * budget         # 按目标占比应该有多少 token
        repeat = need / tokens[lang]         # 现有数据要重复几遍才够
        if repeat > MAX_REPEAT:
            flag = '⚠ 重复过度'
            warn.append(lang)
        elif repeat > 1:
            flag = '需重复采样'
        else:
            flag = '够用'
        print('  %-4s 目标 %4.0f%% → 需要 %.2fM / 可用 %.3fM → 倍数 %.2f  %s'
              % (lang, target[lang] * 100, need / 1e6, tokens[lang] / 1e6, repeat, flag))
    print('需要告警的语言:', warn)


print('--- 样例① 中英为主，其它语种各保底 3~4% ---')
report(LANG, {'中文': 0.45, '英文': 0.45, '日文': 0.04, '德文': 0.03, '阿拉伯文': 0.03}, 10_000_000)

print()
print('--- 样例② 把德语目标抬到 5%、总量降到 6M：德语倍数立刻爆表 ---')
report(LANG, {'中文': 0.50, '英文': 0.40, '日文': 0.02, '德文': 0.05, '阿拉伯文': 0.03}, 6_000_000)
