/* 论文拆解 · DeepSeek 专题（补充，id 132 起） */
PAPERS.push(
  {
    id:132, title:'DeepSeek-VL', en:'DeepSeek-VL: Towards Real-World Vision-Language Understanding', year:2024, from:'DeepSeek',
    claim:'第一代多模态模型，重点解决“真实场景里的图”而不是考卷图。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：数据配比刻意偏向真实场景——网页截图、图表、PDF、低分辨率照片，而不是干净的学术数据集。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：混合视觉编码器——同时用高层语义编码器和低层细节编码器，兼顾“看懂”和“看清”。'},
      {n:3, tag:'minor', txt:'视觉塔 + 投影层 + 语言模型，结构不新。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'minor', txt:'三阶段训练：先对齐、再多模态预训练、最后 SFT。'},
      {n:6, tag:'minor', txt:'在真实场景的图文问答上评测。'},
      {n:7, tag:'minor', txt:'开源 1.3B / 7B 两个尺寸。'}
    ]
  },
  {
    id:133, title:'DeepSeek-Coder-V2', en:'DeepSeek-Coder-V2: Breaking the Barrier of Closed-Source Models', year:2024, from:'DeepSeek',
    claim:'用 MoE 把代码模型做到开源第一梯队，同时支持 338 种语言。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：6 万亿 token，覆盖 338 种编程语言，并加入数学与通用语料，避免“只会写代码”。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：仓库级依赖分析 + 填空式训练，让模型理解跨文件上下文。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：MoE 架构（236B 总参数 / 21B 激活），代码任务上稀疏激活收益特别明显。'},
      {n:4, tag:'none', txt:'下一词预测 + 填空。'},
      {n:5, tag:'minor', txt:'上下文从 16K 扩到 128K。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：以“逼近闭源模型”作为主要评估结论，直接对标当时的商业代码模型。'},
      {n:7, tag:'minor', txt:'开源，成为国内代码补全工具的重要底座。'}
    ]
  },
  {
    id:134, title:'DeepSeek-Prover-V2', en:'DeepSeek-Prover-V2: Advancing Formal Mathematical Reasoning', year:2025, from:'DeepSeek',
    claim:'先把大定理拆成小引理，再逐个证——形式化证明开始走向规模化。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：用“子目标分解”构造训练数据——把复杂定理拆成可独立验证的小引理。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：证明被组织成“引理树”，而不是一条长文本链，这样每一步都能被 Lean 单独检查。'},
      {n:3, tag:'minor', txt:'语言模型生成 Lean 代码，结构沿用。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：证明助手（Lean）的验证结果直接当奖励信号，绝对客观，没有“看起来对”的空间。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：子目标级别的强化学习——哪个引理证出来了就奖励哪一段，信号比整题对错稠密得多。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：以形式化证明通过率评估，杜绝了自然语言数学评测里“蒙对”的可能。'},
      {n:7, tag:'minor', txt:'开源模型与数据，推动自动定理证明方向。'}
    ]
  },
  {
    id:135, title:'DeepSeek-OCR', en:'DeepSeek-OCR: Contexts Optical Compression', year:2025, from:'DeepSeek',
    claim:'把长文档“压缩成视觉 token”，让模型用眼睛读而不是逐字扫。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：把文本渲染成图像再编码——一页文档被压成很少的视觉 token，输入长度大幅缩短。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：用“光学压缩”替代文本 token 序列，长文档的表示效率提升一个数量级。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：视觉编码器 + 语言解码器的两段式结构，视觉侧做压缩、语言侧做还原。'},
      {n:4, tag:'minor', txt:'重建损失 + 语言建模损失。'},
      {n:5, tag:'minor', txt:'分分辨率训练，兼顾精度与压缩比。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：以“压缩比 vs 还原准确率”这条曲线来评估，而不是单看识别率。'},
      {n:7, tag:'minor', txt:'开源，探索了长上下文的另一条路。'}
    ]
  },
  {
    id:136, title:'DeepSeek-V3.2-Exp / DSA', en:'DeepSeek Sparse Attention', year:2025, from:'DeepSeek',
    claim:'用“闪电索引器 + 精选 top-k”，把长上下文的注意力成本按数量级砍下来。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：用轻量的索引器给每个 token 算一个“相关度分数”，只保留分数最高的一小部分做注意力。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：稀疏注意力是端到端训练的，不是推理时硬剪枝——模型自己学会“该看谁”。'},
      {n:4, tag:'none', txt:'语言模型目标。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：索引器训练和主模型训练解耦，先训索引再联合微调，稳定且便宜。'},
      {n:6, tag:'minor', txt:'长上下文基准 + 推理成本对比。'},
      {n:7, tag:'core', txt:'<b>整篇的目标</b>：把长文本推理的价格打下来，是“上下文越长越贵”这个问题的正面回应。'}
    ]
  },
  {
    id:137, title:'Fire-Flyer AI-HPC', en:'Fire-Flyer AI-HPC: A Cost-Effective Software-Hardware Co-Design', year:2024, from:'DeepSeek',
    claim:'不谈模型，专门讲“怎么用更少的钱堆出能训大模型的集群”。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'不涉及模型。'},
      {n:4, tag:'none', txt:'不涉及。'},
      {n:5, tag:'core', txt:'<b>整篇在这一环</b>：软硬件协同设计——网络拓扑、存储分层、并行策略、容错，都在为“大规模训练要花多少钱”服务。'},
      {n:6, tag:'minor', txt:'用实际训练任务的吞吐和成本来验证。'},
      {n:7, tag:'core', txt:'<b>价值也在这</b>：它解释了 DeepSeek 为什么能把训练成本压得那么低——基础设施本身就是竞争力。'}
    ]
  },
  {
    id:138, title:'DeepSeek-V3 硬件反思', en:'Insights into DeepSeek-V3: Scaling Challenges and Reflections on Hardware', year:2025, from:'DeepSeek',
    claim:'把训练大模型时踩到的硬件坑摊开讲，给下一代芯片设计提要求。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：论证了 MoE + MLA 这个组合为什么最适合当下的硬件约束（显存带宽、互联带宽）。'},
      {n:4, tag:'none', txt:'不涉及。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：分析 FP8 训练的数值稳定、通信与计算重叠、显存墙，这些都是大规模训练的真实瓶颈。'},
      {n:6, tag:'none', txt:'不涉及。'},
      {n:7, tag:'core', txt:'<b>核心创新</b>：直接给芯片设计提建议——未来 AI 硬件该往哪优化（带宽、互联、低精度）。这在论文里很少见。'}
    ]
  }
);
