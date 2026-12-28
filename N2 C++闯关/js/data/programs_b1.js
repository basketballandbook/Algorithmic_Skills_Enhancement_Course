/* 第 2–4 课的程序演示 */
window.PROGRAMS_B1 = {

  /* ===================== 第 02 课　语句、分号与代码块 ===================== */
  L02: [

  {
    title: '分号要半角',
    note: '第 6 行末尾的分号，换成中文输入法再打一次，点「执行」看看。',
    allowError: true,
    lines: [
      { c: '#include <iostream>', note: '把工具箱打开，cout 才有定义' },
      { c: 'using namespace std;', note: '免写 std::，这一句自己带分号' },
      { c: '', note: '' },
      { c: 'int main()', note: '程序从这里开始跑' },
      { c: '{', note: '函数体开始' },
      { v: 'semi' },
      { c: '    return 0;', note: '交报告，0 表示一切正常' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      semi: {
        label: '第 6 行的分号怎么打？',
        options: [
          { c: '    cout << "hi" << endl;', note: '英文半角分号，这句到此结束' },
          { c: '    cout << "hi" << endl；', note: '中文全角分号，编译器不认这个符号' }
        ]
      }
    }
  },

  {
    title: '花括号成对',
    note: '第 6 行想开一个小块。把末尾那个右花括号去掉，再点「执行」。',
    allowError: true,
    lines: [
      { c: '#include <iostream>', note: '把工具箱打开' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: 'main 这个块从这里开始' },
      { v: 'blk' },
      { c: '    cout << "块外面" << endl;', note: '这句在块外面，照样执行' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: 'main 这个块结束' }
    ],
    variants: {
      blk: {
        label: '第 6 行怎么写？',
        options: [
          { c: '    { cout << "块里面" << endl; }', note: '左右花括号都在，块是完整的' },
          { c: '    { cout << "块里面" << endl;', note: '少了右花括号，后面的都被卷进块里' }
        ]
      }
    }
  },

  {
    title: '一行两句',
    note: '一行里能不能写两条语句？换个写法，看 a 最后是几。',
    lines: [
      { c: '#include <iostream>', note: '把工具箱打开' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { v: 'two' },
      { c: '    cout << "a = " << a << endl;', note: '把 a 现在是多少打出来' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      two: {
        label: '第 6 行怎么写？',
        options: [
          { c: '    int a = 1; a = a + 1;', note: '分号把一行切成两条语句，两条都执行' },
          { c: '    int a = 1;', note: '只写了第一条，a 没有再加 1' }
        ]
      }
    }
  },

  {
    title: '分号断句',
    note: '分号决定一句在哪结束，换行不算。第 6 行末尾加不加分号，a 就不一样。',
    lines: [
      { c: '#include <iostream>', note: '把工具箱打开' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { v: 'line1' },
      { c: '        + 3;', note: '这一行算不算上一句，看上一行末尾' },
      { c: '    cout << "a = " << a << endl;', note: '输出 a 最后的结果' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      line1: {
        label: '第 6 行末尾要不要分号？',
        options: [
          { c: '    int a = 1 + 2', note: '还没写分号，这句话没说完' },
          { c: '    int a = 1 + 2;', note: '有分号，这句话到此为止' }
        ]
      }
    }
  },

  {
    title: '块里块外',
    note: '内层块里能用外层的 a 吗？两个选项都点一遍，看输出的数。',
    lines: [
      { c: '#include <iostream>', note: '把工具箱打开' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: 'main 的块开始' },
      { c: '    int a = 5;', note: '外层块里的变量' },
      { c: '    {', note: '内层块开始，往里再缩一层' },
      { c: '        int b = 6;', note: '内层块自己的变量' },
      { v: 'show' },
      { c: '    }', note: '内层块结束，回到外层' },
      { c: '    cout << "外层 a = " << a << endl;', note: 'a 一直活到 main 结束' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: 'main 的块结束' }
    ],
    variants: {
      show: {
        label: '内层块里输出什么？',
        options: [
          { c: '        cout << "内层 a + b = " << a + b << endl;', note: '内层能直接用外层的 a' },
          { c: '        cout << "内层 b = " << b << endl;', note: '只用内层自己的 b' }
        ]
      }
    }
  }

  ],

  /* ======================= 第 03 课　注释与 #include ======================= */
  L03: [

  {
    title: '注释掉一行',
    note: '第 7 行前面加不加 //，输出的行数不一样。',
    lines: [
      { c: '#include <iostream>', note: '把工具箱打开' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    cout << "第一行" << endl;', note: '这句照常输出' },
      { v: 'mid' },
      { c: '    cout << "第三行" << endl;', note: '这句也照常输出' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      mid: {
        label: '第 7 行怎么写？',
        options: [
          { c: '    cout << "第二行" << endl;', note: '没注释，中间这行会出现在屏幕上' },
          { c: '    // cout << "第二行" << endl;', note: '开头加了 //，这一整行都不执行' }
        ]
      }
    }
  },

  {
    title: '多行注释',
    note: '多行注释要开头和收尾配成对。抽掉收尾看看会怎样。',
    allowError: true,
    lines: [
      { c: '#include <iostream>', note: '把工具箱打开' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    /*', note: '多行注释从这里开始' },
      { c: '    这段说明占了两行', note: '注释里的字，编译器全都跳过' },
      { c: '    隔多少行都没关系', note: '一直注释到收尾符号为止' },
      { c: '    */', note: '多行注释在这里收尾' },
      { v: 'tail' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      tail: {
        label: '第 10 行怎么写？',
        options: [
          { c: '    cout << "注释之后照常跑" << endl;', note: '注释收尾了，这句能正常执行' },
          { c: '    /* 这段说明忘了收尾', note: '又开了一个注释，却没有收尾' }
        ]
      }
    }
  },

  {
    title: '没打开工具箱',
    note: '把第 1 行注释掉，cout 就没人给它下定义了。',
    allowError: true,
    lines: [
      { v: 'inc' },
      { c: 'using namespace std;', note: '这句只免写前缀，它不提供 cout' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口还在' },
      { c: '{', note: '函数体开始' },
      { c: '    cout << "hi" << endl;', note: '想说话，可没人告诉它 cout 是什么' },
      { c: '    return 0;', note: '根本走不到这一行' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      inc: {
        label: '第 1 行要不要工具箱？',
        options: [
          { c: '#include <iostream>', note: '把声明抄进来，cout 才认识' },
          { c: '// #include <iostream>', note: '注释掉等于没写，右边会报错' }
        ]
      }
    }
  },

  {
    title: '引号里的 //',
    note: '同样是 http://，在引号里和在引号外，命运完全不同。',
    lines: [
      { c: '#include <iostream>', note: '把工具箱打开' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { v: 'url' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      url: {
        label: '第 6 行怎么写？',
        options: [
          { c: '    cout << "http://example.com" << endl;', note: '网址在引号里，// 只是普通内容' },
          { c: '    cout << "http:"; // example.com << endl;', note: '分号后面才是 //，后半句被吞掉了' }
        ]
      }
    }
  },

  {
    title: '两个头文件',
    note: 'iostream 管 cout，cmath 管 sqrt。抽掉一个试试。',
    allowError: true,
    lines: [
      { v: 'incs' },
      { c: '#include <cmath>', note: 'sqrt 住在这个文件里' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    cout << "16 的平方根 = " << sqrt(16.0) << endl;', note: 'sqrt 算平方根，结果是 4' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      incs: {
        label: '第 1 行要哪个头文件？',
        options: [
          { c: '#include <iostream>', note: 'cout 住在这里，两个都得抄' },
          { c: '// #include <iostream>', note: '注释掉：只剩 cmath，cout 又没人认了' }
        ]
      }
    }
  }

  ],

  /* ===================== 第 04 课　cout 输出与链式写法 ===================== */
  L04: [

  {
    title: '换行靠 endl',
    note: '第一行末尾加不加 endl，第二行站的位置就不一样。',
    lines: [
      { c: '#include <iostream>', note: '把工具箱打开' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { v: 'e1' },
      { c: '    cout << "第二行" << endl;', note: '这句带 endl，自己会换行' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      e1: {
        label: '第 6 行怎么写？',
        options: [
          { c: '    cout << "第一行" << endl;', note: '有 endl，光标挪到下一行' },
          { c: '    cout << "第一行";', note: '没 endl，光标留在原地不走' }
        ]
      }
    }
  },

  {
    title: '中间加什么',
    note: '两个数自己挤在一起了。中间塞点东西，看三种效果的差别。',
    lines: [
      { c: '#include <iostream>', note: '把工具箱打开' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = 3, b = 5;', note: '两个变量：a 是 3，b 是 5' },
      { v: 'sep' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      sep: {
        label: '中间塞什么？',
        options: [
          { c: '    cout << a << " " << b << endl;', note: '双引号里一个空格，宽一格' },
          { c: "    cout << a << '\\t' << b << endl;", note: '单引号里一个制表符，宽一大格' },
          { c: '    cout << a << "," << b << endl;', note: '塞一个逗号进去' }
        ]
      }
    }
  },

  {
    title: '引号里外',
    note: '同一个 7 / 2，放进引号里和放在引号外，结果不一样。',
    lines: [
      { c: '#include <iostream>', note: '把工具箱打开' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { v: 'q' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      q: {
        label: '第 6 行怎么写？',
        options: [
          { c: '    cout << "7 / 2" << endl;', note: '在引号里：原样吐出 7 / 2' },
          { c: '    cout << 7 / 2 << endl;', note: '在引号外：先算出来再输出' },
          { c: '    cout << "7 / 2 = " << 7 / 2 << endl;', note: '一半一半：先吐字，再吐算好的数' }
        ]
      }
    }
  },

  {
    title: '方向写反',
    note: '第 6 行的箭头如果反了会怎样？两个选项都点一遍。',
    allowError: true,
    lines: [
      { c: '#include <iostream>', note: '把工具箱打开' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { v: 'dir' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      dir: {
        label: '第 6 行用哪个箭头？',
        options: [
          { c: '    cout << "数据往屏幕流" << endl;', note: '<< 是往 cout 这边挤出去' },
          { c: '    cout >> "数据往屏幕流" << endl;', note: '方向反了，cout 不吃 >>' }
        ]
      }
    }
  },

  {
    title: 'endl 进引号',
    note: '把 endl 写进引号，它就变成四个字母，不再换行了。',
    lines: [
      { c: '#include <iostream>', note: '把工具箱打开' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    cout << "上面" << endl;', note: '先输出一行，光标到下一行' },
      { v: 'mid' },
      { c: '    cout << "下面" << endl;', note: '这句照常输出' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      mid: {
        label: '第 7 行怎么写？',
        options: [
          { c: '    cout << endl;', note: 'endl 在引号外，真的换了个行' },
          { c: '    cout << "endl";', note: 'endl 进了引号，只是四个字母' }
        ]
      }
    }
  }

  ]

};
