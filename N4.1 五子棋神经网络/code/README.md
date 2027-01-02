# N3.1 配套 C/C++ 工程

这套 C/C++ 程序是网页课程的“真身”：

- 用 `int board[15][15]` 模拟五子棋盘；
- 用规则老师 v2（先赢、堵四、做活四、堵三）自己下棋，生成带标签、带难负样本的训练数据；
- 用普通 C 数组搭一个 **16 → 12 → 1** 的神经网络；
- 用生成的数据训练，再在没见过的测试数据上验收；
- 用单独的战术专项程序检查“先赢、堵四、做活四、堵三”和三种优先级冲突；
- 把训练好的网络放进对局循环，直接和它下棋。

**术语约定：** 靠人写死的“先赢、堵四、做活四、堵三”下棋的叫 **规则老师**（`teacher.cpp` 里的 `heuristic_move`）；靠数据训练出来的 16→12→1 网络叫 **神经网络**（`nn.cpp`）。两者是两套东西，不再混着叫。

**30 课主线没有使用 STL。** 全部是普通数组、结构体、循环和 `double`。屏幕输出统一用 `cout`，文件读写用 `ofstream` / `ifstream`。  
最大的一张表就是 `double w1[12][16]`。  
第 31 课的 `strong/` 是进阶扩展，使用标准库的 `std::sort` 等，不属于 30 课主线。

**所有 `.cpp` / `.h` 都加了逐行中文注释**：变量、循环、判断、函数调用、返回值、文件读写都有说明。网页里 30 课的 C/C++ 完整程序也同步加了注释。

---

## 一、文件干什么

| 文件 | 作用 |
|---|---|
| `gomoku.h` / `gomoku.cpp` | 棋盘清空、打印、落子、判赢、棋型打分、候选点 |
| `teacher.cpp` | 规则老师 v1（软打分）、v2（先赢、堵四、做活四、堵三）、威胁点检查、造数据用的分层排名 |
| `game.cpp` | 真正的控制台五子棋：你拿 X，规则老师 v2 拿 O，输入“行 列”落子 |
| `features.h` / `features.cpp` | 把一个候选点变成 16 个 0~1 的特征 |
| `nn.h` / `nn.cpp` | `Net` 结构体、随机初始化、前向计算、训练一条样本、读写权重 |
| `gen_data.cpp` | 两个规则老师对局；第 1~4 层的好棋贴 1、低一层难点贴 0；普通局面一正一负 |
| `train.cpp` | 读数据、打乱、按 80/20 切分、训练 80 轮（学习率 0.3）、保存权重和测试集 |
| `test.cpp` | 同一批测试数据，比较训练前和训练后的准确率 |
| `tactics_test.cpp` | 战术专项验收：四层各 200 题 + 三种优先级冲突各 200 题；`tactics_test.exe random` 看训练前随机网络 |
| `play.cpp` | 神经网络对随机下法、对规则老师各下 20 盘 |
| `net_pick.cpp` | 演示神经网络怎样给候选点评分、选最高分 |
| `human_vs_net.cpp` | 你拿 X，训练好的网络拿 O，候选点版人机对弈 |
| `human_vs_net_all.cpp` | 全盘版：每个空位都打分，不再只看附近 2 格 |
| `build.bat` / `Makefile` | 构建脚本 |
| `policy_model.py` / `policy_train.py` | 后续全盘策略网络（CNN / PyTorch）扩展，不在 30 课主线 |
| `strong/` | 第 31 课：纯 C++ 强 AI（Rapfi 策略 + 价值网络 + MCTS），含权重提取脚本、原生程序、WebAssembly 构建说明 |
| `data/gomoku_data.txt` | 6197 条训练数据 |
| `data/test_data.txt` | 1240 条测试数据 |
| `data/weights.txt` | 16→12→1 网络训练好的 217 个参数 |
| `data/policy_*` / `data/rapfi_*` | 后续 CNN / Rapfi 扩展数据，不在 30 课主线 |
| `训练结果.txt` | 本次真实运行的完整输出 |

---

## 二、怎么编译运行

### 方法 A：Windows 下双击 `build.bat`

需要 `g++` 已经在 PATH 里（Dev-C++ 的 MinGW 也可以手动把 `bin` 加进 PATH）。

### 方法 B：在命令行里逐条执行

```bash
g++ -std=c++11 -O2 -o game.exe game.cpp gomoku.cpp teacher.cpp
g++ -std=c++11 -O2 -o gen_data.exe gen_data.cpp gomoku.cpp teacher.cpp features.cpp
g++ -std=c++11 -O2 -o train.exe train.cpp nn.cpp
g++ -std=c++11 -O2 -o test.exe test.cpp nn.cpp
g++ -std=c++11 -O2 -o tactics_test.exe tactics_test.cpp gomoku.cpp teacher.cpp features.cpp nn.cpp
g++ -std=c++11 -O2 -o play.exe play.cpp nn.cpp gomoku.cpp teacher.cpp features.cpp
g++ -std=c++11 -O2 -o net_pick.exe net_pick.cpp gomoku.cpp features.cpp nn.cpp
g++ -std=c++11 -O2 -o human_vs_net.exe human_vs_net.cpp gomoku.cpp features.cpp nn.cpp
g++ -std=c++11 -O2 -o human_vs_net_all.exe human_vs_net_all.cpp gomoku.cpp features.cpp nn.cpp

game.exe
gen_data.exe
train.exe
test.exe
tactics_test.exe
tactics_test.exe random
play.exe
net_pick.exe
human_vs_net.exe
human_vs_net_all.exe
```

### 方法 C：Makefile（Linux / macOS / 装了 make 的环境）

```bash
make
./game
./gen_data && ./train && ./test && ./tactics_test && ./play
```

