# Awesome Coding Agents [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

<p align="center"><img src="assets/banner.svg" alt="Awesome Coding Agents" width="100%"></p>

[English](README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Português (Brasil)](README.pt-BR.md) · **Türkçe** · [简体中文](README.zh-CN.md)

> AI kodlama agent'larının yan yana karşılaştırması: terminal agent'ları, editör agent'ları ve bulut agent'ları ile hepsinde çalışan araçlar.

Bilgiler her agent'ın resmi dokümantasyonundan alınmış ve 2026-12-03 tarihinde kontrol edilmiştir. Yıldız sayıları ve son güncelleme tarihleri her gün yenilenir (son: 2026-12-14). MCP ✓, resmi dokümantasyonun MCP desteğini belirttiği anlamına gelir; — ise bu konuda bilgi olmadığını gösterir.

Bu README, İngilizce README'nin çevirisidir; içerdiği bilgiler İngilizce sürümle aynıdır.

## İçindekiler

- [Hızlı seçimler](#hızlı-seçimler)
- [Terminal agent'ları](#terminal-agentları)
- [Editör ve masaüstü agent'ları](#editör-ve-masaüstü-agentları)
- [Bulut agent'ları](#bulut-agentları)
- [Kurulum](#kurulum)
- [Birden fazla agent'la çalışan araçlar](#birden-fazla-agentla-çalışan-araçlar)
  - [Birden fazla agent'ı yan yana çalıştırın](#birden-fazla-agentı-yan-yana-çalıştırın)
  - [Bellek ve kod tabanı bağlamı](#bellek-ve-kod-tabanı-bağlamı)
  - [Skill'ler, subagent'lar ve plugin'ler](#skilller-subagentlar-ve-pluginler)
  - [Güvenlik](#güvenlik)
  - [Standartlar](#standartlar)
- [Adı değişen, birleşen veya sonlandırılanlar](#adı-değişen-birleşen-veya-sonlandırılanlar)

## Hızlı seçimler

| İhtiyacınız                         | Öneri                                                                                                                                                                               |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ücretsiz, abonelik gerekmez         | Janus (yalnızca ücretsiz modeller), Junie CLI (ücretsiz Junie Lite modeli, teklif 31 Aralık 2026'ya kadar), Antigravity CLI (ücretsiz plan), Zed (kendi anahtarlarınızla ücretsiz). |
| Açık kaynak, kendi anahtarınızla    | OpenCode, goose, Codewhale, Cline, Kilo Code.                                                                                                                                       |
| Yerel modeller                      | Aider, goose, Codewhale, Cline, Kilo Code.                                                                                                                                          |
| Zaten ödediğiniz aboneliği kullanın | Claude Code (Claude), Codex CLI (ChatGPT), Copilot CLI (Copilot), Kimi Code CLI (Kimi), Qwen Code (Qwen).                                                                           |
| Siz yokken çalışmaya devam eder     | Claude Code on the web, Codex cloud, Copilot cloud agent, Devin, Jules.                                                                                                             |
| Aynı anda birden fazla agent        | bkz. *Birden fazla agent'ı yan yana çalıştırın*.                                                                                                                                    |

## Terminal agent'ları

| Agent                                                                               | Öne çıkan özellik                                                                                        | Modeller                                                                         | MCP | Fiyat                                                               | Lisans      |                                                             ★ | Güncelleme |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | :-: | ------------------------------------------------------------------- | ----------- | ------------------------------------------------------------: | ---------- |
| [Aider](https://aider.chat/)                                                        | Kod tabanınızın tamamını haritalar ve her değişikliği otomatik olarak git'e commit'ler.                  | Yerel modeller dahil neredeyse her LLM                                           |  —  | Ücretsiz, açık kaynak                                               | Apache-2.0  |                      [50k](https://github.com/Aider-AI/aider) | 2026-05-22 |
| [Amp](https://ampcode.com/)                                                         | Her thread kendi bulut makinesinde (orb) çalışabilir.                                                    | Birçok laboratuvarın öncü modelleri veya kendi ChatGPT ya da Claude aboneliğiniz |  ✓  | Kendi aboneliğiniz veya anahtarınızla ücretsiz; Individual $20/ay   | Closed      |                                                             — | —          |
| [Antigravity CLI](https://antigravity.google/docs/overview?tab=cli)                 | Google'ın Antigravity uygulamasıyla aynı motoru kullanan terminal istemcisi (`agy`).                     | Gemini 4 ve 3.x, Claude Sonnet 5.5 ve Opus 5.5                                   |  ✓  | Ücretsiz plan; Google AI planlarıyla daha fazlası                   | Closed      | [3.7k](https://github.com/google-antigravity/antigravity-cli) | 2026-12-12 |
| [Auggie](https://docs.augmentcode.com/cli/overview)                                 | Augment'in context engine tabanlı terminal agent'ı; CI için print modu var.                              | Claude, GPT, Gemini, Grok, DeepSeek, Kimi, GLM                                   |  ✓  | Standard $20/ay; Business $100/ay                                   | Not stated  |                  [298](https://github.com/augmentcode/auggie) | 2026-12-14 |
| [Claude Code](https://code.claude.com/docs/en/overview)                             | Plugin'ler, skill'ler, subagent'lar ve hook'lar; AGENTS.md dosyasını okur.                               | Claude; CLI ve IDE'lerde üçüncü taraf sağlayıcılar                               |  ✓  | Claude aboneliği veya Anthropic Console hesabı                      | Closed      |             [159k](https://github.com/anthropics/claude-code) | 2026-12-14 |
| [Codewhale](https://codewhale.net/)                                                 | Hesap gerektirmeyen ve işi sub-agent'lara bölen Rust agent'ı.                                            | 50 sağlayıcı rotası üzerinden 105 model ve yerel çalıştırıcılar                  |  ✓  | Ücretsiz; kendi anahtarınızı veya yerel bir modeli kullanın         | MIT         |              [41k](https://github.com/codewhale-hq/Codewhale) | 2026-12-14 |
| [Codex CLI](https://github.com/openai/codex)                                        | OpenAI'nin yerel agent'ı; skill'leri ve AGENTS.md'yi destekler.                                          | OpenAI, ChatGPT planı veya API anahtarıyla                                       |  ✓  | ChatGPT Plus, Pro, Business, Edu veya Enterprise ya da API anahtarı | Apache-2.0  |                                                          138k | 2026-12-14 |
| [Command Code](https://commandcode.ai/)                                             | Açık modeller için geliştirildi; tool call onarımı içerir.                                               | Anthropic, OpenAI, Google, xAI, DeepSeek, Qwen, Kimi, GLM ve diğerleri           |  ✓  | Aylık $1'dan başlar                                                 | Not stated  |         [4.3k](https://github.com/CommandCodeAI/command-code) | 2026-11-27 |
| [Copilot CLI](https://docs.github.com/en/copilot/concepts/agents/about-copilot-cli) | GitHub'ın terminaldeki agent'ı; AGENTS.md, CLAUDE.md ve GEMINI.md dosyalarını okur.                      | Copilot modelleri; kendi OpenAI, Azure, Anthropic veya uyumlu endpoint'iniz      |  ✓  | Copilot aboneliği                                                   | Closed      |                  [12k](https://github.com/github/copilot-cli) | 2026-12-14 |
| [Crush](https://crush.charm.land/)                                                  | Charm'ın LSP destekli, tek binary'lik agent'ı; tüm büyük işletim sistemlerinde çalışır.                  | OpenAI veya Anthropic uyumlu herhangi bir API                                    |  ✓  | Kendi anahtarınızla                                                 | FSL-1.1-MIT |                 [30k](https://github.com/charmbracelet/crush) | 2026-12-14 |
| [DeepSeek Harness](https://deepseek.com/harness)                                    | Arayüz dahil her şeyin bir plugin olduğu geliştirici önizlemesi.                                         | DeepSeek; diğer OpenAI uyumlu endpoint'ler                                       |  —  | Ücretsiz; DeepSeek API anahtarı                                     | MIT         |       [295k](https://github.com/deepseek-ai/deepseek-harness) | 2026-12-14 |
| [Droid](https://docs.factory.com/)                                                  | Factory'nin agent'ı; arka plan işleri için kalıcı bulut makineleri sunar.                                | Birden fazla sağlayıcı                                                           |  ✓  | Kendi modellerinizle ücretsiz; Pro $20/ay                           | Closed      |                                                             — | —          |
| [FuXi](https://github.com/fuxicodex/Fuxi)                                           | Maliyete duyarlı yönlendirme ve sağlayıcı failover'ı olan tek Go binary'si.                              | FuXi tarafından yönetilen modeller veya kendi anahtarlarınız                     |  ✓  | Hesap gerekli                                                       | Closed      |                                                          3.2k | 2026-11-24 |
| [Gemini CLI](https://geminicli.com/)                                                | 18 Haziran 2026'dan beri ücretsiz ve Google One kullanıcıları için yerini Antigravity CLI'ya bıraktı.    | Gemini                                                                           |  ✓  | Ücretli Google AI planları veya API anahtarı                        | Apache-2.0  |           [110k](https://github.com/google-gemini/gemini-cli) | 2026-12-14 |
| [Gonka Code](https://github.com/mustafa8907-png/gonka-code)                         | Coding agent powered by the Gonka decentralized GPU network.                                             | Gonka brokers (BYOK), Anthropic, OpenAI, Gemini, any OpenAI-compatible API       |  —  | Free; pay your model provider                                       | MIT         |                                                             1 | 2026-12-15 |
| [goose](https://goose-docs.ai/)                                                     | YAML tarifleri ve 70+ MCP eklentisi olan genel amaçlı agent.                                             | Yerel modeller dahil 85+ sağlayıcı                                               |  ✓  | Ücretsiz; model sağlayıcınıza ödeme yaparsınız                      | Apache-2.0  |                    [58k](https://github.com/aaif-goose/goose) | 2026-12-14 |
| [Grok CLI](https://github.com/superagent-ai/grok-cli)                               | xAI tarafından yapılmamış bir topluluk projesi; skill'ler, sub-agent'lar ve hook'lar.                    | xAI Grok API                                                                     |  ✓  | Ücretsiz; xAI API anahtarı                                          | MIT         |                                                          3.5k | 2026-07-06 |
| [Janus](https://github.com/janus-sh/Janus)                                          | pi üzerine kurulu; her isteği o anda çalışan en iyi ücretsiz modele yönlendirir.                         | OpenRouter, Gemini ve Groq üzerinden ücretsiz modeller                           |  —  | Ücretsiz                                                            | MIT         |                                                          6.6k | 2026-11-26 |
| [jcode](https://jcode.sh/)                                                          | Az bellekle çok sayıda agent'ı paralel çalıştırmak için Rust harness'ı.                                  | Claude ve GPT modelleri                                                          |  —  | Aylık $10'dan başlar, $40 kredi dahil                               | MIT         |                      [23k](https://github.com/1jehuang/jcode) | 2026-12-14 |
| [Junie CLI](https://junie.jetbrains.com/)                                           | Her oturumun maliyetini gösterir.                                                                        | Ücretsiz Junie Lite, kendi anahtarınız veya JetBrains AI kredileri               |  —  | JetBrains hesabıyla ücretsiz (teklif 31 Aralık 2026'ya kadar)       | Closed      |                                                             — | —          |
| [Kimi Code CLI](https://www.kimi.com/code/docs/en/)                                 | Arşivlenen Python tabanlı Kimi CLI'nın yerini alır.                                                      | Kimi K3 ve K3.1                                                                  |  ✓  | Kimi üyeliği                                                        | MIT         |               [8.4k](https://github.com/MoonshotAI/kimi-code) | 2026-12-14 |
| [Mistral Vibe](https://docs.mistral.ai/vibe/code/overview)                          | Riskli işlemlerden önce onay ister.                                                                      | Mistral; çevrimdışı modeller                                                     |  ✓  | Mistral planınıza dahil, plan limitleriyle                          | Apache-2.0  |             [5.6k](https://github.com/mistralai/mistral-vibe) | 2026-12-11 |
| [Open Interpreter](https://github.com/openinterpreter/openinterpreter)              | Düşük maliyetli modeller için ayarlanmış Rust agent'ı; diğer agent'ların harness'larını taklit edebilir. | Açık modeller; OpenAI uyumlu herhangi bir sağlayıcı                              |  ✓  | Ücretsiz; kendi anahtarınızla                                       | Apache-2.0  |                                                           69k | 2026-12-14 |
| [OpenCode](https://opencode.ai/docs)                                                | Plugin'ler ve özel komutlar sunan açık kaynak agent.                                                     | /connect ile birçok sağlayıcı                                                    |  ✓  | Ücretsiz; isteğe bağlı OpenCode Go $10/ay                           | MIT         |                 [233k](https://github.com/anomalyco/opencode) | 2026-12-14 |
| [pi](https://github.com/earendil-works/pi)                                          | Minimal harness; sub-agent'ları ve plan modunu bilerek içermez.                                          | OpenAI, Anthropic, Google ve diğerleri                                           |  —  | Ücretsiz; abonelik veya API anahtarı                                | MIT         |                                                          127k | 2026-12-14 |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/overview)              | Skill'ler, sub-agent'lar ve hook'lar.                                                                    | Qwen, DeepSeek, MiniMax, Z.AI, Kimi, OpenRouter, özel                            |  ✓  | Qwen Plus veya Pro aboneliği ya da API anahtarı                     | Apache-2.0  |                    [31k](https://github.com/QwenLM/qwen-code) | 2026-12-14 |
| [Warp](https://warp.dev/agent-cli)                                                  | Agent CLI'ı ile yerel ve bulut sub-agent'ları.                                                           | OpenAI, Anthropic, Google, xAI, açık modeller; kendi anahtarlarınız              |  ✓  | Kendi anahtarınızla ücretsiz plan; ücretli planlar                  | AGPL-3.0    |                     [66k](https://github.com/warpdotdev/warp) | 2026-12-14 |

<details>
<summary>Her agent'ın başka nerelerde çalıştığı</summary>

| Agent            | Başka nerede çalışır                                     |
| ---------------- | -------------------------------------------------------- |
| Aider            | IDE izleme modu, tarayıcı                                |
| Amp              | Web, masaüstü ve mobil uygulamalar, bulut orb'ları       |
| Antigravity CLI  | Masaüstü uygulaması, IDE eklentileri, uzak agent'lar     |
| Auggie           | GitHub Actions                                           |
| Claude Code      | VS Code, JetBrains, masaüstü, web, Slack                 |
| Codewhale        | Tarayıcı istemcisi, masaüstü uygulaması                  |
| Codex CLI        | IDE eklentisi, masaüstü uygulaması, Codex Web            |
| Command Code     | Masaüstü uygulaması, bulut sandbox'ları, IDE eklentileri |
| Copilot CLI      | Bulut oturumları, editörler için ACP                     |
| DeepSeek Harness | Masaüstü uygulaması, web arayüzü                         |
| Droid            | Masaüstü, web, mobil, Slack, Jira, CI                    |
| Gemini CLI       | IDE entegrasyonu                                         |
| Gonka Code       | Also ships gonka-cli (stdin/stdout)                      |
| goose            | Masaüstü uygulaması, editörler için ACP                  |
| Grok CLI         | Telegram ile uzaktan kontrol                             |
| jcode            | Masaüstü ve iPhone betaları, bulut oturumları            |
| Junie CLI        | JetBrains IDE'leri, GitHub Action, GitLab CI             |
| Kimi Code CLI    | Masaüstü uygulaması, VS Code, web                        |
| Mistral Vibe     | VS Code, web, masaüstü                                   |
| Open Interpreter | Editörler için ACP                                       |
| OpenCode         | Masaüstü uygulaması, web                                 |
| pi               | SDK, RPC modu                                            |
| Qwen Code        | VS Code (beta), Zed, JetBrains                           |
| Warp             | Warp terminali, bulut agent'ları                         |

</details>

## Editör ve masaüstü agent'ları

| Agent                                                                | Öne çıkan özellik                                                                             | Modeller                                                              | MCP | Fiyat                                                                                     | Lisans      |                                                ★ | Güncelleme |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | :-: | ----------------------------------------------------------------------------------------- | ----------- | -----------------------------------------------: | ---------- |
| [Cline](https://cline.bot/)                                          | Her işlem sizin onayınızı gerektirir.                                                         | Claude, GPT, Gemini, yerel, OpenAI uyumlu herhangi bir model          |  ✓  | Ücretsiz; inference için ödeme yapın veya kendi anahtarınızı kullanın; ClinePass $9.99/ay | Apache-2.0  |            [72k](https://github.com/cline/cline) | 2026-12-13 |
| Devin Desktop (formerly Windsurf)                                    | Yerel ve bulut agent'ları için komuta merkezi.                                                | Öncü modelleri bir arada kullanır                                     |  ✓  | Ücretsiz; Pro $20/ay                                                                      | Closed      |                                                — | —          |
| [Grok Build (formerly Cursor)](https://docs.grok.com/build/overview) | Cursor'ın SpaceX'e katılmasından sonra yeniden adlandırılan Cursor agent'ı.                   | OpenAI, Anthropic, Gemini, SpaceXAI ve Cursor modelleri               |  ✓  | Kredi tabanlı planlar                                                                     | Closed      |                                                — | —          |
| [Kilo Code](https://kilo.ai/)                                        | CLI'ı, OpenCode'un bir fork'udur.                                                             | 500+ model, kendi anahtarlarınız, yerel modeller                      |  ✓  | Ek ücret olmadan sağlayıcı fiyatları                                                      | MIT         |      [28k](https://github.com/Kilo-Org/kilocode) | 2026-12-14 |
| [Kiro](https://kiro.dev/)                                            | Spec odaklı: spec'ler, steering ve hook'lar tek bir .kiro/ klasöründe.                        | Claude, GPT, DeepSeek, Qwen veya Auto                                 |  ✓  | Ücretsiz, 50 kredi; Pro $20/ay                                                            | Closed      |       [4.5k](https://github.com/kirodotdev/Kiro) | 2026-12-08 |
| [Zed](https://zed.dev/docs/ai)                                       | Birden fazla agent thread'ini paralel çalıştıran native editör.                               | Zed tarafından barındırılan, kendi anahtarlarınız, abonelikler, yerel |  ✓  | Kendi anahtarlarınızla ücretsiz; Pro $10/ay                                               | Open source |     [97k](https://github.com/zed-industries/zed) | 2026-12-14 |
| [Zoo Code](https://www.zoocode.dev)                                  | Roo Code'un topluluk tarafından sürdürülen devamı; Code, Architect, Ask ve Debug modları var. | Claude, GPT, Gemini, Kimi, GLM, Grok, MiniMax ve diğerleri            |  ✓  | Belirtilmemiş                                                                             | Apache-2.0  | [2.2k](https://github.com/Zoo-Code-Org/Zoo-Code) | 2026-12-14 |

## Bulut agent'ları

| Agent                                                                                                     | Öne çıkan özellik                                                                      | Modeller                                               | MCP | Fiyat                                                             | Lisans |                                             ★ | Güncelleme |
| --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------ | :-: | ----------------------------------------------------------------- | ------ | --------------------------------------------: | ---------- |
| [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web)                          | Bulut VM'lerinde çalışmaya devam eden ve pull request açabilen Claude Code oturumları. | Claude                                                 |  ✓  | Pro, Max, Ultra, Team veya Enterprise planı; VM için ek ücret yok | Closed |                                             — | —          |
| [Codex cloud](https://learn.chatgpt.com/codex/cloud)                                                      | Codex görevlerini bulut çalışma alanlarında çalıştırır ve pull request'leri inceler.   | OpenAI                                                 |  —  | ChatGPT Plus, Pro ve Business'a dahil                             | Closed |                                             — | —          |
| [Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent) | Repo'yu inceler, değişiklikleri bulut ortamında yapar ve pull request açar.            | Plana göre Copilot modelleri                           |  ✓  | Ücretli Copilot planı                                             | Closed |                                             — | —          |
| [Devin](https://devin.ai/)                                                                                | Her oturum kendi VM'inde çalışır ve dizüstü bilgisayarınız kapalıyken de devam eder.   | Öncü modelleri bir arada kullanır                      |  ✓  | Pro'dan itibaren dahil, $20/ay                                    | Closed |                                             — | —          |
| [Grok Build cloud agents](https://docs.grok.com/build/agents-window/models-and-pricing)                   | Eski Cursor ekibinden bulut agent'ları ve otomasyonlar.                                | Grok ve Composer; üçüncü taraf modeller API fiyatından |  —  | Premium plan ve üzeri                                             | Closed |                                             — | —          |
| [Jules](https://jules.google/)                                                                            | Repo'nuzu bir bulut VM'ine klonlayan asenkron agent.                                   | Gemini                                                 |  —  | Ücretsiz katman, günde 15 görev; Pro ve Ultra                     | Closed |                                             — | —          |
| [Kilo Cloud Agents](https://kilo.ai/docs/code-with-ai/platforms/cloud-agent)                              | İzole bir Linux container'ında çalışır; sizin yerinize commit ve push yapabilir.       | 500+ model                                             |  —  | Hesaplama saatlik $0.60'tan başlar, model kullanımı ayrıca        | MIT    |                                           28k | 2026-12-14 |
| [OpenHands](https://openhands.dev/)                                                                       | Agent'ları yerel, Docker, VM veya bulut altyapısında çalıştırır.                       | Herhangi bir LLM; ACP agent'larını da çalıştırabilir   |  ✓  | Ücretsiz ve açık kaynak; ücretsiz barındırılan katman             | MIT    | [96k](https://github.com/OpenHands/OpenHands) | 2026-12-14 |

## Kurulum

macOS ve Linux için resmi tek satırlık kurulum komutları. Windows ve diğer seçenekler için her agent'ın dokümantasyon bağlantısını izleyin.

<details>
<summary>Kurulum komutlarını göster</summary>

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

## Birden fazla agent'la çalışan araçlar

### Birden fazla agent'ı yan yana çalıştırın

- [cc-switch](https://ccswitch.io) ([repo](https://github.com/farion1231/cc-switch)) ★ 161k - Claude Code, Codex, OpenCode, DeepSeek Harness ve diğerlerini tek yerden yönetmek için masaüstü uygulaması.
- [Orca](https://orca.dev) ([repo](https://github.com/stablyai/orca)) ★ 183k - Bir agent filosunu (Claude Code, Codex, Grok ve diğerleri) kendi aboneliklerinizle çalıştırır.
- [Agent of Empires](https://github.com/agent-of-empires/agent-of-empires) ★ 5.5k - Birden fazla Claude Code ve OpenCode agent'ını bir TUI'den veya web'den (mobil dahil) yönetin.
- [Vibe Kanban](https://www.vibekanban.com/) ([repo](https://github.com/BloopAI/vibe-kanban)) ★ 29k - Görevleri Claude Code, Codex veya diğer agent'lara devreden Kanban panosu.
- [Zeron](https://zeron.sh) ([repo](https://github.com/zeronsh/zeron)) ★ 4.0k - Claude Code, Codex, Cursor, Devin ve diğer agent'lar için native kontrol düzlemi.
- [claude_codex_bridge](https://github.com/SeemSeam/claude_codex_bridge) ★ 3.7k - Codex, Claude, Gemini, Kimi, Qwen, Copilot, pi ve OpenCode'u bir arada kullanmak için tek, görünür bir çalışma alanı.
- [Agentrove](https://github.com/Mng-dev-ai/agentrove) ★ 352 - Claude Code, Codex, Copilot, Cursor, Grok ve OpenCode çalıştırmak için self-hosted çalışma alanı.

### Bellek ve kod tabanı bağlamı

- [claude-mem](https://claude-mem.ai) ([repo](https://github.com/thedotmack/claude-mem)) ★ 123k - Agent'ın yaptıklarını kaydedip sıkıştırarak her agent için oturumlar arasında bağlamı korur.
- [codegraph](https://github.com/colbymchenry/codegraph) ★ 80k - Claude Code, Codex, Gemini, Cursor ve OpenCode için senkron kalan, önceden indekslenmiş kod bilgi grafiği.
- [planning-with-files](https://github.com/OthmanAdi/planning-with-files) ★ 29k - Çökmelere ve uzun süren görevlere dayanıklı, dosya tabanlı planlar.

### Skill'ler, subagent'lar ve plugin'ler

- [wshobson/agents](https://github.com/wshobson/agents) ★ 44k - Claude Code, Codex, Cursor, OpenCode, Antigravity ve Copilot için plugin'ler, agent'lar, skill'ler ve komutlar.
- [awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) ★ 38k - Resmi ekiplerden ve topluluktan 1.000+ agent skill'i.
- [ECC](https://ecc.tools) ([repo](https://github.com/affaan-m/ECC)) ★ 323k - Agent harness'ları için skill, bellek ve güvenlik eklentileri.
- [agents-cli](https://github.com/google/agents-cli) ★ 6.6k - Google'dan, herhangi bir kodlama agent'ına AI agent'ları geliştirmeyi ve deploy etmeyi öğreten CLI ve skill'ler.

### Güvenlik

- [cc-safety-net](https://github.com/kenryu42/cc-safety-net) ★ 2.2k - Yıkıcı git ve dosya sistemi komutlarını agent çalıştırmadan önce engeller.

### Standartlar

- [AGENTS.md](https://agents.md) ([repo](https://github.com/agentsmd/agents.md)) ★ 26k - Herhangi bir kodlama agent'ına repo'nuzda nasıl çalışacağını anlatan düz markdown dosyası.
- [Model Context Protocol](https://modelcontextprotocol.io) ([repo](https://github.com/modelcontextprotocol/servers)) ★ 93k - Agent'ları araçlara ve verilere bağlamanın standart yolu; referans sunucular.
- [Agent Client Protocol](https://agentclientprotocol.com) ([repo](https://github.com/agentclientprotocol/agent-client-protocol)) ★ 4.9k - Zed ve JetBrains gibi editörlerin uyumlu herhangi bir agent'ı çalıştırmasını sağlar.

## Adı değişen, birleşen veya sonlandırılanlar

| Önceki                                            | Şimdi                  | Ne zaman                            | Ayrıntılar                                                                                                                                    |
| ------------------------------------------------- | ---------------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Cursor                                            | Grok Build             | 2026                                | cursor.com'da "Cursor is now Grok Build" yazıyor ve Cursor'ın SpaceX'in bir parçası olduğu belirtiliyor. [Kaynak](https://cursor.com/)        |
| Windsurf                                          | Devin Desktop          | 2026                                | windsurf.com, Devin Desktop'a yönlendiriyor; planlar ve fiyatlar aynı kaldı. [Kaynak](https://devin.ai/desktop)                               |
| Continue                                          | Cursor'a katıldı       | 2026                                | Repo salt okunur ve artık bakımı yapılmıyor. [Kaynak](https://github.com/continuedev/continue)                                                |
| Roo Code                                          | Kapatıldı              | 15 Mayıs 2026                       | README, projeyi sürdüren Zoo Code'a ve Cline'a yönlendiriyor. [Kaynak](https://github.com/RooCodeInc/Roo-Code)                                |
| Gemini CLI (ücretsiz ve Google One kullanıcıları) | Antigravity CLI        | 18 Haziran 2026                     | Ücretli katmanlar ve API anahtarları Gemini CLI ile çalışmaya devam ediyor. [Kaynak](https://geminicli.com/docs/resources/quota-and-pricing/) |
| Kimi CLI (Python)                                 | Kimi Code CLI          | 2026                                | Python sürümü arşivlendi. [Kaynak](https://github.com/MoonshotAI/kimi-cli)                                                                    |
| OpenHands CLI                                     | Agent Canvas ve SDK    | 2026                                | Dokümantasyona göre CLI artık aktif olarak geliştirilmiyor. [Kaynak](https://docs.openhands.dev/)                                             |
| DeepSeek-Reasonix                                 | Arşivlendi             | 2026                                | Repo arşivlendi. [Kaynak](https://github.com/esengine/DeepSeek-Reasonix)                                                                      |
| Plandex                                           | Güncelleme yok         | Ekim 2025'ten beri                  | Son commit Ekim 2025. [Kaynak](https://github.com/plandex-ai/plandex)                                                                         |
| Amazon Q Developer IDE eklentileri                | Kiro (AWS'nin önerisi) | Destek 30 Nisan 2027'de sona eriyor | AWS, IDE eklentisi kullanıcılarını Kiro'ya yönlendiriyor. [Kaynak](https://aws.amazon.com/q/developer)                                        |

## Katkıda bulunma

[`data/agents.json`](data/agents.json) veya [`data/tools.json`](data/tools.json) dosyasında bir girdi ekleyin ya da düzeltin ve resmi kaynağa bağlantı içeren bir pull request açın. README dosyaları bu dosyalardan üretilir; elle düzenlemeyin. Bkz. [CONTRIBUTING.md](CONTRIBUTING.md).
