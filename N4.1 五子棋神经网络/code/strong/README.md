# 纯 C++ 强 AI（方法 A：自己导出权重）

第 31 课《更强大的神经网络在等你少年》的网页棋盘，背后是这里的纯 C++ 引擎。
它不使用 PyTorch / LibTorch；运行时只读两个 float32 权重文件。

## 模型

- 策略：Rapfi 2025 老师训练出来的 `rapfi_policy.pt`，93,025 参数；
- 价值：独立的 `value_net.pt`，97,185 参数；
- 搜索：MCTS，`C_PUCT=1.5`，`TOPK=16`，每步 64 次模拟（和训练记录一致）。

模型结构：

```text
策略：Conv(2→32,3×3,pad1)+ReLU
      → Conv(32→64,3×3,pad1)+ReLU
      → Conv(64→64,3×3,pad1)+ReLU
      → Conv(64→64,3×3,pad1)+ReLU
      → Conv(64→1,1×1)  → 225 个 logits
价值：同样 4 层卷积 → 全局平均池化(64)
      → Linear 64→64 + ReLU → Linear 64→1 + tanh
```

## 文件

| 文件 | 作用 |
|---|---|
| `export_weights.py` | 从 PyTorch 的 `.pt` 提取权重，写成两个二进制文件 |
| `rapfi_policy_weights.bin` | 93,025 个 float32，372,100 字节 |
| `value_net_weights.bin` | 97,185 个 float32，388,740 字节 |
| `strong_ai.cpp` | 纯 C++ 网络前向 + MCTS + 命令行对弈 |
| `strong_ai.exe` | Windows 原生命令行程序（可以不需要） |

## 提取权重

在 `code/strong/` 下：

```bash
python export_weights.py
```

脚本会读取：

```text
../../training/checkpoints/rapfi_policy.pt
../../training/checkpoints/value_net.pt
```

并生成两个 `.bin`。

## 编译原生 C++

MinGW / g++：

```bash
g++ -std=c++11 -O3 -o strong_ai.exe strong_ai.cpp
```

运行（需在 `code/strong/` 下，因为程序要读当前目录的权重）：

```bash
strong_ai.exe
```

可以和你下一盘；AI 用 64 次 MCTS，思考约 2 秒/手（视电脑而定）。

测试网络输出和 MCTS：

```bash
strong_ai.exe --test
```

## 编译成网页 WebAssembly

第 31 课需要 Emscripten。安装后：

```bash
em++ -std=c++11 -O3 strong_ai.cpp -o ../../js/strong_ai.js \
  -s WASM=1 -s SINGLE_FILE=1 -s MODULARIZE=1 \
  -s EXPORT_NAME=StrongAIModule -s ENVIRONMENT=web \
  -s ALLOW_MEMORY_GROWTH=1 -s FORCE_FILESYSTEM=1 \
  -s EXPORTED_FUNCTIONS="['_ai_init','_ai_move','_ai_last_visits','_ai_policy_probs','_ai_value','_malloc','_free']" \
  -s EXPORTED_RUNTIME_METHODS="['ccall','cwrap','HEAP32','HEAPF32']" \
  --embed-file rapfi_policy_weights.bin@rapfi_policy_weights.bin \
  --embed-file value_net_weights.bin@value_net_weights.bin
```

生成的 `js/strong_ai.js` 已经把 wasm 和两个权重都嵌进去；第 31 课的页面不需要再请求 `.wasm` 或 `.bin`，断网也能打开。

## 验证

- C++ 策略 top-5 和 PyTorch 一致（1e-6 级别）；
- C++ 价值输出和 PyTorch 一致（1e-6 级别）；
- C++ MCTS 64 次模拟与 Python MCTS 64 次模拟选点一致（中心标准局面都选 `(7,8)`）；
- 网页使用 WASM 的同一份 C++，选点与原生 C++ 一致。
