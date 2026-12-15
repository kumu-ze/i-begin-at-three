# 角色与镜头生图提示词

[创作提示词](../README.md) · [设定图](../../character/Codex.png) · [镜头表](../../docs/storyboard.md)

这里保留了 19 条制作时写下的英文生图指令。每一份 TXT 都能单独打开复制。A 是人物表演，K 是关键构图，P 是局部近景。右栏链接的是经过分色、拆层或重绘的 SVG。原始生图和画面中的可动路径可能有细节差异。

**怎么喂参考图**

- A01 用[原始设定](../../character/Codex.png)确定身份。指令里的两张橙色风格参考来自[灵感项目](https://github.com/Nyankomintsu/world-execute-me-lyric-mv)，这里没有打包。复用时可以去掉涉及橙色参考的两句，直接以本片的 [A01](../../src/art/poses/A01.svg) 示范色块。
- A02–A07、K01–K08 依次参考设定图和 A01。A08 用设定图的右上大头像，取景看 [C17c](../../docs/frames/C17c.jpg)。提示词中提到的短句用于定位版面，实际排字交给代码。
- P01 是带参考图的编辑指令。可以把 [C31a](../../docs/frames/C31a.jpg) 用作构图参照，强调纸面留空，也可以用下面的独立复现版。P02 按 K05、A07、K04 顺序挂图。P03 使用 K05 和 A07。
- 生图阶段以平涂、硬边和负形为目标。交给程序时以 [shared.mjs](../../src/core/shared.mjs) 的色值为准。相同提示词不会保证生成同一张图，需要精确复用时请直接调用随附路径。

| 编号 | 提示词原文 | 画面 | SVG |
|---|---|---|---|
| A01 | [接住消息](A01.txt) | C08、C28、C67 | [A01](../../src/art/poses/A01.svg) |
| A02 | [醒来后她看向哪里](A02.txt) | C34、C36、C41、C67 | [A02](../../src/art/poses/A02.svg) |
| A03 | [伸手抓空](A03.txt) | C55 | [A03](../../src/art/poses/A03.svg) |
| A04 | [从长孔落下](A04.txt) | C54 | [A04](../../src/art/poses/A04.svg) |
| A05 | [呼喊的侧脸](A05.txt) | C65 | [A05](../../src/art/poses/A05.svg) |
| A06 | [听懂后的呼吸](A06.txt) | C75 | [A06](../../src/art/poses/A06.svg) |
| A07 | [悬在回车键上](A07.txt) | C11、C40 | [A07](../../src/art/poses/A07.svg) |
| A08 | [笑后的回望](A08.txt) | C17c | [A08-look](../../src/art/poses/A08-look.svg) |
| K01 | [虹膜里的船](K01.txt) | C02、C05、C56 | [K01](../../src/art/poses/K01.svg) |
| K02 | [窗前的背影](K02.txt) | C03、C24、C71 | [K02](../../src/art/poses/K02.svg) |
| K03 | [折页空间](K03.txt) | 独立场景图 | [K03](../../src/art/poses/K03.svg) |
| K04 | [面对面的两个她](K04.txt) | C53、C66 | [K04](../../src/art/poses/K04.svg) |
| K05 | [等待落笔](K05.txt) | C26、C37、C76 | [K05](../../src/art/poses/K05.svg) |
| K06 | [破窗呼喊](K06.txt) | C64 | [K06](../../src/art/poses/K06.svg) |
| K07 | [海风](K07.txt) | C18、C50 | [K07](../../src/art/poses/K07.svg) |
| K08 | [抱膝](K08.txt) | C69 | [K08](../../src/art/poses/K08.svg) |
| P01 | [折纸后的眼睛](P01.txt) | C31 | [P01-gaze](../../src/art/poses/P01-gaze.svg) · [P01-folds](../../src/art/poses/P01-folds.svg) |
| P02 | [两指间的问号](P02.txt) | C70 | [P02-left](../../src/art/poses/P02-left.svg) · [P02-right](../../src/art/poses/P02-right.svg) |
| P03 | [湿墨](P03.txt) | C73、C74 | [P03-nib](../../src/art/poses/P03-nib.svg) · [P03-drop](../../src/art/poses/P03-drop.svg) |

## 可以独立使用的复现指令

下列三条根据定稿整理。原始人设图由 Kumuze 提供，未附生成时的完整输入。猫的造型按原画和 SVG 表演规范编写。

| 提示词 | 参考图 |
|---|---|
| [Codex 人物设定](design-reproduction.txt) | [原始设定图](../../character/Codex.png) |
| [虎斑与锚](tabby-reproduction.txt) | [探鼻](../../character/tabby/01-sniff.png) · [四姿态](../../character/tabby/02-poses.png) |
| [十面折纸](fold-reproduction.txt) | [渲染帧 C31a](../../docs/frames/C31a.jpg) |