> 顺序必须是：先生成数据 → 再训练 → 再测试 → 再做战术专项 → 最后对局。  
> `train.exe` 会读取 `data/gomoku_data.txt`；`test.exe` 会读取 `data/test_data.txt` 和 `data/weights.txt`。

---

## 三、数据规格

`data/gomoku_data.txt`：

```text
6197                                  ← 第一行：总条数
0.8000 1.0000 0.2000 ... 0.2000 1     ← 16 个特征 + 标签
...
```

- 一个候选点 → 4 个方向 × (我方连子, 我方活口, 对方连子, 对方活口) = 16 个特征；
- 16 个特征都归一化到 0~1：连子数 ÷5、活口数 ÷2；数据文件里的 `0.8000` 表示 4 颗连子，不是“0.8 颗棋”；乘回去就是原数；标签 `0/1` 是答案，不参与归一化；
- 第 1~4 层：这一层的好棋都贴 `1`（最多取 2 个），低一层里原软打分最高的点贴 `0`；
- 第 5 层（普通局面）：原软打分最高的贴 `1`，再随机抽一个贴 `0`；
- 所以一个盘面最多产生 **2 条好样本 + 1 条差样本 = 3 条数据**；第 13 课用 `(7,4)`、`(7,8)` 两条好样本 + `(6,7)` 一条差样本演示；
- 本次运行：**6197 条**，其中标签 1 有 **3572 条**，标签 0 有 **2625 条**；
- 训练集 / 测试集：**4957 / 1240**（80% / 20%）。

`data/weights.txt`：

- 第一行 `16 12`；
- 后面依次是 `w1[12][16]`、`b1[12]`、`w2[12]`、`b2`；
- 一共 217 个参数。

---

## 四、真实运行结果

```text
loaded 6197 rows
train=4957 test=1240
before training accuracy = 57.74%
epoch   1  loss 0.6494  train_acc 62.15%  test_acc 59.19%
epoch  10  loss 0.3442  train_acc 85.35%  test_acc 83.95%
epoch  20  loss 0.3168  train_acc 84.04%  test_acc 82.50%
epoch  30  loss 0.3090  train_acc 86.75%  test_acc 84.92%
epoch  40  loss 0.2994  train_acc 85.94%  test_acc 83.55%
epoch  50  loss 0.2944  train_acc 85.96%  test_acc 84.35%
epoch  60  loss 0.2873  train_acc 86.71%  test_acc 83.87%
epoch  70  loss 0.2810  train_acc 77.95%  test_acc 75.73%
epoch  80  loss 0.2794  train_acc 88.44%  test_acc 85.48%
after training accuracy = 85.48%
improvement = +27.74%
weights saved to data/weights.txt
```

战术专项（每类 200 题，固定测试种子）：

```text
weights: data/weights.txt
1 自己马上赢           200 题  对 200  正确率 100.0%
2 堵对手马上赢        200 题  对 200  正确率 100.0%
3 自己做活四           200 题  对 200  正确率 100.0%
4 堵对手做活四        200 题  对 198  正确率  99.0%
5 冲突：先赢再堵     200 题  对 200  正确率 100.0%
6 冲突：先堵再做     200 题  对 200  正确率 100.0%
7 冲突：先做再堵     200 题  对 200  正确率 100.0%
```

随机网络（`tactics_test.exe random`）：四层分别 11.0% / 22.5% / 20.5% / 19.0%，三种冲突都是 0%。

对局：

```text
20 games vs random: network wins 20, random wins 0, draw 0
20 games: rule algorithm (black) wins 20, neural network (white) wins 0, draw 0
```

选点演示：

```text
candidate points = 40
network picks (7,4), score = 0.999
```

> `(7,4)` 和 `(7,8)` 的 16 个特征完全一样，都是第 3 层的“做活四”好棋；网络给它们同分，主程序按扫描顺序选 `(7,4)`。

---

## 五、这一版改了什么

- 规则老师升级：`teacher.cpp` 里的 `heuristic_move` 先按“自己马上赢 → 对手马上赢 → 自己做活四 → 对手做活四”找层，同一层里再用原软打分选最高；`heuristic_move_v1` 保留旧软打分。
- 训练标签升级：第 1~4 层的好棋都贴 1，低一层最像的点贴 0；普通局面仍一正一负。
- 数据量从 1254 增加到 6197；学习率从 0.5 改成 0.3，保证网页和 C++ 训练结果对齐。
- 对弈时不再有“战术层 + 网络”的混合版本：`human_vs_net*.cpp` 只调用网络；规则老师只负责造数据。
- 新增 `tactics_test.cpp` 做战术专项验收；删除 `tactics.*`、`threat_diag.cpp`、`human_vs_net_smart.cpp`。
- 网页的“完整程序”页顶部和结算页新增直接下棋入口：按钮统一叫「下棋」，绿色突出显示，不用等演示或训练算完，点击立刻打开全屏棋盘；右上角 × 关闭，顶部有“再来一局”。可以选规则老师 v1/v2、训练前网络、训练后候选点版、训练后全盘版。

---

## 六、注意

1. 第 30 课的“完整程序”按三大段汇总了 `code/` 里的主线文件；实际运行仍是分别编译各自的 `.cpp`。
2. `tactics_test.exe` 不加参数时读 `data/weights.txt`；加 `random` 时用种子 12345 的随机网络。
3. 网页和 C++ 使用同一套数据顺序、同一套随机数、同一套特征和同一套训练公式；本次 LR=0.3，训练 80 轮后两边都是 85.48%。
4. 网络的 16 个特征里没有坐标，所以同样形状、同样活口的点可能同分；主程序按扫描顺序选。
5. 后续 CNN / Rapfi 数据和程序保留着，属于下一阶段扩展，不在 30 课主线里。
