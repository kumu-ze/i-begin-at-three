# 播放、定位与导出

[返回首页](../README.md) · [图文分镜](storyboard.md) · [创作提示词](../prompts/README.md) · [素材许可](../CREDITS.md)

## 先看起来

在仓库根目录运行 `node preview.mjs`，打开终端打印的地址。需要 Node.js 20+ 和近期的 Chrome 或 Edge。没有 npm 包需要安装。预览只监听本机，默认端口为 4173，端口占用时可运行 `node preview.mjs 0`。

浏览器需要通过本地 HTTP 读取 ES 模块、字体和数据。直接双击 `index.html` 会受到浏览器的本地文件访问限制。

| 操作 | 效果 |
|---|---|
| 点击封面、空格 | 从第一帧播放或暂停 |
| 左、右方向键 | 前后移动一帧，按住 Shift 改为一秒 |
| `[`、`]` | 跳到相邻动作段的入点 |
| 输入 F 后回车 | 精确定位，第一帧为 0 |
| 范围 | 播放一个章节或一个镜内动作，选「全片」恢复全长 |
| 双击画面 | 全屏 |
| 存 PNG | 下载当前画布尺寸的无损单帧 |

### 可以直接打开的镜头

以下链接适用于默认端口。`width` 设置绘制宽度，接受 320–3840 之间 16 的倍数。实时播放会根据电脑性能跳过显示帧，需要每一帧时使用离线导出。

- [C17c · 笑后的回望](http://127.0.0.1:4173/?cut=C17c)　`?cut=C17c`
- [折页后的眼睛](http://127.0.0.1:4173/?frame=6283)　`?frame=6283`
- [十二次压印](http://127.0.0.1:4173/?segment=P08)　`?segment=P08`
- [只放六次退格](http://127.0.0.1:4173/?detail=D07)　`?detail=D07`
- [4K · 两指之间](http://127.0.0.1:4173/?width=3840&frame=10997)　`?width=3840&frame=10997`

## 音乐与歌词

不导入任何文件即可观看全片剧情，包括英文叙事、角色动作和片尾。音频和唱词可分别载入。两者都只留在本次页面的内存里，刷新页面后清空。

1. **载入音乐**。选择自己有权使用的音频文件，如 M4A、WAV 或 MP3。音频从 F0 开始，画面按照约 212.33 秒的原曲设计。请检查所用版本有没有额外的前奏或空白。片尾不接入额外配乐。
2. **载入歌词**。选择 UTF-8 的纯英文 TXT、SRT 或简单 WebVTT 文件。只放演唱正文，保留重复句、数拍和延长音的实际拼写。无需标题、段落标签、歌手署名或翻译。换行、大小写、空格与标点不影响匹配，外部时间码会被忽略。
3. **只看剧情 / 显示歌词**。切换时帧号、声音和人物位置保持不变。

排字针对这首歌逐字设计。[原词导入](../src/core/lyrics.mjs) 会比较规范化后的 1590 个英文字母和整段 SHA-256，再按 [cues.json](../src/core/data/cues.json) 的大小写和标点模版分配文字。123 个源行编号对应 128 个演唱位置，另有一个曲名位。缺行时优先检查连续重复的词、六次数拍和四处延长音。其他翻唱或自作歌词需要一起调整 `src/music/` 中的断词与字形定位。

仓库内的 [SRT](story.en.srt) 和 [WebVTT](story.en.vtt) 只记录 13 条剧情诗句。它们可以导入剪辑软件做定位。

## 离线导出

需要 Python 3.10+、Playwright Chromium。导出视频还需要带 libx264 的 FFmpeg。可用 Python 虚拟环境隔离安装。下面的命令在仓库根目录执行。

```sh
python -m pip install -r tools/requirements.txt
python -m playwright install chromium
python tools/render.py --check --width 480
```

已有 Chrome 或 Chromium 时，可通过 `--browser` 或环境变量 `MV_BROWSER` 指向其可执行文件。若 FFmpeg 不在 PATH，请将 `MV_FFMPEG` 指向其可执行文件。渲染器在进程内提供本地资源，无需另外启动预览服务器。

```sh
# 4K 剧照
python tools/render.py --width 3840 --frame 3504 --out out/smile.png

# 从第 3426 帧开始，导出 135 帧的 C17c
python tools/render.py --width 1280 --start 3426 --end 3561 --out out/smile.mp4

# 整支静音剧情版
python tools/render.py --width 1920 --out out/story.mp4

# 自备音频与英文唱词后，渲染 4K 60 fps 歌词版
python tools/render.py --width 3840 --audio local/song.m4a --lyrics local/lyrics.txt --out out/film.mp4
```

`local/` 和 `out/` 均已加入 Git 忽略列表。输出请指定新文件名。区间为 `[start, end)`，默认 `[0, 13148)`。原曲部分为 12740 帧，尾部 408 帧署名，总长约 219.133 秒。截取片段时声音也会自动定位到对应帧。MP4 使用 H.264，载入音频时编码为 AAC。输出来自重新绘制与编码，浏览器、字体光栅化、音频来源和编码器可能造成差异。

## 怎样改一个镜头

1. 在[图文分镜](storyboard.md)里找到镜号和对应的绘制模块。`a` 是入点，`b` 是出点，`still` 是该段代表帧。
2. 修改角色关节看 [art/](../src/art/)，修改词的几何看 [integration/](../src/integration/)，改场景运动看 [first/](../src/first/) 或 [last/](../src/last/)。SVG 是路径快照，动画直接调用模块。
3. [stage.mjs](../src/core/stage.mjs) 在同一帧先让场景返回布局，再用 `music.plan` 度量本行，依次绘制后层字、物体、前层字和近景遮挡。无歌词时，[contacts.json](../src/core/data/contacts.json) 提供种子、围巾和白箭头的接触位置。
4. 如果修改了分镜内容，更新 [panels.json](../src/core/data/panels.json)，按下面的命令重建文档和剧照。

```sh
node tools/storyboard.mjs
python tools/stills.py
```

## 验证

```sh
node --test
node tools/storyboard.mjs --check
python tests/browser_test.py
python tools/render.py --check-all --width 320
```

Node 测试覆盖镜表、诗句、印位、字库、角色和内部链接。浏览器测试会运行一个临时的本地预览服务器，测试键盘、分段、PNG 下载、窗口尺寸与本地文件导入。可选环境变量 `MV_TEST_LYRICS` 和 `MV_TEST_AUDIO` 指向你自己的文件，才会执行相应的成功导入测试。`--check-all` 会逐帧绘制，若要检查歌词层可另加 `--lyrics local/lyrics.txt`。
