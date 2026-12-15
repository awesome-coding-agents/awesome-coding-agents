# Awesome Coding Agents [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

<p align="center"><img src="assets/banner.svg" alt="Awesome Coding Agents" width="100%"></p>

**English** · [Español](README.es.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Português (Brasil)](README.pt-BR.md) · [Türkçe](README.tr.md) · [简体中文](README.zh-CN.md)

> AI coding agents compared side by side: terminal agents, editor agents and cloud agents, plus the tools that work across all of them.

Facts come from each agent's official docs and were checked on 2026-12-03. Stars and last-update dates refresh daily (last: 2026-12-14). MCP ✓ means the official docs describe MCP support; — means they don't say.

## Contents

- [Quick picks](#quick-picks)
- [Terminal agents](#terminal-agents)
- [Editor and desktop agents](#editor-and-desktop-agents)
- [Cloud agents](#cloud-agents)
- [Install](#install)
- [Tools that work across agents](#tools-that-work-across-agents)
  - [Run several agents side by side](#run-several-agents-side-by-side)
  - [Memory and codebase context](#memory-and-codebase-context)
  - [Skills, subagents and plugins](#skills-subagents-and-plugins)
  - [Safety](#safety)
  - [Standards](#standards)
- [Renamed, merged or discontinued](#renamed-merged-or-discontinued)

## Quick picks

| If you want                              | Try                                                                                                                                                |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Free, no subscription                    | Janus (free models only), Junie CLI (free Junie Lite model, offer until Dec 31, 2026), Antigravity CLI (free plan), Zed (free with your own keys). |
| Open source, bring your own key          | OpenCode, goose, Codewhale, Cline, Kilo Code.                                                                                                      |
| Local models                             | Aider, goose, Codewhale, Cline, Kilo Code.                                                                                                         |
| Use the subscription you already pay for | Claude Code (Claude), Codex CLI (ChatGPT), Copilot CLI (Copilot), Kimi Code CLI (Kimi), Qwen Code (Qwen).                                          |
| Keeps working while you're away          | Claude Code on the web, Codex cloud, Copilot cloud agent, Devin, Jules.                                                                            |
| Several agents at once                   | see *Run several agents side by side*.                                                                                                             |

## Terminal agents

| Agent                                                                               | What stands out                                                                  | Models                                                                        | MCP | Price                                                      | License     |                                                             ★ | Updated    |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | :-: | ---------------------------------------------------------- | ----------- | ------------------------------------------------------------: | ---------- |
| [Aider](https://aider.chat/)                                                        | Maps your whole codebase and auto-commits each change to git.                    | Almost any LLM, including local models                                        |  —  | Free, open source                                          | Apache-2.0  |                      [50k](https://github.com/Aider-AI/aider) | 2026-05-22 |
| [Amp](https://ampcode.com/)                                                         | Each thread can run in its own cloud machine (orb).                              | Frontier models from several labs, or your own ChatGPT or Claude subscription |  ✓  | Free with your own subscription or key; Individual $20/mo  | Closed      |                                                             — | —          |
| [Antigravity CLI](https://antigravity.google/docs/overview?tab=cli)                 | Google's terminal client (`agy`) on the same engine as the Antigravity app.      | Gemini 4 and 3.x, Claude Sonnet 5.5 and Opus 5.5                              |  ✓  | Free plan; more with Google AI plans                       | Closed      | [3.7k](https://github.com/google-antigravity/antigravity-cli) | 2026-12-12 |
| [Auggie](https://docs.augmentcode.com/cli/overview)                                 | Augment's context-engine agent in the terminal, with a print mode for CI.        | Claude, GPT, Gemini, Grok, DeepSeek, Kimi, GLM                                |  ✓  | Standard $20/mo; Business $100/mo                          | Not stated  |                  [298](https://github.com/augmentcode/auggie) | 2026-12-14 |
| [Claude Code](https://code.claude.com/docs/en/overview)                             | Plugins, skills, subagents and hooks; reads AGENTS.md.                           | Claude; third-party providers in CLI and IDEs                                 |  ✓  | Claude subscription or Anthropic Console account           | Closed      |             [159k](https://github.com/anthropics/claude-code) | 2026-12-14 |
| [Codewhale](https://codewhale.net/)                                                 | Rust agent that needs no account and splits work across sub-agents.              | 105 models over 50 provider routes, plus local runners                        |  ✓  | Free; bring a key or a local model                         | MIT         |              [41k](https://github.com/codewhale-hq/Codewhale) | 2026-12-14 |
| [Codex CLI](https://github.com/openai/codex)                                        | OpenAI's local agent; supports skills and AGENTS.md.                             | OpenAI, via a ChatGPT plan or API key                                         |  ✓  | ChatGPT Plus, Pro, Business, Edu or Enterprise, or API key | Apache-2.0  |                                                          138k | 2026-12-14 |
| [Command Code](https://commandcode.ai/)                                             | Built for open models, with tool-call repair.                                    | Anthropic, OpenAI, Google, xAI, DeepSeek, Qwen, Kimi, GLM and more            |  ✓  | From $1/mo                                                 | Not stated  |         [4.3k](https://github.com/CommandCodeAI/command-code) | 2026-11-27 |
| [Copilot CLI](https://docs.github.com/en/copilot/concepts/agents/about-copilot-cli) | GitHub's agent in the terminal; reads AGENTS.md, CLAUDE.md and GEMINI.md.        | Copilot models; your own OpenAI, Azure, Anthropic or compatible endpoint      |  ✓  | Copilot subscription                                       | Closed      |                  [12k](https://github.com/github/copilot-cli) | 2026-12-14 |
| [Crush](https://crush.charm.land/)                                                  | Charm's single-binary agent with LSP support, on every major OS.                 | Any OpenAI- or Anthropic-compatible API                                       |  ✓  | Bring your own key                                         | FSL-1.1-MIT |                 [30k](https://github.com/charmbracelet/crush) | 2026-12-14 |
| [DeepSeek Harness](https://deepseek.com/harness)                                    | Developer preview where everything, including the UI, is a plugin.               | DeepSeek; other OpenAI-compatible endpoints                                   |  —  | Free; DeepSeek API key                                     | MIT         |       [295k](https://github.com/deepseek-ai/deepseek-harness) | 2026-12-14 |
| [Droid](https://docs.factory.com/)                                                  | Factory's agent, with persistent cloud machines for background work.             | Multiple providers                                                            |  ✓  | Free with your own models; Pro $20/mo                      | Closed      |                                                             — | —          |
| [FuXi](https://github.com/fuxicodex/Fuxi)                                           | Single Go binary with cost-aware routing and provider failover.                  | FuXi-managed models or your own keys                                          |  ✓  | Account required                                           | Closed      |                                                          3.2k | 2026-11-24 |
| [Gemini CLI](https://geminicli.com/)                                                | Replaced by Antigravity CLI for unpaid and Google One users since June 18, 2026. | Gemini                                                                        |  ✓  | Paid Google AI plans or API key                            | Apache-2.0  |           [110k](https://github.com/google-gemini/gemini-cli) | 2026-12-14 |
| [Gonka Code](https://github.com/mustafa8907-png/gonka-code)                         | Coding agent powered by the Gonka decentralized GPU network.                     | Gonka brokers (BYOK), Anthropic, OpenAI, Gemini, any OpenAI-compatible API    |  —  | Free; pay your model provider                              | MIT         |                                                             1 | 2026-12-15 |
| [goose](https://goose-docs.ai/)                                                     | General-purpose agent with YAML recipes and 70+ MCP extensions.                  | 85+ providers, including local models                                         |  ✓  | Free; pay your model provider                              | Apache-2.0  |                    [58k](https://github.com/aaif-goose/goose) | 2026-12-14 |
| [Grok CLI](https://github.com/superagent-ai/grok-cli)                               | Community project, not made by xAI; skills, sub-agents and hooks.                | xAI Grok API                                                                  |  ✓  | Free; xAI API key                                          | MIT         |                                                          3.5k | 2026-07-06 |
| [Janus](https://github.com/janus-sh/Janus)                                          | Built on pi; routes each request to the best free model that is up right now.    | Free models via OpenRouter, Gemini and Groq                                   |  —  | Free                                                       | MIT         |                                                          6.6k | 2026-11-26 |
| [jcode](https://jcode.sh/)                                                          | Rust harness for running many agents in parallel with little memory.             | Claude and GPT models                                                         |  —  | From $10/mo, includes $40 credit                           | MIT         |                      [23k](https://github.com/1jehuang/jcode) | 2026-12-14 |
| [Junie CLI](https://junie.jetbrains.com/)                                           | Shows the price of each session.                                                 | Free Junie Lite, your own key, or JetBrains AI credits                        |  —  | Free with a JetBrains account (offer until Dec 31, 2026)   | Closed      |                                                             — | —          |
| [Kimi Code CLI](https://www.kimi.com/code/docs/en/)                                 | Replaces the archived Python Kimi CLI.                                           | Kimi K3 and K3.1                                                              |  ✓  | Kimi membership                                            | MIT         |               [8.4k](https://github.com/MoonshotAI/kimi-code) | 2026-12-14 |
| [Mistral Vibe](https://docs.mistral.ai/vibe/code/overview)                          | Asks before risky actions.                                                       | Mistral; offline models                                                       |  ✓  | Included in your Mistral plan, with plan limits            | Apache-2.0  |             [5.6k](https://github.com/mistralai/mistral-vibe) | 2026-12-11 |
| [Open Interpreter](https://github.com/openinterpreter/openinterpreter)              | Rust agent tuned for low-cost models; can emulate other agents' harnesses.       | Open models; any OpenAI-compatible provider                                   |  ✓  | Free; bring your key                                       | Apache-2.0  |                                                           69k | 2026-12-14 |
| [OpenCode](https://opencode.ai/docs)                                                | Open source agent with plugins and custom commands.                              | Many providers via /connect                                                   |  ✓  | Free; optional OpenCode Go $10/mo                          | MIT         |                 [233k](https://github.com/anomalyco/opencode) | 2026-12-14 |
| [pi](https://github.com/earendil-works/pi)                                          | Minimal harness; leaves out sub-agents and plan mode on purpose.                 | OpenAI, Anthropic, Google and more                                            |  —  | Free; subscription or API key                              | MIT         |                                                          127k | 2026-12-14 |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/overview)              | Skills, sub-agents and hooks.                                                    | Qwen, DeepSeek, MiniMax, Z.AI, Kimi, OpenRouter, custom                       |  ✓  | Qwen Plus or Pro subscription, or API key                  | Apache-2.0  |                    [31k](https://github.com/QwenLM/qwen-code) | 2026-12-14 |
| [Warp](https://warp.dev/agent-cli)                                                  | Agent CLI plus local and cloud sub-agents.                                       | OpenAI, Anthropic, Google, xAI, open models; your own keys                    |  ✓  | Free plan with your own key; paid plans                    | AGPL-3.0    |                     [66k](https://github.com/warpdotdev/warp) | 2026-12-14 |

<details>
<summary>Where else each agent runs</summary>

| Agent            | Also runs in                                 |
| ---------------- | -------------------------------------------- |
| Aider            | IDE watch mode, browser                      |
| Amp              | Web, desktop and mobile apps, cloud orbs     |
| Antigravity CLI  | Desktop app, IDE extensions, remote agents   |
| Auggie           | GitHub Actions                               |
| Claude Code      | VS Code, JetBrains, desktop, web, Slack      |
| Codewhale        | Browser client, desktop app                  |
| Codex CLI        | IDE extension, desktop app, Codex Web        |
| Command Code     | Desktop app, cloud sandboxes, IDE extensions |
| Copilot CLI      | Cloud sessions, ACP for editors              |
| DeepSeek Harness | Desktop app, web UI                          |
| Droid            | Desktop, web, mobile, Slack, Jira, CI        |
| Gemini CLI       | IDE integration                              |
| Gonka Code       | Also ships gonka-cli (stdin/stdout)          |
| goose            | Desktop app, ACP for editors                 |
| Grok CLI         | Telegram remote control                      |
| jcode            | Desktop and iPhone betas, cloud sessions     |
| Junie CLI        | JetBrains IDEs, GitHub Action, GitLab CI     |
| Kimi Code CLI    | Desktop app, VS Code, web                    |
| Mistral Vibe     | VS Code, web, desktop                        |
| Open Interpreter | ACP for editors                              |
| OpenCode         | Desktop app, web                             |
| pi               | SDK, RPC mode                                |
| Qwen Code        | VS Code (beta), Zed, JetBrains               |
| Warp             | Warp terminal, cloud agents                  |

</details>

## Editor and desktop agents

| Agent                                                                | What stands out                                                                | Models                                                 | MCP | Price                                                         | License     |                                                ★ | Updated    |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------ | :-: | ------------------------------------------------------------- | ----------- | -----------------------------------------------: | ---------- |
| [Cline](https://cline.bot/)                                          | Every action needs your approval.                                              | Claude, GPT, Gemini, local, any OpenAI-compatible      |  ✓  | Free; pay for inference or bring your key; ClinePass $9.99/mo | Apache-2.0  |            [72k](https://github.com/cline/cline) | 2026-12-13 |
| Devin Desktop (formerly Windsurf)                                    | Command center for local and cloud agents.                                     | Mixes frontier models                                  |  ✓  | Free; Pro $20/mo                                              | Closed      |                                                — | —          |
| [Grok Build (formerly Cursor)](https://docs.grok.com/build/overview) | Cursor's agent, renamed after Cursor became part of SpaceX.                    | OpenAI, Anthropic, Gemini, SpaceXAI and Cursor models  |  ✓  | Credit-based plans                                            | Closed      |                                                — | —          |
| [Kilo Code](https://kilo.ai/)                                        | Its CLI is a fork of OpenCode.                                                 | 500+ models, your own keys, local models               |  ✓  | Provider rates with zero markup                               | MIT         |      [28k](https://github.com/Kilo-Org/kilocode) | 2026-12-14 |
| [Kiro](https://kiro.dev/)                                            | Spec-driven: specs, steering and hooks in one .kiro/ folder.                   | Claude, GPT, DeepSeek, Qwen, or Auto                   |  ✓  | Free, 50 credits; Pro $20/mo                                  | Closed      |       [4.5k](https://github.com/kirodotdev/Kiro) | 2026-12-08 |
| [Zed](https://zed.dev/docs/ai)                                       | Native editor that runs several agent threads in parallel.                     | Zed-hosted, your own keys, subscriptions, local        |  ✓  | Free with your own keys; Pro $10/mo                           | Open source |     [97k](https://github.com/zed-industries/zed) | 2026-12-14 |
| [Zoo Code](https://www.zoocode.dev)                                  | Community continuation of Roo Code, with Code, Architect, Ask and Debug modes. | Claude, GPT, Gemini, Kimi, GLM, Grok, MiniMax and more |  ✓  | Not stated                                                    | Apache-2.0  | [2.2k](https://github.com/Zoo-Code-Org/Zoo-Code) | 2026-12-14 |

## Cloud agents

| Agent                                                                                                     | What stands out                                                                    | Models                                             | MCP | Price                                                        | License |                                             ★ | Updated    |
| --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------- | :-: | ------------------------------------------------------------ | ------- | --------------------------------------------: | ---------- |
| [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web)                          | Claude Code sessions in cloud VMs that keep running and can open pull requests.    | Claude                                             |  ✓  | Pro, Max, Ultra, Team or Enterprise plan; no extra VM charge | Closed  |                                             — | —          |
| [Codex cloud](https://learn.chatgpt.com/codex/cloud)                                                      | Runs Codex tasks in cloud workspaces and reviews pull requests.                    | OpenAI                                             |  —  | Included in ChatGPT Plus, Pro and Business                   | Closed  |                                             — | —          |
| [Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent) | Researches the repo, makes changes in a cloud environment and opens pull requests. | Copilot models, by plan                            |  ✓  | Paid Copilot plan                                            | Closed  |                                             — | —          |
| [Devin](https://devin.ai/)                                                                                | Each session runs in its own VM and keeps going with your laptop closed.           | Mixes frontier models                              |  ✓  | Included from Pro, $20/mo                                    | Closed  |                                             — | —          |
| [Grok Build cloud agents](https://docs.grok.com/build/agents-window/models-and-pricing)                   | Cloud agents and automations from the former Cursor team.                          | Grok and Composer; third-party models at API price |  —  | Premium plan and above                                       | Closed  |                                             — | —          |
| [Jules](https://jules.google/)                                                                            | Asynchronous agent that clones your repo into a cloud VM.                          | Gemini                                             |  —  | Free tier, 15 tasks a day; Pro and Ultra                     | Closed  |                                             — | —          |
| [Kilo Cloud Agents](https://kilo.ai/docs/code-with-ai/platforms/cloud-agent)                              | Runs in an isolated Linux container and can commit and push for you.               | 500+ models                                        |  —  | Compute from $0.60/hour plus model usage                     | MIT     |                                           28k | 2026-12-14 |
| [OpenHands](https://openhands.dev/)                                                                       | Runs agents on local, Docker, VM or cloud backends.                                | Any LLM; can also run ACP agents                   |  ✓  | Free and open source; free hosted tier                       | MIT     | [96k](https://github.com/OpenHands/OpenHands) | 2026-12-14 |

## Install

Official one-line installs for macOS and Linux. For Windows and other options, follow the link to each agent's docs.

<details>
<summary>Show install commands</summary>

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

## Tools that work across agents

### Run several agents side by side

- [cc-switch](https://ccswitch.io) ([repo](https://github.com/farion1231/cc-switch)) ★ 161k - Desktop app to manage Claude Code, Codex, OpenCode, DeepSeek Harness and more from one place.
- [Orca](https://orca.dev) ([repo](https://github.com/stablyai/orca)) ★ 183k - Runs a fleet of agents (Claude Code, Codex, Grok and others) on your own subscriptions.
- [Agent of Empires](https://github.com/agent-of-empires/agent-of-empires) ★ 5.5k - Manage multiple Claude Code and OpenCode agents from a TUI or the web, including on mobile.
- [Vibe Kanban](https://www.vibekanban.com/) ([repo](https://github.com/BloopAI/vibe-kanban)) ★ 29k - Kanban board that hands tasks to Claude Code, Codex or other agents.
- [Zeron](https://zeron.sh) ([repo](https://github.com/zeronsh/zeron)) ★ 4.0k - Native control plane for Claude Code, Codex, Cursor, Devin and other agents.
- [claude_codex_bridge](https://github.com/SeemSeam/claude_codex_bridge) ★ 3.7k - One visible workspace for mixing Codex, Claude, Gemini, Kimi, Qwen, Copilot, pi and OpenCode.
- [Agentrove](https://github.com/Mng-dev-ai/agentrove) ★ 352 - Self-hosted workspace to run Claude Code, Codex, Copilot, Cursor, Grok and OpenCode.

### Memory and codebase context

- [claude-mem](https://claude-mem.ai) ([repo](https://github.com/thedotmack/claude-mem)) ★ 123k - Keeps context across sessions for any agent by capturing and compressing what it did.
- [codegraph](https://github.com/colbymchenry/codegraph) ★ 80k - Pre-indexed code knowledge graph that stays in sync, for Claude Code, Codex, Gemini, Cursor and OpenCode.
- [planning-with-files](https://github.com/OthmanAdi/planning-with-files) ★ 29k - File-based plans that survive crashes and long-running tasks.

### Skills, subagents and plugins

- [wshobson/agents](https://github.com/wshobson/agents) ★ 44k - Plugins, agents, skills and commands for Claude Code, Codex, Cursor, OpenCode, Antigravity and Copilot.
- [awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) ★ 38k - Over 1,000 agent skills from official teams and the community.
- [ECC](https://ecc.tools) ([repo](https://github.com/affaan-m/ECC)) ★ 323k - Skills, memory and security add-ons for agent harnesses.
- [agents-cli](https://github.com/google/agents-cli) ★ 6.6k - CLI and skills from Google that teach any coding agent to build and deploy AI agents.

### Safety

- [cc-safety-net](https://github.com/kenryu42/cc-safety-net) ★ 2.2k - Blocks destructive Git and file-system commands before an agent runs them.

### Standards

- [AGENTS.md](https://agents.md) ([repo](https://github.com/agentsmd/agents.md)) ★ 26k - Plain markdown file that tells any coding agent how to work in your repo.
- [Model Context Protocol](https://modelcontextprotocol.io) ([repo](https://github.com/modelcontextprotocol/servers)) ★ 93k - Standard way to connect agents to tools and data; reference servers.
- [Agent Client Protocol](https://agentclientprotocol.com) ([repo](https://github.com/agentclientprotocol/agent-client-protocol)) ★ 4.9k - Lets editors such as Zed and JetBrains run any compatible agent.

## Renamed, merged or discontinued

| Was                                      | Now                     | When                        | Details                                                                                                                    |
| ---------------------------------------- | ----------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Cursor                                   | Grok Build              | 2026                        | cursor.com says "Cursor is now Grok Build" and that Cursor is part of SpaceX. [Source](https://cursor.com/)                |
| Windsurf                                 | Devin Desktop           | 2026                        | windsurf.com redirects to Devin Desktop; plans and prices stayed the same. [Source](https://devin.ai/desktop)              |
| Continue                                 | Joined Cursor           | 2026                        | The repository is read-only and no longer maintained. [Source](https://github.com/continuedev/continue)                    |
| Roo Code                                 | Shut down               | May 15, 2026                | The README points to Zoo Code, which continues the project, and to Cline. [Source](https://github.com/RooCodeInc/Roo-Code) |
| Gemini CLI (unpaid and Google One users) | Antigravity CLI         | June 18, 2026               | Paid tiers and API keys still work with Gemini CLI. [Source](https://geminicli.com/docs/resources/quota-and-pricing/)      |
| Kimi CLI (Python)                        | Kimi Code CLI           | 2026                        | The Python version is archived. [Source](https://github.com/MoonshotAI/kimi-cli)                                           |
| OpenHands CLI                            | Agent Canvas and SDK    | 2026                        | The docs say the CLI is no longer actively maintained. [Source](https://docs.openhands.dev/)                               |
| DeepSeek-Reasonix                        | Archived                | 2026                        | Repository archived. [Source](https://github.com/esengine/DeepSeek-Reasonix)                                               |
| Plandex                                  | No updates              | since Oct 2025              | Last commit October 2025. [Source](https://github.com/plandex-ai/plandex)                                                  |
| Amazon Q Developer IDE plugins           | Kiro (suggested by AWS) | Support ends April 30, 2027 | AWS points IDE plugin users to Kiro. [Source](https://aws.amazon.com/q/developer)                                          |

## Contributing

Add or fix an entry in [`data/agents.json`](data/agents.json) or [`data/tools.json`](data/tools.json) and open a pull request with a link to the official source. The READMEs are generated from those files; don't edit them by hand. See [CONTRIBUTING.md](CONTRIBUTING.md).
