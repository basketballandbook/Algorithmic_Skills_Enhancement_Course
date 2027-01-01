/* 第 21 课 · 反向传播慢镜头：一个权重改多少 — 功能主线版 */
(function () {
  window.LESSON_21 = {
  "id": "L21",
  "no": "第 21 课",
  "title": "反向传播慢镜头：一个权重改多少",
  "desc": "算责任 → 改权重",
  "animal": "hippo",
  "teach": {
    "pages": [
      {
        "t": "一个小评委的错题复盘",
        "p": [
          "真实小组有12人，这里只看1个小评委。",
          "输入 x=0.8，隐藏输出 h=0.6，组长权重 w2=0.4，起评分 b2=0.1。",
          "先算输出约0.584，答案是0。"
        ],
        "demo": "<svg viewBox=\"0 0 320 104\">\n            <rect x=\"18\" y=\"20\" width=\"80\" height=\"58\" rx=\"11\" fill=\"#e7f2ff\" stroke=\"#b8d7f5\" stroke-width=\"2\"/><text x=\"58\" y=\"45\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#1b5e9e\">输入 x=0.8</text><text x=\"58\" y=\"65\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#1b5e9e\">权重 w1=0.3</text>\n            <text x=\"115\" y=\"55\" font-size=\"22\" font-weight=\"900\" fill=\"#78907c\">→</text>\n            <rect x=\"142\" y=\"20\" width=\"70\" height=\"58\" rx=\"11\" fill=\"#fff8dc\" stroke=\"#f0c93c\" stroke-width=\"2\"/><text x=\"177\" y=\"45\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#8a6a00\">隐藏 h=0.6</text><text x=\"177\" y=\"65\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#8a6a00\">w2=0.4</text>\n            <text x=\"228\" y=\"55\" font-size=\"22\" font-weight=\"900\" fill=\"#78907c\">→</text>\n            <rect x=\"252\" y=\"20\" width=\"54\" height=\"58\" rx=\"11\" fill=\"#ffedeb\" stroke=\"#f5b3ae\" stroke-width=\"2\"/><text x=\"279\" y=\"45\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#a3332c\">输出</text><text x=\"279\" y=\"65\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"900\" fill=\"#a3332c\">0.584</text>\n          </svg>",
        "note": "一个小例子：一个组员、一个组长。",
        "tip": "真实网络只是把这一套重复12份、16份。",
        "board": "main0"
      },
      {
        "t": "组长先认错",
        "p": [
          "公式是 <code>d2 = out - label</code>。",
          "这里 out=0.584，label=0，所以 d2=0.584。",
          "输出偏高。"
        ],
        "note": "d2 = 0.584 - 0 = 0.584。",
        "tip": "输出偏高，就要往下压。"
      },
      {
        "t": "再找小评委的责任",
        "p": [
          "公式是 <code>d1 = d2 × w2 × h × (1-h)</code>。",
          "代入：0.584×0.4×0.6×0.4≈0.0561。",
          "连接越强、开关越灵，责任越大。"
        ],
        "note": "d1约等于0.0561。",
        "tip": "算d1时要用旧的w2。"
      },
      {
        "t": "改组长的权重",
        "p": [
          "<code>w2 = w2 - 学习率 × d2 × h</code>。",
          "代入：0.4-0.5×0.584×0.6≈0.2248。",
          "<code>b2 = b2 - 学习率 × d2</code>，也就是 0.1-0.5×0.584≈-0.192。"
        ],
        "note": "输出偏高，所以把w2、b2往下压。",
        "tip": "标签是0，输出却偏高。"
      },
      {
        "t": "改小评委的权重",
        "p": [
          "<code>w1 = w1 - 学习率 × d1 × x</code>。",
          "代入：0.3-0.5×0.0561×0.8≈0.2776。",
          "<code>b1 = b1 - 学习率 × d1</code>，也就是 0.2-0.5×0.0561≈0.1720。"
        ],
        "note": "在这个例子里，小评委责任小，所以改得少。",
        "tip": "这一步的责任，是从后面分回来的。"
      },
      {
        "t": "先算d1，再改w2",
        "p": [
          "d1的公式里要用w2。",
          "如果先把w2改了，再算d1，用的就是新权重。",
          "顺序：前向→d2→d1→改w2/b2→改w1/b1。"
        ],
        "tip": "一次复盘只改一点，多次才明显。",
        "note": "先分责任，再动权重。"
      }
    ]
  },
  "walk": {
    "lead": "这段程序用真实的 16→12→1 网络训练一条样本，打印输出和两个权重的变化。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"nn.h\"                     // 使用 Net 和网络函数\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：训练一条样本，观察权重变化\n{\n    Net net;                        // 网络对象\n    double x[NN_IN] = {0.8, 1.0, 0.2, 0.5,   // 第 1~4 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 5~8 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 9~12 个输入\n                       0.2, 1.0, 0.2, 1.0};  // 第 13~16 个输入\n    double hidden[NN_HID];          // 存 12 个隐藏输出\n    double out, loss, w1_before, w2_before; // 输出、损失、训练前的两个权重\n\n    net_init(&net, 12345);          // 随机初始化网络\n    out = net_forward(&net, x, hidden); // 先算训练前的输出\n    cout << fixed << setprecision(3); // 后面的小数都保留 3 位\n    cout << \"before: out = \" << out << endl; // 打印训练前输出\n\n    w1_before = net.w1[0][0];       // 记住训练前的 w1[0][0]\n    w2_before = net.w2[0];          // 记住训练前的 w2[0]\n\n    loss = net_train_one(&net, x, 1, 0.5, hidden); // 训练一条样本，标签 1，学习率 0.5\n    cout << \"loss = \" << loss << endl; // 打印这一条的交叉熵损失\n\n    out = net_forward(&net, x, hidden); // 用新权重重算输出\n    cout << \"after : out = \" << out << endl; // 打印训练后输出\n    cout << setprecision(4) // 权重保留 4 位小数\n         << \"w1[0][0]: \" << w1_before << \" -> \" << net.w1[0][0] << endl; // 对比 w1 的变化\n    cout << \"w2[0]   : \" << w2_before << \" -> \" << net.w2[0] << endl; // 对比 w2 的变化\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序用真实网络训练一条样本，打印输出和权重变化。"
      },
      {
        "t": "记住训练前的权重",
        "code": "    w1_before = net.w1[0][0];       // 记住训练前的 w1[0][0]\n    w2_before = net.w2[0];          // 记住训练前的 w2[0]",
        "note": "先记住训练前的权重，方便对比。"
      },
      {
        "t": "训练一条样本",
        "code": "    loss = net_train_one(&net, x, 1, 0.5, hidden); // 训练一条样本，标签 1，学习率 0.5\n    cout << \"loss = \" << loss << endl; // 打印这一条的交叉熵损失",
        "note": "<code>net_train_one</code> 里面就是前向、算 d2、算 d1、更新。"
      },
      {
        "t": "对比训练前后的权重",
        "code": "    cout << setprecision(4) // 权重保留 4 位小数\n         << \"w1[0][0]: \" << w1_before << \" -> \" << net.w1[0][0] << endl; // 对比 w1 的变化\n    cout << \"w2[0]   : \" << w2_before << \" -> \" << net.w2[0] << endl; // 对比 w2 的变化",
        "note": "一条样本只会让每个权重动一点点。"
      }
    ]
  },
  "tf": [
    {
      "q": "输出层责任 d2 的公式是 <code>out - label</code>。",
      "a": true,
      "why": "这是 sigmoid + 交叉熵组合后的误差项。"
    },
    {
      "q": "计算隐藏层责任 d1 时，应该使用更新后的 w2。",
      "a": false,
      "why": "必须用旧的 w2，先用旧权重算 d1，再更新 w2。"
    },
    {
      "q": "<code>d1 = d2 × w2 × h × (1-h)</code> 里的 <code>h×(1-h)</code> 来自 sigmoid 的斜率。",
      "a": true,
      "why": "sigmoid 的导数是 h(1-h)。"
    },
    {
      "q": "标签是 0，网络输出 0.584，那么输出偏高，w2 会被往下压。",
      "a": true,
      "why": "d2=0.584>0，减去 lr×d2×h，w2 变小。"
    },
    {
      "q": "隐藏层权重 w1 的更新公式里，要乘输入 x。",
      "a": true,
      "why": "w1 -= lr × d1 × x。"
    },
    {
      "q": "一条样本训练一次，权重就会一步到位，不需要重复训练。",
      "a": false,
      "why": "每次只改一小步，要重复很多轮。"
    }
  ],
  "mc": [
    {
      "q": "out=0.584，label=0，d2 等于多少？",
      "opts": [
        "-0.584",
        "0",
        "0.584"
      ],
      "a": 2,
      "why": "d2=out-label=0.584。"
    },
    {
      "q": "d2=0.584、w2=0.4、h=0.6，d1 大约是多少？",
      "opts": [
        "0.056",
        "0.584",
        "0.234"
      ],
      "a": 0,
      "why": "0.584×0.4×0.6×0.4≈0.056。"
    },
    {
      "q": "学习率 0.5、d2=0.584、h=0.6，w2 从 0.4 变成？",
      "opts": [
        "0.575",
        "0.225",
        "0.4"
      ],
      "a": 1,
      "why": "0.4 - 0.5×0.584×0.6≈0.225。"
    },
    {
      "q": "为什么更新 w2 之前要先算 d1？",
      "opts": [
        "因为 d1 要打印",
        "因为 w2 不能改",
        "因为 d1 要用旧 w2"
      ],
      "a": 2,
      "why": "先用旧权重算责任，再改权重。"
    },
    {
      "q": "标签是 1、输出是 0.2，d2 是正还是负？",
      "opts": [
        "负",
        "正",
        "0"
      ],
      "a": 0,
      "why": "0.2-1=-0.8，负的。"
    },
    {
      "q": "这次更新里，哪一层分到的责任更大？",
      "opts": [
        "隐藏层 d1",
        "输出层 d2",
        "一样大"
      ],
      "a": 1,
      "why": "d2≈0.584，d1≈0.056，输出层大得多。"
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
      "ask": "隐藏层责任",
      "code": "d1[i] = d2 * ____[i] * h[i] * (1 - h[i]);",
      "answers": [
        "w2"
      ],
      "hint": "输出层权重数组"
    },
    {
      "ask": "更新输出权重",
      "code": "w2 -= lr * d2 * ____;",
      "answers": [
        "h"
      ],
      "hint": "乘隐藏输出 h"
    },
    {
      "ask": "更新隐藏层权重",
      "code": "w1 -= lr * d1 * ____;",
      "answers": [
        "x"
      ],
      "hint": "乘输入 x"
    },
    {
      "ask": "学习率",
      "code": "loss = net_train_one(&net, x, 1, ____, hidden);",
      "answers": [
        "0.5"
      ],
      "hint": "本课学习率"
    },
    {
      "ask": "用旧的 w2 算隐藏层责任",
      "code": "d1 = d2 * ____ * h * (1 - h);",
      "answers": [
        "w2"
      ],
      "hint": "更新前的 w2"
    }
  ],
  "program": {
    "title": "训练一条样本：输出变了，权重也变了",
    "note": "左侧是真实的 16→12→1 网络；右侧为了看清公式，把一个隐藏神经元简化成一张小图。",
    "scene": "gradient",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"nn.h\"                     // 使用 Net 和网络函数\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：训练一条样本，观察权重变化\n{\n    Net net;                        // 网络对象\n    double x[NN_IN] = {0.8, 1.0, 0.2, 0.5,   // 第 1~4 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 5~8 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 9~12 个输入\n                       0.2, 1.0, 0.2, 1.0};  // 第 13~16 个输入\n    double hidden[NN_HID];          // 存 12 个隐藏输出\n    double out, loss, w1_before, w2_before; // 输出、损失、训练前的两个权重\n\n    net_init(&net, 12345);          // 随机初始化网络\n    out = net_forward(&net, x, hidden); // 先算训练前的输出\n    cout << fixed << setprecision(3); // 后面的小数都保留 3 位\n    cout << \"before: out = \" << out << endl; // 打印训练前输出\n\n    w1_before = net.w1[0][0];       // 记住训练前的 w1[0][0]\n    w2_before = net.w2[0];          // 记住训练前的 w2[0]\n\n    loss = net_train_one(&net, x, 1, 0.5, hidden); // 训练一条样本，标签 1，学习率 0.5\n    cout << \"loss = \" << loss << endl; // 打印这一条的交叉熵损失\n\n    out = net_forward(&net, x, hidden); // 用新权重重算输出\n    cout << \"after : out = \" << out << endl; // 打印训练后输出\n    cout << setprecision(4) // 权重保留 4 位小数\n         << \"w1[0][0]: \" << w1_before << \" -> \" << net.w1[0][0] << endl; // 对比 w1 的变化\n    cout << \"w2[0]   : \" << w2_before << \" -> \" << net.w2[0] << endl; // 对比 w2 的变化\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
