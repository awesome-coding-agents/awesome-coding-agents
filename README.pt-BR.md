# Awesome Coding Agents [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

<p align="center"><img src="assets/banner.svg" alt="Awesome Coding Agents" width="100%"></p>

[English](README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Português (Brasil)** · [Türkçe](README.tr.md) · [简体中文](README.zh-CN.md)

> Agentes de programação com IA comparados lado a lado: agentes de terminal, de editor e na nuvem, além das ferramentas que funcionam com todos eles.

As informações vêm da documentação oficial de cada agente e foram verificadas em 2026-12-03. As estrelas e as datas de última atualização são atualizadas diariamente (última: 2026-12-14). MCP ✓ significa que a documentação oficial descreve suporte a MCP; — significa que ela não menciona.

Este README é uma tradução do README em inglês; as informações são as mesmas da versão em inglês.

## Conteúdo

- [Escolhas rápidas](#escolhas-rápidas)
- [Agentes de terminal](#agentes-de-terminal)
- [Agentes de editor e desktop](#agentes-de-editor-e-desktop)
- [Agentes na nuvem](#agentes-na-nuvem)
- [Instalação](#instalação)
- [Ferramentas que funcionam com vários agentes](#ferramentas-que-funcionam-com-vários-agentes)
  - [Rodar vários agentes lado a lado](#rodar-vários-agentes-lado-a-lado)
  - [Memória e contexto do código](#memória-e-contexto-do-código)
  - [Skills, subagentes e plugins](#skills-subagentes-e-plugins)
  - [Segurança](#segurança)
  - [Padrões](#padrões)
- [Renomeados, incorporados ou descontinuados](#renomeados-incorporados-ou-descontinuados)

## Escolhas rápidas

| Se você quer                                 | Experimente                                                                                                                                                                           |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Grátis, sem assinatura                       | Janus (apenas modelos gratuitos), Junie CLI (modelo gratuito Junie Lite, oferta até 31 de dezembro de 2026), Antigravity CLI (plano gratuito), Zed (grátis com suas próprias chaves). |
| Código aberto, com sua própria chave         | OpenCode, goose, Codewhale, Cline, Kilo Code.                                                                                                                                         |
| Modelos locais                               | Aider, goose, Codewhale, Cline, Kilo Code.                                                                                                                                            |
| Use a assinatura que você já paga            | Claude Code (Claude), Codex CLI (ChatGPT), Copilot CLI (Copilot), Kimi Code CLI (Kimi), Qwen Code (Qwen).                                                                             |
| Continua trabalhando enquanto você está fora | Claude Code on the web, Codex cloud, Copilot cloud agent, Devin, Jules.                                                                                                               |
| Vários agentes ao mesmo tempo                | veja *Rodar vários agentes lado a lado*.                                                                                                                                              |

## Agentes de terminal

| Agente                                                                              | Destaque                                                                                               | Modelos                                                                                     | MCP | Preço                                                              | Licença     |                                                             ★ | Atualizado |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- | :-: | ------------------------------------------------------------------ | ----------- | ------------------------------------------------------------: | ---------- |
| [Aider](https://aider.chat/)                                                        | Mapeia todo o seu código e faz commit automático de cada alteração no git.                             | Quase qualquer LLM, incluindo modelos locais                                                |  —  | Grátis, código aberto                                              | Apache-2.0  |                      [50k](https://github.com/Aider-AI/aider) | 2026-05-22 |
| [Amp](https://ampcode.com/)                                                         | Cada thread pode rodar em sua própria máquina na nuvem (orb).                                          | Modelos de fronteira de vários laboratórios, ou sua própria assinatura do ChatGPT ou Claude |  ✓  | Grátis com sua própria assinatura ou chave; Individual $20/mês     | Closed      |                                                             — | —          |
| [Antigravity CLI](https://antigravity.google/docs/overview?tab=cli)                 | Cliente de terminal do Google (`agy`) com o mesmo motor do app Antigravity.                            | Gemini 4 e 3.x, Claude Sonnet 5.5 e Opus 5.5                                                |  ✓  | Plano gratuito; mais com os planos do Google AI                    | Closed      | [3.7k](https://github.com/google-antigravity/antigravity-cli) | 2026-12-12 |
| [Auggie](https://docs.augmentcode.com/cli/overview)                                 | O agente com motor de contexto da Augment no terminal, com modo print para CI.                         | Claude, GPT, Gemini, Grok, DeepSeek, Kimi, GLM                                              |  ✓  | Standard $20/mês; Business $100/mês                                | Not stated  |                  [298](https://github.com/augmentcode/auggie) | 2026-12-14 |
| [Claude Code](https://code.claude.com/docs/en/overview)                             | Plugins, skills, subagentes e hooks; lê AGENTS.md.                                                     | Claude; provedores de terceiros na CLI e nas IDEs                                           |  ✓  | Assinatura do Claude ou conta do Anthropic Console                 | Closed      |             [159k](https://github.com/anthropics/claude-code) | 2026-12-14 |
| [Codewhale](https://codewhale.net/)                                                 | Agente em Rust que não exige conta e divide o trabalho entre subagentes.                               | 105 modelos em 50 rotas de provedores, além de runners locais                               |  ✓  | Grátis; use sua chave ou um modelo local                           | MIT         |              [41k](https://github.com/codewhale-hq/Codewhale) | 2026-12-14 |
| [Codex CLI](https://github.com/openai/codex)                                        | Agente local da OpenAI; suporta skills e AGENTS.md.                                                    | OpenAI, via plano do ChatGPT ou chave de API                                                |  ✓  | ChatGPT Plus, Pro, Business, Edu ou Enterprise, ou chave de API    | Apache-2.0  |                                                          138k | 2026-12-14 |
| [Command Code](https://commandcode.ai/)                                             | Feito para modelos abertos, com correção de chamadas de ferramentas.                                   | Anthropic, OpenAI, Google, xAI, DeepSeek, Qwen, Kimi, GLM e outros                          |  ✓  | A partir de $1/mês                                                 | Not stated  |         [4.3k](https://github.com/CommandCodeAI/command-code) | 2026-11-27 |
| [Copilot CLI](https://docs.github.com/en/copilot/concepts/agents/about-copilot-cli) | O agente do GitHub no terminal; lê AGENTS.md, CLAUDE.md e GEMINI.md.                                   | Modelos do Copilot; seu próprio endpoint OpenAI, Azure, Anthropic ou compatível             |  ✓  | Assinatura do Copilot                                              | Closed      |                  [12k](https://github.com/github/copilot-cli) | 2026-12-14 |
| [Crush](https://crush.charm.land/)                                                  | Agente da Charm em um único binário, com suporte a LSP, em todos os principais sistemas operacionais.  | Qualquer API compatível com OpenAI ou Anthropic                                             |  ✓  | Use sua própria chave                                              | FSL-1.1-MIT |                 [30k](https://github.com/charmbracelet/crush) | 2026-12-14 |
| [DeepSeek Harness](https://deepseek.com/harness)                                    | Prévia para desenvolvedores em que tudo, inclusive a interface, é um plugin.                           | DeepSeek; outros endpoints compatíveis com OpenAI                                           |  —  | Grátis; chave de API da DeepSeek                                   | MIT         |       [295k](https://github.com/deepseek-ai/deepseek-harness) | 2026-12-14 |
| [Droid](https://docs.factory.com/)                                                  | O agente da Factory, com máquinas persistentes na nuvem para trabalho em segundo plano.                | Vários provedores                                                                           |  ✓  | Grátis com seus próprios modelos; Pro $20/mês                      | Closed      |                                                             — | —          |
| [FuXi](https://github.com/fuxicodex/Fuxi)                                           | Um único binário em Go com roteamento baseado em custo e failover entre provedores.                    | Modelos gerenciados pelo FuXi ou suas próprias chaves                                       |  ✓  | Requer conta                                                       | Closed      |                                                          3.2k | 2026-11-24 |
| [Gemini CLI](https://geminicli.com/)                                                | Substituído pelo Antigravity CLI para usuários não pagantes e do Google One desde 18 de junho de 2026. | Gemini                                                                                      |  ✓  | Planos pagos do Google AI ou chave de API                          | Apache-2.0  |           [110k](https://github.com/google-gemini/gemini-cli) | 2026-12-14 |
| [Gonka Code](https://github.com/mustafa8907-png/gonka-code)                         | Coding agent powered by the Gonka decentralized GPU network.                                           | Gonka brokers (BYOK), Anthropic, OpenAI, Gemini, any OpenAI-compatible API                  |  —  | Free; pay your model provider                                      | MIT         |                                                             1 | 2026-12-15 |
| [goose](https://goose-docs.ai/)                                                     | Agente de uso geral com receitas em YAML e mais de 70 extensões MCP.                                   | Mais de 85 provedores, incluindo modelos locais                                             |  ✓  | Grátis; você paga o provedor do modelo                             | Apache-2.0  |                    [58k](https://github.com/aaif-goose/goose) | 2026-12-14 |
| [Grok CLI](https://github.com/superagent-ai/grok-cli)                               | Projeto da comunidade, não feito pela xAI; skills, subagentes e hooks.                                 | API do xAI Grok                                                                             |  ✓  | Grátis; chave de API da xAI                                        | MIT         |                                                          3.5k | 2026-07-06 |
| [Janus](https://github.com/janus-sh/Janus)                                          | Baseado no pi; envia cada requisição ao melhor modelo gratuito disponível no momento.                  | Modelos gratuitos via OpenRouter, Gemini e Groq                                             |  —  | Grátis                                                             | MIT         |                                                          6.6k | 2026-11-26 |
| [jcode](https://jcode.sh/)                                                          | Harness em Rust para rodar muitos agentes em paralelo usando pouca memória.                            | Modelos Claude e GPT                                                                        |  —  | A partir de $10/mês, inclui $40 de crédito                         | MIT         |                      [23k](https://github.com/1jehuang/jcode) | 2026-12-14 |
| [Junie CLI](https://junie.jetbrains.com/)                                           | Mostra o custo de cada sessão.                                                                         | Junie Lite gratuito, sua própria chave ou créditos do JetBrains AI                          |  —  | Grátis com uma conta JetBrains (oferta até 31 de dezembro de 2026) | Closed      |                                                             — | —          |
| [Kimi Code CLI](https://www.kimi.com/code/docs/en/)                                 | Substitui a Kimi CLI em Python, que foi arquivada.                                                     | Kimi K3 e K3.1                                                                              |  ✓  | Assinatura do Kimi                                                 | MIT         |               [8.4k](https://github.com/MoonshotAI/kimi-code) | 2026-12-14 |
| [Mistral Vibe](https://docs.mistral.ai/vibe/code/overview)                          | Pede confirmação antes de ações arriscadas.                                                            | Mistral; modelos offline                                                                    |  ✓  | Incluído no seu plano da Mistral, com os limites do plano          | Apache-2.0  |             [5.6k](https://github.com/mistralai/mistral-vibe) | 2026-12-11 |
| [Open Interpreter](https://github.com/openinterpreter/openinterpreter)              | Agente em Rust ajustado para modelos de baixo custo; pode emular os harnesses de outros agentes.       | Modelos abertos; qualquer provedor compatível com OpenAI                                    |  ✓  | Grátis; use sua chave                                              | Apache-2.0  |                                                           69k | 2026-12-14 |
| [OpenCode](https://opencode.ai/docs)                                                | Agente de código aberto com plugins e comandos personalizados.                                         | Muitos provedores via /connect                                                              |  ✓  | Grátis; OpenCode Go opcional $10/mês                               | MIT         |                 [233k](https://github.com/anomalyco/opencode) | 2026-12-14 |
| [pi](https://github.com/earendil-works/pi)                                          | Harness minimalista; deixa de fora subagentes e modo de planejamento de propósito.                     | OpenAI, Anthropic, Google e outros                                                          |  —  | Grátis; assinatura ou chave de API                                 | MIT         |                                                          127k | 2026-12-14 |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/overview)              | Skills, subagentes e hooks.                                                                            | Qwen, DeepSeek, MiniMax, Z.AI, Kimi, OpenRouter, personalizados                             |  ✓  | Assinatura Qwen Plus ou Pro, ou chave de API                       | Apache-2.0  |                    [31k](https://github.com/QwenLM/qwen-code) | 2026-12-14 |
| [Warp](https://warp.dev/agent-cli)                                                  | CLI de agente mais subagentes locais e na nuvem.                                                       | OpenAI, Anthropic, Google, xAI, modelos abertos; suas próprias chaves                       |  ✓  | Plano gratuito com sua própria chave; planos pagos                 | AGPL-3.0    |                     [66k](https://github.com/warpdotdev/warp) | 2026-12-14 |

<details>
<summary>Onde mais cada agente roda</summary>

| Agente           | Também roda em                                      |
| ---------------- | --------------------------------------------------- |
| Aider            | Modo watch para IDE, navegador                      |
| Amp              | Apps web, desktop e mobile, orbs na nuvem           |
| Antigravity CLI  | App desktop, extensões para IDE, agentes remotos    |
| Auggie           | GitHub Actions                                      |
| Claude Code      | VS Code, JetBrains, desktop, web, Slack             |
| Codewhale        | Cliente no navegador, app desktop                   |
| Codex CLI        | Extensão para IDE, app desktop, Codex Web           |
| Command Code     | App desktop, sandboxes na nuvem, extensões para IDE |
| Copilot CLI      | Sessões na nuvem, ACP para editores                 |
| DeepSeek Harness | App desktop, interface web                          |
| Droid            | Desktop, web, mobile, Slack, Jira, CI               |
| Gemini CLI       | Integração com IDE                                  |
| Gonka Code       | Also ships gonka-cli (stdin/stdout)                 |
| goose            | App desktop, ACP para editores                      |
| Grok CLI         | Controle remoto pelo Telegram                       |
| jcode            | Betas para desktop e iPhone, sessões na nuvem       |
| Junie CLI        | IDEs da JetBrains, GitHub Action, GitLab CI         |
| Kimi Code CLI    | App desktop, VS Code, web                           |
| Mistral Vibe     | VS Code, web, desktop                               |
| Open Interpreter | ACP para editores                                   |
| OpenCode         | App desktop, web                                    |
| pi               | SDK, modo RPC                                       |
| Qwen Code        | VS Code (beta), Zed, JetBrains                      |
| Warp             | Terminal Warp, agentes na nuvem                     |

</details>

## Agentes de editor e desktop

| Agente                                                               | Destaque                                                                          | Modelos                                                        | MCP | Preço                                                               | Licença     |                                                ★ | Atualizado |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------- | :-: | ------------------------------------------------------------------- | ----------- | -----------------------------------------------: | ---------- |
| [Cline](https://cline.bot/)                                          | Toda ação precisa da sua aprovação.                                               | Claude, GPT, Gemini, locais, qualquer um compatível com OpenAI |  ✓  | Grátis; pague pela inferência ou use sua chave; ClinePass $9.99/mês | Apache-2.0  |            [72k](https://github.com/cline/cline) | 2026-12-13 |
| Devin Desktop (formerly Windsurf)                                    | Central de comando para agentes locais e na nuvem.                                | Combina modelos de fronteira                                   |  ✓  | Grátis; Pro $20/mês                                                 | Closed      |                                                — | —          |
| [Grok Build (formerly Cursor)](https://docs.grok.com/build/overview) | O agente do Cursor, renomeado depois que o Cursor passou a fazer parte da SpaceX. | Modelos da OpenAI, Anthropic, Gemini, SpaceXAI e Cursor        |  ✓  | Planos baseados em créditos                                         | Closed      |                                                — | —          |
| [Kilo Code](https://kilo.ai/)                                        | Sua CLI é um fork do OpenCode.                                                    | Mais de 500 modelos, suas próprias chaves, modelos locais      |  ✓  | Preço do provedor sem acréscimo                                     | MIT         |      [28k](https://github.com/Kilo-Org/kilocode) | 2026-12-14 |
| [Kiro](https://kiro.dev/)                                            | Orientado a especificações: specs, steering e hooks em uma única pasta .kiro/.    | Claude, GPT, DeepSeek, Qwen ou Auto                            |  ✓  | Grátis, 50 créditos; Pro $20/mês                                    | Closed      |       [4.5k](https://github.com/kirodotdev/Kiro) | 2026-12-08 |
| [Zed](https://zed.dev/docs/ai)                                       | Editor nativo que roda várias threads de agente em paralelo.                      | Hospedados pelo Zed, suas próprias chaves, assinaturas, locais |  ✓  | Grátis com suas próprias chaves; Pro $10/mês                        | Open source |     [97k](https://github.com/zed-industries/zed) | 2026-12-14 |
| [Zoo Code](https://www.zoocode.dev)                                  | Continuação comunitária do Roo Code, com os modos Code, Architect, Ask e Debug.   | Claude, GPT, Gemini, Kimi, GLM, Grok, MiniMax e outros         |  ✓  | Não informado                                                       | Apache-2.0  | [2.2k](https://github.com/Zoo-Code-Org/Zoo-Code) | 2026-12-14 |

## Agentes na nuvem

| Agente                                                                                                    | Destaque                                                                                  | Modelos                                              | MCP | Preço                                                              | Licença |                                             ★ | Atualizado |
| --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------- | :-: | ------------------------------------------------------------------ | ------- | --------------------------------------------: | ---------- |
| [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web)                          | Sessões do Claude Code em VMs na nuvem que continuam rodando e podem abrir pull requests. | Claude                                               |  ✓  | Plano Pro, Max, Ultra, Team ou Enterprise; sem custo extra pela VM | Closed  |                                             — | —          |
| [Codex cloud](https://learn.chatgpt.com/codex/cloud)                                                      | Executa tarefas do Codex em workspaces na nuvem e revisa pull requests.                   | OpenAI                                               |  —  | Incluído no ChatGPT Plus, Pro e Business                           | Closed  |                                             — | —          |
| [Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent) | Pesquisa o repositório, faz alterações em um ambiente na nuvem e abre pull requests.      | Modelos do Copilot, conforme o plano                 |  ✓  | Plano pago do Copilot                                              | Closed  |                                             — | —          |
| [Devin](https://devin.ai/)                                                                                | Cada sessão roda em sua própria VM e continua com o notebook fechado.                     | Combina modelos de fronteira                         |  ✓  | Incluído a partir do Pro, $20/mês                                  | Closed  |                                             — | —          |
| [Grok Build cloud agents](https://docs.grok.com/build/agents-window/models-and-pricing)                   | Agentes na nuvem e automações da antiga equipe do Cursor.                                 | Grok e Composer; modelos de terceiros a preço de API |  —  | Plano Premium ou superior                                          | Closed  |                                             — | —          |
| [Jules](https://jules.google/)                                                                            | Agente assíncrono que clona seu repositório em uma VM na nuvem.                           | Gemini                                               |  —  | Plano gratuito, 15 tarefas por dia; Pro e Ultra                    | Closed  |                                             — | —          |
| [Kilo Cloud Agents](https://kilo.ai/docs/code-with-ai/platforms/cloud-agent)                              | Roda em um contêiner Linux isolado e pode fazer commit e push por você.                   | Mais de 500 modelos                                  |  —  | Computação a partir de $0.60/hora mais o uso de modelos            | MIT     |                                           28k | 2026-12-14 |
| [OpenHands](https://openhands.dev/)                                                                       | Roda agentes em backends locais, Docker, VM ou na nuvem.                                  | Qualquer LLM; também pode rodar agentes ACP          |  ✓  | Grátis e de código aberto; plano hospedado gratuito                | MIT     | [96k](https://github.com/OpenHands/OpenHands) | 2026-12-14 |

## Instalação

Instalações oficiais de uma linha para macOS e Linux. Para Windows e outras opções, siga o link para a documentação de cada agente.

<details>
<summary>Mostrar comandos de instalação</summary>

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

## Ferramentas que funcionam com vários agentes

### Rodar vários agentes lado a lado

- [cc-switch](https://ccswitch.io) ([repositório](https://github.com/farion1231/cc-switch)) ★ 161k - App desktop para gerenciar Claude Code, Codex, OpenCode, DeepSeek Harness e outros em um só lugar.
- [Orca](https://orca.dev) ([repositório](https://github.com/stablyai/orca)) ★ 183k - Roda uma frota de agentes (Claude Code, Codex, Grok e outros) com suas próprias assinaturas.
- [Agent of Empires](https://github.com/agent-of-empires/agent-of-empires) ★ 5.5k - Gerencie vários agentes Claude Code e OpenCode por uma TUI ou pela web, inclusive no celular.
- [Vibe Kanban](https://www.vibekanban.com/) ([repositório](https://github.com/BloopAI/vibe-kanban)) ★ 29k - Quadro kanban que entrega tarefas ao Claude Code, Codex ou outros agentes.
- [Zeron](https://zeron.sh) ([repositório](https://github.com/zeronsh/zeron)) ★ 4.0k - Plano de controle nativo para Claude Code, Codex, Cursor, Devin e outros agentes.
- [claude_codex_bridge](https://github.com/SeemSeam/claude_codex_bridge) ★ 3.7k - Um workspace visível para combinar Codex, Claude, Gemini, Kimi, Qwen, Copilot, pi e OpenCode.
- [Agentrove](https://github.com/Mng-dev-ai/agentrove) ★ 352 - Workspace auto-hospedado para rodar Claude Code, Codex, Copilot, Cursor, Grok e OpenCode.

### Memória e contexto do código

- [claude-mem](https://claude-mem.ai) ([repositório](https://github.com/thedotmack/claude-mem)) ★ 123k - Mantém o contexto entre sessões para qualquer agente, capturando e comprimindo o que ele fez.
- [codegraph](https://github.com/colbymchenry/codegraph) ★ 80k - Grafo de conhecimento do código pré-indexado que se mantém sincronizado, para Claude Code, Codex, Gemini, Cursor e OpenCode.
- [planning-with-files](https://github.com/OthmanAdi/planning-with-files) ★ 29k - Planos baseados em arquivos que sobrevivem a falhas e a tarefas longas.

### Skills, subagentes e plugins

- [wshobson/agents](https://github.com/wshobson/agents) ★ 44k - Plugins, agentes, skills e comandos para Claude Code, Codex, Cursor, OpenCode, Antigravity e Copilot.
- [awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) ★ 38k - Mais de 1,000 skills para agentes, de equipes oficiais e da comunidade.
- [ECC](https://ecc.tools) ([repositório](https://github.com/affaan-m/ECC)) ★ 323k - Complementos de skills, memória e segurança para harnesses de agentes.
- [agents-cli](https://github.com/google/agents-cli) ★ 6.6k - CLI e skills do Google que ensinam qualquer agente de programação a criar e implantar agentes de IA.

### Segurança

- [cc-safety-net](https://github.com/kenryu42/cc-safety-net) ★ 2.2k - Bloqueia comandos destrutivos de git e do sistema de arquivos antes que um agente os execute.

### Padrões

- [AGENTS.md](https://agents.md) ([repositório](https://github.com/agentsmd/agents.md)) ★ 26k - Arquivo markdown simples que diz a qualquer agente de programação como trabalhar no seu repositório.
- [Model Context Protocol](https://modelcontextprotocol.io) ([repositório](https://github.com/modelcontextprotocol/servers)) ★ 93k - Forma padrão de conectar agentes a ferramentas e dados; servidores de referência.
- [Agent Client Protocol](https://agentclientprotocol.com) ([repositório](https://github.com/agentclientprotocol/agent-client-protocol)) ★ 4.9k - Permite que editores como Zed e JetBrains rodem qualquer agente compatível.

## Renomeados, incorporados ou descontinuados

| Antes                                              | Agora                    | Quando                                   | Detalhes                                                                                                                              |
| -------------------------------------------------- | ------------------------ | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Cursor                                             | Grok Build               | 2026                                     | cursor.com diz "Cursor is now Grok Build" e que o Cursor faz parte da SpaceX. [Fonte](https://cursor.com/)                            |
| Windsurf                                           | Devin Desktop            | 2026                                     | windsurf.com redireciona para o Devin Desktop; planos e preços continuaram os mesmos. [Fonte](https://devin.ai/desktop)               |
| Continue                                           | Juntou-se ao Cursor      | 2026                                     | O repositório está somente leitura e não é mais mantido. [Fonte](https://github.com/continuedev/continue)                             |
| Roo Code                                           | Encerrado                | 15 de maio de 2026                       | O README indica o Zoo Code, que dá continuidade ao projeto, e o Cline. [Fonte](https://github.com/RooCodeInc/Roo-Code)                |
| Gemini CLI (usuários não pagantes e do Google One) | Antigravity CLI          | 18 de junho de 2026                      | Planos pagos e chaves de API continuam funcionando com o Gemini CLI. [Fonte](https://geminicli.com/docs/resources/quota-and-pricing/) |
| Kimi CLI (Python)                                  | Kimi Code CLI            | 2026                                     | A versão em Python foi arquivada. [Fonte](https://github.com/MoonshotAI/kimi-cli)                                                     |
| OpenHands CLI                                      | Agent Canvas e SDK       | 2026                                     | A documentação diz que a CLI não é mais mantida ativamente. [Fonte](https://docs.openhands.dev/)                                      |
| DeepSeek-Reasonix                                  | Arquivado                | 2026                                     | Repositório arquivado. [Fonte](https://github.com/esengine/DeepSeek-Reasonix)                                                         |
| Plandex                                            | Sem atualizações         | desde out. 2025                          | Último commit em outubro de 2025. [Fonte](https://github.com/plandex-ai/plandex)                                                      |
| Plugins de IDE do Amazon Q Developer               | Kiro (sugerido pela AWS) | O suporte termina em 30 de abril de 2027 | A AWS indica o Kiro aos usuários dos plugins de IDE. [Fonte](https://aws.amazon.com/q/developer)                                      |

## Como contribuir

Adicione ou corrija uma entrada em [`data/agents.json`](data/agents.json) ou [`data/tools.json`](data/tools.json) e abra um pull request com um link para a fonte oficial. Os READMEs são gerados a partir desses arquivos; não os edite manualmente. Veja [CONTRIBUTING.md](CONTRIBUTING.md).
