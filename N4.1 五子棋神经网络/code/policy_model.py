# 全盘策略网络：输入 2 张 15×15 棋盘，输出 225 个落点的分数
# 需要安装 PyTorch：pip install torch
import torch
import torch.nn as nn


class PolicyCNN(nn.Module):
    def __init__(self):
        super().__init__()
        # 输入 2 个通道：当前玩家的棋、对手的棋
        self.c1 = nn.Conv2d(2, 32, 3, padding=1)    # 3×3 卷积，输出 32 个棋形通道
        self.c2 = nn.Conv2d(32, 64, 3, padding=1)   # 3×3 卷积，输出 64 个通道
        self.c3 = nn.Conv2d(64, 64, 3, padding=1)   # 继续组合更复杂的棋形
        self.c4 = nn.Conv2d(64, 64, 3, padding=1)   # 第四层卷积
        self.head = nn.Conv2d(64, 1, 1)             # 1×1 卷积，把每个格子变成 1 个分数

    def forward(self, x):
        # x 的形状是 [batch, 2, 15, 15]
        x = torch.relu(self.c1(x))                  # 第一层：ReLU 激活
        x = torch.relu(self.c2(x))                  # 第二层
        x = torch.relu(self.c3(x))                  # 第三层
        x = torch.relu(self.c4(x))                  # 第四层
        x = self.head(x)                            # [batch, 1, 15, 15]
        return x.reshape(-1, 225)                   # 拉平成 225 个落点分数


if __name__ == '__main__':
    net = PolicyCNN()                               # 创建网络
    print(net)                                      # 打印每一层
    print('参数总数:', sum(p.numel() for p in net.parameters()))  # 打印参数总数 93,025
