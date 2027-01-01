/* 第 24 课 · 验收：它变聪明了吗 — 功能主线版 */
(function () {
  window.LESSON_24 = {
  "id": "L24",
  "no": "第 24 课",
  "title": "验收：它变聪明了吗",
  "desc": "测试准确率 / 对局 / 局限",
  "animal": "seal",
  "teach": {
    "pages": [
      {
        "t": "先考同一张期末卷",
        "p": [
          "训练前47.01%，训练后82.07%。",
          "同一张卷子，前后对比。",
          "从五成到八成，说明学到点东西。"
        ],
        "demo": "<svg viewBox=\"0 0 320 108\">\n            <text x=\"28\" y=\"35\" font-size=\"12\" font-weight=\"900\" fill=\"#5d7361\">训练前</text>\n            <rect x=\"86\" y=\"20\" width=\"190\" height=\"18\" rx=\"9\" fill=\"#eef4ea\"/><rect x=\"86\" y=\"20\" width=\"89\" height=\"18\" rx=\"9\" fill=\"#e8615a\"/>\n            <text x=\"286\" y=\"35\" font-size=\"11\" font-weight=\"900\" fill=\"#c03a34\">47.0%</text>\n            <text x=\"28\" y=\"70\" font-size=\"12\" font-weight=\"900\" fill=\"#5d7361\">训练后</text>\n            <rect x=\"86\" y=\"55\" width=\"190\" height=\"18\" rx=\"9\" fill=\"#eef4ea\"/><rect x=\"86\" y=\"55\" width=\"156\" height=\"18\" rx=\"9\" fill=\"#5fb84a\"/>\n            <text x=\"286\" y=\"70\" font-size=\"11\" font-weight=\"900\" fill=\"#2f7d1f\">82.1%</text>\n            <text x=\"160\" y=\"98\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#78907c\">同样的 251 道测试题</text>\n          </svg>",
        "note": "同一张卷子，训练前后对比。",
        "tip": "提升是真实的，但别急着叫它棋神。",
        "board": "main1"
      },
      {
        "t": "再真的下几盘",
        "p": [
          "和乱下的人下，它能赢。",
          "和规则老师下，它赢不了。",
          "像学生赢了初学者，但还赢不了老师。"
        ],
        "demo": "<svg viewBox=\"0 0 320 112\">\n            <rect x=\"18\" y=\"16\" width=\"134\" height=\"76\" rx=\"13\" fill=\"#eaf8e3\" stroke=\"#a8d894\" stroke-width=\"2\"/>\n            <text x=\"85\" y=\"40\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#3f6b4a\">对随机对手</text>\n            <text x=\"85\" y=\"67\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"900\" fill=\"#2f7d1f\">20 : 0</text>\n            <rect x=\"170\" y=\"16\" width=\"134\" height=\"76\" rx=\"13\" fill=\"#ffedeb\" stroke=\"#f5b3ae\" stroke-width=\"2\"/>\n            <text x=\"237\" y=\"40\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#a3332c\">对规则算法</text>\n            <text x=\"237\" y=\"67\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"900\" fill=\"#c03a34\">0 : 20</text>\n          </svg>",
        "note": "赢乱下，输老师——变聪明了一点。",
        "tip": "能赢初学者，说明学到了棋形；还赢不了老师，说明还不够深。",
        "board": "main1"
      },
      {
        "t": "它到底学到了什么",
        "p": [
          "只学会看一张16格照片，猜老师会不会选。",
          "示例里(7,8)从0.553到0.870，(7,9)到0.000。",
          "不会想三步，不会算对手回应。"
        ],
        "tip": "会判断一步，和会下一整盘，是两回事。",
        "note": "它是一步棋感，不是完整棋手。",
        "board": "both"
      },
      {
        "t": "为什么输给老师",
        "p": [
          "答案就是老师给的，学生最多模仿。",
          "1254张题卡，局面不够全。",
          "每个点单独打分，不会搜索。"
        ],
        "note": "模仿老师，不等于超过老师。",
        "tip": "老师强，学生才有可能强。"
      },
      {
        "t": "练习册和期末卷的差距",
        "p": [
          "训练91.5%，测试82.1%。",
          "练习册上有些题背下来了。",
          "差距提醒：期末卷才是真本事。"
        ],
        "note": "训练91.5% / 测试82.1%。",
        "tip": "差距太大，就是背答案。"
      },
      {
        "t": "下一步怎么变强",
        "p": [
          "多做题、做更好的照片、加大小组、自己下、向前看。",
          "从“模仿一步”到“真的会下棋”还有很长的路。",
          "这就是下一阶段要上的台阶。"
        ],
        "tip": "下一课，让小组真的上场。",
        "note": "从一步模仿，走向整盘棋力。"
      }
    ]
  },
  "walk": {
    "lead": "这段程序读取训练好的权重，给一个局面打分。真正的批量测试在 code/test.cpp 和 code/play.cpp 里。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"nn.h\"                     // 使用 Net 结构体和网络函数\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：读取训练好的权重，给一个局面打分\n{\n    Net net;                        // 网络对象\n    double hidden[NN_HID];          // 存 12 个隐藏输出\n    double x[NN_IN] = {0.8, 1.0, 0.2, 0.5,   // 第 1~4 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 5~8 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 9~12 个输入\n                       0.2, 1.0, 0.2, 1.0};  // 第 13~16 个输入\n    double out;                     // 网络的输出\n\n    if (!net_load(&net, \"data/weights.txt\")) { // 读取训练好的权重\n        cout << \"cannot load weights\" << endl; // 读不到就报错\n        return 1;                              // 返回 1，表示程序出错\n    }\n\n    out = net_forward(&net, x, hidden); // 前向计算，得到这一手的分数\n    cout << fixed << setprecision(3); // 输出保留 3 位小数\n    cout << \"output = \" << out << endl; // 打印分数\n    cout << \"closer to 1 means: more like a good move\" << endl; // 提示分数越大越像好棋\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序读权重，给一个局面打分。"
      },
      {
        "t": "读取训练好的权重",
        "code": "    if (!net_load(&net, \"data/weights.txt\")) { // 读取训练好的权重\n        cout << \"cannot load weights\" << endl; // 读不到就报错\n        return 1;                              // 返回 1，表示程序出错\n    }",
        "note": "读不到权重，就提示先训练。"
      },
      {
        "t": "前向算一个分数",
        "code": "    out = net_forward(&net, x, hidden); // 前向计算，得到这一手的分数\n    cout << fixed << setprecision(3); // 输出保留 3 位小数\n    cout << \"output = \" << out << endl; // 打印分数",
        "note": "前向算一个分数。"
      },
      {
        "t": "真正验收看什么",
        "code": "    cout << \"closer to 1 means: more like a good move\" << endl; // 提示分数越大越像好棋",
        "note": "真正验收要看一整批测试，还要真的下几盘。"
      }
    ]
  },
  "tf": [
    {
      "q": "训练后测试准确率从 47.01% 提升到 82.07%。",
      "a": true,
      "why": "这是 C/C++ 程序的真实测试结果。"
    },
    {
      "q": "网络对随机对手 20 胜 0 负，说明它已经比规则算法更强。",
      "a": false,
      "why": "它对规则算法是 0 胜 20 负，并没有超过老师。"
    },
    {
      "q": "网络只学会“给一步棋打分”，不等于会搜索整盘棋。",
      "a": true,
      "why": "它没有向前看多步，也没有搜索树。"
    },
    {
      "q": "训练集准确率总是应该低于测试集准确率。",
      "a": false,
      "why": "通常是训练集更高，因为网络见过训练题。"
    },
    {
      "q": "增加数据量、改进特征，可能让网络变得更强。",
      "a": true,
      "why": "数据量和特征质量都会影响效果。"
    },
    {
      "q": "标签来自规则算法，所以网络一定永远不可能超过规则算法。",
      "a": false,
      "why": "网络有可能学得比老师好，只是本课程的小网络还没做到。"
    }
  ],
  "mc": [
    {
      "q": "测试准确率 82.07%，最准确的解释是？",
      "opts": [
        "在 251 条没见过的测试数据上对了约 82%",
        "在所有 1254 条数据上对了 82.07%",
        "网络一定赢 82% 的对局"
      ],
      "a": 0,
      "why": "测试准确率是在测试集 251 条上算的。"
    },
    {
      "q": "网络对随机对手全胜、对规则算法全负，说明什么？",
      "opts": [
        "它已经完美",
        "它比随机强，但还不如规则算法",
        "它完全没学到东西"
      ],
      "a": 1,
      "why": "这正是“变聪明了一点”，不是棋神。"
    },
    {
      "q": "为什么网络会输给规则算法？",
      "opts": [
        "因为学习率是 0.5",
        "因为棋盘太小",
        "它只学会模仿一步，没有多步搜索"
      ],
      "a": 2,
      "why": "单点打分 + 单步决策，能力有限。"
    },
    {
      "q": "训练集准确率 91.5%，测试集 82.1%，这个差距提示什么？",
      "opts": [
        "网络对训练数据有些死记硬背（过拟合）",
        "测试集太难不能用",
        "网络没有训练"
      ],
      "a": 0,
      "why": "训练集明显高于测试集，说明有泛化差距。"
    },
    {
      "q": "如果想让网络从“模仿老师”变成“自己变强”，可以尝试？",
      "opts": [
        "把标签全部改成 1",
        "让它和自己下，用胜负当奖励（强化学习）",
        "删除测试集"
      ],
      "a": 1,
      "why": "强化学习可以通过胜负奖励提升。"
    },
    {
      "q": "本课程的网络输入是什么？",
      "opts": [
        "整个 15×15 棋盘",
        "对手的姓名",
        "一个候选点的 16 个特征"
      ],
      "a": 2,
      "why": "网络只看这 16 个特征。"
    }
  ],
  "fill": [
    {
      "ask": "读取训练好的权重",
      "code": "if (!net_load(&net, \"data/weights.txt\")) return ____;",
      "answers": [
        "1"
      ],
      "hint": "出错退出"
    },
    {
      "ask": "前向计算",
      "code": "out = net_forward(&net, x, ____);",
      "answers": [
        "hidden"
      ],
      "hint": "隐藏输出数组"
    },
    {
      "ask": "打印网络输出",
      "code": "cout << ____ << endl;",
      "answers": [
        "out"
      ],
      "hint": "输出变量"
    },
    {
      "ask": "引入神经网络头文件",
      "code": "#include \"____\"",
      "answers": [
        "nn.h"
      ],
      "hint": "网络的结构和函数声明"
    },
    {
      "ask": "隐藏层输出数组长度",
      "code": "double hidden[____];",
      "answers": [
        "NN_HID",
        "12"
      ],
      "hint": "隐藏神经元数量常量"
    },
    {
      "ask": "权重文件的位置",
      "code": "net_load(&net, \"____\")",
      "answers": [
        "data/weights.txt"
      ],
      "hint": "训练程序保存的权重文件"
    }
  ],
  "program": {
    "title": "训练前像瞎猜，训练后十题对八题",
    "note": "右侧对比训练前后对 251 个测试候选点的判断，并展示对随机对手和规则算法的战绩。",
    "scene": "test",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"nn.h\"                     // 使用 Net 结构体和网络函数\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：读取训练好的权重，给一个局面打分\n{\n    Net net;                        // 网络对象\n    double hidden[NN_HID];          // 存 12 个隐藏输出\n    double x[NN_IN] = {0.8, 1.0, 0.2, 0.5,   // 第 1~4 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 5~8 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 9~12 个输入\n                       0.2, 1.0, 0.2, 1.0};  // 第 13~16 个输入\n    double out;                     // 网络的输出\n\n    if (!net_load(&net, \"data/weights.txt\")) { // 读取训练好的权重\n        cout << \"cannot load weights\" << endl; // 读不到就报错\n        return 1;                              // 返回 1，表示程序出错\n    }\n\n    out = net_forward(&net, x, hidden); // 前向计算，得到这一手的分数\n    cout << fixed << setprecision(3); // 输出保留 3 位小数\n    cout << \"output = \" << out << endl; // 打印分数\n    cout << \"closer to 1 means: more like a good move\" << endl; // 提示分数越大越像好棋\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
