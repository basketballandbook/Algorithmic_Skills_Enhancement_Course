/* 第 15 课 · 一个神经元在算什么 — 功能主线版 */
(function () {
  window.LESSON_15 = {
  "id": "L15",
  "no": "第 15 课",
  "title": "一个神经元在算什么",
  "desc": "加权和 / 偏置 / sigmoid",
  "animal": "turtle",
  "teach": {
    "pages": [
      {
        "t": "一个小评委",
        "p": [
          "把网络想成一个学生小组，先从一个最小的小评委开始。",
          "它拿到一张16格照片，每个观察点有自己的权重。",
          "先乘权重、再相加、加起评分，最后过0~1开关，给出一个印象分。"
        ],
        "demo": "<svg viewBox=\"0 0 320 108\">\n            <circle cx=\"40\" cy=\"30\" r=\"15\" fill=\"#4a9fdf\"/><circle cx=\"40\" cy=\"78\" r=\"15\" fill=\"#4a9fdf\"/>\n            <text x=\"40\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#fff\">x1</text>\n            <text x=\"40\" y=\"82\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"#fff\">x2</text>\n            <circle cx=\"160\" cy=\"54\" r=\"24\" fill=\"#f6a623\"/><text x=\"160\" y=\"59\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#fff\">Σ</text>\n            <line x1=\"56\" y1=\"31\" x2=\"136\" y2=\"48\" stroke=\"#8bc34a\" stroke-width=\"2\"/><line x1=\"56\" y1=\"78\" x2=\"136\" y2=\"60\" stroke=\"#e8615a\" stroke-width=\"2\"/>\n            <text x=\"92\" y=\"34\" font-size=\"10\" font-weight=\"800\" fill=\"#3f6b4a\">× w1</text><text x=\"92\" y=\"80\" font-size=\"10\" font-weight=\"800\" fill=\"#c03a34\">× w2</text>\n            <line x1=\"184\" y1=\"54\" x2=\"238\" y2=\"54\" stroke=\"#e0a800\" stroke-width=\"2\"/>\n            <rect x=\"238\" y=\"34\" width=\"66\" height=\"40\" rx=\"10\" fill=\"#fff8dc\" stroke=\"#f0c93c\" stroke-width=\"2\"/>\n            <text x=\"271\" y=\"59\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#8a6a00\">sigmoid</text>\n            <text x=\"160\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#78907c\">乘权重 → 求和 → 按开关</text>\n          </svg>",
        "note": "16个数 × 各自权重，相加，过开关，得到一个分数。",
        "tip": "先学会一个小评委，再看12个人怎么开会。",
        "board": "main"
      },
      {
        "t": "权重：小本本上的重视程度",
        "p": [
          "每个观察点对应一个权重。",
          "正数=喜欢，负数=反对，绝对值越大越看重。",
          "像评委看棋：有人特别看重活三，有人特别看重对手的冲四。"
        ],
        "note": "权重 = 小本本上写的“这个观察点有多重要”。",
        "tip": "权重不是固定的，刷题时要改它。"
      },
      {
        "t": "偏置：起评分",
        "p": [
          "偏置是最后加的基础分。",
          "起评分高，稍微有点好就愿意打高分；起评分低，要求更严。",
          "像老师给作文的基准分：有的老师起点松，有的起点严。"
        ],
        "demo": "<svg viewBox=\"0 0 320 92\">\n            <rect x=\"28\" y=\"22\" width=\"264\" height=\"48\" rx=\"12\" fill=\"#f4faf0\" stroke=\"#cfe3c6\" stroke-width=\"2\"/>\n            <text x=\"160\" y=\"52\" text-anchor=\"middle\" font-size=\"14\" font-family=\"Consolas,monospace\" font-weight=\"900\" fill=\"#3f6b4a\">z = x1*w1 + ... + x16*w16 + b</text>\n          </svg>",
        "note": "偏置 = 起评分，决定门槛高低。",
        "tip": "起评分高一点，小评委更容易说“像”。"
      },
      {
        "t": "0~1开关：sigmoid",
        "p": [
          "加权和可以是任意大、任意小，sigmoid把它压到0~1。",
          "接近1=很像好棋，接近0=不像。",
          "像水龙头，拧来拧去，出水只能在0~1之间。"
        ],
        "demo": "<svg viewBox=\"0 0 320 106\">\n            <path d=\"M30 86 C90 86, 105 20, 160 20 C215 20, 230 86, 290 86\" fill=\"none\" stroke=\"#5fb84a\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n            <line x1=\"22\" y1=\"86\" x2=\"300\" y2=\"86\" stroke=\"#a9b8a4\" stroke-width=\"1.5\"/>\n            <line x1=\"160\" y1=\"12\" x2=\"160\" y2=\"94\" stroke=\"#d7e2d5\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/>\n            <text x=\"160\" y=\"103\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#78907c\">z = 0 时输出 0.5</text>\n          </svg>",
        "note": "sigmoid = 把分数压到0~1的开关。",
        "tip": "这个开关是弯的，网络才能拐弯。"
      },
      {
        "t": "一个小评委不够，就组小组",
        "p": [
          "一个小评委只有一种看法。",
          "让12个小评委盯同一张照片，每人小本本不同。",
          "有人看横、有人看斜、有人盯对手，意见才丰富。",
          "输出再把这12个意见汇总。"
        ],
        "note": "12个小评委 = 12种看棋角度。",
        "tip": "不是12个网络，是一个小组里的12个意见。"
      },
      {
        "t": "补充：sigmoid 的公式、数值和名字",
        "p": [
          "sigmoid 的公式是 <code>1 / (1 + e^(-z))</code>；e≈2.71828。代码里用 <code>exp(-z)</code> 算。",
          "z=0 → 0.5；z=2 → 0.881；z=-2 → 0.119；z=10 → 约0.99995；z=-10 → 约0.000045。它把任何实数压到0~1之间。",
          "它的曲线是S形，名字叫sigmoid（S型函数）。0.5表示没主意，越接近1/0表示越有倾向；本课的输出是“像不像好棋”，不是胜率。",
          "z本身就是加权和加偏置，是网络算出来的；sigmoid只负责把z压成0~1。",
          "为什么用e？e^x有方便的性质，特别是第22、23课会看到它的斜率；本课先用它把分数压到0~1。"
        ],
        "note": "sigmoid(z)=1/(1+e^(-z))，值域0~1，z=0时是0.5。",
        "tip": "把输出读成“把握程度”，不要读成赢棋概率。"
      },
      {
        "t": "用 C 代码写一个小评委",
        "p": [
          "用循环把 <code>x[i]*w[i]</code> 加起来，加上起评分 <code>b</code>。",
          "最后调用 <code>sigmoid(z)</code>，把结果压到0~1。",
          "代码就是乘、加、过开关，像按计算器。"
        ],
        "tip": "先看懂一个，再看一层。",
        "note": "一个小评委：乘、加、过开关。"
      }
    ]
  },
  "walk": {
    "lead": "这段程序用 4 个输入代替 16 个，完整算一遍一个神经元。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include <cmath>                    // 使用 exp，需要这个头文件\n\nusing namespace std;                // 直接写 cout、setprecision\n\ndouble sigmoid(double z)            // sigmoid 函数：把任意数压到 0~1 之间\n{\n    return 1.0 / (1.0 + exp(-z));   // sigmoid 的数学公式\n}\n\nint main(void)                      // 主函数：算一个神经元\n{\n    double x[4] = {0.8, 1.0, 0.2, 0.5};       // 4 个输入（示例用 4 个）\n    double w[4] = {0.30, -0.20, 0.10, 0.40};  // 4 个输入各自的权重\n    double b = -0.10, z = b, out;              // b 是偏置，z 是加权和，out 是输出\n    int i;                          // 循环变量\n\n    for (i = 0; i < 4; i++)         // 循环 4 次\n        z += x[i] * w[i];           // 每个输入乘权重，累加到 z\n\n    out = sigmoid(z);               // 把加权和 z 压到 0~1，得到输出\n    cout << fixed << setprecision(3); // 后面的小数都保留 3 位\n    cout << \"z   = \" << z << endl;   // 打印加权和\n    cout << \"out = \" << out << endl; // 打印神经元的输出\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序用 4 个输入代替 16 个，完整算一遍一个神经元。"
      },
      {
        "t": "准备输入和权重",
        "code": "    double x[4] = {0.8, 1.0, 0.2, 0.5};       // 4 个输入（示例用 4 个）\n    double w[4] = {0.30, -0.20, 0.10, 0.40};  // 4 个输入各自的权重\n    double b = -0.10, z = b, out;              // b 是偏置，z 是加权和，out 是输出",
        "note": "输入、权重、偏置都是带小数的数。"
      },
      {
        "t": "加权和",
        "code": "    for (i = 0; i < 4; i++)         // 循环 4 次\n        z += x[i] * w[i];           // 每个输入乘权重，累加到 z",
        "note": "循环把每个输入乘权重，累加到 <code>z</code>。"
      },
      {
        "t": "按 sigmoid 开关",
        "code": "    out = sigmoid(z);               // 把加权和 z 压到 0~1，得到输出",
        "note": "最后用 <code>sigmoid</code> 把 <code>z</code> 压到 0~1。",
        "tip": "sigmoid 函数写在程序最上面，用了 math.h 里的 exp()。"
      }
    ]
  },
  "tf": [
    {
      "q": "神经元的第一步是把每个输入乘上对应的权重。",
      "a": true,
      "why": "加权和就是“输入 × 权重”再相加。"
    },
    {
      "q": "权重的绝对值越大，这个输入对结果的影响通常越大。",
      "a": true,
      "why": "权重绝对值大，输入变化时结果变化更大。"
    },
    {
      "q": "偏置 b 必须乘在某个输入上。",
      "a": false,
      "why": "偏置是直接加上的常数，不乘任何输入。"
    },
    {
      "q": "sigmoid 的输出范围是 0~1。",
      "a": true,
      "why": "sigmoid 的定义就是 1/(1+e^-z)，结果在 0 到 1 之间。"
    },
    {
      "q": "一个神经元就能完成整个 16→12→1 网络的工作。",
      "a": false,
      "why": "一个神经元只输出一个数，需要多个神经元组合。"
    },
    {
      "q": "隐藏层的 12 个神经元看的是同一组 16 个输入。",
      "a": true,
      "why": "它们各自有不同权重，但输入来自同一层。"
    }
  ],
  "mc": [
    {
      "q": "一个输入 x=0，权重 w=5，它对加权和的贡献是多少？",
      "opts": [
        "0",
        "5",
        "-5"
      ],
      "a": 0,
      "why": "0 × 5 = 0，输入为 0 就不贡献。"
    },
    {
      "q": "某个输入的权重是 -0.8，这说明什么？",
      "opts": [
        "这个输入完全不重要",
        "输入越大，总分越往下拉",
        "偏置会变大"
      ],
      "a": 1,
      "why": "负权重表示反对方向，输入越大，贡献越负。"
    },
    {
      "q": "如果没有偏置 b，加权和就是 x·w；加上 b 后，神经元会发生什么变化？",
      "opts": [
        "sigmoid 会变成直线",
        "输入数量会变化",
        "整体更容易或更不容易被激活"
      ],
      "a": 2,
      "why": "b 改变激活的“门槛”。"
    },
    {
      "q": "z=0 时，sigmoid(z) 等于多少？",
      "opts": [
        "0.5",
        "0",
        "1"
      ],
      "a": 0,
      "why": "1/(1+e^0)=1/2=0.5。"
    },
    {
      "q": "一个隐藏神经元有 16 个输入，它输出的是什么？",
      "opts": [
        "16 个数",
        "1 个 0~1 的数",
        "棋盘"
      ],
      "a": 1,
      "why": "一个神经元把所有输入合成一个输出。"
    },
    {
      "q": "为什么隐藏层要有多个神经元，而不是只有一个？",
      "opts": [
        "为了让棋盘变大",
        "因为 C/C++ 不支持一个神经元",
        "为了能表示更多种不同的特征组合"
      ],
      "a": 2,
      "why": "多个神经元有不同的权重，可以同时关注不同棋型。"
    }
  ],
  "fill": [
    {
      "ask": "加权和：输入乘权重",
      "code": "z += x[i] * ____;",
      "answers": [
        "w[i]"
      ],
      "hint": "第 i 个权重"
    },
    {
      "ask": "先放入偏置",
      "code": "double b = -0.10, z = ____, out;",
      "answers": [
        "b"
      ],
      "hint": "z 从偏置开始"
    },
    {
      "ask": "计算 sigmoid",
      "code": "out = ____(z);",
      "answers": [
        "sigmoid"
      ],
      "hint": "激活函数名"
    },
    {
      "ask": "输入一共有 4 个",
      "code": "for (i = 0; i < ____; i++)",
      "answers": [
        "4"
      ],
      "hint": "这个示例有 4 个输入"
    },
    {
      "ask": "输出保留 3 位小数",
      "code": "cout << \"out = \" << ____ << endl;",
      "answers": [
        "out"
      ],
      "hint": "打印神经元输出"
    },
    {
      "ask": "sigmoid 里用哪个数学函数",
      "code": "return 1.0 / (1.0 + ____(-z));",
      "answers": [
        "exp"
      ],
      "hint": "自然指数函数"
    }
  ],
  "program": {
    "title": "一个神经元：4 个输入 → 加权和 → sigmoid",
    "note": "左边用 (7,8) 的特征前 4 个做例子；右侧用训练好的第 1 号隐藏神经元演示。",
    "scene": "neuron",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include <cmath>                    // 使用 exp，需要这个头文件\n\nusing namespace std;                // 直接写 cout、setprecision\n\ndouble sigmoid(double z)            // sigmoid 函数：把任意数压到 0~1 之间\n{\n    return 1.0 / (1.0 + exp(-z));   // sigmoid 的数学公式\n}\n\nint main(void)                      // 主函数：算一个神经元\n{\n    double x[4] = {0.8, 1.0, 0.2, 0.5};       // 4 个输入（示例用 4 个）\n    double w[4] = {0.30, -0.20, 0.10, 0.40};  // 4 个输入各自的权重\n    double b = -0.10, z = b, out;              // b 是偏置，z 是加权和，out 是输出\n    int i;                          // 循环变量\n\n    for (i = 0; i < 4; i++)         // 循环 4 次\n        z += x[i] * w[i];           // 每个输入乘权重，累加到 z\n\n    out = sigmoid(z);               // 把加权和 z 压到 0~1，得到输出\n    cout << fixed << setprecision(3); // 后面的小数都保留 3 位\n    cout << \"z   = \" << z << endl;   // 打印加权和\n    cout << \"out = \" << out << endl; // 打印神经元的输出\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
