/* 解释器自测：node _test_cpp.js */
const CPP = require('./js/cpp.js');

const cases = [
  ['endl 换行',
   '#include <iostream>\nusing namespace std;\nint main(){\n  cout << "Hello" << endl;\n  cout << "World" << endl;\n  return 0;\n}', '', 'Hello\nWorld\n'],
  ['不加 endl 不换行',
   '#include <iostream>\nusing namespace std;\nint main(){\n  cout << "Hello";\n  cout << "World";\n  return 0;\n}', '', 'HelloWorld'],
  ['表达式先算',
   '#include <iostream>\nusing namespace std;\nint main(){\n  cout << 1 + 2 << endl;\n  cout << "1 + 2" << endl;\n  cout << "1 + 2 = " << 1 + 2 << endl;\n  return 0;\n}', '', '3\n1 + 2\n1 + 2 = 3\n'],
  ['整除与小数除法',
   '#include <iostream>\nusing namespace std;\nint main(){\n  cout << 7 / 2 << endl;\n  cout << 7 / 2.0 << endl;\n  cout << 10 / 4 << endl;\n  return 0;\n}', '', '3\n3.5\n2\n'],
  ['默认 6 位有效数字',
   '#include <iostream>\nusing namespace std;\nint main(){\n  cout << 3.14159265 << endl;\n  cout << 1234567.89 << endl;\n  cout << 0.1 + 0.2 << endl;\n  return 0;\n}', '', '3.14159\n1.23457e+06\n0.3\n'],
  ['fixed + setprecision',
   '#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main(){\n  double x = 3.14159265;\n  cout << fixed << setprecision(2) << x << endl;\n  cout << setprecision(4) << x << endl;\n  return 0;\n}', '', '3.14\n3.1416\n'],
  ['printf',
   '#include <cstdio>\nint main(){\n  printf("%.2f\\n", 3.14159265);\n  printf("%.0f\\n", 3.6);\n  printf("%d\\n", 42);\n  printf("%d%%\\n", 7);\n  return 0;\n}', '', '3.14\n4\n42\n7%\n'],
  ['cin 读两个数',
   '#include <iostream>\nusing namespace std;\nint main(){\n  int a, b;\n  cin >> a >> b;\n  cout << a << "+" << b << "=" << a + b << endl;\n  return 0;\n}', '3 5', '3+5=8\n'],
  ['cin 读小数',
   '#include <iostream>\nusing namespace std;\nint main(){\n  double x;\n  cin >> x;\n  cout << x * 2 << endl;\n  return 0;\n}', '1.5', '3\n'],
  ['前后缀自增',
   '#include <iostream>\nusing namespace std;\nint main(){\n  int x = 3;\n  cout << x++ << endl;\n  cout << x << endl;\n  int y = 3;\n  cout << ++y << endl;\n  return 0;\n}', '', '3\n4\n4\n'],
  ['复合赋值',
   '#include <iostream>\nusing namespace std;\nint main(){\n  int a = 10;\n  a += 5;\n  cout << a << endl;\n  a *= 2;\n  cout << a << endl;\n  a %= 7;\n  cout << a << endl;\n  return 0;\n}', '', '15\n30\n2\n'],
  ['for 循环',
   '#include <iostream>\nusing namespace std;\nint main(){\n  for (int i = 0; i < 5; i++){\n    cout << i << " ";\n  }\n  cout << endl;\n  return 0;\n}', '', '0 1 2 3 4 \n'],
  ['for 求和',
   '#include <iostream>\nusing namespace std;\nint main(){\n  int s = 0;\n  for (int i = 1; i <= 100; i++) s += i;\n  cout << s << endl;\n  return 0;\n}', '', '5050\n'],
  ['数组',
   '#include <iostream>\nusing namespace std;\nint main(){\n  int a[5] = {1, 2, 3, 4, 5};\n  cout << a[0] << " " << a[4] << endl;\n  int b[5] = {};\n  cout << b[0] << b[1] << b[2] << endl;\n  return 0;\n}', '', '1 5\n000\n'],
  ['数组越界提示',
   '#include <iostream>\nusing namespace std;\nint main(){\n  int a[3] = {1, 2, 3};\n  cout << a[3] << endl;\n  return 0;\n}', '', '0\n'],
  ['if else if',
   '#include <iostream>\nusing namespace std;\nint main(){\n  int s = 85;\n  if (s >= 90) cout << "优" << endl;\n  else if (s >= 80) cout << "良" << endl;\n  else cout << "加油" << endl;\n  return 0;\n}', '', '良\n'],
  ['== 和 = 的区别',
   '#include <iostream>\nusing namespace std;\nint main(){\n  int a = 5;\n  if (a == 1) cout << "等于 1" << endl;\n  else cout << "不等于 1" << endl;\n  if (a = 1) cout << "赋值后 a 是 " << a << endl;\n  return 0;\n}', '', '不等于 1\n赋值后 a 是 1\n'],
  ['if 后面多打分号',
   '#include <iostream>\nusing namespace std;\nint main(){\n  int a = 5;\n  if (a > 0);\n  cout << "永远执行" << endl;\n  return 0;\n}', '', '永远执行\n'],
  ['注释不执行',
   '#include <iostream>\nusing namespace std;\nint main(){\n  cout << "A" << endl;\n  // cout << "B" << endl;\n  cout << "C" << endl;\n  return 0;\n}', '', 'A\nC\n'],
  ['少了 iostream 会报错',
   'using namespace std;\nint main(){\n  cout << "hi" << endl;\n  return 0;\n}', '', null],
  ['制表符',
   '#include <iostream>\nusing namespace std;\nint main(){\n  cout << "姓名" << "\\t" << "分数" << endl;\n  return 0;\n}', '', '姓名\t分数\n'],
];

let bad = 0;
for (const [name, src, input, want] of cases) {
  const r = CPP.run(src, input);
  const got = r.error ? `ERR: ${r.error}` : r.text;
  const ok = want === null ? !!r.error : (!r.error && got === want);
  if (!ok) {
    bad++;
    console.log(`✗ ${name}`);
    console.log(`   期望: ${JSON.stringify(want)}`);
    console.log(`   实际: ${JSON.stringify(got)}`);
  } else {
    console.log(`✓ ${name}`);
  }
}
console.log(bad === 0 ? '\n全部通过 ✅' : `\n${bad} 个不对 ❌`);
process.exit(bad ? 1 : 0);
