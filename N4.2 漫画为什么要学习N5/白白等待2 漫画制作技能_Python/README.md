# 第2季漫画生成工具

这里是《白白等待 第2季：训练前 100 个坑》需要的全部 Python 代码。

## 快速开始

```powershell
cd "第2季_训练前100个坑\制作工具_Python"
python -m pip install -r requirements.txt
python make_season2.py
```

运行后会在上一级文件夹生成：

- `白白等待2_训练前100个坑_10集.pdf`（51 页合订本）
- `00_封面.jpg`
- `分页/`（50 张 JPG）
- `单集PDF/`（每集 5 页）

## 文件

| 文件 | 作用 |
|---|---|
| `make_season2.py` | 本季主程序：文案、分镜、PDF 输出 |
| `make_comic.py` | 共享绘制库：角色、题卡、棋盘、气泡、字体、纸纹 |
| `requirements.txt` | Pillow / numpy / pypdf |
| `制作技巧.md` | 完整制作方法、排版技巧、踩坑记录 |

## 注意

- 字体使用 Windows 自带的 STHUPO、微软雅黑、ARLRDBD、Consolas 等；换系统需改 `make_comic.py` 里的 `FONT_FILES`。
- `make_comic.py` 里包含第一季的页面函数，**不要直接运行它**；本季用 `python make_season2.py`。
- 当前剧本数字是课程旧口径（1254 / 1003 / 251 / 学习率 0.5 / 82.07%）；当前仓库代码已改为 6197 行 / 0.3。统一版本后再重出。
- 完整说明见 `制作技巧.md`，成品说明见上一级 `../说明.md`。
