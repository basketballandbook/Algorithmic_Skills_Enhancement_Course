/* 第 25 课 · 训练曲线慢镜头：损失、准确率、过拟合 — 功能主线版 */
(function () {
  window.LESSON_25 = {
  "id": "L25",
  "no": "第 25 课",
  "title": "训练曲线慢镜头：损失、准确率、过拟合",
  "desc": "扣分 / 训练准确率 / 测试准确率",
  "animal": "cow",
  "teach": {
    "pages": [
      {
        "t": "两本账：练习册和考卷",
        "p": [
          "扣分看错得多离谱，准确率看答对几成。",
          "练习时主要看扣分来改错；验收看考卷。",
          "像平时作业和期末成绩两本账。"
        ],
        "note": "扣分管怎么改，准确率管考得怎样。",
        "tip": "两本账要一起看。"
      },
      {
        "t": "扣分往下掉",
        "p": [
          "第1轮约0.6494，第10轮约0.3442，第80轮约0.2794。",
          "练习册上越来越会模仿老师。",
          "但练习册分数不等于期末。"
        ],
        "note": "扣分在下降，说明在学。",
        "tip": "练习册上会做，不代表新题也会。"
      },
      {
        "t": "准确率会上下跳",
        "p": [
          "第10轮83.95%，第60轮83.87%，第80轮85.48%。",
          "考卷只有1240张，几张卡一变，百分比就跳。",
          "看趋势，不要只挑最高一次。"
        ],
        "note": "测试准确率会波动，不是一路直线上升。",
        "tip": "小考卷，成绩容易抖。"
      },
      {
        "t": "练习好、考试差：背答案",
        "p": [
          "第80轮：训练集约88.44%，测试集约85.48%。",
          "训练集高，说明有点背题。",
          "差距不算特别大，但不能保证新题。"
        ],
        "note": "训练88.44% / 测试85.48%，训练集略高。",
        "tip": "练习册考得好，不代表期末也会做。"
      },
      {
        "t": "为什么还是赢不了老师",
        "p": [
          "学生只看一张16格照片，不知道整盘棋。",
          "不会想对手怎么应，也不会搜索。",
          "老师是出题的，学生只是模仿。"
        ],
        "note": "一步棋感 ≠ 整盘棋力。",
        "tip": "会打分不等于会下整盘棋。",
        "board": "main"
      },
      {
        "t": "补充：过拟合、欠拟合和泛化差距",
        "p": [
          "过拟合：训练集表现很好，测试集明显差；模型把训练数据里的偶然细节也背下来了。",
          "欠拟合：训练集都学不好，测试集也差；模型太简单、训练不足或特征不够。",
          "泛化：对没见过的题也能做对的能力。泛化差距=训练表现-测试表现。",
          "本课程训练准确率约88.44%，测试准确率约85.48%，差约3个百分点，说明有一点泛化差距；测试集只有1240条，分数也会波动。",
          "缓解：增加数据、改进特征、选合适大小的网络、归一化、早停（验证集不再变好就停）等。本课输给规则老师的主要原因是只看局部、不搜索，不是过拟合。"
        ],
        "note": "训练好但没见过的新题差=过拟合；两头都不好=欠拟合。",
        "tip": "训练准确率和测试准确率要一起看，不要只盯一个。"
      },
      {
        "t": "想变强",
        "p": [
          "多造题、做更细的照片、加大小组、自己下棋、向前搜索。",
          "像想考更好的学校：题海、教材、老师、练习方式都得升级。",
          "从“模仿一步”到“真的会下棋”，还有很长的路。"
        ],
        "tip": "每一步升级，都要重新考试验收。",
        "note": "数据、照片、小组、训练方式，都可以升级。"
      }
    ]
  },
  "walk": {
    "lead": "这段程序读入数据、切分、训练 80 轮，每 10 轮打印一次训练准确率和测试准确率。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <fstream>                  // 使用 ifstream，需要这个头文件\n#include <iomanip>                  // 使用 setw、fixed、setprecision\n#include <cstdlib>                  // 使用 rand、srand，需要这个头文件\n#include \"nn.h\"                     // 使用 Net 和训练函数\n\nusing namespace std;                // 直接写 cout、ifstream、setprecision\n\n#define MAX_ROWS 8000               // 最多读入 3000 条数据\n#define EPOCHS 80                   // 训练 80 轮\n#define LR 0.3                      // 学习率 0.3\n\nstruct Sample {                    // 一条训练样本\n    double x[16];                   // 16 个特征\n    int label;                      // 标签 0 或 1\n};\n\nstatic Sample all[MAX_ROWS];        // 所有样本\nstatic Sample train_set[MAX_ROWS];  // 训练集\nstatic Sample test_set[MAX_ROWS];   // 测试集\n\nstatic double accuracy(Net *net, Sample set[], int n) // 在 set 上算准确率\n{\n    int i, ok = 0;                  // ok 是猜对的条数\n    double hidden[NN_HID];          // 存隐藏输出\n    for (i = 0; i < n; i++) {       // 遍历每一条样本\n        double out = net_forward(net, set[i].x, hidden); // 前向计算，得到输出\n        if ((out >= 0.5 ? 1 : 0) == set[i].label) ok++; // 猜对了就加 1\n    }\n    return (double)ok / n;          // 返回猜对的比例\n}\n\nint main(void)                      // 主函数：训练并打印训练集/测试集准确率\n{\n    ifstream in(\"data/gomoku_data.txt\"); // 打开数据文件，准备读取\n    int n, n_train, n_test, i, e;   // 数据数量、训练/测试数量、循环变量\n    Net net;                        // 网络对象\n    double hidden[NN_HID], loss;    // 隐藏输出、这一轮的总损失\n\n    if (!in) { cout << \"file error\" << endl; return 1; } // 文件打不开就退出\n    in >> n;                        // 第一行是样本总数\n    for (i = 0; i < n; i++) {       // 读入每一条样本\n        int j;                      // 特征下标\n        for (j = 0; j < 16; j++)    // 读 16 个特征\n            in >> all[i].x[j];      // 读一个特征\n        in >> all[i].label;         // 读标签\n    }\n    in.close();                     // 关闭文件\n\n    srand(777);                     // 固定洗牌种子\n    for (i = n - 1; i > 0; i--) {   // 打乱全部样本\n        int j = rand() % (i + 1);   // 随机位置\n        Sample t = all[i]; all[i] = all[j]; all[j] = t; // 交换整条样本\n    }\n    n_train = n * 8 / 10;           // 80% 训练集\n    n_test = n - n_train;           // 20% 测试集\n    for (i = 0; i < n_train; i++) train_set[i] = all[i]; // 复制训练集\n    for (i = 0; i < n_test; i++) test_set[i] = all[n_train + i]; // 复制测试集\n\n    net_init(&net, 12345);          // 随机初始化网络\n    for (e = 1; e <= EPOCHS; e++) { // 训练 80 轮\n        loss = 0.0;                 // 这一轮总损失清零\n        for (i = n_train - 1; i > 0; i--) { // 每轮重新打乱训练集\n            int j = rand() % (i + 1);\n            Sample t = train_set[i]; train_set[i] = train_set[j]; train_set[j] = t;\n        }\n        for (i = 0; i < n_train; i++) // 逐条训练\n            loss += net_train_one(&net, train_set[i].x, train_set[i].label, LR, hidden);\n        if (e % 10 == 0) {          // 每 10 轮打印一次\n            cout << \"epoch \" << setw(2) << e // 打印轮数\n                 << \"  loss \" << fixed << setprecision(4) << loss / n_train // 打印损失\n                 << \"  train \" << setprecision(2) // 切换成 2 位小数\n                 << accuracy(&net, train_set, n_train) * 100.0 << \"%\" // 训练准确率\n                 << \"  test \" << accuracy(&net, test_set, n_test) * 100.0 << \"%\" // 测试准确率\n                 << endl;\n        }\n    }\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序同时打印训练和测试准确率。"
      },
      {
        "t": "准确率函数",
        "code": "static double accuracy(Net *net, Sample set[], int n) // 在 set 上算准确率\n{\n    int i, ok = 0;                  // ok 是猜对的条数\n    double hidden[NN_HID];          // 存隐藏输出\n    for (i = 0; i < n; i++) {       // 遍历每一条样本\n        double out = net_forward(net, set[i].x, hidden); // 前向计算，得到输出\n        if ((out >= 0.5 ? 1 : 0) == set[i].label) ok++; // 猜对了就加 1\n    }\n    return (double)ok / n;          // 返回猜对的比例\n}",
        "note": "准确率函数：输出大于等于 0.5 就猜 1，否则猜 0。"
      },
      {
        "t": "每 10 轮打印一次",
        "code": "        if (e % 10 == 0) {          // 每 10 轮打印一次\n            cout << \"epoch \" << setw(2) << e // 打印轮数\n                 << \"  loss \" << fixed << setprecision(4) << loss / n_train // 打印损失\n                 << \"  train \" << setprecision(2) // 切换成 2 位小数\n                 << accuracy(&net, train_set, n_train) * 100.0 << \"%\" // 训练准确率\n                 << \"  test \" << accuracy(&net, test_set, n_test) * 100.0 << \"%\" // 测试准确率\n                 << endl;\n        }",
        "note": "每 10 轮打印两个准确率。"
      },
      {
        "t": "训练和测试要分开看",
        "code": "        loss += net_train_one(&net, train_set[i].x, train_set[i].label, LR, hidden);",
        "note": "只有训练集参与改权重，测试集只用来检查。",
        "tip": "测试集一旦参与训练，就不再是“没见过的新题”。"
      }
    ]
  },
  "tf": [
    {
      "q": "损失下降，说明网络在训练集上越来越会模仿标签。",
      "a": true,
      "why": "损失是训练集上的惩罚，下降表示拟合变好。"
    },
    {
      "q": "测试准确率应该每一轮都严格上升。",
      "a": false,
      "why": "权重在变、测试集小，准确率会上下波动。"
    },
    {
      "q": "训练准确率 88.44%，测试 85.48%，说明存在一点过拟合。",
      "a": true,
      "why": "训练集明显高于测试集，是泛化差距。"
    },
    {
      "q": "测试集也可以放进训练循环里改权重，只要最后再算一次准确率。",
      "a": false,
      "why": "测试集一旦参与训练，测试成绩就失真了。"
    },
    {
      "q": "网络赢不了规则算法，一个原因是它只对单个候选点打分，不做搜索。",
      "a": true,
      "why": "它只有局部特征，没有向前看多步。"
    },
    {
      "q": "增加数据、改进特征，可能让网络变强。",
      "a": true,
      "why": "数据量和特征质量都会影响泛化。"
    }
  ],
  "mc": [
    {
      "q": "第 1 轮损失约 0.649，第 80 轮约 0.279，说明什么？",
      "opts": [
        "训练集拟合变好了",
        "测试集一定百分百",
        "棋盘变大了"
      ],
      "a": 0,
      "why": "损失下降表示训练集拟合变好。"
    },
    {
      "q": "测试准确率会上下跳，最可能的原因是？",
      "opts": [
        "网络坏了",
        "权重在变、测试集只有 1240 条",
        "学习率是 0"
      ],
      "a": 1,
      "why": "每条样本的预测都可能变，1240 条样本的波动会显出来。"
    },
    {
      "q": "训练准确率 88.4%、测试 85.5%，这个现象叫什么？",
      "opts": [
        "欠拟合",
        "平局",
        "过拟合 / 泛化差距"
      ],
      "a": 2,
      "why": "训练集比测试集略高，说明有一点点泛化差距。"
    },
    {
      "q": "为什么测试集不能拿来改权重？",
      "opts": [
        "因为它要模拟“没见过的新题”",
        "因为测试集太小",
        "因为 C/C++ 不能读测试集"
      ],
      "a": 0,
      "why": "测试集参与训练就失去验收意义。"
    },
    {
      "q": "网络输给规则算法，下面哪条不是原因？",
      "opts": [
        "只看局部 16 个特征",
        "版本号太低",
        "没有向前搜索"
      ],
      "a": 1,
      "why": "版本号和棋力无关。"
    },
    {
      "q": "想让网络更强，比较合理的做法是？",
      "opts": [
        "把测试集删掉",
        "把标签全部改成 1",
        "增加数据、改进特征、试试更深的网络"
      ],
      "a": 2,
      "why": "数据、特征、结构、训练方式都可以改。"
    }
  ],
  "fill": [
    {
      "ask": "训练总轮数",
      "code": "#define EPOCHS ____",
      "answers": [
        "80"
      ],
      "hint": "训练 80 轮"
    },
    {
      "ask": "学习率",
      "code": "#define LR ____",
      "answers": [
        "0.3"
      ],
      "hint": "本课学习率 0.3"
    },
    {
      "ask": "训练集比例",
      "code": "n_train = n * 8 / ____;",
      "answers": [
        "10"
      ],
      "hint": "80% = 8/10"
    },
    {
      "ask": "判断预测和正确答案是否一致",
      "code": "if ((out >= 0.5 ? 1 : 0) == set[i].____) ok++;",
      "answers": [
        "label"
      ],
      "hint": "正确答案叫 label"
    },
    {
      "ask": "训练集准确率",
      "code": "accuracy(&net, train_set, ____) * 100.0",
      "answers": [
        "n_train"
      ],
      "hint": "训练集数量"
    },
    {
      "ask": "测试集准确率",
      "code": "accuracy(&net, test_set, ____) * 100.0",
      "answers": [
        "n_test"
      ],
      "hint": "测试集数量"
    }
  ],
  "program": {
    "title": "80 轮训练：损失往下掉，训练/测试准确率一起看",
    "note": "右侧看 4957 个训练候选点和 1240 个测试候选点，同时显示损失和两个准确率。",
    "scene": "train",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <fstream>                  // 使用 ifstream，需要这个头文件\n#include <iomanip>                  // 使用 setw、fixed、setprecision\n#include <cstdlib>                  // 使用 rand、srand，需要这个头文件\n#include \"nn.h\"                     // 使用 Net 和训练函数\n\nusing namespace std;                // 直接写 cout、ifstream、setprecision\n\n#define MAX_ROWS 8000               // 最多读入 3000 条数据\n#define EPOCHS 80                   // 训练 80 轮\n#define LR 0.3                      // 学习率 0.3\n\nstruct Sample {                    // 一条训练样本\n    double x[16];                   // 16 个特征\n    int label;                      // 标签 0 或 1\n};\n\nstatic Sample all[MAX_ROWS];        // 所有样本\nstatic Sample train_set[MAX_ROWS];  // 训练集\nstatic Sample test_set[MAX_ROWS];   // 测试集\n\nstatic double accuracy(Net *net, Sample set[], int n) // 在 set 上算准确率\n{\n    int i, ok = 0;                  // ok 是猜对的条数\n    double hidden[NN_HID];          // 存隐藏输出\n    for (i = 0; i < n; i++) {       // 遍历每一条样本\n        double out = net_forward(net, set[i].x, hidden); // 前向计算，得到输出\n        if ((out >= 0.5 ? 1 : 0) == set[i].label) ok++; // 猜对了就加 1\n    }\n    return (double)ok / n;          // 返回猜对的比例\n}\n\nint main(void)                      // 主函数：训练并打印训练集/测试集准确率\n{\n    ifstream in(\"data/gomoku_data.txt\"); // 打开数据文件，准备读取\n    int n, n_train, n_test, i, e;   // 数据数量、训练/测试数量、循环变量\n    Net net;                        // 网络对象\n    double hidden[NN_HID], loss;    // 隐藏输出、这一轮的总损失\n\n    if (!in) { cout << \"file error\" << endl; return 1; } // 文件打不开就退出\n    in >> n;                        // 第一行是样本总数\n    for (i = 0; i < n; i++) {       // 读入每一条样本\n        int j;                      // 特征下标\n        for (j = 0; j < 16; j++)    // 读 16 个特征\n            in >> all[i].x[j];      // 读一个特征\n        in >> all[i].label;         // 读标签\n    }\n    in.close();                     // 关闭文件\n\n    srand(777);                     // 固定洗牌种子\n    for (i = n - 1; i > 0; i--) {   // 打乱全部样本\n        int j = rand() % (i + 1);   // 随机位置\n        Sample t = all[i]; all[i] = all[j]; all[j] = t; // 交换整条样本\n    }\n    n_train = n * 8 / 10;           // 80% 训练集\n    n_test = n - n_train;           // 20% 测试集\n    for (i = 0; i < n_train; i++) train_set[i] = all[i]; // 复制训练集\n    for (i = 0; i < n_test; i++) test_set[i] = all[n_train + i]; // 复制测试集\n\n    net_init(&net, 12345);          // 随机初始化网络\n    for (e = 1; e <= EPOCHS; e++) { // 训练 80 轮\n        loss = 0.0;                 // 这一轮总损失清零\n        for (i = n_train - 1; i > 0; i--) { // 每轮重新打乱训练集\n            int j = rand() % (i + 1);\n            Sample t = train_set[i]; train_set[i] = train_set[j]; train_set[j] = t;\n        }\n        for (i = 0; i < n_train; i++) // 逐条训练\n            loss += net_train_one(&net, train_set[i].x, train_set[i].label, LR, hidden);\n        if (e % 10 == 0) {          // 每 10 轮打印一次\n            cout << \"epoch \" << setw(2) << e // 打印轮数\n                 << \"  loss \" << fixed << setprecision(4) << loss / n_train // 打印损失\n                 << \"  train \" << setprecision(2) // 切换成 2 位小数\n                 << accuracy(&net, train_set, n_train) * 100.0 << \"%\" // 训练准确率\n                 << \"  test \" << accuracy(&net, test_set, n_test) * 100.0 << \"%\" // 测试准确率\n                 << endl;\n        }\n    }\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
