/* 论文拆解 · 第九批（id 154~183） */
PAPERS.push(
  {
    id:154, title:'RetinaNet', en:'Focal Loss for Dense Object Detection', year:2017, from:'Facebook AI',
    claim:'一阶段检测器精度上不去的锅，不在结构，在损失函数。',
    stages:[
      {n:1, tag:'none', txt:'COCO。'},
      {n:2, tag:'minor', txt:'用特征金字塔在多尺度上做密集预测。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：单阶段检测器 + 特征金字塔，结构上简单直接，靠损失函数解决正负样本失衡。'},
      {n:4, tag:'core', txt:'<b>核心创新（本篇主角）</b>：Focal Loss——给易分样本降权，让训练聚焦在难样本上。'},
      {n:5, tag:'minor', txt:'平衡采样 + 损失设计替代了难样本挖掘。'},
      {n:6, tag:'minor', txt:'mAP 对比两阶段方法。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:155, title:'DETR', en:'End-to-End Object Detection with Transformers', year:2020, from:'Facebook AI',
    claim:'把检测当成“集合预测”，锚框和 NMS 全都不需要了。',
    stages:[
      {n:1, tag:'none', txt:'COCO。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：把检测输出定义成固定长度的“框集合”，不再依赖锚框这种手工表示。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：CNN 提特征 + Transformer 编码解码，直接输出所有框。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：用匈牙利算法做二分匹配，一个预测只对应一个真值，天然去掉了重复框。'},
      {n:5, tag:'minor', txt:'端到端训练，不再需要 NMS 后处理。'},
      {n:6, tag:'minor', txt:'mAP + 收敛速度对比。'},
      {n:7, tag:'minor', txt:'结构更简单，后续检测框架大量借鉴。'}
    ]
  },
  {
    id:156, title:'Deformable DETR', en:'Deformable DETR: Deformable Transformers for End-to-End Object Detection', year:2020, from:'SenseTime',
    claim:'让注意力只关注少数几个采样点，DETR 的训练时间从 500 轮降到 50 轮。',
    stages:[
      {n:1, tag:'none', txt:'COCO。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：每个查询只在附近采样少量点，而不是关注全图所有位置。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：可变形注意力——采样位置由内容动态决定，同时解决收敛慢和小目标问题。'},
      {n:4, tag:'none', txt:'沿用匈牙利匹配的损失。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：多尺度可变形注意力，让训练轮数少了十倍。'},
      {n:6, tag:'minor', txt:'mAP + 收敛曲线。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:157, title:'EfficientDet', en:'EfficientDet: Scalable and Efficient Object Detection', year:2019, from:'Google',
    claim:'检测模型也能按比例的放大，而且放大得比谁都高效。',
    stages:[
      {n:1, tag:'none', txt:'COCO。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：BiFPN——带权重的双向特征金字塔，让不同尺度的特征更有效地融合。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：把 EfficientNet 的复合缩放搬到检测上，主干、颈部、头部一起放大。'},
      {n:4, tag:'none', txt:'沿用检测损失。'},
      {n:5, tag:'minor', txt:'深度可分离卷积，参数量和算力都省。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：以“精度-算力”曲线对比同期所有检测器。'},
      {n:7, tag:'minor', txt:'小模型能上端侧，是移动端检测的常用方案。'}
    ]
  },
  {
    id:158, title:'DeepLab v3+', en:'Encoder-Decoder with Atrous Separable Convolution', year:2018, from:'Google',
    claim:'空洞卷积 + 编码解码，把分割的边界磨细。',
    stages:[
      {n:1, tag:'none', txt:'PASCAL VOC / Cityscapes。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：用不同膨胀率的空洞卷积并行采样，得到多尺度的上下文表示（ASPP）。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：编码器-解码器结构，把浅层的细节接回来，边界更准。'},
      {n:4, tag:'none', txt:'逐像素交叉熵。'},
      {n:5, tag:'minor', txt:'把普通卷积换成深度可分离空洞卷积，算力大降。'},
      {n:6, tag:'minor', txt:'mIoU。'},
      {n:7, tag:'minor', txt:'在移动端也能跑，成了分割的经典基线。'}
    ]
  },
  {
    id:159, title:'BigGAN', en:'Large Scale GAN Training for High Fidelity Natural Image Synthesis', year:2018, from:'DeepMind',
    claim:'把 batch 和参数一起放大，GAN 的生成质量出现跃迁。',
    stages:[
      {n:1, tag:'none', txt:'ImageNet。'},
      {n:2, tag:'none', txt:'—'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：自注意力进生成器、谱归一化、共享类别嵌入——一系列让大模型稳得住的架构选择。'},
      {n:4, tag:'none', txt:'对抗损失，沿用。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：超大批量训练（上千）+ 截断技巧，证明了 GAN 也吃“规模”。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：提出 IS / FID 的严谨对比方式，把“生成质量”量化得更可信。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:160, title:'StyleGAN3', en:'Alias-Free Generative Adversarial Networks', year:2021, from:'NVIDIA',
    claim:'让网络对“平移和旋转”完全无感，生成质量的坐标系问题被彻底解决。',
    stages:[
      {n:1, tag:'none', txt:'FFHQ、AFHQ 等。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：重新设计信号处理——消除上采样带来的“位置泄露”，让特征对平移严格等变。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：无混叠的生成器结构，纹理不再“粘”在像素网格上。'},
      {n:4, tag:'none', txt:'对抗损失，沿用。'},
      {n:5, tag:'minor', txt:'训练更稳定，FID 更有优势。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：用 EQ-T / EQ-R 指标直接量化“等变性”，把以前靠肉眼判断的性质变成了可测指标。'},
      {n:7, tag:'minor', txt:'质量提升明显，但训练成本仍然高。'}
    ]
  },
  {
    id:161, title:'Imagen', en:'Photorealistic Text-to-Image Diffusion Models with Deep Language Understanding', year:2022, from:'Google',
    claim:'不训练新的文本编码器，直接借大语言模型的本事来生成图。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：用大规模图文数据 + 强文本描述，还在评估时引入人工偏好排名。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：直接冻结一个预训练的大语言模型（T5）当文本编码器，不微调——文本理解能力直接借来。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：级联扩散——先出低分辨率再逐级放大，高分辨率靠小模型补细节。'},
      {n:4, tag:'none', txt:'去噪目标。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：动态阈值采样，解决高分辨率下的数值不稳定。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：提出 DrawBench 基准 + 人工偏好评估，因为自动指标已经分不出好坏。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:162, title:'VideoMAE', en:'VideoMAE: Masked Autoencoders are Data-Efficient Learners', year:2022, from:'Tencent AI Lab',
    claim:'把 MAE 用到视频上，遮住 90% 的时空块，反而学得更好。',
    stages:[
      {n:1, tag:'minor', txt:'Kinetics 等视频数据集。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：视频的时空块非常冗余，所以遮得比图像更狠（90%+），逼模型学真正的运动结构。'},
      {n:3, tag:'minor', txt:'ViT 主干，沿用。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：管道式掩码（tube masking）——同一位置在整段时间上一起遮，避免“抄邻居”。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：证明了自监督在视频上比有监督预训练更省数据。'},
      {n:6, tag:'minor', txt:'微调后的动作识别准确率。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:163, title:'Stable Video Diffusion', en:'Stable Video Diffusion: Scaling Latent Video Diffusion Models', year:2023, from:'Stability AI',
    claim:'在图像模型基础上加少量视频训练，就能生成几秒连贯视频。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：大规模视频数据集 + 严格的筛选流程（清晰度、运动幅度、文本匹配都过滤）。'},
      {n:2, tag:'none', txt:'沿用潜空间表示。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：在图像扩散模型上插入时序层，再做视频微调——复用图像先验，省了巨量算力。'},
      {n:4, tag:'none', txt:'去噪目标。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：三阶段训练（图像预训练 → 视频预训练 → 高质量视频微调）。'},
      {n:6, tag:'minor', txt:'人工评估为主，因为视频质量很难自动衡量。'},
      {n:7, tag:'core', txt:'<b>意义在这一环</b>：开源权重，让视频生成从论文走向可用。'}
    ]
  },
  {
    id:164, title:'AudioCraft / MusicGen', en:'Simple and Controllable Music Generation', year:2023, from:'Meta AI',
    claim:'把音频压成离散 token，用语言模型的方式写音乐。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：2 万小时授权音乐数据，并用文本描述标注。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：用音频编解码器把声音压成离散 token，音乐变成了“语言”。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：自回归 Transformer 逐 token 生成音乐，但用“延迟并行”让多码本同时出，速度提升数倍。'},
      {n:4, tag:'none', txt:'交叉熵。'},
      {n:5, tag:'minor', txt:'文本 + 旋律两种条件控制。'},
      {n:6, tag:'minor', txt:'FAD + 人工评估，考察音乐性和文本贴合度。'},
      {n:7, tag:'core', txt:'开源模型 + 推理代码，成了音乐生成的常用基线。'}
    ]
  },
  {
    id:165, title:'ALIGN', en:'Scaling Up Visual and Vision-Language Representation Learning with Noisy Text Supervision', year:2021, from:'Google',
    claim:'不用清洗数据，靠 18 亿对“噪声图文”也能对齐得很好。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：18 亿对网络图文，几乎不做清洗——结论是“规模能消化噪声”。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：图像和文本共享一个归一化的向量空间。'},
      {n:3, tag:'minor', txt:'双塔结构，沿用。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：对比损失 + 大批量，靠规模而不是清洗来获得质量。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：超大 batch + 大量 TPU，工程规模本身就是贡献。'},
      {n:6, tag:'minor', txt:'零样本分类 + 图文检索。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:166, title:'BLIP-2', en:'Bootstrapping Language-Image Pre-training with Frozen Image Encoders', year:2023, from:'Salesforce',
    claim:'用一个轻量“翻译官”，把冻结的视觉模型和冻结的语言模型接起来。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：用冻结模型自动生成图文对（伪标注），绕开人工标注。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：Q-Former——一个小的查询 Transformer，负责把视觉特征“翻译”成语言模型能懂的 token。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：图像编码器和语言模型全部冻结，只训中间那一小段。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：两阶段目标——先做图文对比，再做生成式训练。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：只训 Q-Former 成本极低，效果却接近端到端训练。'},
      {n:6, tag:'minor', txt:'零样本视觉问答等基准。'},
      {n:7, tag:'minor', txt:'成了多模态“拼装式”方案的模板。'}
    ]
  },
  {
    id:167, title:'Flamingo', en:'Flamingo: a Visual Language Model for Few-Shot Learning', year:2022, from:'DeepMind',
    claim:'给语言模型插上眼睛，看几个例子就能学会新任务。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：交错的图文网页数据（M3W），让模型学会“图文交替”的对话形式。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：视觉特征通过门控交叉注意力注入语言模型，图文可以任意交错。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：冻结语言模型，只训练视觉连接层和门控参数。'},
      {n:4, tag:'none', txt:'语言建模目标。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：few-shot 训练策略，用交错的少样本格式训练。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：以“少样本”作为主要评估场景，而不是全量微调。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:168, title:'SigLIP', en:'Sigmoid Loss for Language Image Pre-Training', year:2023, from:'Google',
    claim:'把对比学习的 softmax 换成一对一 sigmoid，小批量也能训得好。',
    stages:[
      {n:1, tag:'none', txt:'大规模图文对。'},
      {n:2, tag:'none', txt:'共享嵌入空间，沿用。'},
      {n:3, tag:'none', txt:'双塔，沿用。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：sigmoid 损失——每个图文对独立判断“配不配”，不再需要全局归一化。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：对 batch 大小不敏感，小 batch 也能训，工程上省很多。'},
      {n:6, tag:'minor', txt:'零样本分类与检索。'},
      {n:7, tag:'minor', txt:'成了很多视觉语言模型的首选损失。'}
    ]
  },
  {
    id:169, title:'BART', en:'BART: Denoising Sequence-to-Sequence Pre-training', year:2019, from:'Facebook AI',
    claim:'把句子打乱、挖空，再让模型还原——预训练目标可以很暴力。',
    stages:[
      {n:1, tag:'none', txt:'大规模文本。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：任意噪声变换（删除、打乱、句子置换）作为去噪目标，比单纯掩码更自由。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：双向编码器 + 自回归解码器的 seq2seq 结构，兼顾理解和生成。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：去噪自编码目标——输入被破坏的文本，输出原文。'},
      {n:5, tag:'minor', txt:'预训练 + 微调。'},
      {n:6, tag:'minor', txt:'摘要、生成类任务上优势明显。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:170, title:'ELECTRA', en:'Pre-training Text Encoders as Discriminators Rather Than Generators', year:2020, from:'Google',
    claim:'不猜被遮的词，改成判断“每个词是不是被换过”，训练效率高得多。',
    stages:[
      {n:1, tag:'none', txt:'大规模文本。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：把任务从“生成”改成“判别”，每个位置都有监督信号，而不是只有 15%。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：生成器 + 判别器的小型对抗结构，生成器负责替换词。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：替换词检测（RTD）——二分类判断每个 token 是否被改过。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：同样算力下效果超过 BERT，训练效率是它的数倍。'},
      {n:6, tag:'minor', txt:'GLUE 基准。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:171, title:'DeBERTa', en:'DeBERTa: Decoding-enhanced BERT with Disentangled Attention', year:2020, from:'Microsoft',
    claim:'把“内容”和“位置”拆开算注意力，再用相对位置增强解码。',
    stages:[
      {n:1, tag:'none', txt:'大规模文本。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：内容向量和位置向量解耦，注意力分别计算再加权。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：解耦注意力机制 + 增强的掩码解码器。'},
      {n:4, tag:'none', txt:'掩码语言模型。'},
      {n:5, tag:'minor', txt:'虚拟对抗训练提升泛化。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：在 SuperGLUE 上首次超过人类，评估标杆又抬了一档。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:172, title:'UL2', en:'Unifying Language Learning Paradigms', year:2022, from:'Google',
    claim:'把各种预训练目标混在一起用，一个模型通吃各种任务。',
    stages:[
      {n:1, tag:'none', txt:'大规模文本语料。'},
      {n:2, tag:'none', txt:'SentencePiece。'},
      {n:3, tag:'none', txt:'Transformer 编解码，沿用。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：混合去噪器（MoD）——把自回归、前缀语言模型、掩码填空三种目标按比例混着训。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：训练时用“模式切换 token”告诉模型当前是哪种任务。'},
      {n:6, tag:'minor', txt:'在多任务基准上统一评估。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:173, title:'FLAN / 指令微调', en:'Finetuned Language Models Are Zero-Shot Learners', year:2021, from:'Google',
    claim:'用一堆“任务说明书”格式的数据微调，模型就能听懂没见过的任务。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：把几十个 NLP 任务全部改写成“指令 + 输入 → 输出”的格式，构造指令数据集。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'模型不动。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：指令微调目标——让模型学会“按指令办事”，而不是只做语言建模。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：用“任务簇”划分训练/测试，保证测试任务是没见过的，这才是真零样本。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：以“未见任务的零样本表现”作为核心指标。'},
      {n:7, tag:'core', txt:'<b>影响巨大</b>：指令微调成了大模型必备的一步，后来演化成 SFT。'}
    ]
  },
  {
    id:174, title:'RWKV', en:'RWKV: Reinventing RNNs for the Transformer Era', year:2023, from:'EleutherAI / 其他',
    claim:'训练时像 Transformer 一样并行，推理时像 RNN 一样省内存。',
    stages:[
      {n:1, tag:'none', txt:'大规模文本。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：用线性注意力的形式重写循环，状态大小固定，不随长度增长。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：时间混合 + 通道混合的模块，理论上是 RNN，实现上能并行训练。'},
      {n:4, tag:'none', txt:'语言模型目标。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：训练可以像 Transformer 一样整块并行，绕开了 RNN 串行的死穴。'},
      {n:6, tag:'minor', txt:'困惑度与同规模 Transformer 对比。'},
      {n:7, tag:'core', txt:'<b>卖点在这一环</b>：推理显存恒定，长文本成本极低。'}
    ]
  },
  {
    id:175, title:'Megatron-LM', en:'Megatron-LM: Training Multi-Billion Parameter Language Models', year:2019, from:'NVIDIA',
    claim:'把一层内部的矩阵乘法切到多张卡上，模型并行第一次跑通。',
    stages:[
      {n:1, tag:'none', txt:'大规模文本。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：张量并行——把注意力头和前馈层的矩阵按列/行切到不同 GPU 上。'},
      {n:4, tag:'none', txt:'不涉及。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：层内并行 + 只在必要处做通信，8 卡能训 83 亿参数模型。'},
      {n:6, tag:'none', txt:'不涉及。'},
      {n:7, tag:'core', txt:'<b>影响在这一环</b>：成了大模型训练的工业标准组件。'}
    ]
  },
  {
    id:176, title:'ZeRO / DeepSpeed', en:'ZeRO: Memory Optimizations Toward Training Trillion Parameter Models', year:2019, from:'Microsoft',
    claim:'把优化器状态、梯度、参数分片存到不同卡上，显存墙被推倒。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'不涉及模型。'},
      {n:4, tag:'none', txt:'不涉及。'},
      {n:5, tag:'core', txt:'<b>整篇在这一环</b>：三个阶段依次切分优化器状态、梯度、参数，配合通信重叠，显存占用降到 1/N。'},
      {n:6, tag:'none', txt:'不涉及。'},
      {n:7, tag:'core', txt:'<b>价值在这一环</b>：让单卡装不下的万亿模型能训起来，是 DeepSpeed 的核心。'}
    ]
  },
  {
    id:177, title:'GPipe', en:'GPipe: Efficient Training of Giant Neural Networks using Pipeline Parallelism', year:2018, from:'Google',
    claim:'把模型切成若干段放在不同卡上，像流水线一样接力训练。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'不涉及模型结构。'},
      {n:4, tag:'none', txt:'不涉及。'},
      {n:5, tag:'core', txt:'<b>整篇在这一环</b>：按层切分 + 微批流水线，让多卡空转率大幅下降。'},
      {n:6, tag:'none', txt:'不涉及。'},
      {n:7, tag:'core', txt:'<b>意义在这一环</b>：流水线并行成了大模型训练的三大并行方式之一。'}
    ]
  },
  {
    id:178, title:'Lion 优化器', en:'Symbolic Discovery of Optimization Algorithms', year:2023, from:'Google',
    claim:'让程序自己搜索优化器，搜出来一个只用“符号”的极简算法。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'不涉及。'},
      {n:4, tag:'none', txt:'不涉及。'},
      {n:5, tag:'core', txt:'<b>整篇在这一环</b>：用程序搜索发现更新规则——只对动量取符号（±1）再更新，显存比 Adam 省一半。'},
      {n:6, tag:'minor', txt:'在多个模型规模上对比 AdamW。'},
      {n:7, tag:'minor', txt:'效果相当但更省资源，适合大模型训练。'}
    ]
  },
  {
    id:179, title:'AdamW', en:'Decoupled Weight Decay Regularization', year:2017, from:'University of Freiburg',
    claim:'把权重衰减从梯度里拆出来单独做，才是 L2 正则的正确用法。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'不涉及。'},
      {n:4, tag:'none', txt:'不涉及。'},
      {n:5, tag:'core', txt:'<b>整篇在这一环</b>：指出 Adam 里的 L2 正则和真正的权重衰减不等价，改成解耦更新后就对上了。'},
      {n:6, tag:'minor', txt:'泛化性能对比。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:180, title:'The Pile', en:'The Pile: An 800GB Dataset of Diverse Text', year:2020, from:'EleutherAI',
    claim:'把 22 个来源的文本拼成一个又大又杂的训练集。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：22 个子集混合（论文、代码、网页、书、对话等），强调“多样性”而不是单纯的规模。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'不涉及。'},
      {n:4, tag:'none', txt:'不涉及。'},
      {n:5, tag:'minor', txt:'每个子集单独做去重和文档级处理。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：在多个领域分别评估，证明“跨领域训练”不会互相拖累。'},
      {n:7, tag:'minor', txt:'成了开源大模型的重要数据基石。'}
    ]
  },
  {
    id:181, title:'LAION-5B', en:'LAION-5B: An Open Large-Scale Dataset for Training', year:2022, from:'LAION',
    claim:'58.5 亿对图文，全部公开，直接催生了开源文生图生态。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：从全网抓取并自动过滤，58.5 亿图文对，多种语言，全部可免费下载。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'不涉及。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：用 CLIP 相似度自动打分过滤，用模型来清洗数据。'},
      {n:5, tag:'none', txt:'不涉及。'},
      {n:6, tag:'minor', txt:'用下游模型的效果间接证明数据质量。'},
      {n:7, tag:'core', txt:'<b>影响在这一环</b>：Stable Diffusion 等开源模型都建立在它之上。'}
    ]
  },
  {
    id:182, title:'MMLU', en:'Measuring Massive Multitask Language Understanding', year:2020, from:'UC Berkeley',
    claim:'57 个学科的选择题，把“模型有多博学”变成了可量化的事。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：57 个学科、约 1.6 万道题，覆盖 STEM、人文、社科、法律、医学。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'不涉及。'},
      {n:4, tag:'none', txt:'不涉及。'},
      {n:5, tag:'none', txt:'不涉及。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：用“人类考试题”评估模型知识面，成了大模型时代最常被引用的基准之一。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:183, title:'HELM', en:'Holistic Evaluation of Language Models', year:2022, from:'Stanford CRFM',
    claim:'不只看准确率，而是把准确、校准、鲁棒、公平、效率一起评。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'不涉及。'},
      {n:4, tag:'none', txt:'不涉及。'},
      {n:5, tag:'none', txt:'不涉及。'},
      {n:6, tag:'core', txt:'<b>整体都在这一环</b>：提出七维评估框架（准确率、校准、鲁棒性、公平性、偏见、毒性、效率），并对几十个模型统一测试。'},
      {n:7, tag:'minor', txt:'暴露了“某方面强、某方面差”的取舍，推动了多维度评估的普及。'}
    ]
  }
);
