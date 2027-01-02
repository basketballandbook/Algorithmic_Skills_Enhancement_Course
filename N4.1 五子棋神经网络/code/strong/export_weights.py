"""把 PyTorch 的强模型权重导出成纯 C++ 可读的 float32 二进制。

    python export_weights.py
运行位置：code/strong（或任意位置，脚本按自身所在目录找文件）。

输出：
    rapfi_policy_weights.bin   93,025 个 float32
    value_net_weights.bin      97,185 个 float32

顺序固定：
策略网络：c1.weight, c1.bias, c2.weight, c2.bias, c3.weight, c3.bias,
          c4.weight, c4.bias, head.weight, head.bias
价值网络：c1.weight, c1.bias, c2.weight, c2.bias, c3.weight, c3.bias,
          c4.weight, c4.bias, vf1.weight, vf1.bias, vf2.weight, vf2.bias
"""
from pathlib import Path
import numpy as np
import torch

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
CKPT = ROOT / "training" / "checkpoints"

POLICY_ORDER = [
    "c1.weight", "c1.bias", "c2.weight", "c2.bias",
    "c3.weight", "c3.bias", "c4.weight", "c4.bias",
    "head.weight", "head.bias",
]
VALUE_ORDER = [
    "c1.weight", "c1.bias", "c2.weight", "c2.bias",
    "c3.weight", "c3.bias", "c4.weight", "c4.bias",
    "vf1.weight", "vf1.bias", "vf2.weight", "vf2.bias",
]


def export(src, order, dst):
    sd = torch.load(src, map_location="cpu", weights_only=True)
    if not isinstance(sd, dict):
        raise TypeError(f"{src} is not a state_dict")
    missing = [k for k in order if k not in sd]
    if missing:
        raise KeyError(f"{src} missing: {missing}")
    arrays = []
    for key in order:
        arr = sd[key].detach().cpu().numpy().astype("<f4").reshape(-1)
        arrays.append(arr)
    all_arr = np.concatenate(arrays).astype("<f4")
    all_arr.tofile(dst)
    print(f"{src.name} -> {dst.name}: {all_arr.size} floats, {dst.stat().st_size} bytes")
    print("  pieces:", ", ".join(f"{k}={sd[k].numel()}" for k in order))


def main():
    export(CKPT / "rapfi_policy.pt", POLICY_ORDER, HERE / "rapfi_policy_weights.bin")
    export(CKPT / "value_net.pt", VALUE_ORDER, HERE / "value_net_weights.bin")


if __name__ == "__main__":
    main()
