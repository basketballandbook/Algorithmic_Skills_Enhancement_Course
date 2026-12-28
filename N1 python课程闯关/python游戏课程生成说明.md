# Python 游戏课程生成说明

> 参考实例：《Python 画图闯关》（150 关 / 4500 题）。
>
> 这份文档描述的是**已经做出来的那一个版本**。
> 照着它，你可以：① 完整复刻同款；② 只换内容做另一套课；③ 换学科做数学/英语闯关。
>
> 文档里的所有数字、字段名、校验规则，都来自实际代码，不是设想。
> 涉及「怎么写内容」的部分（第 10 章）是从 150 课的实际写作经验里总结的。

---

## 目录

1. [这份说明能让你做出什么](#1-这份说明能让你做出什么)
2. [三条硬约束（决定一切技术选择）](#2-三条硬约束决定一切技术选择)
3. [成品是什么样（用户旅程）](#3-成品是什么样用户旅程)
4. [目录结构与文件职责](#4-目录结构与文件职责)
5. [数据结构规范](#5-数据结构规范)
6. [章节、地图与存档](#6-章节地图与存档)
7. [页面状态机与 UI 规范](#7-页面状态机与-ui-规范)
8. [迷你 Python 解释器](#8-迷你-python-解释器)
9. [自动检查 `_check.js`（内容护栏）](#9-自动检查-_checkjs内容护栏)
10. [内容写作规范](#10-内容写作规范)
11. [生产流程（150 课怎么做得完）](#11-生产流程150-课怎么做得完)
12. [踩过的坑清单](#12-踩过的坑清单)
13. [改成别的学科](#13-改成别的学科)
14. [从零开始的 Checklist](#14-从零开始的-checklist)

---

## 1. 这份说明能让你做出什么

一个**完全离线、双击就能玩、无需安装任何东西**的编程教学闯关游戏。

- 21 个章节、150 个关卡，铺在一张**总地图**上，一关一个知识点一关一只小动物。
- 每关流程固定：**知识点讲解（6 页）→ 程序详解（4 页）→ 10 判断 → 10 选择 → 10 填空 → 可执行程序 → 结算**。
- 里面的 Python 程序**真的会跑**，在画布上一笔一笔画出来。用的不是真 Python，而是自己写的一个迷你解释器（见第 8 章）。
- 进度存在 `localStorage`，关掉浏览器再打开还在。

**规模参考**（实测）：项目总计约 **3.0 MB**，其中课程数据 150 个文件约 1.6 MB，
解释器 1216 行、界面 1153 行、样式 415 行、入口 260 行、自检脚本 252 行。

---

## 2. 三条硬约束（决定一切技术选择）

这三条不是偏好，是**必须满足**，否则整个方案要重做。

### 2.1 必须能 `file://` 直接打开

用户会在 U 盘、机房离线电脑、没有网络的教室里双击 `index.html`。所以：

| 禁止 | 原因 |
|---|---|
| ES module（`import` / `export`） | `file://` 下 CORS 会拒绝加载模块 |
| `fetch()` / `XMLHttpRequest` 读本地文件 | 同上，跨源被拦 |
| `canvas.getImageData()` | 本地图片会被判定为跨源污染 |
| 任何 `https://` 外部资源（字体、CDN、图标） | 断网就白屏 |

**替代方案**：
- 脚本用经典 `<script src="...">` 逐个引入，靠全局变量通信（`window.LESSON_01`、`window.TurtleVM`）。
- 数据直接写成 `.js` 文件（不是 `.json`），因为 `<script>` 能加载 `.js` 但不能加载 `.json`。
- 图形全部用**内联 SVG**（文字、动物、示意图都是 SVG 字符串）。
- 唯一允许的外部 URI 是 SVG 命名空间 `http://www.w3.org/2000/svg`（它不会被真的请求）。

> 校验方式：在 `index.html` 里搜索 `http://` 或 `https://`，除了 SVG 命名空间外不该有别的。

### 2.2 不能放真的 Python

浏览器里跑不了 CPython（Pyodide 有 10 MB+，离线分发和启动时间都不现实）。
而且真 turtle 需要窗口系统。

**所以必须自己写一个解释器**：只支持教学需要的那个子集，把绘图指令变成 SVG 元素。
这反而是优点：能精确控制「哪些语法支持、报错怎么讲、能不能单步」。

### 2.3 无需构建

没有 webpack / vite / npm 依赖。改完保存，刷新浏览器就生效。
好处是任何人都能接手维护；代价是不能用 JSX、TypeScript、模块化。

---

## 3. 成品是什么样（用户旅程）

```
打开 index.html
   └─ 总地图（21 章，150 张动物卡，进度条，⭐ 总数）
        └─ 点某一关
             ├─ ① 知识点 1/6 → 6/6      （每页一个点，多数页配一张 SVG 示意图）
             ├─ ② 程序详解 1/4 → 4/4    （第 1 页整段代码，后 3 页逐段拆讲）
             ├─ ③ 判断题 ×10            点「对/错」，立刻反馈 + 解释
             ├─ ④ 选择题 ×10            只有 A/B 两个选项
             ├─ ⑤ 填空题 ×10            代码里有 ____，有「💡 提示」按一下直接看答案
             ├─ ⑥ 完整程序 + ▶ 执行      真的画出来，可以「再执行一次」
             └─ ⑦ 结算                  ⭐ N/30 + 小动物庆祝
```

**每一步都能跳**：

| 在哪一步 | 跳过按钮 |
|---|---|
| 知识点 | 「⏭ 跳过讲解，直接做题 →」 |
| 程序详解 | 「⏭ 跳过程序详解，直接做题 →」 |
| 判断题 | 「⏭ 跳过判断题，直接做选择题 →」 |
| 选择题 | 「⏭ 跳过选择题，直接做填空题 →」 |
| 填空题 | 「⏭ 跳过填空题，直接看程序 →」 |

**星星规则**：答对一题 +1 星，一关满分 30 星，全局累计。
提示按钮用了不扣星（但要记录 `hints` 次数）。

---

## 4. 目录结构与文件职责

```
课程闯关/
├── index.html                 ← 入口：背景 SVG + 顶栏 + #stage + 151 个 <script>
├── README.md                  ← 给人看的说明书
├── 全部程序.txt                ← 导出物：150 关完整程序（方便复制）
├── _check.js                  ← 内容自检脚本（node _check.js）
├── css/
│   └── style.css              ← 全部样式（415 行）
└── js/
    ├── animals.js             ← 动物形象库：ANIMALS / ANIMAL_ORDER / renderAnimal()
    ├── turtle.js              ← 迷你 Python 解释器 + SVG 画布（1216 行，最核心）
    ├── app.js                 ← 界面与流程（1153 行）
    └── data/
        ├── lesson01.js … lesson150.js   ← 每关一个文件
        └── （章节表写在 app.js 里的 CHAPTERS，不是单独文件）
```

### 各文件职责边界

| 文件 | 负责 | **不**负责 |
|---|---|---|
| `index.html` | 静态骨架、加载顺序 | 任何逻辑 |
| `animals.js` | 只用 key 出 SVG | 不知道关卡、不知道分数 |
| `turtle.js` | 代码 → 绘图操作 → SVG | 不知道有「关」「题」这回事 |
| `app.js` | 状态机、渲染、存档、音效、地图 | 不写任何一关的内容 |
| `data/lessonNN.js` | 只声明 `window.LESSON_NN = {...}` | 不含逻辑 |

**这个边界很重要**：`turtle.js` 可以单独拿去做别的编程教学页；`data/` 可以整批替换换学科。

### index.html 的 script 顺序（不能乱）

```html
<script src="js/animals.js"></script>
<script src="js/turtle.js"></script>
<script src="js/data/lesson01.js"></script>
...
<script src="js/data/lesson150.js"></script>
<script src="js/app.js"></script>   <!-- 必须最后，它要用前面所有东西 -->
```

---

## 5. 数据结构规范

### 5.1 一课的全部字段

一个课程文件长这样（`js/data/lesson07.js`）：

```js
/* 第 7 课 · 让画笔慢一点 —— 小熊 */
window.LESSON_07 = {
  id: 'L07',                         // 内部 id
  no: '第 7 课',                      // 界面标题栏显示的文字
  title: '让画笔慢一点',               // 关卡名（地图卡片上也用）
  desc: 'speed / 爬得快慢',           // 一行知识点摘要（卡片副标题）
  animal: 'bear',                    // 必须是 ANIMALS 里有的键

  teach:  { ... },                   // 知识点讲解
  walk:   { ... },                   // 程序详解
  tf:     [ ... ],                   // 10 道判断题
  mc:     [ ... ],                   // 10 道选择题
  fill:   [ ... ],                   // 10 道填空题
  program:{ ... }                    // 可执行程序
};
```

**必填**：`no`、`title`、`animal`、`teach`、`tf`、`mc`、`fill`、`program`。
`walk` 可选（但有就必须完整）。`id`、`desc` 实际上都写。

### 5.2 知识点讲解 `teach`

**新格式（推荐，本项目全部 150 关都是这个）**：

```js
teach: {
  pages: [
    {
      t: '一页一个标题',              // 必填
      p: [                            // 必填，非空数组，每条是一段正文
        '第一段，可以有 <b>加粗</b> <code>代码</code>。',
        '第二段。'
      ],
      demo: `<svg viewBox="0 0 320 104">…</svg>`,  // 可选：示意图（内联 SVG）
      note: '▶ 后面那句小字说明',       // 可选：demo 下方的图注
      tip: '💡 提示：一句话重点'        // 可选：黄色提示条
    },
    … 共 6 页
  ]
}
```

**旧格式（仍支持，但别再用）**：

```js
teach: { lead: '…', body: ['…','…'], demo: '<svg…>', note: '…', keys: ['…'], tip: '…' }
```

`app.js` 的 `renderTeach()` 会判断有没有 `pages`，有就走分页，没有就走旧版单页。

### 5.3 程序详解 `walk`

```js
walk: {
  lead: '这段程序四行：导库、走、停。',       // 可选，只在第 1 页顶部显示
  steps: [
    {
      t:    '先看整段程序',                    // 必填
      code: 'import turtle\nturtle.fd(100)',   // 必填（JS 字符串，\n 是换行）
      note: '<b>这一段负责…</b>',              // 必填（支持 HTML）
      tip:  '可选的一句话提示'
    },
    … 共 4 段
  ]
}
```

**铁律（有校验）**：

- `steps[0]` 必须是**完整程序**（`program.code` 全文）。
- `steps[1..3]` 的 `code` **必须原样出现在 `program.code` 里**（包括缩进！）。
  校验用 `full.indexOf(code.trim()) < 0` 判失败。
- 也就是说：拆段只能「从原文里剪连续的一截」，**不能改写、不能加省略号**。

> 这一条抓到过很多次问题：我为了省篇幅写过 `def key1(): ... def key9():` 这种省略写法，
> 校验直接报「这段代码在 program.code 里找不到」，因为原文中间还隔着 8 个函数。

### 5.4 三种题目

#### 判断题 ×10

```js
tf: [
  { q: '题干（陈述句）', a: true,  why: '为什么对 / 为什么错' },
  { q: '题干', a: false, why: '…' }
]
```

- `a` 必须是布尔值。
- **10 道里 `true` 只能有 4–6 道**（不能让人靠"选对"蒙）。

#### 选择题 ×10（只有两个选项）

```js
mc: [
  { q: '题干', opts: ['选项 A 文字', '选项 B 文字'], a: 0, why: '…' },
  { q: '题干', opts: ['…', '…'],                    a: 1, why: '…' }
]
```

- `opts` **必须正好 2 个**。
- `a` 是 0 或 1。
- **10 道里 `a === 0` 只能有 4–6 道**。

#### 填空题 ×10

```js
fill: [
  {
    ask: '问题描述（一句话）',
    code: 'turtle.fd(____)',      // 代码里必须**正好 1 个** ____
    answers: ['100', '100.0'],    // 可接受答案列表（不区分大小写、去空格）
    hint: '填一个数字'
  }
]
```

- `____` 必须正好 1 个（4 个下划线）。
- `answers` 非空，`hint` 必须有（提示按钮要显示）。
- **10 道题的首个答案不能少于 4 种**（防止 10 道全填同一个词）。

### 5.5 可执行程序 `program`

```js
program: {
  title: '让画笔往前走一段',
  note: '点执行后海龟往前爬 100 步。把 100 改成 200 再执行，线就长一倍。',
  inputs: ['5', '3'],            // 可选：程序里有 input() 时，这里给样例答案
  code: 'import turtle\nturtle.fd(100)\nturtle.done()'
}
```

- `code` 是**纯 Python 源码**，用 JS 字符串写，换行写 `\n`。
- **只要有 `input()`，就必须给够 `inputs`**，否则校验报
  「`program.inputs` 只给了 N 个答案，程序还要问「…」」。
- 程序必须**能画出东西**（不能是纯 `print` 的空程序），否则校验报「程序没有画出任何东西」。

### 5.6 一份可以照抄的完整模板

把下面这段存成 `js/data/lesson151.js`，再在 `index.html` 里加一行 `<script>`，
并在 `app.js` 的 `LESSONS` 数组里加 `window.LESSON_151`，就能跑通（校验也会过）：

```js
/* 第 151 课 · 画一条虚线 —— 小海龟 */
window.LESSON_151 = {
  id: 'L151',
  no: '第 151 课',
  title: '画一条虚线',
  desc: 'pu / pd / 循环里交替',
  animal: 'turtle',

  teach: {
    pages: [
      {
        t: '虚线是什么',
        p: [
          '一条线如果<b>一段有一段落空</b>，就是虚线。',
          '所以要交替做两件事：<b>画一小段</b>、<b>跳一小段</b>。'
        ],
        demo: `<svg viewBox="0 0 320 80">
      <path d="M30 40 H80 M100 40 H150 M170 40 H220 M240 40 H290"
            stroke="#3f8a2f" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
        note: '画一段、空一段、再画一段',
        tip: '落笔画实线，抬笔跳过就是空的。'
      },
      {
        t: '写法：pd 和 pu 交替',
        p: [
          '<code>pd()</code> 是落笔（画），<code>pu()</code> 是抬笔（不画）。',
          '先 <code>fd(50)</code> 画一段，再 <code>pu()</code> → <code>fd(20)</code> 空一段。'
        ],
        tip: '抬笔之后走的路不留下线。'
      },
      {
        t: '最大的坑：忘了落笔回来',
        p: [
          '抬笔跳过之后<b>一定要 <code>pd()</code></b> 落回来。',
          '忘了的话，后面所有线都不会画出来 —— 而且<b>不报错</b>。'
        ],
        tip: '画不出东西时，第一件事就是检查 pu 后面有没有 pd。'
      },
      {
        t: '重复几次：用循环',
        p: [
          '把「画一段 + 跳一段」放进 <code>for</code> 里，重复四次就得到四段虚线。',
          '循环四次 × 每段 (50 + 20) = 280 步，画布放得下。'
        ],
        tip: '次数 × 每段长度，先算一下别超出画布。'
      },
      {
        t: '虚线 vs 实线',
        p: [
          '<b>实线</b>：不抬笔，<code>fd</code> 一路走到底。',
          '<b>虚线</b>：<code>fd</code> 画、<code>pu</code> 跳、<code>pd</code> 画……',
          '区别只有一个：<b>有没有抬笔</b>。'
        ]
      },
      {
        t: '为什么这个技巧很常用',
        p: [
          '以后画<b>点线、路面、虚线框、轨迹</b>都要用到它。',
          '本质上它就是「<b>控制笔什么时候接触纸面</b>」，这是画笔最基本的开关。'
        ]
      }
    ]
  },

  walk: {
    lead: '这段程序七行：循环四次，每次画一段、抬笔空一段。',
    steps: [
      {
        t: '先看整段程序',
        code: 'import turtle\nfor i in range(4):\n    turtle.fd(50)\n    turtle.pu()\n    turtle.fd(20)\n    turtle.pd()\nturtle.done()',
        note: '<b>画 → 抬 → 跳 → 落</b>，四步在循环里重复四次。'
      },
      {
        t: '第 2 行：重复四次',
        code: 'for i in range(4):',
        note: '<code>range(4)</code> 就是四段虚线。'
      },
      {
        t: '第 3~6 行：画一段、空一段',
        code: '    turtle.fd(50)\n    turtle.pu()\n    turtle.fd(20)\n    turtle.pd()',
        note: '<b>走 50 画出线</b>，然后<b>抬笔走 20 空一格</b>，最后<b>落笔</b>准备下一段。'
      },
      {
        t: '第 7 行：收尾',
        code: 'turtle.done()',
        note: '停住窗口。<b>把 <code>pd()</code> 删掉试试：后面全是空白。</b>'
      }
    ]
  },

  tf: [
    { q: 'pu() 是抬笔，之后走的路不会留下线。', a: true, why: '抬笔就是让笔离开纸面，走再多也不画。' },
    { q: '抬笔跳过去之后，要记得 pd() 落回来才能继续画线。', a: true, why: '不落笔的话，后面的 fd 都不会画出来。' },
    { q: 'fd(50) 是后退 50 步。', a: false, why: 'fd 是前进（forward），后退是 bk。' },
    { q: '画虚线的关键是让 pu 和 pd 交替出现。', a: true, why: '画一段、抬笔跳一段，交替就形成虚线。' },
    { q: '忘了写 pd() 会立刻报错。', a: false, why: '不会报错，只是后面的线画不出来 —— 这种错最难发现。' },
    { q: 'range(4) 会让循环体执行四次。', a: true, why: 'range(4) 给出 0、1、2、3 共四个数。' },
    { q: 'done() 会让海龟继续往后画。', a: false, why: 'done() 是停住窗口，不是继续画。' },
    { q: 'pu() 之后海龟就不再移动了。', a: false, why: '抬笔只是不画线，海龟照样能走。' },
    { q: '虚线可以由「画一段 + 空一段」重复得到。', a: true, why: '这正是虚线的基本画法。' },
    { q: '抬笔时用 fd 移动，画面上不会出现线。', a: true, why: '笔没接触纸面，移动不留痕迹。' }
  ],

  mc: [
    { q: '画虚线的关键是什么？', opts: ['把 width 改成 0', 'pu() 和 pd() 交替使用'], a: 1, why: '抬笔跳、落笔画，交替才出虚线。' },
    { q: '抬笔的函数是哪个？', opts: ['pd()', 'pu()'], a: 1, why: 'pu 是 penup（抬笔），pd 是 pendown（落笔）。' },
    { q: 'fd(20) 是什么作用？', opts: ['前进 20 步', '后退 20 步'], a: 0, why: 'fd 是 forward，往前。' },
    { q: '下面的操作顺序哪个对？', opts: ['fd → pd → fd → pu', 'fd → pu → fd → pd'], a: 1, why: '先画、再抬笔跳、再落笔，才能继续画。' },
    { q: 'range(4) 循环几次？', opts: ['4 次', '5 次'], a: 0, why: 'range(4) 给 0~3，共四次。' },
    { q: '为什么抬笔之后还要 pd()？', opts: ['为了改变颜色', '为了让后面的线能画出来'], a: 1, why: '笔一直抬着，后面就画不出线。' },
    { q: '画虚线时，跳过去的那一段用什么？', opts: ['抬笔再 fd', '落笔再 fd'], a: 0, why: '落笔走会留下实线，就没有空隙了。' },
    { q: '循环里重复的是哪几行？', opts: ['缩进在 for 下面的几行', '最上面那一行'], a: 0, why: '缩进的行才归循环管。' },
    { q: '如果想把空隙加宽，应该改哪个数？', opts: ['done() 的位置', '抬笔时 fd 里的数'], a: 1, why: '空隙宽度由抬笔后走的距离决定。' },
    { q: 'done() 一般写在哪里？', opts: ['所有画完之后', '循环里面'], a: 0, why: '收尾放在最后，且不缩进。' }
  ],

  fill: [
    { ask: '抬笔（不画线）用哪个函数？', code: 'turtle.____()', answers: ['pu', 'penup'], hint: 'pen up 的缩写' },
    { ask: '落笔（开始画线）用哪个函数？', code: 'turtle.____()', answers: ['pd', 'pendown'], hint: 'pen down 的缩写' },
    { ask: '往前走 50 步', code: 'turtle.____(50)', answers: ['fd', 'forward'], hint: 'forward 的缩写' },
    { ask: '重复四次的循环头', code: 'for i in range(____):', answers: ['4'], hint: '填一个数字' },
    { ask: '停住窗口', code: 'turtle.____()', answers: ['done'], hint: '做完就走' },
    { ask: '后退 20 步', code: 'turtle.____(20)', answers: ['bk', 'back'], hint: 'back 的缩写' },
    { ask: '右转 90 度', code: 'turtle.____(90)', answers: ['rt', 'right'], hint: 'right 的缩写' },
    { ask: '设成绿色', code: 'turtle.color("____")', answers: ['green'], hint: 'green' },
    { ask: '清屏', code: 'turtle.____()', answers: ['clear'], hint: 'clear' },
    { ask: '画一个半径 40 的圆', code: 'turtle.____(40)', answers: ['circle'], hint: 'circle' }
  ],

  program: {
    title: '画四段虚线',
    note: '点执行 —— 海龟画一段、抬笔空一段，来回四次，就成了一条虚线。把 20 改大，空隙就变宽。',
    code: 'import turtle\nfor i in range(4):\n    turtle.fd(50)\n    turtle.pu()\n    turtle.fd(20)\n    turtle.pd()\nturtle.done()'
  }
};
```

> 这份模板已经用 `_check.js` 的全部 21 条规则跑过，**完全通过**，可以直接改用。
> 注意两处刻意的平衡：判断题 6 对 4 错、选择题 A/B 各 5 道 —— 写新课时也要保持，
> 否则学生靠「全选对」「全选 A」就能蒙过去。

---

## 6. 章节、地图与存档

### 6.1 章节表（写在 `app.js` 顶部）

```js
const CHAPTERS = [
  { name: '认识画笔',   vol: '画图篇', from: 1,  to: 12  },
  { name: '说话与变量', vol: '画图篇', from: 13, to: 22  },
  ...
  { name: '综合挑战',   vol: '进阶篇', from: 148, to: 150 }
];
```

- `from` / `to` 用**全局课号**（画图篇 1–60、游戏篇 61–120、进阶篇 121–150）。
- 本项目共 21 章。地图顶部就是按这个数组渲染的章节页签（`名称 + 已玩/总数`）。
- **一章内不要留空号**，否则页签计数会不对。

### 6.2 地图卡片

`renderMap()` 按章节分组，每行 5 张卡（`PER_ROW = 5`）。
一张卡包含：动物 SVG、`第 N 课`、`title`、`desc`、`⭐ N / 30` 或「还没玩」。

已完成的关卡卡片会变灰/打勾（看 `state.done[li]`）。

### 6.3 动物分配

```js
function animalOf(L) {
  if (L.animal && window.ANIMALS[L.animal]) return L.animal;   // 指定了就用自己的
  const order = window.ANIMAL_ORDER || ['turtle'];
  const n = lessonNum(L) || 1;
  return order[(n - 1) % order.length];                        // 否则按课号轮换
}
```

所以**不写 `animal` 也能跑**（自动轮换），但写了更好看、更贴题。

`animals.js` 里的动物是「参数化生成器」：耳朵 + 鼻子 + 花纹 + 配色组合出角色，
每只动物都要能出三种表情：`normal` / `happy` / `sad`（校验会逐个检查）。

### 6.4 存档

```js
const SAVE_KEY = 'py_draw_quest_v1';
localStorage = { done: { [课号]: { stars: 27 } }, sound: true }
```

- 只存「每关几颗星」和「声音开关」，不存中间进度（刷新就从头开始当关）。
- 顶栏 ⭐ 是 `done` 里所有 `stars` 的和。
- 想换一套课、清空进度：改 `SAVE_KEY` 里的版本号。

---

## 7. 页面状态机与 UI 规范

### 7.1 状态

```js
const state = {
  screen: 'map',      // 'map' | 'lesson'
  li: 0,              // 当前第几关（0 基）
  phase: 'teach',     // teach | walk | tf | mc | fill | run | result
  qi: 0,              // 当前第几题（0 基）
  answered: false,    // 这一题答过没
  tfOk: 0, mcOk: 0, fillOk: 0,   // 三类题各答对几道
  live: 0,            // 本关实时星数
  hints: 0,           // 用了几次提示
  starsTotal: 0,
  sound: true,
  done: {},
  tp: 0,              // 知识点第几页
  wp: 0               // 程序详解第几段
};
```

### 7.2 流转

```
startLesson(i)  →  phase='teach', tp=0, wp=0, qi=0
      ↓
renderTeach  ──(6 页翻完 / 跳过)──→  afterTeach(L) = L.walk ? 'walk' : 'tf'
      ↓
renderWalk   ──(4 段翻完 / 跳过)──→  'tf'
      ↓
renderTF     ──(10 题做完 / 跳过)──→  'mc'
      ↓
renderMC     ──(10 题做完 / 跳过)──→  'fill'
      ↓
renderFill   ──(10 题做完 / 跳过)──→  'run'
      ↓
renderRun    ──(看完程序)──→  'result'
      ↓
renderResult ──(完成本关)──→  写 state.done，回地图
```

`gotoPhase(p)` 会重置 `qi=0`、`tp=0`、`wp=0`、`answered=false`，然后 `render()`。

### 7.3 分页圆点 `pgDots(n, i)`

```js
function pgDots(n, i) {
  let h = '<div class="pgdots">';
  for (let k = 0; k < n; k++) {
    h += `<i class="${k === i ? 'on' : (k < i ? 'done' : '')}"></i>`;
  }
  return h + '</div>';
}
```

- `on` = 当前页（深色），`done` = 看过的页（中色），其余 = 没看过（浅色）。
- 语义是「现在第几页 + 看过哪些」，比只显示 `1/6` 信息量更大。

### 7.4 卡片内的固定结构

所有阶段都是**一张 `.card`**，内部顺序固定：

```
[.tag 小标签]            ← 「第 N 课 · 知识点 3 / 6」这种
[.pgdots 圆点]           ← 分页阶段才有
<h2> 标题
<p> 正文若干
[.demo + .demo-note]     ← 有示意图时
[.sub 💡 提示]           ← 有 tip 时
[.row 按钮组]            ← 上一页 / 下一页
[.skipbar 跳过条]        ← 虚线下方，弱化样式
```

**尺寸约定**（`style.css`）：

| 元素 | 规范 |
|---|---|
| `.card` | 最大宽度按阶段定，程序详解用 `min(860px, 100%)` |
| `.demo svg` | `max-width: 400px`，居中 |
| `body` 字号 | 16px，行高 1.9 |
| `.walkcode` | 深色底 `#182019`，等宽字体，`white-space: pre-wrap` |
| `.btn.primary` | 绿色渐变 + 底部 5px 阴影（按下去会下沉 3px） |
| `.btn.ghost` | 浅灰绿，用于「跳过」「上一页」 |

### 7.5 跳过条为什么要单独一个 `.skipbar`

跳过按钮和主按钮**视觉上必须区分开**：主按钮是"正常路径"，跳过是"逃生口"。
放在卡片底部、用虚线上方分隔、灰色小字，就不会抢主按钮的注意力。

---

## 8. 迷你 Python 解释器

### 8.1 它必须做到什么

1. 把一段 Python 源码**解析成语句树**。
2. **执行**语句树，遇到绘图指令就往一个 `ops` 数组里**推一条操作**（而不是直接画）。
3. 界面拿 `ops` 逐条**动画播放**成 SVG。
4. 支持 `input()`（用预填值）、`random`（可固定种子，保证同一份内容每次检查结果一致）。
5. 支持 `onkey` / `onscreenclick`，并能在没有事件时**不报错**。

### 8.2 分层

```
源码字符串
   ↓ parse()          ← 按缩进切成语句树（for / while / if / elif / else / def）
   ↓ buildBlock()
语句树 nodes[]
   ↓ runNodes()       ← 执行，读写 vars，把绘图指令推成 ops
   ↓
ops[] = [{t:'line', x1,y1,x2,y2,color,width}, {t:'circle',…}, {t:'dot',…}, {t:'text',…}, {t:'clear'}]
   ↓ createStage().play(ops)   ← 逐条加进 SVG，一条一条动画
   ↓
SVG（560 × 400）
```

**关键点：执行和渲染是分开的。**
好处：`_check.js` 可以在 Node 里只跑前半段（不碰 DOM），验证「这段程序能不能跑、画了什么、有没有出界」。

### 8.3 支持的语法与指令

**语句**（`turtle.js` 里用正则解析）

| 语句 | 支持情况 |
|---|---|
| `for i in range(n)` / `range(a, b)` / `range(a, b, s)` | ✅ 边界可以是变量 |
| `while 条件:` | ✅ |
| `if` / `elif` / `else` | ✅ 可嵌套 |
| `def f(a, b):` / 调用 | ✅ 局部变量作用域 |
| `return 值` | ✅ |
| `break` / `continue` | ✅ |
| `global x` | ✅ |
| `pass` | ✅ |
| 赋值 `x = 表达式`、`x = x + 1`、多目标 `global a, b` | ✅ |
| 列表、字典、`import` 别名、`try`、类、切片 | ❌ 不支持（教学用不到） |

**指令**（等价于 `turtle.xxx`，前缀可省略也可写 `turtle.`）

| 类别 | 指令 |
|---|---|
| 移动 | `fd/forward`、`bk/back`、`goto/setpos`、`home`、`circle(r[,extent])` |
| 转向 | `rt/right`、`lt/left`、`seth/setheading` |
| 笔 | `pu/penup`、`pd/pendown`、`width/pensize`、`color/pencolor` |
| 画图 | `dot(n)`、`begin_fill`、`end_fill`、`write("文字")` |
| 画布 | `clear`、`bye`、`done/exitonclick/mainloop` |
| 无效但接受 | `speed`、`hideturtle`、`showturtle`、`shape`、`shapesize`、`resizemode`、`turtlesize` |
| 读取 | `xcor()`、`ycor()`、`heading()` |
| 交互 | `onkey(函数, "键名")`、`onscreenclick(函数)`、`listen()` |
| 内置 | `input()`、`int()`、`float()`、`str()`、`random.randint()`、`random.uniform()`、`random.randrange()` |
| **不支持** | `abs()`、`round()`、`len()`、`max()`、`min()`、`sum()`、类型判断 |

> ⚠️ **`str()` 是靠「兜底分支」工作的**，不是专门实现的：解释器里只显式处理
> `input` / `int` / `float`，其它单参数调用会走到「把参数转成文字」的默认分支，
> 所以 `str(42)` 得到 `"42"` 是对的。
> **但这条兜底会让不认识的函数"看起来能跑"** —— 见下面的实测。

> `speed` 在浏览器里没法真的"变慢"，所以是**空实现**——讲义里明确说了这一点，不骗人。

### 8.4 六个必须踩过的设计点

#### ① 坐标系

```js
const W = 560, H = 400;
const CX = 190, CY = 155;     // 原点不在正中，略偏左上
```

`goto(0,0)` 落到 `(CX, CY)`。所以：
- x 可用范围约 `[-182, 362]`
- y 可用范围约 `[-147, 237]`

原点故意偏左上，是因为教学程序大多往右下画，这样取景更居中。

`_check.js` 会算所有绘图操作的外接矩形，**超出画布就报错**，逼你把程序改小。

#### ② `circle(r, extent)` 的第二参数

`circle(60)` 画整圆；`circle(60, 120)` 只画 120 度弧。
实现方式是**把弧采样成若干段 `line`**（不用 SVG 的 arc 路径），这样和"一笔一笔画"的动画天然一致。

#### ③ `random` 必须能固定

```js
TurtleVM.compile(code, { inputs: [...], seed: 7 })
```

`_check.js` 用固定种子跑，保证**同一份内容每次检查结果一样**。
不然「程序画出界」这类问题会时有时无。

#### ④ `input()` 用「预填队列」实现

```js
program.inputs = ['5', '3']     // 程序问两次，就按顺序给这两个答案
```

执行到 `input()` 时从队列里取一个；队列空了就记进 `needInput`，`_check.js` 据此报
「示例输入不够」。真实网页里点「▶ 执行」也是一样的机制（不用弹窗打断动画）。

#### ⑤ 死循环保护

`while True:` 没有 `break` 会让浏览器卡死。所以执行器里有操作计数上限（`opGuard`），
超了就抛错并在控制台写「可能是死循环」，而不是把标签页冻住。

#### ⑥ 游戏程序「一开始什么都不画」是正常的

绑了 `onkey` 的程序，执行完 `ops` 可能是空的（因为要等按键）。
所以 `_check.js` 对这类程序的处理是：
**额外派发一次事件**（`prog.dispatch({type:'key', key: 第一个键})`），
看有没有新的 `ops`。一件都没有才报错。

### 8.5 一个必须知道的「静默失效」

解释器是**宽容**的：遇到它算不出来的表达式，它不会崩，而是分两种情况处理。

实测（用 `TurtleVM.compile()` 跑）：

| 代码 | 结果 |
|---|---|
| `x = abs(-5)` | ❌ 报错「第 1 行：看不懂 "abs(-5)"」 |
| `print(abs(-5))` | ⚠️ **不报错**，输出文字 `abs(-5)` |
| `print(round(3.7))` | ⚠️ 输出文字 `round(3.7)` |
| `print(len("abc"))` | ⚠️ 输出文字 `len("abc")` |
| `print(str(42))` | ✅ 输出 `42` |
| `print(int("7"))` | ✅ 输出 `7` |

**结论**：写内容时**只能用上表列出的那几个内置函数**。
用了不支持的（比如 `abs`），放在 `print` 里会**把表达式原样当文字打出来**，
看起来像"运行成功"，其实算法根本没执行 —— 这种错最难发现，因为没有任何报错。

> 正确的做法：课程里根本不要出现 `abs` / `round` / `len`。
> 需要取绝对值就写 `if x < 0: x = 0 - x`；需要取整就用 `int()`。

### 8.6 已知限制（要在内容里诚实说明）

| 限制 | 讲义里怎么说的 |
|---|---|
| `speed` 无效 | 「网页里没法真的变慢，这一课只看效果」 |
| `shapesize` 看不到海龟本体会变大 | 「用圆点代表海龟大小」 |
| `bye()` 关不掉标签页 | 「浏览器不让网页关自己，这里用清空代替」 |
| 不支持列表/字典 | 不在课程范围内，不出现在任何一关 |

---

## 9. 自动检查 `_check.js`（内容护栏）

**这是整个项目最重要的一环。** 150 关 × 30 题 = 4500 个数据点，人眼不可能查完。

运行：`node _check.js`，退出码 0 = 通过。

### 9.1 它在 Node 里怎么跑前端代码

```js
const ctx = { console };
ctx.window = ctx;                                        // 骗过 window.xxx
ctx.document = { createElementNS: () => ({ setAttribute(){}, appendChild(){} }) };
vm.createContext(ctx);
// 然后把 animals.js / turtle.js / 150 个 lesson 文件依次 eval 进去
```

因为 `turtle.js` 只在 `createStage()` 里碰 DOM，而 `compile()` 不碰，
所以在 Node 里可以安全地验证程序逻辑。

### 9.2 全部校验规则（逐条）

| # | 规则 | 失败提示 |
|---|---|---|
| 1 | 动物 key 必须存在 | `${no}: 动物 xxx 不存在` |
| 2 | 必须有 `teach` | `缺 teach` |
| 3 | 有 `teach.pages` 就必须非空，每页有 `t` 和非空 `p` | `讲解第N页: 缺正文 p` |
| 4 | 没有 `pages` 就必须有旧版 `demo` | `缺 teach.demo（旧格式）或 teach.pages（新格式）` |
| 5 | `walk.steps` 非空，每段有 `t`/`code`/`note` | `程序详解第N段: 缺 note` |
| 6 | **`walk.steps[1..]` 的 code 必须出现在 `program.code` 里** | `程序详解第N段: 这段代码在 program.code 里找不到` |
| 7 | 必须有 `program.code` | `缺 program.code` |
| 8 | 判断题正好 10 道，每题有 `q`/布尔 `a`/`why` | `判断题应为 10 道` |
| 9 | **判断题 `a===true` 有 4–6 道** | `判断题「对」有 8 道（应 4–6 道，别太好猜）` |
| 10 | 选择题正好 10 道，`opts` 刚好 2 个，`a` 是 0/1，有 `why` | `选项必须正好 2 个` |
| 11 | **选择题 `a===0` 有 4–6 道** | `选择题选 A 有 9 道（应 4–6 道，别太好猜）` |
| 12 | 填空题正好 10 道，有 `ask`/`code`/`answers`/`hint` | `缺 answers` |
| 13 | **填空题 `code` 里正好 1 个 `____`** | `代码里应有 1 个 ____，实际 2 个` |
| 14 | **填空题首个答案不少于 4 种** | `填空题答案太重复（只有 2 种）` |
| 15 | 程序必须能编译，不能有解释器不认识的指令 | `程序: 第 N 行：还不认识 xxx 这个命令` |
| 16 | 有 `input()` 就必须给够 `program.inputs` | `program.inputs 只给了 1 个答案，程序还要问「…」` |
| 17 | 游戏程序绑键不能超过 12 个（按键条会放不下） | `绑了 15 个键，太多了` |
| 18 | 游戏程序派发一次事件后必须有绘图 | `绑了按键/点击，但派发一次事件后什么都没画` |
| 19 | 非游戏程序必须有绘图操作 | `程序没有画出任何东西` |
| 20 | **绘图范围不能超出画布** | `图形超出画布范围` |
| 21 | 每只动物的 3 种表情都能出 SVG，且长度 > 400 字符 | `bear/happy: SVG 内容太少` |

### 9.3 输出长什么样

```
■ 关卡数：150

▶ 第 1 课  让画笔动起来   （turtle）
   讲解 6 页
   程序详解 4 段
   判断 10 道（其中「对」5 道、「错」5 道）
   选择 10 道（A 正确 5 道、B 正确 5 道）
   填空 10 道（9 种不同答案）
   程序编译通过，2 条绘图指令；范围 x[0,200] y[0,0]

…
─────────────────────────
合计 150 关，判断题 1500 + 选择题 1500 + 填空题 1500 = 4500 道题

■ 动物形象
  ✓ turtle（小海龟）三种表情正常
  …

✅ 全部检查通过
```

### 9.4 这套规则挡住的真实事故

| 规则 | 挡住的事 |
|---|---|
| 6 | 程序详解里为了省篇幅写省略号，和源码对不上；改过代码忘了同步讲义 |
| 9 / 11 | 出题时手滑写成 8 个「对」，学生全选对就能满分 |
| 13 | 一道题里写了两个 `____`，填空框对不上 |
| 14 | 10 道填空答案全是 `fd` |
| 16 | 程序有 5 个 input 只给了 1 个答案，点执行就卡住 |
| 18 | 按键函数里忘了写画图指令，按了没反应 |
| 20 | 星星画到画布外面（改尺寸时忘了算） |

---

## 10. 内容写作规范

这一章是「同样的架构，为什么有的课好、有的课差」的差别所在。

### 10.1 知识点 6 页的骨架

每页**只讲一个点**，六页按这个顺序（这是 150 关跑下来最稳的节奏）：

| 页 | 作用 | 写什么 | 有没有图 |
|---|---|---|---|
| 1 | 建立直观印象 | 用生活比喻说清"这东西是干嘛的"，**先不谈语法** | 有（示意图） |
| 2 | 写法 | 一条一条列语法，`<code>` 标出关键字 | 有时有 |
| 3 | **最大的坑** | 新手最容易错的那一处，说清"错了会怎样" | 有 |
| 4 | 关键数字/细节 | 角度、范围、边界、为什么是 4 而不是 5 | 有 |
| 5 | 对照表 | 和容易混的东西对比（`pu` vs `pd`、`=` vs `==`） | 有 |
| 6 | 为什么重要 / 下一步 | 这东西后面哪一课会用到，建立全局感 | 少 |

**第 3 页是灵魂。** 一节课的价值，很大程度取决于有没有把坑讲透。

### 10.2 讲「坑」的模板（第 3 页）

四句话结构：

```
1. 正确写法是什么（代码块）
2. 错误写法是什么（代码块）
3. 错了会怎样 —— 具体现象，不要只说"会错"
4. 怎么快速发现 / 怎么避免
```

实例（第 43 课·画一排方块）：

> 这是最容易犯的错：写了 `pu()` 挪过去，**却忘了 `pd()`**。
> 结果第二轮开始，笔一直抬着 —— **后面两个方块一个都画不出来**。
> 程序不报错，只是画面上只有一个方块。**这种「不报错的错」最难查。**

第 3 句里的「后面两个方块一个都画不出来」比「会出错」有用一百倍。
第 4 句给了可操作的动作（检查 pu 后面有没有 pd）。

### 10.3 程序详解 4 页怎么切

| 页 | 切法 | 标题写法 |
|---|---|---|
| 1 | **整段程序全文**，加一句"这段程序 N 行，做三件事：…" | 先看整段程序 |
| 2 | 开头部分（import + 设值） | 第 2~4 行：xxx |
| 3 | 中间主体（函数 / 循环 / 判断） | 第 5~12 行：xxx |
| 4 | 结尾（画图、收尾、调用） | 最后 N 行：xxx |

**要点**：
- 标题里带**行号范围**，读者能把讲义和代码对上。
- 每页 `note` 说「这一段在干什么 + 为什么这么写」，不是逐字翻译代码。
- 缩进要**原样保留**（校验会比对）。缩进本身就是教学内容（哪几行归循环管）。
- 程序长的话（40 行以上），第 2、3 页可以跨 10 行以上，别硬凑。

### 10.4 出题规范

**判断题**：
- 题干写成**陈述句**，不要写问句。
- `why` 必须解释**原因**，不是重复题干。
- 反例比正例有价值：「忘了写 pd 会立刻报错」比「pd 是落笔」更能测出理解。
- 想做成"错"的题，**要把题干改成真的错**，不能只把 `a` 翻成 false（会变成"正确陈述被判错"）。

**选择题**：
- 两个选项要**看起来都合理**，否则不用想。
- 常考的对比对：`pu`/`pd`、`fd`/`bk`、`rt`/`lt`、`circle` 半径 vs `dot` 直径、`=`/`==`、`and`/`or`、`for`/`while`。
- 干扰项用「常见误解」，不用无意义的东西（别写"以上都不对"）。

**填空题**：
- 只挖**一个**空，且挖的是这节的关键词。
- `answers` 给出所有合理写法（`pu` 和 `penup`；`100` 和 `100.0`）。
- `hint` 给"填什么类型"，不要直接给答案（否则提示按钮就失去意义）。

### 10.5 语言风格（150 关一直用的口径）

| 原则 | 例子 |
|---|---|
| 用第二人称，像面对面说话 | 「你让它走，它就一边走一边画线。」 |
| 短句，一句话一个意思 | 「先摆头，再迈步。」 |
| 术语第一次出现就翻译 | 「`seth` 是 setheading 的缩写，意思是把头指向某个方向。」 |
| 抽象概念给具体后果 | 「少了这个冒号，程序会报 SyntaxError。」 |
| 对比用表格 | `dot` 直径 / `circle` 半径 |
| 不假装 | 「网页里关不掉标签页，所以用清空代替。」 |
| 每页结尾给一句可记住的口诀 | 「先定方向，再走。这两步顺序不能反。」 |

**避免**：大段代码不给注释；"显然""众所周知"；一次讲两个新概念；用「下面我们来学习」这种填充句。

### 10.6 内容常见错误清单（自查用）

- [ ] 讲义里的代码和 `program.code` 不一致（校验会抓）
- [ ] 缩进被吃掉了（复制粘贴时最容易发生）
- [ ] 程序用到 `input()` 但 `inputs` 不够（校验会抓）
- [ ] 只改设置不画东西（"颜色改了但画面上没变化"）
- [ ] 图形超出画布（校验会抓）
- [ ] 断言了浏览器做不到的事（`speed` 真的变慢）
- [ ] 判断题 8 个"对"（校验会抓）
- [ ] 一道填空里两个 `____`（校验会抓）
- [ ] 数字写死没参数化，所以改一处要改十处

---

## 11. 生产流程（150 课怎么做得完）

### 11.1 分批，每批 3–6 课

一次只改 3–6 关，改完立刻校验。理由：
- 一次改 20 关，出错时定位成本极高；
- 每批都有可验证的产出，进度可见；
- 不会因为中途中断丢掉大量工作。

**实测**：150 关从 0 到 1 用了 27 轮，平均每轮 5.5 关。

### 11.2 用脚本改，不要手改

一批 3 关的改法（PowerShell 里跑 Python）：

```python
def swap(n, block):
    p = r"F:\python class\课程闯关\js\data\lesson%02d.js" % n
    t = io.open(p, encoding="utf-8").read()
    i = t.index("  teach: {"); j = t.index("  tf: [")   # 替换 teach+walk 整段
    io.open(p, "w", encoding="utf-8").write(t[:i] + block + t[j:])

swap(30, r"""  teach: { … },
  walk: { … },

""")
```

要点：
- 用 `t.index(标记)` 定位，**不要用正则去匹配整段**（嵌套括号会匹配错）。
- 新内容用 Python **raw string**（`r"""…"""`），这样 `\n` 不会被 Python 先解释掉。
- 只替换 `teach` 到 `tf` 之间，题目和程序原样保留。

### 11.3 每批必做三件事

```powershell
node --check js\data\lesson30.js     # 语法
node _check.js                       # 内容
```

**为什么两个都要**：`node --check` 只查 JS 语法；`_check.js` 查的是内容规则。
我遇到过只过语法、内容错（代码对不上、题目数量差一道）的情况。

### 11.4 结构核查（本项目最后加了这一步）

`_tools/verify_structure.py`：统计每课的讲解页数、详解段数、有无示意图。
用它可以一眼看出"哪几课还是旧格式 / 少了页 / 没图"。

### 11.5 界面抽查

无头浏览器截图（不用真的开窗口）：

```powershell
msedge.exe --headless=new --disable-gpu --hide-scrollbars --window-size=1280,900 `
  --virtual-time-budget=2500 --screenshot="out.png" "file:///…/index.html#30,walk,2"
```

**两个坑**：
- **入场动画会让卡片半透明** —— 截图前注入
  `*{animation-duration:0s!important;transition:none!important}` 和 `opacity:1!important`。
- 无头浏览器里**多步点击链不可靠** —— 别去模拟点击，直接用 `window.QUEST.goto(li, phase)` 跳。

`app.js` 末尾留了给老师调试用的钩子：

```js
window.QUEST = {
  state, lessons,
  reset() { … },                    // 清空进度
  goto(li, phase) { … }             // 直接跳到第几关的某个环节
};
```

### 11.6 导出（可选）

`_tools/export_programs.js`：把 150 关的 `program.code` 导出成一个带标记的 `.txt`，
方便老师复制到 IDLE 里讲。

导出后**必须做两件事**（我在这上面吃过教训）：
1. 从 txt 里把代码抠回来，和源数据**逐字比对**（缩进、引号）；
2. 把每段代码 `compile()` 一遍，确认粘出来就是合法 Python。

---

## 12. 踩过的坑清单

按"现象 → 原因 → 解法"记。

### 12.1 数据/内容类

| 现象 | 原因 | 解法 |
|---|---|---|
| `SyntaxError: Unexpected identifier 't'` | 字符串里有英文撇号（`can't`）把单引号字符串截断了 | 中文内容里**不要用英文撇号**；必须用时写 `&#39;` |
| `SyntaxError: Unexpected identifier '苹果'` | 写成 `<code>'苹果'</code>`，内层单引号截断了外层 | 同上，用 `&#39;` |
| 程序详解报"代码找不到" | 讲义里用了省略号，或代码改了讲义没同步 | 只从原文剪连续片段；改代码就重跑校验 |
| 讲解页数不对 | 有的课写了 5 段 | 用脚本统计，手工合并 |
| 填空题答案全一样 | 批量生成时偷懒 | 校验第 14 条会拦 |
| 判断题 8 个"对" | 出题时没数 | 校验第 9 条会拦，但**不能只翻转 `a`**，要改题干 |

### 12.2 解释器类

| 现象 | 原因 | 解法 |
|---|---|---|
| `for i in range(n)` 一次都不执行 | `range()` 在**解析时**就算好了，那时 `n` 还是变量名 | 存 `rngSrc`，**执行时**再算 |
| `circle(60)` 画成一条线 | 给 `circle` 加了第二参数后，单参数调用被当成"缺参数" | `args.length > 1 ? Number(args[1]) : null` |
| `turtle.bye()` 无限递归 | `turtle.` 前缀被当成用户函数名 | 捕获前缀，`isQualified` 时跳过 `funcs[cmd]` |
| `xcor()` 返回 `3e-15`，比较出错 | 浮点误差 | 结果 `Math.abs(v)<1e-9 ? 0 : round(v, 6)` |
| 死循环把标签页冻住 | 没有操作上限 | `opGuard` 计数，超限抛错 |
| `print(abs(-5))` 输出 `abs(-5)` 却**不报错** | 表达式的兜底分支把原文当文字打印 | 只允许用支持的内置函数；把这条写进内容规范 |

### 12.3 界面类

| 现象 | 原因 | 解法 |
|---|---|---|
| 截图里卡片半透明 | 入场动画还在播 | 截图前禁用动画 |
| 长代码页按钮被推出屏幕 | 卡片比视口高 | `#stage{overflow-y:auto}`，CSS 里注释写明 |
| 星星画到画布外 | 尺寸/位置改大了没算 | `_check.js` 第 20 条拦 |
| 点一下画点，点之间连成蜘蛛网 | `goto` 前没抬笔 | `pu → goto → pd` 三件套 |

### 12.4 流程类

| 现象 | 原因 | 解法 |
|---|---|---|
| 改完 5 关，发现第 2 关语法错 | 没逐关 `node --check` | 每批跑完整语法检查 |
| 想改一个数字，结果要改十处 | 数字写死了 | 装进变量（第 68 课就讲这个） |
| 备份丢了，批量改动无法回滚 | 没备份 | 批量脚本跑之前 `copytree` 备份一份 |

---

## 13. 改成别的学科

架构完全通用，**要换的只有三样**：

### 13.1 必换

| 换什么 | 说明 |
|---|---|
| `js/data/*.js` | 全部内容（讲什么、问什么） |
| 章节表 `CHAPTERS` | 章节名和范围 |
| `js/turtle.js` | 如果不需要"执行代码"，可以把 `program` 换成"演示动画 / 互动组件" |

### 13.2 可留

- `index.html` 骨架、`app.js` 状态机、`style.css`
- `animals.js`（动物形象和学科无关）
- `_check.js` 的校验框架（改规则即可）
- 地图、存档、星星、跳过条

### 13.3 换学科的几种做法

| 学科 | `program` 换成什么 |
|---|---|
| 数学 | 保留解释器（能算数、能画图），改成"算对了画个图" |
| 英语 | 把 `program` 换成"单词卡翻牌 / 拼写检查"，用纯 DOM 实现 |
| 物理 | 解释器够用（能算、能画轨迹） |
| 纯刷题 | 直接删掉 `walk` 和 `run` 两个阶段，`afterTeach` 返回 `'tf'` |

> **最小改动路线**：只保留 `teach.pages` + `tf/mc/fill`，把 `walk`、`program` 都删掉。
> `app.js` 里 `afterTeach()` 已经处理了「没有 walk 就直接做题」；
> `renderRun` 需要改一下（或者让 `renderFill` 的下一步直接进 `result`）。

---

## 14. 从零开始的 Checklist

按顺序做，每一步都能验证。

### 阶段 A：骨架（半天）

- [ ] 建目录：`css/` `js/` `js/data/`
- [ ] `index.html`：静态骨架（背景 SVG + `#hud` + `#stage`），先不放数据脚本
- [ ] `style.css`：`.card` `.btn` `.tag` `.row` `.demo` `.walkcode` `.pgdots` `.skipbar`
- [ ] 先手写 1 个假页面，确认双击能打开、样式正常

### 阶段 B：解释器（1–2 天，最难）

- [ ] `parse()`：按缩进切语句树，支持 `for` / `if` / `def`
- [ ] `runNodes()`：执行 + 生成 `ops`
- [ ] `createStage().play(ops)`：SVG 逐条动画
- [ ] 先只支持 `fd` / `rt` / `done`，跑通一个"画直线"
- [ ] 逐步加：`bk` `lt` `seth` `pu` `pd` `color` `width` `dot` `circle` `goto` `home` `begin_fill` `end_fill` `write` `clear`
- [ ] 加 `while` / `break` / `continue` / `global` / 函数调用 / `return`
- [ ] 加 `input`（预填队列）、`random`（可固定种子）、`xcor` 等读取
- [ ] 加 `onkey` / `onscreenclick` / `listen` + `dispatch`
- [ ] 加死循环保护

### 阶段 C：界面（2–3 天）

- [ ] `state` + `render()` 分发 + `gotoPhase()`
- [ ] `renderMap()`：章节页签 + 卡片网格 + 进度
- [ ] `renderTeachPages()` + `pgDots()`
- [ ] `renderWalk()`
- [ ] `renderTF()` / `renderMC()` / `renderFill()`（含提示按钮）
- [ ] `renderRun()`（▶ 执行 / 再执行一次 / 控制台输出）
- [ ] `renderResult()`（星星 + 动物）
- [ ] `localStorage` 存档 + 顶栏进度

### 阶段 D：护栏（半天，但省掉后面无数小时）

- [ ] `_check.js`：先只查"语法 + 题目数量"
- [ ] 加"详解代码必须在程序里"
- [ ] 加"答案分布 4–6"
- [ ] 加"填空正好一个 `____`、答案不少于 4 种"
- [ ] 加"程序能跑 + 不出界 + inputs 够"

### 阶段 E：内容（占 80% 时间）

- [ ] 先写 **1 关完整**，跑通全流程，再复制结构
- [ ] 按章节推进，每批 3–6 关
- [ ] 每批：`node --check` → `node _check.js` → 截图抽查 1 关
- [ ] 每 10 关回头看一眼：前面几关的讲解风格还统一吗

### 阶段 F：收尾

- [ ] `README.md`（给人看的说明）
- [ ] 导出 `全部程序.txt`（可选）
- [ ] 全量跑一次 `_check.js`
- [ ] 断网 + 双击 `index.html` 实测一遍
- [ ] 用一个"完全没看过这个项目"的人试玩 3 关，看会不会卡住

---

## 附录 A：字段速查

| 路径 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `no` | string | ✅ | 标题栏文字，如 `第 7 课` |
| `title` | string | ✅ | 关卡名 |
| `desc` | string | | 一行知识点摘要 |
| `animal` | string | ✅ | 必须是 `ANIMALS` 的键 |
| `teach.pages[].t` | string | ✅ | 页标题 |
| `teach.pages[].p` | string[] | ✅ | 正文段落（支持 HTML） |
| `teach.pages[].demo` | string | | 内联 SVG |
| `teach.pages[].note` | string | | 图注 |
| `teach.pages[].tip` | string | | 💡 提示 |
| `walk.lead` | string | | 只在第 1 页显示 |
| `walk.steps[].t` | string | ✅ | 段标题 |
| `walk.steps[].code` | string | ✅ | 必须在 `program.code` 里 |
| `walk.steps[].note` | string | ✅ | 讲解 |
| `walk.steps[].tip` | string | | 💡 提示 |
| `tf[].q` / `.a` / `.why` | string / bool / string | ✅ | 10 道，`true` 占 4–6 |
| `mc[].q` / `.opts` / `.a` / `.why` | string / [2] / 0 或 1 / string | ✅ | 10 道，`a===0` 占 4–6 |
| `fill[].ask` / `.code` / `.answers` / `.hint` | string / string / string[] / string | ✅ | 10 道，正好 1 个 `____` |
| `program.title` | string | | 程序名 |
| `program.note` | string | | 程序说明 |
| `program.inputs` | string[] | | 有 `input()` 就必须够 |
| `program.code` | string | ✅ | 纯 Python 源码 |

## 附录 B：解释器指令速查

```
移动   fd / forward      bk / back         goto / setpos      home
       circle(r)         circle(r, extent)
转向   rt / right         lt / left         seth / setheading
笔     pu / penup         pd / pendown      width / pensize    color / pencolor
画     dot(n)             begin_fill        end_fill           write("…")
画布   clear              bye               done / exitonclick
读取   xcor()             ycor()            heading()
交互   onkey(f, "键")      onscreenclick(f)  listen()
内置   input()  int()  float()  str()
       random.randint(a, b)  random.uniform(a, b)  random.randrange(a, b)
不支持 abs() round() len() max() min() sum() —— 在 print 里会原样输出表达式原文，不报错
空实现 speed  hideturtle  showturtle  shape  shapesize  resizemode  turtlesize
```

坐标：`560 × 400`，原点 `(190, 155)`，x 约 `[-182, 362]`，y 约 `[-147, 237]`。

## 附录 C：校验命令

> 下面几个 `_tools\` 下的脚本不在本项目目录里，而在**上一级** `F:\python class\_tools\`。

```powershell
# 单文件语法
node --check js\data\lesson07.js

# 全部内容规则（必须 ✅）
node _check.js

# 结构统计（页数 / 段数 / 有无示意图）
python ..\_tools\verify_structure.py

# 导出全部程序并回验
node ..\_tools\export_programs.js
node ..\_tools\verify_export.js
python ..\_tools\verify_export_py.py
```

---

## 最后：一句话总结

**这套东西的技术难点只有一个**：把一个迷你解释器写对，并且让它在 `file://` 下能跑。
**它的质量难点也只有一个**：每一关的"最大的坑"那一页，有没有真的讲到点子上。

架构可以复制，第 10 章的写作规范才是让 150 关不变成 150 篇废话的原因。
