AI 笔记 · 算法与论文
====================================

纯静态站点，无外部依赖（不用联网、不用装包）。

【打开方式】
1) 直接双击 index.html
2) 或在本目录执行  node server.js  然后访问 http://127.0.0.1:3456

【目录说明】
  index.html            入口（算法 / 论文）
  ai.html               七个环节总览（每环 100 个技巧，共 700）
  stage.html            环节详情（?n=1 … ?n=7）
  stagesdata/           技巧数据：伪代码 + 优点 / 缺点 / 用在哪 + 通俗解释（说人话版）
  stagespy/             对应 Python 代码（逐行注释，默认折 3 行，点看全部）
  stagescpp/            对应 C++ 答案 + 写法说明（用 cin/cout + string + vector，写法尽量简单；c1.js…c7.js 按环节分文件）
  stagesprobs/          每个技巧配套的算法题（题目 / 样例 / 答案 / 对应技巧·易错·复杂度）
                        q1.js … q7.js 是页面脚本；src/ 是题库母本；shards/ 是分批交付的分片
  papers.html           论文列表（300 篇）
  paper.html            论文精读（页面最下面有「📖 论文详解」折叠块，默认露三行）
  paperdeep1..12.js     论文详解正文：大白话 + 常识 + 论文名片 + 特殊点深挖（300 篇全配齐）
  newpapers.html        新论文速览
  AI技巧补全计划.md      七环节技巧的补全进度
  算法题补全计划.md      算法题的补全进度（现已 688/688 全部配齐）
  论文详解补全计划.md    论文详解的进度、13 节骨架、事实纪律（300/300 已完成）
  server.js             本地预览服务器

【论文详解维护工具】
  _论文详解写作规范.md                        13 节骨架、事实纪律、语气要求（给新篇 / 子代理看）
  node _mkbatches.js                          从 300 篇数据切出写作底稿 _deep_batches/b{起}-{止}.json
  node _checkdeep.js --shard d12-21.js        体检一个分片（缺 id / 字段 / 长度 / ⓪①顺序）
  node _checkdeep.js                          全量：300 篇哪些还没写详解、有没有格式问题
  node _builddeep.js                          分片 → paperdeep1..12.js（按原始数据文件分组）
  node _deepview.js 42                        看某篇渲染出来的样子（标题 / 名片 / 小节）
  node _deepview.js                           全量渲染自检（300 篇逐篇跑一遍）

【算法题维护工具】（写完 / 改完题跑这几条）
  python _checkq.py 3 --shard s3-1-18.json   体检某个分片（字段齐不齐 + 答案真跑不报错）
  node   _buildq.js 3                        分片合并成母本 src/3.json，再生成 q3.js
  node   _covq.js                            看每个技巧有没有配上题
  python _io_lint.py 3                       抽查样例里的数字是否真来自运行输出
  python _det.py 3 s3-1-18.json              输出确定性（换进程再跑是否一致）
  _算法题写作规范.md                          写题格式与硬性要求（给新题 / 子代理看）

【页面里的操作】
  · 技巧卡从上到下：伪代码 → 优点 / 缺点 / 用在哪 → 🗣️ 通俗解释 → 🧩 题目 → 🔧 C++ 答案 → 📝 C++ 写法说明
    → 🐍 Python 答案 → 📝 Python 写法说明 → 对应技巧 / 易错 / 复杂度 → 🐍 Python 真代码（工程写法）
  · 只练 C++ 的技巧：在 stagesdata 里给它加一个 "cppOnly": true，这一张卡就不显示 Python 那三块
    （Python 答案 / Python 写法说明 / 工程版 Python），只剩「题目 → C++ 答案 → C++ 写法说明 → 易错与复杂度」
  · 🗣️ 通俗解释 = 说人话版：用大白话讲清这个技巧在干什么，配一个生活里的例子，再说清它什么时候会翻车
  · 🧩 题目 = 信息学竞赛风格：题目描述 / 输入格式 / 输出格式 / 数据范围 / 样例输入与样例输出
  · 🔧 C++ 答案 = 用 STL 的常规写法（cin/cout + string + vector，必要时 map），clang++ 可直接编译运行
  · 代码块、题目块、说明块、通俗解释块都默认只显示两三行，点标签或框体展开，再点收起
  · 环节详情页地址里的 n 就是环节编号（1~7）
