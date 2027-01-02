/* 第 17 课 · 猜错了要罚多少 — 功能主线版 */
(function () {
  window.LESSON_17 = {
  "id": "L17",
  "no": "第 17 课",
  "title": "猜错了要罚多少",
  "desc": "扣分 / 越错越罚 / 越小越好",
  "animal": "sheep",
  "teach": {
    "pages": [
      {
        "t": "老师拿红笔扣分",
        "p": [
          "学生给照片打分，老师看照片背面的答案。",
          "分数和答案越远，红笔扣得越多。",
          "这个扣分就是损失，像错题本上的扣分。"
        ],
        "demo": "<svg viewBox=\"0 0 320 100\">\n            <rect x=\"20\" y=\"18\" width=\"130\" height=\"60\" rx=\"12\" fill=\"#eaf8e3\" stroke=\"#a8d894\" stroke-width=\"2\"/>\n            <text x=\"85\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"900\" fill=\"#3f6b4a\">猜得准</text>\n            <text x=\"85\" y=\"65\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"900\" fill=\"#2f7d1f\">损失小</text>\n            <rect x=\"170\" y=\"18\" width=\"130\" height=\"60\" rx=\"12\" fill=\"#ffedeb\" stroke=\"#f5b3ae\" stroke-width=\"2\"/>\n            <text x=\"235\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"900\" fill=\"#a3332c\">猜得离谱</text>\n            <text x=\"235\" y=\"65\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"900\" fill=\"#c03a34\">损失大</text>\n          </svg>",
        "note": "损失 = 这次被扣了多少分。",
        "tip": "训练就是想办法让扣分变少。",
        "board": "main1"
      },
      {
        "t": "为什么不能只看差多少",
        "p": [
          "只看差多少，不够狠。",
          "猜得很自信却猜错，应该扣得更重。",
          "像考试时把“一定对”写成“一定错”，比犹豫着猜错更该扣。"
        ],
        "demo": "<svg viewBox=\"0 0 320 108\">\n            <line x1=\"24\" y1=\"92\" x2=\"300\" y2=\"92\" stroke=\"#a9b8a4\" stroke-width=\"1.5\"/>\n            <path d=\"M34 18 C110 22, 150 42, 180 92\" fill=\"none\" stroke=\"#e8615a\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n            <path d=\"M180 92 C210 42, 250 22, 286 18\" fill=\"none\" stroke=\"#4a9fdf\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n            <text x=\"160\" y=\"104\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#78907c\">输出越接近 0 或 1，罚得越陡</text>\n          </svg>",
        "note": "错得越确定，扣得越狠。",
        "tip": "重点不是差一点，而是有没有站错边。"
      },
      {
        "t": "扣分规则：越离谱扣得越多",
        "p": [
          "答案1、输出0.9，扣得少；输出0.1，扣得多。",
          "答案0反过来。",
          "这套扣分规则先不用记名字，理解成红笔扣分就行。"
        ],
        "demo": "<svg viewBox=\"0 0 320 92\">\n            <rect x=\"24\" y=\"16\" width=\"272\" height=\"58\" rx=\"12\" fill=\"#f4faf0\" stroke=\"#cfe3c6\" stroke-width=\"2\"/>\n            <text x=\"160\" y=\"38\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"900\" fill=\"#3f6b4a\">猜得越接近答案</text>\n            <text x=\"160\" y=\"62\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"900\" fill=\"#2f7d1f\">扣分越少</text>\n          </svg>",
        "note": "答案在哪边，就往哪边扣得少。",
        "tip": "不用记公式，先看方向。"
      },
      {
        "t": "看几张错题",
        "p": [
          "答案1：0.90扣0.105，0.10扣2.303。",
          "训练前0.553扣0.592，训练后0.999扣0.001。",
          "越接近答案，扣得越少。"
        ],
        "demo": "<svg viewBox=\"0 0 320 106\">\n            <rect x=\"22\" y=\"18\" width=\"274\" height=\"68\" rx=\"12\" fill=\"#fffdf6\" stroke=\"#e2eedb\" stroke-width=\"2\"/>\n            <text x=\"42\" y=\"42\" font-size=\"12\" font-weight=\"900\" fill=\"#3f6b4a\">标签=1, 输出=0.90 → 0.105</text>\n            <text x=\"42\" y=\"66\" font-size=\"12\" font-weight=\"900\" fill=\"#c03a34\">标签=1, 输出=0.10 → 2.303</text>\n          </svg>",
        "note": "扣分是连续的，不是简单的对错计数。",
        "tip": "看趋势：扣分在变小，说明在学。",
        "board": "both"
      },
      {
        "t": "一轮的平均扣分",
        "p": [
          "一张题卡一个扣分，一页练习册取平均。",
          "平均扣分下降，说明整页做得更好了。",
          "本课程里，它从0.65左右降到0.28左右。"
        ],
        "note": "平均损失 = 这一页练习册的成绩单。",
        "tip": "看趋势，不要只看某一张题卡。"
      },
      {
        "t": "补充：交叉熵的公式、log和平方差",
        "p": [
          "交叉熵损失：标签y=1时 L=-ln(out)；标签y=0时 L=-ln(1-out)。这里的ln是自然对数（以e为底），out是网络给“正确答案”的概率。",
          "为什么要取log再取负？答对且自信：out接近1，-ln(out)接近0，几乎不罚；答错且自信：out接近0，-ln(out)很大，狠狠罚。",
          "例子：标签1，out=0.9→0.105；out=0.553→0.592；out=0.1→2.303；out=0.999→0.001。标签0时把out换成1-out。",
          "名字“交叉熵”来自两个概率分布：真实答案(y,1-y)和网络输出(out,1-out)。熵可以理解成“意外程度”，交叉熵则是用网络给的可能性去给真实答案打分。",
          "和平方差（也叫均方误差，MSE）L=(out-y)^2 比较：平方差也能训练，但网络“很确定地答错”时梯度可能很小；sigmoid+交叉熵合在一起，输出层对z的梯度可简化为 out-label。本课程代码用的是交叉熵。",
          "代码会把out夹在1e-12~1-1e-12之间，避免算log(0)产生无穷大。"
        ],
        "note": "交叉熵只重罚“自信地答错”，不重罚“有点犹豫地答错”。",
        "tip": "不用死记公式：先记住它是“正确类别的负对数概率”，再记参数。"
      },
      {
        "t": "扣分低就棋下得好吗",
        "p": [
          "扣分低，只说明越来越会猜老师答案。",
          "期末考（测试集）也要好，才算真学到。",
          "会背答案，不等于会下棋。"
        ],
        "tip": "练习册上会做，不等于期末会做。",
        "note": "练习看扣分，考试看测试准确率。"
      }
    ]
  },
  "walk": {
    "lead": "这段程序用扣分函数算了四种情况：标签 1/0 各两种输出。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include <cmath>                    // 使用 log，需要这个头文件\n\nusing namespace std;                // 直接写 cout、setprecision\n\ndouble cross_entropy(double out, int label) // 交叉熵损失：答案 label，网络输出 out\n{\n    if (out < 1e-12) out = 1e-12;           // 如果输出太小，先抬到 1e-12，防止 log(0)\n    if (out > 1.0 - 1e-12) out = 1.0 - 1e-12; // 如果输出太大，先压到 1-1e-12\n    return -(label * log(out) + (1 - label) * log(1.0 - out)); // 交叉熵公式\n}\n\nint main(void)                      // 主函数：对比四种情况的损失\n{\n    cout << fixed << setprecision(3); // 后面的小数都保留 3 位\n    cout << \"label=1, out=0.90 -> \" << cross_entropy(0.90, 1) << endl; // 标签 1，猜得很接近 1\n    cout << \"label=1, out=0.10 -> \" << cross_entropy(0.10, 1) << endl; // 标签 1，却猜了 0.10\n    cout << \"label=0, out=0.90 -> \" << cross_entropy(0.90, 0) << endl; // 标签 0，却猜了 0.90\n    cout << \"label=0, out=0.10 -> \" << cross_entropy(0.10, 0) << endl; // 标签 0，猜得很接近 0\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序用扣分函数算了四种情况：标签 1/0 各两种输出。"
      },
      {
        "t": "防止 log(0) 出错",
        "code": "    if (out < 1e-12) out = 1e-12;           // 如果输出太小，先抬到 1e-12，防止 log(0)\n    if (out > 1.0 - 1e-12) out = 1.0 - 1e-12; // 如果输出太大，先压到 1-1e-12",
        "note": "代码里先防止 log(0) 出错，避免算出无穷大。",
        "tip": "这就是一个小保护，真实程序里也要有。"
      },
      {
        "t": "扣分规则",
        "code": "    return -(label * log(out) + (1 - label) * log(1.0 - out)); // 交叉熵公式",
        "note": "这一行就是扣分规则；先看“输出越接近答案，扣分越小”。",
        "tip": "C/C++ 里 log 是自然对数。"
      },
      {
        "t": "比较四种输出",
        "code": "    cout << \"label=1, out=0.90 -> \" << cross_entropy(0.90, 1) << endl; // 标签 1，猜得很接近 1",
        "note": "比较四种输出，就能看出扣分怎么随错误变大。"
      }
    ]
  },
  "tf": [
    {
      "q": "损失越小，说明网络对这条样本的预测越接近正确标签。",
      "a": true,
      "why": "损失就是惩罚，越准惩罚越小。"
    },
    {
      "q": "标签是 1、输出是 0.01 时，交叉熵损失会很大。",
      "a": true,
      "why": "-ln(0.01) ≈ 4.6，很大。"
    },
    {
      "q": "标签是 1、输出是 0.99 时，损失会接近 0。",
      "a": true,
      "why": "-ln(0.99) ≈ 0.01，很小。"
    },
    {
      "q": "计算交叉熵时，标签 0 的情况只看输出 out，不看 1-out。",
      "a": false,
      "why": "标签 0 时用 -ln(1-out)。"
    },
    {
      "q": "损失函数可以直接告诉我们该怎么改每一个权重。",
      "a": false,
      "why": "损失只给出“有多错”，改权重需要梯度/反向传播。"
    },
    {
      "q": "只要训练集损失下降，网络就一定在测试集上也变好。",
      "a": false,
      "why": "可能过拟合，训练好测试不一定好。"
    }
  ],
  "mc": [
    {
      "q": "标签是 1，网络输出 0.95，损失大约是多少？",
      "opts": [
        "等于 0.95",
        "很大，接近 3",
        "很小，接近 0.05"
      ],
      "a": 2,
      "why": "-ln(0.95) ≈ 0.05。"
    },
    {
      "q": "标签是 1，网络却输出 0.02，会发生什么？",
      "opts": [
        "损失很大，网络会被狠狠纠正",
        "损失很小，继续这样",
        "标签会自动变成 0"
      ],
      "a": 0,
      "why": "-ln(0.02) ≈ 3.9，损失大，梯度也大。"
    },
    {
      "q": "如果标签是 0，输出是 0.9，交叉熵会怎么算？",
      "opts": [
        "-ln(0.9)",
        "-ln(0.1)",
        "0"
      ],
      "a": 1,
      "why": "标签 0 时用 -ln(1-out)。"
    },
    {
      "q": "为什么交叉熵能用来训练网络？",
      "opts": [
        "因为它会输出 0 或 1",
        "因为它比准确率简单",
        "因为它把“错得多离谱”变成连续的损失，可以求梯度"
      ],
      "a": 2,
      "why": "连续可导的损失才能指导权重更新。"
    },
    {
      "q": "一轮训练后平均损失从 0.7 降到 0.3，说明什么？",
      "opts": [
        "网络在训练集上的预测变好了",
        "棋盘变大了",
        "测试集一定全对"
      ],
      "a": 0,
      "why": "平均损失下降表示训练集拟合变好，测试效果还要另外验证。"
    },
    {
      "q": "下面哪一句是正确的？",
      "opts": [
        "损失函数在生成棋盘",
        "损失函数在衡量预测和正确答案之间的差距",
        "损失函数就是神经网络的层数"
      ],
      "a": 1,
      "why": "损失用来评价预测有多差。"
    }
  ],
  "fill": [
    {
      "ask": "计算交叉熵要用哪个对数",
      "code": "return -(label * ____(out) + (1 - label) * log(1.0 - out));",
      "answers": [
        "log"
      ],
      "hint": "自然对数函数"
    },
    {
      "ask": "防止 log(0)",
      "code": "if (out < ____) out = 1e-12;",
      "answers": [
        "1e-12"
      ],
      "hint": "一个很小的正数"
    },
    {
      "ask": "标签 1、输出 0.9 的损失",
      "code": "cout << cross_entropy(____, 1) << endl;",
      "answers": [
        "0.90",
        "0.9"
      ],
      "hint": "网络输出是 0.90"
    },
    {
      "ask": "标签 0 时看的是哪一边",
      "code": "return -((1 - label) * log(1.0 - ____));",
      "answers": [
        "out"
      ],
      "hint": "用 1 减去网络输出"
    },
    {
      "ask": "函数接收的标签类型",
      "code": "double cross_entropy(double out, ____ label)",
      "answers": [
        "int"
      ],
      "hint": "标签是整数 0 或 1"
    },
    {
      "ask": "防止 log(1) 取到 0",
      "code": "if (out > 1.0 - 1e-12) out = ____ - 1e-12;",
      "answers": [
        "1.0",
        "1"
      ],
      "hint": "最大不能超过 1"
    }
  ],
  "program": {
    "title": "四种情况，四种损失",
    "note": "右侧拖动“网络输出”滑块；标签 1 表示规则算法选了这一步，标签 0 表示没选它。",
    "scene": "loss",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include <cmath>                    // 使用 log，需要这个头文件\n\nusing namespace std;                // 直接写 cout、setprecision\n\ndouble cross_entropy(double out, int label) // 交叉熵损失：答案 label，网络输出 out\n{\n    if (out < 1e-12) out = 1e-12;           // 如果输出太小，先抬到 1e-12，防止 log(0)\n    if (out > 1.0 - 1e-12) out = 1.0 - 1e-12; // 如果输出太大，先压到 1-1e-12\n    return -(label * log(out) + (1 - label) * log(1.0 - out)); // 交叉熵公式\n}\n\nint main(void)                      // 主函数：对比四种情况的损失\n{\n    cout << fixed << setprecision(3); // 后面的小数都保留 3 位\n    cout << \"label=1, out=0.90 -> \" << cross_entropy(0.90, 1) << endl; // 标签 1，猜得很接近 1\n    cout << \"label=1, out=0.10 -> \" << cross_entropy(0.10, 1) << endl; // 标签 1，却猜了 0.10\n    cout << \"label=0, out=0.90 -> \" << cross_entropy(0.90, 0) << endl; // 标签 0，却猜了 0.90\n    cout << \"label=0, out=0.10 -> \" << cross_entropy(0.10, 0) << endl; // 标签 0，猜得很接近 0\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
