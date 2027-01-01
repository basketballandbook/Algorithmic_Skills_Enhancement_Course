# N3.1 配套 C/C++ 工程

这套 C/C++ 程序是网页课程的“真身”：

- 用 `int board[15][15]` 模拟五子棋盘；
- 用规则算法自己下棋，生成带标签的训练数据；
- 用普通 C 数组搭一个 **16 → 12 → 1** 的神经网络；
- 用生成的数据训练，再在没见过的测试数据上验收；
- 把训练好的网络放进对局循环，直接和它下棋。

**术语约定：** 靠人写死的打分规则下棋的叫 **规则算法**（`gomoku.cpp` 里的 `heuristic_move`）；靠数据训练出来的 16→12→1 网络叫 **神经网络**（`nn.cpp`）。两者是两套东西。

**没有使用 STL。** 全部是普通数组、结构体、循环和 `double`。屏幕输出统一用 `cout`，文件读写用 `ofstream` / `ifstream`，不再使用 `printf` / `fscanf` / `FILE`。  
最大的一张表就是 `double w1[12][16]`。

**所有 `.cpp` / `.h` 都加了逐行中文注释**：变量、循环、判断、函数调用、返回值、文件读写都有说明。网页里 29 课的 C/C++ 完整程序也同步加了注释。

---

## 一、文件干什么

| 文件 | 作用 |
|---|---|
| `gomoku.h` / `gomoku.cpp` | 棋盘清空、打印、落子、判赢、规则算法打分与选点 |
| `game.cpp` | 真正的控制台五子棋：你拿 X，规则算法拿 O，输入“行 列”落子 |
| `features.h` / `features.cpp` | 把一个候选点变成 16 个 0~1 的特征 |
| `nn.h` / `nn.cpp` | `Net` 结构体、随机初始化、前向计算、训练一条样本、读写权重 |
| `gen_data.cpp` | 两个规则算法自动对局，生成 `data/gomoku_data.txt` |
| `train.cpp` | 读数据、打乱、按 80/20 切分、训练 80 轮、保存权重和测试集 |
| `test.cpp` | 同一批测试数据，比较训练前和训练后的准确率 |
| `play.cpp` | 神经网络对随机下法、对规则算法各下 20 盘 |
| `net_pick.cpp` | 演示神经网络怎样给候选点评分、选最高分 |
| `human_vs_net.cpp` | 你拿 X，训练好的网络拿 O，候选点版人机对弈 |
| `human_vs_net_all.cpp` | 全盘版：每个空位都打分，不再只看附近 2 格 |
| `tactics.h` / `tactics.cpp` | 找马上能赢的点、找能形成活四的点 |
| `threat_diag.cpp` | 诊断活四为什么一手堵不完 |
| `human_vs_net_smart.cpp` | 战术版：先赢、再堵、再防活四，最后问网络 |
| `policy_model.py` | 全盘策略网络（2×15×15 → 4 层卷积 → 225 个落点） |
| `policy_train.py` | 用 PyTorch 训练全盘策略网络 |
| `data/policy_data.jsonl` | 100,000 个训练局面 |
| `data/policy_cnn.pt` | 训练好的全盘策略网络参数 |
| `data/` | 生成的数据、测试数据、训练好的权重 |
| `训练结果.txt` | 本次真实运行的完整输出 |

---

## 二、怎么编译运行

### 方法 A：Windows 下双击 `build.bat`

需要 `g++` 已经在 PATH 里（Dev-C++ 的 MinGW 也可以手动把 `bin` 加进 PATH）。

### 方法 B：在命令行里逐条执行

```bash
g++ -std=c++11 -O2 -o game.exe game.cpp gomoku.cpp
g++ -std=c++11 -O2 -o gen_data.exe gen_data.cpp gomoku.cpp features.cpp
g++ -std=c++11 -O2 -o train.exe train.cpp nn.cpp
g++ -std=c++11 -O2 -o test.exe test.cpp nn.cpp
g++ -std=c++11 -O2 -o play.exe play.cpp nn.cpp gomoku.cpp features.cpp
g++ -std=c++11 -O2 -o net_pick.exe net_pick.cpp gomoku.cpp features.cpp nn.cpp
g++ -std=c++11 -O2 -o human_vs_net.exe human_vs_net.cpp gomoku.cpp features.cpp nn.cpp
g++ -std=c++11 -O2 -o human_vs_net_all.exe human_vs_net_all.cpp gomoku.cpp features.cpp nn.cpp
g++ -std=c++11 -O2 -o threat_diag.exe threat_diag.cpp tactics.cpp gomoku.cpp features.cpp nn.cpp
g++ -std=c++11 -O2 -o human_vs_net_smart.exe human_vs_net_smart.cpp tactics.cpp gomoku.cpp features.cpp nn.cpp

game.exe
gen_data.exe
train.exe
test.exe
play.exe
net_pick.exe
human_vs_net.exe
human_vs_net_all.exe
threat_diag.exe
human_vs_net_smart.exe
```

