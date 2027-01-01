<p align="center">
  <img src="icon.svg" width="76" alt="Muse Code">
</p>

<h1 align="center">Muse Code</h1>

<p align="center">
  <a href="https://github.com/FelixJiashengFu/light-muse-code#start-of-content" title="打开仓库后，点击右上角的 Star"><img src="https://raw.githubusercontent.com/FelixJiashengFu/light-muse-code/main/.github/star-zh.svg" width="182" height="36" alt="在 GitHub 点星 · light-muse-code"></a><br>
  如果 Muse Code 帮到了你，欢迎点亮仓库右上角的 <strong>Star</strong>。
</p>

<p align="center">
  <strong>在独立桌面应用、DeepSeek Harness 侧栏或 Antigravity 中使用 Muse Code CLI</strong><br>
  打开本地项目，恢复原有 Muse 会话，审阅命令并管理花费。
</p>

<p align="center">
  <a href="#下载">下载 / 安装 v0.8.1</a> ·
  <a href="#在-antigravity-中使用">Antigravity 插件</a> ·
  <a href="docs/user-guide.md">中文使用说明书</a> ·
  <a href="docs/reference.md">技术参考</a> ·
  <a href="https://github.com/FelixJiashengFu/light-muse-code/releases/latest">最新发布</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/native-dark.png">
    <img src="docs/images/native-light.png" width="960" alt="桌面版的 Muse 会话列表、消息预览与恢复入口">
  </picture>
</p>

