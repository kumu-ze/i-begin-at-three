<p align="center">
  <a href="https://www.bilibili.com/video/BV1ZcCRzGEA3/"><img width="864" src="docs/title.gif" alt="I Begin at Three — Kumuze · Codex。她的眼睛里漂着一艘纸船。"></a>
</p>

<h1 align="center">I Begin at Three · R14.2</h1>

<p align="center">
  <b>Kumuze · Codex</b>　/　Mili 「world.execute(me);」 非官方同人 MV<br>
  03:39.13　·　3840 × 2160　·　60 fps　·　Canvas 2D + SVG
</p>

<p align="center">
  <a href="https://www.bilibili.com/video/BV1ZcCRzGEA3/"><b>在 B 站观看 ↗</b></a>　·　
  <a href="docs/motion.md">节奏与动作</a>　·　<a href="docs/storyboard.md">图文分镜</a>　·　
  <a href="prompts/README.md">创作手记与提示词</a>　·　
  <a href="character/README.md">人设与头像</a>　·　
  <a href="docs/playback.md">运行与导出</a>
</p>

你们约好数到三，一起画一片海。

你数到二，她的上下文满了。

等那张纸重新展开，摘要里还有一艘缺了一笔的纸船。她知道那一笔该画在哪儿，却忘了自己刚刚说过 *I’ll wait.*

然后，她听见了「三」。

<p align="center"><img src="docs/frames/C17c.jpg" width="32%" alt="她看向白箭头，笑了"> <img src="docs/frames/C31a.jpg" width="32%" alt="承诺折成十个面"> <img src="docs/frames/C70a.jpg" width="32%" alt="两个指尖之间，只有一颗问号的点"></p>

## 从哪儿看起

| 我想看… | 入口 |
|---|---|
| 这支片怎么写 | [我为什么想让她从「三」开始](prompts/README.md) · [导演提示词与任务卡](prompts/README.md#给总导演) · [13 句画内诗](docs/poem.md) |
| 每一镜怎么拍 | [79 个主镜、127 个动作分段的图文分镜](docs/storyboard.md) · [CSV 镜表](docs/storyboard.csv) |
| 她是怎么画的 | [原始设定与六款头像](character/README.md) · [19 条留存的生图提示词](prompts/art/README.md) · [SVG 姿态库](src/art/poses/) |
| 歌词怎么进画面 | [字形与遮挡](src/music/paper.mjs) · [折页、指尖、湿墨](src/integration/poem-geometry.mjs) |
| 动作怎么跟着音乐走 | [动作与衔接](docs/motion.md) · [节奏数据](src/rhythm/events.mjs) · [局部动作曲线](src/rhythm/time.mjs) |
| 动画怎么跑 | [舞台](src/core/stage.mjs) · [前半段](src/first/) · [后半段](src/last/) · [离线渲染器](tools/render.py) |

## 在本机播放

安装 [Node.js](https://nodejs.org/) 20 或更新版本后，运行下面三行。如果已经下载源码，在仓库根目录运行最后一行即可。预览无需安装 npm 依赖。

```sh
git clone https://github.com/kumu-ze/i-begin-at-three.git
cd i-begin-at-three
node preview.mjs
```

用近期版本的 Chrome 或 Edge 打开 [127.0.0.1:4173](http://127.0.0.1:4173/)。点击封面，从第 0 帧播放。空格暂停，左右方向键逐帧，`[` 和 `]` 跳动作段。

想单独看纸船，可以从 [F228](http://127.0.0.1:4173/?frame=228) 看两张纸怎样折成一艘船，再跳到 [F12628](http://127.0.0.1:4173/?frame=12628)。同一艘船已经漂在海上，船头还缺着那一笔。

**默认可以静音看完整剧情。** 播放器支持从本机载入自己有权使用的原声和英文唱词。文件只在浏览器内存中读取。本地导出请看[渲染说明](docs/motion.md#重新导出)。

## 拆开一个镜头

<p align="center"><img src="docs/frames/C39a.jpg" width="32%" alt="海面上方的未发送草稿"> <img src="docs/frames/C61a.jpg" width="32%" alt="海面缩到只剩一个 I"> <img src="docs/frames/C74a.jpg" width="32%" alt="一滴墨水替 wet 收句"></p>

她写下 *I remember the whole sea.*，在回车键上方停了一拍，终于按了下去。折箭头亮成红色，话没能发出去。

这句话和下面的海共用一个长度。每次退格，程序重新测量剩下的字，海也跟着退。删到最后一个 *I*，那片海就只剩下她脚底的一小截。

可以先看 [F9680 的画面](docs/frames/C61a.jpg)，再看 [退格时钟](src/core/data/story.json)、[字宽如何成为海面](src/integration/poem-geometry.mjs) 和 [这一段的绘制代码](src/last/peak.mjs)。本地打开 [六次退格](http://127.0.0.1:4173/?detail=D07) 就能逐帧看。

## 社区

感谢 [LINUX DO](https://linux.do/) 的佬友们陪我一起打磨这支 MV。第一遍副歌里，她先抬眼，风吹起围巾，浪头再托起纸船。这几秒的节奏，是听了大家的建议后一点点改出来的。

如果你参考了这里的分镜、动效或代码，能在作品简介里顺手附上 [GitHub 仓库](https://github.com/kumu-ze/i-begin-at-three) 或 [B 站原片](https://www.bilibili.com/video/BV1ZcCRzGEA3/) 的链接就更好了。

## 制作与授权

Kumuze 提出创意并审片。Codex 负责导演、整合与成片，Dots 调度五个 GPT-6.3 Astra 分工制作。原画使用 GPT Image，人物动作、海面、动态排字和转场用代码绘制。感谢 [Nyankomint 的开源项目](https://github.com/Nyankomintsu/world-execute-me-lyric-mv) 带来的灵感与时间参考。

本项目采用 [MIT](LICENSE) 开放可授权的代码、文档、提示词、分镜与原创美术。原曲录音、完整歌词和成片文件未随仓库分发。字体、商标与第三方材料请见[完整署名和许可范围](CREDITS.md)。