### 方法 C：Makefile（Linux / macOS / 装了 make 的环境）

```bash
make
./game
./gen_data && ./train && ./test && ./play
```

> 顺序必须是：先生成数据 → 再训练 → 再测试 → 最后对局。  
> `train.exe` 会读取 `data/gomoku_data.txt`；`test.exe` 会读取 `data/test_data.txt` 和 `data/weights.txt`。

---

## 三、数据规格

`data/gomoku_data.txt`：

```text
1254                                  ← 第一行：总条数
0.8000 1.0000 0.2000 ... 0.2000 1     ← 16 个特征 + 标签
...
```

- 一个候选点 → 4 个方向 × (我方连子, 我方活口, 对方连子, 对方活口) = 16 个特征；
- 标签：规则算法选中的最好一步是 `1`，从其它候选点随机抽一个当 `0`；
- 本次运行：**1254 条**，其中标签 1 有 **628 条**，标签 0 有 **626 条**，正负基本平衡。

`data/weights.txt`：

- 第一行 `16 12`；
- 后面依次是 `w1[12][16]`、`b1[12]`、`w2[12]`、`b2`；
- 一共 217 个参数。

---

## 四、真实运行结果

```text
loaded 1254 rows
train=1003 test=251
before training accuracy = 47.01%
epoch   1  loss 0.7191  train_acc 67.60%  test_acc 68.13%
epoch  10  loss 0.4017  train_acc 82.75%  test_acc 81.27%
epoch  20  loss 0.3434  train_acc 88.93%  test_acc 82.87%
epoch  40  loss 0.2944  train_acc 90.53%  test_acc 82.87%
epoch  60  loss 0.2811  train_acc 90.03%  test_acc 84.86%
epoch  80  loss 0.2844  train_acc 91.53%  test_acc 82.07%
after training accuracy = 82.07%
improvement = +35.06%

20 games vs random: network wins 20, random wins 0, draw 0
20 games: rule algorithm (black) wins 20, neural network (white) wins 0, draw 0
```

怎么理解：

- 训练前 **47.01%**，差不多是瞎猜；
- 训练后 **82.07%**，10 道测试题大约能对 8 道；
- 对“随机乱下”的对手 **20 胜 0 负**，说明确实学到了棋型；
- 对写出标签的规则算法**0 胜 20 负**，说明它只是“变聪明了一点”，还不是高手。

---

## 五、几个实现上的小取舍

1. **每次只训练一条样本**（batch size = 1），代码最短，也最容易看清前向、反向、更新。
2. **权重用二维数组** `w1[12][16]`，不用矩阵库。前向就是两层循环。
3. **数据生成时一正一负**，避免网络学会“全猜 0”。
4. **随机种子固定**（数据 20250301、洗牌 777、初始化 12345），所以每次运行结果一致。
5. **训练用 sigmoid + 交叉熵**，输出层误差简化为 `d2 = out - label`，适合入门讲解。
6. 这个网络只对“单个候选点”打分，没有搜索树，也没有强化学习；它的上限就是模仿规则算法。

---

## 六、和网页课程的关系

网页 `js/sim.js` 里用 JavaScript 重写了同一套规则、同样的 16 个特征、同样的 16→12→1 网络和同样的随机数序列。

- 网页里的训练准确率 **47.01% → 82.07%** 和 C/C++ 程序一致；
- 网页里的棋局、特征、网络图都是真实计算，不是提前做好的动画；
- 真正能交作业、能改参数的代码，就是本文件夹里的这些 `.cpp` 文件。

---

## 全盘策略网络（PyTorch）

后续的全盘策略网络（未编入当前 30 课网页）不在 C++ 工程里训练，而是用 PyTorch：

```bash
pip install torch
python policy_model.py
python policy_train.py
```

- 输入：2 个 15×15 棋盘通道（当前玩家 / 对手）
- 网络：4 层 3×3 卷积（32 / 64 / 64 / 64 通道）+ 1×1 输出头
- 输出：225 个落点分数
- 参数量：93,025
- 训练数据：100,000 个局面，4 倍对称增强后 361,148 条
- 训练：25 epoch，GPU 约 421 秒
- 验证：top-1 92.79%，top-5 99.77%
- 随机开局小样本：对第29课战术版 9胜2负1平；对规则算法 6胜4负2平

训练日志在 `data/policy_history.json`；网页推理在 `js/policy.js`，权重在 `js/data/policy_weights.js`。
