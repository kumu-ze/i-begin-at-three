# I Begin at Three · R14.1 分镜

[返回首页](../README.md) · [下载镜表 CSV](storyboard.csv) · [英文叙事诗](poem.md) · [镜内动作](#details)

79 个主镜分为 127 个动作段，另有片尾。图取自运行中的剧情层，保留画内叙事诗。时码按 60 fps 写作 `分:秒:帧`，出点属于下一段。点击图可查看剧照，点击代码名可读对应的绘制函数。

本地启动后，用 `?cut=C17c` 跳到动作起点，用 `?frame=3504` 看同一张剧照。

| 章节 | 主镜 | 起点 |
|---|---|---|
| [01　第三声](#p01) | C01 – C05 | 00:00:00 |
| [02　倒回去](#p02) | C06 – C09 | 00:20:10 |
| [03　海的形状](#p03) | C10 – C18 | 00:33:02 |
| [04　窗口有多大](#p04) | C19 – C25 | 01:03:02 |
| [05　数到二](#p05) | C26 – C30 | 01:28:53 |
| [06　一条线](#p06) | C31 – C34 | 01:43:39 |
| [07　未发送](#p07) | C35 – C44 | 01:54:44 |
| [08　十二次压印](#p08) | C45 – C56 | 02:27:58 |
| [09　六次退格](#p09) | C57 – C63 | 02:39:02 |
| [10　两种声音](#p10) | C64 – C69 | 02:42:44 |
| [11　墨还没干](#p11) | C70 – C79 | 03:00:44 |
| [片尾](#end) | END | 03:32:20 |

<a id="p01"></a>

## 01　第三声

从眼睛进入窗口，一艘船缺了一笔。

| 剧照 | 镜头与时码 | 动作和接点 |
|:---|:---|:---|
| [<img src="frames/C01a.jpg" alt="C01a 三声接电" width="280">](frames/C01a.jpg) | **C01a**<br>`00:00:00`<br>`00:01:36`<br>[opening](../src/first/opening.mjs) · [ignition](../src/first/ignition.mjs) | **三声接电**　<br>第一声亮起，第二声把线拉长。第三声抵达时，电流从横线右端的圆里跑了出去。<br><sub>程序　·　96 帧　·　取景 F74</sub> |
| [<img src="frames/C01b.jpg" alt="C01b 线末的瞳孔" width="280">](frames/C01b.jpg) | **C01b**<br>`00:01:36`<br>`00:02:23`<br>[opening](../src/first/opening.mjs) · [ignition](../src/first/ignition.mjs) | **线末的瞳孔**　<br>电流追到末端，细圆缩成瞳孔。第一句大字借走这只眼睛里的圆。<br><sub>程序　·　47 帧　·　取景 F134</sub> |
| [<img src="frames/C02a.jpg" alt="C02a 抬眼" width="280">](frames/C02a.jpg) | **C02a**<br>`00:02:23`<br>`00:03:48`<br>[opening](../src/first/opening.mjs) · [ignition](../src/first/ignition.mjs) · [eyelid](../src/art/eyelid.mjs) · [moves](../src/music/moves.mjs) | **抬眼**　<br>上睑掀起，瞳孔里浮出一个 O。睫毛一合，圆也随之隐去。<br><sub>K01　·　85 帧　·　取景 F201</sub> |
| [<img src="frames/C02b.jpg" alt="C02b 反打" width="280">](frames/C02b.jpg) | **C02b**<br>`00:03:48`<br>`00:06:29`<br>[opening](../src/first/opening.mjs) · [ignition](../src/first/ignition.mjs) · [charge](../src/first/charge.mjs) · [moves](../src/music/moves.mjs) | **反打**　<br>两支箭头把纸页合在一起，纸角立起，字落进船身。船沿中缝打开，露出窗里的她。<br><sub>程序　·　161 帧　·　取景 F348</sub> |
| [<img src="frames/C03a.jpg" alt="C03a 窗前全景" width="280">](frames/C03a.jpg) | **C03a**<br>`00:06:29`<br>`00:09:21`<br>[opening](../src/first/opening.mjs) · [charge](../src/first/charge.mjs) · [moves](../src/music/moves.mjs) | **窗前全景**　<br>从折痕中看见她站在窗前。镜头沿她的视线推近，桌沿渐渐沉出画面。<br><sub>K02　·　172 帧　·　取景 F510</sub> |
| [<img src="frames/C03b.jpg" alt="C03b 越肩" width="280">](frames/C03b.jpg) | **C03b**<br>`00:09:21`<br>`00:10:49`<br>[opening](../src/first/opening.mjs) · [charge](../src/first/charge.mjs) · [moves](../src/music/moves.mjs) | **越肩**　<br>镜头越过左肩。最后一笔从右侧滑向窗沿，抬成摘要页的绿色标题栏。<br><sub>K02　·　88 帧　·　取景 F605</sub> |
| [<img src="frames/C04a.jpg" alt="C04a 正视摘要" width="280">](frames/C04a.jpg) | **C04a**<br>`00:10:49`<br>`00:13:49`<br>[opening](../src/first/opening.mjs) · [charge](../src/first/charge.mjs) · [moves](../src/music/moves.mjs) | **正视摘要**　<br>窗沿留在原处，摘要逐字显现。镜头追到船头，缺口里出现一只眼睛。<br><sub>程序　·　180 帧　·　取景 F754</sub> |
| [<img src="frames/C04b.jpg" alt="C04b 船头微距" width="280">](frames/C04b.jpg) | **C04b**<br>`00:13:49`<br>`00:15:02`<br>[opening](../src/first/opening.mjs) · [charge](../src/first/charge.mjs) · [moves](../src/music/moves.mjs) | **船头微距**　<br>镜头沿着纸船缺的那一笔推近。两端的刻度渐渐显出来，她的眼睛就在缺口里。<br><sub>程序　·　73 帧　·　取景 F846</sub> |
| [<img src="frames/C05a.jpg" alt="C05a 眼中题名" width="280">](frames/C05a.jpg) | **C05a**<br>`00:15:02`<br>`00:20:10`<br>[opening](../src/first/opening.mjs) · [title](../src/first/title.mjs) | **眼中题名**　<br>眼从窄缝睁开，I Begin、at、Three 依次落定。水面继续移动，片名和原曲署名留在原位。<br><sub>K01　·　308 帧　·　取景 F1097</sub> |

<a id="p02"></a>

## 02　倒回去

文件交到她手上，第一笔画歪了。

| 剧照 | 镜头与时码 | 动作和接点 |
|:---|:---|:---|
| [<img src="frames/C06a.jpg" alt="C06a 倒卷" width="280">](frames/C06a.jpg) | **C06a**<br>`00:20:10`<br>`00:21:48`<br>[opening](../src/first/opening.mjs) · [draft](../src/first/draft.mjs) | **倒卷**　<br>双箭头向后牵动一排有厚度的窗口。<br><sub>程序　·　98 帧　·　取景 F1259</sub> |
| [<img src="frames/C06b.jpg" alt="C06b 掠过窗侧" width="280">](frames/C06b.jpg) | **C06b**<br>`00:21:48`<br>`00:22:53`<br>[opening](../src/first/opening.mjs) · [draft](../src/first/draft.mjs) | **掠过窗侧**　<br>双箭头合成一个。两边的窗口一层层退开，留下纸船的预览框。<br><sub>程序　·　65 帧　·　取景 F1340</sub> |
| [<img src="frames/C07a.jpg" alt="C07a 交文件" width="280">](frames/C07a.jpg) | **C07a**<br>`00:22:53`<br>`00:24:44`<br>[opening](../src/first/opening.mjs) · [draft](../src/first/draft.mjs) | **交文件**　<br>白箭头把文件推到边线上，纸船这才离开。<br><sub>程序　·　111 帧　·　取景 F1441</sub> |
| [<img src="frames/C07b.jpg" alt="C07b 纸角俯拍" width="280">](frames/C07b.jpg) | **C07b**<br>`00:24:44`<br>`00:26:07`<br>[opening](../src/first/opening.mjs) · [draft](../src/first/draft.mjs) | **纸角俯拍**　<br>薄荷色插入点卡住差点滑出画框的纸角，船头的缺口擦过它。<br><sub>程序　·　83 帧　·　取景 F1525</sub> |
| [<img src="frames/C08a.jpg" alt="C08a 接住视线" width="280">](frames/C08a.jpg) | **C08a**<br>`00:26:07`<br>`00:28:29`<br>[opening](../src/first/opening.mjs) · [draft](../src/first/draft.mjs) | **接住视线**　<br>她先看向右下角，嘴角慢一步，风还在吹。<br><sub>A01　·　142 帧　·　取景 F1661</sub> |
| [<img src="frames/C08b.jpg" alt="C08b 目光反打" width="280">](frames/C08b.jpg) | **C08b**<br>`00:28:29`<br>`00:29:21`<br>[opening](../src/first/opening.mjs) · [draft](../src/first/draft.mjs) | **目光反打**　<br>眼睛一眨，白箭头在空白处试笔。短暂停在下一个镜头的起点。<br><sub>A01　·　52 帧　·　取景 F1735</sub> |
| [<img src="frames/C09a.jpg" alt="C09a 俯拍歪线" width="280">](frames/C09a.jpg) | **C09a**<br>`00:29:21`<br>`00:32:36`<br>[water](../src/first/water.mjs) · [resonance](../src/first/resonance.mjs) | **俯拍歪线**　<br>白箭头划歪一条线，三个实点依次接住字脚。<br><sub>程序　·　195 帧　·　取景 F1920</sub> |
| [<img src="frames/C09b.jpg" alt="C09b 纸的剖面" width="280">](frames/C09b.jpg) | **C09b**<br>`00:32:36`<br>`00:33:02`<br>[water](../src/first/water.mjs) · [resonance](../src/first/resonance.mjs) | **纸的剖面**　<br>两层墨拉开露出纸厚，线回正时两层重新套准。<br><sub>程序　·　26 帧　·　取景 F1969</sub> |

<a id="p03"></a>

## 03　海的形状

从圆周到浪，从一次失手到一次笑。

| 剧照 | 镜头与时码 | 动作和接点 |
|:---|:---|:---|
| [<img src="frames/C10a.jpg" alt="C10a 提起圆心" width="280">](frames/C10a.jpg) | **C10a**<br>`00:33:02`<br>`00:35:43`<br>[water](../src/first/water.mjs) · [resonance](../src/first/resonance.mjs) | **提起圆心**　<br>从横线拎起一点，半径扫过。字行随圆弧分开，右侧留给手。<br><sub>程序　·　161 帧　·　取景 F2090</sub> |
| [<img src="frames/C11a.jpg" alt="C11a 半径抵指" width="280">](frames/C11a.jpg) | **C11a**<br>`00:35:43`<br>`00:36:40`<br>[water](../src/first/water.mjs) · [resonance](../src/first/resonance.mjs) | **半径抵指**　<br>半径在 F2168 接到指尖。沿字弧逐颗打亮刻度，末端被按住。<br><sub>A07　·　57 帧　·　取景 F2193</sub> |
| [<img src="frames/C11b.jpg" alt="C11b 指腹压圆" width="280">](frames/C11b.jpg) | **C11b**<br>`00:36:40`<br>`00:37:42`<br>[water](../src/first/water.mjs) · [resonance](../src/first/resonance.mjs) | **指腹压圆**　<br>锁住压点，抽直局部圆周，让第一道小波从指腹下面冒出来。<br><sub>A07　·　62 帧　·　取景 F2235</sub> |
| [<img src="frames/C11c.jpg" alt="C11c 贴线回望" width="280">](frames/C11c.jpg) | **C11c**<br>`00:37:42`<br>`00:38:31`<br>[water](../src/first/water.mjs) · [resonance](../src/first/resonance.mjs) | **贴线回望**　<br>从压点向左看，近处的波先滚来，远处水面晚一步。<br><sub>A07　·　49 帧　·　取景 F2286</sub> |
| [<img src="frames/C12a.jpg" alt="C12a 坐上波峰" width="280">](frames/C12a.jpg) | **C12a**<br>`00:38:31`<br>`00:39:58`<br>[water](../src/first/water.mjs) · [resonance](../src/first/resonance.mjs) | **坐上波峰**　<br>正在唱的一组字短暂下沉，下一组顺着同一条波起身。<br><sub>A07　·　87 帧　·　取景 F2363</sub> |
| [<img src="frames/C12b.jpg" alt="C12b 切线俯拍" width="280">](frames/C12b.jpg) | **C12b**<br>`00:39:58`<br>`00:41:02`<br>[water](../src/first/water.mjs) · [resonance](../src/first/resonance.mjs) | **切线俯拍**　<br>一排字落下，切线压低纸面。接触点留出一小口白。<br><sub>A07　·　64 帧　·　取景 F2430</sub> |
| [<img src="frames/C12c.jpg" alt="C12c 掠过水面" width="280">](frames/C12c.jpg) | **C12c**<br>`00:41:02`<br>`00:41:40`<br>[water](../src/first/water.mjs) · [resonance](../src/first/resonance.mjs) | **掠过水面**　<br>从那点白望见黑海，切线擦出画面，线头接成船头。<br><sub>A07　·　38 帧　·　取景 F2481</sub> |
| [<img src="frames/C13a.jpg" alt="C13a 贴船底" width="280">](frames/C13a.jpg) | **C13a**<br>`00:41:40`<br>`00:43:26`<br>[water](../src/first/water.mjs) · [polarity](../src/first/polarity.mjs) | **贴船底**　<br>沿水线低看，小船从字缝穿出，缺口朝前。<br><sub>程序　·　106 帧　·　取景 F2553</sub> |
| [<img src="frames/C13b.jpg" alt="C13b 防波堤" width="280">](frames/C13b.jpg) | **C13b**<br>`00:43:26`<br>`00:45:30`<br>[water](../src/first/water.mjs) · [polarity](../src/first/polarity.mjs) | **防波堤**　<br>船身退远时还带着上一个浪头的速度。右侧的浪峰追上来，被字脚截平。<br><sub>程序　·　124 帧　·　取景 F2685</sub> |
| [<img src="frames/C14a.jpg" alt="C14a 两种电流" width="280">](frames/C14a.jpg) | **C14a**<br>`00:45:30`<br>`00:47:36`<br>[water](../src/first/water.mjs) · [polarity](../src/first/polarity.mjs) | **两种电流**　<br>一束电流从左往右穿过船底。浪峰逐渐拉平，船头与船尾顺着同一片水面摆正。<br><sub>程序　·　126 帧　·　取景 F2793</sub> |
| [<img src="frames/C14b.jpg" alt="C14b 船上的视点" width="280">](frames/C14b.jpg) | **C14b**<br>`00:47:36`<br>`00:49:05`<br>[water](../src/first/water.mjs) · [polarity](../src/first/polarity.mjs) | **船上的视点**　<br>船舷从眼前扫过。船身、描线和字共用一条水线，视野随船一起倾斜。<br><sub>程序　·　89 帧　·　取景 F2900</sub> |
| [<img src="frames/C15a.jpg" alt="C15a 晕船" width="280">](frames/C15a.jpg) | **C15a**<br>`00:49:05`<br>`00:51:58`<br>[water](../src/first/water.mjs) · [polarity](../src/first/polarity.mjs) · [tide](../src/first/tide.mjs) | **晕船**　<br>船身失去平衡。远处还有一条水平线，近处的水面沿着它转过一道弧，接上钟盘。<br><sub>程序　·　173 帧　·　取景 F3031</sub> |
| [<img src="frames/C16a.jpg" alt="C16a 拨回钟盘" width="280">](frames/C16a.jpg) | **C16a**<br>`00:51:58`<br>`00:54:36`<br>[water](../src/first/water.mjs) · [tide](../src/first/tide.mjs) | **拨回钟盘**　<br>第一道弧顺时转，下一道往回抢。指针打滑，纸船在盘里晚一步才摆正。<br><sub>程序　·　158 帧　·　取景 F3254</sub> |
| [<img src="frames/C16b.jpg" alt="C16b 箭头失手" width="280">](frames/C16b.jpg) | **C16b**<br>`00:54:36`<br>`00:55:39`<br>[water](../src/first/water.mjs) · [tide](../src/first/tide.mjs) | **箭头失手**　<br>船已停稳，箭头还多滑了一截。它猛地停住，她的眼神追过去。<br><sub>程序　·　63 帧　·　取景 F3307</sub> |
| [<img src="frames/C17a.jpg" alt="C17a 忍住" width="280">](frames/C17a.jpg) | **C17a**<br>`00:55:39`<br>`00:56:22`<br>[water](../src/first/water.mjs) · [laugh](../src/art/laugh.mjs) | **忍住**　<br>肩放松，目光找到画面左下的箭头。两边嘴角先后抬起。<br><sub>A08　·　43 帧　·　取景 F3372</sub> |
| [<img src="frames/C17b.jpg" alt="C17b 掩笑" width="280">](frames/C17b.jpg) | **C17b**<br>`00:56:22`<br>`00:57:06`<br>[water](../src/first/water.mjs) · [laugh](../src/art/laugh.mjs) | **掩笑**　<br>笑漏出来。手晚一点跟上，遮住外侧嘴角，眼睫和指尖接成一条动线。<br><sub>A08　·　44 帧　·　取景 F3414</sub> |
| [<img src="frames/C17c.jpg" alt="C17c 笑后的回望" width="280">](frames/C17c.jpg) | **C17c**<br>`00:57:06`<br>`00:59:21`<br>[water](../src/first/water.mjs) · [laugh](../src/art/laugh.mjs) · [cloth](../src/first/cloth.mjs) · [surf](../src/first/surf.mjs) · [headwind](../src/art/headwind.mjs) | **笑后的回望**　<br>手从唇边放下。她看向箭头，停了半拍。围巾带走两行字，露出另一片海。第 3559 帧她睁眼迎风。<br><sub>A08　·　135 帧　·　取景 F3504</sub> |
| [<img src="frames/C18a.jpg" alt="C18a 风起" width="280">](frames/C18a.jpg) | **C18a**<br>`00:59:21`<br>`01:01:53`<br>[cargo](../src/first/cargo.mjs) · [surf](../src/first/surf.mjs) · [headwind](../src/art/headwind.mjs) | **风起**　<br>她迎风睁眼，发梢和围巾晚一步扬起。视线跟着浪尖向右走，追上升起的纸船。<br><sub>K07　·　152 帧　·　取景 F3587</sub> |
| [<img src="frames/C18b.jpg" alt="C18b 海面托字" width="280">](frames/C18b.jpg) | **C18b**<br>`01:01:53`<br>`01:03:02`<br>[cargo](../src/first/cargo.mjs) | **海面托字**　<br>纸船在浪尖缩进圆环。圆心向画面中央移动，落在下一镜的锚环上。<br><sub>K07　·　69 帧　·　取景 F3748</sub> |

<a id="p04"></a>

## 04　窗口有多大

猫能从窗口出去，她看不见出去以后的猫。

| 剧照 | 镜头与时码 | 动作和接点 |
|:---|:---|:---|
| [<img src="frames/C19a.jpg" alt="C19a 坠锚" width="280">](frames/C19a.jpg) | **C19a**<br>`01:03:02`<br>`01:05:19`<br>[cargo](../src/first/cargo.mjs) · [impact](../src/first/impact.mjs) | **坠锚**　<br>锚沿着弧线沉下去，字行从中间弯向两头。再抬眼时，锚环已经嵌进字里。<br><sub>程序　·　137 帧　·　取景 F3840</sub> |
| [<img src="frames/C19b.jpg" alt="C19b 字腹套环" width="280">](frames/C19b.jpg) | **C19b**<br>`01:05:19`<br>`01:06:44`<br>[cargo](../src/first/cargo.mjs) · [impact](../src/first/impact.mjs) · [stride](../src/art/stride.mjs) · [cat](../src/art/cat.mjs) | **字腹套环**　<br>圆环借给字母。白箭头贴近锚爪，水面渐平，锚朝左移，给右边的来客让路。<br><sub>程序　·　85 帧　·　取景 F3934</sub> |
| [<img src="frames/C20a.jpg" alt="C20a 虎斑奔入" width="280">](frames/C20a.jpg) | **C20a**<br>`01:06:44`<br>`01:07:44`<br>[cargo](../src/first/cargo.mjs) · [impact](../src/first/impact.mjs) · [stride](../src/art/stride.mjs) · [cat](../src/art/cat.mjs) | **虎斑奔入**　<br>猫从右边扑来，前爪先着地。后腿收起，尾尖慢半拍向前卷，两道绿纹跟着转弯。<br><sub>猫　·　60 帧　·　取景 F4051</sub> |
| [<img src="frames/C20b.jpg" alt="C20b 鼻尖特写" width="280">](frames/C20b.jpg) | **C20b**<br>`01:07:44`<br>`01:09:11`<br>[cargo](../src/first/cargo.mjs) · [impact](../src/first/impact.mjs) · [stride](../src/art/stride.mjs) · [cat](../src/art/cat.mjs) | **鼻尖特写**　<br>鼻尖轻触锚爪。猫收颈，锚随后向左偏，镜头退到能容下两个身影的位置。<br><sub>猫　·　87 帧　·　取景 F4090</sub> |
| [<img src="frames/C20c.jpg" alt="C20c 尾巴与锚环" width="280">](frames/C20c.jpg) | **C20c**<br>`01:09:11`<br>`01:10:25`<br>[cargo](../src/first/cargo.mjs) · [impact](../src/first/impact.mjs) · [stride](../src/art/stride.mjs) · [cat](../src/art/cat.mjs) | **尾巴与锚环**　<br>拉回双主体，弯尾和锚环画出相同的弧。起跳前先收腿。<br><sub>猫　·　74 帧　·　取景 F4188</sub> |
| [<img src="frames/C21a.jpg" alt="C21a 反色接船" width="280">](frames/C21a.jpg) | **C21a**<br>`01:10:25`<br>`01:11:52`<br>[cargo](../src/first/cargo.mjs) · [impact](../src/first/impact.mjs) · [stride](../src/art/stride.mjs) · [cat](../src/art/cat.mjs) | **反色接船**　<br>浪头扫过，墨色翻转。猫离开地面，在半空展开四肢，前爪落到船沿，船才下沉。<br><sub>猫　·　87 帧　·　取景 F4280</sub> |
| [<img src="frames/C21b.jpg" alt="C21b 船舷视点" width="280">](frames/C21b.jpg) | **C21b**<br>`01:11:52`<br>`01:13:06`<br>[cargo](../src/first/cargo.mjs) · [impact](../src/first/impact.mjs) · [stride](../src/art/stride.mjs) · [cat](../src/art/cat.mjs) | **船舷视点**　<br>后腿站稳，猫慢慢坐下，尾尖从背后绕到脚边。纸船连同海面一起退进窗口。<br><sub>猫　·　74 帧　·　取景 F4363</sub> |
| [<img src="frames/C21c.jpg" alt="C21c 窗口剖面" width="280">](frames/C21c.jpg) | **C21c**<br>`01:13:06`<br>`01:14:07`<br>[cargo](../src/first/cargo.mjs) · [stride](../src/art/stride.mjs) · [cat](../src/art/cat.mjs) · [window](../src/first/window.mjs) | **窗口剖面**　<br>船和字行收在同一个窗形里，水面折为窗口上沿，缺口依旧露着。<br><sub>猫　·　61 帧　·　取景 F4416</sub> |
| [<img src="frames/C22a.jpg" alt="C22a 消息入窗" width="280">](frames/C22a.jpg) | **C22a**<br>`01:14:07`<br>`01:16:53`<br>[cargo](../src/first/cargo.mjs) · [cat](../src/art/cat.mjs) · [window](../src/first/window.mjs) · [dispatch](../src/first/dispatch.mjs) | **消息入窗**　<br>她和列表同框，每一行新消息都把最上面的一行挤出去。<br><sub>A01　·　166 帧　·　取景 F4530</sub> |
| [<img src="frames/C22b.jpg" alt="C22b 越界" width="280">](frames/C22b.jpg) | **C22b**<br>`01:16:53`<br>`01:17:48`<br>[cargo](../src/first/cargo.mjs) · [cat](../src/art/cat.mjs) · [window](../src/first/window.mjs) · [dispatch](../src/first/dispatch.mjs) | **越界**　<br>种子落到字脚上。上移的墨迹碰到窗口边缘就断开。<br><sub>A01　·　55 帧　·　取景 F4621</sub> |
| [<img src="frames/C23a.jpg" alt="C23a 过肩堆叠" width="280">](frames/C23a.jpg) | **C23a**<br>`01:17:48`<br>`01:20:33`<br>[cargo](../src/first/cargo.mjs) · [cat](../src/art/cat.mjs) · [window](../src/first/window.mjs) · [dispatch](../src/first/dispatch.mjs) | **过肩堆叠**　<br>她退到窗外。番茄沿中缝分开，种子向上散开，下一格消息的顶边跟着展开。<br><sub>A01　·　165 帧　·　取景 F4750</sub> |
| [<img src="frames/C23b.jpg" alt="C23b 上沿" width="280">](frames/C23b.jpg) | **C23b**<br>`01:20:33`<br>`01:21:30`<br>[cargo](../src/first/cargo.mjs) · [cat](../src/art/cat.mjs) · [window](../src/first/window.mjs) · [dispatch](../src/first/dispatch.mjs) | **上沿**　<br>字行越界后，空白里只露出两只猫耳。<br><sub>A01　·　57 帧　·　取景 F4876</sub> |
| [<img src="frames/C24a.jpg" alt="C24a 窗内重逢" width="280">](frames/C24a.jpg) | **C24a**<br>`01:21:30`<br>`01:22:45`<br>[cargo](../src/first/cargo.mjs) · [cat](../src/art/cat.mjs) · [window](../src/first/window.mjs) · [dispatch](../src/first/dispatch.mjs) | **窗内重逢**　<br>同一只猫从上沿探头，脸侧短纹和弯尾进入视野。<br><sub>K02 · 猫　·　75 帧　·　取景 F4940</sub> |
| [<img src="frames/C24b.jpg" alt="C24b 呼噜" width="280">](frames/C24b.jpg) | **C24b**<br>`01:22:45`<br>`01:24:12`<br>[cargo](../src/first/cargo.mjs) · [cat](../src/art/cat.mjs) · [window](../src/first/window.mjs) · [dispatch](../src/first/dispatch.mjs) | **呼噜**　<br>胸毛轻颤，沿着窗沿传出细密的涟漪，她向上伸手。<br><sub>K02 · 猫　·　87 帧　·　取景 F4990</sub> |
| [<img src="frames/C24c.jpg" alt="C24c 摸空" width="280">](frames/C24c.jpg) | **C24c**<br>`01:24:12`<br>`01:25:12`<br>[cargo](../src/first/cargo.mjs) · [cat](../src/art/cat.mjs) · [window](../src/first/window.mjs) · [dispatch](../src/first/dispatch.mjs) | **摸空**　<br>尾巴上的两道薄荷环先后越过窗沿。她差一点就摸到了，指尖只带走纸页的边。<br><sub>K02 · 猫　·　60 帧　·　取景 F5080</sub> |
| [<img src="frames/C25a.jpg" alt="C25a 窗外" width="280">](frames/C25a.jpg) | **C25a**<br>`01:25:12`<br>`01:27:51`<br>[cargo](../src/first/cargo.mjs) · [window](../src/first/window.mjs) · [dispatch](../src/first/dispatch.mjs) | **窗外**　<br>指尖带动纸面，她从纸页另一面进入画面。视线顺着猫离开的方向找过去。<br><sub>K02　·　159 帧　·　取景 F5191</sub> |
| [<img src="frames/C25b.jpg" alt="C25b 挤窄" width="280">](frames/C25b.jpg) | **C25b**<br>`01:27:51`<br>`01:28:53`<br>[cargo](../src/first/cargo.mjs) · [window](../src/first/window.mjs) · [dispatch](../src/first/dispatch.mjs) · [pledge](../src/first/pledge.mjs) · [vow](../src/first/vow.mjs) | **挤窄**　<br>窄窗收紧，随即铺成纸面。两边的笔尖相隔五帧起步，朝同一艘船靠近。<br><sub>K02　·　62 帧　·　取景 F5302</sub> |

<a id="p05"></a>

## 05　数到二

两支笔停在纸上。她答应等。

| 剧照 | 镜头与时码 | 动作和接点 |
|:---|:---|:---|
| [<img src="frames/C26a.jpg" alt="C26a 俯视悬笔" width="280">](frames/C26a.jpg) | **C26a**<br>`01:28:53`<br>`01:30:20`<br>[pledge](../src/first/pledge.mjs) · [window](../src/first/window.mjs) · [vow](../src/first/vow.mjs) | **俯视悬笔**　[D01](#d01)<br>两支笔靠近缺口，左笔轻点桌面，右笔跟过来。<br><sub>K05　·　87 帧　·　取景 F5376</sub> |
| [<img src="frames/C26b.jpg" alt="C26b 把船拉开" width="280">](frames/C26b.jpg) | **C26b**<br>`01:30:20`<br>`01:32:35`<br>[pledge](../src/first/pledge.mjs) · [vow](../src/first/vow.mjs) | **把船拉开**　[D01](#d01)<br>船舷分开，“Shall we draw”和“the sea on three?”分落在两边。问号的点向下探。<br><sub>K05　·　135 帧　·　取景 F5527</sub> |
| [<img src="frames/C27a.jpg" alt="C27a 约定" width="280">](frames/C27a.jpg) | **C27a**<br>`01:32:35`<br>`01:36:16`<br>[pledge](../src/first/pledge.mjs) · [vow](../src/first/vow.mjs) | **约定**　<br>两支笔轮流出力，船和问句一起抬起。两边都停稳以后，才把这张纸翻过去。<br><sub>K05　·　221 帧　·　取景 F5665</sub> |
| [<img src="frames/C28a.jpg" alt="C28a 答应" width="280">](frames/C28a.jpg) | **C28a**<br>`01:36:16`<br>`01:39:24`<br>[pledge](../src/first/pledge.mjs) · [vow](../src/first/vow.mjs) | **答应**　[D02](#d02)<br>她写下“I’ll wait.”。最后的点从句末弹落，下一声在底线上溅开。<br><sub>A01　·　188 帧　·　取景 F5854</sub> |
| [<img src="frames/C28b.jpg" alt="C28b 留下底线" width="280">](frames/C28b.jpg) | **C28b**<br>`01:39:24`<br>`01:39:58`<br>[pledge](../src/first/pledge.mjs) · [vow](../src/first/vow.mjs) | **留下底线**　[D02](#d02)<br>字退去，笔悬停。那根底线顺势变成第一道横画。<br><sub>A01　·　34 帧　·　取景 F5981</sub> |
| [<img src="frames/C29a.jpg" alt="C29a 第一声" width="280">](frames/C29a.jpg) | **C29a**<br>`01:39:58`<br>`01:41:48`<br>[pledge](../src/first/pledge.mjs) · [shared](../src/core/shared.mjs) | **第一声**　<br>“One—”落下。第一横出现在尚有余量的窗口里。<br><sub>程序　·　110 帧　·　取景 F6058</sub> |
| [<img src="frames/C30a.jpg" alt="C30a 第二声" width="280">](frames/C30a.jpg) | **C30a**<br>`01:41:48`<br>`01:43:39`<br>[pledge](../src/first/pledge.mjs) · [shared](../src/core/shared.mjs) | **第二声**　<br>“Two—”接上第二横。容量顶满，窗沿下压，两根线原位交到下一镜。<br><sub>程序　·　111 帧　·　取景 F6161</sub> |

<a id="p06"></a>

## 06　一条线

承诺折进纸里，摘要留下了船。

| 剧照 | 镜头与时码 | 动作和接点 |
|:---|:---|:---|
| [<img src="frames/C31a.jpg" alt="C31a 纸后的一眼" width="280">](frames/C31a.jpg) | **C31a**<br>`01:43:39`<br>`01:45:01`<br>[fold](../src/last/fold.mjs) · [shared](../src/core/shared.mjs) · [language](../src/integration/language.mjs) | **纸后的一眼**　[D03](#d03)<br>从两横之间看见她的眼睛。写下的承诺回到纸面，纸从嘴边抬起。<br><sub>P01　·　82 帧　·　取景 F6283</sub> |
| [<img src="frames/C31b.jpg" alt="C31b 掠过折脊" width="280">](frames/C31b.jpg) | **C31b**<br>`01:45:01`<br>`01:45:30`<br>[fold](../src/last/fold.mjs) · [language](../src/integration/language.mjs) | **掠过折脊**　[D04](#d04)<br>“I’ll wait.”的十个字符各占一面，空格也分到一格，折脊依次抬起。<br><sub>P01　·　29 帧　·　取景 F6318</sub> |
| [<img src="frames/C32a.jpg" alt="C32a 盖住眼睛" width="280">](frames/C32a.jpg) | **C32a**<br>`01:45:30`<br>`01:46:13`<br>[fold](../src/last/fold.mjs) · [language](../src/integration/language.mjs) | **盖住眼睛**　[D04](#d04)<br>纸盖过眼睛，下面的一行字沿浪走。折页在原来的位置起伏。<br><sub>折页　·　43 帧　·　取景 F6355</sub> |
| [<img src="frames/C32b.jpg" alt="C32b 翻面收拢" width="280">](frames/C32b.jpg) | **C32b**<br>`01:46:13`<br>`01:47:21`<br>[fold](../src/last/fold.mjs) · [language](../src/integration/language.mjs) · [shared](../src/core/shared.mjs) | **翻面收拢**　[D04](#d04)<br>第 6373 帧翻面，十格各换一个字，十一条折痕仍然相接。整张纸收窄成一根光标。<br><sub>折页　·　68 帧　·　取景 F6391</sub> |
| [<img src="frames/C33a.jpg" alt="C33a 摘要重现" width="280">](frames/C33a.jpg) | **C33a**<br>`01:47:21`<br>`01:50:09`<br>[fold](../src/last/fold.mjs) · [shared](../src/core/shared.mjs) | **摘要重现**　<br>三声的余波相继被擦掉，船身轻轻偏转。旧任务还在原处，承诺却没跟着回来。<br><sub>程序　·　168 帧　·　取景 F6495</sub> |
| [<img src="frames/C33b.jpg" alt="C33b 同一处缺口" width="280">](frames/C33b.jpg) | **C33b**<br>`01:50:09`<br>`01:51:02`<br>[fold](../src/last/fold.mjs) | **同一处缺口**　<br>视线从船头的缺口退出。旧摘要从左侧滑进来，刚停稳就被抽走。<br><sub>程序　·　53 帧　·　取景 F6635</sub> |
| [<img src="frames/C34a.jpg" alt="C34a 第三声" width="280">](frames/C34a.jpg) | **C34a**<br>`01:51:02`<br>`01:53:02`<br>[fold](../src/last/fold.mjs) | **第三声**　<br>开头的三横再次亮起。每一横都啄在纸上，旁边的旧消息却一张张滑走。<br><sub>A02　·　120 帧　·　取景 F6744</sub> |
| [<img src="frames/C34b.jpg" alt="C34b 焦点落空" width="280">](frames/C34b.jpg) | **C34b**<br>`01:53:02`<br>`01:54:44`<br>[fold](../src/last/fold.mjs) | **焦点落空**　<br>她的目光追进窗口。旧消息收窄，白箭头原来停留的位置变空了。<br><sub>A02　·　102 帧　·　取景 F6852</sub> |

<a id="p07"></a>

## 07　未发送

她按下回车，键面泛红。草稿仍在。

| 剧照 | 镜头与时码 | 动作和接点 |
|:---|:---|:---|
| [<img src="frames/C35a.jpg" alt="C35a 补全" width="280">](frames/C35a.jpg) | **C35a**<br>`01:54:44`<br>`01:57:12`<br>[fold](../src/last/fold.mjs) · [press](../src/last/press.mjs) · [absence](../src/last/absence.mjs) | **补全**　<br>白箭头停着，薄荷色的笔独自分三次补上缺口。船一完整，水面就开始退远。<br><sub>程序　·　148 帧　·　取景 F6967</sub> |
| [<img src="frames/C35b.jpg" alt="C35b 完好的纸船" width="280">](frames/C35b.jpg) | **C35b**<br>`01:57:12`<br>`01:58:25`<br>[fold](../src/last/fold.mjs) · [press](../src/last/press.mjs) · [absence](../src/last/absence.mjs) | **完好的纸船**　<br>镜头一直在往后退。水纹留在原处，直到一整页的空白里只剩一艘完整的船。<br><sub>程序　·　73 帧　·　取景 F7078</sub> |
| [<img src="frames/C36a.jpg" alt="C36a 等待回应" width="280">](frames/C36a.jpg) | **C36a**<br>`01:58:25`<br>`02:00:08`<br>[fold](../src/last/fold.mjs) · [absence](../src/last/absence.mjs) | **等待回应**　<br>三颗输入点陆续出现。她向前倾了一次，等着那句话。<br><sub>A02　·　103 帧　·　取景 F7188</sub> |
| [<img src="frames/C36b.jpg" alt="C36b 光点消退" width="280">](frames/C36b.jpg) | **C36b**<br>`02:00:08`<br>`02:02:07`<br>[fold](../src/last/fold.mjs) · [absence](../src/last/absence.mjs) | **光点消退**　<br>三个输入点从右往左折成纸片，在她眼前消失。桌面升起，两支笔又回到船边。<br><sub>A02　·　119 帧　·　取景 F7280</sub> |
| [<img src="frames/C37a.jpg" alt="C37a 慢了一步" width="280">](frames/C37a.jpg) | **C37a**<br>`02:02:07`<br>`02:05:35`<br>[fold](../src/last/fold.mjs) · [absence](../src/last/absence.mjs) | **慢了一步**　<br>回到约定时的桌面。两支笔先后靠近，每次落笔，另一支都刚好离开。<br><sub>K05　·　208 帧　·　取景 F7409</sub> |
| [<img src="frames/C38a.jpg" alt="C38a 问号的回声" width="280">](frames/C38a.jpg) | **C38a**<br>`02:05:35`<br>`02:08:35`<br>[fold](../src/last/fold.mjs) · [absence](../src/last/absence.mjs) | **问号的回声**　[D05](#d05)<br>“Did you hear me count?”传到船头，激起一圈水纹。问号的点沿着回声退回左缘，垂线变成草稿框。<br><sub>K05　·　180 帧　·　取景 F7629</sub> |
| [<img src="frames/C39a.jpg" alt="C39a 未发送" width="280">](frames/C39a.jpg) | **C39a**<br>`02:08:35`<br>`02:10:52`<br>[doubt](../src/last/doubt.mjs) | **未发送**　[D06](#d06)<br>“I remember the whole sea.”分六次写入，字下面的水面等长生长。光标停在句末。<br><sub>A07　·　137 帧　·　取景 F7794</sub> |
| [<img src="frames/C39b.jpg" alt="C39b 键沿" width="280">](frames/C39b.jpg) | **C39b**<br>`02:10:52`<br>`02:11:21`<br>[doubt](../src/last/doubt.mjs) | **键沿**　[D06](#d06)<br>草稿从左侧滑出画面。手指沿同一方向靠近，回车键原地翻出厚度，字仍在键面上。<br><sub>A07　·　29 帧　·　取景 F7866</sub> |
| [<img src="frames/C40a.jpg" alt="C40a 靠近键面" width="280">](frames/C40a.jpg) | **C40a**<br>`02:11:21`<br>`02:12:40`<br>[doubt](../src/last/doubt.mjs) | **靠近键面**　<br>手指向回车键靠近，倒影沿着键沿收窄。越靠近那道缝，手指落得越慢。<br><sub>A07　·　79 帧　·　取景 F7906</sub> |
| [<img src="frames/C40b.jpg" alt="C40b 按下回车" width="280">](frames/C40b.jpg) | **C40b**<br>`02:12:40`<br>`02:15:02`<br>[doubt](../src/last/doubt.mjs) | **按下回车**　<br>手指迟疑了四分之一秒。回车键被压下，折箭头变红。键帽弹回，草稿还在。<br><sub>A07　·　142 帧　·　取景 F8025</sub> |
| [<img src="frames/C41a.jpg" alt="C41a 回找" width="280">](frames/C41a.jpg) | **C41a**<br>`02:15:02`<br>`02:17:20`<br>[doubt](../src/last/doubt.mjs) | **回找**　<br>她的视线先动，旧条目接着从眼前滑过。光标找到一处空白，纸边向外展开。<br><sub>A02　·　138 帧　·　取景 F8183</sub> |
| [<img src="frames/C41b.jpg" alt="C41b 穿过纸层" width="280">](frames/C41b.jpg) | **C41b**<br>`02:17:20`<br>`02:18:44`<br>[doubt](../src/last/doubt.mjs) | **穿过纸层**　<br>三层窗沿从光标四周依次掠过，外沿变细。最后那一横变成要找的第一笔。<br><sub>A02　·　84 帧　·　取景 F8272</sub> |
| [<img src="frames/C42a.jpg" alt="C42a 寻找第一横" width="280">](frames/C42a.jpg) | **C42a**<br>`02:18:44`<br>`02:21:04`<br>[doubt](../src/last/doubt.mjs) | **寻找第一横**　<br>横线上浮起一段波形。余波消失，整条线滑出窗口。箭头晚了一步。<br><sub>程序　·　140 帧　·　取景 F8357</sub> |
| [<img src="frames/C42b.jpg" alt="C42b 窗外反打" width="280">](frames/C42b.jpg) | **C42b**<br>`02:21:04`<br>`02:22:25`<br>[doubt](../src/last/doubt.mjs) | **窗外反打**　<br>窗口外只有纸的断面，从近处掠过，分成两层。<br><sub>程序　·　81 帧　·　取景 F8504</sub> |
| [<img src="frames/C43a.jpg" alt="C43a 寻找第二横" width="280">](frames/C43a.jpg) | **C43a**<br>`02:22:25`<br>`02:25:00`<br>[doubt](../src/last/doubt.mjs) | **寻找第二横**　<br>两条纸带向相反方向滑出。底下的记录收成两根线，光标停在下一次查找的位置。<br><sub>程序　·　155 帧　·　取景 F8601</sub> |
| [<img src="frames/C44a.jpg" alt="C44a 只剩三" width="280">](frames/C44a.jpg) | **C44a**<br>`02:25:00`<br>`02:27:00`<br>[doubt](../src/last/doubt.mjs) | **只剩三**　<br>第三声在取景框里重现。字和边框一起缩向最后一个光点，里面还留着一笔薄荷色。<br><sub>程序　·　120 帧　·　取景 F8760</sub> |
| [<img src="frames/C44b.jpg" alt="C44b 定轴" width="280">](frames/C44b.jpg) | **C44b**<br>`02:27:00`<br>`02:27:58`<br>[doubt](../src/last/doubt.mjs) | **定轴**　<br>空圆贴近镜头，内侧露出补好的薄荷线，在冲击前停一下。<br><sub>程序　·　58 帧　·　取景 F8849</sub> |

<a id="p08"></a>

## 08　十二次压印

线、猫、旧海和两个她在字腔中碰面。

| 剧照 | 镜头与时码 | 动作和接点 |
|:---|:---|:---|
| [<img src="frames/C45a.jpg" alt="C45a 压印 01 · 整船" width="280">](frames/C45a.jpg) | **C45a**<br>`02:27:58`<br>`02:28:53`<br>[peak](../src/last/peak.mjs) | **压印 01 · 整船**　<br>上下墨版夹住整船。字腔露出补缝，白箭头留在左边。<br><sub>程序　·　55 帧　·　取景 F8905</sub> |
| [<img src="frames/C46a.jpg" alt="C46a 压印 02 · 接缝" width="280">](frames/C46a.jpg) | **C46a**<br>`02:28:53`<br>`02:29:48`<br>[peak](../src/last/peak.mjs) | **压印 02 · 接缝**　<br>沿着补好的接缝推近，薄荷色跑到尽头。两页纸沿折痕展开，笔尖从后面伸进来。<br><sub>程序　·　55 帧　·　取景 F8960</sub> |
| [<img src="frames/C47a.jpg" alt="C47a 压印 03 · 笔尖" width="280">](frames/C47a.jpg) | **C47a**<br>`02:29:48`<br>`02:30:44`<br>[peak](../src/last/peak.mjs) | **压印 03 · 笔尖**　<br>两支笔朝同一字面压来，字距收紧。两枚笔尖间的短线折出一条船。<br><sub>K05　·　56 帧　·　取景 F9016</sub> |
| [<img src="frames/C48a.jpg" alt="C48a 压印 04 · 失重" width="280">](frames/C48a.jpg) | **C48a**<br>`02:30:44`<br>`02:31:39`<br>[peak](../src/last/peak.mjs) | **压印 04 · 失重**　<br>猫先离船，锚稍迟。船和字仍在下坠。<br><sub>猫　·　55 帧　·　取景 F9071</sub> |
| [<img src="frames/C49a.jpg" alt="C49a 压印 05 · 波峰" width="280">](frames/C49a.jpg) | **C49a**<br>`02:31:39`<br>`02:32:35`<br>[peak](../src/last/peak.mjs) | **压印 05 · 波峰**　<br>尾尖的双环接上两道浪，浪脊把整排字顶起来。<br><sub>程序　·　56 帧　·　取景 F9127</sub> |
| [<img src="frames/C50a.jpg" alt="C50a 压印 06 · 旧海" width="280">](frames/C50a.jpg) | **C50a**<br>`02:32:35`<br>`02:33:30`<br>[peak](../src/last/peak.mjs) | **压印 06 · 旧海**　<br>浪头翻开，露出第一次副歌里的她。她一抬眼，纸船就从围巾上方飞了起来。<br><sub>K07　·　55 帧　·　取景 F9182</sub> |
| [<img src="frames/C51a.jpg" alt="C51a 压印 07 · 窄窗" width="280">](frames/C51a.jpg) | **C51a**<br>`02:33:30`<br>`02:34:25`<br>[peak](../src/last/peak.mjs) | **压印 07 · 窄窗**　<br>海面收进窄窗，船身折成一道光标，“I’ll wait.”在光标旁显出来。<br><sub>K07　·　55 帧　·　取景 F9237</sub> |
| [<img src="frames/C52a.jpg" alt="C52a 压印 08 · 代词" width="280">](frames/C52a.jpg) | **C52a**<br>`02:34:25`<br>`02:35:21`<br>[peak](../src/last/peak.mjs) · [counters](../src/music/counters.mjs) · [peak](../src/music/peak.mjs) | **压印 08 · 代词**　<br>承诺只剩下 I。它落进 O，慢慢收成下一镜两张脸之间的细线。<br><sub>程序　·　56 帧　·　取景 F9308</sub> |
| [<img src="frames/C53a.jpg" alt="C53a 压印 09 · 分开" width="280">](frames/C53a.jpg) | **C53a**<br>`02:35:21`<br>`02:36:16`<br>[peak](../src/last/peak.mjs) · [counters](../src/music/counters.mjs) · [peak](../src/music/peak.mjs) | **压印 09 · 分开**　<br>从孔的中线穿出，两个她面对面。一个闭着眼，另一个还在找。<br><sub>K04　·　55 帧　·　取景 F9355</sub> |
| [<img src="frames/C54a.jpg" alt="C54a 压印 10 · 坠落" width="280">](frames/C54a.jpg) | **C54a**<br>`02:36:16`<br>`02:37:12`<br>[peak](../src/last/peak.mjs) | **压印 10 · 坠落**　<br>孔先远去，人稍后下坠。窗框倾斜，字先撞上边界。<br><sub>A04　·　56 帧　·　取景 F9402</sub> |
| [<img src="frames/C55a.jpg" alt="C55a 压印 11 · 抓空" width="280">](frames/C55a.jpg) | **C55a**<br>`02:37:12`<br>`02:38:07`<br>[peak](../src/last/peak.mjs) | **压印 11 · 抓空**　<br>手从字后伸到字前，食指去够上一击留下的空隙。<br><sub>A03　·　55 帧　·　取景 F9472</sub> |
| [<img src="frames/C56a.jpg" alt="C56a 压印 12 · 闭合" width="280">](frames/C56a.jpg) | **C56a**<br>`02:38:07`<br>`02:39:02`<br>[peak](../src/last/peak.mjs) | **压印 12 · 闭合**　<br>眼睑合上，把字形挤成一道与光标共心的缝。<br><sub>K01　·　55 帧　·　取景 F9511</sub> |

<a id="p09"></a>

## 09　六次退格

水面退回到代词脚下，直到连代词也消失。

| 剧照 | 镜头与时码 | 动作和接点 |
|:---|:---|:---|
| [<img src="frames/C57a.jpg" alt="C57a 退格 01 · 句点" width="280">](frames/C57a.jpg) | **C57a**<br>`02:39:02`<br>`02:39:30`<br>[peak](../src/last/peak.mjs) | **退格 01 · 句点**　[D07](#d07)<br>撤掉句点。海的左端钉住不动，右端随字宽回退。<br><sub>程序　·　28 帧　·　取景 F9568</sub> |
| [<img src="frames/C58a.jpg" alt="C58a 退格 02 · sea" width="280">](frames/C58a.jpg) | **C58a**<br>`02:39:30`<br>`02:39:58`<br>[peak](../src/last/peak.mjs) | **退格 02 · sea**　[D07](#d07)<br>抽走 sea，水面缩到 whole 的末尾。<br><sub>程序　·　28 帧　·　取景 F9595</sub> |
| [<img src="frames/C59a.jpg" alt="C59a 退格 03 · whole" width="280">](frames/C59a.jpg) | **C59a**<br>`02:39:58`<br>`02:40:25`<br>[peak](../src/last/peak.mjs) | **退格 03 · whole**　[D07](#d07)<br>删掉 whole，光标追到 the 后面。<br><sub>程序　·　27 帧　·　取景 F9623</sub> |
| [<img src="frames/C60a.jpg" alt="C60a 退格 04 · the" width="280">](frames/C60a.jpg) | **C60a**<br>`02:40:25`<br>`02:40:53`<br>[peak](../src/last/peak.mjs) | **退格 04 · the**　[D07](#d07)<br>the 被抹去，只读得到 I remember。<br><sub>程序　·　28 帧　·　取景 F9651</sub> |
| [<img src="frames/C61a.jpg" alt="C61a 退格 05 · remember" width="280">](frames/C61a.jpg) | **C61a**<br>`02:40:53`<br>`02:41:21`<br>[peak](../src/last/peak.mjs) | **退格 05 · remember**　[D07](#d07)<br>拿走 remember。I 脚下只剩一小段水。<br><sub>程序　·　28 帧　·　取景 F9680</sub> |
| [<img src="frames/C62a.jpg" alt="C62a 退格 06 · I" width="280">](frames/C62a.jpg) | **C62a**<br>`02:41:21`<br>`02:41:48`<br>[peak](../src/last/peak.mjs) | **退格 06 · I**　[D07](#d07)<br>最后连 I 也被删去，光标才滑到正中。<br><sub>程序　·　27 帧　·　取景 F9706</sub> |
| [<img src="frames/C63a.jpg" alt="C63a 空一口气" width="280">](frames/C63a.jpg) | **C63a**<br>`02:41:48`<br>`02:42:44`<br>[peak](../src/last/peak.mjs) | **空一口气**　<br>前 45 帧停在空光标上。F9753 细红线冒头，下一镜才破开窗口。<br><sub>程序　·　56 帧　·　取景 F9740</sub> |

<a id="p10"></a>

## 10　两种声音

同一张脸，一边说完了，一边没能说完。

| 剧照 | 镜头与时码 | 动作和接点 |
|:---|:---|:---|
| [<img src="frames/C64a.jpg" alt="C64a 破窗" width="280">](frames/C64a.jpg) | **C64a**<br>`02:42:44`<br>`02:43:42`<br>[break](../src/last/break.mjs) · [rift](../src/last/rift.mjs) | **破窗**　<br>红光标从中间打开。她抬起下巴，头发和围巾随之扬起。第一声呼喊从深色切口里移向右边。<br><sub>K06　·　58 帧　·　取景 F9775</sub> |
| [<img src="frames/C64b.jpg" alt="C64b 仰角" width="280">](frames/C64b.jpg) | **C64b**<br>`02:43:42`<br>`02:44:34`<br>[break](../src/last/break.mjs) · [rift](../src/last/rift.mjs) | **仰角**　<br>围巾的暗面扫过眼睛，在视线遮住的瞬间换到侧脸。同一句歌声留在原处。<br><sub>K06　·　52 帧　·　取景 F9831</sub> |
| [<img src="frames/C65a.jpg" alt="C65a 侧脸" width="280">](frames/C65a.jpg) | **C65a**<br>`02:44:34`<br>`02:45:05`<br>[break](../src/last/break.mjs) · [rift](../src/last/rift.mjs) | **侧脸**　<br>侧脸接住上一镜还没唱完的那口气。薄荷色的水从围巾下沿升起来。<br><sub>A05　·　31 帧　·　取景 F9897</sub> |
| [<img src="frames/C65b.jpg" alt="C65b 沉入海面" width="280">](frames/C65b.jpg) | **C65b**<br>`02:45:05`<br>`02:46:25`<br>[break](../src/last/break.mjs) · [rift](../src/last/rift.mjs) | **沉入海面**　<br>歌声落在水线上，字的一半浸在海里。水面继续上升，成为下一扇窗的上沿。<br><sub>A05　·　80 帧　·　取景 F9919</sub> |
| [<img src="frames/C66a.jpg" alt="C66a 对视" width="280">](frames/C66a.jpg) | **C66a**<br>`02:46:25`<br>`02:48:50`<br>[break](../src/last/break.mjs) · [rift](../src/last/rift.mjs) | **对视**　<br>两张脸在同一扇窗里慢慢靠近。一边闭着眼，另一边看向中间那道红线。<br><sub>K04　·　145 帧　·　取景 F10066</sub> |
| [<img src="frames/C66b.jpg" alt="C66b 隔着一片海" width="280">](frames/C66b.jpg) | **C66b**<br>`02:48:50`<br>`02:50:07`<br>[break](../src/last/break.mjs) · [rift](../src/last/rift.mjs) | **隔着一片海**　<br>两人之间的缝隙慢慢打开。纸船在海面浮了一会儿，直到两岸再次合拢。<br><sub>K04　·　77 帧　·　取景 F10144</sub> |
| [<img src="frames/C67a.jpg" alt="C67a 说到一半" width="280">](frames/C67a.jpg) | **C67a**<br>`02:50:07`<br>`02:52:38`<br>[break](../src/last/break.mjs) · [rift](../src/last/rift.mjs) | **说到一半**　<br>一条纸船横跨两扇窗。左边的她说完“I’ll wait.”，右边的她只说到“I’ll…”。<br><sub>A01+A02　·　151 帧　·　取景 F10317</sub> |
| [<img src="frames/C67b.jpg" alt="C67b 断句" width="280">](frames/C67b.jpg) | **C67b**<br>`02:52:38`<br>`02:53:48`<br>[break](../src/last/break.mjs) · [rift](../src/last/rift.mjs) | **断句**　<br>船从中间的折痕裂开。两句没能对上的承诺各自沉入画面底端。<br><sub>A01+A02　·　70 帧　·　取景 F10379</sub> |
| [<img src="frames/C68a.jpg" alt="C68a 合窗" width="280">](frames/C68a.jpg) | **C68a**<br>`02:53:48`<br>`02:56:02`<br>[break](../src/last/break.mjs) · [tidepool](../src/last/tidepool.mjs) | **合窗**　<br>两张脸一起退进小窗。围巾的一角先垂下，右下角翻开，下一页已经有人坐在那里。<br><sub>A01+A02　·　134 帧　·　取景 F10494</sub> |
| [<img src="frames/C69a.jpg" alt="C69a 影子涨潮" width="280">](frames/C69a.jpg) | **C69a**<br>`02:56:02`<br>`02:59:51`<br>[break](../src/last/break.mjs) · [tidepool](../src/last/tidepool.mjs) | **影子涨潮**　<br>她抱紧膝盖。地上的影子涨成一片潮水，逆着围巾的方向一直追到纸船跟前。<br><sub>K08　·　229 帧　·　取景 F10731</sub> |
| [<img src="frames/C69b.jpg" alt="C69b 围巾的末端" width="280">](frames/C69b.jpg) | **C69b**<br>`02:59:51`<br>`03:00:44`<br>[break](../src/last/break.mjs) · [tidepool](../src/last/tidepool.mjs) · [shore](../src/last/shore.mjs) | **围巾的末端**　<br>薄荷色的布边拂过斜体字，两道短横接住围巾。两只手从画面两侧开始靠近。<br><sub>K08　·　53 帧　·　取景 F10815</sub> |

<a id="p11"></a>

## 11　墨还没干

白箭头撤回一笔。这一次，轮到她数“一”。

| 剧照 | 镜头与时码 | 动作和接点 |
|:---|:---|:---|
| [<img src="frames/C70a.jpg" alt="C70a 发出" width="280">](frames/C70a.jpg) | **C70a**<br>`03:00:44`<br>`03:04:25`<br>[break](../src/last/break.mjs) · [end](../src/last/end.mjs) · [shore](../src/last/shore.mjs) · [poem-geometry](../src/integration/poem-geometry.mjs) | **发出**　[D08](#d08) [D09](#d09) [D10](#d10)<br>两个指尖先让出整句的宽度。写完“Did I keep you waiting?”，问号上的点飞到两人之间。<br><sub>P02　·　221 帧　·　取景 F10997</sub> |
| [<img src="frames/C71a.jpg" alt="C71a 等消息" width="280">](frames/C71a.jpg) | **C71a**<br>`03:04:25`<br>`03:07:35`<br>[end](../src/last/end.mjs) · [poem-geometry](../src/integration/poem-geometry.mjs) | **等消息**　[D10](#d10)<br>中间的圆孔接住问号的点。三颗输入点依次弹起，窗前留下很轻的水纹。<br><sub>K02　·　190 帧　·　取景 F11145</sub> |
| [<img src="frames/C71b.jpg" alt="C71b 回答之前" width="280">](frames/C71b.jpg) | **C71b**<br>`03:07:35`<br>`03:08:21`<br>[end](../src/last/end.mjs) | **回答之前**　<br>她的背影缓缓退到纸页下方。歌声还在，上面已经空出一整块可以写下回答的地方。<br><sub>K02　·　46 帧　·　取景 F11272</sub> |
| [<img src="frames/C72a.jpg" alt="C72a 简短的答复" width="280">](frames/C72a.jpg) | **C72a**<br>`03:08:21`<br>`03:12:16`<br>[end](../src/last/end.mjs) | **简短的答复**　<br>No 和句点分两次出现。白箭头沿短横离开，朝船头走去。<br><sub>程序　·　235 帧　·　取景 F11414</sub> |
| [<img src="frames/C73a.jpg" alt="C73a 抽回一笔" width="280">](frames/C73a.jpg) | **C73a**<br>`03:12:16`<br>`03:14:45`<br>[end](../src/last/end.mjs) · [press](../src/last/press.mjs) · [poem-geometry](../src/integration/poem-geometry.mjs) | **抽回一笔**　[D11](#d11)<br>白箭头碰到右端，补好的薄荷线被逐段抽回。另一页从左上角翻入，墨珠离开缺口。<br><sub>P03　·　149 帧　·　取景 F11659</sub> |
| [<img src="frames/C73b.jpg" alt="C73b 笔尖的墨" width="280">](frames/C73b.jpg) | **C73b**<br>`03:14:45`<br>`03:15:58`<br>[end](../src/last/end.mjs) · [poem-geometry](../src/integration/poem-geometry.mjs) | **笔尖的墨**　[D11](#d11)<br>缺口重新出现。纸沿斜边翻开，一颗墨珠停在白笔尖上。<br><sub>P03　·　73 帧　·　取景 F11734</sub> |
| [<img src="frames/C74a.jpg" alt="C74a 还没干" width="280">](frames/C74a.jpg) | **C74a**<br>`03:15:58`<br>`03:20:16`<br>[end](../src/last/end.mjs) · [poem-geometry](../src/integration/poem-geometry.mjs) | **还没干**　[D11](#d11) [D12](#d12)<br>“My first line is still wet.”在纸上展开。一滴墨水滚成 wet 的句点，透出她的眼睛。<br><sub>P03　·　258 帧　·　取景 F11869</sub> |
| [<img src="frames/C75a.jpg" alt="C75a 听懂了" width="280">](frames/C75a.jpg) | **C75a**<br>`03:20:16`<br>`03:22:20`<br>[end](../src/last/end.mjs) · [poem-geometry](../src/integration/poem-geometry.mjs) | **听懂了**　[D12](#d12)<br>眼睛从句点里浮现。她眨了眨眼，嘴角刚动，两支笔从画面两侧回到纸面。<br><sub>A06　·　124 帧　·　取景 F12092</sub> |
| [<img src="frames/C76a.jpg" alt="C76a 等她" width="280">](frames/C76a.jpg) | **C76a**<br>`03:22:20`<br>`03:25:39`<br>[end](../src/last/end.mjs) | **等她**　<br>白笔先试探，薄荷笔随后靠近。两支笔都停在轮廓之外，缺口留给下一次动笔。<br><sub>K05　·　199 帧　·　取景 F12199</sub> |
| [<img src="frames/C77a.jpg" alt="C77a 她先开口" width="280">](frames/C77a.jpg) | **C77a**<br>`03:25:39`<br>`03:28:06`<br>[end](../src/last/end.mjs) | **她先开口**　<br>她写下“One.”光标迟一点跟上，这一次由她开始数。<br><sub>程序　·　147 帧　·　取景 F12432</sub> |
| [<img src="frames/C78a.jpg" alt="C78a 一横成海" width="280">](frames/C78a.jpg) | **C78a**<br>`03:28:06`<br>`03:31:40`<br>[end](../src/last/end.mjs) | **一横成海**　<br>刚才那一横长成海平面。水线穿过船身，倒影随波晃动。船头还缺一笔。<br><sub>程序　·　214 帧　·　取景 F12628</sub> |
| [<img src="frames/C79a.jpg" alt="C79a 入黑" width="280">](frames/C79a.jpg) | **C79a**<br>`03:31:40`<br>`03:32:20`<br>[end](../src/last/end.mjs) | **入黑**　<br>画面沿着尾音入黑，留出最后 40 帧的停顿，再接片尾署名。<br><sub>程序　·　40 帧　·　取景 F12702</sub> |

<a id="end"></a>

## 片尾

月亮从瞳孔的圆里升起。海上还有那艘缺一笔的船。

| 剧照 | 镜头与时码 | 动作和接点 |
|:---|:---|:---|
| [<img src="frames/END.jpg" alt="END 原曲与制作署名" width="280">](frames/END.jpg) | **END**<br>`03:32:20`<br>`03:39:08`<br>[credits](../src/core/credits.mjs) | **原曲与制作署名**　<br>海面起伏，依次排出原曲、演唱者、版权与制作署名，随浪入黑。<br><sub>程序　·　408 帧　·　取景 F12915</sub> |

<a id="details"></a>

## 十二个镜内动作

这些动作可以跨越镜号，共用整片的时间轴。播放器的「范围」菜单可单独播放。

<a id="d01"></a>

### D01　船舷上见

`01:30:16 – 01:32:35`　C26a · C26b　/　`?detail=D01`

两支笔拉开纸船，一句问话分写在两边。 左面留“Shall we draw”，右面接“the sea on three?”两面交界不吞空格。问号的点向下探，右笔比白笔晚一点跟上。

> 两个半句按阅读顺序相接，船随问句一起张开。

<a id="d02"></a>

### D02　等在句点上

`01:36:40 – 01:39:58`　C28a · C28b　/　`?detail=D02`

她答完那一刻，句点开始往右下方走。 F5828 的句点脱离 wait，沿弧落到底线。F5964 撤字，F5998 同一根线接到 ONE 右边。

> 从答复的最后一点能追到第一横，始终只有一个句点。

<a id="d03"></a>

### D03　纸后的眼睛

`01:43:46 – 01:45:01`　C31a　/　`?detail=D03`

她还看得见刚写的字。纸从下方抬起。 F6226 从横线之间见眼睛，F6247 纸面挡住嘴。不要给嘴形。反面的十个字先透印，再正过来。

> 瞳孔始终在纸后。F6251 起底下那行沿浪走，读得到 line。

<a id="d04"></a>

### D04　同一张纸

`01:45:01 – 01:47:09`　C31b · C32a · C32b　/　`?detail=D04`

纸挡住眼睛。正面的十个字符换成唱词。 F6330 前眼睛已经消失。F6372 和 F6373 十一条边原地不动，只有印字换面。F6400 才收，F6428 成为光标。

> 第五格的空白准确换到 A，最后的句点换到 S。

<a id="d05"></a>

### D05　把回声拉回去

`02:06:19 – 02:08:35`　C38a　/　`?detail=D05`

问号的点贴着回声退到输入框左边。 沿字面把一根线送回左缘。F7692 原句走，点和线留。F7715 点拉下来的竖线接住 UNSENT。

> 在问题消失后，点的来路仍清楚。

<a id="d06"></a>

### D06　她写出了一片海

`02:08:48 – 02:11:09`　C39a · C39b　/　`?detail=D06`

六段词写进同一行，词下的水面也一起长。 每个字按同一条曲线的切线放。F7773 句点落下，浪的两端固定。光标在末尾。草稿框的下沿折出一枚回车键。

> 保留几乎水平的一段让人读完全文。草稿没有回执。

<a id="d07"></a>

### D07　剩下的海

`02:39:02 – 02:41:48`　C57a · C58a · C59a · C60a · C61a · C62a　/　`?detail=D07`

删到只剩 I 时，海也只剩它脚下的一小截。 六次数音各删一个片段。用保留前缀的实测宽度算海面长度。F9653 抽走 remember，F9680 独留 I，下一拍删它。

> 左端不漂。F9708 开始空 45 帧，不补解释。

<a id="d08"></a>

### D08　一句话的距离

`03:00:47 – 03:02:48`　C70a　/　`?detail=D08`

先按完整问句的字宽把两只手分开。 左袖深色、右袖薄荷。不画气泡。F10912 读完问句。线的两端跟食指走，先让字微微上提，再收指尖。

> 字慢慢出现，不因实测前缀变长而左右抖动。

<a id="d09"></a>

### D09　差一个点

`03:02:48 – 03:03:34`　C70a　/　`?detail=D09`

指尖没有碰到。两只手之间只差问号的点。 整句拱起。问号下方只画一颗实点，顺线向两指间移动。深袖左手的下缘和歌词之间保留空白。

> F10999 到 F11009，指尖隔着点停一下。

<a id="d10"></a>

### D10　问号落进歌里

`03:03:34 – 03:04:28`　C70a · C71a　/　`?detail=D10`

那颗点掉进第二个 O，余下两孔再亮。 F11014 起唱。F11030 中间的点贴住 O 的内孔，另外两点后到。F11067 保留完整词形。F11068 抽去外轮廓。

> 手退出时不撞 L，三点位置接住下一个机位。

<a id="d11"></a>

### D11　把一笔还给笔尖

`03:13:33 – 03:16:16`　C73a · C73b · C74a　/　`?detail=D11`

船头留白，抽回的墨在白笔尖上等。 F11608 起抽走那一笔，F11645 墨点离船，纸从斜边翻进来。F11685 起让墨珠停在笔尖，F11758 过镜号不换景。

> 先看清船还缺一笔。谈到湿墨之前，已经看见它。

<a id="d12"></a>

### D12　墨还没干

`03:16:16 – 03:20:28`　C74a · C75a　/　`?detail=D12`

墨从 line 下方滚过去，掉下来替 wet 收句。 F11776 先给 My first，F11790 给 line，F11805 和 F11825 写第二行。F11838 墨珠就是句点。F11988 起圆孔带出她的眼睛。

> wet 后面只见一颗墨珠。她抬眼之前，句子有完整阅读时间。

[回到首页](../README.md) · [查看分镜数据](../src/core/data/panels.json)
