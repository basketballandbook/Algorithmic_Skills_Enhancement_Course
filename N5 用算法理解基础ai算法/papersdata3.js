/* 论文拆解 · 第三批（id 51~80） */
PAPERS.push(
  {
    id:51, title:'FCN', en:'Fully Convolutional Networks for Semantic Segmentation', year:2015, from:'UC Berkeley',
    claim:'把分类网络末尾的全连接换成卷积，像素级预测就此成为可能。',
    stages:[
      {n:1, tag:'none', txt:'PASCAL VOC 等分割数据集。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：输出从“一个类别”变成“一张同样大小的类别图”，表示粒度从图像级降到像素级。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：全卷积网络——去掉全连接层，任意尺寸输入都能处理；再用反卷积上采样恢复分辨率。'},
      {n:4, tag:'none', txt:'逐像素交叉熵。'},
      {n:5, tag:'minor', txt:'用分类预训练权重初始化，跳过连接融合浅层细节。'},
      {n:6, tag:'minor', txt:'mIoU，第一次让分割有了端到端的评测。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:52, title:'SSD', en:'Single Shot MultiBox Detector', year:2016, from:'UNC Chapel Hill',
    claim:'在多个尺度上同时预测框，一次前向就能出结果，又快又准。',
    stages:[
      {n:1, tag:'none', txt:'VOC / COCO。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：在多个不同尺度的特征图上各放一组默认框，小物体用浅层、大物体用深层。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：单次前向的多尺度检测头，彻底去掉候选框阶段。'},
      {n:4, tag:'minor', txt:'分类 + 定位的加权损失，正负样本按 3:1 配比。'},
      {n:5, tag:'none', txt:'常规训练。'},
      {n:6, tag:'minor', txt:'mAP + 帧率，主打速度和精度的平衡。'},
      {n:7, tag:'core', txt:'<b>这一环是它的主场</b>：速度接近实时、精度接近两阶段方法，成了嵌入式检测的常用方案。'}
    ]
  },
  {
    id:53, title:'Mask R-CNN', en:'Mask R-CNN', year:2017, from:'Facebook AI',
    claim:'在检测的基础上加一个分支，就把实例分割也一起做了。',
    stages:[
      {n:1, tag:'none', txt:'COCO。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：用 RoIAlign 替代 RoI Pooling——双线性插值对齐，解决了特征错位问题，这正是掩码能画准的关键。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：在 Faster R-CNN 上加一条并行的掩码分支，分类和分割解耦，互不干扰。'},
      {n:4, tag:'minor', txt:'分类 + 框回归 + 掩码三部分损失。'},
      {n:5, tag:'none', txt:'常规多任务训练。'},
      {n:6, tag:'minor', txt:'mAP（检测）与掩码 AP（分割）。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:54, title:'Swin Transformer', en:'Swin Transformer: Hierarchical Vision Transformer', year:2021, from:'Microsoft Asia',
    claim:'把注意力限制在窗口里，再让窗口错位滑动，视觉 Transformer 终于能省算力。',
    stages:[
      {n:1, tag:'none', txt:'ImageNet / COCO / ADE20K。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：用“窗口内的 token”当表示，把全局注意力换成局部注意力，计算量从平方级降到线性级。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：移动窗口（shifted window）让相邻窗口能交换信息；同时保留层次结构，能直接接检测和分割头。'},
      {n:4, tag:'none', txt:'交叉熵。'},
      {n:5, tag:'minor', txt:'相对位置偏置，让窗口注意力学到位置关系。'},
      {n:6, tag:'none', txt:'常规指标。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:55, title:'Stable Diffusion', en:'High-Resolution Image Synthesis with Latent Diffusion Models (开源版)', year:2022, from:'Stability AI / LMU',
    claim:'把潜空间扩散开源出来，让每个人都能在自己电脑上跑。',
    stages:[
      {n:1, tag:'core', txt:'<b>关键一步</b>：LAION-5B 这种超大规模图文数据，把“数据规模”变成了产品竞争力。'},
      {n:2, tag:'none', txt:'潜空间思想来自 LDM，不是本文新提的。'},
      {n:3, tag:'minor', txt:'U-Net + cross-attention，沿用 LDM。'},
      {n:4, tag:'none', txt:'去噪目标，沿用。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：用 CLIP ViT-L 的文本编码器替换原来的文本塔，条件质量明显提升。'},
      {n:6, tag:'minor', txt:'FID / CLIP score 对比。'},
      {n:7, tag:'core', txt:'<b>真正的创新在这一环</b>：把权重开源 + 社区生态，让扩散模型从实验室走进了每个人的电脑。'}
    ]
  },
  {
    id:56, title:'DALL·E 2', en:'Hierarchical Text-Conditional Image Generation with CLIP Latents', year:2022, from:'OpenAI',
    claim:'先用 CLIP 把图文对齐，再拿对齐后的表示去引导扩散，生成质量上了一个台阶。',
    stages:[
      {n:1, tag:'minor', txt:'大规模图文对。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：中间表示是 CLIP 的图像嵌入——先由文本生成这个嵌入，再由嵌入生成图像，把“理解”和“生成”解耦成两步。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：prior（文本→CLIP 嵌入）+ decoder（嵌入→图像）的两级结构。'},
      {n:4, tag:'none', txt:'扩散目标，沿用。'},
      {n:5, tag:'none', txt:'常规训练。'},
      {n:6, tag:'minor', txt:'人工偏好对比 + CLIP score。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:57, title:'DDIM', en:'Denoising Diffusion Implicit Models', year:2020, from:'Stanford',
    claim:'不去掉随机性，但把采样路径变确定，步数一下子少了一个数量级。',
    stages:[
      {n:1, tag:'none', txt:'CIFAR / CelebA。'},
      {n:2, tag:'none', txt:'直接在像素空间。'},
      {n:3, tag:'none', txt:'网络结构沿用 DDPM 的 U-Net。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：重新推导出一个非马尔可夫的扩散过程，训练目标和 DDPM 完全一样，但采样路可以走得更直。'},
      {n:5, tag:'minor', txt:'不需要重新训练，直接用 DDPM 训好的权重就能加速采样。'},
      {n:6, tag:'minor', txt:'同样质量下步数从几百降到几十。'},
      {n:7, tag:'core', txt:'<b>这一环的意义最大</b>：采样步数大幅减少，是扩散模型能上产品的前提之一。'}
    ]
  },
  {
    id:58, title:'Score-based 生成模型', en:'Generative Modeling by Estimating Gradients of the Data Distribution', year:2019, from:'Stanford',
    claim:'不学概率密度，只学“往哪儿走能让数据更真实”。',
    stages:[
      {n:1, tag:'none', txt:'常规图像数据。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：用“分数函数”（对数密度的梯度）当表示，比密度本身好估得多。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：在多个噪声尺度上训练去噪分数网络，拼成一条能覆盖整个分布的路径。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：去噪分数匹配——把“估梯度”变成“去噪”，训练目标极其干净。'},
      {n:5, tag:'core', txt:'<b>关键技巧</b>：退火 Langevin 采样，从高噪声一步步走到低噪声。'},
      {n:6, tag:'minor', txt:'样本质量和似然。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:59, title:'CycleGAN', en:'Unpaired Image-to-Image Translation using Cycle-Consistent Adversarial Networks', year:2017, from:'UC Berkeley',
    claim:'不需要成对训练数据，就能把马变成斑马。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：不需要成对数据——两张域的图片各收集一批就行，这是它最大的门槛降低。'},
      {n:2, tag:'none', txt:'直接图像到图像。'},
      {n:3, tag:'minor', txt:'两个生成器 + 两个判别器。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：循环一致性损失——A→B→A 要能变回来，逼模型保留内容只改风格。'},
      {n:5, tag:'minor', txt:'对抗损失 + 循环损失的加权组合。'},
      {n:6, tag:'minor', txt:'人工评估 + FCN score。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:60, title:'pix2pix', en:'Image-to-Image Translation with Conditional Adversarial Networks', year:2017, from:'UC Berkeley',
    claim:'有了成对数据，条件 GAN 就能一口气干完所有图像转换任务。',
    stages:[
      {n:1, tag:'minor', txt:'需要成对数据（这是它的局限）。'},
      {n:2, tag:'none', txt:'像素到像素。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：U-Net 生成器 + PatchGAN 判别器——只判别局部小块，而不是整张图，细节更锐利。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：条件对抗损失 + L1 重构损失的组合，一个管真实感，一个管贴合度。'},
      {n:5, tag:'none', txt:'常规训练。'},
      {n:6, tag:'minor', txt:'人工评估为主。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:61, title:'MAE', en:'Masked Autoencoders Are Scalable Vision Learners', year:2021, from:'Facebook AI',
    claim:'遮住 75% 的图块让模型补全，自监督在视觉上第一次这么好用。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：遮住 75% 的 patch——遮得够狠，任务才够难，模型才必须理解结构。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：不对称的编码器/解码器——编码器只看没被遮的部分，解码器才恢复全图，算力大幅节省。'},
      {n:3, tag:'minor', txt:'ViT 主干，沿用。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：在像素空间重建——不像 BERT 猜 token，它直接回归像素值。'},
      {n:5, tag:'minor', txt:'正则化目标 + 大规模预训练。'},
      {n:6, tag:'minor', txt:'微调后超过有监督预训练。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:62, title:'BYOL', en:'Bootstrap Your Own Latent', year:2020, from:'DeepMind',
    claim:'不用负样本，自监督照样能学出好表示。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：只用数据增强造两路视角，完全不需要负样本——推翻了“对比学习必须有负样本”的假设。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：在线网络预测目标网络的输出，目标网络靠动量更新。'},
      {n:3, tag:'minor', txt:'ResNet + 投影头 + 预测头。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：对称化的预测损失，防止表示坍缩靠的是“预测任务的不对称性”。'},
      {n:5, tag:'core', txt:'<b>关键机制</b>：目标网络用 EMA 缓慢更新，提供了稳定的学习目标。'},
      {n:6, tag:'minor', txt:'线性探测 + 微调。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:63, title:'DINO', en:'Emerging Properties in Self-Supervised Vision Transformers', year:2021, from:'Meta AI / Inria',
    claim:'自蒸馏 + ViT，注意力图自己就“长”出了物体分割能力。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：多裁剪增强（全局 + 局部裁剪），让学生从局部学全局。'},
      {n:2, tag:'core', txt:'<b>发现</b>：训练出的 ViT 注意力图自动聚焦在物体上，不用任何分割标签。'},
      {n:3, tag:'minor', txt:'ViT 主干。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：自蒸馏——学生预测教师（EMA）的输出分布，用中心化 + 锐化防止坍缩。'},
      {n:5, tag:'core', txt:'中心化和锐化这两个技巧是它能不坍缩的关键。'},
      {n:6, tag:'minor', txt:'k-NN 分类 + 线性探测，都很强。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:64, title:'AlphaGo', en:'Mastering the game of Go with deep neural networks and tree search', year:2016, from:'DeepMind',
    claim:'策略网络 + 价值网络 + 蒙特卡洛树搜索，第一次在围棋上击败人类顶尖。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：先用人类棋谱做监督学习，再用自我对弈强化——两段式的数据策略。'},
      {n:2, tag:'minor', txt:'棋盘状态做特征编码。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：策略网络（往哪下）+ 价值网络（局面多好）双网络配合。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：策略用人类棋谱学、再用自我对弈的胜负做强化；价值网络回归对局结果。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：把神经网络嵌进 MCTS 的搜索里，用网络来指导剪枝。'},
      {n:6, tag:'core', txt:'<b>里程碑</b>：5:0 击败欧洲冠军，4:1 击败李世石。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:65, title:'A3C', en:'Asynchronous Methods for Deep Reinforcement Learning', year:2016, from:'Google DeepMind',
    claim:'开一堆并行环境各跑各的，用异步更新代替经验回放。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：多个环境副本并行采样，每个工人看到的数据天然不相关，就不用经验回放了。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'minor', txt:'演员-评论家结构。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：优势函数（Advantage）当目标，降低方差。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：异步并行更新，普通多核 CPU 就能训练，不需要 GPU。'},
      {n:6, tag:'minor', txt:'在 Atari 上比 DQN 训练快得多。'},
      {n:7, tag:'minor', txt:'CPU 集群就能训，大幅降低了 RL 的门槛。'}
    ]
  },
  {
    id:66, title:'SAC', en:'Soft Actor-Critic', year:2018, from:'UC Berkeley',
    claim:'在目标里加一项“熵”，让策略既会拿分又保持探索。',
    stages:[
      {n:1, tag:'none', txt:'连续控制环境。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'minor', txt:'双 Q 网络 + 策略网络。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：最大熵目标——回报里减去熵项，鼓励策略别太早确定。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：离策略训练 + 双 Q 抑制高估，样本效率远超同期的在线方法。'},
      {n:6, tag:'minor', txt:'在多个连续控制任务上稳定领先。'},
      {n:7, tag:'minor', txt:'稳定性好，是机器人控制里最常用的 RL 算法之一。'}
    ]
  },
  {
    id:67, title:'MuZero', en:'Mastering Atari, Go, Chess and Shogi by Planning with a Learned Model', year:2019, from:'DeepMind',
    claim:'连规则都不告诉它，自己学一个“世界模型”来做规划。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：完全不给游戏规则，所有知识都从交互数据里学。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：网络内部自己学一个隐式的状态表示，不需要还原真实环境。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：三个函数——表示、预测、动态，都基于同一个隐状态。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：只保证与决策相关的量（价值、策略、奖励）准确，隐状态本身不要求和真实状态对应。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：在学出来的模型上做 MCTS 搜索，再拿搜索结果当训练目标。'},
      {n:6, tag:'core', txt:'<b>里程碑</b>：一个算法不加任何领域知识，横扫棋类和 Atari。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:68, title:'DDPG', en:'Continuous Control with Deep Reinforcement Learning', year:2015, from:'DeepMind',
    claim:'把 DQN 的思想搬到连续动作空间，用确定性策略。',
    stages:[
      {n:1, tag:'none', txt:'连续控制任务。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：演员-评论家结构中，演员输出确定性动作，不再对动作取 max。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：确定性策略梯度——直接对动作求导，把梯度传给演员。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：移植了 DQN 的经验回放 + 目标网络，让连续控制也能稳定训练。'},
      {n:6, tag:'minor', txt:'在多个连续控制基准上验证。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:69, title:'DPR', en:'Dense Passage Retrieval for Open-Domain Question Answering', year:2020, from:'Facebook AI',
    claim:'检索从“关键词匹配”变成“向量近似”，问答效果大幅提升。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：用“问题-段落”配对数据训练检索器，而不是靠 BM25 的关键词统计。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：问题和段落各编码成一个稠密向量，检索变成向量相似度搜索。'},
      {n:3, tag:'minor', txt:'双塔结构，结构本身不新。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：用 batch 内的其他段落当负样本（in-batch negatives），几乎零成本获得大量负例。'},
      {n:5, tag:'minor', txt:'对比学习训练。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：把“检索召回率”作为独立指标评估——这一环以前很少被单独研究。'},
      {n:7, tag:'core', txt:'<b>后续影响</b>：稠密检索成了 RAG 的基础设施，向量数据库因此兴起。'}
    ]
  },
  {
    id:70, title:'Sentence-BERT', en:'Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks', year:2019, from:'UKP Lab',
    claim:'让 BERT 能几毫秒内算出句子相似度，而不是跑一万次推理。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：用自然语言推理和语义相似度数据构造句对训练集，把“句子对”变成可训练样本。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：每句话独立编码成一个向量，相似度就是余弦距离——把双编码从“跑两次模型”变成“跑两次 + 一次点积”。'},
      {n:3, tag:'minor', txt:'孪生 BERT 结构。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：用三元组损失 + 分类目标联合训练，让向量空间有可比性。'},
      {n:5, tag:'none', txt:'常规训练。'},
      {n:6, tag:'core', txt:'<b>关键收益</b>：一万句话的相似度，从 5000 万次推理降到一万次编码。'},
      {n:7, tag:'core', txt:'<b>这一环才是重点</b>：让语义检索真正可落地。'}
    ]
  },
  {
    id:71, title:'FAISS', en:'Billion-scale similarity search with GPUs', year:2017, from:'Facebook AI',
    claim:'十亿级向量里找最近邻，从“算不动”变成“毫秒级”。',
    stages:[
      {n:1, tag:'none', txt:'处理的是大规模向量库。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：乘积量化——把高维向量切成小段分别量化，存储降几十倍。'},
      {n:3, tag:'none', txt:'不涉及模型。'},
      {n:4, tag:'none', txt:'不涉及训练（聚类中心要训一下）。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：IVF 倒排索引——先粗聚类再局部搜索，只扫一小部分。'},
      {n:6, tag:'minor', txt:'召回率-速度曲线。'},
      {n:7, tag:'core', txt:'<b>整篇都在这一环</b>：把向量检索做成可用、可扩展的工程系统。'}
    ]
  },
  {
    id:72, title:'Chain-of-Thought', en:'Chain-of-Thought Prompting Elicits Reasoning in LLMs', year:2022, from:'Google Brain',
    claim:'只要在提示词里写“让我们一步步想”，模型推理能力就冒出来了。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：手工构造八条“带推理步骤”的示范，作为提示词的一部分。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'模型完全不动。'},
      {n:4, tag:'none', txt:'不训练，纯推理时技巧。'},
      {n:5, tag:'none', txt:'不涉及训练。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：在数学应用题等需要多步推理的任务上评估，发现准确率跃升。'},
      {n:7, tag:'core', txt:'<b>落地在这一环</b>：不需要训练就能提升能力，几乎零成本，被业界广泛采用。'}
    ]
  },
  {
    id:73, title:'Switch Transformer', en:'Switch Transformers: Scaling to Trillion Parameter Models', year:2021, from:'Google Brain',
    claim:'把前馈层拆成一堆专家，每次只激活一个，参数量涨了算力没涨。',
    stages:[
      {n:1, tag:'none', txt:'大规模文本语料。'},
      {n:2, tag:'none', txt:'沿用 BPE。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：MoE 层——每个 token 只路由到 1 个专家，参数量可以做到万亿级而计算量几乎不变。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：负载均衡损失，防止所有 token 都涌向同一个专家。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：稀疏激活让“参数多但不费算力”成为可能，是后续大模型架构的重要分支。'},
      {n:6, tag:'minor', txt:'在相同算力下对比稠密模型。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:74, title:'FlashAttention', en:'FlashAttention: Fast and Memory-Efficient Exact Attention', year:2022, from:'Stanford',
    claim:'不改数学，只改内存访问顺序，注意力就能快好几倍。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'minor', txt:'数学上和标准注意力等价，结构不变。'},
      {n:4, tag:'none', txt:'不涉及。'},
      {n:5, tag:'minor', txt:'提供一套更快的训练实现。'},
      {n:6, tag:'none', txt:'不涉及。'},
      {n:7, tag:'core', txt:'<b>整篇都在这一环</b>：通过分块计算 + 减少显存读写（IO-aware），把注意力的显存从平方级降到线性级，长上下文从此变得可行。'}
    ]
  },
  {
    id:75, title:'Llama', en:'LLaMA: Open and Efficient Foundation Language Models', year:2023, from:'Meta AI',
    claim:'用公开数据训出小一号但更强的模型，并且把权重放了出来。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：只用公开可获取的数据训到上万亿 token，证明了“数据配比 + 训练量”比数据独占更重要。'},
      {n:2, tag:'minor', txt:'BPE 分词，词表稍作调整。'},
      {n:3, tag:'minor', txt:'架构有改良（RMSNorm、SwiGLU、旋转位置编码），但都是已有技术的组合。'},
      {n:4, tag:'none', txt:'下一词预测，沿用。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：小模型超量训练——用远超“Chinchilla 最优”的 token 数，换取推理更便宜。'},
      {n:6, tag:'none', txt:'常规基准。'},
      {n:7, tag:'core', txt:'<b>真正的冲击在这一环</b>：权重开放，直接催生了整个开源微调生态。'}
    ]
  },
  {
    id:76, title:'GPT-4 技术报告', en:'GPT-4 Technical Report', year:2023, from:'OpenAI',
    claim:'能力大幅提升，但因为不再公开细节，反而引发了“可复现性”的讨论。',
    stages:[
      {n:1, tag:'minor', txt:'报告只说用了公开数据和授权数据，具体配比没有披露。'},
      {n:2, tag:'none', txt:'不披露。'},
      {n:3, tag:'minor', txt:'确认是 Transformer 系、多模态输入，细节不公开。'},
      {n:4, tag:'none', txt:'不披露。'},
      {n:5, tag:'minor', txt:'沿用了 RLHF，并公布了一些可预测性的工程方法（用小模型预测大模型表现）。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：用“模拟律师资格考试”这类人类专业考试来评估，把评估推到了接近人类专家的水平。'},
      {n:7, tag:'core', txt:'<b>这一环是争议焦点</b>：能力越强、越不透明，安全与可复现之间的张力第一次被摆到台面上。'}
    ]
  },
  {
    id:77, title:'RAG', en:'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks', year:2020, from:'Facebook AI / UCL',
    claim:'把“查资料”接进生成过程，模型不用把所有知识都记在参数里。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：引入外部文档库当“非参数化记忆”，知识可以随时更新而不用重训。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：参数化记忆（模型权重）+ 非参数化记忆（检索库）两套表示并用。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：检索器 + 生成器的联合架构，检索到的内容直接进生成条件。'},
      {n:4, tag:'minor', txt:'端到端训练时把检索当隐变量边缘化。'},
      {n:5, tag:'minor', txt:'检索器和生成器可联合微调。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：在知识密集型任务上评估，证明“记住”不如“查到”。'},
      {n:7, tag:'core', txt:'<b>影响最大的一环</b>：今天几乎所有企业级大模型应用都是 RAG 架构。'}
    ]
  },
  {
    id:78, title:'ReAct', en:'ReAct: Synergizing Reasoning and Acting in Language Models', year:2022, from:'Princeton / Google',
    claim:'让模型一边想一边动手查，推理和行动交替进行。',
    stages:[
      {n:1, tag:'none', txt:'不涉及。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'模型不动。'},
      {n:4, tag:'none', txt:'不训练（少样本提示）。'},
      {n:5, tag:'none', txt:'不涉及训练。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：在问答和交互任务上评估“思考-行动-观察”的循环，比纯推理或纯行动都准。'},
      {n:7, tag:'core', txt:'<b>整篇的意义在这一环</b>：它定义了今天 AI Agent 的基本骨架——思考、调工具、看结果、再思考。'}
    ]
  },
  {
    id:79, title:'从人类偏好学奖励', en:'Deep Reinforcement Learning from Human Preferences', year:2017, from:'OpenAI / DeepMind',
    claim:'让人类只做“哪个更好”的选择，就能训出一个奖励模型。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：人类偏好数据——不要求人给绝对分数，只要两两比较，标注成本大幅下降。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'minor', txt:'奖励模型 + 策略网络。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：用比较数据训练奖励模型，再用它给强化学习提供信号。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：偏好 → 奖励模型 → 策略，这条流水线就是后来 RLHF 的雏形。'},
      {n:6, tag:'minor', txt:'在 Atari 和机器人任务上验证。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:80, title:'EfficientNet', en:'EfficientNet: Rethinking Model Scaling for CNNs', year:2019, from:'Google',
    claim:'深度、宽度、分辨率不该各自调，应该按比例一起放大。',
    stages:[
      {n:1, tag:'none', txt:'ImageNet。'},
      {n:2, tag:'none', txt:'直接吃像素。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：复合缩放——用一组固定系数同时放大深度、宽度、分辨率，而不是单独调某一个。'},
      {n:4, tag:'none', txt:'交叉熵。'},
      {n:5, tag:'minor', txt:'用神经架构搜索先找到一个好的基线模型，再做缩放。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：以“精度-算力”曲线来评估，而不是只看单一精度。'},
      {n:7, tag:'core', txt:'<b>这一环是它的卖点</b>：同样精度下参数少一个数量级，移动端部署友好。'}
    ]
  }
);
