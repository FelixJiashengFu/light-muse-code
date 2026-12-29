# Muse Code 技术参考

[使用说明书](user-guide.md) · [返回 README](../README.md) · [插件配置](../cordis.patch.yml)

## 0.8.0 的改动

- **Antigravity 原生插件与 MCP App**　新增 `adapters/mcp-app/`（SEP-1865 stdio MCP Server + 单文件 React UI）与 `adapters/antigravity-plugin/`（`plugin.json`、`mcp_config.json`、`skills/muse-code/SKILL.md` 与同步打包脚本）。提供侧栏（`aux_pane`，隐藏浮动输入框）与全屏工作台（`global`）双入口、长轮询实时事件流、宿主亮/暗主题同步、双向聊天引用/发送与侧栏文件打开；模型仅可调用 `open_muse_code` 与 `muse_*` 工具，审批/提问/账本重置/密钥/无沙箱仍严格限定面板内本人操作。
- **共享嵌入式宿主**　抽出 `lib/embedded-host.js`，统一桌面版（`mode: 'desktop'`）与 Antigravity（`mode: 'antigravity'`）的内存路由、启动校验、进程组回收与 `probeCliInfo()` 只读诊断。`desktop/host.mjs` 改为薄封装，保持原有桌面安全边界不变。
- **Rust/Wasm 核心增强**　`Choice` 新增 `cachedUsd`、`contextLimit`、`outputLimit`、`isCurrent` 与去重 `efforts`；`Ledger` 与 `Budget::snapshot()` 新增 `sessionCount` 与 `topSessions`（按花费降序最多 8 条会话，兼容旧 v1 账本）。
- **后端与诊断路由**　持久化 `recentWorkspaces`（最多 8 个），新增受保护的 `GET /plugins/dsh-muse-code/cli-info`（版本/凭据/订阅额度/本机运行会话）与 `POST /plugins/dsh-muse-code/budget { action: 'reload-catalog' }`。
- **界面与交互升级**　安全纯 React Markdown 渲染（标题/列表/引用/表格/分隔线/安全外链/项目文件芯片/长代码折叠，阻止 raw HTML 与 `javascript:` 链接）；斜杠命令面板（`/model`、`/effort`、`/mode`、`/workspace`、`/records`、`/resume`、`/budget`、`/cli`、`/stop`、`/new`）、上下方向键历史回溯、实时回合耗时与上轮耗时、带进度条的上下文压力提示、草稿体积预警、工具状态徽章与输出复制、最近项目快捷切换、CLI 与诊断折叠区、模型元数据与花费会话排行；CSS 优先读取 Antigravity `--color-*` 变量。

## 0.7.0 的改动

