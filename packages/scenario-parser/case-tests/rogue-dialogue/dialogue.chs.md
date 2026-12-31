# 模拟宇宙 / 差分宇宙案例对白

数据快照：`upstream=dde48a7383175f4f12782d145f57c3054d3a5c93, supplement=729de5fab79fecf1c99fbc4c075012d57e5d3d1e, rules=f3d483590482295d81394c457c7426eb7cd0da275b0cb28ee655ffaeba5b7e45`。

按原图 sequence 分节；选项指向目标节，入口/监听序列不代表连续播放。正文保留原始富文本标记，效果模板中的 #n 不做未经验证的替换。

## 1. 未来学大会•其三

入口：`RogueMagicStory.StoryID=53023`。

演出：`Config/Level/RogueDialogue/RogueNpcDialogEvent/Act/Act403058520.json`。

<a id="case-1---OnStartSequece-0"></a>

### $.OnStartSequece.0

**模拟宇宙**（403058521）：百分之一台「权杖」将媲美舰队，十分之一台「权杖」将湮灭星辰，一台「权杖」将超越认知，一千台「权杖」将统括寰宇。

**模拟宇宙**（403058522）：分解认知，逆转衰变，拉伸空间，创造行星，有关「权杖」的故事里混杂了太多戏说和妄想，但事实证明，绝大多数的看客的杜撰，甚至无法企及天才造物的皮毛。如此的技术，此前却一直被用于单纯的屠戮。

**模拟宇宙**（403058523）：帕提维娅成功通过了课题审核。申请「权杖」配额前，你希望从这位老同学身上得到些许参考。不过，她本人对学会的评价标准也毫无头绪。

**模拟宇宙**（403058524）：「如果能拿到所有的帝皇遗产，你会做什么？」

