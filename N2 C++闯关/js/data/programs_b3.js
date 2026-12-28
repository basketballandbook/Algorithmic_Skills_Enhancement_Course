/* 第 10–13 课的程序演示 */
window.PROGRAMS_B3 = {

  /* ================= 第 10 课　自增自减：前缀与后缀 ================= */
  L10: [

  {
    title: '先交旧值',
    note: '第 7 行换成 ++x 试试，右边第一行会变，但 x 最后都是 4。',
    lines: [
      { c: '#include <iostream>', note: '把工具箱打开，cout 和 endl 才有定义' },
      { c: 'using namespace std;', note: '后面直接写 cout，不用写 std::cout' },
      { c: '', note: '' },
      { c: 'int main()', note: '程序从这里开始跑' },
      { c: '{', note: '函数体开始' },
      { c: '    int x = 3;', note: '定义 x，先往里放 3' },
      { v: 'post' },
      { c: '    cout << "x = " << x << endl;', note: '不管上面选哪种，走到这里 x 都是 4' },
      { c: '    return 0;', note: '交报告，0 表示一切正常' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      post: {
        label: '第 7 行用哪种？',
        options: [
          { c: '    cout << x++ << endl;', note: '后缀：先把旧值 3 交出去，x 才变 4' },
          { c: '    cout << ++x << endl;', note: '前缀：x 先变成 4，再把这个 4 交出去' }
        ]
      }
    }
  },

  {
    title: '接进新变量',
    note: '同样都是 2，交给 b 的时候，前缀后缀给出的数不一样。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = 2;', note: 'a 先放进 2' },
      { v: 'inc' },
      { c: '    cout << "a = " << a << endl;', note: '两种写法的 a 最后都是 3' },
      { c: '    cout << "b = " << b << endl;', note: '差别全在 b 身上：接的是 3 还是 2' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      inc: {
        label: '第 7 行怎么写？',
        options: [
          { c: '    int b = ++a;', note: '前缀：a 先变 3，b 拿到 3' },
          { c: '    int b = a++;', note: '后缀：b 先拿旧值 2，a 再变 3' }
        ]
      }
    }
  },

  {
    title: '自减也一样',
    note: '把两个减号换一换，右边第一行就从 6 变成 5。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int x = 6;', note: 'x 先放进 6' },
      { v: 'dec' },
      { c: '    cout << x << endl;', note: '两条路走到这里，x 都已经是 5' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      dec: {
        label: '第 7 行用哪种？',
        options: [
          { c: '    cout << x-- << endl;', note: '后缀：6 先出去，然后 x 才变 5' },
          { c: '    cout << --x << endl;', note: '前缀：x 先变 5，输出的就是 5' }
        ]
      }
    }
  },

  {
    title: '塞进算式里',
    note: '自增躲进减法里，先交旧值还是先加，a 会差 1。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int x = 7, y = 8;', note: 'x 是 7，y 是 8' },
      { v: 'expr' },
      { c: '    cout << "a = " << a << endl;', note: '先看算出来的差' },
      { c: '    cout << "x = " << x << endl;', note: 'x 最后都是 8，只有 a 变了' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      expr: {
        label: '第 7 行怎么写？',
        options: [
          { c: '    int a = y - (x++);', note: 'x++ 交的是旧值 7：8 - 7 = 1' },
          { c: '    int a = y - (++x);', note: '++x 先把 x 变 8：8 - 8 = 0' }
        ]
      }
    }
  },

  {
    title: '单独一句最省心',
    note: '自增单独成句时写前面写后面一样，塞进 cout 才露出差别。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int x = 3;', note: 'x 先放进 3' },
      { v: 'alone' },
      { c: '    cout << x << endl;', note: '不管上面怎么加，x 到这里都是 4' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      alone: {
        label: '第 7 行怎么写？',
        options: [
          { c: '    x++;', note: '单独一句：加完就完事，没人接它的值' },
          { c: '    cout << x++ << endl;', note: '塞进输出：旧值 3 也被打出来了' }
        ]
      }
    }
  }

  ],

  /* ================= 第 11 课　复合赋值运算符 ================= */
  L11: [

  {
    title: '五个挑着用',
    note: '第 9 行换一个符号，右边第二个数就跟着变。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = 10;', note: 'a 先放进 10' },
      { c: '    a += 5;', note: '等价于 a = a + 5，a 变成 15' },
      { c: '    cout << a << endl;', note: '先看第一步的结果' },
      { v: 'op' },
      { c: '    cout << a << endl;', note: '再看第二步的结果' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      op: {
        label: '第 9 行用哪个？',
        options: [
          { c: '    a *= 2;', note: '等价于 a = a * 2，15 变 30' },
          { c: '    a /= 4;', note: '等价于 a = a / 4，整数除法得 3' },
          { c: '    a %= 7;', note: '等价于 a = a % 7，只留余数 1' }
        ]
      }
    }
  },

  {
    title: '右边先算完',
    note: '复合赋值和 = 一样「不抢活」，右边整块先算好再合进去。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = 1, b = 3;', note: 'a 是 1，b 是 3' },
      { v: 'pri' },
      { c: '    cout << "a = " << a << endl;', note: '两种写法差在有没有先把 1 和 3 加起来' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      pri: {
        label: '第 7 行怎么写？',
        options: [
          { c: '    a += b * 3;', note: '乘号优先，右边算成 9，a 变 10' },
          { c: '    a = (a + b) * 3;', note: '加括号改成先加：1 + 3 再乘 3，得 12' }
        ]
      }
    }
  },

  {
    title: '右边是一个整体',
    note: 'a /= b + 1 不用加括号，右边本来就会算成一整块。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = 20, b = 3;', note: 'a 是 20，b 是 3' },
      { v: 'whole' },
      { c: '    cout << "a = " << a << endl;', note: '除数不一样，结果就不一样' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      whole: {
        label: '第 7 行怎么写？',
        options: [
          { c: '    a /= b + 1;', note: '右边先算成 4，20 / 4 得 5' },
          { c: '    a = a / b + 1;', note: '这样是先除后加：20 / 3 得 6，再加 1' }
        ]
      }
    }
  },

  {
    title: '左边得是变量',
    note: '复合赋值的左边必须是变量，第 7 行换个写法会直接报错。',
    allowError: true,
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = 5, b = 2;', note: '两个整数盒子' },
      { v: 'bad' },
      { c: '    cout << "a = " << a << endl;', note: '正常时输出 7；报错时根本走不到' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      bad: {
        label: '第 7 行哪种写法合法？',
        options: [
          { c: '    a += b;', note: '左边是变量 a，5 加 2 得 7' },
          { c: '    a + b += 2;', note: '左边成了 a + b 这个算式，不能赋值' }
        ]
      }
    }
  },

  {
    title: 'int 上会截断',
    note: '整数盒子做除法、乘小数，小数点后面一律被丢掉。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = 7;', note: 'a 是 int，只能装整数' },
      { c: '    a /= 2;', note: '7 / 2 本来是 3.5，装进 int 只剩 3' },
      { c: '    cout << a << endl;', note: '先把截断后的 3 打出来' },
      { v: 'mul' },
      { c: '    cout << a << endl;', note: '再看这一步的结果' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      mul: {
        label: '第 9 行用哪个？',
        options: [
          { c: '    a *= 1.5;', note: '3 * 1.5 = 4.5，截断成 4' },
          { c: '    a *= 0.5;', note: '3 * 0.5 = 1.5，截断成 1' },
          { c: '    a *= 2;', note: '这次是整数乘法，3 * 2 = 6' }
        ]
      }
    }
  }

  ],

  /* ================= 第 12 课　== 与 = ================= */
  L12: [

  {
    title: '两个等号是判断',
    note: '第 7 行的条件换成 == 6，右边看看分支还进不进去。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = 5;', note: 'a 先放进 5' },
      { v: 'eq' },
      { c: '    cout << "a = " << a << endl;', note: '== 只是问一句，a 一点都不会变' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      eq: {
        label: '第 7 行的条件怎么写？',
        options: [
          { c: '    if (a == 5) cout << "真的等于 5" << endl;', note: '== 是判断，5 等于 5，成立' },
          { c: '    if (a == 6) cout << "真的等于 5" << endl;', note: '5 不等于 6，分支不执行' }
        ]
      }
    }
  },

  {
    title: '少一个等号',
    note: '把 == 写成 =，条件就变成「先赋值，再看这个值」。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = 5;', note: 'a 先放进 5' },
      { v: 'eq' },
      { c: '        cout << "分支进来了" << endl;', note: '只有条件为真才轮到这一句' },
      { c: '    cout << "a = " << a << endl;', note: '注意看：a 已经被悄悄改掉了' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      eq: {
        label: '第 7 行的条件怎么写？',
        options: [
          { c: '    if (a == 1)', note: '5 等于 1 吗？不成立，分支跳过' },
          { c: '    if (a = 1)', note: '先把 a 改成 1，这个 1 非零，恒真' }
        ]
      }
    }
  },

  {
    title: '看起来没错的坑',
    note: '两种写法的输出看着都对，最后一行才露出真相。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = 5;', note: 'a 先放进 5' },
      { v: 'opt' },
      { c: '        cout << "等于 0" << endl;', note: '条件不成立，这一句一次都不执行' },
      { c: '    else cout << "不等于 0" << endl;', note: '条件为假，于是走进 else' },
      { c: '    cout << "a = " << a << endl;', note: '这里才看出 a 还是不是 5' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      opt: {
        label: '第 7 行的条件怎么写？',
        options: [
          { c: '    if (a == 0)', note: '5 等于 0 吗？判断为假，a 不动' },
          { c: '    if (a = 0)', note: '先把 a 改成 0，这个 0 当条件也是假' }
        ]
      }
    }
  },

  {
    title: '赋值表达式的值',
    note: '比较和赋值都能整个塞进输出里，吐出来的数不一样。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = 0;', note: 'a 先放进 0' },
      { v: 'eq' },
      { c: '    cout << "a = " << a << endl;', note: '第一种 a 还是 0，第二种变成 5' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      eq: {
        label: '第 7 行输出哪个？',
        options: [
          { c: '    cout << (a == 5) << endl;', note: '比较只回答 0 或 1：0 等于 5 是假，吐 0' },
          { c: '    cout << (a = 5) << endl;', note: '赋值表达式的值就是赋进去的 5' }
        ]
      }
    }
  },

  {
    title: '常量写左边',
    note: '防手滑的老办法：常量放左边，写错一个等号就编不过。',
    allowError: true,
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = 5;', note: 'a 先放进 5' },
      { v: 'yoda' },
      { c: '        cout << "a 是 0" << endl;', note: '只有 a 真的等于 0 才会走到' },
      { c: '    else cout << "a 不是 0" << endl;', note: 'a 是 5，所以走 else' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      yoda: {
        label: '第 7 行的条件怎么写？',
        options: [
          { c: '    if (0 == a)', note: '常量在前，老老实实比 a 是不是 0' },
          { c: '    if (0 = a)', note: '万一漏一个等号，这里立刻报错' }
        ]
      }
    }
  }

  ],

  /* ================= 第 13 课　if 单分支 ================= */
  L13: [

  {
    title: '条件成立才执行',
    note: '第 7 行把 0 改成 100，右边就少一行输出。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = 5;', note: 'a 先放进 5' },
      { v: 'cond' },
      { c: '        cout << "分支里的这一行" << endl;', note: '只有条件成立才轮到它' },
      { c: '    cout << "if 外面的这一行" << endl;', note: '它在 if 外面，永远都跑' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      cond: {
        label: '第 7 行的条件怎么写？',
        options: [
          { c: '    if (a > 0)', note: '5 大于 0，条件成立' },
          { c: '    if (a > 100)', note: '5 不大于 100，条件不成立' }
        ]
      }
    }
  },

  {
    title: '条件白写了',
    note: 'if 那一行末尾多一个分号，条件就管不到下面那句了。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = -5;', note: 'a 是负数，条件本该不成立' },
      { v: 'semi' },
      { c: '        cout << "只有正数才有我" << endl;', note: '多了分号，它就不是 if 的身子' },
      { c: '    cout << "结束" << endl;', note: '这一句本来就在 if 外面' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      semi: {
        label: '第 7 行怎么写？',
        options: [
          { c: '    if (a > 0);', note: '分号让 if 只管一个空语句' },
          { c: '    if (a > 0)', note: '去掉分号，下一句才归 if 管' }
        ]
      }
    }
  },

  {
    title: '缩进骗人的时候',
    note: '没有花括号时，if 只认紧跟着的那一条语句。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = -5;', note: 'a 是负数' },
      { v: 'cond' },
      { c: '        cout << "A：我归 if 管" << endl;', note: '紧跟在 if 后面，由条件说了算' },
      { c: '    cout << "B：我谁都不归" << endl;', note: '它不在 if 里，缩进也救不了它' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      cond: {
        label: '第 7 行的条件怎么写？',
        options: [
          { c: '    if (a > 0)', note: '-5 不大于 0，紧跟着的那句被跳过' },
          { c: '    if (a < 0)', note: '-5 小于 0，成立，紧跟着的那句执行' }
        ]
      }
    }
  },

  {
    title: '及格线的边界',
    note: '输入框里是 60，正好压线，> 和 >= 的差别一下就出来了。',
    input: '60',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int n;', note: '准备一个整数盒子' },
      { c: '    cin >> n;', note: '从输入框里读一个整数进来' },
      { v: 'cmp' },
      { c: '        cout << "及格" << endl;', note: '条件成立才打印这一句' },
      { c: '    cout << "n = " << n << endl;', note: '读到的数原样再打一遍' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      cmp: {
        label: '第 8 行的条件怎么写？',
        options: [
          { c: '    if (n >= 60)', note: '>= 把 60 也算进来' },
          { c: '    if (n > 60)', note: '> 把 60 挡在门外' }
        ]
      }
    }
  },

  {
    title: '各自判断',
    note: '两个独立的 if 各管各的，条件都成立就都输出。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体开始' },
      { c: '    int a = 6;', note: 'a 是 6，既正又是 3 的倍数' },
      { c: '    if (a > 0) cout << "正数" << endl;', note: '第一个 if 自己判断，成立就输出' },
      { v: 'cond' },
      { c: '    cout << "都判断完了" << endl;', note: '两个 if 都跑过，谁也没被挤掉' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      cond: {
        label: '第二个 if 怎么写？',
        options: [
          { c: '    if (a % 2 == 0) cout << "偶数" << endl;', note: '6 是偶数，这条也成立' },
          { c: '    if (a % 3 == 0) cout << "3 的倍数" << endl;', note: '换成 3 的倍数，6 照样成立' }
        ]
      }
    }
  }

  ]

};
