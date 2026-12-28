/* 第 14–17 课的程序演示 */
window.PROGRAMS_B4 = {

  /* ================= L14 else-if 与悬挂 else ================= */
  L14: [

  {
    title: '顺序一换就废',
    note: '同样是 95 分，换掉第一个条件的写法，结果就变了。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱，cout 才有定义' },
      { c: 'using namespace std;', note: '免写 std::，直接用 cout' },
      { c: '', note: '' },
      { c: 'int main()', note: '程序从这里开始跑' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int score = 95;', note: '先给一个分数：95' },
      { v: 'first' },
      { c: '    else if (score >= 80) cout << "良" << endl;', note: '链上的第二档，上一档没命中才轮到它' },
      { c: '    else cout << "不及格" << endl;', note: '兜底：前面全不成立才走到这里' },
      { c: '    return 0;', note: '交报告：0 表示一切正常' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      first: {
        label: '第一个条件写哪个？',
        options: [
          { c: '    if (score >= 90) cout << "优" << endl;', note: '先判最严的 90 分档，95 命中就停' },
          { c: '    if (score >= 60) cout << "及格" << endl;', note: '把宽松的 60 放前面，95 也被它抢走' }
        ]
      }
    }
  },

  {
    title: '挂着的 else',
    note: '换掉 a、b 的值，看这个 else 到底跟着谁跑。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'ab' },
      { c: '    if (a > 0)', note: '外层 if，它后面没有属于自己的 else' },
      { c: '        if (b > 0) cout << "都正" << endl;', note: '内层 if：b 不大于 0，这句不执行' },
      { c: '        else cout << "a 正 b 非正" << endl;', note: '缩进像外层，其实配的是最近的内层 if' },
      { c: '    cout << "结束" << endl;', note: '不管走哪一支，这句都会输出' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      ab: {
        label: 'a、b 给什么值？',
        options: [
          { c: '    int a = 1, b = 0;', note: 'a 是正的，b 不是：内层 if 成立失败' },
          { c: '    int a = -1, b = -1;', note: 'a 都非正了，内层那一整块都不执行' }
        ]
      }
    }
  },

  {
    title: 'else 归谁',
    note: '两个平级的 if，后面那个 else 只会贴到最近的一个上。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int a = 5, b = 0;', note: 'a 是正数，b 是 0' },
      { c: '    if (a > 0) cout << "a 正" << endl;', note: '第一个 if 自己带一句输出' },
      { c: '    if (b > 0) cout << "b 正" << endl;', note: '第二个 if：b 不大于 0，所以不输出' },
      { v: 'tail' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      tail: {
        label: '后面这句怎么写？',
        options: [
          { c: '    else cout << "b 非正" << endl;', note: '它只跟最近的那个 if，也就是第二个' },
          { c: '    else if (b == 0) cout << "b 是零" << endl;', note: '换成更具体的条件，输出就不一样' }
        ]
      }
    }
  },

  {
    title: '三数求最大',
    note: '第一个分支已经把 a 排除掉了，后面就不用再管 a。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int a = 1, b = 3, c = 9;', note: '三个数，真正最大的是 c' },
      { c: '    int mx = a;', note: '先假定冠军是 a' },
      { c: '    if (a > b && a > c) mx = a;', note: 'a 比另外两个都大，才让 a 当冠军' },
      { v: 'second' },
      { c: '    else mx = c;', note: '剩下的情况只能选 c' },
      { c: '    cout << "最大是 " << mx << endl;', note: '把冠军打出来' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      second: {
        label: '第二个条件怎么写？',
        options: [
          { c: '    else if (b > c) mx = b;', note: 'b 比 c 大才选 b，a 已经被排除了' },
          { c: '    else if (b > a) mx = b;', note: '又去跟 a 比：条件多余，还会选错' }
        ]
      }
    }
  },

  {
    title: '兜底不是必须',
    note: '输入框里是 30 分。换掉最后那条兜底，看看会怎样。',
    input: '30',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int score;', note: '准备一个分数盒子' },
      { c: '    cin >> score;', note: '从输入框读一个分数' },
      { c: '    if (score >= 90) cout << "优" << endl;', note: '第一档，最严的条件放最前面' },
      { c: '    else if (score >= 60) cout << "及格" << endl;', note: '第二档，隐含了「不到 90」' },
      { v: 'tail' },
      { c: '    cout << "分档结束" << endl;', note: '链走完了，接着往下跑' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      tail: {
        label: '最后收尾怎么写？',
        options: [
          { c: '    else cout << "不及格" << endl;', note: '有兜底，任何分数都有人接住' },
          { c: '    else if (score < 0) cout << "分数写错了" << endl;', note: '用条件代替 else：30 分就没人接了' }
        ]
      }
    }
  }

  ],

  /* ================= L15 for 三段式 ================= */
  L15: [

  {
    title: '0 到 4',
    note: '换一下条件里的 < 和 <=，看输出会多几个数。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'cond' },
      { c: '    cout << endl;', note: '循环结束，换一行收尾' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      cond: {
        label: '条件怎么写？',
        options: [
          { c: '    for (int i = 0; i < 5; i++) cout << i << " ";', note: 'i 从 0 走到 4，正好 5 次' },
          { c: '    for (int i = 0; i <= 5; i++) cout << i << " ";', note: '带等号，i 到 5 也进得来，多一次' }
        ]
      }
    }
  },

  {
    title: '1 加到 n',
    note: '输入框里是 10。条件写 <= 还是 <，总和不一样。',
    input: '10',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int n;', note: '准备一个 n 接输入' },
      { c: '    cin >> n;', note: '从输入框读 n' },
      { c: '    int sum = 0;', note: '累加器，从 0 开始攒' },
      { v: 'cond' },
      { c: '    cout << "sum = " << sum << endl;', note: '把累加结果打出来' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      cond: {
        label: '条件怎么写？',
        options: [
          { c: '    for (int i = 1; i <= n; i++) sum += i;', note: 'i 从 1 到 n，n 本身也算进去' },
          { c: '    for (int i = 1; i < n; i++) sum += i;', note: '写成 <，n 自己就被漏掉了' }
        ]
      }
    }
  },

  {
    title: '倒着数',
    note: '初始化、条件、增量三块都能换，先换条件试试。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'cond' },
      { c: '    cout << endl;', note: '换一行收尾' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      cond: {
        label: '条件怎么写？',
        options: [
          { c: '    for (int i = 5; i >= 1; i--) cout << i << " ";', note: '从 5 开始，一路减到 1' },
          { c: '    for (int i = 5; i > 1; i--) cout << i << " ";', note: '条件改成 > 1，1 就输不出来了' }
        ]
      }
    }
  },

  {
    title: '步长换一换',
    note: '增量那一块写在最后面，换个数字就换一种数法。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'step' },
      { c: '    cout << endl;', note: '换一行收尾' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      step: {
        label: '增量怎么写？',
        options: [
          { c: '    for (int i = 0; i < 10; i += 2) cout << i << " ";', note: '每次加 2，只数偶数' },
          { c: '    for (int i = 0; i < 10; i += 3) cout << i << " ";', note: '每次加 3，数字就稀疏了' }
        ]
      }
    }
  },

  {
    title: '一次都不跑',
    note: '循环体一次都不执行，也是一次合法的执行。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int cnt = 0;', note: '计数器，看循环体跑了几次' },
      { v: 'init' },
      { c: '    cout << "跑了 " << cnt << " 次" << endl;', note: '把次数打出来' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      init: {
        label: '初始化怎么写？',
        options: [
          { c: '    for (int i = 5; i < 5; i++) cnt++;', note: '初始化就是 5，条件 5 < 5 一开始就假' },
          { c: '    for (int i = 0; i < 5; i++) cnt++;', note: '从 0 开始，就能正常跑 5 次' }
        ]
      }
    }
  }

  ],

  /* ================= L16 一维数组的定义与初始化 ================= */
  L16: [

  {
    title: '没写的补零',
    note: '只写前两个数，后面的位置并不会空着。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'init' },
      { c: '    for (int i = 0; i < 5; i++)', note: '循环 5 次，逐个访问 a[i]' },
      { c: '        cout << a[i] << " ";', note: '打出第 i 个元素，后面跟一个空格' },
      { c: '    cout << endl;', note: '换一行' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      init: {
        label: '数组怎么定义？',
        options: [
          { c: '    int a[5] = {1, 2};', note: '只给前两个初值，后面自动补 0' },
          { c: '    int a[5] = {1, 2, 3, 4, 5};', note: '五个都写满，就没有补 0 的事了' }
        ]
      }
    }
  },

  {
    title: '全清还是只填一个',
    note: '想全填一个数？先看看这两种写法差在哪。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'init' },
      { c: '    for (int i = 0; i < 5; i++)', note: '循环 5 次，一个个看' },
      { c: '        cout << a[i] << " ";', note: '打印第 i 个位置上的值' },
      { c: '    cout << endl;', note: '换一行' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      init: {
        label: '花括号里写什么？',
        options: [
          { c: '    int a[5] = {};', note: '花括号里空着，五个位置全是 0' },
          { c: '    int a[5] = {5};', note: '只写一个 5：只有 a[0] 是 5' }
        ]
      }
    }
  },

  {
    title: '读进来再打印',
    note: '输入框里是 1 2 3 4 5。读的时候放到哪，打印出来就不同。',
    input: '1 2 3 4 5',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int a[5];', note: '开 5 个位置，下标 0 到 4' },
      { c: '    int x;', note: '先拿一个临时盒子接读到的数' },
      { v: 'read' },
      { c: '    for (int i = 0; i < 5; i++) cout << a[i] << " ";', note: '从头到尾走一遍，按存放顺序打印' },
      { c: '    cout << endl;', note: '换一行' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      read: {
        label: '读进来放哪？',
        options: [
          { c: '    for (int i = 0; i < 5; i++) { cin >> x; a[i] = x; }', note: '第 i 次读到的数放 a[i]，正着放' },
          { c: '    for (int i = 0; i < 5; i++) { cin >> x; a[4 - i] = x; }', note: '放进 a[4-i]，数组里就倒过来了' }
        ]
      }
    }
  },

  {
    title: '大小用常量',
    note: '数组大小写在常量里，改一个数字就换一种大小。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'N' },
      { c: '    int a[N] = {};', note: '用常量当大小，并且先全部清 0' },
      { c: '    for (int i = 0; i < N; i++) a[i] = i * i;', note: '把第 i 个位置填成 i 的平方' },
      { c: '    for (int i = 0; i < N; i++) cout << a[i] << " ";', note: '再一个个输出' },
      { c: '    cout << endl;', note: '换一行' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      N: {
        label: '常量取几？',
        options: [
          { c: '    const int N = 5;', note: '大小是 5，能填 5 个位置' },
          { c: '    const int N = 3;', note: '大小是 3，只要 3 个位置' }
        ]
      }
    }
  },

  {
    title: '别漏最后一个',
    note: '求和时循环走到几，直接决定最后一个数算不算。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int a[5] = {3, 1, 4, 1, 5};', note: '五个数：3 1 4 1 5' },
      { c: '    int sum = 0;', note: '总和，从 0 开始攒' },
      { v: 'cond' },
      { c: '    cout << "sum = " << sum << endl;', note: '输出算出来的总和' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      cond: {
        label: '循环走到几？',
        options: [
          { c: '    for (int i = 0; i < 5; i++) sum += a[i];', note: 'i 走 0 到 4，五个数全加上' },
          { c: '    for (int i = 0; i < 4; i++) sum += a[i];', note: '只走到 4，最后那个 5 被漏掉' }
        ]
      }
    }
  }

  ],

  /* ================= L17 下标与越界 ================= */
  L17: [

  {
    title: '下标从 0 起',
    note: '同一个数组，换个下标拿到的就是不同的数。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int a[5] = {10, 20, 30, 40, 50};', note: '五个数，位置是 0、1、2、3、4' },
      { v: 'pick' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      pick: {
        label: '取哪两个下标？',
        options: [
          { c: '    cout << a[0] << " " << a[1] << endl;', note: '下标 0 才是第一个数，不是 1' },
          { c: '    cout << a[1] << " " << a[2] << endl;', note: '下标整体加一，拿到的数往后挪' }
        ]
      }
    }
  },

  {
    title: '最后一个元素',
    note: '数组有 5 个数，最后一个到底是 a[4] 还是 a[5]？',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int a[5] = {10, 20, 30, 40, 50};', note: '五个数，合法下标 0 到 4' },
      { c: '    int n = 5;', note: '元素个数是 5' },
      { v: 'last' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      last: {
        label: '最后一个怎么拿？',
        options: [
          { c: '    cout << a[n - 1] << endl;', note: 'n - 1 正好是最后那个下标' },
          { c: '    cout << a[n] << endl;', note: '直接用 n 就越界了，读到的是 0' }
        ]
      }
    }
  },

  {
    title: '正着还是倒着',
    note: '遍历的方向写在循环里，输出顺序跟着就变。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int a[5] = {10, 20, 30, 40, 50};', note: '五个数，下标 0 到 4' },
      { v: 'dir' },
      { c: '    cout << endl;', note: '换一行' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      dir: {
        label: '循环怎么走？',
        options: [
          { c: '    for (int i = 0; i < 5; i++) cout << a[i] << " ";', note: 'i 从 0 到 4，从头往后走' },
          { c: '    for (int i = 4; i >= 0; i--) cout << a[i] << " ";', note: 'i 从 4 到 0，从后往前走' }
        ]
      }
    }
  },

  {
    title: '越界了会怎样',
    note: '越界不会让程序停住，它只是读到了不属于你的位置。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int a[5] = {1, 2, 3, 4, 5};', note: '数组只有 5 个位置：0 到 4' },
      { v: 'oob' },
      { c: '    cout << "程序还在跑" << endl;', note: '越界之后照样往下跑，问题就藏起来了' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      oob: {
        label: '取哪一个下标？',
        options: [
          { c: '    cout << "a[4] = " << a[4] << endl;', note: '4 是最后一个合法下标，正常读到 5' },
          { c: '    cout << "a[5] = " << a[5] << endl;', note: '5 越界：冒一行提示，值读成 0' },
          { c: '    cout << "a[-1] = " << a[-1] << endl;', note: '负数下标也越界，同样读成 0' }
        ]
      }
    }
  },

  {
    title: '多了个等号',
    note: '条件写 <= 的时候，循环会多读一个位置，越界提示就会冒出来。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int a[5] = {2, 4, 6, 8, 10};', note: '五个数，合法下标 0 到 4' },
      { v: 'cond' },
      { c: '    cout << endl;', note: '换一行' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      cond: {
        label: '循环条件怎么写？',
        options: [
          { c: '    for (int i = 0; i < 5; i++) cout << a[i] << " ";', note: 'i 停在 4，读的全是合法位置' },
          { c: '    for (int i = 0; i <= 5; i++) cout << a[i] << " ";', note: 'i 到 5 再读一次：多一个 0 和一行提示' }
        ]
      }
    }
  }

  ]

};
