/* 论文拆解 · 新论文补充（id 139 起） */
PAPERS.push(
  {
    id:139, title:'QLoRA', en:'Efficient Finetuning of Quantized LLMs', year:2023, from:'University of Washington',
    claim:'把模型压成 4 位，还留一部分显存做微调——65B 模型一张卡就能训。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：4 位 NormalFloat 量化——专门为神经网络权重的正态分布设计的数据格式，比普通 INT4 损失更小。'},
      {n:3, tag:'none', txt:'模型结构不变，LoRA 旁路沿用。'},
      {n:4, tag:'none', txt:'沿用原任务损失。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：双重量化（对量化常数再量化）+ 分页优化器（显存不够就换到内存），显存占用压到极低。'},
      {n:6, tag:'minor', txt:'在多个指令任务上对比 16 位微调。'},
      {n:7, tag:'core', txt:'<b>意义在这一环</b>：让“单卡微调大模型”从奢望变成日常，极大降低了门槛。'}
    ]
  },
  {
    id:140, title:'Phi-2', en:'Textbooks Are All You Need', year:2023, from:'Microsoft Research',
    claim:'2.7B 的小模型打赢 13B，靠的是“教科书级别”的数据质量。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：用大模型合成“教科书风格”的高质量数据，而不是硬堆网页语料——数据质量胜过数量。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'Transformer，结构沿用。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：数据筛选 + 合成数据的配比策略，让 2.7B 模型在推理和代码上逼近十倍大的模型。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：专门用“推理和数学”类基准来评估小模型，证明小模型也能做推理。'},
      {n:7, tag:'minor', txt:'“小而精”的路线影响了后续一票小模型。'}
    ]
  },
  {
    id:141, title:'Phi-3', en:'Phi-3 Technical Report', year:2024, from:'Microsoft',
    claim:'3.8B 的小模型做到能上手机，还能打平 7B 级别。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：以“教科书质量”数据为主体，配合网页数据做配比，把训练数据规模与质量的关系推到极致。'},
      {n:2, tag:'none', txt:'沿用分词器（词表略有调整）。'},
      {n:3, tag:'minor', txt:'标准 Transformer，加了长上下文支持。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：先用小模型做充分的数据配比实验，再把结论迁移到大模型——省预算的研发流程。'},
      {n:6, tag:'minor', txt:'通用基准 + 安全评估。'},
      {n:7, tag:'core', txt:'<b>卖点在这一环</b>：量化后能装进手机，是小模型落地的代表作。'}
    ]
  },
  {
    id:142, title:'Gemma', en:'Gemma: Open Models Based on Gemini Research', year:2024, from:'Google DeepMind',
    claim:'把 Gemini 的技术路线缩成开源小模型放出来。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：训练数据做了激进的过滤——尤其是去除个人信息和有害内容，这在开源模型里少见地强调。'},
      {n:2, tag:'none', txt:'SentencePiece 分词。'},
      {n:3, tag:'minor', txt:'Transformer 系，用了 RoPE、GeGLU 等常见改进。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'minor', txt:'常规大规模训练 + 蒸馏。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：模型卡里系统地报告了“能力 vs 安全”的权衡，并给出红队结果。'},
      {n:7, tag:'core', txt:'<b>定位在这一环</b>：开放权重 + 可商用，直接对标 Llama 生态。'}
    ]
  },
  {
    id:143, title:'Qwen2', en:'Qwen2 Technical Report', year:2024, from:'Alibaba',
    claim:'一次放出多个尺寸、中英双强，把开源模型的多语言拉上一个台阶。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：多语言数据配比——除中英外覆盖大量小语种，且做了严格的去重与质量过滤。'},
      {n:2, tag:'minor', txt:'BBPE 分词，词表扩到 15 万。'},
      {n:3, tag:'minor', txt:'标准 Transformer + GQA + SwiGLU，结构上是稳健组合。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：从 0.5B 到 72B 一次训全，并公开了尺寸与效果的对应关系。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：把多语言能力作为独立的评估维度，而不是只测英文。'},
      {n:7, tag:'core', txt:'<b>影响在这一环</b>：Apache 2.0 开源，成了中文场景最常用的底座之一。'}
    ]
  },
  {
    id:144, title:'Gemini', en:'Gemini: A Family of Highly Capable Multimodal Models', year:2023, from:'Google DeepMind',
    claim:'从第一天就按多模态训练，不是“文本模型加个眼睛”。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：预训练阶段就混合文本、图像、音频、视频，而不是后期拼接——这是“原生多模态”的含义。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：所有模态统一编码到同一个表示空间，任意模态可以互相作为输入输出。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：一套架构出 Nano / Pro / Ultra 多个尺寸，覆盖从端侧到云端。'},
      {n:4, tag:'none', txt:'下一词预测（跨模态）。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：TPU 集群上的大规模多模态训练，工程难度极高。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：在 MMLU 等“人类考试”类基准上首次超过人类专家水平，把评估标杆又抬了一档。'},
      {n:7, tag:'minor', txt:'以 API 和产品形态分发，没有开源权重。'}
    ]
  },
  {
    id:145, title:'3D Gaussian Splatting', en:'3D Gaussian Splatting for Real-Time Radiance Field Rendering', year:2023, from:'INRIA',
    claim:'用一堆带颜色的椭球代替神经网络，渲染从“几十秒一张”变成实时。',
    stages:[
      {n:1, tag:'minor', txt:'多视角照片 + 相机位姿（通常先用 SfM 估出来）。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：场景表示从“隐式神经网络”换成“显式的高斯球集合”——每个球有位置、形状、颜色、透明度。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：可微的光栅化渲染，直接把高斯投影到屏幕并按深度混合。'},
      {n:4, tag:'minor', txt:'渲染结果与真实照片比对的重建损失。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：自适应的点密度控制——哪里细节不够就分裂，哪太空就删掉。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：以“帧率”作为核心指标，直接对标 NeRF 的渲染速度。'},
      {n:7, tag:'core', txt:'<b>胜负手在这一环</b>：能实时渲染，把三维重建从实验室带进了实际应用。'}
    ]
  },
  {
    id:146, title:'Consistency Models', en:'Consistency Models', year:2023, from:'OpenAI',
    claim:'教会模型“从任何噪声一步跳到答案”，生成从几十步变成一步。',
    stages:[
      {n:1, tag:'none', txt:'常规图像数据。'},
      {n:2, tag:'none', txt:'表示沿用扩散的噪声→图像映射。'},
      {n:3, tag:'minor', txt:'网络结构沿用扩散模型。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：一致性约束——同一条扩散轨迹上的任意两个点，必须映射到同一个起点。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：既可以蒸馏已有扩散模型，也可以从头训练，一步出图。'},
      {n:6, tag:'minor', txt:'FID 对比同质量下的采样步数。'},
      {n:7, tag:'core', txt:'<b>价值在这一环</b>：一步生成，把推理成本压到极低。'}
    ]
  },
  {
    id:147, title:'LCM 潜在一致性模型', en:'Latent Consistency Models', year:2023, from:'Tsinghua / 其他',
    claim:'在潜空间里做一致性蒸馏，2 到 4 步就能出图。',
    stages:[
      {n:1, tag:'none', txt:'沿用 Stable Diffusion 的数据。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：把一致性蒸馏搬到潜空间做，算力需求大幅下降。'},
      {n:3, tag:'none', txt:'结构沿用潜扩散的 U-Net。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：跳过步进（skipping-step）蒸馏——学生模型直接预测更远的下一步，步数压缩得更狠。'},
      {n:5, tag:'minor', txt:'可直接用现成的 SD 权重蒸馏，不用从头训。'},
      {n:6, tag:'minor', txt:'FID + 步数对比。'},
      {n:7, tag:'core', txt:'<b>实用价值在这一环</b>：让 SD 能在消费级设备上几秒出图。'}
    ]
  },
  {
    id:148, title:'投机解码', en:'Fast Inference from Transformers via Speculative Decoding', year:2023, from:'Google Research',
    claim:'小模型先猜几个词，大模型一次性全部验证，速度提升两三倍。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'模型不变，只是配一个草稿模型。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：用“接受/拒绝采样”保证输出分布和原模型完全一致——这是它能无损加速的关键。'},
      {n:5, tag:'none', txt:'不涉及训练（可选地训练草稿模型）。'},
      {n:6, tag:'none', txt:'不涉及。'},
      {n:7, tag:'core', txt:'<b>整篇在这一环</b>：并行验证多个候选 token，把串行生成变成准并行，实测 2~3 倍加速。'}
    ]
  },
  {
    id:149, title:'Generative Agents', en:'Generative Agents: Interactive Simulacra of Human Behavior', year:2023, from:'Stanford / Google',
    claim:'25 个 AI 角色在小镇里自己过日子，会记、会反思、会计划。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：给每个角色一段初始人设，其余行为全靠自己生成，不需要脚本。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：记忆流——所有经历按时间和重要性记录，检索时综合“新近度 + 重要性 + 相关性”。'},
      {n:3, tag:'none', txt:'模型就是现成的 LLM，没有新架构。'},
      {n:4, tag:'none', txt:'不训练。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：反思与计划——定期把记忆总结成更高层的认知，再据此安排日程。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：用人来观察“涌现行为”作为评估——比如有没有自发组织派对。'},
      {n:7, tag:'core', txt:'<b>影响在这一环</b>：第一次系统展示了“记忆 + 反思 + 计划”的 Agent 骨架，今天所有 Agent 框架都有它的影子。'}
    ]
  },
  {
    id:150, title:'Reflexion', en:'Reflexion: Language Agents with Verbal Reinforcement Learning', year:2023, from:'Northeastern / MIT',
    claim:'失败了就把教训写成一句话存起来，下次别再错。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：用自然语言写“反思笔记”当记忆，而不是改模型参数。'},
      {n:3, tag:'none', txt:'模型不动。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：把“口头反思”当作强化信号——不更新权重，只更新上下文。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：试错 → 反思 → 重试的闭环，用一句话总结失败原因。'},
      {n:6, tag:'minor', txt:'在代码生成、决策任务上对比无反思的基线。'},
      {n:7, tag:'core', txt:'<b>落地在这一环</b>：不改模型就能自我改进，成本极低。'}
    ]
  },
  {
    id:151, title:'Voyager', en:'Voyager: An Open-Ended Embodied Agent with LLMs', year:2023, from:'NVIDIA / Caltech',
    claim:'在《我的世界》里自己探索、自己写技能代码、越玩越强。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：自动课程——根据当前能力自动生成“下一步该学什么”，不需要人设计任务序列。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：技能库——把学会的行为写成可复用的代码，下次直接调用。'},
      {n:3, tag:'none', txt:'模型是现成的 GPT-4，没有训练。'},
      {n:4, tag:'none', txt:'不训练。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：技能代码要能跑通才入库，用环境反馈做自我验证。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：以“探索到的地图范围 + 解锁的科技树”作为长期能力指标。'},
      {n:7, tag:'core', txt:'<b>意义在这一环</b>：展示了“工具创造工具”的持续学习范式。'}
    ]
  },
  {
    id:152, title:'YaRN', en:'YaRN: Efficient Context Window Extension of Large Language Models', year:2023, from:'Nous Research',
    claim:'不改结构、少量微调，就把上下文从 4K 拉到 128K。',
    stages:[
      {n:1, tag:'minor', txt:'少量长文本数据用于微调。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：对旋转位置编码做“分频段缩放”——不同频率维度用不同的缩放系数。'},
      {n:3, tag:'none', txt:'结构完全不动。'},
      {n:4, tag:'none', txt:'沿用语言模型目标。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：只需要约千步的微调就能外推，成本极低。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：用“困惑度随位置的变化曲线”来评估外推质量，比单点指标更能反映问题。'},
      {n:7, tag:'minor', txt:'成了长上下文外推的标准做法之一。'}
    ]
  },
  {
    id:153, title:'InstructPix2Pix', en:'InstructPix2Pix: Learning to Follow Image Editing Instructions', year:2023, from:'UC Berkeley',
    claim:'“把白天改成黄昏”，一句话就能改图，而且不用为每张图重训。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：用两个模型（一个看图改描述、一个按描述生成）自动合成 45 万对“改前/改后”训练数据——完全不用人工标注。'},
      {n:2, tag:'none', txt:'图像到图像。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：条件扩散模型 + 文本条件，图像和指令同时作为输入。'},
      {n:4, tag:'minor', txt:'扩散去噪目标 + 图像一致性约束。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：合成数据 + 前向过程增强，让模型学会“只改指令要求的部分”。'},
      {n:6, tag:'minor', txt:'人工评估为主，看“像不像按要求改的”。'},
      {n:7, tag:'core', txt:'<b>影响在这一环</b>：开创了“指令式图像编辑”这个类别，后来成了修图产品的标配能力。'}
    ]
  }
);
