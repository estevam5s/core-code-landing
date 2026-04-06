export type Lang = "pt" | "en";

export const translations = {
  pt: {
    // Navbar
    nav: {
      docs: "Docs",
      pricing: "Preços",
      providers: "Provedores",
      getStarted: "Começar",
      github: "GitHub",
    },
    // Hero
    hero: {
      badge: "v0.1.8 · Código Aberto · Licença MIT",
      headline1: "Qualquer modelo.",
      headline2: "Toda ferramenta.",
      headline3: "Zero limites.",
      subtitle:
        "CoreCode é um agente de IA open-source para o seu terminal. Alterne entre",
      subtitleEnd:
        "e Ollama em tempo real.",
      noGui: "Sem GUI. Sem Electron. Sem enrolação.",
      getStarted: "Começar de Graça",
      viewGitHub: "Ver no GitHub",
      installLabel: "Instalar",
      installNote: "Requer Node.js ≥ 20 · macOS, Linux, WSL",
      stats: {
        providers: "Provedores de IA",
        openSource: "Código Aberto",
        overhead: "Overhead de Início",
        license: "Licença",
      },
      installTabCurl: "curl",
      installTabNpm: "npm",
    },
    // Features
    features: {
      badge: "Funcionalidades",
      heading: "Tudo que o seu terminal precisa",
      subheading:
        "CoreCode foi criado para desenvolvedores que vivem no terminal. Sem inchaço. Sem distrações. Só o seu modelo de IA, suas ferramentas e seu workflow.",
      quickRef: "Referência rápida",
      items: [
        {
          title: "IA Multi-Modelo",
          description:
            "Alterne entre Groq (llama-3.3-70b), OpenAI (GPT-4o), Gemini (Flash 2.0), Anthropic (Claude) e modelos locais do Ollama em tempo real. Uma CLI, todos os modelos.",
          badge: null,
        },
        {
          title: "Agente de Código",
          description:
            "CoreCode lê seus arquivos, entende a estrutura do projeto, propõe diffs coloridos e aplica as mudanças. Peça para refatorar, corrigir bugs ou adicionar funcionalidades — ele faz o trabalho.",
          badge: "Agente",
        },
        {
          title: "Ferramenta Bash",
          description:
            "Prefixe qualquer comando com ! para executá-lo no shell. CoreCode pede confirmação, roda o comando, captura stdout/stderr e injeta a saída no contexto da IA.",
          badge: null,
        },
        {
          title: "Busca na Web",
          description:
            "Use /search <query> para buscar na web via DuckDuckGo. Os resultados são resumidos e injetados na conversa, dando à IA conhecimento externo em tempo real.",
          badge: null,
        },
        {
          title: "Leitor de Arquivos",
          description:
            "Mencione qualquer arquivo na sua mensagem e o CoreCode o lê automaticamente. Suporta @arquivo, padrões @glob ou linguagem natural — 'leia src/index.ts'. Contexto injetado antes da chamada à API.",
          badge: null,
        },
        {
          title: "Diff & Aplicar",
          description:
            "Quando a IA propõe mudanças de código com marcadores // FILE:, o CoreCode exibe um diff linha-a-linha colorido e pergunta 'Aplicar este diff? [s/N]' antes de tocar em qualquer arquivo.",
          badge: "Beta",
        },
        {
          title: "Zero Lock-in",
          description:
            "Suas chaves, seus dados, suas conversas. CoreCode lê do .env, nunca envia dados para casa, não armazena nada na nuvem. Troque de provedor com um único comando /provider.",
          badge: null,
        },
        {
          title: "Sem Telemetria",
          description:
            "Licença MIT. Código-fonte totalmente auditável. Sem rastreamento, sem analytics, sem relatório de erros. O que roda na sua máquina fica na sua máquina. Sempre.",
          badge: null,
        },
        {
          title: "Código Aberto",
          description:
            "Faça fork, estenda, contribua de volta. Construído como um REPL totalmente independente. 100% TypeScript, compilado com Bun em um único cli.mjs.",
          badge: null,
        },
      ],
      commands: [
        ["/model llama-3.3-70b", "trocar modelo"],
        ["/provider groq", "trocar provedor"],
        ["/search typescript generics", "busca na web"],
        ["!npm test", "executar no shell"],
        ["@src/index.ts", "ler arquivo"],
        ["/clear", "limpar histórico"],
        ["/system <prompt>", "definir system prompt"],
        ["/status", "ver configuração ativa"],
      ],
    },
    // How it works
    howItWorks: {
      badge: "Como funciona",
      heading: "Do install ao resultado em 60 segundos",
      subheading:
        "Sem cadastro. Sem OAuth. Sem painel para navegar. Só instale e comece a programar com IA.",
      steps: [
        {
          number: "01",
          title: "Instale em um comando",
          description:
            "Um único comando instala o CoreCode globalmente. Funciona no macOS, Linux e WSL. Node 20+ necessário. Ou instale via npm para uso global.",
        },
        {
          number: "02",
          title: "Escolha seu provedor de IA",
          description:
            "Rode corecode e o assistente de configuração te guia para escolher um provedor e inserir sua chave de API. Groq é gratuito e não requer cartão de crédito — perfeito para começar.",
        },
        {
          number: "03",
          title: "Codifique com qualquer modelo",
          description:
            "Faça perguntas, obtenha código, troque de modelo na hora. Use /model para mudar o modelo de IA, /provider para trocar de provedor, ou !comando para executar comandos shell com contexto de IA.",
        },
      ],
    },
    // Providers
    providers: {
      badge: "Provedores",
      heading: "Seu provedor, suas regras",
      subheading:
        "CoreCode funciona com qualquer provedor compatível com OpenAI. Troque sem reescrever nada.",
      free: "GRÁTIS",
      local: "LOCAL",
      paid: "PAGO",
      getKey: "Obter chave",
      noKey: "Sem chave necessária",
    },
    // Pricing
    pricing: {
      badge: "Preços",
      heading: "Simples, transparente, aberto",
      subheading: "CoreCode é open-source. Pague apenas pelo que usa.",
      forever: "para sempre",
      month: "/mês",
      getStartedFree: "Começar Grátis",
      getStartedPro: "Começar Pro",
      free: "Grátis",
      pro: "Pro",
    },
    // CTA
    cta: {
      badge: "Pronto para começar",
      heading1: "Programe mais rápido com",
      heading2: "qualquer IA, agora mesmo.",
      subheading:
        "Um comando e você está rodando. Groq é gratuito, sem cartão de crédito. Comece a programar com IA no terminal hoje.",
      getStarted: "Começar de Graça",
      starGitHub: "Star no GitHub",
      note: "Licença MIT · Node.js ≥ 20 · macOS · Linux · WSL",
      installLabel: "Instalar",
    },
    // Footer
    footer: {
      description:
        "Uma CLI de agente de IA multi-modelo para desenvolvedores. Use qualquer provedor de IA pelo terminal. Sem GUI, sem Electron, sem lock-in.",
      product: "Produto",
      providers: "Provedores",
      links: {
        docs: "Docs",
        pricing: "Preços",
        providers: "Provedores",
        changelog: "Changelog",
      },
      copyright: "© 2026 CoreCode. Todos os direitos reservados.",
      builtWith: "feito com",
    },
  },

  en: {
    nav: {
      docs: "Docs",
      pricing: "Pricing",
      providers: "Providers",
      getStarted: "Get Started",
      github: "GitHub",
    },
    hero: {
      badge: "v0.1.8 · Open Source · MIT License",
      headline1: "Any model.",
      headline2: "Every tool.",
      headline3: "Zero limits.",
      subtitle:
        "CoreCode is an open-source AI coding agent for your terminal. Switch between",
      subtitleEnd: "and Ollama in real-time.",
      noGui: "No GUI. No Electron. No bullshit.",
      getStarted: "Get Started Free",
      viewGitHub: "View on GitHub",
      installLabel: "Install",
      installNote: "Requires Node.js ≥ 20 · macOS, Linux, WSL",
      stats: {
        providers: "AI Providers",
        openSource: "Open Source",
        overhead: "Startup Overhead",
        license: "License",
      },
      installTabCurl: "curl",
      installTabNpm: "npm",
    },
    features: {
      badge: "Features",
      heading: "Everything your terminal needs",
      subheading:
        "CoreCode is purpose-built for developers who live in the terminal. No bloat. No distractions. Just your AI, your tools, your workflow.",
      quickRef: "Quick reference",
      items: [
        {
          title: "Multi-Model AI",
          description:
            "Switch between Groq (llama-3.3-70b), OpenAI (GPT-4o), Gemini (Flash 2.0), Anthropic (Claude), and local Ollama models in real-time. One CLI, every model.",
          badge: null,
        },
        {
          title: "Code Agent",
          description:
            "CoreCode reads your files, understands your project structure, proposes colorized diffs, and applies changes. Ask it to refactor, fix bugs, or add features — it does the work.",
          badge: "Agent",
        },
        {
          title: "Bash Tool",
          description:
            "Prefix any command with ! to execute it in the shell. CoreCode asks for confirmation, runs the command, captures stdout/stderr, and injects the output into the AI context.",
          badge: null,
        },
        {
          title: "Web Search",
          description:
            "Use /search <query> to search the web via DuckDuckGo. Results are summarized and injected into the conversation, giving the AI real-time external knowledge.",
          badge: null,
        },
        {
          title: "File Reader",
          description:
            "Mention any file in your message and CoreCode auto-reads it. Supports @file, @glob patterns, or natural language — 'read src/index.ts'. Context injected before the API call.",
          badge: null,
        },
        {
          title: "Diff & Apply",
          description:
            "When the AI proposes code changes with // FILE: markers, CoreCode shows a colorized line-by-line diff and asks 'Apply this diff? [y/N]' before touching any files.",
          badge: "Beta",
        },
        {
          title: "Zero Lock-in",
          description:
            "Your keys, your data, your conversations. CoreCode reads from .env, never phones home, stores nothing in the cloud. Switch providers with a single /provider command.",
          badge: null,
        },
        {
          title: "No Telemetry",
          description:
            "MIT licensed. Fully auditable source code. No tracking, no analytics, no crash reporting. What runs on your machine stays on your machine. Always.",
          badge: null,
        },
        {
          title: "Open Source",
          description:
            "Fork it, extend it, contribute back. Built as a fully independent REPL. 100% TypeScript, Bun-compiled to a single cli.mjs.",
          badge: null,
        },
      ],
      commands: [
        ["/model llama-3.3-70b", "switch model"],
        ["/provider groq", "switch provider"],
        ["/search typescript generics", "web search"],
        ["!npm test", "run in shell"],
        ["@src/index.ts", "read file"],
        ["/clear", "clear history"],
        ["/system <prompt>", "set system prompt"],
        ["/status", "show active config"],
      ],
    },
    howItWorks: {
      badge: "How it works",
      heading: "From install to insight in 60 seconds",
      subheading:
        "No account required. No OAuth dance. No dashboard to navigate. Just install and start coding with AI.",
      steps: [
        {
          number: "01",
          title: "Install in one command",
          description:
            "A single command installs CoreCode globally. Works on macOS, Linux, and WSL. Node 20+ required. Or install via npm for global usage.",
        },
        {
          number: "02",
          title: "Pick your AI provider",
          description:
            "Run corecode and the setup wizard guides you through choosing a provider and entering your API key. Groq is free and requires no credit card — perfect for getting started.",
        },
        {
          number: "03",
          title: "Code with any model",
          description:
            "Ask questions, get code, switch models on the fly. Use /model to change the AI model, /provider to switch providers, or !command to run shell commands with AI context.",
        },
      ],
    },
    providers: {
      badge: "Providers",
      heading: "Your provider, your rules",
      subheading:
        "CoreCode works with any OpenAI-compatible provider. Switch without rewriting anything.",
      free: "FREE",
      local: "LOCAL",
      paid: "PAID",
      getKey: "Get key",
      noKey: "No key needed",
    },
    pricing: {
      badge: "Pricing",
      heading: "Simple, transparent, open",
      subheading: "CoreCode is open-source. Pay only for what you use.",
      forever: "forever",
      month: "/month",
      getStartedFree: "Get Started Free",
      getStartedPro: "Get Started Pro",
      free: "Free",
      pro: "Pro",
    },
    cta: {
      badge: "Ready to ship",
      heading1: "Build faster with",
      heading2: "any AI, right now.",
      subheading:
        "One command gets you running. Groq is free, no credit card needed. Start shipping code with AI in your terminal today.",
      getStarted: "Get Started Free",
      starGitHub: "Star on GitHub",
      note: "MIT License · Node.js ≥ 20 · macOS · Linux · WSL",
      installLabel: "Install",
    },
    footer: {
      description:
        "A multi-model AI CLI for developers. Use any AI provider from your terminal. No GUI, no Electron, no lock-in.",
      product: "Product",
      providers: "Providers",
      links: {
        docs: "Docs",
        pricing: "Pricing",
        providers: "Providers",
        changelog: "Changelog",
      },
      copyright: "© 2026 CoreCode. All rights reserved.",
      builtWith: "built with",
    },
  },
} as const;

export type Translations = typeof translations.pt;
