/* 第 6–9 课的程序演示 */
window.PROGRAMS_B2 = {

  /* ================= 第 6 课 · 整型家族与取值范围 ================= */
  L06: [

  {
    title: 'short 到顶',
    note: '32767 已经是 short 的上限，再加 1 会怎样？第 6 行换个类型对比。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱，cout 和 endl 都在里面' },
      { c: 'using namespace std;', note: '免写 std:: 前缀' },
      { c: '', note: '' },
      { c: 'int main()', note: '程序从这里开始跑' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'type' },
      { c: '    s = s + 1;', note: '加 1，看这个盒子还装不装得下' },
      { c: '    cout << s << endl;', note: '把加完的结果打出来' },
      { c: '    return 0;', note: '交报告：0 表示一切正常' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      type: {
        label: '第 6 行用哪个类型？',
        options: [
          { c: '    short s = 32767;', note: 'short 只占 2 字节，32767 是它的天花板' },
          { c: '    int s = 32767;', note: 'int 占 4 字节，32767 只算小数字' }
        ]
      }
    }
  },

  {
    title: 'int 到顶',
    note: '2147483647 是 int 能装的最大值，加 1 之后还要不要信它？',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'type' },
      { c: '    a = a + 1;', note: '在这个数上加 1' },
      { c: '    cout << a << endl;', note: '打印加完的值，别被它吓到' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      type: {
        label: '盒子用哪种符号？',
        options: [
          { c: '    int a = 2147483647;', note: '有符号 int，正好装到它的上限' },
          { c: '    unsigned a = 2147483647;', note: '无符号 unsigned，上限翻倍还有余量' }
        ]
      }
    }
  },

  {
    title: '30 亿超了',
    note: '30 亿超过 int 上限，换成别的类型装装看，也试试写错类型名。',
    allowError: true,
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'type' },
      { c: '    cout << big << endl;', note: '看看 30 亿装进去以后变成了多少' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      type: {
        label: '30 亿用哪个类型装？',
        options: [
          { c: '    int big = 3000000000;', note: 'int 只有 4 字节，30 亿塞不进去' },
          { c: '    long long big = 3000000000;', note: 'long long 有 8 字节，装得下' },
          { c: '    longlong big = 3000000000;', note: '两个 long 之间少个空格，就报错了' }
        ]
      }
    }
  },

  {
    title: '减到负数了',
    note: 'unsigned 不能存负数，那让它从 0 减 1，会变出什么来？',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'type' },
      { c: '    u = u - 1;', note: '减 1，这一减就跨过 0 了' },
      { c: '    cout << u << endl;', note: '打印减完的结果' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      type: {
        label: 'u 是什么类型？',
        options: [
          { c: '    unsigned u = 0;', note: '无符号盒子，只能存非负数' },
          { c: '    int u = 0;', note: '换成能存负数的 int' }
        ]
      }
    }
  },

  {
    title: '小数进整型',
    note: '把 3.99 存进整型盒子，小数点后面那部分会被怎么处理？',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'type' },
      { c: '    cout << a << endl;', note: '原样打印一次' },
      { c: '    cout << a + 0.5 << endl;', note: '再加 0.5，看小数部分还在不在' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      type: {
        label: 'a 是什么类型？',
        options: [
          { c: '    int a = 3.99;', note: '整数盒子只留整数部分，小数被扔掉' },
          { c: '    double a = 3.99;', note: '小数盒子，3.99 能完整装下' }
        ]
      }
    }
  }

  ],

  /* ================= 第 7 课 · float 与 double 的精度 ================= */
  L07: [

  {
    title: '三分之一',
    note: '同一个 1.0/3，用 float 存和用 double 存，打印 10 位小数比一比。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: '#include <iomanip>', note: 'setprecision 住在 iomanip 里' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'type' },
      { c: '    cout << fixed << setprecision(10);', note: '设成固定 10 位小数，后面都生效' },
      { c: '    cout << f << endl;', note: '打印这个存下来的值' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      type: {
        label: 'f 用什么类型？',
        options: [
          { c: '    float f = 1.0 / 3;', note: '4 字节，只能记住 6~7 位有效数字' },
          { c: '    double f = 1.0 / 3;', note: '8 字节，能记住 15~16 位有效数字' }
        ]
      }
    }
  },

  {
    title: '等于 0.3 吗',
    note: '屏幕上看着是 0.3，可它真的等于 0.3 吗？第 9 行换个问法。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: '#include <iomanip>', note: '想看清真相，需要 setprecision' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    double x = 0.1, y = 0.2;', note: '两个看着很普通的小数' },
      { c: '    cout << x + y << endl;', note: '先用默认格式打印它们的和' },
      { v: 'ask' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      ask: {
        label: '第 9 行怎么问？',
        options: [
          { c: '    cout << (x + y == 0.3) << endl;', note: '问「等于 0.3 吗」，1 是是、0 是否' },
          { c: '    cout << fixed << setprecision(17) << x + y << endl;', note: '把和拉开到小数点后 17 位看' },
          { c: '    cout << (x + y > 0.3) << endl;', note: '换成大于号：比 0.3 大吗' }
        ]
      }
    }
  },

  {
    title: 'π 存得准吗',
    note: '3.14159265358979 存进 float 与 double，打印 10 位小数看差别。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: '#include <iomanip>', note: 'setprecision 在 iomanip 里' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'type' },
      { c: '    cout << fixed << setprecision(10);', note: '统一按 10 位小数打印' },
      { c: '    cout << pi << endl;', note: '从第几位开始，数字就不对了' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      type: {
        label: 'pi 用什么类型？',
        options: [
          { c: '    float pi = 3.14159265358979;', note: 'float 只保证 6~7 位有效数字' },
          { c: '    double pi = 3.14159265358979;', note: 'double 能保证 15~16 位有效数字' }
        ]
      }
    }
  },

  {
    title: '加十次 0.1',
    note: '0.1 加 10 次，理论上是 1。真的是 1 吗？把类型换掉再试。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: '#include <iomanip>', note: 'setprecision 在这里' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'type' },
      { c: '    for (int i = 0; i < 10; i++)', note: '循环 10 次，i 从 0 数到 9' },
      { c: '        sum = sum + 0.1;', note: '每次加 0.1，误差会一点点攒起来' },
      { c: '    cout << fixed << setprecision(17) << sum << endl;', note: '拉到 17 位小数看残渣' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      type: {
        label: 'sum 用什么类型？',
        options: [
          { c: '    double sum = 0;', note: '用 double 累加，先清成 0' },
          { c: '    float sum = 0;', note: '换成 float 累加，先清成 0' }
        ]
      }
    }
  },

  {
    title: '能不能用 ==',
    note: '0.1+0.2-0.3 等于 0 吗？第 8 行两种判断方式，结论可能不一样。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: '#include <cmath>', note: 'fabs 求绝对值，住在 cmath 里' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    double x = 0.1 + 0.2 - 0.3;', note: '先算 0.1 加 0.2，再减 0.3' },
      { v: 'judge' },
      { c: '        cout << "等于 0" << endl;', note: '条件成立时走这句' },
      { c: '    else', note: '条件不成立' },
      { c: '        cout << "不等于 0" << endl;', note: '不成立时走这句' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      judge: {
        label: '第 8 行怎么判断？',
        options: [
          { c: '    if (x == 0)', note: '用 == 直接问：等于 0 吗' },
          { c: '    if (fabs(x) < 0.000000001)', note: '留点误差：差得极小就算 0' }
        ]
      }
    }
  }

  ],

  /* ================= 第 8 课 · 输出精度的两种写法 ================= */
  L08: [

  {
    title: '默认只给 6 位',
    note: '什么都不设的时候，cout 只给 6 位有效数字，数大了还自动变科学计数法。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: '#include <iomanip>', note: '要控制精度，得请 iomanip 帮忙' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    double a = 3.14159265;', note: '一个像 π 的小数' },
      { c: '    double b = 1234567.89;', note: '一个很大的小数' },
      { v: 'pr' },
      { c: '    cout << b << endl;', note: '再打印 b，大数会被换成另一种样子' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      pr: {
        label: '第 9 行怎么写？',
        options: [
          { c: '    cout << a << endl;', note: '什么都不设，用默认格式' },
          { c: '    cout << fixed << setprecision(2) << a << endl;', note: '设成固定 2 位小数' },
          { c: '    cout << fixed << setprecision(6) << a << endl;', note: '设成固定 6 位小数' }
        ]
      }
    }
  },

  {
    title: '差一个 fixed',
    note: '第 8 行只写 setprecision(2)，和前面加个 fixed 差在哪？',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: '#include <iomanip>', note: 'setprecision 住在 iomanip 里' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    double x = 3.14159265;', note: '要打印的小数' },
      { v: 'pr' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      pr: {
        label: '第 8 行怎么写？',
        options: [
          { c: '    cout << setprecision(2) << x << endl;', note: '没有 fixed，管的是有效数字' },
          { c: '    cout << fixed << setprecision(2) << x << endl;', note: '有 fixed，管的是小数位' }
        ]
      }
    }
  },

  {
    title: 'printf 写法',
    note: '同样的小数换 printf 打印，%.2f 和光秃秃的 %f 各是什么效果？',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: '#include <cstdio>', note: 'printf 住在 cstdio 里' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    double x = 3.14159265;', note: '要打印的小数' },
      { v: 'fmt' },
      { c: '    printf("%.4f\n", x);', note: '%.4f：小数点后 4 位' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      fmt: {
        label: '第 8 行写哪个格式？',
        options: [
          { c: '    printf("%.2f\n", x);', note: '.2 表示小数点后 2 位' },
          { c: '    printf("%f\n", x);', note: '不写 .n，%f 自己默认 6 位小数' }
        ]
      }
    }
  },

  {
    title: '设置会跟着走',
    note: '只设一次，后面三条输出全跟着变——这就是「粘性」。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: '#include <iomanip>', note: 'setprecision 在这里' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    double a = 1.234, b = 5.678, c = 10.0;', note: '三个要打印的小数' },
      { v: 'pr' },
      { c: '    cout << b << endl;', note: '这句没再设，看看还是不是 2 位' },
      { c: '    cout << c << endl;', note: '10.0 这种整数会不会也补上小数位' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      pr: {
        label: '第 8 行怎么设？',
        options: [
          { c: '    cout << fixed << setprecision(2) << a << endl;', note: '固定 2 位小数，再打印 a' },
          { c: '    cout << setprecision(2) << a << endl;', note: '只设 2 位有效数字，不固定小数' }
        ]
      }
    }
  },

  {
    title: '占格与对齐',
    note: '%.0f 会四舍五入，%8.2f 和 %-8.2f 一个右对齐一个左对齐，看竖线。',
    lines: [
      { c: '#include <cstdio>', note: 'printf 住在 cstdio 里' },
      { c: 'using namespace std;', note: '免写 std::，printf 用不上但也不碍事' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    double price = 3.5;', note: '一个价格：3.5 元' },
      { c: '    printf("%.0f\n", 3.75);', note: '%.0f 不要小数，会四舍五入' },
      { v: 'align' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      align: {
        label: '第 8 行怎么对齐？',
        options: [
          { c: '    printf("%8.2f|\n", price);', note: '占 8 格、2 位小数，默认右对齐' },
          { c: '    printf("%-8.2f|\n", price);', note: '加个减号，改成左对齐' }
        ]
      }
    }
  }

  ],

  /* ================= 第 9 课 · 整除与取模 ================= */
  L09: [

  {
    title: '7 除以 2',
    note: '两个整数相除，小数部分去哪了？第 6 行换个写法对比。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'div' },
      { c: '    cout << 7 % 2 << endl;', note: '第二行：7 除以 2 的余数' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      div: {
        label: '第 6 行怎么写？',
        options: [
          { c: '    cout << 7 / 2 << endl;', note: '两边都是整数，就按整数除法算' },
          { c: '    cout << 7 / 2.0 << endl;', note: '把 2 写成 2.0，除法变成小数除法' }
        ]
      }
    }
  },

  {
    title: '判奇偶',
    note: '余数是 0 就是偶数，不是 0 就是奇数。把 n 换个值试试。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'n' },
      { c: '    if (n % 2 == 0)', note: 'n 除以 2 的余数是 0 吗' },
      { c: '        cout << "偶数" << endl;', note: '余数为 0，就走这句' },
      { c: '    else', note: '余数不是 0 的话' },
      { c: '        cout << "奇数" << endl;', note: '走这句' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      n: {
        label: '第 6 行 n 取几？',
        options: [
          { c: '    int n = 7;', note: '先拿 7 来试' },
          { c: '    int n = 8;', note: '换成 8 再试一次' }
        ]
      }
    }
  },

  {
    title: '拆三位数',
    note: '输入框里是 386，把十位那一行换个写法，输出就不一样了。',
    input: '386',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int n;', note: '准备一个整数盒子' },
      { c: '    cin >> n;', note: '从输入框读一个三位数进来' },
      { c: '    cout << n / 100 % 10 << endl;', note: '先除 100 再取余，拿到百位' },
      { v: 'ten' },
      { c: '    cout << n % 10 << endl;', note: '直接取余 10，拿到个位' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      ten: {
        label: '第 9 行怎么取十位？',
        options: [
          { c: '    cout << n / 10 % 10 << endl;', note: '先除 10 再取余，这才是十位' },
          { c: '    cout << n % 10 / 10 << endl;', note: '顺序写反：先取余再除 10' }
        ]
      }
    }
  },

  {
    title: '1 除以 3',
    note: '1/3 到底等于几？把除数写成小数再看看。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { v: 'div' },
      { c: '    cout << 1.0 / 3 << endl;', note: '这回把被除数写成小数' },
      { c: '    cout << 2 / 3 << endl;', note: '2 除以 3 同样是整数除法' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      div: {
        label: '第 6 行怎么写？',
        options: [
          { c: '    cout << 1 / 3 << endl;', note: '两边都是整数，只留整数部分' },
          { c: '    cout << 1 / 3.0 << endl;', note: '除数写成 3.0，就按小数除' }
        ]
      }
    }
  },

  {
    title: '分几组剩几人',
    note: '10 个人分组，能分几组、剩几个？除法管组数，取模管剩下的人。',
    lines: [
      { c: '#include <iostream>', note: '打开工具箱' },
      { c: 'using namespace std;', note: '免写 std::' },
      { c: '', note: '' },
      { c: 'int main()', note: '入口' },
      { c: '{', note: '函数体从这里开始' },
      { c: '    int total = 10;', note: '一共 10 个人' },
      { v: 'per' },
      { c: '    cout << total / per << " 组，剩 ";', note: '除法算「能分成几个整组」' },
      { c: '    cout << total % per << " 人" << endl;', note: '取模算「还剩下几个人」' },
      { c: '    return 0;', note: '交报告' },
      { c: '}', note: '函数体结束' }
    ],
    variants: {
      per: {
        label: '第 7 行每组几人？',
        options: [
          { c: '    int per = 3;', note: '3 个人一组' },
          { c: '    int per = 4;', note: '改成 4 个人一组' }
        ]
      }
    }
  }

  ]

};
