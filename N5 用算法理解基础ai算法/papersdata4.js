/* 论文拆解 · 第四批（id 81~100） */
PAPERS.push(
  {
    id:81, title:'逻辑回归', en:'The Regression Analysis of Binary Sequences', year:1958, from:'D.R. Cox',
    claim:'把线性输出压进 0~1，分类第一次有了干净的概率解释。',
    stages:[
      {n:1, tag:'none', txt:'二分类数据。'},
      {n:2, tag:'none', txt:'原始特征，通常先做标准化。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：用 sigmoid 把线性组合映射成概率，决策边界仍是线性的，但输出可解释为“概率”。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：对数几率（log-odds）是线性的——这条假设把分类问题变成了最大似然估计问题。'},
      {n:5, tag:'minor', txt:'用迭代方法求最大似然解（后来通用做法是梯度下降）。'},
      {n:6, tag:'none', txt:'分类准确率。'},
      {n:7, tag:'core', txt:'<b>这一环是它长盛不衰的原因</b>：权重可以直接解释为“这个特征影响多大”，所以风控、医疗这类强监管场景至今首选它。'}
    ]
  },
  {
    id:82, title:'感知机', en:'The Perceptron: A Probabilistic Model for Information Storage', year:1958, from:'Cornell',
    claim:'第一个能从数据里自己学权重的“神经元”，神经网络的原点。',
    stages:[
      {n:1, tag:'none', txt:'带标签的线性可分数据。'},
      {n:2, tag:'none', txt:'直接把输入当特征。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：一个线性单元 + 阈值，就是最早的神经元模型。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：感知机学习规则——分错就按错误方向调整权重。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：证明了“只要线性可分，有限步内一定能收敛”。'},
      {n:6, tag:'minor', txt:'在简单图像识别任务上演示。'},
      {n:7, tag:'minor', txt:'当年是被当作硬件设备造的，最早的一批机器学习落地。'}
    ]
  },
  {
    id:83, title:'C4.5', en:'C4.5: Programs for Machine Learning', year:1993, from:'University of Sydney',
    claim:'决策树从玩具变成实用工具，靠的是处理连续值和缺失值。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：缺失值处理——有缺失的样本按权重分配到各分支，而不是直接丢弃。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：连续属性离散化——自动找最佳切分点，把连续值变成二分问题。'},
      {n:3, tag:'minor', txt:'决策树结构沿用 ID3。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：用信息增益<b>比</b>代替信息增益，惩罚取值多的属性，修正了 ID3 的偏好偏差。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：悲观剪枝——用训练误差估计泛化误差，自动砍掉过细的枝。'},
      {n:6, tag:'minor', txt:'在多个标准数据集上对比。'},
      {n:7, tag:'core', txt:'<b>这是它的历史地位</b>：第一次让决策树能直接用在真实有噪声、有缺失的数据上。'}
    ]
  },
  {
    id:84, title:'CRF', en:'Conditional Random Fields: Probabilistic Models for Segmenting and Labeling Sequence Data', year:2001, from:'University of Pennsylvania',
    claim:'序列标注不再“逐位猜”，而是整条序列一起打分。',
    stages:[
      {n:1, tag:'none', txt:'序列标注数据（分词、命名实体识别）。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：用整条序列的联合特征表示，而不是每个位置单独的特征。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：条件随机场——给定观测序列，标签序列服从一个全局归一化的马尔可夫随机场。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：最大化条件似然，避开了 HMM 里“观测独立”这个不成立的假设。'},
      {n:5, tag:'minor', txt:'用拟牛顿法优化，前向后向算配分函数。'},
      {n:6, tag:'minor', txt:'F1 值。'},
      {n:7, tag:'core', txt:'<b>服役了很多年</b>：在深度学习普及之前，CRF 是序列标注的默认方案。'}
    ]
  },
  {
    id:85, title:'LDA 主题模型', en:'Latent Dirichlet Allocation', year:2003, from:'UC Berkeley',
    claim:'文档是主题的混合，主题是词的分布——两层概率就把文本结构拆开了。',
    stages:[
      {n:1, tag:'none', txt:'文档集合（词袋表示）。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：文档被表示成“主题的混合比例”，词被表示成“主题上的分布”，两级隐变量。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：三层贝叶斯网络——文档 → 主题 → 词，用狄利克雷先验控制稀疏性。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：用变分推断逼近后验，把难解的概率推断变成可优化的下界。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：变分 EM / 吉布斯采样两套求解方案。'},
      {n:6, tag:'minor', txt:'困惑度 + 人工看主题词。'},
      {n:7, tag:'minor', txt:'主题发现、文档分类、推荐，是当年文本挖掘的标配。'}
    ]
  },
  {
    id:86, title:'矩阵分解推荐', en:'Matrix Factorization Techniques for Recommender Systems', year:2009, from:'Yahoo Research',
    claim:'把用户-物品评分矩阵拆成两个小矩阵，空着的格子就能猜出来了。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：只用在观测到的评分上做优化，缺失值不参与——这解决了稀疏矩阵的难题。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：用户和物品都被压成低维隐向量，推荐变成两个向量的点积。'},
      {n:3, tag:'minor', txt:'结构就是两个矩阵相乘，模型极简。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：加偏置项（全局均值 + 用户偏置 + 物品偏置）+ L2 正则，把“谁打分偏高”这类系统性偏差单独建模。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：SGD 逐条更新，能处理超大规模稀疏数据。'},
      {n:6, tag:'minor', txt:'RMSE，Netflix Prize 的评分标准。'},
      {n:7, tag:'core', txt:'<b>影响深远</b>：它把推荐系统从“找相似”变成了“学隐因子”，是后来所有 embedding 推荐的源头。'}
    ]
  },
  {
    id:87, title:'神经风格迁移', en:'A Neural Algorithm of Artistic Style', year:2015, from:'University of Tübingen',
    claim:'用预训练的卷积网络，把一张图的风格“搬”到另一张图上。',
    stages:[
      {n:1, tag:'none', txt:'一张内容图 + 一张风格图。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：用卷积特征的 Gram 矩阵表示“风格”——它丢掉了空间位置，只保留纹理统计。'},
      {n:3, tag:'minor', txt:'直接用现成的 VGG 网络，不训练新模型。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：内容损失 + 风格损失的加权组合，损失定好了，图就是“被优化出来的”。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：不训练网络，而是固定网络、优化像素——反向传播用来生成图像本身。'},
      {n:6, tag:'none', txt:'人工看效果。'},
      {n:7, tag:'minor', txt:'慢（每张图要迭代几百次），但直接催生了后来的风格迁移 App 和快速版。'}
    ]
  },
  {
    id:88, title:'GCN', en:'Semi-Supervised Classification with Graph Convolutional Networks', year:2017, from:'University of Amsterdam',
    claim:'把卷积搬到图上：每个节点聚合邻居的信息，一层就是一圈视野。',
    stages:[
      {n:1, tag:'minor', txt:'图结构 + 少量节点标签（半监督）。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：节点表示由它自己 + 邻居共同决定，图结构本身变成了特征。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：把谱图卷积简化成一阶近似——只剩“邻接矩阵归一化后做一次线性变换”，极其简洁。'},
      {n:4, tag:'none', txt:'节点分类的交叉熵。'},
      {n:5, tag:'minor', txt:'直接在全图上训练，实现简单。'},
      {n:6, tag:'minor', txt:'引文网络上的节点分类准确率。'},
      {n:7, tag:'minor', txt:'成为图神经网络的标准基线，一行公式就被无数后续工作复用。'}
    ]
  },
  {
    id:89, title:'StyleGAN', en:'A Style-Based Generator Architecture for Generative Adversarial Networks', year:2018, from:'NVIDIA',
    claim:'把“风格”从噪声里单独拎出来，逐层控制生成的人脸。',
    stages:[
      {n:1, tag:'none', txt:'FFHQ 高清人脸数据集（本文一并发布）。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：中间潜空间 W——先由映射网络把噪声变换成风格向量，让潜空间更“解耦”。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：风格调制（ AdaIN）——把风格向量注入到生成的每一层，粗层管姿态、细层管纹理。'},
      {n:4, tag:'minor', txt:'沿用 GAN 对抗损失，加了路径长度正则。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：渐进式生长 + 噪声注入，让训练稳定且细节丰富。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：提出用“感知路径长度”和“线性可分性”量化解耦程度——以前没法定量评估这件事。'},
      {n:7, tag:'minor', txt:'生成的人脸逼真到引发“这个人存在吗”的社会讨论。'}
    ]
  },
  {
    id:90, title:'GPT-1', en:'Improving Language Understanding by Generative Pre-Training', year:2018, from:'OpenAI',
    claim:'先在大量文本上预训练，再微调——把 BERT 那套思路用在了生成式模型上。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：BooksCorpus 等大规模无标注文本，把“预测下一个词”直接当训练任务。'},
      {n:2, tag:'none', txt:'BPE 分词。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：单向 Transformer decoder，只能看左边——这个选择后来决定了整个 GPT 路线。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：预训练 + 下游任务微调的两阶段范式，并用任务特定的输入格式统一处理各类 NLP 任务。'},
      {n:6, tag:'minor', txt:'在多个自然语言推理和分类任务上超过当时的专用模型。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  },
  {
    id:91, title:'Transformer-XL', en:'Transformer-XL: Attentive Language Models Beyond a Fixed-Length Context', year:2019, from:'CMU / Google',
    claim:'让 Transformer 能记住上一段的内容，长文本不再被切断。',
    stages:[
      {n:1, tag:'none', txt:'长文本语料。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：相对位置编码——因为跨片段复用隐藏状态时，绝对位置就失效了。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：片段循环机制——把上一段的隐藏状态缓存下来，当前段可以“回头看”它。'},
      {n:4, tag:'none', txt:'语言模型目标。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：训练和推理都能利用更长的上下文，且推理不用重算。'},
      {n:6, tag:'minor', txt:'困惑度大幅下降。'},
      {n:7, tag:'minor', txt:'它的相对位置编码被后来的模型广泛沿用。'}
    ]
  },
  {
    id:92, title:'NeRF', en:'NeRF: Representing Scenes as Neural Radiance Fields', year:2020, from:'UC Berkeley',
    claim:'用一个 MLP 记住整个三维场景，任意角度都能渲染出新图。',
    stages:[
      {n:1, tag:'minor', txt:'几十到上百张多角度照片 + 相机位姿。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：场景被表示成一个连续函数——输入坐标和方向，输出颜色和密度。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：位置编码把坐标映射到高频空间，让 MLP 能表示细节。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：体积渲染——沿光线积分得到像素颜色，这个过程完全可导。'},
      {n:5, tag:'minor', txt:'逐场景优化，训练慢但效果惊艳。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：PSNR 之外，多视角一致性本身就是一种新评估方式。'},
      {n:7, tag:'core', txt:'<b>影响巨大</b>：开启了神经渲染这一整个方向，也成为后来的 3D 生成基础。'}
    ]
  },
  {
    id:93, title:'Whisper', en:'Robust Speech Recognition via Large-Scale Weak Supervision', year:2022, from:'OpenAI',
    claim:'用 68 万小时带字幕的音频，把语音识别做成一个通用模型。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：68 万小时网络音视频——用现成字幕当弱监督标签，完全绕开人工转写。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：统一成音频频谱图 → token 序列，转录、翻译、语种识别、时间戳全用同一个格式。'},
      {n:3, tag:'minor', txt:'标准编码器-解码器 Transformer。'},
      {n:4, tag:'none', txt:'交叉熵。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：大数据 + 多样性带来的鲁棒性，不用针对某个数据集微调就能跨领域工作。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：以“零样本跨数据集”来评估——不给目标数据微调，直接测，这才叫真鲁棒。'},
      {n:7, tag:'core', txt:'<b>落地是它的强项</b>：开源后成了本地语音转写的默认方案。'}
    ]
  },
  {
    id:94, title:'DiT', en:'Scalable Diffusion Models with Transformers', year:2022, from:'UC Berkeley',
    claim:'把扩散模型的 U-Net 换成 Transformer，规模定律就能用上了。',
    stages:[
      {n:1, tag:'none', txt:'ImageNet。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：把图像 patch 化成 token，和 ViT 一样处理。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：用 Transformer 替掉扩散里惯用的 U-Net，并用 adaLN 把时间步和类别条件注入每一层。'},
      {n:4, tag:'none', txt:'去噪目标，沿用。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：验证了扩散模型也有清晰的规模定律——Gflops 越大 FID 越低。'},
      {n:6, tag:'minor', txt:'FID。'},
      {n:7, tag:'core', txt:'<b>这一环影响最大</b>：它是 Sora 等视频生成模型的架构基础。'}
    ]
  },
  {
    id:95, title:'ESM-2', en:'Language Models of Protein Sequences at the Scale of Evolution', year:2022, from:'Meta AI',
    claim:'用语言模型的方式读蛋白质序列，结构信息自己就浮现出来了。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：用 UniRef 里上亿条蛋白序列，不需要任何结构标签。'},
      {n:2, tag:'core', txt:'<b>关键发现</b>：模型内部的注意力图能反映残基间的空间接触——表示里自己长出了结构信息。'},
      {n:3, tag:'minor', txt:'Transformer encoder，结构不新。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：掩码语言建模——遮住部分氨基酸让模型猜，和 BERT 同思路但用在蛋白上。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：模型越大，学到的结构信息越准，呈现清晰的规模规律。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：用“接触图预测”这类结构指标来评估语言模型，跨了领域。'},
      {n:7, tag:'minor', txt:'成为蛋白设计、突变效应预测的基础模型。'}
    ]
  },
  {
    id:96, title:'Mamba', en:'Linear-Time Sequence Modeling with Selective State Spaces', year:2023, from:'CMU / Princeton',
    claim:'用状态空间模型做出线性复杂度的序列建模，挑战 Transformer 的地位。',
    stages:[
      {n:1, tag:'none', txt:'大规模文本等序列数据。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：用“随时间变化的隐状态”表示历史，而不是保存所有历史 token。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：选择性状态空间——参数随输入动态变化，能像注意力一样“选择记住什么”。'},
      {n:4, tag:'none', txt:'下一词预测。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：硬件感知的并行扫描算法，让训练能并行、推理是常数内存。'},
      {n:6, tag:'minor', txt:'困惑度与下游任务对比同规模 Transformer。'},
      {n:7, tag:'core', txt:'<b>卖点在这一环</b>：序列长度线性开销，长文本推理成本远低于注意力。'}
    ]
  },
  {
    id:97, title:'SAM', en:'Segment Anything', year:2023, from:'Meta AI',
    claim:'给一个点或一个框，就能分割出任何东西——分割第一次“可提示”。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：SA-1B——1100 万张图、10 亿个掩码，用“模型辅助标注”的数据引擎滚出来的。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：把分割任务重新定义为“提示 → 掩码”，提示可以是点、框、文本、甚至粗略掩码。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：图像编码器 + 提示编码器 + 轻量掩码解码器的三段式结构，图像只编码一次。'},
      {n:4, tag:'minor', txt:'Focal + Dice 组合损失。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：数据引擎——模型先标、人再修、修完的数据再训模型，形成闭环。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：用 23 个数据集的零样本迁移来评估，而不是在单一数据集上刷分。'},
      {n:7, tag:'core', txt:'<b>开源是它的定位</b>：成了图像分割的通用基础组件。'}
    ]
  },
  {
    id:98, title:'DPO', en:'Direct Preference Optimization', year:2023, from:'Stanford',
    claim:'跳过奖励模型和强化学习，一步到位对齐人类偏好。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：只用“哪个回答更好”的成对偏好数据，不需要打分标注。'},
      {n:2, tag:'none', txt:'不涉及。'},
      {n:3, tag:'none', txt:'模型不动。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：数学上把“奖励模型 + PPO”等价改写成一个直接的分类损失——偏好学习变成了简单的二分类。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：把 RLHF 的三阶段压成一步监督训练，不需要采样、不需要奖励模型。'},
      {n:6, tag:'minor', txt:'人工偏好胜率对比 PPO。'},
      {n:7, tag:'core', txt:'<b>落地价值最大</b>：又便宜又稳定，成了开源社区做对齐的首选方法。'}
    ]
  },
  {
    id:99, title:'GNoME', en:'Scaling Deep Learning for Materials Discovery', year:2023, from:'Google DeepMind',
    claim:'用图神经网络筛出 220 万个新晶体结构，把材料发现提速了几个数量级。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：用已知材料数据库训练，再用模型自己生成候选、自己判断——数据靠模型自己滚大。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：晶体结构用图表示（原子是节点、键是边），周期性用图上的特殊结构编码。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：图神经网络预测形成能——判断一个结构“稳不稳”。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：能量 + 稳定性等多任务目标，还要预测分解产物。'},
      {n:5, tag:'core', txt:'<b>核心创新</b>：主动学习——模型筛出最有希望的候选，交给第一性原理计算验证，再回流训练。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：与实验/DFT 结果比对，报出“稳定材料”的比例。'},
      {n:7, tag:'minor', txt:'部分预测已被独立实验验证，数据库对外公开。'}
    ]
  },
  {
    id:100, title:'AlphaFold 1', en:'Improved protein structure prediction using potentials from deep learning', year:2018, from:'DeepMind',
    claim:'第一步先预测“哪两个残基挨得近”，再据此把结构拼出来。',
    stages:[
      {n:1, tag:'core', txt:'<b>核心创新</b>：用同源序列做多序列比对（MSA），把“进化保守性”变成输入特征。'},
      {n:2, tag:'core', txt:'<b>核心创新</b>：不是直接预测三维坐标，而是先预测“残基对之间的距离分布”——换了个中间表示。'},
      {n:3, tag:'core', txt:'<b>核心创新</b>：深度残差网络做二维距离预测，把结构预测变成了图像式的预测问题。'},
      {n:4, tag:'core', txt:'<b>核心创新</b>：把预测出的距离/角度当“势能”，用梯度下降去优化一个物理结构模型。'},
      {n:5, tag:'minor', txt:'两阶段：先学距离，再用它做优化。'},
      {n:6, tag:'core', txt:'<b>核心创新</b>：在 CASP13 上一举超越所有传统方法，评估方式本身就很有说服力。'},
      {n:7, tag:'none', txt:'论文不涉及。'}
    ]
  }
);
