/* 第 18 课 · 为什么中间要加一层 — 功能主线版 */
(function () {
  window.LESSON_18 = {
  "id": "L18",
  "no": "第 18 课",
  "title": "为什么中间要加一层",
  "desc": "隐藏层 / 特征组合 / 非线性",
  "animal": "monkey",
  "teach": {
    "pages": [
      {
        "t": "一个评委容易看走眼",
        "p": [
          "有些关系，一个线性判断分不开。",
          "比如“两个输入不同”，一条线分不开，这就是XOR。",
          "五子棋里“自己连四”和“对手快赢”也要一起看。"
        ],
        "demo": "<svg viewBox=\"0 0 320 112\">\n            <rect x=\"60\" y=\"10\" width=\"110\" height=\"92\" rx=\"10\" fill=\"#f7fbf4\" stroke=\"#cfe3c6\" stroke-width=\"2\"/>\n            <circle cx=\"85\" cy=\"36\" r=\"10\" fill=\"#e8615a\"/><circle cx=\"145\" cy=\"76\" r=\"10\" fill=\"#e8615a\"/>\n            <circle cx=\"85\" cy=\"76\" r=\"10\" fill=\"#4a9fdf\"/><circle cx=\"145\" cy=\"36\" r=\"10\" fill=\"#4a9fdf\"/>\n            <text x=\"244\" y=\"46\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#c03a34\">一条直线</text>\n            <text x=\"244\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#c03a34\">分不开</text>\n          </svg>",
        "note": "一个判断不够时，就要多个判断组合。",
        "tip": "不是所有问题都能用一条线分开。"
      },
      {
        "t": "小评委先做OR / AND",
        "p": [
          "一个小评委判断“至少一个1”（OR）。",
          "另一个判断“两个都是1”（AND）。",
          "组长把两个判断一组合，就能判断“不同”。",
          "像先分头查两条线索，再合起来判断。"
        ],
        "demo": "<svg viewBox=\"0 0 320 110\">\n            <rect x=\"20\" y=\"16\" width=\"88\" height=\"70\" rx=\"12\" fill=\"#eaf4ff\" stroke=\"#b8d7f5\" stroke-width=\"2\"/>\n            <text x=\"64\" y=\"45\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#1b5e9e\">x1, x2</text>\n            <text x=\"120\" y=\"55\" font-size=\"22\" font-weight=\"900\" fill=\"#b37f00\">→</text>\n            <rect x=\"142\" y=\"16\" width=\"80\" height=\"70\" rx=\"12\" fill=\"#fff8dc\" stroke=\"#f0c93c\" stroke-width=\"2\"/>\n            <text x=\"182\" y=\"42\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#8a6a00\">隐藏层</text>\n            <text x=\"182\" y=\"63\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#8a6a00\">OR / AND</text>\n            <text x=\"246\" y=\"55\" font-size=\"22\" font-weight=\"900\" fill=\"#b37f00\">→</text>\n            <rect x=\"268\" y=\"16\" width=\"40\" height=\"70\" rx=\"12\" fill=\"#ffedeb\" stroke=\"#f5b3ae\" stroke-width=\"2\"/>\n            <text x=\"288\" y=\"56\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#a3332c\">XOR</text>\n          </svg>",
        "note": "隐藏层先把题拆成小判断，再由组长组合。",
        "tip": "这就是“换一种描述”。"
      },
      {
        "t": "没有开关，组合白搭",
        "p": [
          "如果小评委后面没有开关，大家只是把数字传一遍。",
          "组长再汇总，也还是线性相加。",
          "开关让小评委能表达“有/没有”“像/不像”。"
        ],
        "tip": "没有非线性，多层等于一层。",
        "note": "隐藏层 + 开关，才真正增加能力。"
      },
      {
        "t": "本课程的小组",
        "p": [
          "16个输入，12个小评委，1个组长。",
          "12个人从不同角度看同一张照片。",
          "组长再把意见综合。"
        ],
        "note": "12个小评委 = 12个中间判断。",
        "tip": "不是12个网络，是一个小组里的12个人。"
      },
      {
        "t": "人越多越好吗",
        "p": [
          "不一定。人多，参数多，训练慢，还容易背答案。",
          "数据少时，小小组反而稳。",
          "合适比大更重要。"
        ],
        "tip": "先跑通，再变大。",
        "note": "结构不是越大越好，合适最重要。"
      },
      {
        "t": "回到五子棋",
        "p": [
          "一个小评委只盯一个数。",
          "小组能学“我连四、对手也快赢”这种组合。",
          "这就是中间加一层的意思。"
        ],
        "tip": "这就是隐藏层的价值。",
        "note": "小组会组合特征，看起来才更聪明。",
        "board": "main"
      }
    ]
  },
  "walk": {
    "lead": "这段程序用两个隐藏神经元，拼出一个 XOR：不同为 1，相同为 0。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include <cmath>                    // 使用 exp，需要这个头文件\n\nusing namespace std;                // 直接写 cout、setprecision\n\ndouble sigmoid(double z)            // sigmoid 函数\n{\n    return 1.0 / (1.0 + exp(-z));   // 1 / (1 + e 的 -z 次方)\n}\n\nint main(void)                      // 主函数：用两个隐藏神经元算 XOR\n{\n    int x1, x2;                     // 两个输入，只能取 0 或 1\n    double h1, h2, out;             // h1 是 OR，h2 是 AND，out 是最终输出\n\n    /* 用两个隐藏神经元实现 XOR：相同输出 0，不同输出 1 */\n    for (x1 = 0; x1 <= 1; x1++) {   // x1 依次取 0、1\n        for (x2 = 0; x2 <= 1; x2++) { // x2 依次取 0、1\n            h1 = sigmoid(20.0 * x1 + 20.0 * x2 - 10.0);   /* OR：至少一个 1 */\n            h2 = sigmoid(20.0 * x1 + 20.0 * x2 - 30.0);   /* AND：两个都是 1 */\n            out = sigmoid(20.0 * h1 - 20.0 * h2 - 10.0);  // 组合 h1、h2 得到 XOR\n            cout << x1 << \" XOR \" << x2 << \" = \" // 打印这一组输入\n                 << fixed << setprecision(2) << out << endl; // 输出保留 2 位小数\n        }\n    }\n    return 0;                       // 程序正常结束\n}",
        "note": "这个程序用两个隐藏神经元拼出 XOR。"
      },
      {
        "t": "隐藏神经元 1：OR",
        "code": "            h1 = sigmoid(20.0 * x1 + 20.0 * x2 - 10.0);   /* OR：至少一个 1 */",
        "note": "第一个隐藏神经元做 OR：至少有一个 1。",
        "tip": "权重很大，是因为 sigmoid 在 ±10 附近变化非常陡。"
      },
      {
        "t": "隐藏神经元 2：AND",
        "code": "            h2 = sigmoid(20.0 * x1 + 20.0 * x2 - 30.0);   /* AND：两个都是 1 */",
        "note": "第二个做 AND：两个都是 1。"
      },
      {
        "t": "输出层组合两个隐藏结果",
        "code": "            out = sigmoid(20.0 * h1 - 20.0 * h2 - 10.0);  // 组合 h1、h2 得到 XOR",
        "note": "输出层把两个结果一减，就得到“不同为 1、相同为 0”。"
      }
    ]
  },
  "tf": [
    {
      "q": "没有激活函数时，多层线性网络仍然等价于一层线性网络。",
      "a": true,
      "why": "线性变换复合还是线性。"
    },
    {
      "q": "隐藏层可以把原始输入组合成新的特征。",
      "a": true,
      "why": "隐藏神经元各自做加权和，再激活，得到新的表示。"
    },
    {
      "q": "XOR 问题用一条直线就能分开。",
      "a": false,
      "why": "XOR 的四个点不是线性可分的。"
    },
    {
      "q": "网络层数越多，效果一定越好。",
      "a": false,
      "why": "层数多会带来训练难、过拟合等问题。"
    },
    {
      "q": "本课程的网络有一层隐藏层，共 12 个隐藏神经元。",
      "a": true,
      "why": "结构是 16→12→1。"
    },
    {
      "q": "隐藏层的作用只是把输入原样抄一遍。",
      "a": false,
      "why": "它会做加权和与非线性变换，产生新的特征。"
    }
  ],
  "mc": [
    {
      "q": "一个网络有两层，但每层都没有激活函数，它最多能表示什么？",
      "opts": [
        "任意形状",
        "一个圆",
        "一条直线"
      ],
      "a": 2,
      "why": "线性复合仍是线性。"
    },
    {
      "q": "隐藏层 12 个神经元，每个都有 16 个权重，它们的作用是？",
      "opts": [
        "从不同角度组合 16 个特征",
        "把棋盘变大",
        "代替标签"
      ],
      "a": 0,
      "why": "不同权重让每个神经元关注不同组合。"
    },
    {
      "q": "XOR 问题为什么需要隐藏层？",
      "opts": [
        "因为 XOR 太大了",
        "因为一条直线分不开，需要先组合出 OR、AND 等新特征",
        "因为输出不能是 0 或 1"
      ],
      "a": 1,
      "why": "隐藏层把问题换到更容易分的新空间。"
    },
    {
      "q": "“隐藏层 + 激活函数”比“只有隐藏层、没有激活”强在哪？",
      "opts": [
        "不需要权重",
        "计算更快",
        "能表示弯曲的、非线性的关系"
      ],
      "a": 2,
      "why": "激活函数提供非线性。"
    },
    {
      "q": "本课程的一个隐藏神经元输出 0.8，最合理的理解是？",
      "opts": [
        "它检测到的某种棋型组合比较明显",
        "它一定代表黑棋赢",
        "棋盘有 0.8 个空位"
      ],
      "a": 0,
      "why": "隐藏输出表示它关注的特征组合的强度。"
    },
    {
      "q": "如果数据很少，却用了一个非常大的网络，最可能发生什么？",
      "opts": [
        "自动变简单",
        "死记训练集，测试时表现变差",
        "棋盘自动变小"
      ],
      "a": 1,
      "why": "参数多、数据少，容易过拟合。"
    }
  ],
  "fill": [
    {
      "ask": "隐藏层神经元 1 计算 OR",
      "code": "h1 = sigmoid(20.0 * x1 + 20.0 * x2 - ____);",
      "answers": [
        "10.0",
        "10"
      ],
      "hint": "阈值写的是 10.0"
    },
    {
      "ask": "隐藏层神经元 2 计算 AND",
      "code": "h2 = sigmoid(20.0 * x1 + 20.0 * x2 - ____);",
      "answers": [
        "30.0",
        "30"
      ],
      "hint": "阈值写的是 30.0"
    },
    {
      "ask": "输出层组合 h1 和 h2",
      "code": "out = sigmoid(20.0 * h1 - 20.0 * h2 - ____);",
      "answers": [
        "10.0",
        "10"
      ],
      "hint": "偏置写的是 10.0"
    },
    {
      "ask": "遍历 x1 的两个值",
      "code": "for (x1 = 0; x1 <= ____; x1++)",
      "answers": [
        "1"
      ],
      "hint": "0 和 1 两个值"
    },
    {
      "ask": "激活函数的返回类型",
      "code": "____ sigmoid(double z)",
      "answers": [
        "double"
      ],
      "hint": "返回值是小数"
    },
    {
      "ask": "遍历 x2 的两个值",
      "code": "for (x2 = 0; x2 <= ____; x2++)",
      "answers": [
        "1"
      ],
      "hint": "0 和 1 两个值"
    }
  ],
  "program": {
    "title": "两个隐藏神经元，拼出 XOR",
    "note": "右侧左边是“一层分不开”，右边是“加隐藏层后能分开”。点运行演示看变化。",
    "scene": "hidden",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include <cmath>                    // 使用 exp，需要这个头文件\n\nusing namespace std;                // 直接写 cout、setprecision\n\ndouble sigmoid(double z)            // sigmoid 函数\n{\n    return 1.0 / (1.0 + exp(-z));   // 1 / (1 + e 的 -z 次方)\n}\n\nint main(void)                      // 主函数：用两个隐藏神经元算 XOR\n{\n    int x1, x2;                     // 两个输入，只能取 0 或 1\n    double h1, h2, out;             // h1 是 OR，h2 是 AND，out 是最终输出\n\n    /* 用两个隐藏神经元实现 XOR：相同输出 0，不同输出 1 */\n    for (x1 = 0; x1 <= 1; x1++) {   // x1 依次取 0、1\n        for (x2 = 0; x2 <= 1; x2++) { // x2 依次取 0、1\n            h1 = sigmoid(20.0 * x1 + 20.0 * x2 - 10.0);   /* OR：至少一个 1 */\n            h2 = sigmoid(20.0 * x1 + 20.0 * x2 - 30.0);   /* AND：两个都是 1 */\n            out = sigmoid(20.0 * h1 - 20.0 * h2 - 10.0);  // 组合 h1、h2 得到 XOR\n            cout << x1 << \" XOR \" << x2 << \" = \" // 打印这一组输入\n                 << fixed << setprecision(2) << out << endl; // 输出保留 2 位小数\n        }\n    }\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