- **原生恢复**　本人可在桌面版和 Harness 侧栏按项目浏览、预览和恢复 CLI 主会话。v0.6.0 的本机副本可通过编号摘要关联原会话。[图解](user-guide.md#恢复原生会话)
- **保留当前连接**　恢复使用单独的候选连接，只有编号、项目、提供方和预算等检查通过且原生状态加载完成后才接替当前连接。失败不会调用 `session/start`，也不拼接或重发旧消息。
- **账本与待办**　累计用量和子任务使用恢复时的快照作为起点。已处理的事件不因历史加载而重新计费。未决事项由 CLI 回补，恢复操作不会同意命令或替用户回答。
- **验证**　用真实 CLI 1.5.5 与离线 Echo 验证原进程退出后的两次冷启动恢复。另用本机模拟的 Responses 服务检查第二轮模型请求中的旧问答与新问题。使用 v0.6.0 的代码生成旧会话和副本，再用 v0.7.0 接续，并检查恢复前后本地金额相同。未发送付费请求。

## 0.6.0 的改动

- **本机记录**　桌面和插件都可按项目保存、搜索、置顶、重命名、删除和导出会话，勾选的消息可以追加到草稿。[使用步骤](user-guide.md#保存和引用会话)
- **切换模型**　只有旧主机明确返回 JSON-RPC 方法不存在（`-32601`）才自动回退到重启。清空模型偏好仍需重启。模型和推理档位获确认后才保存。拒绝更改时保留原偏好。
- **Windows 启动**　Harness 用独立参数调用 `muse.cmd`，避免重复引号。也可用 `MUSE_BIN` 指定本机可执行文件的绝对路径。打包直接调用系统自带的 tar，避免误用 Git Bash 的 tar。
- **兼容范围**　`engines.dsh` 为 `>=0.3.0-rc.1 <0.5.0-0`。本版在 Windows 的 0.3.0-rc.1 和 0.4.0-rc.1 实际页面上用模拟 Muse 检查了开关、消息、搜索、导出、引用和关闭。实际 Muse 1.5.5 仅进行了协议握手。
- **构建**　CSS 统一为 LF，Windows 与 Linux 生成的客户端可直接比较。插件 ZIP 带锁定版本的运行依赖。Windows 和 WSL 2 Ubuntu 的桌面包通过启动检查。macOS arm64 和 x64 为 Linux 交叉构建，分别核对架构、ASAR、临时签名所含代码页和资源哈希，未在 macOS 执行 `codesign --verify` 或应用启动检查。

## 0.5.0 的改动

- **DSH 版本**　`engines.dsh` 声明支持 `>=0.3.0-rc.4 <0.5.0-0`，已在 0.3.0-rc.4、0.3.0-rc.5 和 0.4.0-alpha.1 中测试。范围外的 DSH 会拒绝加载插件。旧版 DSH 请继续用 v0.4.0。
- **远程执行主机**　五个聊天工具声明 `host: 'independent'`。DSH 会话把命令放到远程主机执行时，也能继续调用本机的 Muse。
- **共享会话**　所有路由只接受本人。通过 DSH 共享进来的访客不能读取 Muse 对话，也不能发送任务、审批或调整花费上限。
- **子代理花费**　子代理、工作流和后台提醒的用量计入上限。以前只统计主会话的调用，[计算方式见下文](#账本)。
- **默认目录**　没有指定 DSH 会话时使用 DSH 配置的默认目录。以前会误用 DSH 进程的启动目录。
- **推理档位**　新增「默认」，运行中也可以恢复为由 Muse 决定。旧版 CLI 不支持时会提示错误，保留原档位。
- **其他**　`muse serve` 报告沙箱不可用时给出对应的处理建议。修复主输入框 Muse 按钮多出的边框。

## 架构

桌面版和插件版共用 `lib/index.js` 中的 `mountHost`、MuseController、SpendGuard 和 Rust/Wasm 核心。两者分别启动自己的 CLI 子进程，各自保存工作区、偏好与账本。下文中所有 DSH 路由、聊天工具、`cordis.patch.yml` 和 `~/.dsh/` 路径均只适用于插件版。

### 独立桌面版

```text
desktop/renderer.tsx     React 界面与共享 Panel
      ↕ 受限的 preload 接口
desktop/main.mjs         系统目录选择器、窗口和 IPC
      ↕ 内存请求与事件
desktop/host.mjs         宿主适配器、CLI 定位与子进程生命周期
      ↕
lib/index.js             共享控制器、Rust/Wasm 与本机 muse serve
```

- 渲染器启用上下文隔离和沙箱，加载打包资源。主进程校验发送窗口和请求来源，`/workspace` 只接受系统选择器刚返回的目录。桌面适配器在进程内调用共享处理函数，不启动本地 HTTP 服务器。
- 每次启动应用只恢复偏好，不自动启动模型会话。关闭应用时先请求退出会话，再清理仍在运行的子进程。
- 桌面版使用 Electron `app.getPath('userData')` 下的 `state/` 目录，分别写入 `muse-code.json` 和 `muse-code-spend.json`。CLI 登录由 Muse 管理。两个版本的预算独立，但使用同一账号时费用可能出现在同一份服务端账单上。
- 桌面端按本机安装路径查找 CLI，支持显式指定可执行文件的绝对路径 `MUSE_BIN`。替换 CLI 后可重新检测。运行时只启动已解析到的本地文件。

### Harness 插件版

```
DSH 浏览器 (src/client.tsx ──构建──> lib/client.js，Liquid Glass 组件见 vendor/liquid-glass)
  ├─ 输入框左侧开关  conversation.input.left
  └─ 右侧边栏标签  sidebar.right.pane.tab  (key/kind: muse-code)
        ▲ SSE /plugins/dsh-muse-code/events
        │
DSH Host (lib/index.js)
  ├─ MuseController (lib/controller.js) ── NDJSON JSON-RPC ──> muse serve
  ├─ SpendGuard (lib/budget.js) ──> 模型目录、花费账本
  └─ lib/core.js ──> lib/muse_core.wasm
        ├─ core/src/session.rs   消息、回合、历史与待办合并
        └─ core/src/budget.rs    模型计价、预留、账本及锁定判断
```

**Rust 核心**编译到 `wasm32-unknown-unknown`，在 DSH 的 Node 进程中运行，不需要额外的常驻服务。每个控制器和花费护栏各自拥有独立的 Wasm 实例，共享一次编译的模块。模块没有宿主导入，目录访问、时间戳、子进程、HTTP 和 SSE 由 Node 提供。无法加载 Wasm 或创建护栏时，插件会停止初始化。

**消息传递**使用同步的 UTF-8 JSON 请求和响应。每次调用通过 `prepare` 取得可写缓冲区，再用 `invoke` 和 `response_len` 读取结果。堆扩容可能更换底层内存，所以读取时重新获取视图。MSP 增量只传本次新增的内容，获取快照时才展开历史。Rust 和侧栏均保留最近 400 条记录。

- Host 侧对外只提供**一个**活动 MSP 会话。列表和预览使用短时只读连接，切换时会短暂并存两个 `muse serve` 进程；面板、开关、聊天工具读写的都是这份状态。
- 面板使用原生右侧边栏（`ctx.sidebarRightTabs.register` 注册 tab 类型 + `sidebar.right.pane.tab` 注册内容槽），不是 iframe。
- 审批与提问只能在面板里由**用户**决定：`approval/decide`、`userInput/answer` 只有面板的 HTTP 路由会调用，聊天工具只能读取待办。
- 聊天工具把结果画进当前对话的同时，`muse_open` 还会触发 `open-panel` 事件，让面板自动出现在右侧边栏——所以从聊天里打开和从开关打开看到的是同一个视图。

## 开关

- **关闭**：`session/leave` + 结束 `muse serve` 子进程；聊天工具随后会提示先打开开关。关闭不会删除 Muse 自己的会话日志。
- **开启**：定位本机 Muse 后以 `serve --provider meta --trust-workspace` 启动，然后在工作区根目录执行 `session/start`（审批模式 `onRequest`）。
  定位方式分平台（`lib/msp.js` 的 `resolveMuseLaunch`）：Windows 读取 `%LOCALAPPDATA%\Programs\muse\.muse-version` 直启版本化二进制
  （绕过 launcher 的在线更新检查），找不到时回退 `muse.cmd`；macOS / Linux 依次探测 `$MUSE_BIN`、`$MUSE_INSTALL_DIR/muse`、
  `~/.local/bin/muse`、Homebrew 前缀，最后回退 PATH 里的裸 `muse`。
  用户开启「无沙箱模式」时，spawn 追加 `--disable-sandbox`（见下节）。
- **工作区**：默认跟随打开 Muse 的 DSH 会话目录。面板「工作区」可以保存一个本机绝对路径，保存后所有 DSH 会话共用该目录，直到选择「恢复跟随 DSH」。切换活会话的目录会新建 Muse 会话。插件在回合运行中或有待审批、待回答时拒绝切换。
- **状态文件**：`~/.dsh/muse-code.json`，记录 `enabled`、`disableSandbox`、最近的 `workspace`，以及用户手动指定的 `workspacePinned`（跟随时省略）。

## 原生会话

协议以安装的 Muse CLI 导出的稳定 MSP 类型为准，可用 `muse schema generate-ts --out <目录>` 检查。[官方 Muse Code SDK](https://github.com/meta-models/muse-code-sdk/tree/main/clients/sdk-ts) 也提供会话恢复与历史折叠接口。已用 Muse CLI 1.5.5、MSP v1 验证，无需开启实验模式。

桌面版通过受限 IPC 调用同一组处理函数。Harness 的 `POST /sessions` 要求调用者为本人并通过回环地址、来源和请求头检查。只在面板明确选择后读取 CLI 目录。调用者不能指定日志文件路径、命令行、替换模型或任意历史正文。

| action | 处理方式 |
| --- | --- |
| `list` | `session/list` 按已选工作区读取，每页 40 条。再次检查工作区，只展示主会话。当前写入进程未出现在目录时，在第一页补上当前行。 |
| `preview` | `session/read` 明确请求历史，仅向面板返回最近 12 条用户和 Muse 消息预览，每条最多 2,400 个字符。不会占用原日志。 |
| `resume` | 请求附上 `id`、`providerId`、`workspace`、`expectedSessionId` 和 `confirm: true`。关闭沙箱时还需明确确认。先读元数据，再发 `session/resume`。编号和工作区在接收响应后再次核对。 |

- 列表只保留当前工作区，分页游标由 CLI 生成。客户端在已加载条目中搜索。原生编号的 SHA-256 可关联本机副本，不从副本还原编号。
- 已有回合或未决事项时拒绝切换。新连接优先请求快照，支持 `snapshot`、`anchoredSnapshot` 和 `inline`。完整历史不可用时尝试读取有上限的 `view/page` 尾页。面板显示历史缺失提示，工作上下文仍由 Muse 管理。
- Rust/Wasm 只把项目记录装入原有消息视图，保留最近 400 条。历史读取不会经过实时计费和审批处理。若存在待办指针，先用 `approval/listPending` 回补，再依次处理随响应抵达的实时事件。切换时缓冲最多 2,048 个事件、8 MiB，超过时保留旧连接。
- 预算检查使用目标模型的预留。账本格式仍为 v1，恢复起点只驻留内存。取原来记账的主会话金额，加上恢复后服务端差额、按新计数计价和新回合累计三者的最大值，再单独计算子任务的新增费用。无法取得完整累计基线时按新用量和回合估计，计价精度受 CLI 报告影响。
- 桌面版与插件版各有自己的账本和文字副本。如果两端使用相同的 Muse 数据目录和项目，可以找到同一份 CLI 日志。不要在两个进程中同时接管同一会话。

## 本机记录

`lib/history.js` 在宿主侧处理会话记录，`lib/conversation.js` 是保存与导出的共同消息筛选规则。状态目录中的 `muse-code-history/<项目路径摘要>/<会话编号摘要>.json` 保存 v1 格式的记录。文件名使用 SHA-256 摘要，正文为明文。宿主只接受当前工作区的请求，不从客户端接收存储目录或会话正文。记录不会写入项目仓库，也不会进入聊天工具、全量快照或事件流。

每个项目最多 50 条，单条序列化后不超过 512 KiB。保存使用独立临时文件和重命名。同一宿主按顺序处理存取、改名、置顶及删除。读取损坏文件时保留原件并在列表中提示。超限时拒绝写入。记录只包含公开的用户消息和 Muse 回复，未完成的流式正文除外。到达 400 项窗口边界时标记 `limited`。新窗口第一条消息与旧记录首条不同且窗口已满时，保留原记录。

`POST /history` 的每个请求都需要 `workspace`，必须与当前项目匹配。插件要求 Harness 确认来访者为本人。桌面端只通过进程内桥调用。

| action | 额外参数 | 用途 |
| --- | --- | --- |
| `list` | `query?` | 在标题和正文中查找，返回摘要、匹配片段、总数和不可读数量 |
| `read` | `id` | 读取一份已保存记录 |
| `save` | `sessionId` | 从当前空闲会话取得消息并保存 |
| `auto` | `sessionId, enabled` | 在当前会话的回合结束时自动保存，默认关闭 |
| `rename` | `id, title` | 标题限 1 至 80 个字符 |
| `pin` | `id, pinned` | 置顶或取消置顶 |
| `delete` | `id, confirm: true` | 删除记录并取消相应的待写入操作 |

`history` 事件只报告开关、保存时间或错误，不广播存档正文。自动保存绑定本次会话，关闭或重启后还需重新开启。Markdown 以纯文本代码块保留原消息，桌面导出通过系统选择器新建 .md 文件。引用只修改客户端草稿，仍走原有 `/prompt` 限制和花费检查。

## 花费上限

每次 Muse 会话都受一个**本地花费护栏**（`core/src/budget.rs` 与 `lib/budget.js`）约束：上限默认 **$10**，达到后自动强制停止，之后不再发起任何模型调用。护栏保证的是「最坏情况」，不是账单读数。

**自己调整上限有三个入口，效果相同（都写入同一本账本/配置校验）：**

1. **面板花费卡**（锁定或未锁定都可达）：点开「调整上限」后，预设档位 `$5 / $10 / $25 / $50 / $100` 一键切换，
   或拖动滑杆（$1–$100）+ 精确输入（任意 `0.01–100000` 美元）后点「保存上限」。面板实时显示花费/剩余/预留与当前生效值。
2. **插件配置 `capUsd`**：在 `cordis.patch.yml` 的 `muse-code` 行里填写 `config: { capUsd: 25 }`。
   填写后**每次启动以它为准**（压过账本里保存的面板值，快照里 `capSource: 'config'`）；不填则以面板保存的值为准。
   可选的 `warnRatio`（0.05–0.9，默认 0.2）决定花费栏在剩余额度低于上限多少比例时变琥珀色。改配置后重载插件生效。
3. **提高上限解锁**：锁定后把上限提高（任一入口）到「新上限大于已花费，且足以覆盖安全预留」可解除额度锁定；仍不够则保持锁定，面板显示原因。

上限永远只能由**用户**改：没有对应的聊天工具（模型不能抬高自己的花费上限），`POST /budget` 仍要求面板的那套
`content-type: application/json` + `x-muse-code: 1` 头。

- **计价来源**：Muse CLI 自带的模型价格目录（`~/.local/share/muse/model-catalog/*.json`，按 `mtimeMs` 取最新一份），每个模型有 `input` / `output` / `cached` 单价（USD / 1M tokens）、`context_limit`、`output_limit`。
- **最坏成本预留**：一次调用最多花
  `R = context_limit × max(input单价, cached单价) / 1e6 + output_limit × output单价 / 1e6`
  。指定了后台模型时，两者的预留取较大值。**每次调用完成后**（MSP `session/tokenUsage`）记录花费；只要 `已花费 + R > 上限` 就立即锁定，而不是等真的花满 $10。**不使用平均/历史成本**做预留。
- **未知模型**：目录里查不到、或该行没有 `cost` 时，用目录中**最贵**的价格计算本地成本与预留，宁可多留余量。
- 面板顶部的花费栏实时显示 `花费 / 上限`、`剩余`、进度条（剩余不足 20% 变琥珀色）、当前安全预留 `R`，以及锁定原因与解锁表单；`muse_status` 也会输出同样的花费行。

实测最坏单次成本（本机目录）：

| 模型 | input / output / cached（USD/1M） | context_limit / output_limit | 最坏单次 |
| --- | --- | --- | --- |
| `muse-spark-1.3-contributor`（默认） | 0.10 / 0.20 / 0.002 | 1,007,997 / 128,000 | **$0.1264** |
| `muse-spark-1.3` | 1.25 / 4.25 / 0.15 | 同上 | **$1.804** |
| `muse-wonder-1.0` | 4 / 20 / 0.2 | 同上 | **$6.592** |

### 锁定与解锁

锁定后（`locked=true` 已同步落盘）：

1. 尽力 `turn/interrupt`，再 `session/leave` 并结束 `muse serve` 子进程；
2. 面板开关自动关闭；`prompt`、打开开关、聊天工具（`muse_prompt` / `muse_open`）与插件启动时的开关恢复全部拒绝（重启 DSH 不会把会话拉起来）；
3. 面板出现「已触发花费上限」提示，输入框与发送按钮禁用。

解锁只有两条路，入口是面板花费栏（**没有对应的聊天工具，模型不能自己解锁**）：

- **提高上限**：点预设档位、拖滑杆后保存、或在精确输入里填新上限（`0 < cap ≤ 100000`）。只有 `已花费 + 当前预留 ≤ 新上限` 才会真正解锁，否则保持锁定（避免解锁后下一次调用立刻越界）。
- **重置花费记录**：清空本地账本并解锁，**保留当前上限**。面板用 Liquid Glass 的滑动确认（`GlassSlideToConfirm`）防误触（HTTP 侧仍对应 `confirm: true`）。

HTTP 侧：`GET /budget` 只读，`POST /budget` 接受 `{ action: 'set-cap', capUsd }` 或 `{ action: 'reset', confirm: true }`；成功后广播 `budget` + `snapshot`。

### 账本

`~/.dsh/muse-code-spend.json`（`version: 1`）。记录上限、锁定状态与每个 Muse 会话的花费估计：

```json
{
  "version": 1,
  "capUsd": 10,
  "capSource": "panel",
  "locked": false,
  "lockedCode": null,
  "lockedReason": null,
  "lockedAt": null,
  "spentUsdAtLock": null,
  "reservedUsdAtLock": null,
  "turnIds": [],
  "lastModelId": null,
  "catalogPath": null,
  "sessions": {
    "<sessionId>": { "serverUsd": 0, "localUsd": 0, "turnUsd": 0, "agentUsd": 0, "partial": false, "lastModelId": "muse-spark-1.3-contributor", "updatedAt": 0 }
  }
}
```

- v1 账本增加两个可选字段。`turnIds` 保存最近 500 组成功计费的会话 ID 和回合 ID，防止重启后重复计费。`reservedUsdAtLock` 保存锁定时的预留金额。读取旧账本时，如锁定记录缺少预留，会尝试用目录重算。无法确定预留时继续锁定。
- 会话花费 = `max(serverUsd, localUsd, turnUsd)`：服务端上报的 `cumulative.cost.usd`、按模型目录重算的累计估计、逐回合累计的估计，三者取最大以避免重复计数，再加上子代理的 `agentUsd`。
- **子代理**：`session/tokenUsage` 的累计值不含子代理，用量只出现在 `subagent`、`workflow` 和 `reminderChild` 条目上。同一条目重复上报时只计增量，已包含在上级条目中的下级子代理不重复计算。工作流子任务报告了模型时按该模型计价，其余按当前模型和其后台模型中较贵的单价估算。子代理若另选了更贵的模型，估算会偏低。上下文压缩的摘要调用没有单独计入。
- **账本损坏 → 锁定（fail-closed）**：JSON 解析失败或 `version` 不认识时，坏文件改名为 `muse-code-spend.json.corrupt-<时间戳>` 保留，插件进入锁定态（`ledger-corrupt`），绝不静默清零。
- **目录不可用 → 只拒绝、不锁定**：读不到模型目录时无法计算预留，护栏以 `catalog-missing` 拒绝新的调用（fail-closed），但保持未锁定；目录恢复后重新读取即可继续。
- 锁定原因（`lockedCode`）：`cap-reached`（已花到上限）、`safety-margin`（剩余不足以覆盖下一次最坏成本）、`ledger-corrupt`、`manual`；`catalog-missing` 只是暂停，不写锁定。

### 边界

- 护栏只管**本插件启动的** `muse serve`。你自己在终端里跑的 `muse` / `muse serve`、以及其它工具启动的 Muse 都不受这个上限约束。
- 花费是按**模型目录价格估算**的；Muse 服务端实际计费若与目录不同，估算会偏保守或偏松。服务端上报 `cost.usd` 时会一并记录（取三者最大），但不保证等于真实账单。
- 上限累计在**本机账本**里，不是 Muse 账户余额：换机器或删除账本后从零开始。

## 模型、推理档位与 API 密钥

点击右上角 **设置**，或从输入框附近的目录、模型和审批按钮直接进入对应设置。按 Esc 或点击 **完成** 返回对话。

设置区每个区块（工作区、模型、审批模式、推理档位、Meta API 密钥）都是可折叠的，默认收起，标题行右侧显示当前值（当前模型、审批模式简称、当前档位、密钥状态），点标题行展开/收起。上面的花费卡同样可整卡折叠（收起后只剩花费/剩余标题行与进度条）；锁定状态下花费卡强制展开且没有折叠开关，保证解锁入口始终看得见。沙箱警告条与待审批/提问卡不折叠。

- **模型**：按钮组列出模型目录的全部模型（`budget.models`，按最坏单次成本从低到高；没价格的行也列出，标记为按最贵价格预留），并显示当前模型的最坏单次预留。
  切换走 `POST /model`（**仅用户**）：活会话用 MSP `session/setModel` 当场切换（历史保留、下一轮起生效；老主机不支持时回退重启），未启动时只存偏好。
  偏好持久化在状态文件 `modelId`；目录之外的模型可在「自定义模型名」里手输（如 `muse-ember-1.1`——目录文件常常落后于服务端），护栏对未知模型按最贵价格预留。
  实际差别主要是钱：以本机目录计，默认的贵模型最坏单次预留可达 $6.592，而 contributor 级别只有 $0.1264——在 $10 上限下后者能跑多得多。
- **推理档位**：「默认」和八档按钮（无/极简/低/中/高/超高/最大/拉满），走 `POST /effort`（**仅用户**）。活会话用 `session/setReasoningEffort` 即时改默认（运行中的回合保持原档位）；关闭时只存偏好，
  下次启动会话后自动应用。档位只影响思考深度，不改变花费护栏的最坏情况预留（上下文/输出上限不变）。
- **Meta API 密钥**：显示当前状态（环境变量 `META_API_KEY` 已设置 / `muse auth` 已存密钥 / 未保存用账号登录），密码框粘贴保存、按钮清除。
  保存走 `POST /auth`：密钥经**子进程 stdin**交给 `muse auth set --provider meta --api-key-stdin`（不走命令行、插件不落盘存储，凭据归 Muse 的 `auth.json`）；
  清除走 `muse logout`。保存对之后启动的 Muse 会话生效。

## 沙箱排查

原测试的 Windows 主机上，`muse serve` 的 `initialize` 返回 `sandboxAvailability: "unavailable"`，Muse 的 shell 工具会失败并显示以下诊断：

```
tool failed: environment failure: sandbox enforcement unavailable:
windows_elevated setup_required: windows elevated sandbox setup has not run
```

`muse sandbox windows check` 显示各项 ready，`muse exec --yolo` 能正常执行命令——故障只出现在 serve 模式，
且 `serve --disable-sandbox` 时**不会产生任何 `approval/requested`**（已实测）：
沙箱是唯一阻断层，禁用它等于完全放行、不逐条审批。

因此插件默认 fail-closed，并在面板顶部显示琥珀色告警与补救命令（Windows）：

```
muse sandbox windows check
muse sandbox windows setup
```

非 Windows 平台上这两条是 Windows 沙箱命令，`check` 会如实报告不需要 Windows；插件只原样显示输出，不做假装。

面板里还有一个**仅用户可点**的「允许无沙箱运行（危险）」入口（滑动确认后开启）：开启后 spawn 追加 `--disable-sandbox`，
面板常驻红色告警，且不会再有审批卡。该开关没有对应的聊天工具，模型无法翻转它；值持久化在状态文件里。

## 工具

| 工具 | 作用 |
| --- | --- |
| `muse_open` | 打开开关并启动/复用会话（与点击开关等价），并让面板出现在右侧边栏 |
| `muse_prompt` | 给 Muse 发任务（`steer: true` 插入当前回合） |
| `muse_read` | 读取最近对话（用户、Muse 回复、工具调用、终端输出） |
| `muse_status` | 会话、回合、上下文用量、花费与安全预留、沙箱状态、待审批/待回答 |
| `muse_interrupt` | 打断当前回合 |

工具只读或驱动执行；`approval/decide`、`userInput/answer`、无沙箱开关都不暴露成工具。

## HTTP 路由

所有路由都挂在 `/plugins/dsh-muse-code` 下，且**只接受回环地址**（`127.0.0.1` / `::1` / `::ffff:127.0.0.1`，否则 403）。

| 方法 | 路径 | 用途 |
| --- | --- | --- |
| POST | `/sessions` | [原生会话](#原生会话)，列出、预览和确认恢复 |
| POST | `/history` | [本机记录](#本机记录)，只接受本人操作 |
| GET | `/state` | 当前快照 `{ ok, loading, busy, snapshot }` |
| GET | `/events` | SSE 推送（见下） |
| POST | `/enable` | `{ enabled, sessionId? }` 开关 |
| POST | `/prompt` | `{ text, steer?, sessionId? }` 发送任务 |
| POST | `/interrupt` | `{}` 停止当前回合 |
| POST | `/approval` | `{ approvalId, choiceId, requirementId, feedback? }`（用户） |
| POST | `/answer` | `{ userInputId, answers }`（用户，一次回答全部问题） |
| POST | `/mode` | `{ mode }` 会话内审批模式（面板的模式选择器） |
| POST | `/model` | `{ modelId }` 选择模型（面板模型区；活会话走 `session/setModel` 不重启，空字符串恢复 Muse 默认）**仅用户** |
| POST | `/workspace` | `{ path, sessionId? }`，本机目录的绝对路径或 `null`（恢复跟随 DSH）。仅面板操作。 |
| POST | `/effort` | `{ effort }` 推理档位（`none/minimal/low/medium/high/xhigh/max/ultra`，空字符串恢复 Muse 默认；活会话即时生效，关闭时只存偏好）**仅用户** |
| GET/POST | `/auth` | API 密钥状态（GET 只回存在性）与设置（POST `{action:'set',apiKey}` 经 stdin 交给 `muse auth set`）/清除（`muse logout`）**仅用户** |
| POST | `/options` | `{ disableSandbox }` **仅用户**（无工具对应） |
| GET | `/budget` | 花费护栏快照 `{ ok, budget }`（只读） |
| POST | `/budget` | `{ action: 'set-cap', capUsd }` 或 `{ action: 'reset', confirm: true }` **仅用户** |

护栏拒绝启动或发送任务时，HTTP 返回 409 和具体原因。解锁后可在侧栏重新启动会话。

SSE 事件（`data: {"type": ...}`）：

`snapshot` · `history` · `enabled` · `status` · `load` · `usage` · `budget` · `turn` · `item` · `delta` · `approval` · `approval-resolved` · `question` · `question-settled` · `prompt-ack` · `open-panel`

（`load` 是会话加载态 `session/statusChanged` 的转发；`item`/`delta` 是流式正文。未知事件类型会被面板忽略。）

### 安全要求

- 所有 **POST 必须同时带** `content-type: application/json`（缺失或不是 JSON → 415）和请求头 `x-muse-code: 1`（缺失 → 403）。
  面板是唯一的调用方，普通 HTML 表单或跨站 `fetch` 无法伪造这两个头。
- DSH 传入的调用者必须是本人（`owner`），否则 → 403。桌面版在进程内调用，不经过此检查。
- 请求带 `Origin` 头且不等于宿主自身 origin → 403。
- 请求带 `sec-fetch-site: cross-site` → 403。
- 请求体上限 64 KiB，超过 → 413。

## 已知限制

1. **恢复需要原生日志和兼容 CLI**　默认启动会新建会话，恢复需在面板中手动确认。旧 CLI 缺少稳定接口、日志已删除或权限配置不兼容时，仍可查阅和引用已保存的文字副本。
2. **一个 Muse 会话被所有 DSH 会话共享**。默认跟随打开方。在「工作区」保存手动路径后，其他聊天打开 Muse 时也使用该路径。工作区更换只允许在空闲且没有待办时进行。更换目录会开始新会话，原会话的面板历史会清空，花费账本继续累计。
3. **部分 Windows 环境下 serve 沙箱不可用**：Muse 的 shell 工具会失败，除非用户开启无沙箱模式（等于放弃逐条审批）。
4. **无沙箱模式没有审批**：`--disable-sandbox` 下 Muse 不会发出 `approval/requested`，命令直接执行。该模式由用户在面板开启。
5. **审批/回答只能由用户操作**：面板是唯一入口；聊天工具只能读取 `muse_status` 里的待办列表。
6. **实时对话与存档分开**　重连可获取本次会话快照。已保存的消息可在[本机记录](#本机记录)中回顾和引用。不会自动读取 CLI 日志或在新会话中重放原始事件。
7. **关闭标签**只收起面板，`muse serve` 仍在运行。关闭 Muse 请使用主输入框的开关。
8. **花费上限只管本插件**：插件只约束自己启动的 `muse serve`；用户在终端手动运行的 `muse`、其它工具启动的 Muse、
   以及 Muse 账户在别处产生的费用都不受影响。花费是按 Muse 模型目录价格估算的（服务端 `cost.usd` 也参与取最大值），
   与真实账单可能有偏差，详见「花费上限」。
9. **锁定后必须手动解锁**：`cap-reached` / `safety-margin` / `ledger-corrupt` 会持久化锁定，重启 DSH 也不会自动恢复；
   只有面板里的「提高上限」（预设/滑杆/精确输入/配置 `capUsd`）或「滑动重置花费记录」能解除，这是有意的 fail-closed 设计。
10. **macOS / Linux 的沙箱结论由 Muse 自己给**：`muse sandbox windows check` 是 Windows 命令，非 Windows 平台只会报告
    不适用；若 `serve` 在本机报告沙箱不可用，面板告警与无沙箱开关逻辑同 Windows，修复命令不同（面板只展示 `check` 输出）。

## 本地开发

克隆本仓库后，在 **添加插件** 里填本目录的绝对路径，或在 DSH 里让 agent 调用插件管理器：

```
plugin_manager install_bundle <本目录绝对路径>
```

### 源码和构建

- `src/client.tsx` 注册宿主插槽。`src/store.ts` 维护共享的 SSE 快照和 POST 请求。`src/panel.tsx`、`transcript.tsx`、`notices.tsx`、`settings.tsx`、`budget.tsx` 分别负责布局与输入、消息、审批及沙箱提示、设置、花费。样式在 `src/panel.css`。
- `vendor/liquid-glass/` 保留上游组件，供主输入框开关、审批和滑动确认使用。Tailwind 生成工具类，esbuild 把组件和样式一起打包。React 由 DSH 模块表提供。
- `core/Cargo.lock` 固定 Rust 依赖。构建脚本从 Cargo 的 JSON 输出中定位 Wasm，支持自定义 `CARGO_TARGET_DIR`。分发时保留 `lib/client.js` 和 `lib/muse_core.wasm`。

```bash
npm ci
npm run build                     # 仅构建侧栏
rustup target add wasm32-unknown-unknown
npm run build:core                # 仅构建 Rust 核心
npm run build:all                 # 同时构建两者
npm run package:plugin            # Windows 使用系统 tar，macOS 和 Linux 需要 zip
```

更新客户端后刷新 Harness。更新 Wasm 或 Node 代码后需要重新加载插件。

### 构建桌面应用

从仓库根目录执行。构建任务使用 Node.js 24，在目标操作系统上打包。首次打包需下载 Electron。已提交的 Wasm 可直接使用，修改 Rust 后先运行 `npm run build:core`。

```bash
npm ci --ignore-scripts
npm ci --prefix desktop --ignore-scripts
npm run build:desktop
npm run package:desktop
```

最后一步会在临时配置中启动打包后的应用，验证渲染界面、IPC、宿主与花费核心，再将安装包写入 `dist/`。此检查不会启动真实模型任务。[跨平台构建流程](../.github/workflows/desktop.yml) 分别在两种 Mac 架构、Windows x64 和 Linux x64 上运行。macOS 使用 ad-hoc 签名。

## 自检

```bash
npm test
npm run test:core
cargo fmt --manifest-path core/Cargo.toml -- --check
cargo clippy --manifest-path core/Cargo.toml --locked --all-targets -- -D warnings
```

`npm test` 直接测随包分发的 Wasm 和客户端，使用本地模拟 Muse。修改 Rust 源码后先执行 `npm run build:core`。Rust 单测运行在本机架构上。

| 测试 | 覆盖内容 |
| --- | --- |
| `test/native-sessions.test.mjs` | 原生恢复、跨项目拒绝、失败回退、并发、早到事件、历史截断和计费 |
| `test/history.test.mjs`、`test/record-format.test.mjs`、`test/desktop-export.test.mjs` | 会话隔离、窗口与容量、自动保存、搜索、引用和导出 |
| `test/desktop-host.test.mjs` | 桌面启动、工作区隔离、请求约束、CLI 重检、模拟 MSP 子进程、预算锁定和退出清理 |
| `test/core.test.mjs` | Wasm 导入、内存扩容、Unicode 与实例隔离 |
| `test/budget.test.mjs`、`test/enforcement.test.mjs` | 计价、跨重启去重、配置、账本故障、超限停机和会话切换 |
| `test/plugin-host.test.mjs` | 插件路由的访客权限、工具的执行主机声明、默认目录与 DSH 版本范围 |
| `test/session.test.mjs`、`test/msp-launch.test.mjs` | 消息增量、回合结束、待办回补和多平台启动参数 |
| `test/panel-render.test.mjs`、`test/verify-client.mjs` | 插件注册、请求、输入法、重复提交、代码显示、设置、审批、锁定与解锁 |

### 真实 CLI 离线验收

安装 Muse CLI 1.5.5 后执行 `npm run test:resume`。命令在独立进程和临时用户目录中运行两个测试。测试一用 Echo 在应用外创建持久化会话，关闭原进程后两次从桌面宿主恢复，核对原 ID 和两轮消息。测试二用真实 CLI 的 Meta 提供方连接仅监听回环地址的模拟 Responses 服务，核对模型输入的角色顺序和原始文本，及回合前后的本机账本。两项都不需要真实密钥或付费模型。

另外还有一个**需要 DSH 正在运行**的端到端脚本（走面板自己的 GET `/state`、SSE `/events`、POST `/prompt` 三条通道，
发出一个真实回合并核对流式增量与最终文本）：`test/panel-transport.mjs`。它会真实调用 Muse（产生费用），只应在验收时手动跑。

```powershell
& $node test\panel-transport.mjs
```

提交 PR 时，[自动测试](../.github/workflows/test.yml) 运行 `npm test` 和 Rust 格式、Clippy、单元测试，并确认 `lib/client.js` 与源码一致。真实 CLI 离线验收和需要登录的端到端脚本单独运行。

## 依赖

- DeepSeek Harness 0.3.0-rc.1 至 0.4.x（仅插件版）。
- 运行时：`@deepseek-ai/schemastery`（`Config` schema，安装插件时自动装）。
- 仅构建客户端时：`esbuild` + Tailwind CSS v4 + `@ui-sdk/core` / `@ui-sdk/react`（Liquid Glass 组件的精确 beta `0.1.0-beta.13`，打进 `lib/client.js`）。
- 本机已安装 Muse Code CLI（`muse --version` 可用）且已登录。
- 基础对话需要 Muse Code 1.4.11 及以上。原生恢复推荐 1.5.5 或兼容的更新版本（MSP **schema v1**）。插件只依赖 schema v1 的方法名与字段（`initialize` / `session/start` /
  `turn/start` / `approval/decide` / `userInput/answer` / 视图通知），**不校验**二进制或 schema 的 fingerprint；
  Muse 升级只要仍提供 schema v1，插件无需跟着改。
- Muse 自带的模型价格目录 `~/.local/share/muse/model-catalog/*.json`（Muse CLI 安装后即有）。目录缺失时插件仍可运行，
  但花费护栏会以 `catalog-missing` 拒绝发起新调用（fail-closed）；提供目录并重载插件后恢复。
- 花费账本 `~/.dsh/muse-code-spend.json` 由插件自动创建；损坏时会被改名为 `*.corrupt-<时间戳>` 并进入锁定态，
  需要用户在面板里重置。