独立桌面版自带 Electron 运行环境和 Rust/Wasm 核心，**无需安装 DeepSeek Harness、Node.js 或 Rust**。依然需要在本机安装并登录 [Muse Code CLI](https://muse.meta.ai/)。这是一个社区开发的客户端。

**v0.8.1** 在插件会话面板顶部和独立桌面版左侧栏增加了 GitHub Star 入口。点击后打开项目仓库，由你在 GitHub 上确认是否点星。

**v0.8.0 全面增强并原生适配 Antigravity。** 新增 SEP-1865 MCP App 插件（支持侧栏面板与全屏工作台、`open_muse_code` 与 `muse_*` 工具、文件跳转、回复双向引用）、安全 Markdown 排版（标题/列表/引用/表格/长代码折叠）、斜杠快捷命令与输入历史、最近项目一键切换、CLI 诊断、模型上下文/缓存价格/推理档位提示、花费会话排行与价格目录重载。[查看 Antigravity 接入说明](#在-antigravity-中使用)

**v0.7.0 支持原生恢复。** 重新打开项目后，点 **恢复会话**，或进入 **记录 → Muse 会话**，选择曾经的对话并确认。后续任务沿用原会话 ID 和 Muse 保留的上下文。无需事先在客户端保存副本。[查看恢复步骤](docs/user-guide.md#恢复原生会话)

## 下载

| 平台 | 安装包 | 如何打开 |
| --- | --- | --- |
| **Antigravity 插件** | [下载 v0.8.1 插件 ZIP](https://github.com/FelixJiashengFu/light-muse-code/releases/download/v0.8.1/light-muse-code-antigravity-v0.8.1.zip) | 解压到 `~/.gemini/config/plugins/light-muse-code/`，或源码运行 `npm run build:mcp-app && npm run sync:antigravity` |
| **DeepSeek Harness** | [下载 v0.8.1 插件 ZIP](https://github.com/FelixJiashengFu/light-muse-code/releases/download/v0.8.1/dsh-muse-code-v0.8.1.zip) | 解压后在 [Harness 中添加插件](#在-harness-中使用) |
| **macOS · Apple 芯片** | [下载 v0.8.1 arm64 ZIP](https://github.com/FelixJiashengFu/light-muse-code/releases/download/v0.8.1/Muse-Code-v0.8.1-macOS-arm64.zip) | 解压后将 Muse Code.app 拖到“应用程序” |
| **macOS · Intel** | [下载 v0.8.1 x64 ZIP](https://github.com/FelixJiashengFu/light-muse-code/releases/download/v0.8.1/Muse-Code-v0.8.1-macOS-x64.zip) | 解压后将 Muse Code.app 拖到“应用程序” |
| **Windows · x64** | [下载 v0.8.1 ZIP](https://github.com/FelixJiashengFu/light-muse-code/releases/download/v0.8.1/Muse-Code-v0.8.1-Windows-x64.zip) | 完整解压后运行 `Muse Code.exe` |
| **Linux · x64** | [下载 v0.8.1 tar.gz](https://github.com/FelixJiashengFu/light-muse-code/releases/download/v0.8.1/Muse-Code-v0.8.1-Linux-x64.tar.gz) | 解压后运行 `muse-code` |

> [!IMPORTANT]
> v0.8.1 桌面包和插件可从[本项目发布页](https://github.com/FelixJiashengFu/light-muse-code/releases/tag/v0.8.1)下载，请核对 [SHA-256 校验值](https://github.com/FelixJiashengFu/light-muse-code/releases/download/v0.8.1/SHA256SUMS.txt)。桌面包的 macOS 版本采用 ad-hoc 签名，Windows 版本未做发布者签名，系统可能提示确认。

## 在 Antigravity 中使用

`light-muse-code` 现提供原生 Antigravity 插件与 SEP-1865 MCP App（复用共享 `lib/embedded-host.js` 与 Rust/Wasm 核心）：

- **双入口**：侧栏面板（`aux_pane`，`hideFloatingComposer: true`）与左侧边栏全屏工作台（`global`，含左侧项目/最近项目/视图/花费/CLI 状态栏）。
- **双向联动**：在 Muse 回复上可一键 **引用** 到草稿、**引用到对话**（`updateModelContext`）或 **发给 Antigravity**（`sendMessage`），行内代码里的项目文件路径可直接在侧栏打开（`fileView`）。
- **实时流式**：通过单通道长轮询 `mc_poll_events` 推送增量与审批/花费事件，主题变量自动跟随 Antigravity 亮/暗模式。
- **安全边界**：模型可调用 `open_muse_code`、`muse_open`、`muse_status`、`muse_prompt`、`muse_read`（支持 `waitMs` 等待完成或待办）、`muse_interrupt`、`muse_sessions`；审批、提问、花费上限/重置、API 密钥和无沙箱模式仅限面板内由本人操作。

```bash
npm ci
npm run build:all
npm ci --prefix adapters/mcp-app
npm run build:mcp-app
npm run sync:antigravity   # 同步到 ~/.gemini/config/plugins/light-muse-code/
```

## 启动桌面版

1. 在终端运行 `muse --version`，基础对话要求 **1.4.11 或以上**。原生恢复建议使用经过验证的 **1.5.5** 或支持相同稳定协议的更新版本。首次登录运行 `muse login`，按照浏览器提示完成确认。
2. 打开应用，点 **选择项目文件夹**。左侧会显示完整路径。请只选择你信任的项目，Muse 可以读写文件并按审批设置执行命令。
3. 接着原任务做时点 **恢复会话**。开始新任务时，在 **设置 → 模型** 选模型，点 **启动 Muse**。等状态变成 **空闲** 再输入任务。

**试试 Ember 1.1**　选择 `muse-ember-1.1`，如果目录中没有，可以输入完整名称并点 **使用自定义**。模型访问取决于你的账号。[查看真实测试和示例提示词](docs/user-guide.md#第一次发送任务)

| 选好项目，再启动会话 | 核对花费与安全预留 |
| --- | --- |
| <img src="docs/images/desktop-project.png" alt="启动前确认项目目录" width="510"> | <img src="docs/images/desktop-budget.png" alt="桌面版的花费管理窗口" width="510"> |

### 会话记录

| 入口 | 适合做什么 | 数据来源 |
| --- | --- | --- |
| **Muse 会话** | 继续原任务，保留会话 ID、原有上下文和可恢复的待办 | 本机 Muse CLI 的持久化日志 |
| **本机副本** | 断开 CLI 后查阅正文、导出 Markdown 或选取消息引用 | 本客户端曾主动保存的文字副本 |

已有 v0.6.0 副本时，点 **查找原会话**。客户端用原会话编号的摘要核对日志。若日志已被删除，仍可阅读和引用副本。恢复失败时不会自动创建新会话或重发旧问题。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/records-dark.png">
  <img src="docs/images/records-light.png" alt="按项目回顾对话，选中一条 Muse 回复后可以导出或引用到草稿" width="960">
</picture>

桌面版与插件版各自保存本机副本。只收录你和 Muse 的消息正文，工具输出、推理、审批卡和设置不会进入存档。记录以明文保存在本机，分享前请检查内容。**引用不会自动发送，也不会恢复旧会话的工具状态。**

### 日常操作

- **起草任务**　新会话可从「了解项目结构」「审查当前改动」「补充单元测试」开始。快捷任务只填入草稿。按 Enter 发送，Shift + Enter 换行。
- **跟进工作**　运行中点 **补充** 可插入新要求。点 **停止** 打断本轮。可以展开工具输出，复制整条回复或单段代码。
- **处理待办**　检查审批卡里的命令和目标，选择允许或拒绝。收到多项提问时，逐项回答后一起提交。[审批模式说明](docs/user-guide.md#审批与提问)
- **切换项目**　等当前回合结束并处理待办，再点 **切换项目**。切换会新建会话，请先在 **记录** 中保存需要的消息。
- **切换模型**　点输入区的模型名，查看单次预留和可用选项。右上角 **设置** 还可调整推理档位和登录凭据。按 Esc 返回会话并保留草稿。

## 在 Harness 中使用

> [!NOTE]
> v0.8.1 插件支持 DeepSeek Harness **0.3.0-rc.1 至 0.4.x**。更旧的 Harness 请使用 [v0.4.0 插件](https://github.com/FelixJiashengFu/light-muse-code/releases/download/v0.4.0/dsh-muse-code-v0.4.0.zip)。

可从 [npm](https://www.npmjs.com/package/dsh-muse-code) 安装或更新，完成后重启 DeepSeek Harness。

```bash
dsh plugin --profile desktop add dsh-muse-code@latest --ignore-scripts
```

也可以使用上方的插件 ZIP。解压后在 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 打开 **插件 → 添加插件**，填入包含 `package.json` 和 `cordis.patch.yml` 的目录绝对路径。安装后点 **立即启用**。

<img src="docs/images/muse-toggle.png" alt="聊天输入框左侧的 Muse 开关" width="510">

点击主聊天输入框左侧的 **Muse** 打开侧栏。开关关闭时，点旁边的时钟按钮可查看本机副本或恢复原会话。关闭标签只收起面板，要结束会话请关闭 **Muse** 开关。默认跟随打开方的项目目录，也可以固定到另一工作区。[查看安装与工作区图解](docs/user-guide.md#插件版入门)

| 聊天工具 | 用途 |
| --- | --- |
| `muse_open` | 打开或复用插件会话并显示侧栏 |
| `muse_prompt` | 提交任务，或用 `steer: true` 补充当前回合的要求 |
| `muse_read` | 读取最近对话和工具输出 |
| `muse_status` | 查看模型、工作区、花费、沙箱和待办 |
| `muse_interrupt` | 停止当前回合 |

这些工具与侧栏共用同一个插件会话。原生恢复必须由本人在面板确认。恢复后主聊天工具可以读取并继续该会话。审批和提问需要本人在面板处理。[可复制的主聊天指令](docs/user-guide.md#在主聊天里调用-muse)

## 花费与会话

**桌面版与插件版各有独立的会话和账本，默认上限各为 10 美元。** 两个上限分别计算。它们可能使用同一个 Muse 账号，终端中另行启动的 Muse 不受这两个上限约束。

点桌面版左下角的 **管理**，或展开插件顶部的花费栏。可以选预设，也可手填金额后点 **保存上限**。若剩余额度不足以覆盖下一次调用的安全预留，会话会停止。重置只清空本地记录，已产生的费用仍以服务端账单为准。

[为什么还有余额却被锁定](docs/user-guide.md#还有余额却被锁定) · [定价与账本格式](docs/reference.md#花费上限) · [常见问题](docs/user-guide.md#排查问题) · [沙箱排查](docs/reference.md#沙箱排查)

## 验证与开发

**v0.8.1** 的[桌面构建](https://github.com/FelixJiashengFu/light-muse-code/actions/workflows/desktop.yml)在 Windows、Linux、macOS arm64 和 macOS x64 上检查启动流程、桌面版的 Star 入口和本地桥接接口。检查使用隔离的本地环境，无需调用付费模型。

**v0.8.0**　在 macOS (Apple Silicon) 上完成全量本地验证：Rust `fmt --check`、`clippy -D warnings`、16 项 `cargo test` 及 Wasm 重建通过；`npm run build` 生成可复现 `lib/client.js`（391.2 KiB）；`npm test` 104 项全部通过（含 31 项面板渲染与新增 Markdown/诊断/最近项目测试），`verify-client` 26 项通过；`npm run test:mcp-app` 3 项端到端测试全部通过（握手、单文件 UI、安全边界、并发长轮询即时唤醒、`$9.99` 超限停机锁定与退出零残留）；`npm run test:resume` 用真实 Muse Code CLI 1.5.5（离线 Echo + 回环 Responses）2 项通过，未发起付费请求。已在 Antigravity 实时发现并加载 `light-muse-code` 插件及 `light-muse-code_muse` MCP 服务。受本机内盘空间（约 482 MiB 可用）及 GitHub Actions 账单限制影响，v0.8.0 暂未打包新的独立桌面安装包。[技术参考](docs/reference.md#080-的改动)

**v0.7.0**　在 Windows 上用真实 Muse Code CLI 1.5.5 做了两项独立验证。第一项在原进程退出后两次恢复同一 ID，检查两轮消息。第二项使用本机模拟的 Responses 服务，核对重启后的模型请求中按顺序带有旧问题、旧回答和新问题。另用 v0.6.0 创建会话，再以 v0.7.0 从副本定位并恢复，核对了账本增量。未调用付费模型。

Windows 桌面版、Harness 0.3.0-rc.1 和 0.4.0-rc.1 的界面测试使用真实 CLI 的离线 Echo 模式，覆盖预览、取消、会话切换和草稿保留。Windows 和 WSL 2 Ubuntu 下的桌面包已验证启动。两种 Mac 包由 Linux 交叉构建，未在 macOS 实机验证或经 Apple 公证。[技术参考](docs/reference.md#070-的改动)

<details>
<summary>早期版本的验证记录</summary>

**v0.6.0**　在 Windows 的 DeepSeek Harness 0.3.0-rc.1 和 0.4.0-rc.1 中验证了插件加载、对话、保存、搜索、导出和引用。桌面版使用独立测试目录验证了重开记录、切换项目、置顶、改名和删除。交互测试使用模拟 Muse。本机真实 Muse CLI 1.5.5 已完成 MSP 握手，未发送付费任务。

Windows x64 在本机通过启动检查，Linux x64 在 WSL 2 的 Ubuntu 中通过启动检查。两种 macOS 包由 Linux 交叉构建，只完成文件、架构和临时签名内容检查，未在 Mac 上运行或通过 Apple 公证。[详细说明](docs/reference.md#060-的改动)


**v0.5.0**　在真实的 DeepSeek Harness 0.3.0-rc.4、0.3.0-rc.5 和 0.4.0-alpha.1 中检查了安装、开关、面板对话、聊天工具、推理档位和花费记录。测试使用模拟的 Muse 和模型服务，协议字段对照 Muse Code SDK 1.5.5 的类型定义。另在 Mac 上用脚本调用本版代码，接入真实的 Muse Code 1.5.5 和 `muse-spark-1.3` 完成了一条文字消息，后台提醒的花费已计入上限。真实 Muse 下的桌面窗口、Harness 内使用、审批、工具调用和其他模型尚未测试。macOS（arm64、x64）、Windows 和 Linux 桌面包通过了启动检查，其中 macOS x64 包在 Apple 芯片 Mac 上经 Rosetta 2 运行，未在 Intel Mac 上试过。[改动说明](docs/reference.md#050-的改动)

v0.4.0 已在 [四个平台的构建任务](https://github.com/FelixJiashengFu/dsh-muse-code/actions/runs/48936459821) 中完成自动测试、打包与启动检查。Apple Silicon Mac 另用 Muse CLI 1.4.28 和 `muse-ember-1.1` 完成了真实问答。首页截图在实际应用中使用演示数据拍摄。

</details>

<details>
<summary>从源码构建桌面版或插件</summary>

使用 Node.js 24，在仓库根目录执行。仓库已包含编译好的 Rust 核心。

```bash
npm ci
npm run build
npm test
npm run package:plugin
```

装有原生 Muse CLI 1.5.5 时，可另运行 `npm run test:resume`。它在临时目录内验证两次冷启动恢复和模型请求的上下文，使用离线 Echo 与回环测试服务。

在目标系统上构建桌面版。安装包会写入 `dist/`。

```bash
npm ci --prefix desktop --ignore-scripts
npm run build:desktop
npm run package:desktop
```

修改 `core/src/` 后，请先用支持 Rust 2024 的稳定工具链重建 Wasm。

```bash
rustup target add wasm32-unknown-unknown
npm run build:core
npm run test:core
npm test
```

</details>

[架构与开发说明](docs/reference.md) · [Liquid Glass 组件来源](vendor/liquid-glass/README.md) · [报告问题](https://github.com/FelixJiashengFu/light-muse-code/issues) · [MIT 许可证](LICENSE)
