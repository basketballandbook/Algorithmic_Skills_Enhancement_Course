/* 第 21 课 · 用 C 数组搭网络 — 功能主线版 */
(function () {
  window.LESSON_21 = {
  "id": "L21",
  "no": "第 21 课",
  "title": "用 C 数组搭网络",
  "desc": "w1[12][16] / b1 / w2 / b2 / 217 个参数",
  "animal": "tiger",
  "teach": {
    "pages": [
      {
        "t": "把12本小本子装进一个书包",
        "p": [
          "Net结构体就是书包。",
          "w1装12×16个权重，b1装12个起评分；w2装12个组长权重，b2装1个组长起评分。",
          "走到哪儿，书包一背就走。"
        ],
        "demo": "<svg viewBox=\"0 0 320 112\">\n            <rect x=\"20\" y=\"14\" width=\"280\" height=\"84\" rx=\"12\" fill=\"#f7fbf4\" stroke=\"#cfe3c6\" stroke-width=\"2\"/>\n            <text x=\"34\" y=\"38\" font-size=\"12\" font-family=\"Consolas,monospace\" font-weight=\"800\" fill=\"#3f6b4a\">struct Net {</text>\n            <text x=\"46\" y=\"58\" font-size=\"12\" font-family=\"Consolas,monospace\" font-weight=\"800\" fill=\"#3f6b4a\">double w1[12][16];</text>\n            <text x=\"46\" y=\"76\" font-size=\"12\" font-family=\"Consolas,monospace\" font-weight=\"800\" fill=\"#3f6b4a\">double b1[12]; ...</text>\n            <text x=\"34\" y=\"94\" font-size=\"12\" font-family=\"Consolas,monospace\" font-weight=\"800\" fill=\"#3f6b4a\">};</text>\n          </svg>",
        "note": "一个结构体，把小组的“小本本”全装进去。",
        "tip": "用普通数组，简单、透明、看得见每一格。"
      },
      {
        "t": "217个数：书包里有多少张卡片",
        "p": [
          "w1：12×16=192；b1：12；w2：12；b2：1。",
          "总共192+12+12+1=217。",
          "这就是学生小组的全部“记忆”。"
        ],
        "note": "217个数，就是小组的全部经验。",
        "tip": "训练，就是不断改这217个数。"
      },
      {
        "t": "不能全填0",
        "p": [
          "如果12个小评委的小本本一样，他们就永远一样。",
          "像12个评委都抄同一份答案，讨论没意义。",
          "要随机初始化，让他们各有各的侧重点。"
        ],
        "tip": "不是随便，是为了打破“全都一样”。",
        "note": "随机初始化，是为了让12个人不一样。"
      },
      {
        "t": "随机初始化",
        "p": [
          "net_init给w1填-0.5~0.5的随机数。",
          "种子固定，每次起点一样。",
          "像发牌：牌是随机的，但洗牌方式固定就能复现。"
        ],
        "note": "初始化：给小组一个随机的起点。",
        "tip": "种子固定，每次跑出来一样。"
      },
      {
        "t": "前向：按书包里的卡片算",
        "p": [
          "每个小评委用16个w1×x，加b1，过sigmoid。",
          "组长用12个w2×hidden，加b2，过sigmoid。",
          "和上一课一样，只是数字变成16和12。"
        ],
        "note": "前向：一层一层算到输出。",
        "tip": "这一步不改权重。"
      },
      {
        "t": "补充：STL是什么；为什么本课不用它",
        "p": [
          "STL是C++标准模板库，里面有很多现成工具，比如 vector、string、sort。用它可以少写很多底层代码。",
          "本课程用普通数组（int board[15][15]、w1[12][16]）和循环，是为了让每个数、每一步都看得见；不是STL不好。",
          "以后做软件工程可以学STL；这一阶段先把数组、结构体、循环、地址学清楚，再看现成工具会更容易。",
          "考试里问“不用STL的好处”，可以答：结构透明、方便打印和检查、适合理解底层；而不是“STL不能用”。"
        ],
        "note": "本课不用STL，是为了看清底层；不是禁止STL。",
        "tip": "先把普通数组吃透，再用STL提速。"
      },
      {
        "t": "为什么用普通数组",
        "p": [
          "最大一张表12×16，普通数组够用。",
          "打印出来就是一块数字，好检查。",
          "先把简单工具用明白，比堆复杂工具更重要。"
        ],
        "tip": "先看清，再优化。",
        "note": "能用数组和循环说清楚，就不引入复杂东西。"
      }
    ]
  },
  "walk": {
    "lead": "这段程序调用真实的 Net 和 net_init、net_forward，算出隐藏层输出和最终分数。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"nn.h\"                     // 使用 Net 结构体和网络函数\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：初始化网络并算一次前向\n{\n    Net net;                        // 网络对象：里面装着 217 个参数\n    double x[NN_IN] = {0.8, 1.0, 0.2, 0.5,   // 第 1~4 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 5~8 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 9~12 个输入\n                       0.2, 1.0, 0.2, 1.0};  // 第 13~16 个输入\n    double hidden[NN_HID];          // 用来装 12 个隐藏输出\n    double out;                     // 用来装最终输出\n\n    net_init(&net, 12345);          // 用种子 12345 随机初始化全部参数\n    out = net_forward(&net, x, hidden); // 前向计算：x -> hidden -> out\n\n    cout << fixed << setprecision(3); // 后面的小数都保留 3 位\n    cout << \"hidden[0] = \" << hidden[0] << endl; // 打印第 1 个隐藏输出\n    cout << \"output    = \" << out << endl;       // 打印最终输出\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序先随机初始化，再算一遍前向。"
      },
      {
        "t": "准备 16 个输入",
        "code": "    double x[NN_IN] = {0.8, 1.0, 0.2, 0.5,   // 第 1~4 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 5~8 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 9~12 个输入\n                       0.2, 1.0, 0.2, 1.0};  // 第 13~16 个输入",
        "note": "准备 16 个输入。"
      },
      {
        "t": "初始化网络",
        "code": "    net_init(&net, 12345);          // 用种子 12345 随机初始化全部参数",
        "note": "<code>net_init</code> 把 217 个参数随机填上。",
        "tip": "同样种子、同样代码，得到同样的初始网络。"
      },
      {
        "t": "前向计算",
        "code": "    out = net_forward(&net, x, hidden); // 前向计算：x -> hidden -> out",
        "note": "<code>net_forward</code> 算出隐藏层和最终输出。",
        "tip": "这个 out 还没有经过训练，所以别期待它准。"
      }
    ]
  },
  "tf": [
    {
      "q": "w1 是一个 12×16 的二维数组，保存输入层到隐藏层的权重。",
      "a": true,
      "why": "12 个隐藏神经元，每个接收 16 个输入。"
    },
    {
      "q": "整个网络一共有 217 个参数。",
      "a": true,
      "why": "192 + 12 + 12 + 1 = 217。"
    },
    {
      "q": "权重初始化时全部设成 0，是训练效果最好的做法。",
      "a": false,
      "why": "全 0 会导致对称，网络学不到不同特征。"
    },
    {
      "q": "b1 是隐藏层的偏置数组，共 12 个元素。",
      "a": true,
      "why": "每个隐藏神经元一个偏置。"
    },
    {
      "q": "使用 <code>net_forward</code> 后，网络会自动把权重改好。",
      "a": false,
      "why": "前向计算不改权重，训练才会。"
    },
    {
      "q": "w2 有 12 个元素，对应 12 个隐藏输出连到输出层。",
      "a": true,
      "why": "每个隐藏神经元到输出层有一个权重。"
    }
  ],
  "mc": [
    {
      "q": "Net 结构体里，哪一个数组最大？",
      "opts": [
        "w1[12][16]",
        "b1[12]",
        "w2[12]"
      ],
      "a": 0,
      "why": "w1 有 192 个元素，最大。"
    },
    {
      "q": "如果隐藏层改成 8 个神经元，w1 会变成什么形状？",
      "opts": [
        "12×8",
        "8×16",
        "8×1"
      ],
      "a": 1,
      "why": "8 个隐藏神经元，每个 16 个输入。"
    },
    {
      "q": "为什么用随机数初始化权重？",
      "opts": [
        "因为 C/C++ 不能写 0",
        "让输出变成 1",
        "让神经元一开始有不同角度，打破对称"
      ],
      "a": 2,
      "why": "随机初始化让每个神经元走不同的路。"
    },
    {
      "q": "net_forward 里，隐藏层 sigmoid 的输出会传给谁？",
      "opts": [
        "输出层的加权和",
        "输入层",
        "棋盘"
      ],
      "a": 0,
      "why": "隐藏输出是输出层的输入。"
    },
    {
      "q": "如果 b2 是 0，w2 全是 0，但 w1 正常，网络会怎样？",
      "opts": [
        "输出正常",
        "输出恒为 0.5，隐藏层再努力也传不出去",
        "程序编译错误"
      ],
      "a": 1,
      "why": "输出层没有权重连接，输出只剩 sigmoid(0)=0.5。"
    },
    {
      "q": "不用 STL，用普通数组写网络的好处是？",
      "opts": [
        "不需要写循环",
        "运行速度一定最快",
        "结构清楚，容易打印和调试"
      ],
      "a": 2,
      "why": "数组加循环，能看清每个数放在哪里。"
    }
  ],
  "fill": [
    {
      "ask": "输入到隐藏层的权重数组",
      "code": "double w1[NN_HID][____];",
      "answers": [
        "NN_IN",
        "16"
      ],
      "hint": "输入特征数量"
    },
    {
      "ask": "隐藏层偏置数组",
      "code": "double b1[____];",
      "answers": [
        "NN_HID",
        "12"
      ],
      "hint": "隐藏神经元数量"
    },
    {
      "ask": "输出层权重数组",
      "code": "double w2[____];",
      "answers": [
        "NN_HID",
        "12"
      ],
      "hint": "每个隐藏神经元连一个权重"
    },
    {
      "ask": "初始化网络",
      "code": "net_init(&net, ____);",
      "answers": [
        "12345"
      ],
      "hint": "本课用的种子"
    },
    {
      "ask": "前向计算",
      "code": "out = net_forward(&net, x, ____);",
      "answers": [
        "hidden"
      ],
      "hint": "保存 12 个隐藏输出的数组"
    },
    {
      "ask": "输出层偏置的名字",
      "code": "net->____ = rnd() - 0.5;",
      "answers": [
        "b2"
      ],
      "hint": "输出层偏置是 b2"
    }
  ],
  "program": {
    "title": "12×16 的权重表长什么样",
    "note": "右侧用颜色表示真实训练后权重的正负。点运行演示会一行一行扫过去。",
    "scene": "build",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include \"nn.h\"                     // 使用 Net 结构体和网络函数\n\nusing namespace std;                // 直接写 cout、setprecision\n\nint main(void)                      // 主函数：初始化网络并算一次前向\n{\n    Net net;                        // 网络对象：里面装着 217 个参数\n    double x[NN_IN] = {0.8, 1.0, 0.2, 0.5,   // 第 1~4 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 5~8 个输入\n                       0.2, 1.0, 0.2, 1.0,   // 第 9~12 个输入\n                       0.2, 1.0, 0.2, 1.0};  // 第 13~16 个输入\n    double hidden[NN_HID];          // 用来装 12 个隐藏输出\n    double out;                     // 用来装最终输出\n\n    net_init(&net, 12345);          // 用种子 12345 随机初始化全部参数\n    out = net_forward(&net, x, hidden); // 前向计算：x -> hidden -> out\n\n    cout << fixed << setprecision(3); // 后面的小数都保留 3 位\n    cout << \"hidden[0] = \" << hidden[0] << endl; // 打印第 1 个隐藏输出\n    cout << \"output    = \" << out << endl;       // 打印最终输出\n    return 0;                       // 程序正常结束\n}"
  },
  "play": {
    "default": "net_untrained",
    "options": [
      "net_untrained"
    ],
    "label": "网络（训练前）",
    "hint": "权重还没训练，看看它现在下得有多乱。"
  }
};
})();
