# 五子棋 AlphaZero-lite 训练工程

> 当前状态：暂停训练。完整计划见上级目录《五子棋变强计划书.txt》。

## 硬件

- GPU：NVIDIA GeForce RTX 3060 Laptop，6GB 显存
- CPU：8 核 16 线程
- 内存：16GB
- 可用磁盘：约 7.5GB
- PyTorch：2.6.0 + CUDA
- 当前模型：4 层卷积（32/64/64/64）+ 策略头 + 独立价值网络

## 训练路线

```text
当前策略网络（93,025 参数）
        │
        ├── 生成 6,000 盘自对弈 → 训练价值网络
        │
        ├── 策略网络 + 价值网络 + MCTS
        │
        ├── MCTS 自我对弈 → 访问次数分布 + 胜负
        │
        ├── 训练策略网络 + 价值网络
        │
        └── 对局评估 → 更强则保留 → 继续迭代
```

## 计划表

| 阶段 | 做什么 | 数据/配置 | 预计输出 |
|---|---|---|---|
| 0 | 硬件检测、现有模型基准 | RTX 3060 6GB / 16GB | 硬件报告、推理基准 |
| 1 | 价值网络冷启动 | 6,000 局当前策略自对弈 | `data/value_bootstrap_6k.npz`、价值网络 |
| 2 | MCTS 验证 | 100 次模拟 | 对纯策略小样本测试 |
| 3 | 第 1 轮 MCTS 自我对弈 | 200 局，64 次模拟 | `data/selfplay_iter0.npz` |
| 4 | 第 1 轮训练 | 策略访问分布 + 胜负 | `policy_iter1.pt`、`value_iter1.pt` |
| 5 | 第 1 轮评估 | 新模型 vs 旧模型 | 对局结果、是否保留 |
| 6 | 继续迭代 | 逐步增加局数和模拟 | 后续 iter2、iter3…… |

## 输出文件规划

- `data/value_bootstrap_6k.npz`：价值冷启动数据（6,000 局）
- `checkpoints/value_net.pt`：独立价值网络
- `data/selfplay_iterN.npz`：第 N 轮 MCTS 自我对弈数据
- `checkpoints/policy_iterN.pt`：第 N 轮策略网络
- `checkpoints/value_iterN.pt`：第 N 轮价值网络
- `checkpoints/*.history.json`：训练损失和验证指标
- `eval/`：每轮对局结果与棋谱
- `logs/`：训练日志

## 当前已完成

### 硬件与推理基准

- 单次 93,025 参数策略网络推理：GPU batch=1 约 **0.47ms**
- 这是能跑 AlphaZero-lite 的关键：一次 MCTS 模拟只问一次网络。

### 价值冷启动

- 用当前策略网络自对弈 6,000 局
- 共 374,810 个局面
- 黑胜 3,397，白胜 1,872，平 731
- 训练独立价值网络，验证集符号准确率约 67%，MSE 约 0.48
- 2,000 局版本验证集 MSE 0.415，符号准确率 67.7%

### MCTS 验证

- 使用当前策略网络 + 独立价值网络
- 64 次模拟的自我对弈已经能生成棋局
- 100 次模拟时，小样本中 MCTS 对纯策略有胜局
- 32 次模拟太浅，效果不稳定

### 已完成与暂停

- 第 1 轮 MCTS 自我对弈：200 局，11,453 个局面
- 第 2 轮 MCTS 自我对弈：200 局，4,989 个局面
- 策略迭代 1：对旧策略纯策略 +22.6 Elo（200 局）
- 策略迭代 2：对迭代 1 纯策略 +72.2 Elo（200 局）
- 当前最佳：`policy_iter2.pt` + `value_net.pt`
- 价值网络迭代 1、2 未采用
- **训练已暂停，当前没有后台任务；后续计划见 `../五子棋变强计划书.txt`**

## 重要说明

1. 当前训练不是“世界最强五子棋”，而是 **RTX 3060 6GB 能跑起来的 AlphaZero-lite**。
2. MCTS 不再使用随机 rollout，叶子节点由价值网络评估。
3. 自我对弈不使用老师；老师只用于最初 100,000 个策略冷启动局面的数据。
4. 每次评估必须记录先手/后手和随机开局，12 局只能做冒烟测试，不能当最终棋力。
5. 模型、数据和棋谱都可以继续扩展；后续可以加 8 层残差网络、更多模拟和更多自我对弈局。

## 外部 pip 引擎对局

- 对手：PyPI `gomoku 0.1.0` Negamax + 威胁空间搜索
- 10 局：8 胜 2 负 0 平（我方执 X 4-1，执 O 4-1）
- 64 次 MCTS/步，不使用老师
- 回放报告：`eval/pip_match_10.html`
- 注意：10 局小样本，Elo +240.8 只作参考；对手不是 Rapfi 级别引擎

## 更强外部引擎对局

- 对手：GitHub GomokuAI（Jack）Alpha-Beta + Zobrist + 迭代加深，15×15 high 档
- 10 局：5 胜 5 负 0 平
- 我方执 X 3-2，执 O 2-3，Elo 差约 0
- 64 次 MCTS/步，不使用老师
- 回放：`eval/jack_match_10.html`
- 终局图：`eval/jack_match_10_final.png`

## Gomocup 官方 Rapfi 2025 对局

- 10 局：0 胜 10 负 0 平
- Rapfi 2025，Piskvork 协议，每步 1 秒；我方 MCTS 64 次
- 回放：`eval/rapfi_match_10.html`
- 终局图：`eval/rapfi_match_10_final.png`

## Rapfi 老师训练的新网络

- 100,000 个 Rapfi 标签局面；4,671 盘棋；8 进程、100ms/步
- 93,025 参数；4 倍增强；25 epoch；训练 292.9 秒
- 验证 top-1 47.79%，top-5 81.71%（单标签）
- 纯策略 200 局：新网络 157-42-1，约 +227.6 Elo
- 新网络+旧价值+MCTS，20 局：18-2，约 +381.7 Elo（小样本）
- 模型：`checkpoints/rapfi_policy.pt`

## Rapfi 学生 vs Rapfi 2025（10 局）

- 1 胜 9 负 0 平；随机 4 手开局
- 我方 rapfi_policy + value_net + MCTS 64；Rapfi 1 秒/步
- 回放：`eval/rapfi_student_match_10.html`

## Rapfi 学生 vs Jack high（10 局）

- 9 胜 1 负 0 平；随机 4 手开局
- 我方 rapfi_policy + value_net + MCTS 64；Jack high 2 秒/步
- 回放：`eval/jack_student_match_10.html`
