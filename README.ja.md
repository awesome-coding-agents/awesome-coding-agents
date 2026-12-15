# Awesome Coding Agents [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

<p align="center"><img src="assets/banner.svg" alt="Awesome Coding Agents" width="100%"></p>

[English](README.md) · [Español](README.es.md) · **日本語** · [한국어](README.ko.md) · [Português (Brasil)](README.pt-BR.md) · [Türkçe](README.tr.md) · [简体中文](README.zh-CN.md)

> AI コーディングエージェントを並べて比較：ターミナル型、エディタ型、クラウド型のエージェントと、どのエージェントでも使えるツール。

情報は各エージェントの公式ドキュメントに基づき、2026-12-03 に確認しました。スター数と最終更新日は毎日更新されます（前回：2026-12-14）。MCP ✓ は公式ドキュメントに MCP 対応の記載があること、— は記載がないことを示します。

この README は英語版 README の翻訳で、内容は英語版と同じです。

## 目次

- [目的別のおすすめ](#目的別のおすすめ)
- [ターミナルエージェント](#ターミナルエージェント)
- [エディタ・デスクトップエージェント](#エディタデスクトップエージェント)
- [クラウドエージェント](#クラウドエージェント)
- [インストール](#インストール)
- [エージェントをまたいで使えるツール](#エージェントをまたいで使えるツール)
  - [複数のエージェントを並べて実行](#複数のエージェントを並べて実行)
  - [メモリとコードベースのコンテキスト](#メモリとコードベースのコンテキスト)
  - [スキル、サブエージェント、プラグイン](#スキルサブエージェントプラグイン)
  - [安全性](#安全性)
  - [標準](#標準)
- [名称変更・統合・提供終了](#名称変更統合提供終了)

## 目的別のおすすめ

| 目的                | おすすめ                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------- |
| 無料・サブスクリプション不要    | Janus（無料モデルのみ）、Junie CLI（無料の Junie Lite モデル、2026 年 12 月 31 日までの提供）、Antigravity CLI（無料プラン）、Zed（自分のキーを使う場合は無料）。 |
| オープンソース・自分のキーを使用  | OpenCode、goose、Codewhale、Cline、Kilo Code。                                                                     |
| ローカルモデル           | Aider、goose、Codewhale、Cline、Kilo Code。                                                                        |
| 契約済みのサブスクリプションを使う | Claude Code（Claude）、Codex CLI（ChatGPT）、Copilot CLI（Copilot）、Kimi Code CLI（Kimi）、Qwen Code（Qwen）。              |
| 離席中も作業を続ける        | Claude Code on the web、Codex cloud、Copilot cloud agent、Devin、Jules。                                           |
| 複数のエージェントを同時に使う   | *複数のエージェントを並べて実行* を参照。                                                                                        |

## ターミナルエージェント

| エージェント                                                                              | 特徴                                                              | モデル                                                                        | MCP | 料金                                                  | ライセンス       |                                                             ★ | 更新         |
| ----------------------------------------------------------------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------- | :-: | --------------------------------------------------- | ----------- | ------------------------------------------------------------: | ---------- |
| [Aider](https://aider.chat/)                                                        | コードベース全体をマップ化し、変更ごとに git へ自動コミットします。                            | ローカルモデルを含むほぼすべての LLM                                                       |  —  | 無料、オープンソース                                          | Apache-2.0  |                      [50k](https://github.com/Aider-AI/aider) | 2026-05-22 |
| [Amp](https://ampcode.com/)                                                         | スレッドごとに専用のクラウドマシン（orb）で実行できます。                                  | 複数のラボのフロンティアモデル、または自分の ChatGPT・Claude サブスクリプション                            |  ✓  | 自分のサブスクリプションまたはキーで無料；Individual $20/月               | Closed      |                                                             — | —          |
| [Antigravity CLI](https://antigravity.google/docs/overview?tab=cli)                 | Google のターミナルクライアント（`agy`）。Antigravity アプリと同じエンジンを使用。           | Gemini 4 と 3.x、Claude Sonnet 5.5 と Opus 5.5                                |  ✓  | 無料プラン；Google AI プランで上限拡大                            | Closed      | [3.7k](https://github.com/google-antigravity/antigravity-cli) | 2026-12-12 |
| [Auggie](https://docs.augmentcode.com/cli/overview)                                 | Augment のコンテキストエンジンを使うターミナルエージェント。CI 向けの print モードあり。           | Claude、GPT、Gemini、Grok、DeepSeek、Kimi、GLM                                   |  ✓  | Standard $20/月；Business $100/月                      | Not stated  |                  [298](https://github.com/augmentcode/auggie) | 2026-12-14 |
| [Claude Code](https://code.claude.com/docs/en/overview)                             | プラグイン、スキル、サブエージェント、フックに対応。AGENTS.md を読み込みます。                    | Claude；CLI と IDE ではサードパーティプロバイダーも利用可                                       |  ✓  | Claude サブスクリプションまたは Anthropic Console アカウント         | Closed      |             [159k](https://github.com/anthropics/claude-code) | 2026-12-14 |
| [Codewhale](https://codewhale.net/)                                                 | アカウント不要の Rust 製エージェント。作業をサブエージェントに分割します。                        | 50 のプロバイダールート経由で 105 モデル、ローカルランナーにも対応                                      |  ✓  | 無料；キーまたはローカルモデルを用意                                  | MIT         |              [41k](https://github.com/codewhale-hq/Codewhale) | 2026-12-14 |
| [Codex CLI](https://github.com/openai/codex)                                        | OpenAI のローカルエージェント。スキルと AGENTS.md に対応。                          | OpenAI（ChatGPT プランまたは API キー経由）                                            |  ✓  | ChatGPT Plus、Pro、Business、Edu、Enterprise、または API キー | Apache-2.0  |                                                          138k | 2026-12-14 |
| [Command Code](https://commandcode.ai/)                                             | オープンモデル向けに設計され、ツール呼び出しの修復機能を備えています。                             | Anthropic、OpenAI、Google、xAI、DeepSeek、Qwen、Kimi、GLM など                      |  ✓  | $1/月から                                              | Not stated  |         [4.3k](https://github.com/CommandCodeAI/command-code) | 2026-11-27 |
| [Copilot CLI](https://docs.github.com/en/copilot/concepts/agents/about-copilot-cli) | GitHub のターミナルエージェント。AGENTS.md、CLAUDE.md、GEMINI.md を読み込みます。      | Copilot のモデル；自分の OpenAI、Azure、Anthropic、または互換エンドポイント                       |  ✓  | Copilot サブスクリプション                                   | Closed      |                  [12k](https://github.com/github/copilot-cli) | 2026-12-14 |
| [Crush](https://crush.charm.land/)                                                  | Charm によるシングルバイナリのエージェント。LSP に対応し、主要 OS すべてで動作。                 | OpenAI または Anthropic 互換の任意の API                                            |  ✓  | 自分のキーを使用                                            | FSL-1.1-MIT |                 [30k](https://github.com/charmbracelet/crush) | 2026-12-14 |
| [DeepSeek Harness](https://deepseek.com/harness)                                    | UI を含むすべてがプラグインで構成された開発者プレビュー。                                  | DeepSeek；その他の OpenAI 互換エンドポイント                                             |  —  | 無料；DeepSeek API キーが必要                               | MIT         |       [295k](https://github.com/deepseek-ai/deepseek-harness) | 2026-12-14 |
| [Droid](https://docs.factory.com/)                                                  | Factory のエージェント。バックグラウンド作業用に永続的なクラウドマシンを利用できます。                 | 複数のプロバイダー                                                                  |  ✓  | 自分のモデルを使う場合は無料；Pro $20/月                            | Closed      |                                                             — | —          |
| [FuXi](https://github.com/fuxicodex/Fuxi)                                           | 単一の Go バイナリ。コストを考慮したルーティングとプロバイダーのフェイルオーバーに対応。                  | FuXi が管理するモデル、または自分のキー                                                     |  ✓  | アカウントが必要                                            | Closed      |                                                          3.2k | 2026-11-24 |
| [Gemini CLI](https://geminicli.com/)                                                | 2026 年 6 月 18 日以降、無料ユーザーと Google One ユーザーは Antigravity CLI に移行。 | Gemini                                                                     |  ✓  | 有料の Google AI プランまたは API キー                         | Apache-2.0  |           [110k](https://github.com/google-gemini/gemini-cli) | 2026-12-14 |
| [Gonka Code](https://github.com/mustafa8907-png/gonka-code)                         | Coding agent powered by the Gonka decentralized GPU network.    | Gonka brokers (BYOK), Anthropic, OpenAI, Gemini, any OpenAI-compatible API |  —  | Free; pay your model provider                       | MIT         |                                                             1 | 2026-12-15 |
| [goose](https://goose-docs.ai/)                                                     | YAML レシピと 70 以上の MCP 拡張を備えた汎用エージェント。                            | ローカルモデルを含む 85 以上のプロバイダー                                                    |  ✓  | 無料；モデルプロバイダーへの支払いのみ                                 | Apache-2.0  |                    [58k](https://github.com/aaif-goose/goose) | 2026-12-14 |
| [Grok CLI](https://github.com/superagent-ai/grok-cli)                               | xAI 製ではないコミュニティプロジェクト。スキル、サブエージェント、フックに対応。                      | xAI Grok API                                                               |  ✓  | 無料；xAI API キーが必要                                    | MIT         |                                                          3.5k | 2026-07-06 |
| [Janus](https://github.com/janus-sh/Janus)                                          | pi ベース。各リクエストをその時点で利用可能な最適な無料モデルに振り分けます。                        | OpenRouter、Gemini、Groq 経由の無料モデル                                            |  —  | 無料                                                  | MIT         |                                                          6.6k | 2026-11-26 |
| [jcode](https://jcode.sh/)                                                          | 少ないメモリで多数のエージェントを並列実行する Rust 製ハーネス。                             | Claude と GPT のモデル                                                          |  —  | $10/月から、$40 分のクレジット付き                               | MIT         |                      [23k](https://github.com/1jehuang/jcode) | 2026-12-14 |
| [Junie CLI](https://junie.jetbrains.com/)                                           | セッションごとの料金を表示します。                                               | 無料の Junie Lite、自分のキー、または JetBrains AI クレジット                                |  —  | JetBrains アカウントで無料（2026 年 12 月 31 日までの提供）           | Closed      |                                                             — | —          |
| [Kimi Code CLI](https://www.kimi.com/code/docs/en/)                                 | アーカイブされた Python 版 Kimi CLI の後継。                                 | Kimi K3 と K3.1                                                             |  ✓  | Kimi メンバーシップ                                        | MIT         |               [8.4k](https://github.com/MoonshotAI/kimi-code) | 2026-12-14 |
| [Mistral Vibe](https://docs.mistral.ai/vibe/code/overview)                          | リスクのある操作の前に確認を求めます。                                             | Mistral；オフラインモデル                                                           |  ✓  | Mistral のプランに含まれる（プランの上限あり）                         | Apache-2.0  |             [5.6k](https://github.com/mistralai/mistral-vibe) | 2026-12-11 |
| [Open Interpreter](https://github.com/openinterpreter/openinterpreter)              | 低コストモデル向けに調整された Rust 製エージェント。他のエージェントのハーネスを再現できます。              | オープンモデル；任意の OpenAI 互換プロバイダー                                                |  ✓  | 無料；自分のキーを使用                                         | Apache-2.0  |                                                           69k | 2026-12-14 |
| [OpenCode](https://opencode.ai/docs)                                                | プラグインとカスタムコマンドに対応したオープンソースのエージェント。                              | /connect で多数のプロバイダーに接続                                                     |  ✓  | 無料；オプションで OpenCode Go $10/月                         | MIT         |                 [233k](https://github.com/anomalyco/opencode) | 2026-12-14 |
| [pi](https://github.com/earendil-works/pi)                                          | 最小構成のハーネス。サブエージェントとプランモードはあえて搭載していません。                          | OpenAI、Anthropic、Google など                                                 |  —  | 無料；サブスクリプションまたは API キー                              | MIT         |                                                          127k | 2026-12-14 |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/overview)              | スキル、サブエージェント、フックに対応。                                            | Qwen、DeepSeek、MiniMax、Z.AI、Kimi、OpenRouter、カスタム                            |  ✓  | Qwen Plus または Pro サブスクリプション、または API キー              | Apache-2.0  |                    [31k](https://github.com/QwenLM/qwen-code) | 2026-12-14 |
| [Warp](https://warp.dev/agent-cli)                                                  | エージェント CLI に加え、ローカルとクラウドのサブエージェントを利用可能。                         | OpenAI、Anthropic、Google、xAI、オープンモデル；自分のキー                                  |  ✓  | 自分のキーで無料プラン；有料プランあり                                 | AGPL-3.0    |                     [66k](https://github.com/warpdotdev/warp) | 2026-12-14 |

<details>
<summary>各エージェントのその他の実行環境</summary>

| エージェント           | その他の利用環境                              |
| ---------------- | ------------------------------------- |
| Aider            | IDE ウォッチモード、ブラウザ                      |
| Amp              | Web・デスクトップ・モバイルアプリ、クラウド orb           |
| Antigravity CLI  | デスクトップアプリ、IDE 拡張機能、リモートエージェント         |
| Auggie           | GitHub Actions                        |
| Claude Code      | VS Code、JetBrains、デスクトップ、Web、Slack    |
| Codewhale        | ブラウザクライアント、デスクトップアプリ                  |
| Codex CLI        | IDE 拡張機能、デスクトップアプリ、Codex Web          |
| Command Code     | デスクトップアプリ、クラウドサンドボックス、IDE 拡張機能        |
| Copilot CLI      | クラウドセッション、エディタ向け ACP                  |
| DeepSeek Harness | デスクトップアプリ、Web UI                      |
| Droid            | デスクトップ、Web、モバイル、Slack、Jira、CI         |
| Gemini CLI       | IDE 連携                                |
| Gonka Code       | Also ships gonka-cli (stdin/stdout)   |
| goose            | デスクトップアプリ、エディタ向け ACP                  |
| Grok CLI         | Telegram からのリモート操作                    |
| jcode            | デスクトップ版と iPhone 版のベータ、クラウドセッション       |
| Junie CLI        | JetBrains IDE、GitHub Action、GitLab CI |
| Kimi Code CLI    | デスクトップアプリ、VS Code、Web                 |
| Mistral Vibe     | VS Code、Web、デスクトップ                    |
| Open Interpreter | エディタ向け ACP                            |
| OpenCode         | デスクトップアプリ、Web                         |
| pi               | SDK、RPC モード                           |
| Qwen Code        | VS Code（ベータ）、Zed、JetBrains            |
| Warp             | Warp ターミナル、クラウドエージェント                 |

</details>

## エディタ・デスクトップエージェント

| エージェント                                                               | 特徴                                                        | モデル                                          | MCP | 料金                                      | ライセンス       |                                                ★ | 更新         |
| -------------------------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------- | :-: | --------------------------------------- | ----------- | -----------------------------------------------: | ---------- |
| [Cline](https://cline.bot/)                                          | すべての操作にユーザーの承認が必要です。                                      | Claude、GPT、Gemini、ローカル、任意の OpenAI 互換モデル      |  ✓  | 無料；推論を従量課金するか自分のキーを使用；ClinePass $9.99/月 | Apache-2.0  |            [72k](https://github.com/cline/cline) | 2026-12-13 |
| Devin Desktop (formerly Windsurf)                                    | ローカルとクラウドのエージェントをまとめて管理するコマンドセンター。                        | 複数のフロンティアモデルを組み合わせて使用                        |  ✓  | 無料；Pro $20/月                            | Closed      |                                                — | —          |
| [Grok Build (formerly Cursor)](https://docs.grok.com/build/overview) | Cursor のエージェント。Cursor が SpaceX の一部になったことに伴い名称変更。          | OpenAI、Anthropic、Gemini、SpaceXAI、Cursor のモデル |  ✓  | クレジット制のプラン                              | Closed      |                                                — | —          |
| [Kilo Code](https://kilo.ai/)                                        | CLI は OpenCode のフォークです。                                   | 500 以上のモデル、自分のキー、ローカルモデル                     |  ✓  | プロバイダーの料金そのまま（上乗せなし）                    | MIT         |      [28k](https://github.com/Kilo-Org/kilocode) | 2026-12-14 |
| [Kiro](https://kiro.dev/)                                            | 仕様駆動型：spec、steering、フックを 1 つの .kiro/ フォルダで管理。             | Claude、GPT、DeepSeek、Qwen、または Auto            |  ✓  | 無料（50 クレジット）；Pro $20/月                  | Closed      |       [4.5k](https://github.com/kirodotdev/Kiro) | 2026-12-08 |
| [Zed](https://zed.dev/docs/ai)                                       | 複数のエージェントスレッドを並列実行できるネイティブエディタ。                           | Zed ホストのモデル、自分のキー、サブスクリプション、ローカル             |  ✓  | 自分のキーを使う場合は無料；Pro $10/月                 | Open source |     [97k](https://github.com/zed-industries/zed) | 2026-12-14 |
| [Zoo Code](https://www.zoocode.dev)                                  | Roo Code をコミュニティが引き継いだもの。Code、Architect、Ask、Debug モードを搭載。 | Claude、GPT、Gemini、Kimi、GLM、Grok、MiniMax など   |  ✓  | 記載なし                                    | Apache-2.0  | [2.2k](https://github.com/Zoo-Code-Org/Zoo-Code) | 2026-12-14 |

## クラウドエージェント

| エージェント                                                                                                    | 特徴                                                      | モデル                                | MCP | 料金                                           | ライセンス  |                                             ★ | 更新         |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ---------------------------------- | :-: | -------------------------------------------- | ------ | --------------------------------------------: | ---------- |
| [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web)                          | クラウド VM 上で動き続ける Claude Code セッション。pull request も作成できます。 | Claude                             |  ✓  | Pro、Max、Ultra、Team、Enterprise プラン；VM の追加料金なし | Closed |                                             — | —          |
| [Codex cloud](https://learn.chatgpt.com/codex/cloud)                                                      | クラウドのワークスペースで Codex のタスクを実行し、pull request をレビューします。     | OpenAI                             |  —  | ChatGPT Plus、Pro、Business に含まれる              | Closed |                                             — | —          |
| [Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent) | リポジトリを調査し、クラウド環境で変更を加えて pull request を作成します。            | Copilot のモデル（プランによる）               |  ✓  | 有料の Copilot プラン                              | Closed |                                             — | —          |
| [Devin](https://devin.ai/)                                                                                | セッションごとに専用の VM で実行され、ノート PC を閉じても作業が続きます。               | 複数のフロンティアモデルを組み合わせて使用              |  ✓  | Pro 以上に含まれる（$20/月）                           | Closed |                                             — | —          |
| [Grok Build cloud agents](https://docs.grok.com/build/agents-window/models-and-pricing)                   | 旧 Cursor チームによるクラウドエージェントと自動化機能。                        | Grok と Composer；サードパーティモデルは API 料金 |  —  | Premium プラン以上                                | Closed |                                             — | —          |
| [Jules](https://jules.google/)                                                                            | リポジトリをクラウド VM にクローンして動く非同期エージェント。                       | Gemini                             |  —  | 無料枠は 1 日 15 タスク；Pro と Ultra あり               | Closed |                                             — | —          |
| [Kilo Cloud Agents](https://kilo.ai/docs/code-with-ai/platforms/cloud-agent)                              | 隔離された Linux コンテナで動作し、コミットとプッシュを代行できます。                  | 500 以上のモデル                         |  —  | コンピュート $0.60/時間から、別途モデル使用料                   | MIT    |                                           28k | 2026-12-14 |
| [OpenHands](https://openhands.dev/)                                                                       | ローカル、Docker、VM、クラウドのバックエンドでエージェントを実行。                   | 任意の LLM；ACP エージェントも実行可能            |  ✓  | 無料のオープンソース；無料のホスト版あり                         | MIT    | [96k](https://github.com/OpenHands/OpenHands) | 2026-12-14 |

## インストール

macOS と Linux 向けの公式ワンライナーです。Windows やその他の方法は、各エージェントのドキュメントへのリンクを参照してください。

<details>
<summary>インストールコマンドを表示</summary>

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

## エージェントをまたいで使えるツール

### 複数のエージェントを並べて実行

- [cc-switch](https://ccswitch.io) ([リポジトリ](https://github.com/farion1231/cc-switch)) ★ 161k - Claude Code、Codex、OpenCode、DeepSeek Harness などを 1 か所で管理するデスクトップアプリ。
- [Orca](https://orca.dev) ([リポジトリ](https://github.com/stablyai/orca)) ★ 183k - 自分のサブスクリプションで複数のエージェント（Claude Code、Codex、Grok など）をまとめて実行。
- [Agent of Empires](https://github.com/agent-of-empires/agent-of-empires) ★ 5.5k - 複数の Claude Code・OpenCode エージェントを TUI や Web（モバイル含む）から管理。
- [Vibe Kanban](https://www.vibekanban.com/) ([リポジトリ](https://github.com/BloopAI/vibe-kanban)) ★ 29k - タスクを Claude Code、Codex などのエージェントに割り当てるカンバンボード。
- [Zeron](https://zeron.sh) ([リポジトリ](https://github.com/zeronsh/zeron)) ★ 4.0k - Claude Code、Codex、Cursor、Devin などのエージェント向けのネイティブなコントロールプレーン。
- [claude_codex_bridge](https://github.com/SeemSeam/claude_codex_bridge) ★ 3.7k - Codex、Claude、Gemini、Kimi、Qwen、Copilot、pi、OpenCode を組み合わせて使える、1 つの可視化されたワークスペース。
- [Agentrove](https://github.com/Mng-dev-ai/agentrove) ★ 352 - Claude Code、Codex、Copilot、Cursor、Grok、OpenCode を実行できるセルフホスト型ワークスペース。

### メモリとコードベースのコンテキスト

- [claude-mem](https://claude-mem.ai) ([リポジトリ](https://github.com/thedotmack/claude-mem)) ★ 123k - エージェントの作業内容を記録・圧縮し、どのエージェントでもセッションをまたいでコンテキストを保持。
- [codegraph](https://github.com/colbymchenry/codegraph) ★ 80k - 事前にインデックス化され常に同期されるコードのナレッジグラフ。Claude Code、Codex、Gemini、Cursor、OpenCode 向け。
- [planning-with-files](https://github.com/OthmanAdi/planning-with-files) ★ 29k - クラッシュや長時間のタスクでも失われない、ファイルベースの計画。

### スキル、サブエージェント、プラグイン

- [wshobson/agents](https://github.com/wshobson/agents) ★ 44k - Claude Code、Codex、Cursor、OpenCode、Antigravity、Copilot 向けのプラグイン、エージェント、スキル、コマンド。
- [awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) ★ 38k - 公式チームとコミュニティによる 1,000 以上のエージェントスキル。
- [ECC](https://ecc.tools) ([リポジトリ](https://github.com/affaan-m/ECC)) ★ 323k - エージェントハーネス向けのスキル、メモリ、セキュリティのアドオン。
- [agents-cli](https://github.com/google/agents-cli) ★ 6.6k - Google による CLI とスキル。任意のコーディングエージェントに AI エージェントの構築とデプロイの方法を教えます。

### 安全性

- [cc-safety-net](https://github.com/kenryu42/cc-safety-net) ★ 2.2k - 破壊的な git コマンドやファイルシステムコマンドを、エージェントが実行する前にブロック。

### 標準

- [AGENTS.md](https://agents.md) ([リポジトリ](https://github.com/agentsmd/agents.md)) ★ 26k - リポジトリでの作業方法をコーディングエージェントに伝える、プレーンな markdown ファイル。
- [Model Context Protocol](https://modelcontextprotocol.io) ([リポジトリ](https://github.com/modelcontextprotocol/servers)) ★ 93k - エージェントをツールやデータに接続するための標準。リファレンスサーバーあり。
- [Agent Client Protocol](https://agentclientprotocol.com) ([リポジトリ](https://github.com/agentclientprotocol/agent-client-protocol)) ★ 4.9k - Zed や JetBrains などのエディタから、対応する任意のエージェントを実行できるようにします。

## 名称変更・統合・提供終了

| 旧                                   | 現在                 | 時期                     | 詳細                                                                                                    |
| ----------------------------------- | ------------------ | ---------------------- | ----------------------------------------------------------------------------------------------------- |
| Cursor                              | Grok Build         | 2026                   | cursor.com には「Cursor is now Grok Build」とあり、Cursor は SpaceX の一部であると記載されています。 [出典](https://cursor.com/) |
| Windsurf                            | Devin Desktop      | 2026                   | windsurf.com は Devin Desktop にリダイレクトされます。プランと料金は変わっていません。 [出典](https://devin.ai/desktop)              |
| Continue                            | Cursor に合流         | 2026                   | リポジトリは読み取り専用になり、メンテナンスされていません。 [出典](https://github.com/continuedev/continue)                          |
| Roo Code                            | 提供終了               | 2026 年 5 月 15 日        | README では、プロジェクトを引き継いだ Zoo Code と Cline が案内されています。 [出典](https://github.com/RooCodeInc/Roo-Code)       |
| Gemini CLI（無料ユーザーと Google One ユーザー） | Antigravity CLI    | 2026 年 6 月 18 日        | 有料プランと API キーでは引き続き Gemini CLI を使えます。 [出典](https://geminicli.com/docs/resources/quota-and-pricing/)   |
| Kimi CLI（Python）                    | Kimi Code CLI      | 2026                   | Python 版はアーカイブされています。 [出典](https://github.com/MoonshotAI/kimi-cli)                                    |
| OpenHands CLI                       | Agent Canvas と SDK | 2026                   | ドキュメントによると、CLI は現在積極的にメンテナンスされていません。 [出典](https://docs.openhands.dev/)                                |
| DeepSeek-Reasonix                   | アーカイブ済み            | 2026                   | リポジトリはアーカイブされています。 [出典](https://github.com/esengine/DeepSeek-Reasonix)                                |
| Plandex                             | 更新なし               | 2025 年 10 月以降          | 最後のコミットは 2025 年 10 月。 [出典](https://github.com/plandex-ai/plandex)                                     |
| Amazon Q Developer IDE プラグイン        | Kiro（AWS が推奨）      | 2027 年 4 月 30 日にサポート終了 | AWS は IDE プラグインのユーザーに Kiro を案内しています。 [出典](https://aws.amazon.com/q/developer)                         |

## コントリビュート

[`data/agents.json`](data/agents.json) または [`data/tools.json`](data/tools.json) のエントリを追加・修正し、公式情報へのリンクを付けて pull request を送ってください。README はこれらのファイルから生成されるため、直接編集しないでください。詳しくは [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。
