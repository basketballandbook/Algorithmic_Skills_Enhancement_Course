/* 第 4 课 · C 基础：地址、结构体、文件 — 功能主线版 */
(function () {
  window.LESSON_04 = {
  "id": "L04",
  "no": "第 4 课",
  "title": "C 基础：地址、结构体、文件",
  "desc": "&r / *out / struct / ofstream",
  "animal": "chick",
  "teach": {
    "pages": [
      {
        "t": "地址：找到变量住在哪里",
        "p": [
          "变量在内存里有一个位置，这个位置就是地址。",
          "写 <code>&amp;r</code>，表示“r 的地址”。",
          "<code>int *out_r</code> 表示 out_r 是一个指针，里面装的是地址；<code>*out_r</code> 才是“顺着地址找到那个变量”。"
        ],
        "demo": "<svg viewBox=\"0 0 320 110\">\n            <rect x=\"38\" y=\"22\" width=\"90\" height=\"62\" rx=\"12\" fill=\"#fffdf6\" stroke=\"#e2eedb\" stroke-width=\"2\"/>\n            <text x=\"83\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#78907c\">int r</text>\n            <text x=\"83\" y=\"72\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"900\" fill=\"#3f6b4a\">?</text>\n            <text x=\"83\" y=\"98\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"800\" fill=\"#9aad9b\">地址 &amp;r</text>\n            <rect x=\"192\" y=\"22\" width=\"90\" height=\"62\" rx=\"12\" fill=\"#eaf4ff\" stroke=\"#b8d7f5\" stroke-width=\"2\"/>\n            <text x=\"237\" y=\"44\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#1b5e9e\">函数</text>\n            <text x=\"237\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#1b5e9e\">拿着地址来</text>\n            <path d=\"M128 54 H184\" stroke=\"#4a9fdf\" stroke-width=\"2.5\" marker-end=\"url(#a20)\"/>\n            <defs><marker id=\"a20\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 Z\" fill=\"#4a9fdf\"/></marker></defs>\n          </svg>",
        "note": "<code>&amp;</code> 取地址，<code>*</code> 顺着地址找。",
        "tip": "地址就像门牌号，指针就是记着门牌号的小纸条。"
      },
      {
        "t": "传值改副本，传地址改原来的",
        "p": [
          "只把 r 的值传进函数，函数改的是副本，主函数里的 r 不会变。",
          "把 <code>&amp;r</code> 传进去，函数用 <code>*out_r</code> 就能直接改主函数里的 r。",
          "课程里的 <code>heuristic_move(board, player, &amp;r, &amp;c)</code> 就是这样带回两个坐标的。"
        ],
        "demo": "<svg viewBox=\"0 0 320 104\">\n            <rect x=\"20\" y=\"18\" width=\"280\" height=\"66\" rx=\"12\" fill=\"#fff8dc\" stroke=\"#f0c93c\" stroke-width=\"2\"/>\n            <text x=\"40\" y=\"44\" font-size=\"12\" font-family=\"Consolas,monospace\" font-weight=\"800\" fill=\"#8a6a00\">int pick(int *out_r, int *out_c)</text>\n            <text x=\"40\" y=\"68\" font-size=\"12\" font-family=\"Consolas,monospace\" font-weight=\"800\" fill=\"#8a6a00\">*out_r = 7;  *out_c = 8;</text>\n          </svg>",
        "note": "函数想改外面的变量，就要拿到地址。",
        "tip": "一个函数想带回两个结果，就用两个指针。"
      },
      {
        "t": "结构体：一条样本装在一起",
        "p": [
          "一条训练样本有 16 个特征和 1 个标签。",
          "用 <code>struct Sample { double x[16]; int label; };</code> 把它们打包。",
          "取成员时写 <code>s.x[0]</code>、<code>s.label</code>。",
          "本课程用的是 C++，所以写成 <code>struct Sample { ... };</code> 后，后面直接写 <code>Sample s;</code> 就行。"
        ],
        "note": "结构体 = 自己定义的“组合数据类型”。",
        "tip": "打乱时交换整个 Sample，特征和标签就不会错位。"
      },
      {
        "t": "文件：写进去，再读出来",
        "p": [
          "用文件之前先写 <code>#include &lt;fstream&gt;</code>。",
          "看个最小例子：把 7 和 8 写进 <code>data/demo.txt</code>，再读回来。",
          "写文件用 <code>ofstream</code> 和 <code>out &lt;&lt;</code>；读文件用 <code>ifstream</code> 和 <code>in &gt;&gt;</code>。",
          "用完调用 <code>close()</code>；打开失败时 <code>if (!out)</code> 为真。"
        ],
        "note": "写进去什么，读出来就是什么。",
        "tip": "写和读的顺序要一致：先写 7 再写 8，就先读 a 再读 b。",
        "demo": "<pre>ofstream out(\"data/demo.txt\");   // 准备写\nout &lt;&lt; 7 &lt;&lt; \" \" &lt;&lt; 8 &lt;&lt; \"\\n\";    // 写两个数\nout.close();                     // 关文件\n\nifstream in(\"data/demo.txt\");    // 准备读\nint a, b;\nin &gt;&gt; a &gt;&gt; b;                    // 按顺序读回\nin.close();                      // 关文件\ncout &lt;&lt; a &lt;&lt; \" \" &lt;&lt; b &lt;&lt; \"\\n\";   // 输出 7 8\n</pre>"
      },
      {
        "t": "这三样工具在课程里怎么用",
        "p": [
          "规则算法选点：用地址把行号、列号带回来。",
          "训练数据：用 Sample 把 16 个特征和标签绑在一起。",
          "数据文件：用 ofstream 写，用 ifstream 读。"
        ],
        "tip": "以后看到它们，就知道是在搬数据。",
        "note": "这三样不是神经网络，是 C++ 的工具。"
      },
      {
        "t": "读代码时先看数据怎么搬",
        "p": [
          "看到 <code>&amp;r</code>：有人要把地址交给函数。",
          "看到 <code>s.x[i]</code>：在取结构体里的第 i 个特征。",
          "看到 <code>in &gt;&gt; n</code>：从文件里读一个数，存进 n。"
        ],
        "tip": "数据怎么进、怎么出，读代码就顺了。",
        "note": "先看“这一行在搬什么数据”，再看算法。"
      }
    ]
  },
  "walk": {
    "lead": "这段程序用地址带回两个坐标，用 Sample 装一条样本，再把它写进文件。",
    "steps": [
      {
        "t": "先看整段程序",
        "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <fstream>                  // 使用 ofstream，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision，需要这个头文件\n\nusing namespace std;                // 直接写 cout、ofstream、setprecision\n\nstruct Sample {                    // 一条样本的结构体\n    double x[16];                   // 16 个特征\n    int label;                      // 1 个标签\n};\n\nint pick(int *out_r, int *out_c)    // 通过地址，把两个结果写回去\n{\n    *out_r = 7;                     // 把 7 写到 out_r 指向的变量里\n    *out_c = 8;                     // 把 8 写到 out_c 指向的变量里\n    return 1;                       // 返回 1，表示选好了\n}\n\nint main(void)                      // 主函数：把地址、结构体、文件串起来\n{\n    Sample s;                       // 一个 Sample 结构体变量\n    int r = 0, c = 0, i;            // r、c 用来接结果，i 是循环变量\n\n    for (i = 0; i < 16; i++)        // 先把 16 个特征都写成 0\n        s.x[i] = 0.0;               // s.x[i] 是结构体里的第 i 个特征\n    s.x[0] = 0.8;                   // 第 1 个特征写成 0.8\n    s.x[1] = 1.0;                   // 第 2 个特征写成 1.0\n    s.label = 1;                    // 这条样本的标签是 1\n\n    pick(&r, &c);                   // 把 r、c 的地址交给 pick\n    cout << \"picked (\" << r << \",\" << c << \")\" << endl; // 打印函数写回来的结果\n\n    ofstream out(\"data/one_sample.txt\"); // 打开文件，准备写入\n    if (!out) {                     // 文件打不开\n        cout << \"cannot open file\" << endl; // 打印错误信息\n        return 1;                   // 程序出错退出\n    }\n    out << fixed << setprecision(1); // 后面的小数都保留 1 位\n    out << 1 << \"\\n\";              // 第一行：一共 1 条样本\n    for (i = 0; i < 16; i++)        // 写 16 个特征\n        out << s.x[i] << \" \";       // 每个特征后面空一格\n    out << s.label << \"\\n\";        // 写标签并换行\n    out.close();                    // 关闭文件\n    return 0;                       // 程序正常结束\n}",
        "note": "这段程序演示三件事：地址传参、结构体、写文件。"
      },
      {
        "t": "地址传参：pick",
        "code": "int pick(int *out_r, int *out_c)    // 通过地址，把两个结果写回去\n{\n    *out_r = 7;                     // 把 7 写到 out_r 指向的变量里\n    *out_c = 8;                     // 把 8 写到 out_c 指向的变量里\n    return 1;                       // 返回 1，表示选好了\n}",
        "note": "<code>pick</code> 用两个指针，把 7 和 8 写回 main 里的变量。"
      },
      {
        "t": "结构体：Sample",
        "code": "    Sample s;                       // 一个 Sample 结构体变量\n    int r = 0, c = 0, i;            // r、c 用来接结果，i 是循环变量\n\n    for (i = 0; i < 16; i++)        // 先把 16 个特征都写成 0\n        s.x[i] = 0.0;               // s.x[i] 是结构体里的第 i 个特征\n    s.x[0] = 0.8;                   // 第 1 个特征写成 0.8\n    s.x[1] = 1.0;                   // 第 2 个特征写成 1.0\n    s.label = 1;                    // 这条样本的标签是 1",
        "note": "<code>Sample</code> 把 16 个特征和 1 个标签装在一起。"
      },
      {
        "t": "写文件四步",
        "code": "    ofstream out(\"data/one_sample.txt\"); // 打开文件，准备写入\n    if (!out) {                     // 文件打不开\n        cout << \"cannot open file\" << endl; // 打印错误信息\n        return 1;                   // 程序出错退出\n    }\n    out << fixed << setprecision(1); // 后面的小数都保留 1 位\n    out << 1 << \"\\n\";              // 第一行：一共 1 条样本\n    for (i = 0; i < 16; i++)        // 写 16 个特征\n        out << s.x[i] << \" \";       // 每个特征后面空一格\n    out << s.label << \"\\n\";        // 写标签并换行\n    out.close();                    // 关闭文件",
        "note": "写文件先写数量，再写 16 个数，最后写标签。"
      }
    ]
  },
  "tf": [
    {
      "q": "<code>&amp;r</code> 表示变量 r 的地址。",
      "a": true,
      "why": "& 是取地址运算符。"
    },
    {
      "q": "函数用 <code>*out_r = 7</code>，改的是主函数里 r 的值。",
      "a": true,
      "why": "out_r 指向 r，*out_r 就是 r 本身。"
    },
    {
      "q": "<code>struct Sample { ... };</code> 定义了一个叫 Sample 的结构体类型。",
      "a": true,
      "why": "struct 后面直接写名字，就能在 C++ 里用 Sample 当类型名。"
    },
    {
      "q": "取结构体变量 s 的标签，要写成 <code>s->label</code>。",
      "a": false,
      "why": "普通结构体变量用点号，写 s.label；指针才用 ->。"
    },
    {
      "q": "<code>ofstream out(\"文件名\")</code> 打开失败时，<code>if (!out)</code> 为真。",
      "a": true,
      "why": "流对象可以直接当条件判断，打不开就是 false。"
    },
    {
      "q": "文件写完后不调用 <code>out.close()</code> 也没关系。",
      "a": false,
      "why": "不关闭文件，最后的数据可能没写进磁盘。"
    }
  ],
  "mc": [
    {
      "q": "函数想同时带回行号和列号，最合适的参数是？",
      "opts": [
        "int r, int c",
        "float r, float c",
        "int *out_r, int *out_c"
      ],
      "a": 2,
      "why": "传地址才能把两个结果都写回主函数。"
    },
    {
      "q": "<code>Sample s;</code> 之后，s.x[3] 是什么？",
      "opts": [
        "结构体 s 的第 3 个特征",
        "s 的标签",
        "s 的地址"
      ],
      "a": 0,
      "why": "x 是结构体里的特征数组。"
    },
    {
      "q": "要读一个文件，应该用哪个对象？",
      "opts": [
        "ofstream",
        "ifstream",
        "ostream"
      ],
      "a": 1,
      "why": "ifstream 是输入文件流，用来读文件。"
    },
    {
      "q": "<code>out &lt;&lt; s.label</code> 是在？",
      "opts": [
        "从文件读标签",
        "打印到屏幕",
        "把标签写进文件"
      ],
      "a": 2,
      "why": "out 是文件流，<< 会把标签写进文件。"
    },
    {
      "q": "为什么主函数里 <code>r</code> 初始是 0，调用 pick 后变成了 7？",
      "opts": [
        "因为传入的是 r 的地址，函数通过地址改了 r",
        "因为传入的是 r 的值",
        "因为函数自动改所有变量"
      ],
      "a": 0,
      "why": "地址让函数能改到原来的变量。"
    },
    {
      "q": "课程里的 <code>train_set[i] = all[i]</code> 为什么能整条复制？",
      "opts": [
        "因为数组会自动相加",
        "因为 Sample 是结构体，赋值会复制全部成员",
        "因为文件会自动保存"
      ],
      "a": 1,
      "why": "结构体可以整体赋值。"
    }
  ],
  "fill": [
    {
      "ask": "把 r 的地址交给函数",
      "code": "pick(&____, &c);",
      "answers": [
        "r"
      ],
      "hint": "变量 r 的地址"
    },
    {
      "ask": "函数通过地址写入结果",
      "code": "*out_r = ____;",
      "answers": [
        "7"
      ],
      "hint": "行号是 7"
    },
    {
      "ask": "定义结构体名字 Sample",
      "code": "struct ____ {",
      "answers": [
        "Sample"
      ],
      "hint": "结构体名写在 struct 后面"
    },
    {
      "ask": "访问结构体 s 的第 0 个特征",
      "code": "s.____[0] = 0.8;",
      "answers": [
        "x"
      ],
      "hint": "特征数组叫 x"
    },
    {
      "ask": "打开一个写入文件的对象",
      "code": "____ out(\"data/one_sample.txt\");",
      "answers": [
        "ofstream"
      ],
      "hint": "输出文件流"
    },
    {
      "ask": "关闭文件",
      "code": "out.____();",
      "answers": [
        "close"
      ],
      "hint": "流的关闭函数"
    }
  ],
  "program": {
    "title": "地址写回 7 和 8，结构体装样本，文件保存一条数据",
    "note": "右侧先看地址怎样写回结果，再看结构体和文件。",
    "scene": "c_pointer",
    "code": "#include <iostream>                 // 使用 cout，需要这个头文件\n#include <fstream>                  // 使用 ofstream，需要这个头文件\n#include <iomanip>                  // 使用 fixed、setprecision，需要这个头文件\n\nusing namespace std;                // 直接写 cout、ofstream、setprecision\n\nstruct Sample {                    // 一条样本的结构体\n    double x[16];                   // 16 个特征\n    int label;                      // 1 个标签\n};\n\nint pick(int *out_r, int *out_c)    // 通过地址，把两个结果写回去\n{\n    *out_r = 7;                     // 把 7 写到 out_r 指向的变量里\n    *out_c = 8;                     // 把 8 写到 out_c 指向的变量里\n    return 1;                       // 返回 1，表示选好了\n}\n\nint main(void)                      // 主函数：把地址、结构体、文件串起来\n{\n    Sample s;                       // 一个 Sample 结构体变量\n    int r = 0, c = 0, i;            // r、c 用来接结果，i 是循环变量\n\n    for (i = 0; i < 16; i++)        // 先把 16 个特征都写成 0\n        s.x[i] = 0.0;               // s.x[i] 是结构体里的第 i 个特征\n    s.x[0] = 0.8;                   // 第 1 个特征写成 0.8\n    s.x[1] = 1.0;                   // 第 2 个特征写成 1.0\n    s.label = 1;                    // 这条样本的标签是 1\n\n    pick(&r, &c);                   // 把 r、c 的地址交给 pick\n    cout << \"picked (\" << r << \",\" << c << \")\" << endl; // 打印函数写回来的结果\n\n    ofstream out(\"data/one_sample.txt\"); // 打开文件，准备写入\n    if (!out) {                     // 文件打不开\n        cout << \"cannot open file\" << endl; // 打印错误信息\n        return 1;                   // 程序出错退出\n    }\n    out << fixed << setprecision(1); // 后面的小数都保留 1 位\n    out << 1 << \"\\n\";              // 第一行：一共 1 条样本\n    for (i = 0; i < 16; i++)        // 写 16 个特征\n        out << s.x[i] << \" \";       // 每个特征后面空一格\n    out << s.label << \"\\n\";        // 写标签并换行\n    out.close();                    // 关闭文件\n    return 0;                       // 程序正常结束\n}"
  }
};
})();
