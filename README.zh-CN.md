# Awesome Coding Agents [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

<p align="center"><img src="assets/banner.svg" alt="Awesome Coding Agents" width="100%"></p>

[English](README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Português (Brasil)](README.pt-BR.md) · [Türkçe](README.tr.md) · **简体中文**

> AI 编程智能体横向对比：终端智能体、编辑器智能体和云端智能体，以及可跨智能体使用的工具。

信息来自各智能体的官方文档，核对日期为 2026-12-03。Star 数和最近更新日期每天刷新（上次：2026-12-14）。MCP ✓ 表示官方文档写明支持 MCP；— 表示文档未提及。

本 README 译自英文 README，内容与英文版一致。

## 目录

- [快速推荐](#快速推荐)
- [终端智能体](#终端智能体)
- [编辑器与桌面智能体](#编辑器与桌面智能体)
- [云端智能体](#云端智能体)
- [安装](#安装)
- [可跨智能体使用的工具](#可跨智能体使用的工具)
  - [并行运行多个智能体](#并行运行多个智能体)
  - [记忆与代码库上下文](#记忆与代码库上下文)
  - [技能、子智能体与插件](#技能子智能体与插件)
  - [安全](#安全)
  - [标准](#标准)
- [已更名、合并或停止维护](#已更名合并或停止维护)

## 快速推荐

| 需求        | 推荐                                                                                                    |
| --------- | ----------------------------------------------------------------------------------------------------- |
| 免费，无需订阅   | Janus（仅免费模型）、Junie CLI（免费 Junie Lite 模型，优惠截至 2026 年 12 月 31 日）、Antigravity CLI（免费套餐）、Zed（使用自己的密钥时免费）。 |
| 开源，自带密钥   | OpenCode、goose、Codewhale、Cline、Kilo Code。                                                             |
| 本地模型      | Aider、goose、Codewhale、Cline、Kilo Code。                                                                |
| 使用已付费的订阅  | Claude Code（Claude）、Codex CLI（ChatGPT）、Copilot CLI（Copilot）、Kimi Code CLI（Kimi）、Qwen Code（Qwen）。      |
| 离开时也能继续工作 | Claude Code on the web、Codex cloud、Copilot cloud agent、Devin、Jules。                                   |
| 同时运行多个智能体 | 见 *并行运行多个智能体*。                                                                                        |

## 终端智能体

| 智能体                                                                                 | 主要特点                                                         | 模型                                                                         | MCP | 价格                                                  | 许可证         |                                                             ★ | 更新         |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------- | :-: | --------------------------------------------------- | ----------- | ------------------------------------------------------------: | ---------- |
| [Aider](https://aider.chat/)                                                        | 为整个代码库建立映射，并将每次改动自动提交到 git。                                  | 几乎所有 LLM，包括本地模型                                                            |  —  | 免费，开源                                               | Apache-2.0  |                      [50k](https://github.com/Aider-AI/aider) | 2026-05-22 |
| [Amp](https://ampcode.com/)                                                         | 每个线程可以在独立的云端机器（orb）中运行。                                      | 多家实验室的前沿模型，或你自己的 ChatGPT 或 Claude 订阅                                       |  ✓  | 使用自己的订阅或密钥时免费；Individual $20/月                      | Closed      |                                                             — | —          |
| [Antigravity CLI](https://antigravity.google/docs/overview?tab=cli)                 | Google 的终端客户端（`agy`），与 Antigravity 应用使用同一引擎。                 | Gemini 4 和 3.x、Claude Sonnet 5.5 和 Opus 5.5                                |  ✓  | 免费套餐；Google AI 套餐提供更多额度                             | Closed      | [3.7k](https://github.com/google-antigravity/antigravity-cli) | 2026-12-12 |
| [Auggie](https://docs.augmentcode.com/cli/overview)                                 | Augment 基于上下文引擎的终端智能体，提供用于 CI 的 print 模式。                    | Claude、GPT、Gemini、Grok、DeepSeek、Kimi、GLM                                   |  ✓  | Standard $20/月；Business $100/月                      | Not stated  |                  [298](https://github.com/augmentcode/auggie) | 2026-12-14 |
| [Claude Code](https://code.claude.com/docs/en/overview)                             | 支持插件、技能、子智能体和 hooks；会读取 AGENTS.md。                           | Claude；CLI 和 IDE 中可使用第三方提供商                                                |  ✓  | Claude 订阅或 Anthropic Console 账户                     | Closed      |             [159k](https://github.com/anthropics/claude-code) | 2026-12-14 |
| [Codewhale](https://codewhale.net/)                                                 | 用 Rust 编写的智能体，无需账户，可将工作拆分给多个子智能体。                            | 通过 50 条提供商路由使用 105 个模型，另支持本地运行器                                            |  ✓  | 免费；自带密钥或本地模型                                        | MIT         |              [41k](https://github.com/codewhale-hq/Codewhale) | 2026-12-14 |
| [Codex CLI](https://github.com/openai/codex)                                        | OpenAI 的本地智能体；支持技能和 AGENTS.md。                               | OpenAI，通过 ChatGPT 套餐或 API 密钥                                               |  ✓  | ChatGPT Plus、Pro、Business、Edu 或 Enterprise，或 API 密钥 | Apache-2.0  |                                                          138k | 2026-12-14 |
| [Command Code](https://commandcode.ai/)                                             | 专为开放模型设计，可修复工具调用。                                            | Anthropic、OpenAI、Google、xAI、DeepSeek、Qwen、Kimi、GLM 等                       |  ✓  | $1/月起                                               | Not stated  |         [4.3k](https://github.com/CommandCodeAI/command-code) | 2026-11-27 |
| [Copilot CLI](https://docs.github.com/en/copilot/concepts/agents/about-copilot-cli) | GitHub 的终端智能体；会读取 AGENTS.md、CLAUDE.md 和 GEMINI.md。           | Copilot 模型；你自己的 OpenAI、Azure、Anthropic 或兼容端点                               |  ✓  | Copilot 订阅                                          | Closed      |                  [12k](https://github.com/github/copilot-cli) | 2026-12-14 |
| [Crush](https://crush.charm.land/)                                                  | Charm 推出的单文件智能体，支持 LSP，可在所有主流操作系统上运行。                        | 任何兼容 OpenAI 或 Anthropic 的 API                                              |  ✓  | 自带密钥                                                | FSL-1.1-MIT |                 [30k](https://github.com/charmbracelet/crush) | 2026-12-14 |
| [DeepSeek Harness](https://deepseek.com/harness)                                    | 开发者预览版，包括 UI 在内的一切都是插件。                                      | DeepSeek；其他兼容 OpenAI 的端点                                                   |  —  | 免费；需 DeepSeek API 密钥                                | MIT         |       [295k](https://github.com/deepseek-ai/deepseek-harness) | 2026-12-14 |
| [Droid](https://docs.factory.com/)                                                  | Factory 的智能体，提供可持久运行的云端机器处理后台任务。                             | 多个提供商                                                                      |  ✓  | 使用自己的模型时免费；Pro $20/月                                | Closed      |                                                             — | —          |
| [FuXi](https://github.com/fuxicodex/Fuxi)                                           | 单个 Go 二进制文件，支持按成本路由和提供商故障切换。                                 | FuXi 托管的模型或你自己的密钥                                                          |  ✓  | 需要账户                                                | Closed      |                                                          3.2k | 2026-11-24 |
| [Gemini CLI](https://geminicli.com/)                                                | 自 2026 年 6 月 18 日起，免费用户和 Google One 用户改用 Antigravity CLI。    | Gemini                                                                     |  ✓  | 付费 Google AI 套餐或 API 密钥                             | Apache-2.0  |           [110k](https://github.com/google-gemini/gemini-cli) | 2026-12-14 |
| [Gonka Code](https://github.com/mustafa8907-png/gonka-code)                         | Coding agent powered by the Gonka decentralized GPU network. | Gonka brokers (BYOK), Anthropic, OpenAI, Gemini, any OpenAI-compatible API |  —  | Free; pay your model provider                       | MIT         |                                                             1 | 2026-12-15 |
| [goose](https://goose-docs.ai/)                                                     | 通用智能体，支持 YAML recipe 和 70 多个 MCP 扩展。                         | 85 个以上提供商，包括本地模型                                                           |  ✓  | 免费；向模型提供商付费                                         | Apache-2.0  |                    [58k](https://github.com/aaif-goose/goose) | 2026-12-14 |
| [Grok CLI](https://github.com/superagent-ai/grok-cli)                               | 社区项目，并非 xAI 出品；支持技能、子智能体和 hooks。                             | xAI Grok API                                                               |  ✓  | 免费；需 xAI API 密钥                                     | MIT         |                                                          3.5k | 2026-07-06 |
| [Janus](https://github.com/janus-sh/Janus)                                          | 基于 pi 构建；将每个请求路由到当前可用的最佳免费模型。                                | 通过 OpenRouter、Gemini 和 Groq 使用免费模型                                         |  —  | 免费                                                  | MIT         |                                                          6.6k | 2026-11-26 |
| [jcode](https://jcode.sh/)                                                          | Rust 编写的 harness，可用较少内存并行运行大量智能体。                            | Claude 和 GPT 模型                                                            |  —  | $10/月起，含 $40 额度                                     | MIT         |                      [23k](https://github.com/1jehuang/jcode) | 2026-12-14 |
| [Junie CLI](https://junie.jetbrains.com/)                                           | 显示每次会话的费用。                                                   | 免费的 Junie Lite、自己的密钥或 JetBrains AI 额度                                      |  —  | 拥有 JetBrains 账户即可免费使用（优惠截至 2026 年 12 月 31 日）        | Closed      |                                                             — | —          |
| [Kimi Code CLI](https://www.kimi.com/code/docs/en/)                                 | 取代已归档的 Python 版 Kimi CLI。                                    | Kimi K3 和 K3.1                                                             |  ✓  | Kimi 会员                                             | MIT         |               [8.4k](https://github.com/MoonshotAI/kimi-code) | 2026-12-14 |
| [Mistral Vibe](https://docs.mistral.ai/vibe/code/overview)                          | 执行有风险的操作前会先询问。                                               | Mistral；离线模型                                                               |  ✓  | 包含在 Mistral 套餐中，受套餐限额约束                             | Apache-2.0  |             [5.6k](https://github.com/mistralai/mistral-vibe) | 2026-12-11 |
| [Open Interpreter](https://github.com/openinterpreter/openinterpreter)              | 针对低成本模型优化的 Rust 智能体；可模拟其他智能体的 harness。                       | 开放模型；任何兼容 OpenAI 的提供商                                                      |  ✓  | 免费；自带密钥                                             | Apache-2.0  |                                                           69k | 2026-12-14 |
| [OpenCode](https://opencode.ai/docs)                                                | 开源智能体，支持插件和自定义命令。                                            | 通过 /connect 接入多个提供商                                                        |  ✓  | 免费；可选 OpenCode Go $10/月                             | MIT         |                 [233k](https://github.com/anomalyco/opencode) | 2026-12-14 |
| [pi](https://github.com/earendil-works/pi)                                          | 极简 harness；有意不提供子智能体和计划模式。                                   | OpenAI、Anthropic、Google 等                                                  |  —  | 免费；订阅或 API 密钥                                       | MIT         |                                                          127k | 2026-12-14 |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/overview)              | 支持技能、子智能体和 hooks。                                            | Qwen、DeepSeek、MiniMax、Z.AI、Kimi、OpenRouter、自定义                             |  ✓  | Qwen Plus 或 Pro 订阅，或 API 密钥                         | Apache-2.0  |                    [31k](https://github.com/QwenLM/qwen-code) | 2026-12-14 |
| [Warp](https://warp.dev/agent-cli)                                                  | 智能体 CLI，外加本地和云端子智能体。                                         | OpenAI、Anthropic、Google、xAI、开放模型；自己的密钥                                     |  ✓  | 使用自己的密钥可用免费套餐；另有付费套餐                                | AGPL-3.0    |                     [66k](https://github.com/warpdotdev/warp) | 2026-12-14 |

<details>
<summary>各智能体的其他运行环境</summary>

| 智能体              | 其他运行环境                                |
| ---------------- | ------------------------------------- |
| Aider            | IDE 监听模式、浏览器                          |
| Amp              | Web、桌面和移动应用，云端 orb                    |
| Antigravity CLI  | 桌面应用、IDE 扩展、远程智能体                     |
| Auggie           | GitHub Actions                        |
| Claude Code      | VS Code、JetBrains、桌面、Web、Slack        |
| Codewhale        | 浏览器客户端、桌面应用                           |
| Codex CLI        | IDE 扩展、桌面应用、Codex Web                 |
| Command Code     | 桌面应用、云端沙箱、IDE 扩展                      |
| Copilot CLI      | 云端会话、用于编辑器的 ACP                       |
| DeepSeek Harness | 桌面应用、Web UI                           |
| Droid            | 桌面、Web、移动端、Slack、Jira、CI              |
| Gemini CLI       | IDE 集成                                |
| Gonka Code       | Also ships gonka-cli (stdin/stdout)   |
| goose            | 桌面应用、用于编辑器的 ACP                       |
| Grok CLI         | Telegram 远程控制                         |
| jcode            | 桌面和 iPhone 测试版、云端会话                   |
| Junie CLI        | JetBrains IDE、GitHub Action、GitLab CI |
| Kimi Code CLI    | 桌面应用、VS Code、Web                      |
| Mistral Vibe     | VS Code、Web、桌面                        |
| Open Interpreter | 用于编辑器的 ACP                            |
| OpenCode         | 桌面应用、Web                              |
| pi               | SDK、RPC 模式                            |
| Qwen Code        | VS Code（测试版）、Zed、JetBrains            |
| Warp             | Warp 终端、云端智能体                         |

</details>

## 编辑器与桌面智能体

| 智能体                                                                  | 主要特点                                              | 模型                                           | MCP | 价格                              | 许可证         |                                                ★ | 更新         |
| -------------------------------------------------------------------- | ------------------------------------------------- | -------------------------------------------- | :-: | ------------------------------- | ----------- | -----------------------------------------------: | ---------- |
| [Cline](https://cline.bot/)                                          | 每个操作都需要你批准。                                       | Claude、GPT、Gemini、本地模型、任何兼容 OpenAI 的模型       |  ✓  | 免费；为推理付费或自带密钥；ClinePass $9.99/月 | Apache-2.0  |            [72k](https://github.com/cline/cline) | 2026-12-13 |
| Devin Desktop (formerly Windsurf)                                    | 管理本地和云端智能体的控制中心。                                  | 组合使用多种前沿模型                                   |  ✓  | 免费；Pro $20/月                    | Closed      |                                                — | —          |
| [Grok Build (formerly Cursor)](https://docs.grok.com/build/overview) | Cursor 的智能体，在 Cursor 并入 SpaceX 后更名。               | OpenAI、Anthropic、Gemini、SpaceXAI 和 Cursor 模型 |  ✓  | 基于额度的套餐                         | Closed      |                                                — | —          |
| [Kilo Code](https://kilo.ai/)                                        | 其 CLI 是 OpenCode 的分支。                             | 500 多个模型、自己的密钥、本地模型                          |  ✓  | 按提供商价格计费，不加价                    | MIT         |      [28k](https://github.com/Kilo-Org/kilocode) | 2026-12-14 |
| [Kiro](https://kiro.dev/)                                            | 规格驱动：spec、steering 和 hooks 都放在同一个 .kiro/ 文件夹中。    | Claude、GPT、DeepSeek、Qwen 或 Auto              |  ✓  | 免费，50 额度；Pro $20/月              | Closed      |       [4.5k](https://github.com/kirodotdev/Kiro) | 2026-12-08 |
| [Zed](https://zed.dev/docs/ai)                                       | 原生编辑器，可并行运行多个智能体线程。                               | Zed 托管模型、自己的密钥、订阅、本地模型                       |  ✓  | 使用自己的密钥时免费；Pro $10/月            | Open source |     [97k](https://github.com/zed-industries/zed) | 2026-12-14 |
| [Zoo Code](https://www.zoocode.dev)                                  | Roo Code 的社区延续版，提供 Code、Architect、Ask 和 Debug 模式。 | Claude、GPT、Gemini、Kimi、GLM、Grok、MiniMax 等    |  ✓  | 未说明                             | Apache-2.0  | [2.2k](https://github.com/Zoo-Code-Org/Zoo-Code) | 2026-12-14 |

## 云端智能体

| 智能体                                                                                                       | 主要特点                                             | 模型                              | MCP | 价格                                          | 许可证    |                                             ★ | 更新         |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ------------------------------- | :-: | ------------------------------------------- | ------ | --------------------------------------------: | ---------- |
| [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web)                          | 在云端虚拟机中运行的 Claude Code 会话，可持续运行并创建 pull request。 | Claude                          |  ✓  | Pro、Max、Ultra、Team 或 Enterprise 套餐；虚拟机不额外收费 | Closed |                                             — | —          |
| [Codex cloud](https://learn.chatgpt.com/codex/cloud)                                                      | 在云端工作区中运行 Codex 任务，并审查 pull request。             | OpenAI                          |  —  | 包含在 ChatGPT Plus、Pro 和 Business 中           | Closed |                                             — | —          |
| [Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent) | 研究仓库，在云端环境中修改代码并创建 pull request。                 | Copilot 模型，取决于套餐                |  ✓  | 付费 Copilot 套餐                               | Closed |                                             — | —          |
| [Devin](https://devin.ai/)                                                                                | 每个会话在独立虚拟机中运行，合上笔记本后仍会继续。                        | 组合使用多种前沿模型                      |  ✓  | Pro 起包含，$20/月                               | Closed |                                             — | —          |
| [Grok Build cloud agents](https://docs.grok.com/build/agents-window/models-and-pricing)                   | 来自原 Cursor 团队的云端智能体和自动化功能。                       | Grok 和 Composer；第三方模型按 API 价格计费 |  —  | Premium 及以上套餐                               | Closed |                                             — | —          |
| [Jules](https://jules.google/)                                                                            | 异步智能体，会将你的仓库克隆到云端虚拟机中。                           | Gemini                          |  —  | 免费层每天 15 个任务；另有 Pro 和 Ultra                 | Closed |                                             — | —          |
| [Kilo Cloud Agents](https://kilo.ai/docs/code-with-ai/platforms/cloud-agent)                              | 在隔离的 Linux 容器中运行，可替你提交和推送代码。                     | 500 多个模型                        |  —  | 计算资源 $0.60/小时起，另加模型用量                       | MIT    |                                           28k | 2026-12-14 |
| [OpenHands](https://openhands.dev/)                                                                       | 可在本地、Docker、虚拟机或云端后端运行智能体。                       | 任何 LLM；也可运行 ACP 智能体             |  ✓  | 免费开源；提供免费托管层                                | MIT    | [96k](https://github.com/OpenHands/OpenHands) | 2026-12-14 |

## 安装

macOS 和 Linux 的官方一行安装命令。Windows 及其他安装方式请查看各智能体文档的链接。

<details>
<summary>显示安装命令</summary>

**Aider**

```sh
curl -LsSf https://aider.chat/install.sh | sh
```

**Amp**

```sh
curl -fsSL https://ampcode.com/install.sh | bash
```

**Antigravity CLI**

```sh
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

**Auggie**

```sh
npm install -g @augmentcode/auggie
```

**Claude Code**

```sh
curl -fsSL https://claude.ai/install.sh | bash
```

**Cline**

```sh
npm i -g cline
```

**Codewhale**

```sh
curl -fsSL https://codewhale.net/install.sh | sh
```

**Codex CLI**

```sh
npm install -g @openai/codex
```

**Command Code**

```sh
npm i -g command-code
```

**Copilot CLI**

```sh
npm install -g @github/copilot
```

**Crush**

```sh
npm install -g @charmland/crush
```

**DeepSeek Harness**

```sh
npx @deepseek-ai/dsh web
```

**FuXi**

```sh
curl -fsSL https://downloads.fuxicode.com/bootstrap.sh | bash
```

**Gemini CLI**

```sh
npm install -g @google/gemini-cli
```

**Gonka Code**

```sh
npm install -g @gonkacode/gonka-code
```

**goose**

```sh
curl -fsSL https://github.com/aaif-goose/goose/releases/download/stable/download_cli.sh | bash
```

**Grok Build (formerly Cursor)**

```sh
curl -fsSL https://x.ai/cli/unified/install.sh | bash
```

**Grok CLI**

```sh
curl -fsSL https://raw.githubusercontent.com/superagent-ai/grok-cli/main/install.sh | bash
```

**Janus**

```sh
npm install -g @janus-sh/janus
```

**jcode**

```sh
curl -fsSL https://jcode.sh/install | bash
```

**Junie CLI**

```sh
curl -fsSL https://junie.jetbrains.com/install.sh | bash
```

**Kilo Code**

```sh
npm install -g @kilocode/cli
```

**Kimi Code CLI**

```sh
curl -fsSL https://code.kimi.ai/kimi-code/install.sh | bash
```

**Kiro**

```sh
curl -fsSL https://cli.kiro.dev/install | bash
```

**Mistral Vibe**

```sh
curl -LsSf https://mistral.ai/vibe/install.sh | bash
```

**Open Interpreter**

```sh
curl -fsSL https://www.openinterpreter.com/install | sh
```

**OpenCode**

```sh
curl -fsSL https://opencode.ai/v2/install | bash
```

**pi**

```sh
curl -fsSL https://pi.dev/install.sh | sh
```

**Qwen Code**

```sh
curl -fsSL https://qwen-code-assets.oss-cn-hangzhou.aliyuncs.com/installation/install-qwen-standalone.sh | bash
```

**Warp**

```sh
curl -fsSL https://app.warp.dev/download/agent-cli | bash
```

</details>

## 可跨智能体使用的工具

### 并行运行多个智能体

- [cc-switch](https://ccswitch.io) ([仓库](https://github.com/farion1231/cc-switch)) ★ 161k - 在一个桌面应用中统一管理 Claude Code、Codex、OpenCode、DeepSeek Harness 等。
- [Orca](https://orca.dev) ([仓库](https://github.com/stablyai/orca)) ★ 183k - 使用你自己的订阅运行一组智能体（Claude Code、Codex、Grok 等）。
- [Agent of Empires](https://github.com/agent-of-empires/agent-of-empires) ★ 5.5k - 通过 TUI 或 Web（包括移动端）管理多个 Claude Code 和 OpenCode 智能体。
- [Vibe Kanban](https://www.vibekanban.com/) ([仓库](https://github.com/BloopAI/vibe-kanban)) ★ 29k - 看板工具，可将任务分派给 Claude Code、Codex 或其他智能体。
- [Zeron](https://zeron.sh) ([仓库](https://github.com/zeronsh/zeron)) ★ 4.0k - 面向 Claude Code、Codex、Cursor、Devin 等智能体的原生控制平面。
- [claude_codex_bridge](https://github.com/SeemSeam/claude_codex_bridge) ★ 3.7k - 在同一个可视化工作区中混合使用 Codex、Claude、Gemini、Kimi、Qwen、Copilot、pi 和 OpenCode。
- [Agentrove](https://github.com/Mng-dev-ai/agentrove) ★ 352 - 自托管工作区，可运行 Claude Code、Codex、Copilot、Cursor、Grok 和 OpenCode。

### 记忆与代码库上下文

- [claude-mem](https://claude-mem.ai) ([仓库](https://github.com/thedotmack/claude-mem)) ★ 123k - 记录并压缩智能体的操作，为任何智能体跨会话保留上下文。
- [codegraph](https://github.com/colbymchenry/codegraph) ★ 80k - 预先建立索引并保持同步的代码知识图谱，适用于 Claude Code、Codex、Gemini、Cursor 和 OpenCode。
- [planning-with-files](https://github.com/OthmanAdi/planning-with-files) ★ 29k - 基于文件的计划，在崩溃和长时间任务中也不会丢失。

### 技能、子智能体与插件

- [wshobson/agents](https://github.com/wshobson/agents) ★ 44k - 适用于 Claude Code、Codex、Cursor、OpenCode、Antigravity 和 Copilot 的插件、智能体、技能和命令。
- [awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) ★ 38k - 来自官方团队和社区的 1,000 多个智能体技能。
- [ECC](https://ecc.tools) ([仓库](https://github.com/affaan-m/ECC)) ★ 323k - 为智能体 harness 提供技能、记忆和安全扩展。
- [agents-cli](https://github.com/google/agents-cli) ★ 6.6k - Google 推出的 CLI 和技能，教任何编程智能体构建和部署 AI 智能体。

### 安全

- [cc-safety-net](https://github.com/kenryu42/cc-safety-net) ★ 2.2k - 在智能体执行前拦截具有破坏性的 git 和文件系统命令。

### 标准

- [AGENTS.md](https://agents.md) ([仓库](https://github.com/agentsmd/agents.md)) ★ 26k - 纯 markdown 文件，告诉任何编程智能体如何在你的仓库中工作。
- [Model Context Protocol](https://modelcontextprotocol.io) ([仓库](https://github.com/modelcontextprotocol/servers)) ★ 93k - 将智能体连接到工具和数据的标准方式；附参考服务器。
- [Agent Client Protocol](https://agentclientprotocol.com) ([仓库](https://github.com/agentclientprotocol/agent-client-protocol)) ★ 4.9k - 让 Zed、JetBrains 等编辑器运行任何兼容的智能体。

## 已更名、合并或停止维护

| 原名称                             | 现状                 | 时间                    | 详情                                                                                           |
| ------------------------------- | ------------------ | --------------------- | -------------------------------------------------------------------------------------------- |
| Cursor                          | Grok Build         | 2026                  | cursor.com 上写着“Cursor is now Grok Build”，并称 Cursor 已并入 SpaceX。 [来源](https://cursor.com/)     |
| Windsurf                        | Devin Desktop      | 2026                  | windsurf.com 重定向到 Devin Desktop；套餐和价格不变。 [来源](https://devin.ai/desktop)                      |
| Continue                        | 加入 Cursor          | 2026                  | 仓库已设为只读，不再维护。 [来源](https://github.com/continuedev/continue)                                  |
| Roo Code                        | 已关闭                | 2026 年 5 月 15 日       | README 指向延续该项目的 Zoo Code，以及 Cline。 [来源](https://github.com/RooCodeInc/Roo-Code)              |
| Gemini CLI（免费用户和 Google One 用户） | Antigravity CLI    | 2026 年 6 月 18 日       | 付费层和 API 密钥仍可在 Gemini CLI 中使用。 [来源](https://geminicli.com/docs/resources/quota-and-pricing/) |
| Kimi CLI（Python）                | Kimi Code CLI      | 2026                  | Python 版本已归档。 [来源](https://github.com/MoonshotAI/kimi-cli)                                   |
| OpenHands CLI                   | Agent Canvas 和 SDK | 2026                  | 文档称 CLI 已不再积极维护。 [来源](https://docs.openhands.dev/)                                           |
| DeepSeek-Reasonix               | 已归档                | 2026                  | 仓库已归档。 [来源](https://github.com/esengine/DeepSeek-Reasonix)                                   |
| Plandex                         | 无更新                | 自 2025 年 10 月起        | 最后一次提交在 2025 年 10 月。 [来源](https://github.com/plandex-ai/plandex)                             |
| Amazon Q Developer IDE 插件       | Kiro（AWS 推荐）       | 支持于 2027 年 4 月 30 日结束 | AWS 引导 IDE 插件用户改用 Kiro。 [来源](https://aws.amazon.com/q/developer)                             |

## 参与贡献

在 [`data/agents.json`](data/agents.json) 或 [`data/tools.json`](data/tools.json) 中添加或修正条目，并提交附有官方来源链接的 pull request。README 由这些文件生成，请勿手动编辑。参见 [CONTRIBUTING.md](CONTRIBUTING.md)。
