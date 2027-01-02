/* 第 18 课 · 误差怎样改权重 — 功能主线版 */
(function () {
  window.LESSON_18 = {
  "id": "L18",
  "no": "第 18 课",
  "title": "误差怎样改权重",
  "desc": "改方向 / 学习率 / 一次改一点",
  "animal": "wolf",
  "teach": {
    "pages": [
      {
        "t": "听到扣分，每个小评委改小本本",
        "p": [
          "扣分只告诉错了多少，没告诉每个权重怎么改。",
          "把输出和答案的差，当成“谁该负责”的信号，往回传。",
          "每个权重按自己的责任改一点。"
        ],
        "demo": "<svg viewBox=\"0 0 320 100\">\n            <rect x=\"20\" y=\"18\" width=\"120\" height=\"58\" rx=\"12\" fill=\"#ffedeb\" stroke=\"#f5b3ae\" stroke-width=\"2\"/>\n            <text x=\"80\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#a3332c\">输出 0.2</text>\n            <text x=\"80\" y=\"64\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#a3332c\">答案 1</text>\n            <text x=\"160\" y=\"55\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"900\" fill=\"#b37f00\">→</text>\n            <rect x=\"190\" y=\"18\" width=\"112\" height=\"58\" rx=\"12\" fill=\"#fff8dc\" stroke=\"#f0c93c\" stroke-width=\"2\"/>\n            <text x=\"246\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#8a6a00\">责任 d</text>\n            <text x=\"246\" y=\"64\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#8a6a00\">= 0.2 - 1</text>\n          </svg>",
        "note": "误差往回传，小本本跟着改。",
        "tip": "输出太低，就把支持它的权重往上调。"
      },
      {
        "t": "往扣分变小的方向改",
        "p": [
          "输出太低，就把支持它的权重往上调；输出太高，就往下调。",
          "不是乱改，是顺着错误的反方向调。",
          "像做错题后，把写错的那一步反着改。"
        ],
        "demo": "<svg viewBox=\"0 0 320 104\">\n            <rect x=\"24\" y=\"16\" width=\"272\" height=\"64\" rx=\"12\" fill=\"#f4faf0\" stroke=\"#cfe3c6\" stroke-width=\"2\"/>\n            <text x=\"160\" y=\"45\" text-anchor=\"middle\" font-size=\"15\" font-family=\"Consolas,monospace\" font-weight=\"900\" fill=\"#3f6b4a\">w = w - lr * d * x</text>\n            <text x=\"160\" y=\"67\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#78907c\">学习率 lr：每次迈多大一步</text>\n          </svg>",
        "note": "往让扣分变小的方向改。",
        "tip": "先看错在哪，再反着改。"
      },
      {
        "t": "步子大小：学习率",
        "p": [
          "学习率是每次改多少。",
          "太小，像蜗牛；太大，一步跨过正确答案。",
          "这一课的小例子常用0.5；正式训练脚本用0.3（第24课），步子更小。"
        ],
        "demo": "<svg viewBox=\"0 0 320 108\">\n            <line x1=\"22\" y1=\"94\" x2=\"298\" y2=\"94\" stroke=\"#a9b8a4\" stroke-width=\"1.5\"/>\n            <path d=\"M34 22 C80 26, 110 92, 160 92 C210 92, 240 26, 286 22\" fill=\"none\" stroke=\"#4a9fdf\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n            <circle cx=\"128\" cy=\"70\" r=\"6\" fill=\"#5fb84a\"/><circle cx=\"160\" cy=\"92\" r=\"6\" fill=\"#5fb84a\"/>\n            <text x=\"86\" y=\"104\" font-size=\"10\" font-weight=\"800\" fill=\"#78907c\">小步：慢但在下降</text>\n            <text x=\"196\" y=\"104\" font-size=\"10\" font-weight=\"800\" fill=\"#c03a34\">太大：来回跳</text>\n          </svg>",
        "note": "学习率 = 每次改多少。",
        "tip": "步子太大，容易把正确答案跨过去。"
      },
      {
        "t": "为什么是输出-标签",
        "p": [
          "答案1、输出0.2，差-0.8，说明打低了，权重往上调。",
          "答案0、输出0.9，差+0.9，说明打高了，往下压。",
          "正好相等，差0，不用改。"
        ],
        "note": "差的正负，告诉我们往上还是往下。",
        "tip": "这是“输出开关 + 扣分规则”合起来的简化结果。",
        "board": "main1"
      },
      {
        "t": "小组成员的锅怎么分",
        "p": [
          "组长没有每个小评委的单独答案。",
          "组长把扣分按“谁的话影响大”分回给小评委。",
          "连接越强、开关越灵，责任越大；责任再乘自己的输入，就是该改多少。"
        ],
        "tip": "这就是反向传播的核心意思。",
        "note": "从后往前，把责任一层层分回去。"
      },
      {
        "t": "补充：梯度到底在说什么；为什么是减法",
        "p": [
          "把损失画成一条随权重变化的曲线：曲线在某一点的斜率，就是那个点的梯度（严格说是梯度的分量）。它告诉你“往哪边损失会变大”。",
          "梯度下降朝反方向走：<code>w = w - 学习率 × 梯度</code>。减号是因为梯度指向上坡，我们想下坡。",
          "在“sigmoid+交叉熵”这个组合里，输出层对z的梯度正好是 <code>out - label</code>；所以代码里 <code>d2 = out - label</code>，<code>w2 -= 学习率 × d2 × h</code>。",
          "如果换成平方差，或其他激活函数，梯度公式会变；所以不能把out-label当成万能公式。",
          "梯度大，说明这点对损失影响大，通常改得多；梯度小就改得少；梯度为零就不改。学习率再决定把这个“坡度”走多大一步。",
          "学习率太大时，孩子会一脚跨过最低点：损失来回跳叫“震荡”，越走越远、损失越来越大叫“发散”。"
        ],
        "note": "梯度是上坡方向；更新沿反方向走。",
        "tip": "本课的out-label只属于sigmoid+交叉熵的组合，换损失要重新推导。"
      },
      {
        "t": "一次只改一点，反复改",
        "p": [
          "一次训练只让分数动一点。",
          "做一套题、改一遍、再做、再改，很多轮后才学会。",
          "没有一口吃成胖子。"
        ],
        "note": "训练 = 反复改错，不是一次到位。",
        "tip": "下一课，看12个小评委怎么开会。"
      }
    ]
  },
  "walk": {
    "lead": "这段程序先算一个输出，再按误差改权重，最后再算一次输出。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include <cmath>                    // 使用 exp，需要这个头文件\n\nusing namespace std;                // 直接写 cout、setprecision\n\ndouble sigmoid(double z)            // sigmoid 函数\n{\n    return 1.0 / (1.0 + exp(-z));   // 1 / (1 + e 的 -z 次方)\n}\n\nint main(void)                      // 主函数：训练一次，看输出怎么变\n{\n    double x[4] = {0.8, 1.0, 0.2, 0.5};       // 4 个输入\n    double w[4] = {0.30, -0.20, 0.10, 0.40};  // 4 个权重\n    double b = -0.10, lr = 0.5;               // b 是偏置，lr 是学习率\n    double z = b, out, d;                     // z 是加权和，out 是输出，d 是误差\n    int label = 1, i;                         // 正确答案是 1，i 是循环变量\n\n    for (i = 0; i < 4; i++) z += x[i] * w[i]; // 加权和\n    out = sigmoid(z);                         // 经过 sigmoid 得到输出\n    cout << fixed << setprecision(3); // 后面的小数都保留 3 位\n    cout << \"before: out = \" << out << endl; // 打印改权重之前的输出\n\n    /* 输出层误差：网络输出 - 正确答案 */\n    d = out - label;                          // 误差：输出减答案\n    for (i = 0; i < 4; i++)                   // 对每个权重都更新\n        w[i] -= lr * d * x[i];                // w = w - 学习率 × 误差 × 输入\n    b -= lr * d;                              // 偏置没有输入，直接减 学习率 × 误差\n\n    z = b;                                    // 重新从偏置开始算\n    for (i = 0; i < 4; i++) z += x[i] * w[i]; // 用新权重重算加权和\n    out = sigmoid(z);                         // 用新加权和重算输出\n    cout << \"after : out = \" << out << endl; // 打印改权重之后的输出\n    return 0;                                 // 程序正常结束\n}",
        "note": "这段程序先算一次输出，再按误差改权重，最后再算一次。"
      },
      {
        "t": "先算一次前向",
        "code": "    for (i = 0; i < 4; i++) z += x[i] * w[i]; // 加权和\n    out = sigmoid(z);                         // 经过 sigmoid 得到输出\n    cout << fixed << setprecision(3); // 后面的小数都保留 3 位\n    cout << \"before: out = \" << out << endl; // 打印改权重之前的输出",
        "note": "先知道改之前的输出，方便对比。"
      },
      {
        "t": "算责任并改权重",
        "code": "    d = out - label;                          // 误差：输出减答案\n    for (i = 0; i < 4; i++)                   // 对每个权重都更新\n        w[i] -= lr * d * x[i];                // w = w - 学习率 × 误差 × 输入\n    b -= lr * d;                              // 偏置没有输入，直接减 学习率 × 误差",
        "note": "每个权重按“学习率 × 误差 × 输入”改一点；偏置没有输入，就只乘误差。",
        "tip": "注意是减，不是加。"
      },
      {
        "t": "再算一次，看看变没变好",
        "code": "    z = b;                                    // 重新从偏置开始算\n    for (i = 0; i < 4; i++) z += x[i] * w[i]; // 用新权重重算加权和\n    out = sigmoid(z);                         // 用新加权和重算输出\n    cout << \"after : out = \" << out << endl; // 打印改权重之后的输出",
        "note": "改完再算，标签是 1 时输出应该变大一点。"
      }
    ]
  },
  "tf": [
    {
      "q": "梯度告诉权重该往哪个方向改，才能让损失下降。",
      "a": true,
      "why": "梯度下降就是沿着梯度的反方向走。"
    },
    {
      "q": "学习率越大，训练一定越快越好。",
      "a": false,
      "why": "太大可能震荡或发散。"
    },
    {
      "q": "如果网络输出正好等于标签，误差 d 就是 0，权重不会更新。",
      "a": true,
      "why": "d=0 时，更新量为 0。"
    },
    {
      "q": "权重更新公式里，是加上 <code>lr * d * x</code>。",
      "a": false,
      "why": "是减去，沿着让损失下降的方向走。"
    },
    {
      "q": "隐藏层的权重，可以直接用“输出 - 标签”来更新。",
      "a": false,
      "why": "隐藏层没有直接标签，需要反向传播分责任。"
    },
    {
      "q": "训练一次只能让输出变一点点，所以要重复很多轮。",
      "a": true,
      "why": "一次更新只走一小步。"
    }
  ],
  "mc": [
    {
      "q": "输出是 0.2，标签是 1，d = out - label 等于多少？",
      "opts": [
        "-0.8",
        "0.2",
        "1.2"
      ],
      "a": 0,
      "why": "0.2 - 1 = -0.8。"
    },
    {
      "q": "如果 d = -0.8，<code>w -= lr * d * x</code> 会让权重怎样？",
      "opts": [
        "变小",
        "变大",
        "不变"
      ],
      "a": 1,
      "why": "减去一个负数，等于加上一个正数，权重变大。"
    },
    {
      "q": "学习率设为 100，最可能发生什么？",
      "opts": [
        "训练更稳定",
        "网络变成线性",
        "步子太大，损失震荡或发散"
      ],
      "a": 2,
      "why": "过大的步幅可能越过最低点，越走越偏。"
    },
    {
      "q": "学习率设为 0.000001，最可能发生什么？",
      "opts": [
        "几乎不学习，损失下降很慢",
        "立刻过拟合",
        "输出超过 1"
      ],
      "a": 0,
      "why": "每次改得太少，训练很慢。"
    },
    {
      "q": "偏置 b 的更新公式，为什么是 <code>b -= lr * d</code>，没有乘输入？",
      "opts": [
        "因为偏置不重要",
        "因为偏置相当于乘了一个固定的 1",
        "因为偏置不能训练"
      ],
      "a": 1,
      "why": "偏置可以看作输入恒为 1 的权重。"
    },
    {
      "q": "隐藏层的权重怎么知道该改多少？",
      "opts": [
        "不用改",
        "靠随机猜",
        "靠输出层把责任按权重传回来"
      ],
      "a": 2,
      "why": "这是反向传播的核心思想。"
    }
  ],
  "fill": [
    {
      "ask": "输出层误差",
      "code": "d = out - ____;",
      "answers": [
        "label"
      ],
      "hint": "正确标签"
    },
    {
      "ask": "更新权重",
      "code": "w[i] -= lr * d * ____;",
      "answers": [
        "x[i]"
      ],
      "hint": "乘上对应的输入"
    },
    {
      "ask": "更新偏置",
      "code": "b -= lr * ____;",
      "answers": [
        "d"
      ],
      "hint": "没有输入，只乘误差"
    },
    {
      "ask": "学习率",
      "code": "double b = -0.10, lr = ____;",
      "answers": [
        "0.5"
      ],
      "hint": "本课用的学习率"
    },
    {
      "ask": "再算一次 sigmoid",
      "code": "out = ____(z);",
      "answers": [
        "sigmoid"
      ],
      "hint": "激活函数"
    },
    {
      "ask": "如果输出是 0.9、标签是 1",
      "code": "d = 0.9 - ____;",
      "answers": [
        "1"
      ],
      "hint": "标签是 1"
    }
  ],
  "program": {
    "title": "一次更新：4 输入小例子的输出变高了",
    "note": "左侧是 4 输入小例子，完整网络用 16 个特征；右侧看误差怎样改权重。",
    "scene": "gradient",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include <cmath>                    // 使用 exp，需要这个头文件\n\nusing namespace std;                // 直接写 cout、setprecision\n\ndouble sigmoid(double z)            // sigmoid 函数\n{\n    return 1.0 / (1.0 + exp(-z));   // 1 / (1 + e 的 -z 次方)\n}\n\nint main(void)                      // 主函数：训练一次，看输出怎么变\n{\n    double x[4] = {0.8, 1.0, 0.2, 0.5};       // 4 个输入\n    double w[4] = {0.30, -0.20, 0.10, 0.40};  // 4 个权重\n    double b = -0.10, lr = 0.5;               // b 是偏置，lr 是学习率\n    double z = b, out, d;                     // z 是加权和，out 是输出，d 是误差\n    int label = 1, i;                         // 正确答案是 1，i 是循环变量\n\n    for (i = 0; i < 4; i++) z += x[i] * w[i]; // 加权和\n    out = sigmoid(z);                         // 经过 sigmoid 得到输出\n    cout << fixed << setprecision(3); // 后面的小数都保留 3 位\n    cout << \"before: out = \" << out << endl; // 打印改权重之前的输出\n\n    /* 输出层误差：网络输出 - 正确答案 */\n    d = out - label;                          // 误差：输出减答案\n    for (i = 0; i < 4; i++)                   // 对每个权重都更新\n        w[i] -= lr * d * x[i];                // w = w - 学习率 × 误差 × 输入\n    b -= lr * d;                              // 偏置没有输入，直接减 学习率 × 误差\n\n    z = b;                                    // 重新从偏置开始算\n    for (i = 0; i < 4; i++) z += x[i] * w[i]; // 用新权重重算加权和\n    out = sigmoid(z);                         // 用新加权和重算输出\n    cout << \"after : out = \" << out << endl; // 打印改权重之后的输出\n    return 0;                                 // 程序正常结束\n}"
  }
};
})();
