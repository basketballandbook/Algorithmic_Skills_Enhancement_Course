/* 第 24 课 · 用棋局数据训练网络 — 功能主线版 */
(function () {
  window.LESSON_24 = {
  "id": "L24",
  "no": "第 24 课",
  "title": "用棋局数据训练网络",
  "desc": "epoch / 训练循环 / 损失下降",
  "animal": "koala",
  "teach": {
    "pages": [
      {
        "t": "刷一本练习册",
        "p": [
          "一条样本=一张照片+答案。",
          "前向=做题，扣分=老师批改，反向=错题复盘，更新=改小本本。",
          "把整本练习册刷一遍，叫一个epoch。",
          "前面 22、23 课的小例子为了好算用了 0.5；真正训练这盘棋，学习率用 0.3。"
        ],
        "demo": "<svg viewBox=\"0 0 320 104\">\n            <g font-size=\"11\" font-weight=\"900\" fill=\"#5d7361\">\n              <rect x=\"12\" y=\"18\" width=\"66\" height=\"56\" rx=\"10\" fill=\"#eaf4ff\" stroke=\"#b8d7f5\" stroke-width=\"2\"/><text x=\"45\" y=\"51\" text-anchor=\"middle\">前向</text>\n              <text x=\"85\" y=\"52\" font-size=\"18\" fill=\"#78907c\">→</text>\n              <rect x=\"102\" y=\"18\" width=\"62\" height=\"56\" rx=\"10\" fill=\"#ffedeb\" stroke=\"#f5b3ae\" stroke-width=\"2\"/><text x=\"133\" y=\"51\" text-anchor=\"middle\">损失</text>\n              <text x=\"170\" y=\"52\" font-size=\"18\" fill=\"#78907c\">→</text>\n              <rect x=\"188\" y=\"18\" width=\"54\" height=\"56\" rx=\"10\" fill=\"#fff8dc\" stroke=\"#f0c93c\" stroke-width=\"2\"/><text x=\"215\" y=\"51\" text-anchor=\"middle\">反向</text>\n              <text x=\"248\" y=\"52\" font-size=\"18\" fill=\"#78907c\">→</text>\n              <rect x=\"264\" y=\"18\" width=\"44\" height=\"56\" rx=\"10\" fill=\"#eaf8e3\" stroke=\"#a8d894\" stroke-width=\"2\"/><text x=\"286\" y=\"51\" text-anchor=\"middle\">改</text>\n            </g>\n            <text x=\"160\" y=\"94\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#78907c\">一轮又一轮，直到损失降下来</text>\n          </svg>",
        "note": "前向 → 扣分 → 反向 → 更新。",
        "tip": "每次只拿一张题卡，叫 batch size = 1。"
      },
      {
        "t": "每轮打乱题卡",
        "p": [
          "如果题卡顺序永远一样，学生容易被题序带节奏。",
          "每轮洗牌，顺序不固定。",
          "像每天背单词换个顺序，才不容易只记住位置。"
        ],
        "tip": "洗的是练习册，考卷不用每轮洗。",
        "note": "每轮洗牌，减少顺序偏差。"
      },
      {
        "t": "一轮的平均扣分",
        "p": [
          "每张卡一个扣分，全轮取平均。",
          "从0.649左右降到0.279左右。",
          "像整本练习册的平均分在涨。"
        ],
        "demo": "<svg viewBox=\"0 0 320 104\">\n            <rect x=\"20\" y=\"18\" width=\"280\" height=\"68\" rx=\"12\" fill=\"#f7fbf4\" stroke=\"#cfe3c6\" stroke-width=\"2\"/>\n            <text x=\"42\" y=\"43\" font-size=\"12\" font-weight=\"900\" fill=\"#3f6b4a\">第 1 轮　loss ≈ 0.649</text>\n            <text x=\"42\" y=\"66\" font-size=\"12\" font-weight=\"900\" fill=\"#2f7d1f\">第 80 轮　loss ≈ 0.279</text>\n          </svg>",
        "note": "平均损失 = 这一轮的成绩单。",
        "tip": "看趋势，不要只看某一张。"
      },
      {
        "t": "答对率",
        "p": [
          "输出大于等于0.5就猜1，否则猜0。",
          "和答案比，猜对的比例就是准确率。",
          "测试集上，训练前约57.7%，训练后约85.5%。"
        ],
        "note": "准确率 = 答对的比例。",
        "tip": "考卷上的准确率，要报在没做过的题上。"
      },
      {
        "t": "为什么测试分数会上下跳",
        "p": [
          "每轮小本本都在变，考卷只有1240张。",
          "几张卡对错一变，百分比就跳。",
          "像抽考只抽几道题，成绩会抖。"
        ],
        "tip": "不要只挑最高的一次说“这是它的水平”。",
        "note": "测试分数波动是正常的。"
      },
      {
        "t": "补充：batch、batch size=1和epoch什么关系",
        "p": [
          "训练集有4957条。每次拿一条样本：前向→损失→反向→更新；这叫一次参数更新。",
          "一个epoch = 把整个训练集完整走一遍；80轮就是80个epoch。",
          "batch = 一次更新用几条样本。本课程batch size=1，所以每个epoch会更新4957次；80轮约4957×80=396560次更新。",
          "batch大（比如32）时，会累计32条的梯度再更新一次：梯度更平滑，但更新次数少；batch=1更简单、更新频繁，但噪声大。",
          "本课程为了看清每一次改多少，故意用batch=1；这不是唯一选择。"
        ],
        "note": "本课每次更新1条；一个epoch走完全部4957条。",
        "tip": "batch=1不是“只有一个样本”；它只是每次更新只用一条。"
      },
      {
        "t": "训练完把书包封存",
        "p": [
          "217个权重存进文件。",
          "以后测试、下棋，直接背着这个书包。",
          "不用重新训练。"
        ],
        "note": "权重文件 = 小组的经验。",
        "tip": "训练一次，后面反复用。"
      }
    ]
  },
  "walk": {
    "lead": "这段程序读入 6197 条数据，切出 4957 条训练，训练 80 轮，每 10 轮打印一次平均损失。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <fstream>                  // 使用 ifstream，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include <cstdlib>                  // 使用 rand、srand，需要这个头文件\n#include \"nn.h\"                     // 使用 Net 和网络函数\n\nusing namespace std;                // 直接写 cout、ifstream、setprecision\n\n#define MAX_ROWS 8000               // 最多读入 3000 条数据\n#define EPOCHS 80                   // 训练 80 轮\n#define LR 0.3                      // 学习率 0.3\n\nstruct Sample {                    // 一条训练样本\n    double x[FEATURE_N];            // 16 个特征\n    int label;                      // 标签 0 或 1\n};\n\nstatic Sample all[MAX_ROWS];        // 所有数据\nstatic Sample train_set[MAX_ROWS];  // 训练集\n\nint main(void)                      // 主函数：读数据、切分、训练\n{\n    ifstream in(\"data/gomoku_data.txt\"); // 打开数据文件，准备读取\n    int n, n_train, i, epoch;       // n 是总数，n_train 是训练集数，epoch 是轮数\n    Net net;                        // 网络对象\n    double hidden[NN_HID], loss, avg_loss; // 隐藏输出、总损失、平均损失\n\n    if (!in) { cout << \"file error\" << endl; return 1; } // 文件打不开就退出\n    in >> n;                        // 第一行是样本总数\n    for (i = 0; i < n; i++) {       // 读入每一条样本\n        int j;                      // 特征下标\n        for (j = 0; j < FEATURE_N; j++)     // 读 16 个特征\n            in >> all[i].x[j];      // 存进 all[i].x[j]\n        in >> all[i].label;             // 读这一条的标签\n    }\n    in.close();                     // 读完关闭文件\n\n    srand(777);                     // 固定洗牌种子\n    for (i = n - 1; i > 0; i--) {   // 从后往前打乱\n        int j = rand() % (i + 1);   // 随机找一个位置\n        Sample t = all[i]; all[i] = all[j]; all[j] = t; // 交换整条样本\n    }\n    n_train = n * 8 / 10;           // 前 80% 当训练集\n    for (i = 0; i < n_train; i++) train_set[i] = all[i]; // 复制前 80% 到训练集\n\n    net_init(&net, 12345);          // 随机初始化网络\n    cout << fixed << setprecision(4); // 损失保留 4 位小数\n\n    for (epoch = 1; epoch <= EPOCHS; epoch++) { // 训练 80 轮\n        loss = 0.0;                 // 这一轮的总损失先清零\n        for (i = n_train - 1; i > 0; i--) { // 每轮重新打乱训练集\n            int j = rand() % (i + 1);        // 随机找一个位置\n            Sample t = train_set[i];         // 交换整条样本\n            train_set[i] = train_set[j];\n            train_set[j] = t;\n        }\n        for (i = 0; i < n_train; i++)         // 逐条训练\n            loss += net_train_one(&net, train_set[i].x, // 训练并累加损失\n                                  train_set[i].label, LR, hidden);\n        avg_loss = loss / n_train;  // 这一轮的平均损失\n        if (epoch % 10 == 0)        // 每 10 轮打印一次\n            cout << \"epoch \" << epoch << \"  loss \" << avg_loss << endl; // 打印轮数和损失\n    }\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序读入 6197 条，切成 4957 条训练、1240 条测试，训练 80 轮。"
      },
      {
        "t": "读入数据并打乱",
        "code": "    in >> n;                        // 第一行是样本总数\n    for (i = 0; i < n; i++) {       // 读入每一条样本\n        int j;                      // 特征下标\n        for (j = 0; j < FEATURE_N; j++)     // 读 16 个特征\n            in >> all[i].x[j];      // 存进 all[i].x[j]\n        in >> all[i].label;             // 读这一条的标签\n    }\n    in.close();                     // 读完关闭文件",
        "note": "先读数据、打乱、切分。"
      },
      {
        "t": "每轮重新打乱",
        "code": "        for (i = n_train - 1; i > 0; i--) { // 每轮重新打乱训练集\n            int j = rand() % (i + 1);        // 随机找一个位置\n            Sample t = train_set[i];         // 交换整条样本\n            train_set[i] = train_set[j];\n            train_set[j] = t;\n        }",
        "note": "每一轮重新打乱训练集。"
      },
      {
        "t": "逐条训练，算平均损失",
        "code": "        for (i = 0; i < n_train; i++)         // 逐条训练\n            loss += net_train_one(&net, train_set[i].x, // 训练并累加损失\n                                  train_set[i].label, LR, hidden);\n        avg_loss = loss / n_train;  // 这一轮的平均损失",
        "note": "每条样本都做一次前向、扣分、反向、更新。",
        "tip": "这就是 batch size = 1 的最简单的训练方式。"
      }
    ]
  },
  "tf": [
    {
      "q": "一个 epoch 表示把整个训练集完整走一遍。",
      "a": true,
      "why": "这是 epoch 的定义。"
    },
    {
      "q": "训练时每一轮都重新打乱训练集，有助于防止网络记住顺序。",
      "a": true,
      "why": "顺序打乱减少顺序偏差。"
    },
    {
      "q": "平均损失越低，测试准确率一定越高。",
      "a": false,
      "why": "训练损失和测试准确率不是一一对应，可能过拟合。"
    },
    {
      "q": "本课程训练 80 轮后，测试准确率从 57.74% 提到 85.48%。",
      "a": true,
      "why": "这是本课程 C/C++ 程序的真实结果。"
    },
    {
      "q": "测试准确率每一轮都应该严格上升。",
      "a": false,
      "why": "权重变化和测试集大小会让准确率上下波动。"
    },
    {
      "q": "训练好的网络参数保存在 data/weights.txt 里。",
      "a": true,
      "why": "保存权重后，测试和下棋可以直接读取。"
    }
  ],
  "mc": [
    {
      "q": "训练一条样本时，正确的顺序是？",
      "opts": [
        "算损失 → 更新 → 反向",
        "更新 → 前向 → 损失",
        "前向 → 算损失 → 反向 → 更新"
      ],
      "a": 2,
      "why": "必须先有预测和误差，才能反向更新。"
    },
    {
      "q": "训练 80 轮，每轮 4957 个训练候选点，大约进行了多少次参数更新？",
      "opts": [
        "约 40 万次",
        "80 次",
        "6197 次"
      ],
      "a": 0,
      "why": "4957 × 80 ≈ 396,560 次。"
    },
    {
      "q": "训练损失从 0.649 降到 0.279，说明了什么？",
      "opts": [
        "网络一定能在比赛里赢",
        "网络在训练集上的预测变好了",
        "棋盘变大了"
      ],
      "a": 1,
      "why": "损失下降表示训练集拟合变好。"
    },
    {
      "q": "为什么测试集不需要和训练集一起每轮打乱？",
      "opts": [
        "打乱测试集会变简单",
        "测试集不能打乱",
        "测试集只用来验收，顺序不影响结果"
      ],
      "a": 2,
      "why": "测试时只是逐条预测，顺序不影响准确率。"
    },
    {
      "q": "如果每轮打乱后，特征交换了但标签没交换，会发生什么？",
      "opts": [
        "训练损失可能下降，但学的答案是错的",
        "训练更快",
        "测试准确率 100%"
      ],
      "a": 0,
      "why": "特征和标签错位，网络学到错误映射。"
    },
    {
      "q": "本课程的训练方式，batch size 是多少？",
      "opts": [
        "32",
        "1",
        "4957"
      ],
      "a": 1,
      "why": "每次只拿一条样本训练。"
    }
  ],
  "fill": [
    {
      "ask": "训练总轮数",
      "code": "#define EPOCHS ____",
      "answers": [
        "80"
      ],
      "hint": "本课训练 80 轮"
    },
    {
      "ask": "学习率",
      "code": "#define LR ____",
      "answers": [
        "0.3"
      ],
      "hint": "本课学习率"
    },
    {
      "ask": "读取数据条数",
      "code": "in >> ____;",
      "answers": [
        "n"
      ],
      "hint": "保存条数的变量"
    },
    {
      "ask": "训练集比例",
      "code": "n_train = n * 8 / ____;",
      "answers": [
        "10"
      ],
      "hint": "80% 就是 8/10"
    },
    {
      "ask": "每轮平均损失",
      "code": "avg_loss = loss / ____;",
      "answers": [
        "n_train"
      ],
      "hint": "除以训练样本数"
    },
    {
      "ask": "训练一条样本",
      "code": "loss += net_train_one(&net, train_set[i].x, train_set[i].label, LR, ____);",
      "answers": [
        "hidden"
      ],
      "hint": "隐藏层输出数组"
    }
  ],
  "program": {
    "title": "80 轮训练：损失从 0.65 降到 0.28",
    "note": "右侧用 4957 个训练候选点现场训练；损失下降、测试准确率上升，数字和 C/C++ 程序一致。",
    "scene": "train",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <fstream>                  // 使用 ifstream，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include <cstdlib>                  // 使用 rand、srand，需要这个头文件\n#include \"nn.h\"                     // 使用 Net 和网络函数\n\nusing namespace std;                // 直接写 cout、ifstream、setprecision\n\n#define MAX_ROWS 8000               // 最多读入 3000 条数据\n#define EPOCHS 80                   // 训练 80 轮\n#define LR 0.3                      // 学习率 0.3\n\nstruct Sample {                    // 一条训练样本\n    double x[FEATURE_N];            // 16 个特征\n    int label;                      // 标签 0 或 1\n};\n\nstatic Sample all[MAX_ROWS];        // 所有数据\nstatic Sample train_set[MAX_ROWS];  // 训练集\n\nint main(void)                      // 主函数：读数据、切分、训练\n{\n    ifstream in(\"data/gomoku_data.txt\"); // 打开数据文件，准备读取\n    int n, n_train, i, epoch;       // n 是总数，n_train 是训练集数，epoch 是轮数\n    Net net;                        // 网络对象\n    double hidden[NN_HID], loss, avg_loss; // 隐藏输出、总损失、平均损失\n\n    if (!in) { cout << \"file error\" << endl; return 1; } // 文件打不开就退出\n    in >> n;                        // 第一行是样本总数\n    for (i = 0; i < n; i++) {       // 读入每一条样本\n        int j;                      // 特征下标\n        for (j = 0; j < FEATURE_N; j++)     // 读 16 个特征\n            in >> all[i].x[j];      // 存进 all[i].x[j]\n        in >> all[i].label;             // 读这一条的标签\n    }\n    in.close();                     // 读完关闭文件\n\n    srand(777);                     // 固定洗牌种子\n    for (i = n - 1; i > 0; i--) {   // 从后往前打乱\n        int j = rand() % (i + 1);   // 随机找一个位置\n        Sample t = all[i]; all[i] = all[j]; all[j] = t; // 交换整条样本\n    }\n    n_train = n * 8 / 10;           // 前 80% 当训练集\n    for (i = 0; i < n_train; i++) train_set[i] = all[i]; // 复制前 80% 到训练集\n\n    net_init(&net, 12345);          // 随机初始化网络\n    cout << fixed << setprecision(4); // 损失保留 4 位小数\n\n    for (epoch = 1; epoch <= EPOCHS; epoch++) { // 训练 80 轮\n        loss = 0.0;                 // 这一轮的总损失先清零\n        for (i = n_train - 1; i > 0; i--) { // 每轮重新打乱训练集\n            int j = rand() % (i + 1);        // 随机找一个位置\n            Sample t = train_set[i];         // 交换整条样本\n            train_set[i] = train_set[j];\n            train_set[j] = t;\n        }\n        for (i = 0; i < n_train; i++)         // 逐条训练\n            loss += net_train_one(&net, train_set[i].x, // 训练并累加损失\n                                  train_set[i].label, LR, hidden);\n        avg_loss = loss / n_train;  // 这一轮的平均损失\n        if (epoch % 10 == 0)        // 每 10 轮打印一次\n            cout << \"epoch \" << epoch << \"  loss \" << avg_loss << endl; // 打印轮数和损失\n    }\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
