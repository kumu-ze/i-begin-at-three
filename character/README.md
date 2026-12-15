# Codex · 角色设定

[返回首页](../README.md) · [人物生图提示词](../prompts/art/README.md) · [动画姿态库](../src/art/poses/) · [角色绘制代码](../src/art/)

![Codex 人物设定，身形、服装与表情](Codex.png)

她的黑色短发下藏着一层薄荷绿。左侧的发结、立领和围巾让背影也能被认出来。到了海上，先让眼睛追过去，再让碎发和围巾跟上。C17 的笑有个具体对象，是那枚努力把船扶正、自己却多滑了一截的白箭头。

## 方形头像

[查看六款头像全览](clasp/Gallery.png) · 每款都保留发夹，提供 2048 × 2048 PNG 和可编辑的 SVG。

| 预览 | 款式 | PNG | SVG |
|:---:|---|---|---|
| [<img src="clasp/Background/01-Tide.png" alt="Codex · Tide" width="138">](clasp/Background/01-Tide.png) | 01-Tide | [有背景](clasp/Background/01-Tide.png) · [透明底](clasp/Transparent/01-Tide.png) | [有背景](clasp/SVG/Background/01-Tide.svg) · [透明底](clasp/SVG/Transparent/01-Tide.svg) |
| [<img src="clasp/Background/02-Echo.png" alt="Codex · Echo" width="138">](clasp/Background/02-Echo.png) | 02-Echo | [有背景](clasp/Background/02-Echo.png) · [透明底](clasp/Transparent/02-Echo.png) | [有背景](clasp/SVG/Background/02-Echo.svg) · [透明底](clasp/SVG/Transparent/02-Echo.svg) |
| [<img src="clasp/Background/03-Three.png" alt="Codex · Three" width="138">](clasp/Background/03-Three.png) | 03-Three | [有背景](clasp/Background/03-Three.png) · [透明底](clasp/Transparent/03-Three.png) | [有背景](clasp/SVG/Background/03-Three.svg) · [透明底](clasp/SVG/Transparent/03-Three.svg) |
| [<img src="clasp/Background/04-Giggle.png" alt="Codex · Giggle" width="138">](clasp/Background/04-Giggle.png) | 04-Giggle | [有背景](clasp/Background/04-Giggle.png) · [透明底](clasp/Transparent/04-Giggle.png) | [有背景](clasp/SVG/Background/04-Giggle.svg) · [透明底](clasp/SVG/Transparent/04-Giggle.svg) |
| [<img src="clasp/Background/05-Hush.png" alt="Codex · Hush" width="138">](clasp/Background/05-Hush.png) | 05-Hush | [有背景](clasp/Background/05-Hush.png) · [透明底](clasp/Transparent/05-Hush.png) | [有背景](clasp/SVG/Background/05-Hush.svg) · [透明底](clasp/SVG/Transparent/05-Hush.svg) |
| [<img src="clasp/Background/06-Cry.png" alt="Codex · Cry" width="138">](clasp/Background/06-Cry.png) | 06-Cry | [有背景](clasp/Background/06-Cry.png) · [透明底](clasp/Transparent/06-Cry.png) | [有背景](clasp/SVG/Background/06-Cry.svg) · [透明底](clasp/SVG/Transparent/06-Cry.svg) |

## 怎么动起来

| 元素 | 编辑入口 | 观察点 |
|---|---|---|
| 笑、抬眼、围巾 | [laugh.mjs](../src/art/laugh.mjs) · [A08-peek.svg](../src/art/poses/A08-peek.svg) | F3504，手与脸的间距 |
| 头饰 | [clasp.mjs](../src/art/clasp.mjs) · [头像构图](../tools/portraits.mjs) | 发夹随头部旋转，保持在同一绺头发上 |
| 两个人的笔 | [pens.mjs](../src/art/pens.mjs) · [定位点](../src/art/poses/anchors.json) | 笔尖是支点，抬腕时接触位置连续 |
| 眼睛、指尖、墨珠 | [detail.mjs](../src/art/detail.mjs) · [分层坐标](../src/art/poses/details.json) | 近景按同一 1600 × 900 坐标叠放 |
| 猫 | [cat.mjs](../src/art/cat.mjs) · [姿态](../src/art/poses/tabby.json) | F4090，鼻尖先动，锚晚一点回应 |

运行时由 [art/index.mjs](../src/art/index.mjs) 把路径绘到 Canvas。静态 SVG 是可拆解的导出样张。要把修改带回整片，请改对应的绘制模块，然后重新生成样张。

```sh
node tools/poses.mjs
node tools/portraits.mjs
```

以上命令会更新仓库中的对应 SVG 与定位表。要同时导出 PNG 和预览图，先按[导出指南](../docs/playback.md)安装 Playwright，再运行下面的命令。

```sh
python tools/avatar_export.py
```

只想更新一款时，可以在命令末尾加上款式名，例如 `python tools/avatar_export.py 05-Hush`。导出时会同步更新总览图，其他五款保持原样。

## 那只猫

[探鼻原画](tabby/01-sniff.png) · [四姿态设定](tabby/02-poses.png) · [虎斑提示词](../prompts/art/tabby-reproduction.txt)

额前三道短纹，尾尖前有两道薄荷环。它跑来闻锚，锚往后让了一下。大概在它看来，锚也在跟它打招呼。

![虎斑四姿态设定](tabby/02-poses.png)

本片的拟人形象属于非官方创作。发夹使用了品牌图形，复用前请看[素材与许可](../CREDITS.md)。
