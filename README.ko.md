# Awesome Coding Agents [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

<p align="center"><img src="assets/banner.svg" alt="Awesome Coding Agents" width="100%"></p>

[English](README.md) · [Español](README.es.md) · [日本語](README.ja.md) · **한국어** · [Português (Brasil)](README.pt-BR.md) · [Türkçe](README.tr.md) · [简体中文](README.zh-CN.md)

> AI 코딩 에이전트를 나란히 비교합니다. 터미널 에이전트, 에디터 에이전트, 클라우드 에이전트와 이들 모두에서 쓸 수 있는 도구를 다룹니다.

모든 정보는 각 에이전트의 공식 문서를 기준으로 하며 2026-12-03에 확인했습니다. 스타 수와 최근 업데이트 날짜는 매일 갱신됩니다(마지막 갱신: 2026-12-14). MCP ✓는 공식 문서에 MCP 지원이 명시되어 있다는 뜻이고, —는 언급이 없다는 뜻입니다.

이 README는 영어 README의 번역본이며, 내용은 영어판과 같습니다.

## 목차

- [빠른 추천](#빠른-추천)
- [터미널 에이전트](#터미널-에이전트)
- [에디터 및 데스크톱 에이전트](#에디터-및-데스크톱-에이전트)
- [클라우드 에이전트](#클라우드-에이전트)
- [설치](#설치)
- [여러 에이전트에서 쓸 수 있는 도구](#여러-에이전트에서-쓸-수-있는-도구)
  - [여러 에이전트 나란히 실행](#여러-에이전트-나란히-실행)
  - [메모리와 코드베이스 컨텍스트](#메모리와-코드베이스-컨텍스트)
  - [스킬, 서브에이전트, 플러그인](#스킬-서브에이전트-플러그인)
  - [안전](#안전)
  - [표준](#표준)
- [이름 변경, 통합 또는 중단](#이름-변경-통합-또는-중단)

## 빠른 추천

| 원하는 것             | 추천                                                                                                         |
| ----------------- | ---------------------------------------------------------------------------------------------------------- |
| 구독 없이 무료          | Janus(무료 모델만), Junie CLI(무료 Junie Lite 모델, 2026년 12월 31일까지 제공), Antigravity CLI(무료 플랜), Zed(자체 키 사용 시 무료). |
| 오픈 소스, 자체 키 사용    | OpenCode, goose, Codewhale, Cline, Kilo Code.                                                              |
| 로컬 모델             | Aider, goose, Codewhale, Cline, Kilo Code.                                                                 |
| 이미 결제 중인 구독 활용    | Claude Code(Claude), Codex CLI(ChatGPT), Copilot CLI(Copilot), Kimi Code CLI(Kimi), Qwen Code(Qwen).       |
| 자리를 비운 동안에도 계속 작업 | Claude Code on the web, Codex cloud, Copilot cloud agent, Devin, Jules.                                    |
| 여러 에이전트 동시 실행     | *여러 에이전트 나란히 실행* 참고.                                                                                       |

## 터미널 에이전트

| 에이전트                                                                                | 특징                                                              | 모델                                                                         | MCP | 가격                                                    | 라이선스        |                                                             ★ | 업데이트       |
| ----------------------------------------------------------------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------- | :-: | ----------------------------------------------------- | ----------- | ------------------------------------------------------------: | ---------- |
| [Aider](https://aider.chat/)                                                        | 코드베이스 전체를 매핑하고 변경할 때마다 git에 자동 커밋합니다.                           | 로컬 모델을 포함한 거의 모든 LLM                                                       |  —  | 무료, 오픈 소스                                             | Apache-2.0  |                      [50k](https://github.com/Aider-AI/aider) | 2026-05-22 |
| [Amp](https://ampcode.com/)                                                         | 각 스레드를 별도의 클라우드 머신(orb)에서 실행할 수 있습니다.                           | 여러 연구소의 프런티어 모델 또는 본인의 ChatGPT나 Claude 구독                                  |  ✓  | 본인 구독이나 키 사용 시 무료; Individual 월 $20                   | Closed      |                                                             — | —          |
| [Antigravity CLI](https://antigravity.google/docs/overview?tab=cli)                 | Antigravity 앱과 같은 엔진을 쓰는 Google의 터미널 클라이언트(`agy`).              | Gemini 4 및 3.x, Claude Sonnet 5.5 및 Opus 5.5                               |  ✓  | 무료 플랜; Google AI 플랜으로 사용량 확대                          | Closed      | [3.7k](https://github.com/google-antigravity/antigravity-cli) | 2026-12-12 |
| [Auggie](https://docs.augmentcode.com/cli/overview)                                 | Augment의 컨텍스트 엔진 기반 터미널 에이전트로, CI용 print 모드를 제공합니다.             | Claude, GPT, Gemini, Grok, DeepSeek, Kimi, GLM                             |  ✓  | Standard 월 $20; Business 월 $100                       | Not stated  |                  [298](https://github.com/augmentcode/auggie) | 2026-12-14 |
| [Claude Code](https://code.claude.com/docs/en/overview)                             | 플러그인, 스킬, 서브에이전트, 훅 지원; AGENTS.md를 읽습니다.                        | Claude; CLI와 IDE에서는 서드파티 제공자도 사용 가능                                        |  ✓  | Claude 구독 또는 Anthropic Console 계정                     | Closed      |             [159k](https://github.com/anthropics/claude-code) | 2026-12-14 |
| [Codewhale](https://codewhale.net/)                                                 | 계정이 필요 없고 작업을 서브에이전트에 나누어 맡기는 Rust 에이전트.                        | 50개 제공자 경로의 105개 모델과 로컬 러너                                                 |  ✓  | 무료; 자체 키나 로컬 모델 사용                                    | MIT         |              [41k](https://github.com/codewhale-hq/Codewhale) | 2026-12-14 |
| [Codex CLI](https://github.com/openai/codex)                                        | OpenAI의 로컬 에이전트; 스킬과 AGENTS.md를 지원합니다.                          | OpenAI, ChatGPT 플랜 또는 API 키로 사용                                            |  ✓  | ChatGPT Plus, Pro, Business, Edu, Enterprise 또는 API 키 | Apache-2.0  |                                                          138k | 2026-12-14 |
| [Command Code](https://commandcode.ai/)                                             | 오픈 모델용으로 만들어졌으며 도구 호출 복구 기능이 있습니다.                              | Anthropic, OpenAI, Google, xAI, DeepSeek, Qwen, Kimi, GLM 등                |  ✓  | 월 $1부터                                                | Not stated  |         [4.3k](https://github.com/CommandCodeAI/command-code) | 2026-11-27 |
| [Copilot CLI](https://docs.github.com/en/copilot/concepts/agents/about-copilot-cli) | GitHub의 터미널 에이전트; AGENTS.md, CLAUDE.md, GEMINI.md를 읽습니다.        | Copilot 모델; 본인의 OpenAI, Azure, Anthropic 또는 호환 엔드포인트                       |  ✓  | Copilot 구독                                            | Closed      |                  [12k](https://github.com/github/copilot-cli) | 2026-12-14 |
| [Crush](https://crush.charm.land/)                                                  | Charm의 단일 바이너리 에이전트로, LSP를 지원하며 주요 OS에서 모두 동작합니다.               | OpenAI 또는 Anthropic 호환 API                                                 |  ✓  | 자체 키 사용                                               | FSL-1.1-MIT |                 [30k](https://github.com/charmbracelet/crush) | 2026-12-14 |
| [DeepSeek Harness](https://deepseek.com/harness)                                    | UI를 포함한 모든 것이 플러그인인 개발자 프리뷰.                                    | DeepSeek; 기타 OpenAI 호환 엔드포인트                                               |  —  | 무료; DeepSeek API 키                                    | MIT         |       [295k](https://github.com/deepseek-ai/deepseek-harness) | 2026-12-14 |
| [Droid](https://docs.factory.com/)                                                  | Factory의 에이전트로, 백그라운드 작업용 상시 클라우드 머신을 제공합니다.                    | 여러 제공자                                                                     |  ✓  | 자체 모델 사용 시 무료; Pro 월 $20                              | Closed      |                                                             — | —          |
| [FuXi](https://github.com/fuxicodex/Fuxi)                                           | 비용을 고려한 라우팅과 제공자 장애 조치를 갖춘 단일 Go 바이너리.                          | FuXi 관리 모델 또는 자체 키                                                         |  ✓  | 계정 필요                                                 | Closed      |                                                          3.2k | 2026-11-24 |
| [Gemini CLI](https://geminicli.com/)                                                | 2026년 6월 18일부터 무료 및 Google One 사용자에게는 Antigravity CLI로 대체되었습니다. | Gemini                                                                     |  ✓  | 유료 Google AI 플랜 또는 API 키                              | Apache-2.0  |           [110k](https://github.com/google-gemini/gemini-cli) | 2026-12-14 |
| [Gonka Code](https://github.com/mustafa8907-png/gonka-code)                         | Coding agent powered by the Gonka decentralized GPU network.    | Gonka brokers (BYOK), Anthropic, OpenAI, Gemini, any OpenAI-compatible API |  —  | Free; pay your model provider                         | MIT         |                                                             1 | 2026-12-15 |
| [goose](https://goose-docs.ai/)                                                     | YAML 레시피와 70개 이상의 MCP 확장을 갖춘 범용 에이전트.                           | 로컬 모델을 포함한 85개 이상의 제공자                                                     |  ✓  | 무료; 모델 제공자 비용만 지불                                     | Apache-2.0  |                    [58k](https://github.com/aaif-goose/goose) | 2026-12-14 |
| [Grok CLI](https://github.com/superagent-ai/grok-cli)                               | xAI가 만든 것이 아닌 커뮤니티 프로젝트; 스킬, 서브에이전트, 훅 지원.                      | xAI Grok API                                                               |  ✓  | 무료; xAI API 키                                         | MIT         |                                                          3.5k | 2026-07-06 |
| [Janus](https://github.com/janus-sh/Janus)                                          | pi 기반; 각 요청을 현재 사용 가능한 최적의 무료 모델로 라우팅합니다.                       | OpenRouter, Gemini, Groq를 통한 무료 모델                                         |  —  | 무료                                                    | MIT         |                                                          6.6k | 2026-11-26 |
| [jcode](https://jcode.sh/)                                                          | 적은 메모리로 여러 에이전트를 병렬 실행하는 Rust 하네스.                              | Claude 및 GPT 모델                                                            |  —  | 월 $10부터, $40 크레딧 포함                                   | MIT         |                      [23k](https://github.com/1jehuang/jcode) | 2026-12-14 |
| [Junie CLI](https://junie.jetbrains.com/)                                           | 세션별 비용을 보여 줍니다.                                                 | 무료 Junie Lite, 자체 키 또는 JetBrains AI 크레딧                                    |  —  | JetBrains 계정으로 무료(2026년 12월 31일까지 제공)                 | Closed      |                                                             — | —          |
| [Kimi Code CLI](https://www.kimi.com/code/docs/en/)                                 | 보관 처리된 Python 버전 Kimi CLI를 대체합니다.                               | Kimi K3 및 K3.1                                                             |  ✓  | Kimi 멤버십                                              | MIT         |               [8.4k](https://github.com/MoonshotAI/kimi-code) | 2026-12-14 |
| [Mistral Vibe](https://docs.mistral.ai/vibe/code/overview)                          | 위험한 작업 전에는 확인을 요청합니다.                                           | Mistral; 오프라인 모델                                                           |  ✓  | Mistral 플랜에 포함, 플랜 한도 적용                              | Apache-2.0  |             [5.6k](https://github.com/mistralai/mistral-vibe) | 2026-12-11 |
| [Open Interpreter](https://github.com/openinterpreter/openinterpreter)              | 저비용 모델에 맞춘 Rust 에이전트; 다른 에이전트의 하네스를 흉내 낼 수 있습니다.                | 오픈 모델; 모든 OpenAI 호환 제공자                                                    |  ✓  | 무료; 자체 키 사용                                           | Apache-2.0  |                                                           69k | 2026-12-14 |
| [OpenCode](https://opencode.ai/docs)                                                | 플러그인과 사용자 정의 명령을 지원하는 오픈 소스 에이전트.                               | /connect로 여러 제공자 연결                                                        |  ✓  | 무료; 선택형 OpenCode Go 월 $10                             | MIT         |                 [233k](https://github.com/anomalyco/opencode) | 2026-12-14 |
| [pi](https://github.com/earendil-works/pi)                                          | 최소한의 하네스; 서브에이전트와 plan 모드를 의도적으로 넣지 않았습니다.                      | OpenAI, Anthropic, Google 등                                                |  —  | 무료; 구독 또는 API 키                                       | MIT         |                                                          127k | 2026-12-14 |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/overview)              | 스킬, 서브에이전트, 훅 지원.                                               | Qwen, DeepSeek, MiniMax, Z.AI, Kimi, OpenRouter, 사용자 정의                    |  ✓  | Qwen Plus 또는 Pro 구독, 또는 API 키                         | Apache-2.0  |                    [31k](https://github.com/QwenLM/qwen-code) | 2026-12-14 |
| [Warp](https://warp.dev/agent-cli)                                                  | 에이전트 CLI와 로컬 및 클라우드 서브에이전트.                                     | OpenAI, Anthropic, Google, xAI, 오픈 모델; 자체 키                                |  ✓  | 자체 키 사용 시 무료 플랜; 유료 플랜                                | AGPL-3.0    |                     [66k](https://github.com/warpdotdev/warp) | 2026-12-14 |

<details>
<summary>각 에이전트를 사용할 수 있는 다른 환경</summary>

| 에이전트             | 다른 실행 환경                                |
| ---------------- | --------------------------------------- |
| Aider            | IDE 감시 모드, 브라우저                         |
| Amp              | 웹, 데스크톱 및 모바일 앱, 클라우드 orb               |
| Antigravity CLI  | 데스크톱 앱, IDE 확장, 원격 에이전트                 |
| Auggie           | GitHub Actions                          |
| Claude Code      | VS Code, JetBrains, 데스크톱, 웹, Slack      |
| Codewhale        | 브라우저 클라이언트, 데스크톱 앱                      |
| Codex CLI        | IDE 확장, 데스크톱 앱, Codex Web               |
| Command Code     | 데스크톱 앱, 클라우드 샌드박스, IDE 확장               |
| Copilot CLI      | 클라우드 세션, 에디터용 ACP                       |
| DeepSeek Harness | 데스크톱 앱, 웹 UI                            |
| Droid            | 데스크톱, 웹, 모바일, Slack, Jira, CI           |
| Gemini CLI       | IDE 통합                                  |
| Gonka Code       | Also ships gonka-cli (stdin/stdout)     |
| goose            | 데스크톱 앱, 에디터용 ACP                        |
| Grok CLI         | Telegram 원격 제어                          |
| jcode            | 데스크톱 및 iPhone 베타, 클라우드 세션               |
| Junie CLI        | JetBrains IDE, GitHub Action, GitLab CI |
| Kimi Code CLI    | 데스크톱 앱, VS Code, 웹                      |
| Mistral Vibe     | VS Code, 웹, 데스크톱                        |
| Open Interpreter | 에디터용 ACP                                |
| OpenCode         | 데스크톱 앱, 웹                               |
| pi               | SDK, RPC 모드                             |
| Qwen Code        | VS Code(베타), Zed, JetBrains             |
| Warp             | Warp 터미널, 클라우드 에이전트                     |

</details>

## 에디터 및 데스크톱 에이전트

| 에이전트                                                                 | 특징                                                                 | 모델                                              | MCP | 가격                                         | 라이선스        |                                                ★ | 업데이트       |
| -------------------------------------------------------------------- | ------------------------------------------------------------------ | ----------------------------------------------- | :-: | ------------------------------------------ | ----------- | -----------------------------------------------: | ---------- |
| [Cline](https://cline.bot/)                                          | 모든 작업에 사용자 승인이 필요합니다.                                              | Claude, GPT, Gemini, 로컬, 모든 OpenAI 호환 모델        |  ✓  | 무료; 추론 비용 지불 또는 자체 키 사용; ClinePass 월 $9.99 | Apache-2.0  |            [72k](https://github.com/cline/cline) | 2026-12-13 |
| Devin Desktop (formerly Windsurf)                                    | 로컬 및 클라우드 에이전트를 관리하는 커맨드 센터.                                       | 여러 프런티어 모델 혼합                                   |  ✓  | 무료; Pro 월 $20                              | Closed      |                                                — | —          |
| [Grok Build (formerly Cursor)](https://docs.grok.com/build/overview) | Cursor가 SpaceX에 합류한 뒤 이름이 바뀐 Cursor의 에이전트.                         | OpenAI, Anthropic, Gemini, SpaceXAI 및 Cursor 모델 |  ✓  | 크레딧 기반 플랜                                  | Closed      |                                                — | —          |
| [Kilo Code](https://kilo.ai/)                                        | CLI는 OpenCode의 포크입니다.                                              | 500개 이상의 모델, 자체 키, 로컬 모델                        |  ✓  | 추가 수수료 없이 제공자 요금 그대로                       | MIT         |      [28k](https://github.com/Kilo-Org/kilocode) | 2026-12-14 |
| [Kiro](https://kiro.dev/)                                            | 스펙 중심: 스펙, 스티어링, 훅을 하나의 .kiro/ 폴더에서 관리합니다.                         | Claude, GPT, DeepSeek, Qwen 또는 Auto             |  ✓  | 무료, 50 크레딧; Pro 월 $20                      | Closed      |       [4.5k](https://github.com/kirodotdev/Kiro) | 2026-12-08 |
| [Zed](https://zed.dev/docs/ai)                                       | 여러 에이전트 스레드를 병렬로 실행하는 네이티브 에디터.                                    | Zed 호스팅, 자체 키, 구독, 로컬                           |  ✓  | 자체 키 사용 시 무료; Pro 월 $10                    | Open source |     [97k](https://github.com/zed-industries/zed) | 2026-12-14 |
| [Zoo Code](https://www.zoocode.dev)                                  | Roo Code를 커뮤니티가 이어받은 프로젝트로, Code, Architect, Ask, Debug 모드를 제공합니다. | Claude, GPT, Gemini, Kimi, GLM, Grok, MiniMax 등 |  ✓  | 명시되지 않음                                    | Apache-2.0  | [2.2k](https://github.com/Zoo-Code-Org/Zoo-Code) | 2026-12-14 |

## 클라우드 에이전트

| 에이전트                                                                                                      | 특징                                                     | 모델                               | MCP | 가격                                                  | 라이선스   |                                             ★ | 업데이트       |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | -------------------------------- | :-: | --------------------------------------------------- | ------ | --------------------------------------------: | ---------- |
| [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web)                          | 클라우드 VM에서 계속 실행되며 pull request를 열 수 있는 Claude Code 세션. | Claude                           |  ✓  | Pro, Max, Ultra, Team 또는 Enterprise 플랜; VM 추가 요금 없음 | Closed |                                             — | —          |
| [Codex cloud](https://learn.chatgpt.com/codex/cloud)                                                      | 클라우드 워크스페이스에서 Codex 작업을 실행하고 pull request를 리뷰합니다.      | OpenAI                           |  —  | ChatGPT Plus, Pro, Business에 포함                     | Closed |                                             — | —          |
| [Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent) | 저장소를 조사하고 클라우드 환경에서 변경한 뒤 pull request를 엽니다.           | 플랜별 Copilot 모델                   |  ✓  | 유료 Copilot 플랜                                       | Closed |                                             — | —          |
| [Devin](https://devin.ai/)                                                                                | 각 세션이 별도 VM에서 실행되며 노트북을 닫아도 계속 진행됩니다.                  | 여러 프런티어 모델 혼합                    |  ✓  | Pro(월 $20)부터 포함                                     | Closed |                                             — | —          |
| [Grok Build cloud agents](https://docs.grok.com/build/agents-window/models-and-pricing)                   | 옛 Cursor 팀의 클라우드 에이전트와 자동화.                            | Grok 및 Composer; 서드파티 모델은 API 가격 |  —  | Premium 플랜 이상                                       | Closed |                                             — | —          |
| [Jules](https://jules.google/)                                                                            | 저장소를 클라우드 VM에 클론해 작업하는 비동기 에이전트.                       | Gemini                           |  —  | 무료 티어(하루 15개 작업); Pro 및 Ultra                       | Closed |                                             — | —          |
| [Kilo Cloud Agents](https://kilo.ai/docs/code-with-ai/platforms/cloud-agent)                              | 격리된 Linux 컨테이너에서 실행되며 대신 커밋하고 푸시할 수 있습니다.              | 500개 이상의 모델                      |  —  | 컴퓨팅 시간당 $0.60부터, 모델 사용량 별도                          | MIT    |                                           28k | 2026-12-14 |
| [OpenHands](https://openhands.dev/)                                                                       | 로컬, Docker, VM 또는 클라우드 백엔드에서 에이전트를 실행합니다.              | 모든 LLM; ACP 에이전트도 실행 가능          |  ✓  | 무료 오픈 소스; 무료 호스팅 티어                                 | MIT    | [96k](https://github.com/OpenHands/OpenHands) | 2026-12-14 |

## 설치

macOS와 Linux용 공식 한 줄 설치 명령입니다. Windows 및 기타 설치 방법은 각 에이전트 문서 링크를 참고하세요.

<details>
<summary>설치 명령 보기</summary>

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

## 여러 에이전트에서 쓸 수 있는 도구

### 여러 에이전트 나란히 실행

- [cc-switch](https://ccswitch.io) ([저장소](https://github.com/farion1231/cc-switch)) ★ 161k - Claude Code, Codex, OpenCode, DeepSeek Harness 등을 한곳에서 관리하는 데스크톱 앱.
- [Orca](https://orca.dev) ([저장소](https://github.com/stablyai/orca)) ★ 183k - 본인 구독으로 여러 에이전트(Claude Code, Codex, Grok 등)를 함께 실행합니다.
- [Agent of Empires](https://github.com/agent-of-empires/agent-of-empires) ★ 5.5k - TUI나 웹(모바일 포함)에서 여러 Claude Code 및 OpenCode 에이전트를 관리합니다.
- [Vibe Kanban](https://www.vibekanban.com/) ([저장소](https://github.com/BloopAI/vibe-kanban)) ★ 29k - Claude Code, Codex 등 에이전트에 작업을 넘기는 칸반 보드.
- [Zeron](https://zeron.sh) ([저장소](https://github.com/zeronsh/zeron)) ★ 4.0k - Claude Code, Codex, Cursor, Devin 등 에이전트를 위한 네이티브 컨트롤 플레인.
- [claude_codex_bridge](https://github.com/SeemSeam/claude_codex_bridge) ★ 3.7k - Codex, Claude, Gemini, Kimi, Qwen, Copilot, pi, OpenCode를 함께 쓰는 하나의 가시적 워크스페이스.
- [Agentrove](https://github.com/Mng-dev-ai/agentrove) ★ 352 - Claude Code, Codex, Copilot, Cursor, Grok, OpenCode를 실행하는 셀프 호스팅 워크스페이스.

### 메모리와 코드베이스 컨텍스트

- [claude-mem](https://claude-mem.ai) ([저장소](https://github.com/thedotmack/claude-mem)) ★ 123k - 에이전트가 한 작업을 수집하고 압축해 세션 간 컨텍스트를 유지합니다. 모든 에이전트에서 사용 가능.
- [codegraph](https://github.com/colbymchenry/codegraph) ★ 80k - Claude Code, Codex, Gemini, Cursor, OpenCode용으로 항상 동기화되는 사전 인덱싱 코드 지식 그래프.
- [planning-with-files](https://github.com/OthmanAdi/planning-with-files) ★ 29k - 크래시나 장시간 작업에도 유지되는 파일 기반 계획.

### 스킬, 서브에이전트, 플러그인

- [wshobson/agents](https://github.com/wshobson/agents) ★ 44k - Claude Code, Codex, Cursor, OpenCode, Antigravity, Copilot용 플러그인, 에이전트, 스킬, 명령.
- [awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) ★ 38k - 공식 팀과 커뮤니티가 만든 1,000개 이상의 에이전트 스킬.
- [ECC](https://ecc.tools) ([저장소](https://github.com/affaan-m/ECC)) ★ 323k - 에이전트 하네스용 스킬, 메모리, 보안 애드온.
- [agents-cli](https://github.com/google/agents-cli) ★ 6.6k - 모든 코딩 에이전트가 AI 에이전트를 만들고 배포하도록 가르치는 Google의 CLI와 스킬.

### 안전

- [cc-safety-net](https://github.com/kenryu42/cc-safety-net) ★ 2.2k - 에이전트가 실행하기 전에 파괴적인 git 및 파일 시스템 명령을 차단합니다.

### 표준

- [AGENTS.md](https://agents.md) ([저장소](https://github.com/agentsmd/agents.md)) ★ 26k - 저장소에서 작업하는 방법을 코딩 에이전트에 알려 주는 일반 마크다운 파일.
- [Model Context Protocol](https://modelcontextprotocol.io) ([저장소](https://github.com/modelcontextprotocol/servers)) ★ 93k - 에이전트를 도구와 데이터에 연결하는 표준 방식; 참조 서버 제공.
- [Agent Client Protocol](https://agentclientprotocol.com) ([저장소](https://github.com/agentclientprotocol/agent-client-protocol)) ★ 4.9k - Zed, JetBrains 같은 에디터에서 호환되는 모든 에이전트를 실행할 수 있게 합니다.

## 이름 변경, 통합 또는 중단

| 이전                              | 현재                 | 시기                 | 세부 정보                                                                                                       |
| ------------------------------- | ------------------ | ------------------ | ----------------------------------------------------------------------------------------------------------- |
| Cursor                          | Grok Build         | 2026               | cursor.com에 "Cursor is now Grok Build"라는 문구와 함께 Cursor가 SpaceX의 일부가 되었다고 나와 있습니다. [출처](https://cursor.com/) |
| Windsurf                        | Devin Desktop      | 2026               | windsurf.com은 Devin Desktop으로 리디렉션되며, 플랜과 가격은 그대로입니다. [출처](https://devin.ai/desktop)                        |
| Continue                        | Cursor에 합류         | 2026               | 저장소는 읽기 전용이며 더 이상 유지 관리되지 않습니다. [출처](https://github.com/continuedev/continue)                               |
| Roo Code                        | 서비스 종료             | 2026년 5월 15일       | README는 프로젝트를 이어받은 Zoo Code와 Cline을 안내합니다. [출처](https://github.com/RooCodeInc/Roo-Code)                     |
| Gemini CLI(무료 및 Google One 사용자) | Antigravity CLI    | 2026년 6월 18일       | 유료 티어와 API 키는 Gemini CLI에서 계속 사용할 수 있습니다. [출처](https://geminicli.com/docs/resources/quota-and-pricing/)     |
| Kimi CLI(Python)                | Kimi Code CLI      | 2026               | Python 버전은 보관 처리되었습니다. [출처](https://github.com/MoonshotAI/kimi-cli)                                         |
| OpenHands CLI                   | Agent Canvas 및 SDK | 2026               | 문서에 따르면 CLI는 더 이상 활발히 유지 관리되지 않습니다. [출처](https://docs.openhands.dev/)                                       |
| DeepSeek-Reasonix               | 보관됨                | 2026               | 저장소가 보관 처리되었습니다. [출처](https://github.com/esengine/DeepSeek-Reasonix)                                        |
| Plandex                         | 업데이트 없음            | 2025년 10월 이후       | 마지막 커밋은 2025년 10월입니다. [출처](https://github.com/plandex-ai/plandex)                                           |
| Amazon Q Developer IDE 플러그인     | Kiro(AWS 권장)       | 2027년 4월 30일 지원 종료 | AWS는 IDE 플러그인 사용자에게 Kiro를 안내합니다. [출처](https://aws.amazon.com/q/developer)                                   |

## 기여하기

[`data/agents.json`](data/agents.json) 또는 [`data/tools.json`](data/tools.json)에서 항목을 추가하거나 수정하고, 공식 출처 링크와 함께 pull request를 열어 주세요. README는 이 파일들로부터 생성되므로 직접 수정하지 마세요. [CONTRIBUTING.md](CONTRIBUTING.md)을 참고하세요.
