/* 论文拆解 · DeepSeek 专题（id 121 起） */
PAPERS.push(
  {
    id:121, title:'DeepSeek LLM', en:'DeepSeek LLM: Scaling Open-Source Language Models with Longtermism', year:2024, from:'DeepSeek',
    claim:'先老老实实把缩放定律摸清楚，再动手训大模型。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：2 万亿 token 的中英混合语料，并公开了配比和清洗策略——当时国内少见的透明度。'},
      {n:2, tag:'none', txt:'BPE 分词，沿用。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：先在小规模上做缩放定律实验，拟合出“参数-数据-算力”的关系，再据此决定 7B / 67B 的配置。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：把“先做缩放实验、再训大模型”当成标准流程，训练过程极其稳（没有 loss spike）。'},
      {n:6, tag:'minor', txt:'在中文和英文基准上评测。'},
      {n:7, tag:'core', txt:'开源权重 + 完整技术报告，是 DeepSeek 系列“公开配方”传统的起点。'}
    ]
  },
  {
    id:122, title:'DeepSeek Coder', en:'DeepSeek-Coder: When the Large Language Model Meets Programming', year:2023, from:'DeepSeek',
    claim:'用 87% 的代码数据训模型，把“看仓库”这件事做对了。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：数据里 87% 是代码，而且做了<b>仓库级</b>的去重和依赖分析——不是简单拼文件。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：训练时用“填空”（FIM）方式构造样本，让模型能做代码补全而不是只会续写。'},
      {n:3, tag:'minor', txt:'Decoder-only Transformer，结构沿用。'},
      {n:4, tag:'minor', txt:'下一词预测 + 填空任务混合。'},
      {n:5, tag:'minor', txt:'16K 上下文窗口，长文件也能处理。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：用跨文件、仓库级的编程任务来评估，而不是只刷函数级基准。'},
      {n:7, tag:'core', txt:'开源多尺寸版本，成了国内代码助手的重要底座。'}
    ]
  },
  {
    id:123, title:'DeepSeekMoE', en:'DeepSeekMoE: Towards Ultimate Expert Specialization', year:2024, from:'DeepSeek',
    claim:'把专家切得更碎、再留出几个“公共专家”，参数利用率大幅提升。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：细粒度专家切分（把每个专家切得更小、数量更多）+ 共享专家隔离（留几个专家对所有 token 都生效）。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：负载均衡策略，让专家真正被用起来，避免“有些专家从不被激活”。'},
      {n:6, tag:'minor', txt:'同算力下对比稠密模型。'},
      {n:7, tag:'core', txt:'<b>这一环是它的价值</b>：把 MoE 从“能训”变成“训得省”，直接支撑了后来的 V2 / V3。'}
    ]
  },
  {
    id:124, title:'DeepSeekMath', en:'DeepSeekMath: Pushing the Limits of Mathematical Reasoning', year:2024, from:'DeepSeek',
    claim:'提出 GRPO——一种不用价值网络的强化学习算法，后来成了推理模型的标配。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：1200 亿数学相关 token，从网页里筛出数学内容并做配比，数据工程本身就是成果。'},
      {n:2, tag:'none', txt:'沿用分词。'},
      {n:3, tag:'minor', txt:'基于 DeepSeek-Coder 底座。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：GRPO（组相对策略优化）——同一道题采样一组答案，用组内相对好坏当优势，直接省掉了价值网络。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：省掉价值模型后，显存和计算大幅下降，训练更简单也更稳。'},
      {n:6, tag:'minor', txt:'在数学基准上对比同规模模型。'},
      {n:7, tag:'minor', txt:'GRPO 后来被 DeepSeek-R1 等大量采用，成了公开事实标准。'}
    ]
  },
  {
    id:125, title:'DeepSeek-V2', en:'DeepSeek-V2: A Strong, Economical, and Efficient MoE Language Model', year:2024, from:'DeepSeek',
    claim:'MLA 把 KV 缓存压到 1/20，长上下文推理成本被打下来。',
    stages:[
      {n:1, tag:'minor', txt:'8.1 万亿 token 高质量语料。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：多头潜在注意力（MLA）——把 Key/Value 投影到低维潜向量再还原，KV 缓存降到原来的约 1/20。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：DeepSeekMoE 架构，236B 总参数、每次只激活 21B。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：设备受限的路由 + 负载均衡，让 MoE 在有限硬件上也能高效训练。'},
      {n:6, tag:'minor', txt:'常规基准 + 显存/吞吐对比。'},
      {n:7, tag:'core', txt:'<b>整篇的核心卖点</b>：把“推理成本”做成竞争力，API 价格直接打到行业地板。'}
    ]
  },
  {
    id:126, title:'DeepSeek-V3', en:'DeepSeek-V3 Technical Report', year:2024, from:'DeepSeek',
    claim:'278 万 GPU 小时训完 671B 模型，把成本公开后整个行业重新算了一遍账。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：14.8 万亿 token，配套一整套质量筛选取样策略。'},
      {n:2, tag:'none', txt:'沿用 MLA。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：671B 总参数 / 37B 激活；加多 token 预测（MTP），让每个位置多学几个未来 token。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新三连</b>：FP8 混合精度训练、双流水线（DualPipe）通信计算重叠、无辅助损失的负载均衡。'},
      {n:6, tag:'minor', txt:'与主流模型做能力对比。'},
      {n:7, tag:'core', txt:'<b>冲击波在这一环</b>：训练成本被公开，行业第一次知道做基座到底要多少钱。'}
    ]
  },
  {
    id:127, title:'DeepSeek-R1', en:'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via RL', year:2025, from:'DeepSeek',
    claim:'不做监督微调，纯靠强化学习，模型自己长出了长链推理。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：R1-Zero 证明不用任何冷启动数据也能训出推理能力；R1 才用少量冷启动数据修可读性。'},
      {n:2, tag:'none', txt:'沿用 V3 的词表。'},
      {n:3, tag:'none', txt:'架构完全沿用 V3。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：规则化奖励——只看答案对不对、格式对不对，不用奖励模型，从根上避免“奖励作弊”。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：GRPO 大规模 RL + 多阶段流水（RL → 拒绝采样 → SFT → 再 RL），把推理能力稳定做出来。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：用数学/代码这类可自动判对错的任务评估，并把“思考长度随训练增长”当作观察指标。'},
      {n:7, tag:'core', txt:'<b>影响在这一环</b>：开源权重 + 公开方法，把“推理模型”从少数公司推向整个社区。'}
    ]
  },
  {
    id:128, title:'DeepSeek-VL2', en:'DeepSeek-VL2: Mixture-of-Experts Vision-Language Models', year:2024, from:'DeepSeek',
    claim:'把 MoE 用到多模态上，视觉理解又便宜又能打。',
    stages:[
      {n:1, tag:'minor', txt:'图文对 + OCR + 文档数据，偏重中文场景。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：动态平铺——高分辨率图切成多块分别编码，兼顾清晰度和算力。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：视觉编码器本身也用 MoE，参数量大但激活少。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：语言模型侧用 DeepSeekMoE，视觉侧也做稀疏化，两头都省。'},
      {n:6, tag:'minor', txt:'文档理解、OCR、图表问答等基准。'},
      {n:7, tag:'minor', txt:'开源，成了中文多模态的常用底座。'}
    ]
  },
  {
    id:129, title:'Janus-Pro', en:'Janus-Pro: Unified Multimodal Understanding and Generation', year:2025, from:'DeepSeek',
    claim:'把“看图”和“画图”拆成两条路，一个模型两件事都不拉垮。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：理解数据和生成数据分开配比训练，解决了“混合训练两边都变差”的老问题。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：解耦视觉编码——理解用一套编码器，生成用另一套，避免两个目标互相打架。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：单一 Transformer 主干 + 两条视觉路径，理解和生成共享语言部分。'},
      {n:4, tag:'none', txt:'沿用各自的损失。'},
      {n:5, tag:'minor', txt:'三阶段训练：先对齐，再统一预训练，最后指令微调。'},
      {n:6, tag:'minor', txt:'理解基准与生成基准分别评测。'},
      {n:7, tag:'minor', txt:'开源，小参数模型上性价比很高。'}
    ]
  },
  {
    id:130, title:'DeepSeek-Prover', en:'DeepSeek-Prover-V1.5: Harnessing Proof Assistant Feedback', year:2024, from:'DeepSeek',
    claim:'让模型在 Lean 里真的把数学定理证出来。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：用形式化数学语料 + 合成数据，把自然语言数学题转成 Lean 能验证的形式化版本。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：证明过程表示成一棵可被验证器检查的“策略树”，而不是一段自由文本。'},
      {n:3, tag:'minor', txt:'语言模型生成证明策略。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：用证明助手（Lean）的反馈当奖励——对错由机器判定，绝对客观。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：基于验证结果的强化学习（RMaxTS），让模型在“能证明”这件事上持续变强。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：以“形式化证明通过率”评估，杜绝了自然语言数学评测的作弊空间。'},
      {n:7, tag:'minor', txt:'开源后推动了自动定理证明方向。'}
    ]
  },
  {
    id:131, title:'NSA 稀疏注意力', en:'Native Sparse Attention: Hardware-Aligned and Natively Trainable Sparse Attention', year:2025, from:'DeepSeek',
    claim:'让模型天生就用稀疏注意力训练，长文本又快又不掉点。',
    stages:[
      {n:1, tag:'none', txt:'长文本语料。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：把注意力拆成“压缩的粗粒度 + 精选的细粒度 + 局部窗口”三路，token 表示层次化了。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：原生可训练的稀疏注意力——不是推理时硬剪枝，而是训练时就让模型学会只用一部分。'},
      {n:4, tag:'none', txt:'语言模型目标。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：硬件对齐的分块实现，让稀疏真正变成速度，而不是纸面加速。'},
      {n:6, tag:'minor', txt:'长上下文基准 + 速度对比。'},
      {n:7, tag:'core', txt:'<b>整篇的重点</b>：长文本推理成本显著下降，是解决“上下文越长为啥越慢”的路线之一。'}
    ]
  }
);
