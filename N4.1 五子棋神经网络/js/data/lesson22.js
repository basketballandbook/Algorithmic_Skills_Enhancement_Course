/* 第 22 课 · 从答案往回分责任 — 功能主线版 */
(function () {
  window.LESSON_22 = {
  "id": "L22",
  "no": "第 22 课",
  "title": "从答案往回分责任",
  "desc": "反向传播 / 分责任 / 改权重",
  "animal": "squirrel",
  "teach": {
    "pages": [
      {
        "t": "考完试，开始错题复盘",
        "p": [
          "前向是学生交卷，反向是老师讲错题。",
          "组长先知道自己错了多少，再把责任分给12个小评委。",
          "这就是反向传播。"
        ],
        "demo": "<svg viewBox=\"0 0 320 112\">\n            <g font-size=\"11\" font-weight=\"900\" fill=\"#5d7361\">\n              <rect x=\"16\" y=\"24\" width=\"70\" height=\"54\" rx=\"11\" fill=\"#eaf4ff\" stroke=\"#b8d7f5\" stroke-width=\"2\"/><text x=\"51\" y=\"55\" text-anchor=\"middle\" fill=\"#1b5e9e\">输入</text>\n              <rect x=\"116\" y=\"24\" width=\"80\" height=\"54\" rx=\"11\" fill=\"#fff8dc\" stroke=\"#f0c93c\" stroke-width=\"2\"/><text x=\"156\" y=\"55\" text-anchor=\"middle\" fill=\"#8a6a00\">隐藏层</text>\n              <rect x=\"226\" y=\"24\" width=\"78\" height=\"54\" rx=\"11\" fill=\"#ffedeb\" stroke=\"#f5b3ae\" stroke-width=\"2\"/><text x=\"265\" y=\"55\" text-anchor=\"middle\" fill=\"#a3332c\">输出</text>\n            </g>\n            <path d=\"M52 92 H270\" stroke=\"#e8615a\" stroke-width=\"2.5\" stroke-dasharray=\"7 5\" marker-end=\"url(#arr)\"/>\n            <path d=\"M52 18 H270\" stroke=\"#4a9fdf\" stroke-width=\"2.5\" marker-end=\"url(#arr)\"/>\n            <text x=\"160\" y=\"104\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#c03a34\">反向：把责任传回去</text>\n            <defs><marker id=\"arr\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#e8615a\"/></marker></defs>\n          </svg>",
        "note": "前向交卷，反向复盘。",
        "tip": "反向传播不是重新做一遍，而是把错误分回去。",
        "board": "main1"
      },
      {
        "t": "组长先认错",
        "p": [
          "输出层先用 <code>d2 = out - label</code> 算一个误差。",
          "d2是负数，说明打低了；是正数，说明打高了。",
          "像组长先看总分差多少，再往下追责。"
        ],
        "note": "组长误差：预测减答案。",
        "tip": "这是输出开关和扣分规则合起来的简化结果。",
        "board": "main1"
      },
      {
        "t": "组长把锅分给组员",
        "p": [
          "谁的话影响大，谁多担责。",
          "连到组长的权重w2越大，影响越大。",
          "再乘上小评委开关的灵敏度 h×(1-h)。"
        ],
        "demo": "<svg viewBox=\"0 0 320 112\">\n            <rect x=\"24\" y=\"28\" width=\"76\" height=\"52\" rx=\"12\" fill=\"#fff8dc\" stroke=\"#f0c93c\" stroke-width=\"2\"/>\n            <text x=\"62\" y=\"59\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#8a6a00\">隐藏 12 个</text>\n            <path d=\"M184 54 H110\" stroke=\"#e8615a\" stroke-width=\"2.5\" stroke-dasharray=\"6 4\"/>\n            <text x=\"148\" y=\"44\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#c03a34\">× w2[i]</text>\n            <rect x=\"190\" y=\"28\" width=\"106\" height=\"52\" rx=\"12\" fill=\"#ffedeb\" stroke=\"#f5b3ae\" stroke-width=\"2\"/>\n            <text x=\"243\" y=\"51\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#a3332c\">输出误差 d2</text>\n            <text x=\"243\" y=\"69\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#a3332c\">= out - label</text>\n          </svg>",
        "note": "连接越强、开关越灵，责任越大。",
        "tip": "d1要在改w2之前算，用的是旧权重。"
      },
      {
        "t": "先分责任，再改小本本",
        "p": [
          "必须先用旧w2算d1，再去改w2。",
          "如果先改w2，再算d1，用的就是新权重。",
          "像先查清责任，再改每个人的工作记录。"
        ],
        "tip": "顺序反了，方向会不对。",
        "note": "先分责任，再动权重。"
      },
      {
        "t": "改组长，也改组员",
        "p": [
          "组长：w2按d2×h改，b2按d2改。",
          "组员：w1按d1×x改，b1按d1改。",
          "每个权重按责任改一点，都乘学习率。"
        ],
        "note": "每个权重都乘学习率，步子不会太大。",
        "tip": "责任大、输入大，就改得多一点。"
      },
      {
        "t": "补充：链式法则：d1为什么乘w2和h(1-h)",
        "p": [
          "误差从组长往组员传，要经过两条路：先经过连接权重w2，再经过组员自己的sigmoid斜率。链式法则说：一层一层把中间的斜率乘起来。",
          "z2=b2+Σw2×h；h=sigmoid(z1)。组长误差d2对h的敏感度是d2×w2；sigmoid的斜率是h×(1-h)；合起来就是 d1=d2×w2×h×(1-h)。",
          "w2大：这个组员对组长影响大，责任多；开关在两端：h(1-h)很小，责任小。",
          "必须在改w2之前算d1：因为当时造成错误的是旧的w2；改完后再算，用的是新连接。",
          "这只是把“分责任”的直觉写成数学；下一课会代入具体数字慢慢算。"
        ],
        "note": "链式法则：总责任 = 总误差 × 连接权重 × 本地斜率。",
        "tip": "先把w2看成语义上的“责任比例”，再把h(1-h)看成开关的灵敏度。"
      },
      {
        "t": "不用怕公式：就是分责任",
        "p": [
          "错误从后往前，一层层分。",
          "每过一层，乘上当地权重和开关灵敏度。",
          "先记住“分责任”，公式只是它的写法。"
        ],
        "tip": "下一课，拿一个小评委把数字算慢一点。",
        "note": "反向传播 = 把错误从后往前分责任。"
      }
    ]
  },
  "walk": {
    "lead": "这段程序用真实网络训练一条样本，看输出怎样改变。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"nn.h\"                     // 使用 Net 结构体和训练函数\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：训练一条样本，看输出怎么变\n{\n    Net net;                        // 网络对象\n    double x[NN_IN] = {0.8, 1.0, 0.2, 0.5,   // 第 1~4 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 5~8 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 9~12 个输入\n                       0.2, 1.0, 0.2, 1.0};  // 第 13~16 个输入\n    double hidden[NN_HID];          // 存 12 个隐藏输出\n    double out, loss;               // out 是预测值，loss 是损失\n\n    net_init(&net, 12345);          // 随机初始化网络\n\n    out = net_forward(&net, x, hidden); // 先算训练前的输出\n    cout << fixed << setprecision(3); // 后面的小数都保留 3 位\n    cout << \"before: out = \" << out << endl; // 打印训练前的输出\n\n    /* 标签是 1：训练一次，loss 会返回这一条的交叉熵 */\n    loss = net_train_one(&net, x, 1, 0.5, hidden); // 训练一次，学习率 0.5\n    cout << \"loss = \" << loss << endl; // 打印这一条样本的损失\n\n    out = net_forward(&net, x, hidden);  // 用更新后的权重重算输出\n    cout << \"after : out = \" << out << endl; // 打印训练后的输出\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序用真实网络训练一条样本，看输出怎样改变。"
      },
      {
        "t": "先算改之前的输出",
        "code": "    out = net_forward(&net, x, hidden); // 先算训练前的输出\n    cout << fixed << setprecision(3); // 后面的小数都保留 3 位\n    cout << \"before: out = \" << out << endl; // 打印训练前的输出",
        "note": "先记录训练前的输出，方便对比。"
      },
      {
        "t": "训练一条样本",
        "code": "    loss = net_train_one(&net, x, 1, 0.5, hidden); // 训练一次，学习率 0.5\n    cout << \"loss = \" << loss << endl; // 打印这一条样本的损失",
        "note": "<code>net_train_one</code> 做前向、算扣分、算责任、改权重。"
      },
      {
        "t": "再算一次输出",
        "code": "    out = net_forward(&net, x, hidden);  // 用更新后的权重重算输出\n    cout << \"after : out = \" << out << endl; // 打印训练后的输出",
        "note": "再算一次；标签是 1 时，输出应该变大一点。"
      }
    ]
  },
  "tf": [
    {
      "q": "反向传播是从输出层开始，把误差一层一层往前传。",
      "a": true,
      "why": "从输出误差 d2 开始，传到隐藏层 d1。"
    },
    {
      "q": "隐藏层的责任 d1，要在更新 w2 之前算出来。",
      "a": true,
      "why": "d1 要用旧的 w2 计算，否则方向不对。"
    },
    {
      "q": "输出层的误差是 <code>d2 = out - label</code>。",
      "a": true,
      "why": "这是 sigmoid + 交叉熵的简化结果。"
    },
    {
      "q": "隐藏神经元的责任大小，和它连到输出层的权重无关。",
      "a": false,
      "why": "w2 越大，分到的责任越多。"
    },
    {
      "q": "反向传播时，学习率越大，责任就越大。",
      "a": false,
      "why": "学习率控制更新步长，不改变误差责任本身。"
    },
    {
      "q": "更新 w1 时，梯度里包含输入 x[j] 和隐藏层责任 d1[i]。",
      "a": true,
      "why": "公式是 w1 -= lr*d1[i]*x[j]。"
    }
  ],
  "mc": [
    {
      "q": "输出层输出 0.9，标签是 0，d2 等于多少？",
      "opts": [
        "-0.9",
        "0.9",
        "0"
      ],
      "a": 1,
      "why": "d2 = out - label = 0.9 - 0 = 0.9。"
    },
    {
      "q": "如果某个隐藏神经元连到输出的权重特别小，它分到的责任会怎样？",
      "opts": [
        "不变",
        "更多",
        "更少"
      ],
      "a": 2,
      "why": "它影响输出的能力小，责任也小。"
    },
    {
      "q": "为什么代码里要先算 d1，再更新 w2？",
      "opts": [
        "因为 d1 要用旧 w2 来算",
        "因为 C/C++必须先写 d1",
        "因为 w2 不能改"
      ],
      "a": 0,
      "why": "更新后再算 d1，用的就是新权重了。"
    },
    {
      "q": "下面哪一条是输出层权重的更新？",
      "opts": [
        "w2[i] += lr * d2 * h[i]",
        "w2[i] -= lr * d2 * h[i]",
        "w2[i] = 0"
      ],
      "a": 1,
      "why": "梯度下降是减去梯度。"
    },
    {
      "q": "隐藏层责任公式里的 <code>h[i]*(1-h[i])</code> 来自哪里？",
      "opts": [
        "标签的值",
        "棋盘的尺寸",
        "sigmoid 的斜率"
      ],
      "a": 2,
      "why": "sigmoid 的导数是 h*(1-h)。"
    },
    {
      "q": "训练一次样本后，标签为 1 的输出通常会怎样？",
      "opts": [
        "往 1 的方向变大一点",
        "直接变成 1",
        "变小"
      ],
      "a": 0,
      "why": "一次只走一小步，输出会向标签靠近一点。"
    }
  ],
  "fill": [
    {
      "ask": "输出层误差",
      "code": "d2 = out - ____;",
      "answers": [
        "label"
      ],
      "hint": "正确答案"
    },
    {
      "ask": "隐藏层责任里的输出权重",
      "code": "d1[i] = d2 * ____[i] * hidden[i] * (1 - hidden[i]);",
      "answers": [
        "w2"
      ],
      "hint": "输出层权重数组"
    },
    {
      "ask": "更新输出权重",
      "code": "net->w2[i] -= lr * d2 * ____;",
      "answers": [
        "hidden[i]"
      ],
      "hint": "乘上隐藏输出"
    },
    {
      "ask": "更新输出偏置",
      "code": "net->b2 -= lr * ____;",
      "answers": [
        "d2"
      ],
      "hint": "输出层误差"
    },
    {
      "ask": "更新隐藏层权重",
      "code": "net->w1[i][j] -= lr * d1[i] * ____;",
      "answers": [
        "x[j]"
      ],
      "hint": "第 j 个输入"
    },
    {
      "ask": "训练一条样本",
      "code": "loss = net_train_one(&net, x, 1, ____, hidden);",
      "answers": [
        "0.5"
      ],
      "hint": "本课的学习率"
    }
  ],
  "program": {
    "title": "训练一条样本，看输出往答案靠近",
    "note": "左侧的 16 个输入就是 (7,8) 的特征，标签是 1；右侧看责任怎样往回传。",
    "scene": "backprop",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"nn.h\"                     // 使用 Net 结构体和训练函数\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：训练一条样本，看输出怎么变\n{\n    Net net;                        // 网络对象\n    double x[NN_IN] = {0.8, 1.0, 0.2, 0.5,   // 第 1~4 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 5~8 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 9~12 个输入\n                       0.2, 1.0, 0.2, 1.0};  // 第 13~16 个输入\n    double hidden[NN_HID];          // 存 12 个隐藏输出\n    double out, loss;               // out 是预测值，loss 是损失\n\n    net_init(&net, 12345);          // 随机初始化网络\n\n    out = net_forward(&net, x, hidden); // 先算训练前的输出\n    cout << fixed << setprecision(3); // 后面的小数都保留 3 位\n    cout << \"before: out = \" << out << endl; // 打印训练前的输出\n\n    /* 标签是 1：训练一次，loss 会返回这一条的交叉熵 */\n    loss = net_train_one(&net, x, 1, 0.5, hidden); // 训练一次，学习率 0.5\n    cout << \"loss = \" << loss << endl; // 打印这一条样本的损失\n\n    out = net_forward(&net, x, hidden);  // 用更新后的权重重算输出\n    cout << \"after : out = \" << out << endl; // 打印训练后的输出\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
