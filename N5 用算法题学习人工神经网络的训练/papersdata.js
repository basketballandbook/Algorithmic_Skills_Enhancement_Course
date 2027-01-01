/* 论文 → 七个环节的创新分布
   tag: core 核心创新 / minor 次要或配套创新 / none 沿用现有做法 */

const PAPERS = [
  {
    id:1, title:'Latent Diffusion', en:'High-Resolution Image Synthesis with Latent Diffusion Models',
    year:2022, from:'LMU Munich / Runway',
    claim:'把扩散从像素空间搬到潜空间，高分辨率生成的成本降一个数量级。',
    stages:[
      {n:1, tag:'none',  txt:'LAION 系带文本描述的网络图，做常规的尺寸过滤、裁剪、文本清洗。论文只说用了什么数据，数据侧没有方法创新。'},
      {n:2, tag:'core',  txt:'<b>核心创新</b>：先训一个自编码器，把 512×512×3 的图像压成 64×64×4 的潜表示，扩散全部在潜空间做。尺寸小了约 48 倍，同样的算力能训更大模型。'},
      {n:3, tag:'minor', txt:'U-Net 主干里插入 cross-attention 层，让文本等条件能注入每一层。好处是同一个主干能接文本、语义图、边缘图等多种条件。'},
      {n:4, tag:'none',  txt:'标准去噪 MSE——加噪，让网络预测加进去的噪声。配套技巧是训练时随机丢条件，为后面的 classifier-free guidance 留接口。'},
      {n:5, tag:'none',  txt:'AdamW + EMA 权重，标准配方，论文里一句话带过。'},
      {n:6, tag:'none',  txt:'FID / IS / CLIP score + 人工偏好评估。评估在这里的作用是证明“潜空间不损失质量”，不是提出新指标。'},
      {n:7, tag:'minor', txt:'潜空间让推理成本降一个数量级，消费级显卡能跑。采样时用 classifier-free guidance（方法来自 Ho &amp; Salimans，本文是采用）。'}
    ]
  },
  {
    id:2, title:'ResNet', en:'Deep Residual Learning for Image Recognition',
    year:2015, from:'Microsoft Research',
    claim:'用一条“捷径”让上百层的网络训得动，从此深度不再是瓶颈。',
    stages:[
      {n:1, tag:'none',  txt:'ImageNet，常规的随机裁剪 + 水平翻转增强。'},
      {n:2, tag:'none',  txt:'直接吃像素，没有额外的表示设计。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：残差连接——输出 = 变换(x) + x。梯度可以沿恒等路径直接回传，因此 152 层甚至上千层都能训。'},
      {n:4, tag:'none',  txt:'标准交叉熵。'},
      {n:5, tag:'minor', txt:'把网络做深到极端（34 层 → 152 层），配合 BN、SGD+momentum 和学习率衰减才训得下来。这些是配套而不是创新。'},
      {n:6, tag:'none',  txt:'ImageNet top-1 / top-5 错误率。'},
      {n:7, tag:'none',  txt:'论文不涉及部署。但残差结构后来成了几乎所有主干网络的默认件。'}
    ]
  },
  {
    id:3, title:'Transformer', en:'Attention Is All You Need',
    year:2017, from:'Google Brain / Research',
    claim:'用注意力替掉循环，让序列模型第一次可以完全并行训练。',
    stages:[
      {n:1, tag:'none',  txt:'WMT14 英德、英法翻译数据。'},
      {n:2, tag:'minor', txt:'正弦位置编码：把“第几个词”变成一个可加的向量，让模型知道顺序。因为自注意力本身对顺序不敏感。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：完全用多头自注意力替代 RNN 和 CNN，任意两个位置可以直接交互，训练时能并行。'},
      {n:4, tag:'minor', txt:'交叉熵 + 标签平滑。标签平滑是配套技巧，避免模型过度自信。'},
      {n:5, tag:'minor', txt:'学习率 warmup + 逆平方根衰减，是让深模型稳定收敛的关键配方之一。'},
      {n:6, tag:'none',  txt:'BLEU。'},
      {n:7, tag:'none',  txt:'论文不涉及。但它带来的并行性，后来成了大模型能扩展的基础。'}
    ]
  },
  {
    id:4, title:'BERT', en:'Pre-training of Deep Bidirectional Transformers',
    year:2018, from:'Google AI',
    claim:'用“完形填空”在大规模无标注文本上预训练，然后一个底座微调所有任务。',
    stages:[
      {n:1, tag:'core',  txt:'<b>创新在于“怎么造数据”</b>：用 BooksCorpus + 英文维基约 33 亿词，随机遮住 15% 的词，把无标注语料直接变成监督信号。'},
      {n:2, tag:'none',  txt:'WordPiece 子词分词，沿用。'},
      {n:3, tag:'minor', txt:'双向 Transformer encoder——能同时看左和右的上下文，这是相对 GPT（只看左边）的关键差别。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：两个自监督目标——MLM（猜被遮住的词，逼模型学双向表示）+ NSP（判断下一句是不是真的下一句）。'},
      {n:5, tag:'minor', txt:'“大规模预训练 + 下游微调”这个两阶段范式，被这篇论文固化成了行业标准。'},
      {n:6, tag:'minor', txt:'在 11 个 NLP 任务上刷 SOTA，用来证明“一个底座 + 少量微调”确实通用。'},
      {n:7, tag:'none',  txt:'论文不涉及。但微调成本低，让工业落地一下子变容易。'}
    ]
  },
  {
    id:5, title:'CLIP', en:'Learning Transferable Visual Models From Natural Language Supervision',
    year:2021, from:'OpenAI',
    claim:'用 4 亿图文对把图像和文本对齐到同一个空间，从此分类可以“零样本”。',
    stages:[
      {n:1, tag:'core',  txt:'<b>创新在于规模与来源</b>：4 亿网络图文对，把“网页上的文字描述”当成免费标签，绕开了人工标注。'},
      {n:2, tag:'minor', txt:'图像和文本各编码成一个向量，共享同一个向量空间——相似图文靠得近。'},
      {n:3, tag:'minor', txt:'双塔结构本身不新，图像塔和文本塔各管一路。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：InfoNCE 对比损失。一个 batch 内的图文两两配对，正确那对相似度要高，其他组合要低。'},
      {n:5, tag:'none',  txt:'超大批量（32768）训练，其余是常规优化配置。'},
      {n:6, tag:'core',  txt:'<b>核心创新</b>：zero-shot 迁移——不训练、直接把类别名写成提示词做分类，在很多数据集上追平有监督模型。'},
      {n:7, tag:'none',  txt:'论文不涉及。但它的 embedding 后来成了 RAG 检索和文生图条件的基础。'}
    ]
  },
  {
    id:6, title:'AlphaFold 2', en:'Highly accurate protein structure prediction with AlphaFold',
    year:2021, from:'DeepMind',
    claim:'从氨基酸序列直接预测三维结构，精度接近实验方法。',
    stages:[
      {n:1, tag:'minor', txt:'PDB 里的蛋白结构 + 多序列比对（MSA）。把“进化上保守的残基”当作输入信息，是这一行的关键数据来源。'},
      {n:2, tag:'core',  txt:'<b>关键表示</b>：把 MSA 表示和残基对表示同时维护，两层信息互相更新——这是它区别于前代方法的地方。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：Evoformer（在 MSA 与残基对之间反复交换信息）+ 等变结构模块，直接输出三维坐标。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：FAPE 损失——在局部坐标系下对齐原子位置，误差不随整体旋转平移而变。另有辅助损失。'},
      {n:5, tag:'minor', txt:'自蒸馏：用模型自己预测的高置信结构去扩充训练集。这是把数据规模做大的巧招。'},
      {n:6, tag:'none',  txt:'GDT / lDDT / RMSD 都是这一行既有的评价指标。'},
      {n:7, tag:'none',  txt:'论文不涉及。但团队后续开源了推理代码并公开了结构数据库。'}
    ]
  },
  {
    id:7, title:'Word2Vec', en:'Efficient Estimation of Word Representations in Vector Space',
    year:2013, from:'Google',
    claim:'把词变成稠密向量，语义变成了可以计算的几何关系。',
    stages:[
      {n:1, tag:'none',  txt:'大规模无标注语料，不需要任何人工标签。'},
      {n:2, tag:'core',  txt:'<b>核心创新</b>：每个词映射成一个低维稠密向量，“国王 − 男人 + 女人 ≈ 女王”这种语义关系第一次变成了向量运算。'},
      {n:3, tag:'minor', txt:'网络极简（一个投影层 + 输出层），结构从来不是重点。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：负采样 + 层次 softmax，把“从几万个词里挑一个”化简成若干次二分类，训练快了一个量级。'},
      {n:5, tag:'minor', txt:'大规模 SGD，支持在语料上增量更新。'},
      {n:6, tag:'minor', txt:'词相似度和词类比任务，用来说明“向量真的编码了语义”。'},
      {n:7, tag:'minor', txt:'训练快、内存小、能单机跑，是当时最容易落地的表示方法。'}
    ]
  },
  {
    id:8, title:'DDPM', en:'Denoising Diffusion Probabilistic Models',
    year:2020, from:'UC Berkeley',
    claim:'把生成建模成“一步步去噪”，从此图像生成有了稳定可训的路线。',
    stages:[
      {n:1, tag:'none',  txt:'CIFAR-10、LSUN 等常规图像数据集。'},
      {n:2, tag:'none',  txt:'直接在像素空间操作，没有额外的表示设计。'},
      {n:3, tag:'minor', txt:'U-Net（带注意力）作为去噪网络，结构本身沿用。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：把生成过程写成“逐步加噪再逐步去噪”的马尔可夫链，并推导出一个简化损失——直接预测被加进去的噪声。'},
      {n:5, tag:'minor', txt:'重参数化技巧让每一步加噪可以跳着采样，训练变得稳定。'},
      {n:6, tag:'none',  txt:'FID / IS。'},
      {n:7, tag:'none',  txt:'论文不涉及。但“采样要几百步”这一点，成了之后所有后续工作的优化目标。'}
    ]
  },

  {
    id:9, title:'AlexNet', en:'ImageNet Classification with Deep Convolutional Neural Networks',
    year:2012, from:'University of Toronto',
    claim:'深度学习在 ImageNet 上一战成名，手工特征的时代就此结束。',
    stages:[
      {n:1, tag:'minor', txt:'ImageNet 一百多万张、1000 类；用了随机裁剪、翻转、PCA 颜色扰动来扩数据。这也是“大数据 + 数据增强”第一次被证明是胜负手。'},
      {n:2, tag:'core',  txt:'<b>把它做到极致的其实是“不做”</b>：不再手工设计 SIFT/HOG 之类特征，直接把像素喂进去让网络自己学。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：8 层卷积网络 + ReLU 激活（比 sigmoid 快得多），还用了双 GPU 拆分训练。'},
      {n:4, tag:'none',  txt:'标准 softmax 交叉熵。'},
      {n:5, tag:'minor', txt:'配套创新：用 GPU 训练、Dropout 抑制过拟合、带动量的小批量 SGD。这些后来都成了标配。'},
      {n:6, tag:'none',  txt:'ImageNet top-1 / top-5 错误率，比第二名低了近 10 个点。'},
      {n:7, tag:'none',  txt:'论文不涉及部署。'}
    ]
  },
  {
    id:10, title:'GAN', en:'Generative Adversarial Nets',
    year:2014, from:'Université de Montréal',
    claim:'用“造假者 vs 鉴别者”的对抗，绕开了对概率分布的显式建模。',
    stages:[
      {n:1, tag:'none',  txt:'MNIST、CIFAR 等常规数据集。'},
      {n:2, tag:'none',  txt:'没有特殊的表示设计，直接从噪声映射到数据。'},
      {n:3, tag:'minor', txt:'实验里用的是普通多层感知机——结构从来不是这篇的重点。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：一个极小极大的对抗目标。生成器想骗过判别器，判别器想识破生成器，两者互相推着进步。'},
      {n:5, tag:'minor', txt:'交替训练两个网络，稳定性问题从这篇开始就一直是老大难。'},
      {n:6, tag:'none',  txt:'当时主要靠人眼看生成质量，量化指标（IS/FID）是后来才有的。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:11, title:'VAE', en:'Auto-Encoding Variational Bayes',
    year:2013, from:'Universiteit van Amsterdam',
    claim:'给自编码器加上概率，让潜空间变成一块可以随便走的地方。',
    stages:[
      {n:1, tag:'none',  txt:'MNIST 等常规数据集。'},
      {n:2, tag:'core',  txt:'<b>核心创新</b>：隐变量被建模成一个连续分布而不是一个点，于是潜空间连续、可插值、可采样。'},
      {n:3, tag:'minor', txt:'编码器 + 解码器的结构本身不新。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：用变分下界（ELBO）当损失——重构项 + KL 正则项，把“还原得准”和“潜空间规整”写成一个可优化的目标。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：重参数化技巧——把“从分布里采样”改写成“均值 + 噪声×标准差”，梯度就能正常回传了。'},
      {n:6, tag:'minor', txt:'对数似然下界、重构误差，用来证明“这个目标确实在变好”。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:12, title:'LSTM', en:'Long Short-Term Memory',
    year:1997, from:'TU München / IDSIA',
    claim:'用“门”解决了循环网络的记忆问题，让长序列第一次能被记住。',
    stages:[
      {n:1, tag:'none',  txt:'合成序列任务和语言类数据。'},
      {n:2, tag:'none',  txt:'把序列逐步读进一个记忆单元，表示方式沿用了 RNN 的思路。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：输入门、遗忘门、输出门三个开关，控制“写什么、忘什么、读什么”。'},
      {n:4, tag:'none',  txt:'沿用当时的序列预测损失。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：常数误差传送带（constant error carousel）——让梯度沿记忆单元几乎无损地传很远，这就是它治好了梯度消失的原因。'},
      {n:6, tag:'minor', txt:'用需要“记住很久”的合成任务来验证，设计得很巧妙。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:13, title:'SVM', en:'Support-Vector Networks',
    year:1995, from:'AT&T Bell Labs',
    claim:'找到那一条“最宽”的分界线，小样本高维数据从此有了理论保证。',
    stages:[
      {n:1, tag:'none',  txt:'手写数字识别等小规模数据集。'},
      {n:2, tag:'core',  txt:'<b>核心创新</b>：用核函数把数据隐式映射到高维空间，在那里线性可分——不用真的算出高维坐标。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：最大间隔分类器 + 软间隔（允许少量越界），比当时的神经网络有明确的理论保证。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：把分类写成一个凸二次规划问题——有唯一最优解，不会陷在局部最优里。'},
      {n:5, tag:'minor', txt:'用二次规划求解器训练，聪明的实现会只用到支持向量。'},
      {n:6, tag:'none',  txt:'分类错误率。'},
      {n:7, tag:'minor', txt:'HOG + SVM 后来成了行人检测的经典组合，在深度学习之前服役了很多年。'}
    ]
  },
  {
    id:14, title:'随机森林', en:'Random Forests',
    year:2001, from:'UC Berkeley',
    claim:'一棵树容易过拟合，那就种一片森林，然后投票。',
    stages:[
      {n:1, tag:'minor', txt:'核心配套创新：每棵树用 bootstrap 重采样，每次只看一部分特征。这两层随机是它不容易过拟合的原因。'},
      {n:2, tag:'none',  txt:'直接用原始特征，不需要归一化。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：bagging + 随机特征子集，把很多棵弱相关的树集成起来。'},
      {n:4, tag:'none',  txt:'节点分裂用基尼系数或信息增益，沿用决策树的做法。'},
      {n:5, tag:'minor', txt:'每棵树可以完全并行训练，工程上极其友好。'},
      {n:6, tag:'core',  txt:'<b>小巧但重要</b>：袋外误差（OOB）——不用单独切验证集，用没被抽中的样本就能估误差。'},
      {n:7, tag:'minor', txt:'模型可并行、可增量，是当年最容易上生产的一类模型。'}
    ]
  },
  {
    id:15, title:'Adam', en:'Adam: A Method for Stochastic Optimization',
    year:2014, from:'University of Toronto',
    claim:'给每个参数配一个自适应步长，从此学习率不用再痛苦地调。',
    stages:[
      {n:1, tag:'none',  txt:'论文用几种标准任务做验证，不涉及数据方法。'},
      {n:2, tag:'none',  txt:'—'},
      {n:3, tag:'none',  txt:'不涉及模型结构。'},
      {n:4, tag:'none',  txt:'—'},
      {n:5, tag:'core',  txt:'<b>整篇都是这一环</b>：同时维护梯度的一阶矩（动量）和二阶矩（平方均值），每个参数用自己的尺度更新，再加偏差修正。'},
      {n:6, tag:'minor', txt:'用收敛曲线和最终损失来对比其他优化器。'},
      {n:7, tag:'none',  txt:'论文不涉及。但它后来成了深度学习默认的优化器。'}
    ]
  },
  {
    id:16, title:'Batch Normalization', en:'Batch Normalization: Accelerating Deep Network Training',
    year:2015, from:'Google',
    claim:'把每层输入拉回标准分布，深层网络突然就好训了。',
    stages:[
      {n:1, tag:'none',  txt:'ImageNet 等常规数据。'},
      {n:2, tag:'none',  txt:'不改变输入表示。'},
      {n:3, tag:'minor', txt:'作为一层插进网络里，本身不是新结构。'},
      {n:4, tag:'none',  txt:'损失不变。'},
      {n:5, tag:'core',  txt:'<b>整篇都是这一环</b>：一个 batch 内对每个通道做标准化，再学一个缩放和平移把表达能力还回来。副作用是可以用更大学习率、对初始化不敏感。'},
      {n:6, tag:'minor', txt:'ImageNet 上收敛快了很多，还顺带有一点正则效果。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:17, title:'ViT', en:'An Image is Worth 16x16 Words',
    year:2020, from:'Google Research',
    claim:'把图片切成小块当“词”，视觉和语言终于用上了同一个架构。',
    stages:[
      {n:1, tag:'core',  txt:'<b>关键前提</b>：在 JFT-300M 这种超大规模数据上预训练。论文明确说——数据不够时 ViT 打不过 CNN，这是全篇最重要的结论。'},
      {n:2, tag:'core',  txt:'<b>核心创新</b>：把图片切成 16×16 的 patch，每个 patch 拉平后当成一个 token——表示方式的改变才是关键。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：几乎原封不动地用标准 Transformer encoder，不加任何视觉专用的结构。'},
      {n:4, tag:'none',  txt:'标准交叉熵，沿用。'},
      {n:5, tag:'minor', txt:'大规模预训练 + 下游微调，配方沿用 BERT 那一套。'},
      {n:6, tag:'none',  txt:'ImageNet 等常规指标。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:18, title:'GPT-3', en:'Language Models are Few-Shot Learners',
    year:2020, from:'OpenAI',
    claim:'什么都不用改，只是把模型和数据放大，能力就自己冒出来了。',
    stages:[
      {n:1, tag:'core',  txt:'<b>核心创新之一</b>：约 3000 亿 token 的混合语料，并且仔细做了去重和按质量加权采样。数据配比本身就是研究成果。'},
      {n:2, tag:'none',  txt:'BPE 分词，沿用。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：1750 亿参数的 Transformer，规模本身就是这篇文章的主张——同一架构放大 100 倍，能力出现跃迁。'},
      {n:4, tag:'none',  txt:'下一词预测，和 GPT-1/2 完全一样。'},
      {n:5, tag:'minor', txt:'工程上是壮举（大规模分布式训练），但方法论没有新东西。'},
      {n:6, tag:'core',  txt:'<b>核心创新</b>：few-shot prompting 这种评估范式——不微调，只用提示词里给几个例子，就看模型能不能学会任务。'},
      {n:7, tag:'minor', txt:'以 API 形式对外提供服务，把“模型即服务”变成了产品形态。'}
    ]
  },
  {
    id:19, title:'DQN', en:'Human-level control through deep reinforcement learning',
    year:2015, from:'DeepMind',
    claim:'让同一个网络只看着屏幕，就学会了 49 款 Atari 游戏。',
    stages:[
      {n:1, tag:'minor', txt:'Atari 游戏画面。关键是把连续多帧堆叠起来当输入，这样网络才能感知“运动”。'},
      {n:2, tag:'none',  txt:'原始像素直接输入，不做手工特征。'},
      {n:3, tag:'minor', txt:'卷积网络输出每个动作的 Q 值，结构本身不新。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：用神经网络去逼近 Q 值（Q-learning 的 TD 误差当损失），把强化学习和深度学习接上了。'},
      {n:5, tag:'core',  txt:'<b>另一半核心创新</b>：经验回放（打散相关性）+ 目标网络（稳定训练）。没有这两个技巧，网络会直接发散。'},
      {n:6, tag:'minor', txt:'29 款游戏上与人类对比得分，评估方式很直观。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:20, title:'InstructGPT', en:'Training language models to follow instructions with human feedback',
    year:2022, from:'OpenAI',
    claim:'让模型学会“听话”——这一步是 ChatGPT 能被普通人用起来的关键。',
    stages:[
      {n:1, tag:'core',  txt:'<b>核心创新</b>：人类偏好数据——让标注员对同一个问题的多个回答排序，把“好坏”变成可训练的信号。'},
      {n:2, tag:'none',  txt:'沿用 GPT-3 的分词和表示。'},
      {n:3, tag:'none',  txt:'模型结构完全是沿用，一个参数都没改。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：先把排序数据训成一个奖励模型，再用 PPO 让语言模型去最大化这个奖励，同时用 KL 约束别跑偏。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：三阶段流水线——监督微调 → 训奖励模型 → 强化学习，这套 RLHF 流程后来被广泛复制。'},
      {n:6, tag:'core',  txt:'<b>核心创新</b>：评估方式换成人工偏好对比，而不是自动指标。因为“回答好不好”根本没法用 BLEU 衡量。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  }
];
