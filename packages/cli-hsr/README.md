# HSR 数据提取器

从星穹铁道原始表和剧情配置生成多语言结构化数据。环境安装见[根说明](../../README.md)；以下命令均在仓库根目录运行。

## 输入与准备

先完成 workspace 安装。`data` 是指向 `../../hsr-data` 的 Git symlink。`hsr-data/` 是仅跟踪 `.gitkeep` 的普通目录。首次提取前手动链接其中的顶层数据目录，默认使用上游子模块。

```sh
git submodule update --init extern/TurnBasedGameData
pnpm data:link
pnpm data:link --status
```

已有完整数据根时，可直接执行 `pnpm data:link --target <目录>`。目录下应有 `ExcelOutput/`、`TextMap/`、`Config/` 和 `Story/`，有 `Stages/` 时一并链接。切换入口前先停止提取和解析。

## 命令

| 命令 | 行为与输出 |
|------|------------|
| `pnpm --filter cli-hsr start` | 按 TextMap 发现的语言运行全部提取 |
| `pnpm --filter cli-hsr start:simple` | 同样运行全部提取，但语言固定为 CHS、EN、JP，需要这些语言的 TextMap |
| `pnpm --filter cli-hsr upload --help` | 显示上传参数，不访问远端 |
| `pnpm --filter cli-hsr upload --dry-run` | 调用 rclone 查询并预览上传，不写入远端 |
| `pnpm --filter cli-hsr upload` | 将 `output/` 复制到配置的对象存储前缀 |
| `pnpm --filter cli-hsr test:upload` | 模拟进程测试，无需真实存储、游戏数据或 rclone |
| `pnpm --filter cli-hsr test:rogue-tourn-events` | 根据实际数据提取并验证各语言差分事件，默认写入 `output/` |

结构化结果写入本包 `output/<lang>/`，另有根层聚合字典；打标后的文本写入 `textmap_out/<lang>.json`。提取会写入／覆盖对应产物，不会自动上传。

差分事件测试可把结果写入忽略的临时目录，避免覆盖普通提取结果：

```sh
pnpm --filter cli-hsr test:rogue-tourn-events dist/checks/rogue-tourn-events
```

## 编年史剧情图对照

常规提取保留 `<lang>/mission/graph.json`。有正式编年史配置时，同时生成 `<lang>/mission/graph-config.json`。单独执行 `pnpm test:chronicle` 可重新生成中文对照图，`pnpm test:chronicle --all` 处理全部语言。对照命令只写新版文件。

- 旧图按任务追踪、接取条件和任务包构建，供完整任务查询和剧情解析使用。目录不为无起始任务的章节指定世界。已按解锁链划入子世界的章节保留拆分结果，例如千星城。其余章节先用同语言下的 `StageName` 唯一匹配 `WorldName`，再依次回退到正式编年史子图入口的 `World` 和起始任务世界。
- 新图从 `ChronicleMainGraph` 的显式子图引用选取任务。主图和子图的 `ID` 各自独立，`NodeNameParam` 分别映射章节、视角或任务。主图的世界字段优先，缺失时沿用既有章节归属。终末专章沿用 Excel。
- `chapterEdges` 和 `edges` 按 `ConnectionList` 输出展示连线。主图穿过 WorldNode 和 DotNode，子图穿过 LineNode。为复用画布样式，展示边使用 track；不能据此推断接取条件。`LogicConnectionList`、`LastMission` 和中间任务包不直接生成展示边。
- `related` 按展示任务 ID 列出显式关联的其他任务 ID，来源为 `LastMission` 和 `ChronicleMiddleMissionPack`。前端可据此定位卡片和展示任务摘要，不按 ID 区间扩展。
- `mainTrackIds` 收录普通子图中没有 BelongingLine 的 MissionMain 卡片，供跨行主线和开拓者视角连线使用。
- `positions` 按 chapter 或 mission 前缀保存原始坐标，`covers` 保存章节封面。普通卡片读取子图图片与主任务文案，即便同 ID 另有终末记录。视角取 LineNode 对应的 StroyLineUIData，成员按子图内的 BelongingLine 和同号标记的横坐标区间确定。

### 终末编年史

主图出现 `PenaconyEndmostEntry` 时，`graph-config.json` 增加可选的 `endmost`。旧目录和普通任务仍使用原来的节点空间。同一 ID 的终末标题和图片从 `graph.json` 里带 `isEndmost` 的任务读取，普通卡片从 Config 子图读取。

- `chapterId` 取入口的 NodeNameParam，`siblingChapterId` 取同一 DotNode 下的普通章。
- `nodes` 按 EndmostChronicle 表序保留 id、connectionIds 和 EndmostChronicleMissionPack 的 missionIds。lastMissionId、beforeSubMissionId、hideSubMissionId 分别对应 KEMBKKLCPBD、JMEJCLEBFHN、FPGMJLNEJCF，语义由样本与客户端类型推定。用途未确定的 OFABOLACEEN 保留原字段名。
- `sequence` 由 PCFNMMOAGLA 的唯一后继链生成。旧条目的隐藏子任务能唯一匹配链上新条目的前置子任务时，取该条目为汇合点。
- `presentation` 含 start、convergence、comparisons 和 merged、expanded 两种布局。rows 中的 role 为 trailblaze、endmost、对应的 trailblazeBranch、endmostBranch 或 shared，ids 按列排列，0 表示空列。restartIds 指明同一行上另起分支的节点。readingOrder 为画面里终末线的阅读顺序，可能包含汇合后插入的开拓回顾。不可当作任务接取条件。
- 游戏没有为该入口提供普通子图。支线位置、汇合后的插入点、折叠分组由 [展示配置](extract/manual/endmostPresentation.ts) 维护。节点集合、折叠条件或主链结构与布局不匹配时省略 presentation，消费端可回退到任务关联图。

## 编年史任务图片

普通任务图片按整套配置选择来源。

- 有正式图时，读取 `Config/Chronicle/ChronicleMainGraph.json`，沿 `SubGraphPath` 加载子图，以子图节点的 `NodeNameParam` 关联任务并读取图片。该模式不查询对象存储，单条任务缺图时留空。正式图残缺或损坏时直接报错。
- `Config/Chronicle/` 不存在或既无正式主图也无正式子图时，整批回退到对象存储文件名匹配。只有 `ChronicleMainGraph_beta.json` 和 `ChronicleMiddleMissionPack.json` 也属于这种情况。已核对的手动文件名映射只在回退模式生效。

终末任务图片继续使用 `ExcelOutput/EndmostChronicle.json`，不受普通任务图片来源影响。

## 对象存储

配置和变量定义见[根说明](../../README.md#本地配置与上传)及本包 [.env](.env)。`.env.local` 可选，优先级为进程环境变量 > `.env.local` > `.env`。只在本机文件中填写真实凭据。

仅在回退模式且配置完整时，提取才通过 PATH 中的 `s5cmd` 查询编年史图标。上传另外依赖 PATH 中的 `rclone`。Windows 对应 `s5cmd.exe`、`rclone.exe`。未配置完整时跳过图标查询；上传则要求完整配置和已存在的 `output/`。

## 备用下载脚本

`download.ts` 仅将 ExcelOutput 和 TextMap 下载到 `packages/cli-hsr/dist/download/`，会覆盖其中的对应目录。它不写入 `./data`，也不提供 Config／Story。用法见[脚本开头](download.ts)。

开发约定见 [AGENTS.md](AGENTS.md)。