- **选项** 成为宇宙之王。（403058525） → [$.OnStartSequece.1](#case-1---OnStartSequece-1)

- **选项** 成为超级富豪。（403058526） → [$.OnStartSequece.1](#case-1---OnStartSequece-1)

- **选项** 成为首席学士。（403058527） → [$.OnStartSequece.1](#case-1---OnStartSequece-1)

<a id="case-1---OnStartSequece-1"></a>

### $.OnStartSequece.1

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403058528"}}</code>

**模拟宇宙**（403058528）：那你呢？你如是反问眼前的学者。

**模拟宇宙**（403058529）：「先把那奇怪的信号给弄清楚再说吧。」帕提维娅的回答中未掺杂犹豫。

**模拟宇宙**（403058530）：你登录进申请界面，课题与项目被衡量以价值。以它为基准，你将获得瓜分「权杖」算力残渣的资格。「请输入可查询的课题编号，根据权杖管理委员会第&lt;unbreak&gt;21&lt;/unbreak&gt;条规定，将给定您所能支配的算力。」

- **选项** &lt;unbreak&gt;0120&lt;/unbreak&gt;-空间的置换机制。（403058531） → [$.OnStartSequece.2](#case-1---OnStartSequece-2)

- **选项** &lt;unbreak&gt;3941&lt;/unbreak&gt;-天体的功能改造。（403058532） → [$.OnStartSequece.2](#case-1---OnStartSequece-2)

- **选项** &lt;unbreak&gt;8674&lt;/unbreak&gt;-边星的作物种植。（403058533） → [$.OnStartSequece.2](#case-1---OnStartSequece-2)

<a id="case-1---OnStartSequece-2"></a>

### $.OnStartSequece.2

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403058534"}}</code>

**模拟宇宙**（403058534）：「查询已完成，课题价值核准中。」系统提示音的语调和缓，基于完美进化学派的理论，给予听者好感的最佳振幅，「核准已完成，您的配额为，万分之一的算力使用权，愿您在『智识』之路上寻得真理。」

**模拟宇宙**（403058535）：一台「权杖」万分之一的算力使用权，和她那神秘信号相同的价值。可行性，应用性，经济前景，以及黑箱拼凑的标准答案。

> FinishLevelGraph：<code>{"$type":"RPG.GameCore.FinishLevelGraph"}</code>

## 2. 约束人德之法

入口：`RogueTournTitanTalent.ID=13002`。

演出：`Config/Level/RogueDialogue/RogueNpcDialogEvent/Act/Act403818310.json`。

<a id="case-2---OnStartSequece-0"></a>

### $.OnStartSequece.0

**差分宇宙**（403818311）：是谁于智慧觉醒之时，制定约束行为的道德，令伦理照耀人心。

**差分宇宙**（403818312）：人子对塔兰顿的感情十分复杂，它既不像美丽的墨涅塔和智慧的瑟希斯那样人人欢喜，也不像狡诈的扎格列斯那样人人唾弃。

**差分宇宙**（403818313）：因为公平只是一个中性词，它在大多数时候违背人的本能。

**差分宇宙**（403818314）：在人类狭隘的道德观念中，公平意味着付出有所得，行善有所赏，施恶有所惩。

**差分宇宙**（403818315）：但在塔兰顿来说，衡量公平的唯一准则，只是将比较的两者放于托盘两侧，看看孰重孰轻而已。

- **选项** 泰坦的思维非人能理解。（403818316） → [$.OnStartSequece.1](#case-2---OnStartSequece-1)

- **选项** 这有点草率吧。（403818317） → [$.OnStartSequece.1](#case-2---OnStartSequece-1)

- **选项** 这工作我也能干。（403818318） → [$.OnStartSequece.1](#case-2---OnStartSequece-1)

<a id="case-2---OnStartSequece-1"></a>

### $.OnStartSequece.1

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403818319"}}</code>

**差分宇宙**（403818319）：自人子间的第一起冲突开始，无数年来不乏文明的城邦被蛮军摧毁，也有正直勇敢的英雄惨遭小人谋害，但这些都不足以成为撼动天平的砝码。

**差分宇宙**（403818320）：因为在塔兰顿看来，这只是人间的游戏。可一旦人子的行为跨越界线，它的审判便如雷霆般降临。

**差分宇宙**（403818321）：例如那弑君者的故事，近卫将军于无月之夜刺杀残暴的君王，却也在事成之后突发暴毙身亡。

**差分宇宙**（403818322）：因为他违背了殿前忠心护主的誓言，即便结出大义的花，也要尝下赎罪的果。

- **选项** 我不理解这种公平。（403818323） → [$.OnStartSequece.2](#case-2---OnStartSequece-2)

- **选项** 我能理解这种公平。（403818324） → [$.OnStartSequece.2](#case-2---OnStartSequece-2)

<a id="case-2---OnStartSequece-2"></a>

### $.OnStartSequece.2

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403818325"}}</code>

**差分宇宙**（403818325）：如此不通人情的裁决，招来了反对的声浪。民众涌进塔兰顿的神殿，为弑君者奔走呐喊。

**差分宇宙**（403818326）：塔兰顿会理会他们么？在这位铁面无私的泰坦看来，弑君者只是一颗扰动了天平的砝码，而反对者的声音，也不会对平衡造成丝毫波澜。

**差分宇宙**（403818327）：或许这些抗议声，本身也是维持天平配重的一枚砝码呢？

- **选项** 一切都在塔兰顿的计算中。（403818328） → [$.OnStartSequece.3](#case-2---OnStartSequece-3)

- **选项** 它就像一台精密的机器。（403818329） → [$.OnStartSequece.3](#case-2---OnStartSequece-3)

<a id="case-2---OnStartSequece-3"></a>

### $.OnStartSequece.3

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403818330"}}</code>

**差分宇宙**（403818330）：人子们卑微的智慧，岂能理解塔兰顿的所思所想，要相信公正之秤的判断，绝不会向任何一方偏袒。

**差分宇宙**（403818331）：愿人子铭记神罚，克制内心的欲望和反叛，自觉行于道德和律法的坦途上。

> FinishLevelGraph：<code>{"$type":"RPG.GameCore.FinishLevelGraph"}</code>

## 3. 游牧矿工

入口：`RogueNPC.RogueNPCID=10101`。

演出：`Config/Level/Rogue/RogueDialogue/Event0010101/Act0010101.json`。

图鉴：RogueHandBookEvent / 2「游牧矿工」。

选项配置：`Config/Level/Rogue/RogueDialogue/Event0010101/Opt0010101.json`。

<a id="case-3---OnStartSequece-0"></a>

### $.OnStartSequece.0

**模拟宇宙**（403810101）：现在是黄昏时分，你站在热浪里。矿地令你一阵晕眩，矿脉烧得像融化的黄油。

**模拟宇宙**（403810102）：「伟大的存护星神克里珀…祂能听到我们的声音。」矿工们举起铁锹又落下，他们像狂热动物，又像信徒。

**模拟宇宙**（403810103）：有人看到了你——戴着探测灯的*头号矿工*。他的臂膀黝黑健壮，嘴唇同样乌黑。他豪迈的笑容令人难忘。他镶了一颗金牙，在你脑海中不停放大、扭曲，最后你只看得到他的*笑容*——嘴唇和眼睛搅在一起，像调色盘里颜料融化。

**模拟宇宙**（403810104）：「琥珀王的恩赐，『克里珀』存护这片地脉。你可以挑一个带走。」

> WaitRogueSimpleTalkFinish：<code>{"$type":"RPG.GameCore.WaitRogueSimpleTalkFinish"}</code>

- **选项** 克里珀的恩赐。（RogueOptionID=10101） → [$.OnStartSequece.1](#case-3---OnStartSequece-1)
  <br>效果模板：强化2个随机祝福。
  <br>配置：<code>{"OptionID":10101,"DisplayID":10101}</code>

- **选项** 克里珀的祝福。（RogueOptionID=10102） → [$.OnStartSequece.1](#case-3---OnStartSequece-1)
  <br>效果模板：获得1个2星「存护」的祝福。
  <br>配置：<code>{"OptionID":10102,"DisplayID":10102}</code>

<a id="case-3---OnStartSequece-1"></a>

### $.OnStartSequece.1

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"ALL_TALK_END"}}</code>

> FinishLevelGraph：<code>{"$type":"RPG.GameCore.FinishLevelGraph"}</code>

<a id="case-3---OnStartSequece-2"></a>

### $.OnStartSequece.2

> WaitPerformanceEnd：<code>{"$type":"RPG.GameCore.WaitPerformanceEnd"}</code>

> FinishLevelGraph：<code>{"$type":"RPG.GameCore.FinishLevelGraph"}</code>

## 4. 杰姆·哈克与杰姆·哈尔

入口：`RogueTournNPC.RogueNPCID=410301`。

演出：`Config/Level/Rogue/RogueDialogue/RogueEventTourn1/Event0410301/Act0410301.json`。

图鉴：RogueTournHandBookEvent / 5「杰姆·哈克与杰姆·哈尔」。

选项配置：`Config/Level/Rogue/RogueDialogue/RogueEventTourn1/Event0410301/Opt0410301.json`。

<a id="case-4---OnStartSequece-0"></a>

### $.OnStartSequece.0

**模拟宇宙**（403810301）：你身处一片无垠的废墟，视野被废弃集装箱遮蔽。这里弥漫着浓烟，报废的机器人被拆成零碎的部件。它们的躯干上印着「星际和平公司」字样，脑袋挨着脚底，不再拥有智能。

**模拟宇宙**（403810302）：此时，你身后的垃圾堆传来窸窣的声音。你察觉有东西正盯着你——你回头，发现一个机器人躲在箱子后面。

**模拟宇宙**（403810303）：你走近它身旁——你发现机器人的线缆已经断裂，失去了行动能力。

**模拟宇宙**（403810304）：「我们被誉为『琥珀王后援队』，*塔拉梵•基恩*制造我们、使用我们，并最终放弃了我们。」机器人向你展示它用尽力气保存的物品。

**模拟宇宙**（403810305）：「杰姆·哈克在&lt;unbreak&gt;371029&lt;/unbreak&gt;秒前已经停止运转，杰姆·哈尔即将在&lt;unbreak&gt;74158&lt;/unbreak&gt;秒后停止运转，无法再保存哥哥的物品。不情之请，请您带一个离开这里。」

> WaitRogueSimpleTalkFinish：<code>{"$type":"RPG.GameCore.WaitRogueSimpleTalkFinish"}</code>

- **选项** 杰姆·哈克的藏品。（RogueOptionID=410301） → [$.OnStartSequece.1](#case-4---OnStartSequece-1)
  <br>效果模板：获得#2-#5个随机2星祝福。
  <br>配置：<code>{"OptionID":410301,"DisplayID":10305,"DynamicMap":{},"DescValue":1,"DescValue2":3}</code>

- **选项** 转身走开。（RogueOptionID=410302） → [$.OnStartSequece.1](#case-4---OnStartSequece-1)
  <br>效果模板：获得#2宇宙碎片。
  <br>配置：<code>{"OptionID":410302,"DisplayID":10302,"DynamicMap":{},"DescValue":150}</code>

<a id="case-4---OnStartSequece-1"></a>

### $.OnStartSequece.1

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"ALL_TALK_END"}}</code>

> FinishLevelGraph：<code>{"$type":"RPG.GameCore.FinishLevelGraph"}</code>

<a id="case-4---OnStartSequece-2"></a>

### $.OnStartSequece.2

> WaitPerformanceEnd：<code>{"$type":"RPG.GameCore.WaitPerformanceEnd"}</code>

> FinishLevelGraph：<code>{"$type":"RPG.GameCore.FinishLevelGraph"}</code>

## 5. 杰姆·哈克与杰姆·哈尔

入口：`RogueTournNPC.RogueNPCID=710301`。

演出：`Config/Level/Rogue/RogueDialogue/RogueEventTourn3/Event0710301/Act0710301.json`。

图鉴：RogueTournHandBookEvent / 5「杰姆·哈克与杰姆·哈尔」。

选项配置：`Config/Level/Rogue/RogueDialogue/RogueEventTourn3/Event0710301/Opt0710301.json`。

<a id="case-5---OnStartSequece-0"></a>

### $.OnStartSequece.0

**模拟宇宙**（403810301）：你身处一片无垠的废墟，视野被废弃集装箱遮蔽。这里弥漫着浓烟，报废的机器人被拆成零碎的部件。它们的躯干上印着「星际和平公司」字样，脑袋挨着脚底，不再拥有智能。

**模拟宇宙**（403810302）：此时，你身后的垃圾堆传来窸窣的声音。你察觉有东西正盯着你——你回头，发现一个机器人躲在箱子后面。

**模拟宇宙**（403810303）：你走近它身旁——你发现机器人的线缆已经断裂，失去了行动能力。

**模拟宇宙**（403810304）：「我们被誉为『琥珀王后援队』，*塔拉梵•基恩*制造我们、使用我们，并最终放弃了我们。」机器人向你展示它用尽力气保存的物品。

**模拟宇宙**（403810305）：「杰姆·哈克在&lt;unbreak&gt;371029&lt;/unbreak&gt;秒前已经停止运转，杰姆·哈尔即将在&lt;unbreak&gt;74158&lt;/unbreak&gt;秒后停止运转，无法再保存哥哥的物品。不情之请，请您带一个离开这里。」

> WaitRogueSimpleTalkFinish：<code>{"$type":"RPG.GameCore.WaitRogueSimpleTalkFinish"}</code>

- **选项** 杰姆·哈克的藏品。（RogueOptionID=1030501） → [$.OnStartSequece.1](#case-5---OnStartSequece-1)
  <br>效果模板：获得#1-#2个随机2星祝福。
  <br>Excel 配置：<code>{"OptionID":1030501,"OptionDisplayID":210305,"ParamList":[{"Value":1},{"Value":2}]}</code>
  <br>配置：<code>{"OptionID":1030501,"DisplayID":210305,"DynamicMap":{}}</code>

- **选项** 转身走开。（RogueOptionID=1030201） → [$.OnStartSequece.1](#case-5---OnStartSequece-1)
  <br>效果模板：获得#1宇宙碎片。
  <br>Excel 配置：<code>{"OptionID":1030201,"OptionDisplayID":210302,"ParamList":[{"Value":150}]}</code>
  <br>配置：<code>{"OptionID":1030201,"DisplayID":210302,"DynamicMap":{}}</code>

- **选项** 付出代价…延续它的运转。（RogueOptionID=1030701） → [$.OnStartSequece.1](#case-5---OnStartSequece-1)
  <br>效果模板：全部角色各自损失&lt;unbreak&gt;#1[i]%&lt;/unbreak&gt;当前生命值，并获得#2个随机1-3星祝福。
  <br>Excel 配置：<code>{"OptionID":1030701,"OptionDisplayID":210307,"ParamList":[{"Value":0.5},{"Value":3}]}</code>
  <br>配置：<code>{"OptionID":1030701,"DisplayID":210307,"DynamicMap":{}}</code>

<a id="case-5---OnStartSequece-1"></a>

### $.OnStartSequece.1

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"ALL_TALK_END"}}</code>

> FinishLevelGraph：<code>{"$type":"RPG.GameCore.FinishLevelGraph"}</code>

<a id="case-5---OnStartSequece-2"></a>

### $.OnStartSequece.2

> WaitPerformanceEnd：<code>{"$type":"RPG.GameCore.WaitPerformanceEnd"}</code>

> FinishLevelGraph：<code>{"$type":"RPG.GameCore.FinishLevelGraph"}</code>

## 6. 其一

入口：`RogueDLCSubStory.RogueDLCSubStoryID=101`。

演出：`Config/Level/RogueDialogue/RogueDialogueEvent/Act/Act0114601.json`。

选项配置：`Config/Level/RogueDialogue/RogueDialogueEvent/Opt/Opt0114601.json`。

<a id="case-6---OnStartSequece-0"></a>

### $.OnStartSequece.0

**起源宇宙**（403050301）：别忘了你正扮演阿基维利，化作凡人藏在人群里是你最擅长的事情；不用担心，只需闭上眼睛——将四肢变得柔软、放松，你会惊觉自己的感官身处一片无限绚丽的画廊中央…接着，你迅速翻阅着变幻的画面……

**起源宇宙**（403050302）：你睁开眼睛：你身处蠹星，这里没有人，只有虫群在你脚下匍匐爬行——你的直觉尖叫着，这必然是一切的开端！但你发现，古怪的、不合时宜的东西总是在模拟宇宙的漏洞里被推演出来——比如一份天才俱乐部#？会员关于&lt;color=#dbc291ff&gt;「终末」&lt;/color&gt;的手稿研究，它自动在你面前展开。

**起源宇宙**（403050303）：你平心静气地观摩，知道其上有万物的结局。潦草痕迹记载：「…塔伊兹育罗斯，于仇恨与孤独中飞升的星神；自&lt;color=#dbc291ff&gt;『终末』&lt;/color&gt;的呓语中得知，祂的死亡将注定祂的诞生。其一生都被囚禁于「繁育」的命途。如有兴趣，可在接下来的故事中观察其怪异、断带、被命运操弄之处…」

**起源宇宙**（403050304）：这一页手稿在你看完后自动燃烬，它进行了严格的自我销毁——下面还有一页更为潦草的手稿；你相信看完后它也会阅后即焚……

- **选项** 翻阅那些天才手稿。（RogueOptionID=114601） → [$.OnStartSequece.1](#case-6---OnStartSequece-1)
  <br>效果模板：研究报告又不会跳起来揍你；除非你对此期待不已？
  <br>配置：<code>{"OptionID":114601,"DisplayID":14601,"SpecialOptionID":2}</code>

- **选项** 干脆抢先烧了它！（RogueOptionID=114602） → [$.OnStartSequece.2](#case-6---OnStartSequece-2)
  <br>效果模板：阅前即焚！
  <br>配置：<code>{"OptionID":114602,"DisplayID":14602,"SpecialOptionID":6}</code>

<a id="case-6---OnStartSequece-1"></a>

### $.OnStartSequece.1

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403050306"}}</code>

**起源宇宙**（403050306）：某位天才，他在被波尔卡·卡卡目杀死前曾留下个人手稿，他的文风正如其谈吐般含糊：「一、一位厄兆先锋、听懂『终末』如倒放谜团般的呓语？…尔后他游走四方、只为四处告知…厄兆先锋的举动是否产生效果、无从知晓…」

**起源宇宙**（403050307）：「该…该死的虚构口服药…说能治疗…因缺乏自信而引起的…口吃症…结果…连写作也…变成了…这样…」

> TriggerCustomString：<code>{"$type":"RPG.GameCore.TriggerCustomString","CustomString":{"Value":"ALL_TALK_END"}}</code>

<a id="case-6---OnStartSequece-2"></a>

### $.OnStartSequece.2

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403050309"}}</code>

> TriggerCustomString：<code>{"$type":"RPG.GameCore.TriggerCustomString","CustomString":{"Value":"ALL_TALK_END"}}</code>

<a id="case-6---OnStartSequece-3"></a>

### $.OnStartSequece.3

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"ALL_TALK_END"}}</code>

**起源宇宙**（403050309）：你转着眼珠；突然间这份报告跳起来，对着你的脑袋来了一「拳」！你被打懵了！你还没反应过来时——它又躺在那里了。

**起源宇宙**（403050310）：你怀疑刚刚是不是自己产生了幻觉。

> FinishLevelGraph：<code>{"$type":"RPG.GameCore.FinishLevelGraph"}</code>

<a id="case-6---OnStartSequece-4"></a>

### $.OnStartSequece.4

> WaitPerformanceEnd：<code>{"$type":"RPG.GameCore.WaitPerformanceEnd"}</code>

> FinishLevelGraph：<code>{"$type":"RPG.GameCore.FinishLevelGraph"}</code>

## 7. 星神对白（RogueNPC 103）

入口：`RogueNPC.RogueNPCID=103`。

演出：`Config/Level/RogueDialogue/RogueNpcDialogEvent/Act/Act403050060.json`。

<a id="case-7---OnStartSequece-0"></a>

### $.OnStartSequece.0

**模拟宇宙**（403050061）：████你在原地等待着██ █████不仅很困████████████████并且什么也没有发生████████████████。

**阮•梅**（403050062）：「起床。」阮•梅言简意赅，她示意黑塔该让你起床。

**黑塔**（403050063）：「我就一会儿没看着…你的脑电波已经画成zzZ的形状了。」黑塔不耐烦地把自己接入进来，「模拟宇宙有这么无聊？确实有点。不过恭喜你，由于你太懒，反而在虚无命途上突飞猛进。就在这儿等祂，不过你得小心，万一祂把系统某个按键吞没，你就没法玩了。」

- **选项** 模拟宇宙确实很无聊！（403050064） → [$.OnStartSequece.1](#case-7---OnStartSequece-1)

- **选项** 我还想再睡一会。（403050066） → [$.OnStartSequece.2](#case-7---OnStartSequece-2)

<a id="case-7---OnStartSequece-1"></a>

### $.OnStartSequece.1

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403050065"}}</code>

**黑塔**（403050065）：「你可以自己上。等你加入天才俱乐部，我就把斯蒂芬踢了。」黑塔摊手。

> TriggerCustomString：<code>{"$type":"RPG.GameCore.TriggerCustomString","CustomString":{"Value":"TalkSentence_403050068"}}</code>

<a id="case-7---OnStartSequece-2"></a>

### $.OnStartSequece.2

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403050067"}}</code>

**阮•梅**（403050067）：你感受到阮•梅的目光落在你身上；但她一言不发。

> TriggerCustomString：<code>{"$type":"RPG.GameCore.TriggerCustomString","CustomString":{"Value":"TalkSentence_403050068"}}</code>

<a id="case-7---OnStartSequece-3"></a>

### $.OnStartSequece.3

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403050068"}}</code>

**模拟宇宙**（403050068）：一种强烈的困意席卷了你…这种空虚像失恋后的第一个清晨。

**【欢愉•严谨的讽刺艺术】**（403050069）：应当是第一个清晨？还是第二个？你的脑海有些混沌不清。你已经分不清过往的一切是想象，还是切实发生过的——那些杏仁香的苦涩味道无处不在，游戏的快乐也无法盖过它。接着，████████……连你的手指也█████……███渐渐变得沉重……

**【欢愉•奸笑专家】**（403051200）：应当是第一个清晨？还是第二个？你的脑海有些混沌不清。你已经分不清过往的一切是想象，还是切实发生过的——那些杏仁香的苦涩味道无处不在，游戏的快乐也无法盖过它。接着，████████……连你的手指也█████……███渐渐变得沉重……

**【欢愉•惊奇永不失望】**（403051201）：应当是第一个清晨？还是第二个？你的脑海有些混沌不清。你已经分不清过往的一切是想象，还是切实发生过的——那些杏仁香的苦涩味道无处不在，游戏的快乐也无法盖过它。接着，████████……连你的手指也█████……███渐渐变得沉重……

**【欢愉•首席猖獗分子】**（403051202）：应当是第一个清晨？还是第二个？你的脑海有些混沌不清。你已经分不清过往的一切是想象，还是切实发生过的——那些杏仁香的苦涩味道无处不在，游戏的快乐也无法盖过它。接着，████████……连你的手指也█████……███渐渐变得沉重……

**【欢愉•胡作非为】**（403051203）：应当是第一个清晨？还是第二个？你的脑海有些混沌不清。你已经分不清过往的一切是想象，还是切实发生过的——那些杏仁香的苦涩味道无处不在，游戏的快乐也无法盖过它。接着，████████……连你的手指也█████……███渐渐变得沉重……

> WaitRogueSimpleTalkFinish：<code>{"$type":"RPG.GameCore.WaitRogueSimpleTalkFinish"}</code>

**Ⅸ**（403050070）：……████████……███████████……

**Ⅸ**（403050071）：█████████哪怕感受到███、祂████████████的出现██████████你也无力再█████████。

**黑塔**（403050072）：「出什么事了？」黑塔说，「你怎么像睡着了一样？噢，难道Ⅸ又来了？快离远点！」

**模拟宇宙**（403050073）：你还没有反应过来，黑塔的声音开始变得渐渐扭曲……

**黑塔**（403050074）：「我敢断定，这家伙完全、彻底在状况外。Ⅸ能有什么理由在乎塔伊兹育罗斯？」黑塔说，「但是{NICKNAME}，你得赶快脱身。你以为在模拟宇宙里摸鱼没有代价？祂刚刚肯定出现过，让你的一部分神经失去了知觉，你别被Ⅸ吞没了——」

> TriggerDialogueEvent：<code>{"$type":"RPG.GameCore.TriggerDialogueEvent","DialogueEventID":101}</code>

> FinishLevelGraph：<code>{"$type":"RPG.GameCore.FinishLevelGraph"}</code>

<a id="case-7---OnStartSequece-4"></a>

### $.OnStartSequece.4

> WaitPerformanceEnd：<code>{"$type":"RPG.GameCore.WaitPerformanceEnd"}</code>

> FinishLevelGraph：<code>{"$type":"RPG.GameCore.FinishLevelGraph"}</code>

## 8. 不可知域事件：酒馆

入口：`RogueMagicNPC.RogueNPCID=510801`。

演出：`Config/Level/Rogue/RogueDialogue/RogueEventMagic/Event0510801/Act0510801.json`。

图鉴：RogueHandBookEvent / 10「阿哈玩偶」。

选项配置：`Config/Level/Rogue/RogueDialogue/RogueEventMagic/Event0510801/Opt0510801.json`。

<a id="case-8---OnStartSequece-0"></a>

### $.OnStartSequece.0

**模拟宇宙**（403810801）：你遇见了一只三等身人形玩偶，它有稻草般的麻绳头发，肚子上有一个计数器。

**模拟宇宙**（403810802）：你打开它的说明书「阿哈按照祂的样子制成的发泄玩偶——祂希望看到自己被暴揍的样子。揍得越凶他越开心，就会给您越多金币奖励！注：质量品控与阿哈本人无关。」

> WaitRogueSimpleTalkFinish：<code>{"$type":"RPG.GameCore.WaitRogueSimpleTalkFinish"}</code>

- **选项** 轻轻拍它一下。（RogueOptionID=110801） → 等待运行时事件；本图未提供直接跳转
  <br>效果模板：至少不会弄坏它。
  <br>配置：<code>{"OptionID":110801,"DisplayID":10801,"DynamicMap":{}}</code>

- **选项** 狠狠重击！（RogueOptionID=110802） → 等待运行时事件；本图未提供直接跳转
  <br>效果模板：不能被阿哈看扁了！
  <br>配置：<code>{"OptionID":110802,"DisplayID":10802,"DynamicMap":{}}</code>

<a id="case-8---OnStartSequece-1"></a>

### $.OnStartSequece.1

> WaitDialogueEvent：<code>{"$type":"RPG.GameCore.WaitDialogueEvent","DialogueEventList":[{"DialogueEventID":110803,"SuccessCustomString":"TalkSentence_403810804"},{"DialogueEventID":110804,"SuccessCustomString":"TalkSentence_403810812"},{"DialogueEventID":110815,"SuccessCustomString":"TalkSentence_403810819"},{"DialogueEventID":110816,"SuccessCustomString":"TalkSentence_403810820"}]}</code>

事件 110803 成功 → [$.OnStartSequece.2](#case-8---OnStartSequece-2)。

事件 110804 成功 → [$.OnStartSequece.6](#case-8---OnStartSequece-6)。

事件 110815 成功 → [$.OnStartSequece.9](#case-8---OnStartSequece-9)。

事件 110816 成功 → [$.OnStartSequece.10](#case-8---OnStartSequece-10)。

<a id="case-8---OnStartSequece-2"></a>

### $.OnStartSequece.2

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403810804"}}</code>

**模拟宇宙**（403810804）：阿哈玩偶毫无反应，计数器上的数字没有跳转。你太逊了！

> WaitRogueSimpleTalkFinish：<code>{"$type":"RPG.GameCore.WaitRogueSimpleTalkFinish"}</code>

- **选项** 轻轻拍它一下。（RogueOptionID=110805） → 等待运行时事件；本图未提供直接跳转
  <br>效果模板：至少不会弄坏它。
  <br>配置：<code>{"OptionID":110805,"DisplayID":10805,"DynamicMap":{}}</code>

- **选项** 狠狠重击！（RogueOptionID=110806） → 等待运行时事件；本图未提供直接跳转
  <br>效果模板：不能被阿哈看扁了！
  <br>配置：<code>{"OptionID":110806,"DisplayID":10806,"DynamicMap":{}}</code>

<a id="case-8---OnStartSequece-3"></a>

### $.OnStartSequece.3

> WaitDialogueEvent：<code>{"$type":"RPG.GameCore.WaitDialogueEvent","DialogueEventList":[{"DialogueEventID":110809,"SuccessCustomString":"TalkSentence_403810806"},{"DialogueEventID":110810,"SuccessCustomString":"TalkSentence_403810809"},{"DialogueEventID":110811,"SuccessCustomString":"TalkSentence_403810814"},{"DialogueEventID":110812,"SuccessCustomString":"TalkSentence_403810817"}]}</code>

事件 110809 成功 → [$.OnStartSequece.4](#case-8---OnStartSequece-4)。

事件 110810 成功 → [$.OnStartSequece.5](#case-8---OnStartSequece-5)。

事件 110811 成功 → [$.OnStartSequece.7](#case-8---OnStartSequece-7)。

事件 110812 成功 → [$.OnStartSequece.8](#case-8---OnStartSequece-8)。

<a id="case-8---OnStartSequece-4"></a>

### $.OnStartSequece.4

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403810806"}}</code>

**模拟宇宙**（403810806）：计数器缓慢跳转到「&lt;unbreak&gt;150&lt;/unbreak&gt;」。玩偶内嵌芯片启动，传来一首颂歌「毁灭像个疯子，存护是个呆子；星神都一根筋，阿哈真没面子！阿哈真没面子！阿哈真没面子！……」

**模拟宇宙**（403810807）：你获得了一些宇宙碎片。

> WaitRogueSimpleTalkFinish：<code>{"$type":"RPG.GameCore.WaitRogueSimpleTalkFinish"}</code>

> TriggerCustomString：<code>{"$type":"RPG.GameCore.TriggerCustomString","CustomString":{"Value":"ALL_TALK_END"}}</code>

<a id="case-8---OnStartSequece-5"></a>

### $.OnStartSequece.5

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403810809"}}</code>

**模拟宇宙**（403810809）：阿哈玩偶被你打爆了——它碎成几块躺在地上。内嵌芯片启动，传来一首颂歌「智识是坨废铁，存护是个呆子；星神都一根筋，阿哈真没面子！阿哈真没面子！阿哈真没面子！……」

**模拟宇宙**（403810810）：你一无所获。

> WaitRogueSimpleTalkFinish：<code>{"$type":"RPG.GameCore.WaitRogueSimpleTalkFinish"}</code>

> TriggerCustomString：<code>{"$type":"RPG.GameCore.TriggerCustomString","CustomString":{"Value":"ALL_TALK_END"}}</code>

<a id="case-8---OnStartSequece-6"></a>

### $.OnStartSequece.6

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403810812"}}</code>

**模拟宇宙**（403810812）：阿哈玩偶的计数器数字跳转，它达到了&lt;unbreak&gt;299&lt;/unbreak&gt;。再来一下？你生活里需要发泄的地方太多了。

> WaitRogueSimpleTalkFinish：<code>{"$type":"RPG.GameCore.WaitRogueSimpleTalkFinish"}</code>

- **选项** 轻轻拍它一下。（RogueOptionID=110807） → 等待运行时事件；本图未提供直接跳转
  <br>效果模板：至少不会弄坏它。
  <br>配置：<code>{"OptionID":110807,"DisplayID":10807,"DynamicMap":{}}</code>

- **选项** 狠狠重击！（RogueOptionID=110808） → 等待运行时事件；本图未提供直接跳转
  <br>效果模板：不能被阿哈看扁了！
  <br>配置：<code>{"OptionID":110808,"DisplayID":10808,"DynamicMap":{}}</code>

<a id="case-8---OnStartSequece-7"></a>

### $.OnStartSequece.7

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403810814"}}</code>

**模拟宇宙**（403810814）：计数器继续跳转，最后停留在了「&lt;unbreak&gt;400&lt;/unbreak&gt;」上。玩偶内嵌芯片启动，传来一首颂歌「智识是坨废铁，存护是个呆子；毁灭像个疯子，阿哈真没面子！阿哈真没面子！阿哈真没面子！……」

**模拟宇宙**（403810815）：你获得大量宇宙碎片。

> WaitRogueSimpleTalkFinish：<code>{"$type":"RPG.GameCore.WaitRogueSimpleTalkFinish"}</code>

> TriggerCustomString：<code>{"$type":"RPG.GameCore.TriggerCustomString","CustomString":{"Value":"ALL_TALK_END"}}</code>

<a id="case-8---OnStartSequece-8"></a>

### $.OnStartSequece.8

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403810817"}}</code>

**模拟宇宙**（403810817）：阿哈玩偶的计数器疯狂跳转，它的数值膨胀至&lt;unbreak&gt;2147483647&lt;/unbreak&gt;时突然跳转至了0，数据溢出了。你鄙视在如今使用&lt;unbreak&gt;32&lt;/unbreak&gt;位int类型储存数据的制造商。

**模拟宇宙**（403810818）：你一无所获。

> WaitRogueSimpleTalkFinish：<code>{"$type":"RPG.GameCore.WaitRogueSimpleTalkFinish"}</code>

> TriggerCustomString：<code>{"$type":"RPG.GameCore.TriggerCustomString","CustomString":{"Value":"ALL_TALK_END"}}</code>

<a id="case-8---OnStartSequece-9"></a>

### $.OnStartSequece.9

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403810819"}}</code>

**模拟宇宙**（403810819）：玩偶的脑袋炸开了花！&lt;unbreak&gt;500&lt;/unbreak&gt;宇宙碎片掉落了出来。

> WaitRogueSimpleTalkFinish：<code>{"$type":"RPG.GameCore.WaitRogueSimpleTalkFinish"}</code>

> TriggerCustomString：<code>{"$type":"RPG.GameCore.TriggerCustomString","CustomString":{"Value":"ALL_TALK_END"}}</code>

<a id="case-8---OnStartSequece-10"></a>

### $.OnStartSequece.10

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"TalkSentence_403810820"}}</code>

**模拟宇宙**（403810820）：玩偶突然转过头看你——它伸手从你口袋里抢走了一半宇宙碎片。

> WaitRogueSimpleTalkFinish：<code>{"$type":"RPG.GameCore.WaitRogueSimpleTalkFinish"}</code>

> TriggerCustomString：<code>{"$type":"RPG.GameCore.TriggerCustomString","CustomString":{"Value":"ALL_TALK_END"}}</code>

<a id="case-8---OnStartSequece-11"></a>

### $.OnStartSequece.11

> WaitCustomString：<code>{"$type":"RPG.GameCore.WaitCustomString","CustomString":{"Value":"ALL_TALK_END"}}</code>

> FinishLevelGraph：<code>{"$type":"RPG.GameCore.FinishLevelGraph"}</code>

<a id="case-8---OnStartSequece-12"></a>

### $.OnStartSequece.12

> WaitPerformanceEnd：<code>{"$type":"RPG.GameCore.WaitPerformanceEnd"}</code>

> FinishLevelGraph：<code>{"$type":"RPG.GameCore.FinishLevelGraph"}</code>
