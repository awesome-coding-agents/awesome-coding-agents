# Awesome Coding Agents [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

<p align="center"><img src="assets/banner.svg" alt="Awesome Coding Agents" width="100%"></p>

[English](README.md) · **Español** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Português (Brasil)](README.pt-BR.md) · [Türkçe](README.tr.md) · [简体中文](README.zh-CN.md)

> Agentes de programación con IA comparados lado a lado: agentes de terminal, de editor y en la nube, además de las herramientas que funcionan con todos ellos.

Los datos provienen de la documentación oficial de cada agente y se verificaron el 2026-12-03. Las estrellas y las fechas de última actualización se refrescan a diario (última vez: 2026-12-14). MCP ✓ significa que la documentación oficial describe soporte para MCP; — significa que no lo menciona.

Este README es una traducción del README en inglés; los datos son los mismos que en la versión en inglés.

## Contenido

- [Opciones rápidas](#opciones-rápidas)
- [Agentes de terminal](#agentes-de-terminal)
- [Agentes de editor y de escritorio](#agentes-de-editor-y-de-escritorio)
- [Agentes en la nube](#agentes-en-la-nube)
- [Instalación](#instalación)
- [Herramientas que funcionan con varios agentes](#herramientas-que-funcionan-con-varios-agentes)
  - [Ejecutar varios agentes lado a lado](#ejecutar-varios-agentes-lado-a-lado)
  - [Memoria y contexto del código](#memoria-y-contexto-del-código)
  - [Skills, subagentes y plugins](#skills-subagentes-y-plugins)
  - [Seguridad](#seguridad)
  - [Estándares](#estándares)
- [Renombrados, fusionados o discontinuados](#renombrados-fusionados-o-discontinuados)

## Opciones rápidas

| Si buscas                           | Prueba                                                                                                                                                                                 |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Gratis, sin suscripción             | Janus (solo modelos gratuitos), Junie CLI (modelo gratuito Junie Lite, oferta hasta el 31 de diciembre de 2026), Antigravity CLI (plan gratuito), Zed (gratis con tus propias claves). |
| Código abierto, con tu propia clave | OpenCode, goose, Codewhale, Cline, Kilo Code.                                                                                                                                          |
| Modelos locales                     | Aider, goose, Codewhale, Cline, Kilo Code.                                                                                                                                             |
| Usa la suscripción que ya pagas     | Claude Code (Claude), Codex CLI (ChatGPT), Copilot CLI (Copilot), Kimi Code CLI (Kimi), Qwen Code (Qwen).                                                                              |
| Sigue trabajando mientras no estás  | Claude Code on the web, Codex cloud, Copilot cloud agent, Devin, Jules.                                                                                                                |
| Varios agentes a la vez             | consulta *Ejecutar varios agentes lado a lado*.                                                                                                                                        |

## Agentes de terminal

| Agente                                                                              | Qué lo distingue                                                                                        | Modelos                                                                                 | MCP | Precio                                                                       | Licencia    |                                                             ★ | Actualizado |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | :-: | ---------------------------------------------------------------------------- | ----------- | ------------------------------------------------------------: | ----------- |
| [Aider](https://aider.chat/)                                                        | Mapea todo tu código y hace commit automático de cada cambio en git.                                    | Casi cualquier LLM, incluidos modelos locales                                           |  —  | Gratis, código abierto                                                       | Apache-2.0  |                      [50k](https://github.com/Aider-AI/aider) | 2026-05-22  |
| [Amp](https://ampcode.com/)                                                         | Cada hilo puede ejecutarse en su propia máquina en la nube (orb).                                       | Modelos de frontera de varios laboratorios, o tu propia suscripción de ChatGPT o Claude |  ✓  | Gratis con tu propia suscripción o clave; Individual $20/mes                 | Closed      |                                                             — | —           |
| [Antigravity CLI](https://antigravity.google/docs/overview?tab=cli)                 | Cliente de terminal de Google (`agy`) sobre el mismo motor que la app Antigravity.                      | Gemini 4 y 3.x, Claude Sonnet 5.5 y Opus 5.5                                            |  ✓  | Plan gratuito; más con los planes de Google AI                               | Closed      | [3.7k](https://github.com/google-antigravity/antigravity-cli) | 2026-12-12  |
| [Auggie](https://docs.augmentcode.com/cli/overview)                                 | El agente con motor de contexto de Augment en la terminal, con modo print para CI.                      | Claude, GPT, Gemini, Grok, DeepSeek, Kimi, GLM                                          |  ✓  | Standard $20/mes; Business $100/mes                                          | Not stated  |                  [298](https://github.com/augmentcode/auggie) | 2026-12-14  |
| [Claude Code](https://code.claude.com/docs/en/overview)                             | Plugins, skills, subagentes y hooks; lee AGENTS.md.                                                     | Claude; proveedores de terceros en la CLI y los IDE                                     |  ✓  | Suscripción de Claude o cuenta de Anthropic Console                          | Closed      |             [159k](https://github.com/anthropics/claude-code) | 2026-12-14  |
| [Codewhale](https://codewhale.net/)                                                 | Agente en Rust que no requiere cuenta y reparte el trabajo entre subagentes.                            | 105 modelos a través de 50 rutas de proveedores, además de ejecutores locales           |  ✓  | Gratis; usa tu clave o un modelo local                                       | MIT         |              [41k](https://github.com/codewhale-hq/Codewhale) | 2026-12-14  |
| [Codex CLI](https://github.com/openai/codex)                                        | Agente local de OpenAI; soporta skills y AGENTS.md.                                                     | OpenAI, con un plan de ChatGPT o clave de API                                           |  ✓  | ChatGPT Plus, Pro, Business, Edu o Enterprise, o clave de API                | Apache-2.0  |                                                          138k | 2026-12-14  |
| [Command Code](https://commandcode.ai/)                                             | Diseñado para modelos abiertos, con reparación de llamadas a herramientas.                              | Anthropic, OpenAI, Google, xAI, DeepSeek, Qwen, Kimi, GLM y más                         |  ✓  | Desde $1/mes                                                                 | Not stated  |         [4.3k](https://github.com/CommandCodeAI/command-code) | 2026-11-27  |
| [Copilot CLI](https://docs.github.com/en/copilot/concepts/agents/about-copilot-cli) | El agente de GitHub en la terminal; lee AGENTS.md, CLAUDE.md y GEMINI.md.                               | Modelos de Copilot; tu propio endpoint de OpenAI, Azure, Anthropic o compatible         |  ✓  | Suscripción de Copilot                                                       | Closed      |                  [12k](https://github.com/github/copilot-cli) | 2026-12-14  |
| [Crush](https://crush.charm.land/)                                                  | Agente de Charm en un solo binario, con soporte para LSP, en todos los sistemas operativos principales. | Cualquier API compatible con OpenAI o Anthropic                                         |  ✓  | Con tu propia clave                                                          | FSL-1.1-MIT |                 [30k](https://github.com/charmbracelet/crush) | 2026-12-14  |
| [DeepSeek Harness](https://deepseek.com/harness)                                    | Vista previa para desarrolladores donde todo, incluida la interfaz, es un plugin.                       | DeepSeek; otros endpoints compatibles con OpenAI                                        |  —  | Gratis; clave de API de DeepSeek                                             | MIT         |       [295k](https://github.com/deepseek-ai/deepseek-harness) | 2026-12-14  |
| [Droid](https://docs.factory.com/)                                                  | El agente de Factory, con máquinas persistentes en la nube para trabajo en segundo plano.               | Varios proveedores                                                                      |  ✓  | Gratis con tus propios modelos; Pro $20/mes                                  | Closed      |                                                             — | —           |
| [FuXi](https://github.com/fuxicodex/Fuxi)                                           | Un solo binario en Go con enrutamiento según el costo y conmutación por error entre proveedores.        | Modelos gestionados por FuXi o tus propias claves                                       |  ✓  | Requiere cuenta                                                              | Closed      |                                                          3.2k | 2026-11-24  |
| [Gemini CLI](https://geminicli.com/)                                                | Reemplazado por Antigravity CLI para usuarios sin pago y de Google One desde el 18 de junio de 2026.    | Gemini                                                                                  |  ✓  | Planes de pago de Google AI o clave de API                                   | Apache-2.0  |           [110k](https://github.com/google-gemini/gemini-cli) | 2026-12-14  |
| [Gonka Code](https://github.com/mustafa8907-png/gonka-code)                         | Coding agent powered by the Gonka decentralized GPU network.                                            | Gonka brokers (BYOK), Anthropic, OpenAI, Gemini, any OpenAI-compatible API              |  —  | Free; pay your model provider                                                | MIT         |                                                             1 | 2026-12-15  |
| [goose](https://goose-docs.ai/)                                                     | Agente de propósito general con recetas en YAML y más de 70 extensiones MCP.                            | Más de 85 proveedores, incluidos modelos locales                                        |  ✓  | Gratis; pagas a tu proveedor de modelos                                      | Apache-2.0  |                    [58k](https://github.com/aaif-goose/goose) | 2026-12-14  |
| [Grok CLI](https://github.com/superagent-ai/grok-cli)                               | Proyecto de la comunidad, no creado por xAI; skills, subagentes y hooks.                                | API de xAI Grok                                                                         |  ✓  | Gratis; clave de API de xAI                                                  | MIT         |                                                          3.5k | 2026-07-06  |
| [Janus](https://github.com/janus-sh/Janus)                                          | Basado en pi; envía cada solicitud al mejor modelo gratuito disponible en ese momento.                  | Modelos gratuitos a través de OpenRouter, Gemini y Groq                                 |  —  | Gratis                                                                       | MIT         |                                                          6.6k | 2026-11-26  |
| [jcode](https://jcode.sh/)                                                          | Harness en Rust para ejecutar muchos agentes en paralelo con poca memoria.                              | Modelos Claude y GPT                                                                    |  —  | Desde $10/mes, incluye $40 de crédito                                        | MIT         |                      [23k](https://github.com/1jehuang/jcode) | 2026-12-14  |
| [Junie CLI](https://junie.jetbrains.com/)                                           | Muestra el costo de cada sesión.                                                                        | Junie Lite gratuito, tu propia clave o créditos de JetBrains AI                         |  —  | Gratis con una cuenta de JetBrains (oferta hasta el 31 de diciembre de 2026) | Closed      |                                                             — | —           |
| [Kimi Code CLI](https://www.kimi.com/code/docs/en/)                                 | Reemplaza a la Kimi CLI en Python, ya archivada.                                                        | Kimi K3 y K3.1                                                                          |  ✓  | Membresía de Kimi                                                            | MIT         |               [8.4k](https://github.com/MoonshotAI/kimi-code) | 2026-12-14  |
| [Mistral Vibe](https://docs.mistral.ai/vibe/code/overview)                          | Pide confirmación antes de acciones riesgosas.                                                          | Mistral; modelos sin conexión                                                           |  ✓  | Incluido en tu plan de Mistral, con los límites del plan                     | Apache-2.0  |             [5.6k](https://github.com/mistralai/mistral-vibe) | 2026-12-11  |
| [Open Interpreter](https://github.com/openinterpreter/openinterpreter)              | Agente en Rust ajustado para modelos de bajo costo; puede emular los harnesses de otros agentes.        | Modelos abiertos; cualquier proveedor compatible con OpenAI                             |  ✓  | Gratis; con tu clave                                                         | Apache-2.0  |                                                           69k | 2026-12-14  |
| [OpenCode](https://opencode.ai/docs)                                                | Agente de código abierto con plugins y comandos personalizados.                                         | Muchos proveedores a través de /connect                                                 |  ✓  | Gratis; OpenCode Go opcional $10/mes                                         | MIT         |                 [233k](https://github.com/anomalyco/opencode) | 2026-12-14  |
| [pi](https://github.com/earendil-works/pi)                                          | Harness mínimo; deja fuera a propósito los subagentes y el modo de planificación.                       | OpenAI, Anthropic, Google y más                                                         |  —  | Gratis; suscripción o clave de API                                           | MIT         |                                                          127k | 2026-12-14  |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/overview)              | Skills, subagentes y hooks.                                                                             | Qwen, DeepSeek, MiniMax, Z.AI, Kimi, OpenRouter, personalizados                         |  ✓  | Suscripción Qwen Plus o Pro, o clave de API                                  | Apache-2.0  |                    [31k](https://github.com/QwenLM/qwen-code) | 2026-12-14  |
| [Warp](https://warp.dev/agent-cli)                                                  | CLI de agente más subagentes locales y en la nube.                                                      | OpenAI, Anthropic, Google, xAI, modelos abiertos; tus propias claves                    |  ✓  | Plan gratuito con tu propia clave; planes de pago                            | AGPL-3.0    |                     [66k](https://github.com/warpdotdev/warp) | 2026-12-14  |

<details>
<summary>Dónde más funciona cada agente</summary>

| Agente           | También funciona en                                           |
| ---------------- | ------------------------------------------------------------- |
| Aider            | Modo watch para IDE, navegador                                |
| Amp              | Apps web, de escritorio y móviles, orbs en la nube            |
| Antigravity CLI  | App de escritorio, extensiones para IDE, agentes remotos      |
| Auggie           | GitHub Actions                                                |
| Claude Code      | VS Code, JetBrains, escritorio, web, Slack                    |
| Codewhale        | Cliente de navegador, app de escritorio                       |
| Codex CLI        | Extensión para IDE, app de escritorio, Codex Web              |
| Command Code     | App de escritorio, sandboxes en la nube, extensiones para IDE |
| Copilot CLI      | Sesiones en la nube, ACP para editores                        |
| DeepSeek Harness | App de escritorio, interfaz web                               |
| Droid            | Escritorio, web, móvil, Slack, Jira, CI                       |
| Gemini CLI       | Integración con IDE                                           |
| Gonka Code       | Also ships gonka-cli (stdin/stdout)                           |
| goose            | App de escritorio, ACP para editores                          |
| Grok CLI         | Control remoto por Telegram                                   |
| jcode            | Betas de escritorio y iPhone, sesiones en la nube             |
| Junie CLI        | IDE de JetBrains, GitHub Action, GitLab CI                    |
| Kimi Code CLI    | App de escritorio, VS Code, web                               |
| Mistral Vibe     | VS Code, web, escritorio                                      |
| Open Interpreter | ACP para editores                                             |
| OpenCode         | App de escritorio, web                                        |
| pi               | SDK, modo RPC                                                 |
| Qwen Code        | VS Code (beta), Zed, JetBrains                                |
| Warp             | Terminal Warp, agentes en la nube                             |

</details>

## Agentes de editor y de escritorio

| Agente                                                               | Qué lo distingue                                                                       | Modelos                                                        | MCP | Precio                                                         | Licencia    |                                                ★ | Actualizado |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------- | :-: | -------------------------------------------------------------- | ----------- | -----------------------------------------------: | ----------- |
| [Cline](https://cline.bot/)                                          | Cada acción requiere tu aprobación.                                                    | Claude, GPT, Gemini, locales, cualquiera compatible con OpenAI |  ✓  | Gratis; paga la inferencia o usa tu clave; ClinePass $9.99/mes | Apache-2.0  |            [72k](https://github.com/cline/cline) | 2026-12-13  |
| Devin Desktop (formerly Windsurf)                                    | Centro de control para agentes locales y en la nube.                                   | Combina modelos de frontera                                    |  ✓  | Gratis; Pro $20/mes                                            | Closed      |                                                — | —           |
| [Grok Build (formerly Cursor)](https://docs.grok.com/build/overview) | El agente de Cursor, renombrado después de que Cursor pasara a formar parte de SpaceX. | Modelos de OpenAI, Anthropic, Gemini, SpaceXAI y Cursor        |  ✓  | Planes basados en créditos                                     | Closed      |                                                — | —           |
| [Kilo Code](https://kilo.ai/)                                        | Su CLI es un fork de OpenCode.                                                         | Más de 500 modelos, tus propias claves, modelos locales        |  ✓  | Tarifas del proveedor sin recargo                              | MIT         |      [28k](https://github.com/Kilo-Org/kilocode) | 2026-12-14  |
| [Kiro](https://kiro.dev/)                                            | Basado en especificaciones: specs, steering y hooks en una sola carpeta .kiro/.        | Claude, GPT, DeepSeek, Qwen o Auto                             |  ✓  | Gratis, 50 créditos; Pro $20/mes                               | Closed      |       [4.5k](https://github.com/kirodotdev/Kiro) | 2026-12-08  |
| [Zed](https://zed.dev/docs/ai)                                       | Editor nativo que ejecuta varios hilos de agente en paralelo.                          | Alojados por Zed, tus propias claves, suscripciones, locales   |  ✓  | Gratis con tus propias claves; Pro $10/mes                     | Open source |     [97k](https://github.com/zed-industries/zed) | 2026-12-14  |
| [Zoo Code](https://www.zoocode.dev)                                  | Continuación comunitaria de Roo Code, con modos Code, Architect, Ask y Debug.          | Claude, GPT, Gemini, Kimi, GLM, Grok, MiniMax y más            |  ✓  | No indicado                                                    | Apache-2.0  | [2.2k](https://github.com/Zoo-Code-Org/Zoo-Code) | 2026-12-14  |

## Agentes en la nube

| Agente                                                                                                    | Qué lo distingue                                                                                | Modelos                                              | MCP | Precio                                                             | Licencia |                                             ★ | Actualizado |
| --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------- | :-: | ------------------------------------------------------------------ | -------- | --------------------------------------------: | ----------- |
| [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web)                          | Sesiones de Claude Code en VMs en la nube que siguen ejecutándose y pueden abrir pull requests. | Claude                                               |  ✓  | Plan Pro, Max, Ultra, Team o Enterprise; sin cargo extra por la VM | Closed   |                                             — | —           |
| [Codex cloud](https://learn.chatgpt.com/codex/cloud)                                                      | Ejecuta tareas de Codex en espacios de trabajo en la nube y revisa pull requests.               | OpenAI                                               |  —  | Incluido en ChatGPT Plus, Pro y Business                           | Closed   |                                             — | —           |
| [Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent) | Investiga el repositorio, hace cambios en un entorno en la nube y abre pull requests.           | Modelos de Copilot, según el plan                    |  ✓  | Plan de pago de Copilot                                            | Closed   |                                             — | —           |
| [Devin](https://devin.ai/)                                                                                | Cada sesión se ejecuta en su propia VM y sigue funcionando con tu laptop cerrada.               | Combina modelos de frontera                          |  ✓  | Incluido desde Pro, $20/mes                                        | Closed   |                                             — | —           |
| [Grok Build cloud agents](https://docs.grok.com/build/agents-window/models-and-pricing)                   | Agentes en la nube y automatizaciones del antiguo equipo de Cursor.                             | Grok y Composer; modelos de terceros a precio de API |  —  | Plan Premium o superior                                            | Closed   |                                             — | —           |
| [Jules](https://jules.google/)                                                                            | Agente asíncrono que clona tu repositorio en una VM en la nube.                                 | Gemini                                               |  —  | Nivel gratuito, 15 tareas al día; Pro y Ultra                      | Closed   |                                             — | —           |
| [Kilo Cloud Agents](https://kilo.ai/docs/code-with-ai/platforms/cloud-agent)                              | Se ejecuta en un contenedor Linux aislado y puede hacer commit y push por ti.                   | Más de 500 modelos                                   |  —  | Cómputo desde $0.60/hora más el uso de modelos                     | MIT      |                                           28k | 2026-12-14  |
| [OpenHands](https://openhands.dev/)                                                                       | Ejecuta agentes en backends locales, Docker, VM o en la nube.                                   | Cualquier LLM; también puede ejecutar agentes ACP    |  ✓  | Gratis y de código abierto; nivel alojado gratuito                 | MIT      | [96k](https://github.com/OpenHands/OpenHands) | 2026-12-14  |

## Instalación

Instalaciones oficiales de una línea para macOS y Linux. Para Windows y otras opciones, sigue el enlace a la documentación de cada agente.

<details>
<summary>Mostrar comandos de instalación</summary>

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

## Herramientas que funcionan con varios agentes

### Ejecutar varios agentes lado a lado

- [cc-switch](https://ccswitch.io) ([repositorio](https://github.com/farion1231/cc-switch)) ★ 161k - App de escritorio para gestionar Claude Code, Codex, OpenCode, DeepSeek Harness y más desde un solo lugar.
- [Orca](https://orca.dev) ([repositorio](https://github.com/stablyai/orca)) ★ 183k - Ejecuta una flota de agentes (Claude Code, Codex, Grok y otros) con tus propias suscripciones.
- [Agent of Empires](https://github.com/agent-of-empires/agent-of-empires) ★ 5.5k - Gestiona varios agentes de Claude Code y OpenCode desde una TUI o la web, también en el móvil.
- [Vibe Kanban](https://www.vibekanban.com/) ([repositorio](https://github.com/BloopAI/vibe-kanban)) ★ 29k - Tablero kanban que asigna tareas a Claude Code, Codex u otros agentes.
- [Zeron](https://zeron.sh) ([repositorio](https://github.com/zeronsh/zeron)) ★ 4.0k - Plano de control nativo para Claude Code, Codex, Cursor, Devin y otros agentes.
- [claude_codex_bridge](https://github.com/SeemSeam/claude_codex_bridge) ★ 3.7k - Un espacio de trabajo visible para combinar Codex, Claude, Gemini, Kimi, Qwen, Copilot, pi y OpenCode.
- [Agentrove](https://github.com/Mng-dev-ai/agentrove) ★ 352 - Espacio de trabajo autoalojado para ejecutar Claude Code, Codex, Copilot, Cursor, Grok y OpenCode.

### Memoria y contexto del código

- [claude-mem](https://claude-mem.ai) ([repositorio](https://github.com/thedotmack/claude-mem)) ★ 123k - Mantiene el contexto entre sesiones para cualquier agente, capturando y comprimiendo lo que hizo.
- [codegraph](https://github.com/colbymchenry/codegraph) ★ 80k - Grafo de conocimiento del código preindexado que se mantiene sincronizado, para Claude Code, Codex, Gemini, Cursor y OpenCode.
- [planning-with-files](https://github.com/OthmanAdi/planning-with-files) ★ 29k - Planes basados en archivos que sobreviven a fallos y a tareas de larga duración.

### Skills, subagentes y plugins

- [wshobson/agents](https://github.com/wshobson/agents) ★ 44k - Plugins, agentes, skills y comandos para Claude Code, Codex, Cursor, OpenCode, Antigravity y Copilot.
- [awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) ★ 38k - Más de 1,000 skills para agentes de equipos oficiales y de la comunidad.
- [ECC](https://ecc.tools) ([repositorio](https://github.com/affaan-m/ECC)) ★ 323k - Complementos de skills, memoria y seguridad para harnesses de agentes.
- [agents-cli](https://github.com/google/agents-cli) ★ 6.6k - CLI y skills de Google que enseñan a cualquier agente de programación a construir y desplegar agentes de IA.

### Seguridad

- [cc-safety-net](https://github.com/kenryu42/cc-safety-net) ★ 2.2k - Bloquea comandos destructivos de git y del sistema de archivos antes de que un agente los ejecute.

### Estándares

- [AGENTS.md](https://agents.md) ([repositorio](https://github.com/agentsmd/agents.md)) ★ 26k - Archivo markdown simple que le indica a cualquier agente de programación cómo trabajar en tu repositorio.
- [Model Context Protocol](https://modelcontextprotocol.io) ([repositorio](https://github.com/modelcontextprotocol/servers)) ★ 93k - Forma estándar de conectar agentes con herramientas y datos; servidores de referencia.
- [Agent Client Protocol](https://agentclientprotocol.com) ([repositorio](https://github.com/agentclientprotocol/agent-client-protocol)) ★ 4.9k - Permite que editores como Zed y JetBrains ejecuten cualquier agente compatible.

## Renombrados, fusionados o discontinuados

| Antes                                          | Ahora                   | Cuándo                                    | Detalles                                                                                                                                     |
| ---------------------------------------------- | ----------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Cursor                                         | Grok Build              | 2026                                      | cursor.com dice "Cursor is now Grok Build" y que Cursor forma parte de SpaceX. [Fuente](https://cursor.com/)                                 |
| Windsurf                                       | Devin Desktop           | 2026                                      | windsurf.com redirige a Devin Desktop; los planes y precios no cambiaron. [Fuente](https://devin.ai/desktop)                                 |
| Continue                                       | Se unió a Cursor        | 2026                                      | El repositorio es de solo lectura y ya no se mantiene. [Fuente](https://github.com/continuedev/continue)                                     |
| Roo Code                                       | Cerrado                 | 15 de mayo de 2026                        | El README remite a Zoo Code, que continúa el proyecto, y a Cline. [Fuente](https://github.com/RooCodeInc/Roo-Code)                           |
| Gemini CLI (usuarios sin pago y de Google One) | Antigravity CLI         | 18 de junio de 2026                       | Los niveles de pago y las claves de API siguen funcionando con Gemini CLI. [Fuente](https://geminicli.com/docs/resources/quota-and-pricing/) |
| Kimi CLI (Python)                              | Kimi Code CLI           | 2026                                      | La versión en Python está archivada. [Fuente](https://github.com/MoonshotAI/kimi-cli)                                                        |
| OpenHands CLI                                  | Agent Canvas y SDK      | 2026                                      | La documentación indica que la CLI ya no se mantiene activamente. [Fuente](https://docs.openhands.dev/)                                      |
| DeepSeek-Reasonix                              | Archivado               | 2026                                      | Repositorio archivado. [Fuente](https://github.com/esengine/DeepSeek-Reasonix)                                                               |
| Plandex                                        | Sin actualizaciones     | desde oct. 2025                           | Último commit en octubre de 2025. [Fuente](https://github.com/plandex-ai/plandex)                                                            |
| Plugins de Amazon Q Developer para IDE         | Kiro (sugerido por AWS) | El soporte termina el 30 de abril de 2027 | AWS recomienda Kiro a los usuarios de los plugins para IDE. [Fuente](https://aws.amazon.com/q/developer)                                     |

## Contribuir

Agrega o corrige una entrada en [`data/agents.json`](data/agents.json) o [`data/tools.json`](data/tools.json) y abre un pull request con un enlace a la fuente oficial. Los README se generan a partir de esos archivos; no los edites a mano. Consulta [CONTRIBUTING.md](CONTRIBUTING.md).
