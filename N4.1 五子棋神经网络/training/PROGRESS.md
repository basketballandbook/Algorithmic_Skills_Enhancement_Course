# 训练进度

## 当前最佳

- 策略：`checkpoints/policy_iter2.pt`
- 价值：`checkpoints/value_net.pt`
- 训练方式：策略+价值网络 + MCTS 自我对弈
- 状态：**暂停训练**，无后台任务

注意：
- `policy_iter2` 对 `policy_iter1` 纯策略 200 局：118 胜 77 负 5 平，约 +72.2 Elo。
- `policy_iter2` 的 MCTS 对局评估尚未完成。
- 价值网络 `value_iter1/value_iter2` 验证 MSE 变差，未采用。

## 当前结果

| 项目 | 数值 |
|---|---:|
| 价值冷启动自对弈 | 2,000 局 / 122,438 局面 |
| 价值网络验证 MSE | 0.415 |
| 价值符号准确率 | 67.7% |
| 第 1 轮自我对弈 | 200 局 / 64 次模拟 / 11,453 局面 |
| 第 1 轮策略 vs 旧策略（纯策略） | 97 胜 84 负 19 平 |
| 纯策略 Elo 提升 | +22.6（200 局） |
| 第 1 轮策略+MCTS vs 旧模型+MCTS | 11 胜 9 负 0 平 |
| MCTS 小样本 Elo | +34.9（20 局，样本小） |
| 第 1 轮价值网络 | 验证 MSE 0.747，未采用 |
| 第 2 轮自我对弈 | 200 局 / 64 次模拟 / 4,989 局面 |
| 第 2 轮策略 vs 第 1 轮策略（纯策略） | 118 胜 77 负 5 平，约 +72.2 Elo |
| 第 2 轮价值网络 | 验证 MSE 约 0.794，未采用 |

## 下一步

- 用第 1 轮策略生成第 2 轮自我对弈数据
- 继续训练策略网络
- 价值网络改用混合数据重新训练，避免只用 11,453 个局面过拟合
- 用更多对局（至少 100–200 局）验证新版本

## 外部 pip 引擎对局

- 对手：PyPI `gomoku 0.1.0` 的 Negamax + 威胁空间搜索
- 10 局，随机中心 4 手开局
- 我方执 X 5 局：4 胜 1 负
- 我方执 O 5 局：4 胜 1 负
- 总成绩：8 胜 2 负 0 平，胜率 80%
- 64 次 MCTS 模拟/步，不使用老师
- 估算 Elo 差：+240.8（10 局小样本，只作参考）
- 完整逐手回放：`eval/pip_match_10.html`
- 说明：这是 PyPI 上的 Negamax 引擎，不是 Rapfi 级别的强引擎

## 更强外部引擎对局（Jack Alpha-Beta）

- 对手：GitHub GomokuAI（Jack）Alpha-Beta + Zobrist 置换表 + 迭代加深，15×15，high 档 2 秒/步
- 我方：policy_iter2 + value_net + MCTS 64 次/步，不使用老师
- 10 局随机中心 4 手开局
- 我方执 X：3 胜 2 负
- 我方执 O：2 胜 3 负
- 总成绩：5 胜 5 负 0 平，Elo 差约 0
- 完整逐手回放：`eval/jack_match_10.html`
- 终局图：`eval/jack_match_10_final.png`

## Gomocup 官方 Rapfi 2025 对局

- 对手：Rapfi 2025（Gomocup 官方，Piskvork 协议，AVX2，15×15 无禁手）
- 每步 1 秒，我方 MCTS 64 次/步，不使用老师，从空棋盘开始
- 10 局：0 胜 10 负 0 平
- 我方执 X 0-5，执 O 0-5
- 完整回放：`eval/rapfi_match_10.html`
- 终局图：`eval/rapfi_match_10_final.png`
- 结论：当前网络与正式比赛级 Rapfi 差距很大

## Rapfi 老师从 0 训练的新策略网络

- 老师：Rapfi 2025，100ms/步，8 个并行进程
- 生成：100,000 个局面，4,671 盘棋，数据生成 684.8 秒
- 混合实际落子：82% Rapfi、8% 当前策略 top、6% 当前策略采样、4% 随机；标签始终来自 Rapfi
- 网络：93,025 参数；4 倍增强；25 epoch；batch 256；Adam 0.002
- 训练时间：292.9 秒
- 验证：top-1 47.79%，top-5 81.71%（单标签，不能与旧多标签准确率直接比较）
- 纯策略 200 局 vs policy_iter2：新网络 157 胜 42 负 1 平，约 +227.6 Elo
- 新网络 + value_net + MCTS 64 次 vs 当前 AI，20 局：18 胜 2 负，约 +381.7 Elo（小样本）
- 新模型：`checkpoints/rapfi_policy.pt`

## Rapfi 学生 + 旧价值 + MCTS vs Rapfi 2025（10 局）

- 开局：随机中心 4 手
- 我方：rapfi_policy.pt + value_net.pt + MCTS 64 次/步
- 对手：Rapfi 2025，1 秒/步
- 10 局：1 胜 9 负 0 平
- 唯一胜局：第 9 局（我方执 X）
- 估算 Elo 差：-381.7（10 局小样本）
- 回放：`eval/rapfi_student_match_10.html`
- 终局图：`eval/rapfi_student_match_10_final.png`

## Rapfi 学生 vs Jack high（10 局）

- 我方：rapfi_policy.pt + value_net.pt + MCTS 64 次
- 对手：Jack Alpha-Beta high（2 秒/步）
- 随机中心 4 手开局
- 10 局：9 胜 1 负 0 平
- 我方执 X：5 胜 0 负；执 O：4 胜 1 负
- 估算 Elo 差：+381.7（10 局小样本）
- 回放：`eval/jack_student_match_10.html`
- 终局图：`eval/jack_student_match_10_final.png`
