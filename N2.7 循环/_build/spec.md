# N2.7 循环 · 题目改写规范

你要把 N3 的一道题，改写成 N2.7 这套课的题目数据（一份 `PROBLEM` 对象）。两件事：

1. **先把题改简单**（N3 有些题对小学生太重）
2. **再按今天这套讲法写讲解**

## 一、先简化题目

- **题面**：压到 2~3 句、每句不超过 40 字，小学生读一遍就懂。去掉背景故事、去掉用不上的条件。
- **数据范围**：缩到练循环够用的量级（`n ≤ 100`、数值 ≤ 10000 这种），别留 10⁹、10¹⁸。
- **样例**：优先**保留原样例**（这样改的是「话」不是「题」）。只有原样例自己也偏大/偏绕时才换，换了要自己算准。
- **太难就换同类简单版**：出现下面任一条，就把它换成「同一个知识点、但简单一档」的题：
  - 二维数组、前缀和、对角线/八个方向
  - 需要连续做几十步的模拟（比如按位旋转、扫雷整图）
  - 要用到没学过的语法（自定义函数、string、switch）
  - 代码超过 15 行还讲不清
  换的时候**取数要小**：3×3 的格子、n ≤ 10，让样例一眼能数完。
  换了题就自己写样例，并保证程序真跑出来等于样例输出。

## 二、代码只能用它认得的语法

解释器是 `js/cpp.js`，**只认**：

- `#include <iostream>` `<cstdio>` `<cmath>` `<iomanip>`、`using namespace std;`
- `int long long short unsigned char double float bool const`
- 一维数组：`int a[105] = {};`、`int a[5] = {1,2,3};`、`const int N = 5; int a[N];`
- `cout <<`（`endl`、字符串、字符、`'\t'`、变量、算式、`fixed`、`setprecision(n)`）
- `cin >> a >> b;`、`printf("%.2f\n", x)`（`%d %f %s %c %%` 和 `.n`）
- `if / else if / else`、`for`、`while`、`break`、`continue`
- `++ -- += -= *= /= %=`、`== != < <= > >= && || !`
- `sqrt` `pow` `fabs` `fmod` `ceil` `floor`

**不认**：自定义函数、`string`、`switch`、`do-while`、`scanf`、`getline`、二维数组、指针、结构体、`#define`、`sizeof`。

程序只读一组数据（样例那一组），不写循环读多组。

## 三、讲解按今天这套写

每道题 2~5 个子问题，每个子问题：

- `title` ≤ 20 字，动词开头
- `lead` 第一人称，一句「我先想什么 / 我怕漏什么」
- `trace` 3~4 段思考链：`看清数据 → 想好怎么算 → 写出来`
- `list` 2~5 条，一条一个动作（≤ 48 字），配表情
- `code[].note`：这**一行**在干什么（≤ 24 字），用词和 list 对得上
- `after`：拿样例数字说屏幕现象（`输入 5，屏幕上出现 15`）
- `think` 正好 3 条：**先看样例数据 → 再问关键一步 → 最后问写错会怎样**
- `gotcha`：一个真会写错、能背下来的写法

再加 `combine.hard` 1~2 块（这题最难的地方）：`title` / `lead` / `list` 2~5 条 / `demo` 2~7 行（`at` 走到哪、`ok` true/false/null、`state` 变量怎么变；**最后一行 ok: null 并说出输出**）/ `tip` 一句口诀。

## 四、输出格式

写 `_build/out/batch_XXX.json`：

```json
{
  "batch": "001",
  "problems": [
    {
      "no": "N001",
      "group": "loop1",
      "n3id": "L001",
      "title": "级数求和",
      "difficulty": "入门",
      "scene": "train",
      "statement": {
        "body": ["一句话说清题目。"],
        "io": ["输入：……", "输出：……"],
        "sampleIn": "3",
        "sampleOut": "1.833",
        "hint": "可选一句提示"
      },
      "steps": [
        {
          "title": "…", "lead": "…", "trace": "… → … → …",
          "list": [ { "icon": "🎯", "text": "…" } ],
          "code": [ { "c": "    int n;", "note": "…" } ],
          "after": "…",
          "think": [ { "q": "…", "a": "…" }, { "q": "…", "a": "…" }, { "q": "…", "a": "…" } ],
          "gotcha": "…"
        }
      ],
      "skeleton": {
        "before": [
          { "c": "#include <iostream>", "note": "打开工具箱" },
          { "c": "using namespace std;", "note": "免写 std::" },
          { "c": "", "note": "" },
          { "c": "int main()", "note": "程序从这里开始" },
          { "c": "{", "note": "函数体开始" }
        ],
        "after": [
          { "c": "    return 0;", "note": "交报告：0 表示一切正常" },
          { "c": "}", "note": "函数体结束" }
        ]
      },
      "combine": {
        "hard": [ { "title": "…", "lead": "…", "list": [ { "icon": "🧮", "text": "…" } ], "demo": [ { "at": "…", "ok": true, "state": "…" } ], "tip": "…" } ]
      }
    }
  ]
}
```

## 五、自检

```
node _build/check.js _build/in/batch_XXX.json _build/out/batch_XXX.json
```

它会**真跑**你写的程序：用 `sampleIn` 跑一遍，输出必须等于 `sampleOut`；还会检查每一步单独跑得通、字段长度、想一想 3 条、hard 结构。`✅` 才算完。

写完只回一句：`batch_XXX 完成：N 道题`。
