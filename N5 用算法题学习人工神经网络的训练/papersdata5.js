/* 论文拆解 · 新论文（id 101 起，2022 年以后的关键工作） */
PAPERS.push(
  {
    id:101, title:'Chinchilla', en:'Training Compute-Optimal Large Language Models', year:2022, from:'DeepMind',
    claim:'纠正了整个行业的配方：模型和数据的规模应该同比例增长。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：指出“参数涨、数据不涨”是错的——最优配比大约是每个参数配 20 个 token，当时几乎所有大模型的数据都严重不足。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：用 70B 的小模型打败 280B 的大模型，证明“数据喂够”比“模型更大”更划算。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：系统性地扫过几百个训练配置，拟合出“给定算力，参数和数据该怎么分”的经验公式。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：用训练损失来比较不同规模模型，而不是逐任务跑基准。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:102, title:'Self-Consistency', en:'Self-Consistency Improves Chain of Thought Reasoning', year:2022, from:'Google Brain',
    claim:'同一个问题多问几遍，取出现最多的那个答案，准确率就上去了。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'模型不动。'},
      {n:4, tag:'none', txt:'不训练。'},
      {n:5, tag:'none', txt:'不涉及训练。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：用“多次采样 + 多数投票”来提升推理准确率，把采样多样性当成一种免费的性能来源。'},
      {n:7, tag:'core', txt:'<b>落地在这一环</b>：不需要任何训练，纯推理时加速，成为推理模型的标配技巧。'}
    ]
  },
  {
    id:103, title:'Constitutional AI', en:'Constitutional AI: Harmlessness from AI Feedback', year:2022, from:'Anthropic',
    claim:'让 AI 按一份“宪法”自我批评、自我修正，用 AI 反馈替代一部分人工标注。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：宪法条款 + AI 生成的对错判断，把人工偏好标注大幅替换成 AI 自动生成。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'模型不动。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：自我批评 + 修订的两阶段，加上基于 AI 反馈的偏好训练（RLAIF）。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：用“原则 → AI 评判 → 偏好模型”的流程，让对齐过程可规模化。'},
      {n:6, tag:'minor', txt:'用有害性/有用性的人工评测对比 RLHF。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:104, title:'LLaVA', en:'Visual Instruction Tuning', year:2023, from:'University of Wisconsin / Microsoft',
    claim:'用一句“把图片变成描述”的指令数据微调，普通语言模型就变成了多模态模型。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：用 GPT-4 把图片转成对话数据（Visual Instruction Data），解决了多模态指令数据几乎不存在的问题。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：视觉编码器的输出通过一个线性投影接到语言模型，图像被“翻译”成 token。'},
      {n:3, tag:'minor', txt:'CLIP 视觉塔 + 投影层 + 语言模型，结构其实很简单。'},
      {n:4, tag:'none', txt:'下一词预测，沿用。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：两阶段训练——先对齐投影层，再指令微调，成本极低。'},
      {n:6, tag:'minor', txt:'在视觉问答和多模态对话基准上评测。'},
      {n:7, tag:'core', txt:'<b>开源价值最大</b>：成本低、可复现，成了开源多模态模型的事实基线。'}
    ]
  },
  {
    id:105, title:'DINOv2', en:'DINOv2: Learning Robust Visual Features without Supervision', year:2023, from:'Meta AI',
    claim:'纯自监督训出来的视觉特征，不用微调就能直接当通用工具用。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：LVD-142M——用自监督模型去筛相似图，自动整理出一个高质量、多样性足够的数据集。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：目标是得到“开箱即用”的特征，不需要为下游任务再训练。'},
      {n:3, tag:'minor', txt:'ViT 主干，沿用。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：图像级 + 块级两种自监督损失联合，再加去噪和正则技巧防坍缩。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：大规模、长时间训练 + 蒸馏，把大模型的能力压到多种尺寸的模型里。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：以“冻结特征直接接线性层”的方式评测，而不是微调后再比。'},
      {n:7, tag:'minor', txt:'特征可以直接用于检索、分割、深度估计，成了一个通用视觉组件。'}
    ]
  },
  {
    id:106, title:'Tree of Thoughts', en:'Tree of Thoughts: Deliberate Problem Solving with LLMs', year:2023, from:'Princeton / Google DeepMind',
    claim:'让模型不只往前走一条线，而是像下棋一样先在原地搜索。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'模型不动。'},
      {n:4, tag:'none', txt:'不训练。'},
      {n:5, tag:'none', txt:'不涉及训练。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：在一类需要“试错 + 回退”的任务上评估，证明搜索比一次性生成强得多。'},
      {n:7, tag:'core', txt:'<b>整篇在这一环</b>：把推理变成树搜索——生成多个思路、评估、回溯、再深入，代价是调用次数成倍增加。'}
    ]
  },
  {
    id:107, title:'Toolformer', en:'Toolformer: Language Models Can Teach Themselves to Use Tools', year:2023, from:'Meta AI',
    claim:'让模型自己学会“什么时候该调计算器、什么时候该查维基”。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：用模型自己生成大量“调用工具”的候选样本，再用“调用后损失有没有下降”自动筛选——完全不需要人工标注。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'minor', txt:'模型结构不变，只是学会输出特殊的调用标记。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：以“加了工具调用之后，预测下一个 token 的损失是否变小”作为筛选标准。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：自监督地构造训练数据并微调，让工具使用变成模型的内在能力。'},
      {n:6, tag:'minor', txt:'在需要计算、检索、翻译的任务上对比。'},
      {n:7, tag:'core', txt:'<b>影响很大</b>：它开了“模型自己决定调工具”这个方向，今天的 function calling 都是这个思路。'}
    ]
  },
  {
    id:108, title:'LLaMA 2', en:'Llama 2: Open Foundation and Fine-Tuned Chat Models', year:2023, from:'Meta AI',
    claim:'把“可商用”的开源底座和对话模型一起放出来。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：2 万亿 token 的公开数据，并公开了数据配比和清洗思路。'},
      {n:2, tag:'none', txt:'BPE，沿用。'},
      {n:3, tag:'minor', txt:'架构小改（GQA、更长上下文），没有结构性突破。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：完整公开了对齐配方——SFT → 拒绝采样 → RLHF 三阶段，并给出安全微调的细节。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：除了能力，还系统性地评估“有用性 vs 安全性”这对矛盾，引入了红队测试。'},
      {n:7, tag:'core', txt:'<b>这一环是它的定位</b>：可商用授权 + 开放权重，直接催生了大量商业应用。'}
    ]
  },
  {
    id:109, title:'Mistral 7B', en:'Mistral 7B', year:2023, from:'Mistral AI',
    claim:'70 亿参数打赢 130 亿，靠的是几个不起眼但有效的结构选择。',
    stages:[
      {n:1, tag:'none', txt:'未公开具体数据。'},
      {n:2, tag:'none', txt:'BPE，词表做了调整。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：滑动窗口注意力（省算力）+ 分组查询注意力（省 KV 显存），两个已有技术的组合拳。'},
      {n:4, tag:'none', txt:'下一词预测，沿用。'},
      {n:5, tag:'none', txt:'训练细节披露很少。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：以“同参数量的效率”作为卖点，用基准证明小模型也能很强。'},
      {n:7, tag:'core', txt:'<b>最关键的一步</b>：Apache 2.0 开源，直接引爆了本地部署生态。'}
    ]
  },
  {
    id:110, title:'Mixtral 8x7B', en:'Mixtral of Experts', year:2023, from:'Mistral AI',
    claim:'8 个专家每次只用 2 个，参数量像大模型，速度像小模型。',
    stages:[
      {n:1, tag:'none', txt:'未公开。'},
      {n:2, tag:'none', txt:'BPE，沿用。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：稀疏混合专家——每个 token 只路由到 8 个专家中的 2 个，总参数 47B 但每次只激活 13B。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：路由器的负载均衡，让专家被均匀使用，否则训练会塌。'},
      {n:6, tag:'minor', txt:'在多个基准上对比同规模稠密模型。'},
      {n:7, tag:'core', txt:'<b>卖点在这一环</b>：推理成本接近 13B 模型，能力接近更大模型，是“性价比”路线的代表。'}
    ]
  },
  {
    id:111, title:'vLLM / PagedAttention', en:'Efficient Memory Management for LLM Serving with PagedAttention', year:2023, from:'UC Berkeley',
    claim:'把操作系统的“分页”搬到 KV 缓存上，服务吞吐提升一个数量级。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'模型不动。'},
      {n:4, tag:'none', txt:'不涉及。'},
      {n:5, tag:'none', txt:'不涉及。'},
      {n:6, tag:'none', txt:'不涉及。'},
      {n:7, tag:'core', txt:'<b>整篇都在这一环</b>：用分页管理 KV 缓存，消除显存碎片；配合连续批处理，让 GPU 利用率从三四成提到八九成。'}
    ]
  },
  {
    id:112, title:'FlashAttention-2', en:'FlashAttention-2: Faster Attention with Better Parallelism', year:2023, from:'Stanford',
    claim:'同样的数学，把 GPU 的每个核心都用满，速度又翻了一倍。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'数学上仍与标准注意力等价。'},
      {n:4, tag:'none', txt:'不涉及。'},
      {n:5, tag:'none', txt:'不涉及。'},
      {n:6, tag:'none', txt:'不涉及。'},
      {n:7, tag:'core', txt:'<b>整篇都在这一环</b>：减少非矩阵运算、优化线程块划分、改进工作分配，把 GPU 占用率拉满，比第一代快约 2 倍。'}
    ]
  },
  {
    id:113, title:'LLaMA 3', en:'The Llama 3 Herd of Models', year:2024, from:'Meta AI',
    claim:'用 15 万亿 token 和小词表以外的各种工程优化，把开源模型推到接近闭源的水平。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：15 万亿 token 的训练数据（是 LLaMA 2 的 7 倍多），配上一整套数据清洗、去重、质量分类的流水线。'},
      {n:2, tag:'minor', txt:'词表从 32K 扩到 128K，多语言和代码效率提升。'},
      {n:3, tag:'minor', txt:'架构小改（GQA、注意力掩码优化），没有大突破。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：大规模训练的工程稳定性——故障恢复、并行策略、长上下文分阶段训练，这些细节首次被详细披露。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：把“后训练”拆成 SFT → 拒绝采样 → DPO 等多轮，并公布了大量人工评估方法。'},
      {n:7, tag:'core', txt:'<b>价值在这一环</b>：开源权重 + 完整技术报告，把可复现性推到了新高度。'}
    ]
  },
  {
    id:114, title:'DeepSeek-V2', en:'DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model', year:2024, from:'DeepSeek',
    claim:'用多头潜在注意力把 KV 缓存压到几十分之一，推理成本大幅下降。',
    stages:[
      {n:1, tag:'minor', txt:'8.1 万亿 token 高质量语料。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：MLA（多头潜在注意力）——把 Key/Value 压到一个低维潜向量再还原，KV 缓存降到原来的约 1/20。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：MoE 架构，236B 总参数、每次只激活 21B，兼顾能力与成本。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：负载均衡策略和设备受限的路由，让 MoE 训练既稳又省。'},
      {n:6, tag:'minor', txt:'常规基准 + 成本对比。'},
      {n:7, tag:'core', txt:'<b>最大的意义在这一环</b>：把“推理成本”做成了核心竞争力，API 价格直接打到行业地板。'}
    ]
  },
  {
    id:115, title:'DeepSeek-V3', en:'DeepSeek-V3 Technical Report', year:2024, from:'DeepSeek',
    claim:'671B 参数、只用 278 万 GPU 小时就训完了，把大模型训练成本打下来一个量级。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：14.8 万亿 token，并配套一整套数据质量与去重策略。'},
      {n:2, tag:'none', txt:'沿用 MLA。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：MoE 架构 —— 671B 总参数、每次激活 37B，外加多 token 预测（MTP）提升训练信号密度。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：FP8 混合精度训练 + 通信与计算重叠 + 无辅助损失的负载均衡，把训练效率推到了极致。'},
      {n:6, tag:'minor', txt:'与主流闭源模型做能力对比。'},
      {n:7, tag:'core', txt:'<b>行业冲击在这一环</b>：训练成本被公开后，整个行业重新评估了“做基座模型到底要多少钱”。'}
    ]
  },
  {
    id:116, title:'DeepSeek-R1', en:'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via RL', year:2025, from:'DeepSeek',
    claim:'不做监督微调，只靠强化学习，模型自己就学会了长链推理。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：证明冷启动数据极少甚至没有，也能靠 RL 让模型长出推理能力（R1-Zero）。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'架构沿用 V3。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：规则化奖励（答案对错 + 格式），不依赖奖励模型，避免了“奖励作弊”。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：GRPO 强化学习 + 多阶段训练（RL → 拒绝采样 → 再 SFT → 再 RL），把推理能力稳定地做出来。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：用数学和代码这类“可自动判对错”的任务来评估推理能力，并把推理长度作为观察对象。'},
      {n:7, tag:'core', txt:'<b>影响在这一环</b>：开源权重 + 公开训练方法，让“推理模型”从少数公司走向整个社区。'}
    ]
  },
  {
    id:117, title:'Stable Diffusion 3 / MMDiT', en:'Scaling Rectified Flow Transformers for High-Resolution Image Synthesis', year:2024, from:'Stability AI',
    claim:'用多模态 Transformer 双流结构 + 整流流，把文本渲染和复杂构图又抬了一档。',
    stages:[
      {n:1, tag:'minor', txt:'大规模图文数据，配合精细化描述（caption）改写。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：图像 token 和文本 token 各走一条流，再用联合注意力交互——两种模态的表示不再混在一起。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：MMDiT——用 Transformer 替掉 U-Net，文本和图像两组参数各自独立。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：整流流（rectified flow）目标，让采样路径更直、步数更少。'},
      {n:5, tag:'minor', txt:'分辨率分阶段训练等工程手段。'},
      {n:6, tag:'minor', txt:'人工偏好评估 + 自动指标，重点看文字渲染正确率。'},
      {n:7, tag:'minor', txt:'开源权重，继续扩大社区生态。'}
    ]
  },
  {
    id:118, title:'Sora（技术报告）', en:'Video generation models as world simulators', year:2024, from:'OpenAI',
    claim:'把视频切成时空小块塞进扩散 Transformer，生成长达一分钟的连贯视频。',
    stages:[
      {n:1, tag:'minor', txt:'报告未披露数据细节，只说是大规模视频 + 图像混合训练。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：时空 patch——把视频压缩成一系列小方块，不同分辨率、时长都能统一表示。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：DiT 架构用于视频，配合视频压缩网络降低序列长度。'},
      {n:4, tag:'none', txt:'扩散去噪目标，沿用。'},
      {n:5, tag:'none', txt:'未披露。'},
      {n:6, tag:'minor', txt:'官方展示以观感为主，缺乏严谨基准。'},
      {n:7, tag:'core', txt:'<b>它的主张在这一环</b>：把视频生成看成“世界模拟器”的雏形，能力边界被重新定义。'}
    ]
  },
  {
    id:119, title:'SAM 2', en:'SAM 2: Segment Anything in Images and Videos', year:2024, from:'Meta AI',
    claim:'从“分割图片里的东西”升级到“分割视频里一直在动的东西”。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：SA-V 视频分割数据集——约 5 万段视频、60 万个掩码，靠数据引擎把标注滚出来。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：把视频当成“带记忆的图像序列”，用记忆库保存之前的帧信息。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：流式处理的 Transformer + 记忆注意力，可以实时跟踪任意物体。'},
      {n:4, tag:'none', txt:'沿用分割损失。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：数据引擎 + 记忆机制的联合训练，让零样本视频分割成为可能。'},
      {n:6, tag:'minor', txt:'J&amp;F 指标（区域相似度 + 边界准确度）。'},
      {n:7, tag:'core', txt:'<b>定位在这一环</b>：开源成通用视频分割组件。'}
    ]
  },
  {
    id:120, title:'o1 / 推理时扩展', en:'Learning to Reason with LLMs (o1)', year:2024, from:'OpenAI',
    claim:'不再只靠训练时堆算力，推理时多想一会儿也能变强。',
    stages:[
      {n:1, tag:'minor', txt:'官方未公开具体数据构成。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'架构未披露。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：用强化学习训练“长链思考”的行为模式，让模型学会先想再答。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：把算力从预训练阶段挪到推理阶段——想得越久，答得越准，出现了新的“规模定律”。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：在竞赛数学、博士级科学题这些“人类专家基准”上评估，把难度天花板又抬高了一层。'},
      {n:7, tag:'core', txt:'<b>产品形态变了</b>：按“思考量”计费、思考过程可见或隐藏，成为新的服务设计。'}
    ]
  }
);
