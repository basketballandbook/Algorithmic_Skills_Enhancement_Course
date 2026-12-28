/* 子问题拆解：标题 / 讲解 / 想一想 / 拼起来 已统一改写 */

window.PROBLEM_J035 = {
  "no": "J035",
  "title": "判断数正负",
  "difficulty": "入门",
  "group": "branch1",
  "scene": "tram",
  "statement": {
    "body": [
      "给定一个整数 <b>N</b>，判断它的正负。",
      "如果 <b>N &gt; 0</b> 输出 <code>positive</code>；如果 <b>N = 0</b> 输出 <code>zero</code>；如果 <b>N &lt; 0</b> 输出 <code>negative</code>。"
    ],
    "io": [
      "输入：一个整数 N（−10⁹ ≤ N ≤ 10⁹）。",
      "输出：三个单词之一，注意全是小写、没有多余字符。"
    ],
    "sampleIn": "95",
    "sampleOut": "positive",
    "hint": "这道题第一次让程序「拐弯」：同一个程序，输入不同，走的路不同。"
  },
  "steps": [
    {
      "title": "先让这个整数进门",
      "lead": "题目只给一个数，可它可能是正的、负的或者零，我先把负号也一起收好。",
      "list": [
        {
          "icon": "🎯",
          "text": "题目给一个整数 N，两头都能到十亿。"
        },
        {
          "icon": "📦",
          "text": "用 <code>int</code> 装，负号是数的一部分，别丢掉。"
        },
        {
          "icon": "📥",
          "text": "<code>cin &gt;&gt; n;</code> 把它整个收进来。"
        },
        {
          "icon": "👀",
          "text": "数进来了，屏幕上还一个字没有。"
        }
      ],
      "icon": "📥",
      "code": [
        {
          "c": "    int n;",
          "note": "一个整数盒子，负号也装得下"
        },
        {
          "c": "    cin >> n;",
          "note": "把数读进来"
        }
      ],
      "after": "输入 <code>95</code> 之后盒子里是 95，屏幕上一个字母都没有。",
      "think": [
        {
          "q": "输入 <code>-7</code>，盒子里装的是什么？",
          "a": "是 -7 这一个数，负号跟着一起进来，不会分开。"
        },
        {
          "q": "为什么负号必须留住？",
          "a": "后面靠它判断比 0 小，丢了负数就变成正数。"
        },
        {
          "q": "数收好了，屏幕上为什么没有词？",
          "a": "还没跟 0 比过，也没让它开口说话。"
        }
      ],
      "gotcha": "用 <code>unsigned</code> 装：负号直接被吃掉，-7 会被当成巨大的数。",
      "trace": "读入一个整数 → 负号跟着进盒 → 还不知正负"
    },
    {
      "title": "比 0 大才说 positive",
      "lead": "这一步我只开一扇门：只有比 0 大的数才准过去，别的先别吭声。",
      "list": [
        {
          "icon": "🎯",
          "text": "先试第一种情况：它是不是比 0 大。"
        },
        {
          "icon": "🚪",
          "text": "拿 <code>n &gt; 0</code> 当门卫，只放正数过去。"
        },
        {
          "icon": "🖨️",
          "text": "过了门就说 <code>positive</code>，只说一个词。"
        },
        {
          "icon": "👀",
          "text": "输入 <code>95</code>，屏幕上出现 positive。"
        }
      ],
      "icon": "🖨️",
      "code": [
        {
          "c": "    if (n > 0) cout << \"positive\" << endl;",
          "note": "比 0 大就印 positive"
        }
      ],
      "after": "输入 <code>95</code>，屏幕上出现 positive；换成 <code>-7</code> 就什么都不印。",
      "think": [
        {
          "q": "输入 <code>0</code>，这一步会印东西吗？",
          "a": "不会，0 不比 0 大，门卫直接把它拦在门外。"
        },
        {
          "q": "为什么先判大于 0，不先判等于 0？",
          "a": "三种情况各说一句，先查哪个都行，只要只成立一个。"
        },
        {
          "q": "输入 <code>95</code>，屏幕上出现几个词？",
          "a": "一个 positive，全是小写，前后没有别的字符。"
        }
      ],
      "gotcha": "把 <code>n &gt; 0</code> 写成 <code>n &gt;= 0</code>：0 会被说成 positive。",
      "trace": "先跟 0 比 → 大于才进门 → 说出 positive"
    },
    {
      "title": "比 0 小就说 negative",
      "lead": "第二扇门专管带负号的数，我想确认它和上一句互不打架。",
      "list": [
        {
          "icon": "🎯",
          "text": "第二种情况：它是不是比 0 小。"
        },
        {
          "icon": "🚪",
          "text": "小于 0 才放行，正数和 0 都过不来。"
        },
        {
          "icon": "🖨️",
          "text": "过了门就说 <code>negative</code>。"
        },
        {
          "icon": "👀",
          "text": "输入 <code>-7</code>，屏幕上出现 negative。"
        }
      ],
      "icon": "🖨️",
      "code": [
        {
          "c": "    if (n < 0) cout << \"negative\" << endl;",
          "note": "比 0 小就印 negative"
        }
      ],
      "after": "输入 <code>-7</code>，屏幕上出现 negative；输入 <code>95</code> 这一句不吭声。",
      "think": [
        {
          "q": "输入 <code>-7</code>，哪一句会开口？",
          "a": "只有这一句，-7 比 0 小，说完就结束了。"
        },
        {
          "q": "两条 <code>if</code> 会不会同时说两个词？",
          "a": "不会，一个数不可能既大于 0 又小于 0。"
        },
        {
          "q": "为什么这一句不能写成 <code>else</code> 就算完？",
          "a": "还没管 0，等于 0 的那种就没人回答。"
        }
      ],
      "gotcha": "判断写成 <code>n &lt;= 0</code>：0 会被说成 negative。",
      "trace": "再看是否小于 0 → 小于才进门 → 说出 negative"
    },
    {
      "title": "正好是 0 才说 zero",
      "lead": "剩下那种最容易被忘：一个数不正不负，正好卡在 0 上。",
      "list": [
        {
          "icon": "🎯",
          "text": "第三种情况：它正好等于 0。"
        },
        {
          "icon": "💡",
          "text": "判断相等要写两个等号，只写一个就是赋值。"
        },
        {
          "icon": "🖨️",
          "text": "真等于 0 就说 <code>zero</code>。"
        },
        {
          "icon": "👀",
          "text": "三种情况只走一条，屏幕上只有一句。"
        }
      ],
      "icon": "🖨️",
      "code": [
        {
          "c": "    if (n == 0) cout << \"zero\" << endl;",
          "note": "正好等于 0 就印 zero"
        }
      ],
      "after": "输入 <code>0</code>，屏幕上出现 zero；输入别的数，这一句不出声。",
      "think": [
        {
          "q": "输入 <code>0</code>，前面两句为什么不响？",
          "a": "0 不比 0 大也不比 0 小，只有这一句成立。"
        },
        {
          "q": "把 <code>==</code> 写成 <code>=</code> 会怎样？",
          "a": "等于把 0 塞进盒子，n 变成 0，条件不成立，<code>zero</code> 再也印不出来。"
        },
        {
          "q": "三种情况都写完了，会不会印两句？",
          "a": "不会，三个条件里恰好一个成立，只印一句。"
        }
      ],
      "gotcha": "<code>if (n == 0)</code> 少写一个等号：n 被改成 0，条件永远不成立，输入 0 反而什么都不印。",
      "trace": "最后查等于 0 → 两个等号别少 → 说出 zero"
    }
  ],
  "combine": {
    "list": [
      {
        "icon": "🧩",
        "text": "先把数收进来，再依次问它比 0 大、比 0 小、是不是 0，哪一问成立就印那个词。"
      },
      {
        "icon": "💡",
        "text": "三条路互不重叠，一个数只走一条；三个词全是小写，多一个空格都算错。"
      },
      {
        "icon": "🕳️",
        "text": "最容易漏的是 0：只写大于和小于两种情况，输入 0 时屏幕上一个字都没有。"
      }
    ],
    "hard": [
      {
        "title": "难在这里：三种情况各占一道门，0 别漏",
        "lead": "正、负、零只有三种，可少写一道门就会有输入什么都打不出来。0 是最容易被漏掉的那一种。",
        "list": [
          {
            "icon": "➕",
            "text": "<code>n</code> 比 0 大，走第一道门，说 positive"
          },
          {
            "icon": "➖",
            "text": "<code>n</code> 比 0 小，走第二道门，说 negative"
          },
          {
            "icon": "0️⃣",
            "text": "<code>n == 0</code> 走第三道门，说 zero，这一支常被忘掉"
          },
          {
            "icon": "⚖️",
            "text": "比大小用两个等号，写成一个等号就变成赋值了"
          },
          {
            "icon": "🕳️",
            "text": "最容易错：只写正负两条，输入 0 时屏幕空空如也"
          }
        ],
        "demo": [
          {
            "at": "读进 95",
            "ok": true,
            "state": "n = 95，比 0 大"
          },
          {
            "at": "第一道门 n 大于 0",
            "ok": true,
            "state": "成立，屏幕打出 positive"
          },
          {
            "at": "第二道门 n 小于 0",
            "ok": false,
            "state": "不成立，一个字也不打"
          },
          {
            "at": "第三道门 n 等于 0",
            "ok": false,
            "state": "同样不成立，跳过"
          },
          {
            "at": "程序走到结尾",
            "ok": null,
            "state": "屏幕上只有 positive，和样例输出对上"
          }
        ],
        "tip": "正、负、零各一道门，三选一只走一条；谁的 0 也别落空。"
      }
    ]
  },
  "skeleton": {
    "before": [
      {
        "c": "#include <iostream>",
        "note": "打开工具箱：cin、cout、endl 都在里面"
      },
      {
        "c": "using namespace std;",
        "note": "免得每句都写 std::"
      },
      {
        "c": "",
        "note": ""
      },
      {
        "c": "int main()",
        "note": "程序从这里开始跑"
      },
      {
        "c": "{",
        "note": "函数体开始"
      }
    ],
    "after": [
      {
        "c": "    return 0;",
        "note": "交报告：0 表示一切正常"
      },
      {
        "c": "}",
        "note": "函数体结束"
      }
    ]
  },
  "full": {
    "input": "95",
    "explain": [
      "读一个数，然后用三个 if 各问一句：是正数吗？是负数吗？是 0 吗？命中哪句就输出哪个单词。"
    ]
  }
};
