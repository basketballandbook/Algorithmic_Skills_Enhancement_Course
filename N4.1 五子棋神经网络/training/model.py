"""策略 + 价值双头网络。策略头复用此前的 93,025 参数策略网络。"""
import torch
import torch.nn as nn
import torch.nn.functional as F

from gomoku import SIZE


class PolicyValueNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.c1 = nn.Conv2d(2, 32, 3, padding=1)
        self.c2 = nn.Conv2d(32, 64, 3, padding=1)
        self.c3 = nn.Conv2d(64, 64, 3, padding=1)
        self.c4 = nn.Conv2d(64, 64, 3, padding=1)
        self.head = nn.Conv2d(64, 1, 1)
        self.vf1 = nn.Linear(64, 64)
        self.vf2 = nn.Linear(64, 1)

    def trunk(self, x):
        x = torch.relu(self.c1(x))
        x = torch.relu(self.c2(x))
        x = torch.relu(self.c3(x))
        x = torch.relu(self.c4(x))
        return x

    def forward(self, x):
        z = self.trunk(x)
        logits = self.head(z).reshape(-1, SIZE * SIZE)
        pooled = F.avg_pool2d(z, SIZE).reshape(x.shape[0], 64)
        value = torch.tanh(self.vf2(torch.relu(self.vf1(pooled)))).reshape(-1)
        return logits, value

    def policy_only(self, x):
        z = self.trunk(x)
        return self.head(z).reshape(-1, SIZE * SIZE)


def load_from_policy(device, policy_ckpt='../code/data/policy_cnn.pt'):
    net = PolicyValueNet().to(device)
    sd = torch.load(policy_ckpt, map_location='cpu', weights_only=True)
    missing, unexpected = net.load_state_dict(sd, strict=False)
    # c1..c4 和 head 从旧策略网络加载；vf1/vf2 是新初始化的价值头
    return net, missing, unexpected


class ValueNet(nn.Module):
    """独立的局面价值网络，不共享策略网络的权重。"""
    def __init__(self):
        super().__init__()
        self.c1 = nn.Conv2d(2, 32, 3, padding=1)
        self.c2 = nn.Conv2d(32, 64, 3, padding=1)
        self.c3 = nn.Conv2d(64, 64, 3, padding=1)
        self.c4 = nn.Conv2d(64, 64, 3, padding=1)
        self.vf1 = nn.Linear(64, 64)
        self.vf2 = nn.Linear(64, 1)

    def forward(self, x):
        z = torch.relu(self.c1(x))
        z = torch.relu(self.c2(z))
        z = torch.relu(self.c3(z))
        z = torch.relu(self.c4(z))
        pooled = F.avg_pool2d(z, SIZE).reshape(x.shape[0], 64)
        return torch.tanh(self.vf2(torch.relu(self.vf1(pooled)))).reshape(-1)


class PolicyNet(nn.Module):
    """纯策略网络：与原来的 93,025 参数策略网络结构完全一致。"""
    def __init__(self):
        super().__init__()
        self.c1 = nn.Conv2d(2, 32, 3, padding=1)
        self.c2 = nn.Conv2d(32, 64, 3, padding=1)
        self.c3 = nn.Conv2d(64, 64, 3, padding=1)
        self.c4 = nn.Conv2d(64, 64, 3, padding=1)
        self.head = nn.Conv2d(64, 1, 1)

    def forward(self, x):
        x = torch.relu(self.c1(x))
        x = torch.relu(self.c2(x))
        x = torch.relu(self.c3(x))
        x = torch.relu(self.c4(x))
        return self.head(x).reshape(-1, 225)
