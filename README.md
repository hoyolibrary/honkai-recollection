# Honkai Recollection

**崩坏忆庭** 游戏数据分析器与剧情解析器。

本仓库提供数据处理工具，不包含前端应用，也不限制应用场景：可以基于导出的数据自行实现前端或客户端。
核心游戏数据可直接从公开来源提取，仓库不包含游戏二进制文件和资源文件。需要还原 HSR 剧情时，请先核对[缺失数据与补充来源](#缺失数据与补充来源)。

## 能力一览

- **HSR 数据提取**：把星穹铁道的 Excel、TextMap 与剧情配置导出为多语言结构化数据，可选上传到 S3 兼容对象存储。
- **GI 文本提取**：导出原神的 TextMap、Readable、Subtitle 三种文本源。
- **剧情解析**：从 HSR 演出图还原主线速览，并回归差分宇宙等真实案例。
- **可选工具**：剧情类型扫描（.NET），用于生成类型继承清单文档。

## 仓库结构

| 路径 | 包名／类型 | 作用 |
|------|-----------|------|
| `packages/cli-hsr/` | `cli-hsr` | HSR 数据提取、对象存储上传、差分事件校验 |
| `packages/cli-gi/` | `cli-gi` | GI 文本源提取（TextMap／Readable／Subtitle） |
| `packages/scenario-parser/` | `scenario-parser` | HSR 剧情演出图解析与案例回归 |
| `packages/hoyo-cli-common/` | `hoyo-cli-common` | 两个 CLI 共用的提取逻辑 |
| `packages/gacha-game-types/` | submodule | 共享输出类型 |
| `packages/unity-richtext/` | submodule | Unity 富文本解析库 |
| `extern/TurnBasedGameData/` | submodule（按需） | HSR 公开上游原始数据 |
| `hsr-data/` | 普通目录，仅跟踪 `.gitkeep` | 两个 HSR 包共用的原始数据入口 |
| `tool/scenario-type-scan/` | 独立工具 | 可选的剧情类型扫描与清单生成 |

`packages/cli-hsr/data` 与 `packages/scenario-parser/data` 均为指向 `../../hsr-data` 的相对符号链接。切换数据源时只更新 `hsr-data/` 内的顶层目录链接。`packages/cli-gi/data/` 是独立且被忽略的本地目录。

## 环境要求

当前验证环境：Node.js 24（含 npm）、pnpm 12.15.0。

| 工具 | 使用范围 |
|------|----------|
| Git | 克隆、初始化 submodule；剧情 Rogue 案例还会读取数据仓库提交号 |
| Java、支持 `-v 4.13.2` 的 `antlr4` 命令 | 构建富文本库时由 `prebuild` 重新生成语法；当前验证使用 Java 11 |
| .NET 10 SDK、PowerShell 7 | 可选的剧情类型扫描及 Markdown 清单生成，不是日常提取依赖 |

如尚未安装，可安装固定版本 pnpm，以及提供 `antlr4` 命令的 Python 包（需要 Python 3 和 pip）：

```sh
npm install --global pnpm@12.15.0
python -m pip install antlr4-tools
antlr4 -v 4.13.2
```

ANTLR 命令与 PATH 设置见 [antlr4-tools 官方说明](https://github.com/antlr/antlr4-tools)。首次调用可能下载 ANTLR 工具及 Java，CI 应提前准备。
npm 包 `antlr4` 只是解析运行时，不能替代该命令行工具；JavaScript 依赖安装也不会安装 s5cmd、rclone 或 .NET。

对象存储相关功能需要额外安装并加入 PATH 的命令行工具：

- **s5cmd**：仅在缺少整套正式编年史图时查询 bucket 中的任务图片（Windows 为 `s5cmd.exe`）。
- **rclone**：上传提取结果（Windows 为 `rclone.exe`）。

## 快速开始

### 1. 克隆并初始化源码子模块

```sh
git clone -c core.symlinks=true <repository-url> dicloud-game-public
cd dicloud-game-public
git submodule update --init packages/gacha-game-types packages/unity-richtext
```

Windows 必须在克隆前开启“开发者模式”，或确保终端具有创建符号链接的权限；`core.symlinks=true` 本身不会授予系统权限。
若仓库已在 `core.symlinks=false` 时检出，可在确认工作区没有未提交变更后重新检出链接：

```powershell
git config core.symlinks true
git restore packages/cli-hsr/data packages/scenario-parser/data
git submodule update --init --recursive
```

### 2. 安装依赖并构建（仓库根目录）

以下命令在仓库根目录执行：

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm typecheck
pnpm test
```

| 根目录命令 | 前置条件 | 说明 |
|------------|----------|------|
| `pnpm build` | 两个源码子模块、依赖、Java 与 ANTLR | 构建共享类型与富文本库，不提取游戏数据 |
| `pnpm typecheck` | workspace 依赖 | 检查 `cli-hsr`、`cli-gi` 的 TypeScript 类型，不执行提取 |
| `pnpm test` | workspace 依赖 | 仅运行 `unity-richtext` 单元测试，不是全仓库测试总入口 |
| `pnpm test:data-link` | Git 与符号链接权限 | 在临时仓库中验证数据切换、回滚和读取保护，无需游戏数据 |
| `pnpm test:scenario` | HSR 数据与 CHS 输出 | 依次运行三个剧情案例并生成产物，会重写已保存的案例结果 |

`pnpm test:scenario` 在根目录依次运行定分枪、章节 105007 和 Rogue 三个案例。当前基线为 4.8。Rogue 从上游工作树读取 Git 提交号，使用合并视图时从 `inputs.lock.json` 读取上游、补充数据和合并规则标识。
安装与首次构建需要访问包源／ANTLR 下载源。

### 3. 初始化原始数据

```sh
git submodule update --init extern/TurnBasedGameData
pnpm data:link
pnpm data:link --status
```

`pnpm data:link` 默认选用上游子模块，在 `hsr-data/` 内分别链接 `ExcelOutput/`、`TextMap/`、`Config/`、`Story/`，有 `Stages/` 时一并链接。已有完整数据根时，可跳过数据子模块初始化，直接执行 `pnpm data:link --target <目录>`。

`hsr-data/.gitkeep` 让两个包的符号链接在首次检出时就有目标目录。Windows 仍需允许 Git 创建符号链接。首次提取前需手动执行链接命令，CI 也要显式执行。脚本会通过两个包检查 `ExcelOutput/MainMission.json` 是否可读。

切换或解除链接前先停止提取和剧情解析。通过包命令执行的提取和解析会在运行期间阻止换链。脚本保留已有的普通文件、实体目录和未知链接。`pnpm data:link --unlink` 只移除 `hsr-data/` 内由脚本管理的顶层链接，保留 `.gitkeep`、两个包的符号链接和源数据。

### 4. 跑一次提取

```sh
cd packages/cli-hsr
pnpm start:simple
```

结果写入该包的 `output/` 与 `textmap_out/`，不会自动上传。更多命令见下方[命令速查与工作目录](#命令速查与工作目录)。

## 命令速查与工作目录

`pnpm data:link` 和汇总脚本在仓库根目录运行。**所有包命令都以包目录为工作目录**。
CLI 的输入与输出依赖工作目录。可先 `cd` 进入对应包再执行 `pnpm <命令>`，也可以在仓库根目录使用 `pnpm --filter <包名> <命令>`。

| 工作目录 | 命令 | 作用 |
|----------|------|------|
| `packages/cli-hsr` | `pnpm start` | 按 TextMap 发现的语言执行全部提取 |
| `packages/cli-hsr` | `pnpm start:simple` | 同样执行全部提取，但语言固定为 CHS、EN、JP |
| `packages/cli-hsr` | `pnpm upload` | 将 `output/` 复制到配置的对象存储前缀 |
| `packages/cli-hsr` | `pnpm upload --dry-run` | 调用 rclone 查询并预览上传，不写入远端 |
| `packages/cli-hsr` | `pnpm upload --help` | 显示上传参数，不访问远端 |
| `packages/cli-hsr` | `pnpm test:upload` | 模拟上传进程，不需要存储配置、游戏数据或 rclone |
| `packages/cli-hsr` | `pnpm test:rogue-tourn-events` | 用真实数据提取并校验各语言差分事件，默认写入 `output/` |
| `packages/cli-gi` | `pnpm download` | 下载 GI 数据到本包 `data/` |
| `packages/cli-gi` | `pnpm start` | 导出 TextMap、Readable、Subtitle |
| `packages/scenario-parser` | `pnpm extract:dialogue` | 生成主线速览 v1，写入 `output/dialogue/` |
| `packages/scenario-parser` | `pnpm extract:dialogue:v2` | 生成主线速览 v2，写入 `output/v2/` |
| `packages/scenario-parser` | `pnpm test:act100010162` | 运行 Act 案例，默认重写该案例的 `output.chs.json` |
| `packages/scenario-parser` | `pnpm test:chapter105007` | 原始数据与 CHS 任务图、台词输出，默认重写章节 JSON 与 Markdown |
| `packages/scenario-parser` | `pnpm test:rogue-dialogue` | 运行 Rogue 案例，默认重写该案例的 JSON 与 Markdown |
| `packages/unity-richtext` | `pnpm build` / `pnpm test` | 构建（含语法生成）／运行单元测试 |

## 游戏数据与提取

### HSR

`packages/cli-hsr/data` 通过 `hsr-data` 读取选定的数据根。完整提取需要 `ExcelOutput/`、`TextMap/`，以及提取器使用的 `Config/`、`Story/` 等数据；只有 Excel 和 TextMap 不足以替代完整数据。

```sh
cd packages/cli-hsr
pnpm start:simple   # 仅 CHS、EN、JP，需要这些语言的 TextMap
pnpm start          # 按 TextMap 中出现的语言执行全部语言
```

结构化结果写入本包 `output/<lang>/`（含根层聚合字典），打标后的文本写入 `textmap_out/<lang>.json`。提取会写入／覆盖对应产物，不会自动上传。

差分事件测试可把结果写入被忽略的临时目录，避免覆盖普通提取结果：

```sh
pnpm test:rogue-tourn-events dist/checks/rogue-tourn-events
```

完整输入与命令说明见 [HSR 使用说明](packages/cli-hsr/README.md)。`download.ts` 仅将 ExcelOutput 与 TextMap 下载至 `packages/cli-hsr/dist/download/`，不写入共享数据入口，也不提供 Config／Story。

#### 缺失数据与补充来源

**只用公开上游即可提取角色、光锥、物品、任务基础信息和多语言文本等核心数据。** 解析新章节时，建议先检查 [TurnBasedGameData](https://github.com/DimbreathBot/TurnBasedGameData) 中的编年史配置和演出图是否齐全。上游可能已经更新演出索引和台词表，但尚未提供对应的图文件。

| 功能 | 如何判断数据有缺口 | 对提取和解析的影响 |
|---|---|---|
| 编年史任务配图 | `Config/Chronicle/` 缺少正式主图 `ChronicleMainGraph.json` 或其声明的子图 | 整套正式图缺失时才[按对象存储文件名匹配](packages/cli-hsr/README.md#编年史任务图片)，可能漏掉共用图片或特殊命名的任务。正式图不完整时会报错 |
| 剧情速览、任务与台词关联 | `ExcelOutput/Performance*.json` 中的非空 `PerformancePath` 找不到对应文件，常见于 `Config/Level/Mission/`、`Story/Mission/` 和 `Story/Discussion/Mission/` | 解析器可能漏掉台词、分支和选项，或把台词归到错误的任务 |

剧情速览会按编号推断并补全部分正文。即使补充演出图前后正文长度变化很小，台词归属也可能明显改善。核对剧情时应检查演出路径和直接引用，不能只看正文行数。

**如何使用补充仓库**

1. 额外准备一个版本兼容的补充仓库。文件路径相对于仓库根目录，沿用 `SubGraphPath` 或 `PerformancePath` 指定的路径。
2. 固定两份提交，用本地合并工具生成独立目录，或把上游数据导出到新目录后补入缺失的 JSON。仅一方提供的目录整目录采用该来源。上游的 `Config/Chronicle/` 只有 beta 占位图和中间包时，整目录采用补充仓库的正式图与配套文件。演出文件按相对路径优先采用公开上游，补充仓库只填缺口。请勿向 `extern/TurnBasedGameData/` 写入补丁。
3. 在本仓库根目录执行以下命令，将示例路径换成合并后的**完整数据根**。`data:link` 从同一个数据根链接各顶层目录，不能直接传入仅含补充文件的仓库。

```sh
pnpm data:link --target "/path/to/merged/root"
pnpm data:link --status
pnpm --filter cli-hsr start:simple
pnpm --filter scenario-parser extract:dialogue:v2
```

两个源仓库可分别更新。手动重新合并并切换目录后，已由上游补齐的演出会自动使用上游文件。要切回已初始化的公开上游工作树，执行 `pnpm data:link`。

### GI

GI 数据独立准备到 `packages/cli-gi/data/`，该目录被 Git 忽略，不是 HSR 数据子模块的链接：

```sh
cd packages/cli-gi
pnpm download
pnpm start
```

`download` 需要网络并会覆盖对应数据目录，下载后目录结构应为：

```text
data/
├── ExcelBinOutput/
├── TextMap/
├── Readable/<lang>/*.txt
└── Subtitle/<lang>/*.srt
```

入口按 TextMap 文件发现语言，分别写入本包：

- `textmap_out/textmap/<lang>.json`
- `textmap_out/readable/<lang>.json`
- `textmap_out/subtitle/<lang>.json`

Subtitle 保留原始 SRT 正文与时间轴。运行会覆盖同名输出文件；GI 没有上传命令，也不读取 HSR 的对象存储配置。
目录要求与输出位置见 [GI 使用说明](packages/cli-gi/README.md)。

### 剧情解析

剧情提取需要先构建富文本库，并生成 HSR 的 CHS 输出（含任务图、世界、台词字典、动态文本等前置产物）：

```sh
cd packages/cli-hsr
pnpm start:simple

cd ../scenario-parser
pnpm extract:dialogue:v2
```

v2 输出到 `packages/scenario-parser/output/v2/`；v1 写入 `output/dialogue/`。
富文本渲染读取 `packages/unity-richtext/dist/`，运行时会在本包 `.cache/` 下生成本地兼容缓存，不需要前端仓库或 DummyDll。

三个案例是带断言的生成脚本，默认重写已保存的案例产物。使用自定义输出位置可避免改动案例结果（相对路径以本包工作目录为准）：

```sh
pnpm test:act100010162 .cache/act100010162/output.chs.json
pnpm test:chapter105007 .cache/chapter105007
pnpm test:rogue-dialogue .cache/rogue-dialogue
```

主线 v1、v2 默认读取 `packages/cli-hsr/output/CHS`，可用环境变量 `CLI_HSR_OUTPUT` 指向另一份 **CHS 目录**（相对值按当前工作目录解析）。该覆盖项只适用于两个主线入口，不适用于 Act 和章节案例；本包也不会自动加载 HSR 的 `.env`／`.env.local`。

```sh
# Bash：仅对本次命令生效
CLI_HSR_OUTPUT=/path/to/CHS pnpm extract:dialogue:v2
```

```powershell
# PowerShell：设置后需手动清理
$env:CLI_HSR_OUTPUT = '/path/to/CHS'
pnpm extract:dialogue:v2
Remove-Item Env:CLI_HSR_OUTPUT
```

案例输入、输出要求与已知限制见 [剧情解析说明](packages/scenario-parser/README.md)。

## 本地配置与上传

`packages/cli-hsr/.env` 是可公开的 S3 兼容对象存储配置文件，提供默认值、空白占位项和变量说明。
同目录的 `.env.local` 可选且被 Git 忽略，只填写需要覆盖的本机配置。上传与剧情任务图标查询都会加载这两个文件，优先级为：**进程环境变量 > `.env.local` > `.env`**。
显式空值同样会覆盖低优先级值；真实凭据只填入 `.env.local` 或进程环境变量，保留 `.env` 中的公开占位项。

上传和图标查询共用的变量：

- `AWS_ACCESS_KEY_ID`、`AWS_SECRET_ACCESS_KEY`：访问凭据；临时凭据可另设 `AWS_SESSION_TOKEN`。
- `AWS_REGION`：存储服务要求的区域。
- `AWS_ENDPOINT_URL`：通用 API endpoint；非空的 `AWS_ENDPOINT_URL_S3` 可指定优先使用的 S3 endpoint。
- `S3_BUCKET`：bucket 名称，不含 `s3://` 或路径。
- `S3_PREFIX`：bucket 内的对象路径前缀，必须非空；代码会去掉首尾斜杠。
- `RCLONE_S3_PROVIDER`：rclone 的标准 provider 配置，默认 `Other`。

准备好 HSR `output/` 并完成配置后，在本包内上传：

```sh
cd packages/cli-hsr
pnpm upload --dry-run   # 查询远端并预览，不写入对象
pnpm upload
```

上传源固定为 `packages/cli-hsr/output/`，目标为 `s3://<S3_BUCKET>/<S3_PREFIX>/`；使用 `copy` 与 checksum 比较，只复制新增或有差异的对象，不删除远端独有对象。预览需要读取权限，正式上传还需要写入权限；配置不完整或输出目录不存在时上传会失败。

普通任务图片优先读取 `Config/Chronicle/` 的正式主图和子图。仅在整套正式图缺失时才用 PATH 中的 `s5cmd` 查询上述前缀下的 `spriteoutput/chronicle/`。未配置完整时跳过查询，查询失败则报告错误并继续提取。具体规则见 [HSR 使用说明](packages/cli-hsr/README.md#编年史任务图片)。

## 可选：剧情类型扫描

类型扫描工具需要 .NET 10 与自行准备的输入文件；DummyDll 可通过公开的 HSRGlobalMetadata fork 生成，步骤见[工具说明](tool/scenario-type-scan/README.md)。
本仓库不包含该外部仓库的内容、DummyDll、游戏二进制或扫描输出。

## 开发与维护

- [仓库结构、submodule 与 symlink 维护](AGENTS.md)
- [HSR Extractor 开发约定](packages/cli-hsr/AGENTS.md)
- [GI 数据与开发约定](packages/cli-gi/AGENTS.md)
- [剧情解析设计与生成报告](packages/scenario-parser/docs/)
- [富文本库说明](packages/unity-richtext/README.md)

数据子模块只记录提交指针；本地下载数据、普通提取结果、缓存、构建产物和真实环境配置都不应加入 Git。
剧情案例目录中已有的 JSON／Markdown 是保存的案例结果，重新运行案例可能更新它们。
新增子项目应放在 `packages/<name>/` 并提供独立 `package.json`；业务代码通过各自的 `./data` 访问原始数据，不要在源码中写 `../../extern/TurnBasedGameData`。
