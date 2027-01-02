/* 第 16 课 · 为什么要有激活函数 — 功能主线版 */
(function () {
  window.LESSON_16 = {
  "id": "L16",
  "no": "第 16 课",
  "title": "为什么要有激活函数",
  "desc": "非线性 / 弯曲的边界 / 0~1",
  "animal": "duck",
  "teach": {
    "pages": [
      {
        "t": "没有开关，小评委只会按比例相加",
        "p": [
          "如果每个小评委只会加权求和，不会“拐弯”。",
          "多层叠起来，还是一个大号加法器。",
          "复杂棋形组合不出来。"
        ],
        "demo": "<svg viewBox=\"0 0 320 108\">\n            <rect x=\"20\" y=\"16\" width=\"124\" height=\"66\" rx=\"12\" fill=\"#f7fbf4\" stroke=\"#cfe3c6\" stroke-width=\"2\"/>\n            <text x=\"82\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#3f6b4a\">两层线性</text>\n            <text x=\"82\" y=\"64\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#78907c\">合起来还是一层</text>\n            <text x=\"167\" y=\"55\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"900\" fill=\"#b37f00\">=</text>\n            <rect x=\"186\" y=\"16\" width=\"114\" height=\"66\" rx=\"12\" fill=\"#fff8dc\" stroke=\"#f0c93c\" stroke-width=\"2\"/>\n            <text x=\"243\" y=\"43\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#8a6a00\">一条直线</text>\n            <text x=\"243\" y=\"64\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#a8861b\">不会转弯</text>\n          </svg>",
        "note": "没有开关，多层也白搭。",
        "tip": "复杂关系需要“有/没有”“像/不像”的判断。"
      },
      {
        "t": "开关把直线掰弯",
        "p": [
          "sigmoid是一条S形曲线，不是直线。",
          "它能让小评委说“这个棋形可以，那个不行”。",
          "多个开关组合，才能表达复杂的棋形关系。"
        ],
        "demo": "<svg viewBox=\"0 0 320 108\">\n            <line x1=\"24\" y1=\"88\" x2=\"300\" y2=\"88\" stroke=\"#a9b8a4\" stroke-width=\"1.5\"/>\n            <line x1=\"162\" y1=\"12\" x2=\"162\" y2=\"96\" stroke=\"#d7e2d5\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/>\n            <path d=\"M34 86 C95 86, 110 24, 162 24 C214 24, 229 86, 290 86\" fill=\"none\" stroke=\"#5fb84a\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n            <text x=\"162\" y=\"103\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#78907c\">中间最陡，两头变平</text>\n          </svg>",
        "note": "开关让网络能拐弯。",
        "tip": "乘加负责组合，开关负责判断。"
      },
      {
        "t": "输出0~1像信心表",
        "p": [
          "0.9：很像。0.5：拿不准。0.1：不像。",
          "这只是“像不像”，不是胜率。",
          "像温度计，只能看冷热，不代表一定下雨。"
        ],
        "note": "分数越接近1，越像好棋。",
        "tip": "别把分数读成“赢棋概率”。"
      },
      {
        "t": "开关两端会变迟钝",
        "p": [
          "sigmoid两端很平，输入很大或很小时，改一点，输出变化很小。",
          "小本本就不容易改，学习变慢。",
          "所以输入要压到差不多大。"
        ],
        "tip": "这也是为什么要归一化。",
        "note": "两端的开关容易“迟钝”，学得慢。"
      },
      {
        "t": "还有其他开关",
        "p": [
          "ReLU：负数变0，正数照过。",
          "它算得快，也常用；本课程先统一用sigmoid。",
          "像不同形状的阀门，各有各的用处。"
        ],
        "tip": "不同任务，适合不同的开关。",
        "note": "开关不止一种，本课程先用sigmoid。"
      },
      {
        "t": "补充：ReLU 和“梯度消失”是什么",
        "p": [
          "ReLU 是另一种激活函数：<code>ReLU(z)=max(0,z)</code>。z &lt; 0时输出0，z≥0时原样输出。它比sigmoid算得快。",
          "sigmoid两端很平；误差往回传时必须乘上这个斜率。斜率接近0，责任就越传越小；前面的权重几乎不动，学习变慢，这叫梯度消失。",
          "ReLU一边是平的（负数全0），另一边是直线（正数原样）；它也会有自己的问题，比如某些神经元可能一直输出0（常说的“死神经元”）。",
          "本课程统一使用sigmoid，因为输出0~1、好解释；不是说ReLU不好，也不是说sigmoid总是最好。",
          "记住：激活函数让网络能拐弯；斜率太小，会拖慢反向传播。第18课会具体讲梯度。"
        ],
        "note": "ReLU：负数变0、正数原样；sigmoid两端太平，梯度会变小。",
        "tip": "看到“梯度消失”，先想到“曲线的斜率太小”。"
      },
      {
        "t": "记住：没有开关，多层白搭",
        "p": [
          "乘加决定怎么组合，开关决定能不能拐弯。",
          "没有开关，隐藏层只是多了一层加法。",
          "有了开关，小组才能组合出复杂判断。"
        ],
        "tip": "下一课，看错题怎么扣分。",
        "note": "非线性，是神经网络有本事的关键。"
      }
    ]
  },
  "walk": {
    "lead": "这段程序把 z 从 -4 到 4 取五个值，看看 sigmoid 把每个 z 变成什么。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include <cmath>                    // 使用 exp，需要这个头文件\n\nusing namespace std;                // 直接写 cout、setprecision\n\ndouble sigmoid(double z)            // sigmoid 函数\n{\n    return 1.0 / (1.0 + exp(-z));   // 1 / (1 + e 的 -z 次方)\n}\n\nint main(void)                      // 主函数：打印几个 z 的 sigmoid 值\n{\n    double z;                       // z 是 sigmoid 的输入\n    for (z = -4.0; z <= 4.0; z += 2.0) // 从 -4 到 4，每次加 2\n        cout << \"z = \" << fixed << setprecision(1) << z // 打印 z，保留 1 位\n             << \"  ->  \" << setprecision(4) << sigmoid(z) << endl; // 打印输出，保留 4 位\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序把 z 从 -4 到 4 取五个值，看看 sigmoid 的输出。"
      },
      {
        "t": "sigmoid 的定义",
        "code": "double sigmoid(double z)            // sigmoid 函数\n{\n    return 1.0 / (1.0 + exp(-z));   // 1 / (1 + e 的 -z 次方)\n}",
        "note": "z 越大，输出越接近 1；z 越小，输出越接近 0。",
        "tip": "这是数学公式直接翻译成 C。"
      },
      {
        "t": "z 从 -4 走到 4",
        "code": "    for (z = -4.0; z <= 4.0; z += 2.0) // 从 -4 到 4，每次加 2",
        "note": "每次加 2，所以会算 -4、-2、0、2、4。"
      },
      {
        "t": "打印输入和输出",
        "code": "        cout << \"z = \" << fixed << setprecision(1) << z // 打印 z，保留 1 位\n             << \"  ->  \" << setprecision(4) << sigmoid(z) << endl; // 打印输出，保留 4 位",
        "note": "左边是 z，右边是过开关后的值。",
        "tip": "注意 z 是输入，输出永远在 0 到 1 之间。"
      }
    ]
  },
  "tf": [
    {
      "q": "没有激活函数时，多层线性网络叠起来仍然等价于一层线性网络。",
      "a": true,
      "why": "线性变换的复合还是线性变换。"
    },
    {
      "q": "sigmoid 的输出可以大于 1。",
      "a": false,
      "why": "sigmoid 的值域是 (0,1)，不会超过 1。"
    },
    {
      "q": "z 很大时，sigmoid 的输出接近 1。",
      "a": true,
      "why": "e^-z 趋于 0，分母趋于 1。"
    },
    {
      "q": "激活函数的主要作用，是给网络增加非线性。",
      "a": true,
      "why": "它能弯曲，网络才能表示复杂关系。"
    },
    {
      "q": "sigmoid 两端曲线很陡，所以输入再大也能学得很快。",
      "a": false,
      "why": "两端曲线很平，梯度很小，学得慢，甚至梯度消失。"
    },
    {
      "q": "ReLU 也是一种激活函数。",
      "a": true,
      "why": "ReLU 把负数变 0，正数不变，是常用激活函数。"
    }
  ],
  "mc": [
    {
      "q": "一个网络的每一层都只做乘加，没有激活函数，它能画出弯曲的分界线吗？",
      "opts": [
        "能，层数多就能",
        "不能，合起来还是一条直线",
        "能，只要数据多"
      ],
      "a": 1,
      "why": "没有非线性，多层等于一层线性模型。"
    },
    {
      "q": "网络输出 0.97，最合理的解释是？",
      "opts": [
        "网络出错了",
        "网络拿不准",
        "网络非常确定这是好棋"
      ],
      "a": 2,
      "why": "sigmoid 输出越接近 1，表示越确信。"
    },
    {
      "q": "sigmoid 在 z 特别大时，会发生什么？",
      "opts": [
        "输出接近 1，但曲线变平",
        "输出猛增，超过 1",
        "输出变成负数"
      ],
      "a": 0,
      "why": "输出接近 1，斜率接近 0。"
    },
    {
      "q": "为什么本课程用 sigmoid 当输出层的激活函数？",
      "opts": [
        "因为它算得最快",
        "因为输出能解释成“像好棋的程度”",
        "因为它是线性的"
      ],
      "a": 1,
      "why": "0~1 的输出很适合表示“是不是好棋”的把握。"
    },
    {
      "q": "sigmoid 两端太平，训练时会带来什么问题？",
      "opts": [
        "输入变少",
        "输出超过 1",
        "梯度很小，权重更新很慢"
      ],
      "a": 2,
      "why": "曲线太平，斜率小，误差传回去变小。"
    },
    {
      "q": "下面哪一句最准确？",
      "opts": [
        "激活函数让网络能拐弯",
        "激活函数让棋盘变成 15×15",
        "激活函数只负责打印"
      ],
      "a": 0,
      "why": "非线性让网络能表示复杂形状。"
    }
  ],
  "fill": [
    {
      "ask": "sigmoid 的定义",
      "code": "return 1.0 / (1.0 + ____(-z));",
      "answers": [
        "exp"
      ],
      "hint": "自然指数函数"
    },
    {
      "ask": "z 从 -4 开始，每次加 2",
      "code": "for (z = -4.0; z <= 4.0; z += ____)",
      "answers": [
        "2.0",
        "2"
      ],
      "hint": "每次加 2"
    },
    {
      "ask": "打印 z 和 sigmoid(z)",
      "code": "cout << \"z = \" << z << \"  ->  \" << ____(z) << endl;",
      "answers": [
        "sigmoid"
      ],
      "hint": "调用激活函数"
    },
    {
      "ask": "z 从哪个数开始",
      "code": "for (z = ____; z <= 4.0; z += 2.0)",
      "answers": [
        "-4.0",
        "-4"
      ],
      "hint": "最小值是 -4"
    },
    {
      "ask": "打印左边的 z",
      "code": "cout << \"z = \" << ____ << \"  ->  \" << sigmoid(z) << endl;",
      "answers": [
        "z"
      ],
      "hint": "当前输入"
    },
    {
      "ask": "sigmoid 的返回类型",
      "code": "____ sigmoid(double z)",
      "answers": [
        "double"
      ],
      "hint": "返回小数"
    }
  ],
  "program": {
    "title": "看 sigmoid 把 -4 到 4 变成什么",
    "note": "右侧可以拖动滑块，看 z 变大变小的时候，输出怎样在 0 和 1 之间变化。",
    "scene": "activation",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision\n#include <cmath>                    // 使用 exp，需要这个头文件\n\nusing namespace std;                // 直接写 cout、setprecision\n\ndouble sigmoid(double z)            // sigmoid 函数\n{\n    return 1.0 / (1.0 + exp(-z));   // 1 / (1 + e 的 -z 次方)\n}\n\nint main(void)                      // 主函数：打印几个 z 的 sigmoid 值\n{\n    double z;                       // z 是 sigmoid 的输入\n    for (z = -4.0; z <= 4.0; z += 2.0) // 从 -4 到 4，每次加 2\n        cout << \"z = \" << fixed << setprecision(1) << z // 打印 z，保留 1 位\n             << \"  ->  \" << setprecision(4) << sigmoid(z) << endl; // 打印输出，保留 4 位\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
