export type Lang = "pt" | "en";

export const translations = {
  pt: {
    // Navbar
    nav: {
      docs: "Docs",
      pricing: "Preços",
      providers: "Provedores",
      changelog: "Histórico",
      blog: "Blog",
      community: "Comunidade",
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
      changelog: "Changelog",
      blog: "Blog",
      community: "Community",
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

// ── Docs ─────────────────────────────────────────────────────────
const docsPt = {
  badge: "Documentação",
  title: "CoreCode Docs",
  subtitle: "Referência completa para a CLI CoreCode. Aprenda desde a instalação até o uso avançado de agentes.",
  sidebar: {
    gettingStarted: "Primeiros Passos",
    providers: "Provedores",
    commands: "Comandos",
    codeAgent: "Agente de Código",
    tools: "Ferramentas",
    configuration: "Configuração",
    advanced: "Avançado",
    apiRef: "Referência de API",
    items: {
      installation: "Instalação",
      configuration: "Configuração",
      firstRun: "Primeiro Uso",
      quickRef: "Referência Rápida",
      overview: "Visão Geral",
      fileReading: "Leitura de Arquivos",
      diffApply: "Diff & Aplicar",
      projectContext: "Contexto do Projeto",
      fileTool: "Ferramenta de Arquivo",
      bashTool: "Ferramenta Bash",
      webSearch: "Busca na Web",
      diffTool: "Ferramenta Diff",
      envRef: ".env Referência",
      customModels: "Modelos Customizados",
      sessionMgmt: "Gestão de Sessão",
      exportImport: "Export / Import",
    },
  },
  sections: {
    gettingStarted: "Primeiros Passos",
    installation: "Instalação",
    installDesc: "Instale o CoreCode globalmente via npm ou curl. Node.js 20 ou superior é necessário.",
    installNpm: "Via npm (recomendado)",
    installCurl: "Via curl",
    installVerify: "Verificar instalação",
    configuration: "Configuração",
    configDesc: "O CoreCode lê as chaves de API de variáveis de ambiente ou de um arquivo",
    configDescEnd: "no seu diretório de trabalho. Crie o arquivo com as chaves dos provedores que deseja usar:",
    configFree: "Chave gratuita em",
    configFreeEnd: "sem cartão de crédito.",
    firstRun: "Primeiro Uso",
    firstRunDesc: "Execute",
    firstRunDescEnd: "no terminal para iniciar o REPL interativo:",
    quickRef: "Referência Rápida",
    providers: "Provedores",
    providersDesc: "O CoreCode suporta múltiplos provedores de IA. Alterne entre eles a qualquer momento com",
    providersDescEnd: "O histórico da conversa é preservado durante as trocas.",
    groqTitle: "Groq (Recomendado — Gratuito)",
    groqDesc: "Inferência ultra-rápida em modelos open-source. Até 800 tokens/seg no llama-3.3-70b. Tier gratuito generoso. Sem cartão.",
    openaiTitle: "OpenAI",
    geminiTitle: "Gemini (Tier Gratuito)",
    geminiDesc: "Gemini 2.0 Flash e Pro. Tier gratuito via AI Studio. Ótimo para tarefas de contexto longo.",
    anthropicTitle: "Anthropic",
    anthropicDesc: "Claude Sonnet, Opus e Haiku. Melhor raciocínio e seguimento de instruções. Ideal para tarefas agênticas complexas.",
    ollamaTitle: "Ollama (100% Local)",
    ollamaDesc: "Execute modelos completamente local. 100% privado. Sem internet após o download.",
    openaiCompatTitle: "OpenAI-Compatible",
    openaiCompatDesc: "LM Studio, vLLM, Together AI, OpenRouter, Mistral — qualquer endpoint compatível com OpenAI funciona.",
    commands: "Referência de Comandos",
    commandsDesc: "Todos os slash commands disponíveis no REPL do CoreCode:",
    codeAgent: "Agente de Código",
    codeAgentDesc: "O agente de código do CoreCode lê os arquivos do projeto, entende o contexto, propõe mudanças como diffs e as aplica com sua aprovação.",
    readingFiles: "Lendo Arquivos",
    readingFilesDesc: "Prefixe um arquivo com",
    readingFilesDescEnd: "para lê-lo no contexto, ou mencione um arquivo naturalmente:",
    applyingDiffs: "Aplicando Diffs",
    applyingDiffsDesc: "Quando a IA propõe mudanças, ela as marca com",
    applyingDiffsDescEnd: "O CoreCode exibe um diff colorido e pede confirmação antes de escrever:",
    bashTool: "Ferramenta Bash",
    bashToolDesc: "Prefixe um comando com",
    bashToolDescEnd: "para executá-lo no terminal. O CoreCode sempre pede confirmação antes de rodar:",
    webSearch: "Busca na Web",
    webSearchDesc: "Use /search para buscar na web. Os resultados são resumidos e injetados na conversa:",
    tools: "Ferramentas",
    configSection: "Configuração (.env Referência)",
    advanced: "Uso Avançado",
    advancedDesc: "Dicas e padrões avançados para tirar o máximo do CoreCode.",
    sessionMgmt: "Gestão de Sessão",
    sessionMgmtDesc: "Gerencie conversas, salve histórico e compacte contextos longos:",
    exportImport: "Export / Import",
    exportImportDesc: "Exporte conversas como Markdown:",
    customModels: "Modelos Customizados",
    customModelsDesc: "Adicione modelos fine-tuned ou endpoints customizados:",
    runtimeKeys: "Chaves de API em Runtime",
    runtimeKeysDesc: "Defina chaves sem editar o .env:",
  },
  commands: {
    model: "Mostra ou troca o modelo ativo. Use --all para buscar a lista completa da API.",
    provider: "Mostra ou troca o provedor. Disponíveis: groq, openai, gemini, anthropic, ollama, openai-compatible, mock.",
    add: "Registra um modelo customizado para um provedor. Útil para modelos fine-tuned.",
    system: "Define um system prompt customizado que se aplica a todas as mensagens da sessão.",
    history: "Mostra o histórico da conversa (últimas 40 mensagens).",
    historyFull: "Mostra o histórico completo (sem truncamento).",
    clear: "Limpa o histórico da conversa. A IA começa do zero.",
    reset: "Limpa o histórico E restaura o system prompt padrão.",
    compact: "Comprime o histórico em um único resumo para liberar contexto.",
    retry: "Reenvia sua última mensagem (remove o par user/assistant anterior).",
    copy: "Copia a última resposta da IA para o clipboard.",
    status: "Exibe o provedor, modelo, contagem de histórico e system prompt atual.",
    env: "Mostra o status das chaves de API por provedor.",
    version: "Exibe a versão instalada do CoreCode.",
    tools: "Lista as ferramentas disponíveis e seus status.",
    save: "Salva a conversa atual como arquivo Markdown.",
    export: "Alias para /save.",
    key: "Define uma chave de API para esta sessão (sem editar .env).",
    help: "Exibe o menu de ajuda com todos os comandos.",
    exit: "Sai do CoreCode.",
    search: "Busca na web via DuckDuckGo e injeta resultados no contexto.",
  },
};

const docsEn = {
  badge: "Documentation",
  title: "CoreCode Docs",
  subtitle: "Complete reference for the CoreCode AI CLI. Learn everything from installation to advanced agent usage.",
  sidebar: {
    gettingStarted: "Getting Started",
    providers: "Providers",
    commands: "Commands",
    codeAgent: "Code Agent",
    tools: "Tools",
    configuration: "Configuration",
    advanced: "Advanced",
    apiRef: "API Reference",
    items: {
      installation: "Installation",
      configuration: "Configuration",
      firstRun: "First Run",
      quickRef: "Quick Reference",
      overview: "Overview",
      fileReading: "File Reading",
      diffApply: "Diff & Apply",
      projectContext: "Project Context",
      fileTool: "File Tool",
      bashTool: "Bash Tool",
      webSearch: "Web Search",
      diffTool: "Diff Tool",
      envRef: ".env Reference",
      customModels: "Custom Models",
      sessionMgmt: "Session Management",
      exportImport: "Export / Import",
    },
  },
  sections: {
    gettingStarted: "Getting Started",
    installation: "Installation",
    installDesc: "Install CoreCode globally via npm or curl. Node.js 20 or higher is required.",
    installNpm: "Via npm (recommended)",
    installCurl: "Via curl",
    installVerify: "Verify installation",
    configuration: "Configuration",
    configDesc: "CoreCode reads API keys from environment variables or a",
    configDescEnd: "file in your working directory. Create the file with the keys for the providers you want to use:",
    configFree: "Get a free Groq key at",
    configFreeEnd: "no credit card required.",
    firstRun: "First Run",
    firstRunDesc: "Run",
    firstRunDescEnd: "in your terminal to start the interactive REPL:",
    quickRef: "Quick Reference",
    providers: "Providers",
    providersDesc: "CoreCode supports multiple AI providers. Switch between them at any time with",
    providersDescEnd: "Your conversation history is preserved across switches.",
    groqTitle: "Groq (Recommended — Free)",
    groqDesc: "Ultra-fast inference on open-source models. Up to 800 tokens/sec on llama-3.3-70b. Generous free tier. No credit card.",
    openaiTitle: "OpenAI",
    geminiTitle: "Gemini (Free Tier)",
    geminiDesc: "Gemini 2.0 Flash and Pro. Generous free tier via AI Studio. Great for long-context tasks.",
    anthropicTitle: "Anthropic",
    anthropicDesc: "Claude Sonnet, Opus, and Haiku. Best reasoning and instruction-following. Ideal for complex agentic tasks.",
    ollamaTitle: "Ollama (100% Local)",
    ollamaDesc: "Run any open-source model locally. 100% private. No internet after download.",
    openaiCompatTitle: "OpenAI-Compatible",
    openaiCompatDesc: "LM Studio, vLLM, Together AI, OpenRouter, Mistral — any OpenAI-compatible endpoint works.",
    commands: "Commands Reference",
    commandsDesc: "All slash commands available in the CoreCode REPL:",
    codeAgent: "Code Agent",
    codeAgentDesc: "The CoreCode code agent reads your project files, understands context, proposes code changes as diffs, and applies them with your approval.",
    readingFiles: "Reading Files",
    readingFilesDesc: "Prefix a filename with",
    readingFilesDescEnd: "to read it into context, or mention a file naturally:",
    applyingDiffs: "Applying Diffs",
    applyingDiffsDesc: "When the AI proposes code changes, it marks them with",
    applyingDiffsDescEnd: "CoreCode shows a colorized diff and asks for confirmation before writing:",
    bashTool: "Bash Tool",
    bashToolDesc: "Prefix a command with",
    bashToolDescEnd: "to execute it in the terminal. CoreCode always asks for confirmation:",
    webSearch: "Web Search",
    webSearchDesc: "Use /search to search the web. Results are summarized and injected into the conversation:",
    tools: "Tools",
    configSection: "Configuration (.env Reference)",
    advanced: "Advanced Usage",
    advancedDesc: "Tips and advanced patterns to get the most out of CoreCode.",
    sessionMgmt: "Session Management",
    sessionMgmtDesc: "Manage conversations, save history and compact long contexts:",
    exportImport: "Export / Import",
    exportImportDesc: "Export conversations as Markdown:",
    customModels: "Custom Models",
    customModelsDesc: "Add fine-tuned models or custom endpoints:",
    runtimeKeys: "Runtime API Keys",
    runtimeKeysDesc: "Set keys without editing .env:",
  },
  commands: {
    model: "Show or change the active model. Use --all to fetch the full model list from the API.",
    provider: "Show or change the provider. Available: groq, openai, gemini, anthropic, ollama, openai-compatible, mock.",
    add: "Register a custom model for a provider. Useful for fine-tuned models.",
    system: "Set a custom system prompt that applies to all subsequent messages in the session.",
    history: "Show the conversation history (last 40 messages).",
    historyFull: "Show full message contents without truncation.",
    clear: "Clear the conversation history. The AI starts fresh.",
    reset: "Clear history AND restore the default system prompt.",
    compact: "Compress history into a single summary to free up context.",
    retry: "Resend your last message (removes the previous user/assistant pair).",
    copy: "Copy the last AI response to clipboard.",
    status: "Display the current provider, model, history count, and system prompt.",
    env: "Show API key status for all providers.",
    version: "Show the installed CoreCode version.",
    tools: "List available tools and their status.",
    save: "Save the current conversation as a Markdown file.",
    export: "Alias for /save.",
    key: "Set an API key for this session (without editing .env).",
    help: "Show the help menu with all commands.",
    exit: "Exit CoreCode.",
    search: "Search the web via DuckDuckGo and inject results into context.",
  },
};

// ── Providers section ─────────────────────────────────────────────
const providersPt = {
  badge: "Provedores",
  heading: "Seu modelo, sua escolha",
  subheading: "O CoreCode funciona com todos os principais provedores de IA. Alterne em tempo real — sem reiniciar.",
  modelsLabel: "Modelos",
  envLabel: "ENV",
  speeds: { ultraFast: "Ultra Rápido", offline: "Offline", fast: "Rápido", varies: "Variável" },
  descriptions: {
    groq: "Inferência ultra-rápida em modelos open-source. Sem cartão de crédito. Melhor forma de começar.",
    ollama: "Execute qualquer modelo open-source na sua máquina. 100% privado. Sem internet após o download.",
    openai: "GPT-4o, o3-mini e todo o portfólio OpenAI. Padrão da indústria com melhor entendimento de código.",
    gemini: "Google Gemini 2.0 Flash e Pro. Tier gratuito generoso. Ótimo para tarefas de contexto longo.",
    anthropic: "Claude Sonnet, Opus e Haiku. Melhor raciocínio e seguimento de instruções. Ideal para agentes.",
    compatible: "LM Studio, vLLM, Together AI, OpenRouter, Mistral — qualquer endpoint OpenAI-compatible.",
  },
};

const providersEn = {
  badge: "Providers",
  heading: "Your model, your choice",
  subheading: "CoreCode works with every major AI provider. Switch in real-time — no restart needed.",
  modelsLabel: "Models",
  envLabel: "ENV",
  speeds: { ultraFast: "Ultra Fast", offline: "Offline", fast: "Fast", varies: "Varies" },
  descriptions: {
    groq: "Ultra-fast inference on open-source models. No credit card required. Best way to get started.",
    ollama: "Run any open-source model on your machine. 100% private. No internet after download.",
    openai: "GPT-4o, o3-mini and the full OpenAI suite. Industry standard with best-in-class code understanding.",
    gemini: "Google Gemini 2.0 Flash and Pro. Generous free tier via AI Studio. Great for long-context tasks.",
    anthropic: "Claude Sonnet, Opus, and Haiku. Best reasoning and instruction-following. Ideal for complex agentic tasks.",
    compatible: "LM Studio, vLLM, Together AI, OpenRouter, Mistral — any OpenAI-compatible endpoint works.",
  },
};

// ── Pricing section ───────────────────────────────────────────────
const pricingPt = {
  badge: "Preços",
  heading: "Comece grátis, escale quando pronto",
  subheading: "O CoreCode é open-source e gratuito com Groq e Ollama. Faça upgrade para provedores premium e funcionalidades de equipe.",
  mostPopular: "Mais Popular",
  freeTierNote: "Comece agora de graça",
  freeTierSub: "Sem conta necessária. Só instale e adicione sua chave do Groq.",
  plans: [
    {
      name: "Grátis", price: "$0", period: "para sempre",
      description: "Comece a construir com provedores do tier gratuito. Nunca precisa de cartão.",
      cta: "Começar",
      features: [
        { label: "Groq (llama, mixtral, gemma)", included: true },
        { label: "Ollama (local, offline)", included: true },
        { label: "Modo demo mock", included: true },
        { label: "Todos os slash commands", included: true },
        { label: "Leitor de arquivos (@file, @glob)", included: true },
        { label: "Ferramenta Bash (!comando)", included: true },
        { label: "Busca na web (/search)", included: true },
        { label: "Gestão de sessão (/save, /compact)", included: true },
        { label: "OpenAI / Gemini / Anthropic", included: false },
        { label: "Suporte prioritário", included: false },
      ],
    },
    {
      name: "Pro", price: "$9", period: "/mês",
      description: "Todos os provedores, histórico ilimitado e ferramentas agênticas avançadas.",
      cta: "Iniciar Teste Grátis",
      features: [
        { label: "Tudo do Grátis", included: true },
        { label: "OpenAI (GPT-4o, o3-mini)", included: true },
        { label: "Gemini (2.0 Flash, Pro)", included: true },
        { label: "Anthropic (Claude Sonnet, Opus)", included: true },
        { label: "Histórico de conversa ilimitado", included: true },
        { label: "Agente diff & apply avançado", included: true },
        { label: "Memória e contexto de projeto", included: true },
        { label: "Acesso prioritário a modelos", included: true },
        { label: "Suporte por email", included: true },
        { label: "SSO / Contas de equipe", included: false },
      ],
    },
    {
      name: "Enterprise", price: "Custom", period: "fale conosco",
      description: "Para equipes e organizações com deploys customizados e SLAs.",
      cta: "Falar com Vendas",
      features: [
        { label: "Tudo do Pro", included: true },
        { label: "Integração SSO / SAML", included: true },
        { label: "Gestão de equipe e papéis", included: true },
        { label: "Deploy on-premise", included: true },
        { label: "Endpoints de modelos customizados", included: true },
        { label: "Logs de auditoria", included: true },
        { label: "SLA e garantias de uptime", included: true },
        { label: "Canal Slack dedicado", included: true },
        { label: "Integrações customizadas", included: true },
        { label: "Preços por volume", included: true },
      ],
    },
  ],
};

const pricingEn = {
  badge: "Pricing",
  heading: "Start free, scale when ready",
  subheading: "CoreCode is open source and free to use with Groq and Ollama. Upgrade for premium providers and team features.",
  mostPopular: "Most Popular",
  freeTierNote: "Start for free right now",
  freeTierSub: "No account needed. Just install and add your Groq key.",
  plans: [
    {
      name: "Free", price: "$0", period: "forever",
      description: "Start building with free-tier providers. No credit card ever.",
      cta: "Get Started",
      features: [
        { label: "Groq (llama, mixtral, gemma)", included: true },
        { label: "Ollama (local, offline)", included: true },
        { label: "Mock demo mode", included: true },
        { label: "All slash commands", included: true },
        { label: "File reader (@file, @glob)", included: true },
        { label: "Bash tool (!command)", included: true },
        { label: "Web search (/search)", included: true },
        { label: "Session management (/save, /compact)", included: true },
        { label: "OpenAI / Gemini / Anthropic", included: false },
        { label: "Priority support", included: false },
      ],
    },
    {
      name: "Pro", price: "$9", period: "/month",
      description: "All providers, unlimited history, and advanced agentic tools.",
      cta: "Start Free Trial",
      features: [
        { label: "Everything in Free", included: true },
        { label: "OpenAI (GPT-4o, o3-mini)", included: true },
        { label: "Gemini (2.0 Flash, Pro)", included: true },
        { label: "Anthropic (Claude Sonnet, Opus)", included: true },
        { label: "Unlimited conversation history", included: true },
        { label: "Advanced diff & apply agent", included: true },
        { label: "Project memory & context", included: true },
        { label: "Priority model access", included: true },
        { label: "Email support", included: true },
        { label: "SSO / Team accounts", included: false },
      ],
    },
    {
      name: "Enterprise", price: "Custom", period: "contact us",
      description: "For teams and organizations needing custom deployments and SLAs.",
      cta: "Contact Sales",
      features: [
        { label: "Everything in Pro", included: true },
        { label: "SSO / SAML integration", included: true },
        { label: "Team management & roles", included: true },
        { label: "On-premise deployment", included: true },
        { label: "Custom model endpoints", included: true },
        { label: "Audit logs", included: true },
        { label: "SLA & uptime guarantees", included: true },
        { label: "Dedicated Slack channel", included: true },
        { label: "Custom integrations", included: true },
        { label: "Volume pricing", included: true },
      ],
    },
  ],
};

// Merge into translations
Object.assign(translations.pt, { docs: docsPt, providersPage: providersPt, pricingPage: pricingPt });
Object.assign(translations.en, { docs: docsEn, providersPage: providersEn, pricingPage: pricingEn });

export type Translations = typeof translations.pt & {
  docs: typeof docsPt;
  providersPage: typeof providersPt;
  pricingPage: typeof pricingPt;
};
