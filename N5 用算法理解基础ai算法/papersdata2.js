/* 论文拆解 · 第二批（id 21~50） */
PAPERS.push(
  {
    id:21, title:'LeNet-5', en:'Gradient-Based Learning Applied to Document Recognition', year:1998, from:'AT&amp;T Bell Labs',
    claim:'卷积网络的鼻祖，第一次把“自动学特征”送进了真实业务。',
    stages:[
      {n:1, tag:'minor', txt:'手写数字数据集（后来的 MNIST），做了尺寸归一化和居中。'},
      {n:2, tag:'core',  txt:'<b>关键在“不做”</b>：不再手工设计特征，直接把像素喂进去，靠卷积自己学。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：卷积 + 池化 + 全连接这套骨架，奠定了此后二十年的 CNN 结构。'},
      {n:4, tag:'none',  txt:'当时用的逐样本损失，思路和交叉熵接近。'},
      {n:5, tag:'minor', txt:'用反向传播训练——在那时还是很新的技术。'},
      {n:6, tag:'none',  txt:'字符识别错误率。'},
      {n:7, tag:'minor', txt:'美国银行真的拿它识别过支票数字，是早期少见的落地案例。'}
    ]
  },
  {
    id:22, title:'VGG', en:'Very Deep Convolutional Networks for Large-Scale Image Recognition', year:2014, from:'Oxford VGG',
    claim:'全部用 3×3 小卷积堆到 19 层，证明了“深度”本身就是能力。',
    stages:[
      {n:1, tag:'none',  txt:'ImageNet，常规的裁剪与翻转增强。'},
      {n:2, tag:'none',  txt:'直接吃像素。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：把卷积核统一成 3×3，靠加深层数获得更大感受野——结构极其规整。'},
      {n:4, tag:'none',  txt:'标准交叉熵。'},
      {n:5, tag:'minor', txt:'先用浅网络训练、再初始化深网络的权重，绕过深层难收敛的问题。'},
      {n:6, tag:'none',  txt:'ImageNet top-5 错误率。'},
      {n:7, tag:'minor', txt:'结构简单、易复现，成了此后很多任务的默认 backbone。'}
    ]
  },
  {
    id:23, title:'GoogLeNet / Inception', en:'Going Deeper with Convolutions', year:2014, from:'Google',
    claim:'同一个位置并行用多种尺度的卷积，22 层却比 VGG 轻得多。',
    stages:[
      {n:1, tag:'none',  txt:'ImageNet。'},
      {n:2, tag:'none',  txt:'直接吃像素。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：Inception 模块——同一层里并行做 1×1、3×3、5×5 卷积和池化，再把结果拼起来；用 1×1 卷积先降维省算力。'},
      {n:4, tag:'minor', txt:'交叉熵 + 两个辅助分类器（在中间层也加监督）。'},
      {n:5, tag:'minor', txt:'辅助损失帮梯度传到浅层，让 22 层训得动。'},
      {n:6, tag:'none',  txt:'ImageNet。'},
      {n:7, tag:'minor', txt:'参数量只有 VGG 的几十分之一，工程上更友好。'}
    ]
  },
  {
    id:24, title:'U-Net', en:'Convolutional Networks for Biomedical Image Segmentation', year:2015, from:'University of Freiburg',
    claim:'编码再解码，中间用跳跃连接把细节接回来，成了分割任务的标准形。',
    stages:[
      {n:1, tag:'minor', txt:'医学影像，样本很少，靠弹性形变做重度增强来补偿。'},
      {n:2, tag:'none',  txt:'直接吃像素。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：U 形结构 + 跳跃连接——下采样提取语义，上采样恢复分辨率，跳跃连接把浅层的细节直接送到对应层。'},
      {n:4, tag:'none',  txt:'像素级交叉熵。'},
      {n:5, tag:'minor', txt:'重度数据增强是它能用少量样本训起来的关键。'},
      {n:6, tag:'minor', txt:'IoU（交并比）之类的分割指标。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:25, title:'Faster R-CNN', en:'Towards Real-Time Object Detection with Region Proposal Networks', year:2015, from:'Microsoft Research',
    claim:'把“找候选框”这件事也交给神经网络，检测第一次端到端。',
    stages:[
      {n:1, tag:'none',  txt:'VOC / COCO。'},
      {n:2, tag:'core',  txt:'<b>核心创新落在这一环</b>：用 RPN 直接从特征图上产生候选框，替掉了之前的 selective search——候选区域的表示方式变了。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：RPN 与检测头共享卷积特征，形成端到端的单模型。'},
      {n:4, tag:'minor', txt:'多任务损失：分类 + 框回归 + RPN 的目标性。'},
      {n:5, tag:'minor', txt:'交替训练 / 近似联合训练，工程上折腾了好一阵。'},
      {n:6, tag:'none',  txt:'mAP。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:26, title:'YOLO', en:'You Only Look Once: Unified, Real-Time Object Detection', year:2015, from:'University of Washington',
    claim:'把检测变成一次回归，速度从“能跑”变成“能实时”。',
    stages:[
      {n:1, tag:'none',  txt:'VOC / COCO。'},
      {n:2, tag:'core',  txt:'<b>核心创新</b>：把图像切成网格，每个格子直接回归框和类别——彻底取消了“候选框”这个中间表示。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：单个网络一次前向就出全部结果，结构极简。'},
      {n:4, tag:'minor', txt:'位置、置信度、类别三部分加权平方和。'},
      {n:5, tag:'none',  txt:'常规训练。'},
      {n:6, tag:'minor', txt:'mAP 和帧率的对比，速度是它的主打。'},
      {n:7, tag:'core',  txt:'<b>这一环才是它的胜负手</b>：能跑在视频流上，直接开启了很多实时应用。'}
    ]
  },
  {
    id:27, title:'DCGAN', en:'Unsupervised Representation Learning with Deep Convolutional GANs', year:2015, from:'Indico Research',
    claim:'给 GAN 定下一套能稳定训练的卷积架构约定。',
    stages:[
      {n:1, tag:'none',  txt:'LSUN、ImageNet 等。'},
      {n:2, tag:'core',  txt:'副产品创新：证明了 GAN 学出的潜空间是有语义的，可以做向量运算（“戴眼镜的男人 − 男人 + 女人”）。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：一套架构规则——用步长卷积代替池化、加 BatchNorm、去掉全连接层。'},
      {n:4, tag:'none',  txt:'GAN 原始目标，没改。'},
      {n:5, tag:'core',  txt:'这批规则实际上就是“让 GAN 训得起来”的操作手册。'},
      {n:6, tag:'minor', txt:'拿学到的特征做分类，间接证明表示有效。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:28, title:'WGAN', en:'Wasserstein GAN', year:2017, from:'NYU / Facebook AI',
    claim:'换一个距离度量，GAN 的训练终于和生成质量挂上了钩。',
    stages:[
      {n:1, tag:'none',  txt:'常规图像数据集。'},
      {n:2, tag:'none',  txt:'—'},
      {n:3, tag:'none',  txt:'结构基本沿用 DCGAN。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：用 Wasserstein 距离替代 JS 散度，判别器改成满足 Lipschitz 约束的“评论家”。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：权重裁剪保证 Lipschitz 条件，训练稳定性大幅提升。'},
      {n:6, tag:'core',  txt:'<b>罕见的评估创新</b>：损失值第一次和质量正相关，训练时可以直接看 loss 判断好坏——GAN 一直缺这个。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:29, title:'Seq2Seq', en:'Sequence to Sequence Learning with Neural Networks', year:2014, from:'Google',
    claim:'编码器把整句压成一个向量，解码器再展开——通用的“序列到序列”就此诞生。',
    stages:[
      {n:1, tag:'none',  txt:'WMT 英法翻译。'},
      {n:2, tag:'none',  txt:'词嵌入，沿用。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：编码器-解码器框架，输入输出长度可以不同，从此一个架构通吃翻译、摘要、对话。'},
      {n:4, tag:'none',  txt:'交叉熵。'},
      {n:5, tag:'minor', txt:'把源句倒序输入，能显著改善收敛——一个很实用的工程发现。'},
      {n:6, tag:'none',  txt:'BLEU。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:30, title:'Bahdanau Attention', en:'Neural Machine Translation by Jointly Learning to Align and Translate', year:2014, from:'Université de Montréal',
    claim:'不再把整句塞进一个定长向量，解码时每一步自己去“看”该看哪儿。',
    stages:[
      {n:1, tag:'none',  txt:'WMT 英法翻译。'},
      {n:2, tag:'core',  txt:'<b>核心创新</b>：表示从“一个定长句向量”变成“每个时刻一组加权后的上下文向量”——信息瓶颈被打开了。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：加性注意力机制第一次出现，后来成了 Transformer 的思想源头。'},
      {n:4, tag:'none',  txt:'交叉熵。'},
      {n:5, tag:'none',  txt:'常规训练。'},
      {n:6, tag:'minor', txt:'BLEU，长句上提升尤其明显——正好证明它解决了瓶颈。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:31, title:'GloVe', en:'Global Vectors for Word Representation', year:2014, from:'Stanford',
    claim:'用全局共现统计来学词向量，和 Word2Vec 的局部窗口互补。',
    stages:[
      {n:1, tag:'core',  txt:'<b>核心创新</b>：用整个语料的共现矩阵当数据，而不是一个个局部窗口。'},
      {n:2, tag:'core',  txt:'<b>核心创新</b>：词向量由“共现概率的比值”决定，把全局统计和局部上下文统一起来。'},
      {n:3, tag:'none',  txt:'没有神经网络结构，本质是矩阵分解。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：加权最小二乘目标，直接在共现次数上拟合。'},
      {n:5, tag:'minor', txt:'用 AdaGrad 做优化，训练很快。'},
      {n:6, tag:'minor', txt:'词类比、相似度任务。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:32, title:'ELMo', en:'Deep contextualized word representations', year:2018, from:'AI2 / UW',
    claim:'同一个词在不同句子里终于有不同的向量了。',
    stages:[
      {n:1, tag:'minor', txt:'大规模无标注语料，自监督预训练。'},
      {n:2, tag:'core',  txt:'<b>核心创新</b>：把双向 LSTM 每一层的输出加权组合成词向量，第一次让“上下文相关的表示”普及开。'},
      {n:3, tag:'minor', txt:'双向 LSTM 主干，结构不算新。'},
      {n:4, tag:'none',  txt:'语言模型目标（预测下一个词 / 上一个词）。'},
      {n:5, tag:'minor', txt:'预训练好的表示冻结后接下游任务，权重可学习。'},
      {n:6, tag:'minor', txt:'在六个 NLP 任务上都有提升，验证了“预训练表示”的价值。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:33, title:'GPT-2', en:'Language Models are Unsupervised Multitask Learners', year:2019, from:'OpenAI',
    claim:'不做任何微调，只靠“预测下一个词”就能干不少任务。',
    stages:[
      {n:1, tag:'core',  txt:'<b>核心创新</b>：WebText——按 Reddit 高赞外链筛出来的 40GB 网页文本，用“人觉得有价值”当质量信号。'},
      {n:2, tag:'none',  txt:'BPE，沿用。'},
      {n:3, tag:'minor', txt:'结构同 GPT-1，只是放大了 10 倍（15 亿参数）。'},
      {n:4, tag:'none',  txt:'下一词预测。'},
      {n:5, tag:'minor', txt:'常规大规模训练。'},
      {n:6, tag:'core',  txt:'<b>核心创新</b>：zero-shot 评估——不微调，直接给提示让它完成任务。这套评估范式后来成了标配。'},
      {n:7, tag:'minor', txt:'因为担心滥用而分阶段发布，引发了模型开源与安全的第一轮大讨论。'}
    ]
  },
  {
    id:34, title:'T5', en:'Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer', year:2019, from:'Google',
    claim:'把所有 NLP 任务都写成“文本进、文本出”，然后系统地比一遍。',
    stages:[
      {n:1, tag:'core',  txt:'<b>核心创新</b>：C4 语料——把 Common Crawl 用一套清洗规则筛成干净文本，而且把清洗流程完整公开了。'},
      {n:2, tag:'none',  txt:'SentencePiece 分词，沿用。'},
      {n:3, tag:'none',  txt:'结构就是标准 Transformer，没改。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：统一格式——分类、翻译、摘要全变成“输入一段文本，输出一段文本”，任务差异靠前缀区分。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：一场大规摸消融实验，把架构、目标、数据、规模逐项比了一遍，给出可复现的配方。'},
      {n:6, tag:'minor', txt:'在多个基准上统一评估。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:35, title:'RoBERTa', en:'A Robustly Optimized BERT Pretraining Approach', year:2019, from:'Facebook AI',
    claim:'什么都没改，只是把 BERT 训得更充分，效果就上去了。',
    stages:[
      {n:1, tag:'core',  txt:'<b>核心创新</b>：更大更多样的语料 + 动态掩码（每次看到的遮词位置都不同）。'},
      {n:2, tag:'none',  txt:'沿用 BPE。'},
      {n:3, tag:'none',  txt:'结构和 BERT 完全一样。'},
      {n:4, tag:'minor', txt:'去掉 NSP，只保留 MLM——证明了 NSP 其实没用。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：系统性调超参（更大 batch、更长训练、更多数据），结论是“BERT 当时被严重欠训练”。'},
      {n:6, tag:'minor', txt:'在 GLUE 等基准上超过 BERT。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:36, title:'AdaBoost', en:'A Decision-Theoretic Generalization of On-Line Learning', year:1995, from:'AT&amp;T Bell Labs',
    claim:'把一堆“比瞎猜强一点”的弱分类器加权组合成强分类器。',
    stages:[
      {n:1, tag:'minor', txt:'每一轮根据错误率给样本重新加权——数据侧在动态变化。'},
      {n:2, tag:'none',  txt:'不改变特征。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：串行训练一串弱分类器，每个按错误率分配话语权。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：本质上在优化指数损失函数，推导得很漂亮。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：重加权 → 训练 → 再重加权，这套序列化流程是集成学习的起点。'},
      {n:6, tag:'minor', txt:'给出了泛化误差上界，理论上有保证。'},
      {n:7, tag:'minor', txt:'人脸检测里的 Viola-Jones 就是它的著名落地。'}
    ]
  },
  {
    id:37, title:'XGBoost', en:'A Scalable Tree Boosting System', year:2016, from:'University of Washington',
    claim:'把 GBDT 做成工业级工具，表格数据从此有了默认答案。',
    stages:[
      {n:1, tag:'none',  txt:'不涉及。'},
      {n:2, tag:'core',  txt:'<b>核心创新</b>：稀疏感知的分裂查找，缺失值不用填充，算法自动学它该往哪边走。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：对损失做二阶泰勒展开，把“加一棵什么样的树”变成一个可解析求解的问题。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：目标函数里显式加了树的复杂度正则（叶子数与叶子权重）。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：工程优化——列采样、预排序缓存、并行分裂查找。'},
      {n:6, tag:'none',  txt:'常规指标。'},
      {n:7, tag:'core',  txt:'<b>真正的胜负手在这一环</b>：一个能直接上生产的库，让 GBDT 从论文走向了工业。'}
    ]
  },
  {
    id:38, title:'LightGBM', en:'A Highly Efficient Gradient Boosting Decision Tree', year:2017, from:'Microsoft',
    claim:'同样的树，换一种长法和采样法，速度快了一个数量级。',
    stages:[
      {n:1, tag:'none',  txt:'不涉及。'},
      {n:2, tag:'core',  txt:'<b>核心创新</b>：直方图分桶——把连续特征离散成几百个桶，分裂查找从“扫所有值”变成“扫所有桶”。'},
      {n:3, tag:'minor', txt:'leaf-wise 生长策略，每次挑增益最大的叶子分裂，同样叶子数下更准。'},
      {n:4, tag:'none',  txt:'沿用 GBDT 的目标。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：GOSS（按梯度大小采样）+ EFB（把互斥的稀疏特征捆在一起），训练速度大幅提升。'},
      {n:6, tag:'none',  txt:'常规指标。'},
      {n:7, tag:'core',  txt:'<b>这一环是它的主场</b>：训练快、内存省，成了业界处理大表格数据的首选。'}
    ]
  },
  {
    id:39, title:'EM 算法', en:'Maximum Likelihood from Incomplete Data via the EM Algorithm', year:1977, from:'Harvard / MIT',
    claim:'有隐变量算不出来？那就“先猜、再修正”，反复迭代。',
    stages:[
      {n:1, tag:'minor', txt:'处理的是“缺失数据 / 隐变量”这类不完整数据。'},
      {n:2, tag:'none',  txt:'不涉及。'},
      {n:3, tag:'none',  txt:'不涉及具体模型，是一套通用框架。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：把难解的对数似然拆成“E 步求期望 + M 步最大化”两部分。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：交替迭代，并且能证明每一步似然都单调不减——这是它能用的根本保证。'},
      {n:6, tag:'none',  txt:'收敛性分析。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:40, title:'HMM', en:'A Tutorial on Hidden Markov Models', year:1989, from:'IEEE',
    claim:'看不见状态，只看得见观测，用概率把两者连起来。',
    stages:[
      {n:1, tag:'none',  txt:'语音、序列标注等时序数据。'},
      {n:2, tag:'core',  txt:'<b>核心创新</b>：用“隐状态序列”解释观测序列，中间那层状态就是它的表示。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：马尔可夫链 + 观测模型，结构简单但表达力够用。'},
      {n:4, tag:'minor', txt:'最大似然。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：Baum-Welch 算法——EM 的一个特例，用观测数据估参数。'},
      {n:6, tag:'core',  txt:'<b>核心创新</b>：Viterbi 算法，用动态规划一次求出最可能的状态序列。'},
      {n:7, tag:'core',  txt:'语音识别和中文分词的经典方案，服役了很多年。'}
    ]
  },
  {
    id:41, title:'k-means', en:'Some Methods for Classification and Analysis of Multivariate Observations', year:1967, from:'UC Berkeley',
    claim:'谁离谁近就归一堆，来回挪质心直到不再动。',
    stages:[
      {n:1, tag:'none',  txt:'无标签数据。'},
      {n:2, tag:'core',  txt:'<b>核心创新</b>：用“簇中心”当每个簇的表示，一个簇就被压缩成一个点。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：无监督聚类本身，不需要任何标签。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：最小化簇内平方误差——目标极其简单，可直接求闭式解。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：Lloyd 迭代——分配样本、更新质心、反复，保证目标单调下降。'},
      {n:6, tag:'minor', txt:'肘部法、轮廓系数，用来选 k。'},
      {n:7, tag:'minor', txt:'简单快速，至今仍是最常用的聚类基线。'}
    ]
  },
  {
    id:42, title:'Dropout', en:'Dropout: A Simple Way to Prevent Neural Networks from Overfitting', year:2014, from:'University of Toronto',
    claim:'训练时随机“关掉”一部分神经元，逼网络别互相依赖。',
    stages:[
      {n:1, tag:'none',  txt:'不涉及。'},
      {n:2, tag:'none',  txt:'不涉及。'},
      {n:3, tag:'none',  txt:'不改结构，是插在训练过程里的操作。'},
      {n:4, tag:'none',  txt:'损失不变。'},
      {n:5, tag:'core',  txt:'<b>整篇就在这一环</b>：训练时以概率 p 随机丢弃神经元，推理时用全部并按比例缩放，等价于对指数多个子网络做平均。'},
      {n:6, tag:'minor', txt:'在多个数据集上证明泛化提升。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:43, title:'Layer Normalization', en:'Layer Normalization', year:2016, from:'University of Toronto',
    claim:'归一化不再依赖 batch，一个样本内部就能算。',
    stages:[
      {n:1, tag:'none',  txt:'不涉及。'},
      {n:2, tag:'none',  txt:'不涉及。'},
      {n:3, tag:'minor', txt:'作为一个层插进网络。'},
      {n:4, tag:'none',  txt:'损失不变。'},
      {n:5, tag:'core',  txt:'<b>整篇在这一环</b>：在一个样本的所有特征上做归一化，和 batch 大小无关——这正是 RNN 和 Transformer 需要的形式。'},
      {n:6, tag:'minor', txt:'在 RNN 和多个任务上验证收敛更快。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:44, title:'知识蒸馏', en:'Distilling the Knowledge in a Neural Network', year:2015, from:'Google',
    claim:'让小模型去学大模型的“软输出”，比直接学标准答案更有效。',
    stages:[
      {n:1, tag:'minor', txt:'需要大量数据让教师模型打分——数据被“加工”成了软标签。'},
      {n:2, tag:'none',  txt:'不涉及。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：教师-学生两套网络，学生结构更小但保留能力。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：用教师的输出分布（软标签）当监督，里面带着类间相似性这种“暗知识”。'},
      {n:5, tag:'core',  txt:'温度系数把分布“软化”，让软标签的信息量更充分地传给学生。'},
      {n:6, tag:'minor', txt:'学生模型逼近教师的精度。'},
      {n:7, tag:'core',  txt:'<b>这才是它的价值所在</b>：把大模型压成能上线的模型，至今仍是模型压缩的主流手段之一。'}
    ]
  },
  {
    id:45, title:'LoRA', en:'Low-Rank Adaptation of Large Language Models', year:2021, from:'Microsoft',
    claim:'冻结原权重，只在旁边挂两个小矩阵，微调成本降到千分之一。',
    stages:[
      {n:1, tag:'none',  txt:'不涉及。'},
      {n:2, tag:'none',  txt:'不涉及。'},
      {n:3, tag:'minor', txt:'不改主干，只加低秩旁路。'},
      {n:4, tag:'none',  txt:'仍是最小化原来的任务损失。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：把权重更新分解成 A×B 两个低秩矩阵，只训练它们——可训练参数降到千分之一。'},
      {n:6, tag:'minor', txt:'在多个任务上追平全参微调。'},
      {n:7, tag:'core',  txt:'<b>核心创新</b>：一个底座可以挂多个适配器，按需切换，让“一个模型服务多个任务”变得便宜。'}
    ]
  },
  {
    id:46, title:'SimCLR', en:'A Simple Framework for Contrastive Learning of Visual Representations', year:2020, from:'Google',
    claim:'不造负样本，只靠“同一张图的两个变换”，对比学习就够强了。',
    stages:[
      {n:1, tag:'core',  txt:'<b>核心创新</b>：正样本靠数据增强造出来——同一张图的两种随机变换就是一对。'},
      {n:2, tag:'core',  txt:'<b>核心创新</b>：目标是学到一个“变换不变”的表示，语义信息被压进向量里。'},
      {n:3, tag:'minor', txt:'ResNet 主干，加一个投影头，结构不新。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：NT-Xent 对比损失，一个 batch 内互为负样本。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：证明了大 batch（几千）和强增强是成功的关键，比什么结构都重要。'},
      {n:6, tag:'minor', txt:'线性探测——冻结表示只训一个线性分类器来评估质量。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:47, title:'MoCo', en:'Momentum Contrast for Unsupervised Visual Representation Learning', year:2019, from:'Facebook AI',
    claim:'用一个队列存负样本，把对比学习从“必须超大批量”里解放出来。',
    stages:[
      {n:1, tag:'none',  txt:'ImageNet 等。'},
      {n:2, tag:'core',  txt:'<b>核心创新</b>：用队列维护大量负样本，不依赖 batch 大小。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：动量编码器——用缓慢更新的副本给队列里的样本编码，保证特征一致。'},
      {n:4, tag:'none',  txt:'InfoNCE，沿用。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：动量更新（而非梯度更新）稳住负样本的特征空间。'},
      {n:6, tag:'minor', txt:'线性探测 + 迁移到检测分割，都超越同期自监督方法。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:48, title:'PPO', en:'Proximal Policy Optimization Algorithms', year:2017, from:'OpenAI',
    claim:'把策略更新限制在一个小区间里，RL 终于能稳定地大规模训练。',
    stages:[
      {n:1, tag:'none',  txt:'不涉及。'},
      {n:2, tag:'none',  txt:'不涉及。'},
      {n:3, tag:'none',  txt:'不涉及。'},
      {n:4, tag:'minor', txt:'目标仍是最大化期望回报，但改写成了带裁剪的替代目标。'},
      {n:5, tag:'core',  txt:'<b>整篇在这一环</b>：把新旧策略的概率比裁剪到 [1-ε, 1+ε]，一次更新不会把策略带太远，既稳定又能反复用同一批数据。'},
      {n:6, tag:'minor', txt:'在连续控制、Atari 上对比了稳定性和样本效率。'},
      {n:7, tag:'core',  txt:'<b>后来的主战场</b>：ChatGPT 的 RLHF 用的就是 PPO，从“RL 算法”变成了大模型对齐的基础设施。'}
    ]
  },
  {
    id:49, title:'AlphaZero', en:'Mastering Chess and Shogi by Self-Play with a General RL Algorithm', year:2017, from:'DeepMind',
    claim:'不用任何人类棋谱，只靠自我对弈，三天超越所有已知程序。',
    stages:[
      {n:1, tag:'core',  txt:'<b>核心创新</b>：完全丢弃人类棋谱——数据全部来自自我对弈，这是最颠覆的一点。'},
      {n:2, tag:'none',  txt:'棋盘状态直接输入，不做手工特征。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：一个网络同时输出策略（往哪走）和价值（现在赢面多大），两件事共享表示。'},
      {n:4, tag:'core',  txt:'<b>核心创新</b>：策略用 MCTS 的搜索分布当标签，价值用对局结果当标签。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：MCTS + 自我对弈的循环——搜索让网络变强，网络的评估又让搜索更准。'},
      {n:6, tag:'core',  txt:'<b>核心创新</b>：同一套算法不加任何领域知识，横扫国际象棋、将棋、围棋三类规则。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  },
  {
    id:50, title:'Scaling Laws', en:'Scaling Laws for Neural Language Models', year:2020, from:'OpenAI',
    claim:'模型变大、数据变多，损失就按幂律稳稳下降——这让“堆算力”第一次有了理论依据。',
    stages:[
      {n:1, tag:'core',  txt:'<b>核心创新</b>：把数据量作为独立维度研究，指出“数据不够时，模型再大也白搭”。'},
      {n:2, tag:'none',  txt:'不涉及。'},
      {n:3, tag:'core',  txt:'<b>核心创新</b>：证明了结构细节的影响远小于规模——这直接改变了整个行业的设计思路。'},
      {n:4, tag:'none',  txt:'不涉及。'},
      {n:5, tag:'core',  txt:'<b>核心创新</b>：给出参数量、数据量、算力与损失的幂律关系，用来指导“预算该怎么分配”。'},
      {n:6, tag:'core',  txt:'<b>核心创新</b>：用损失曲线的预测代替逐任务评估——在小模型上就能预判大模型的表现。'},
      {n:7, tag:'none',  txt:'论文不涉及。'}
    ]
  }
);
