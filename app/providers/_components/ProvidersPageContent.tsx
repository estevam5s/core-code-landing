"use client";

import { ExternalLink, Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

type ProviderData = {
  name: string;
  tagline: { pt: string; en: string };
  description: { pt: string; en: string };
  badge: string | null;
  badgeColor?: string;
  setup: { pt: string[]; en: string[] };
  models: { id: string; desc: { pt: string; en: string } }[];
  example: string;
  apiUrl: string | null;
  envKey: string | null;
  color: string;
};

const PROVIDERS: ProviderData[] = [
  {
    name: "Groq",
    tagline: { pt: "Inferência mais rápida do planeta", en: "Fastest inference on the planet" },
    description: {
      pt: "O Groq usa hardware LPU (Language Processing Unit) personalizado para atingir velocidades de inferência de 800+ tokens por segundo — 10–50x mais rápido que provedores baseados em GPU. Perfeito para sessões de codificação interativas onde latência importa.",
      en: "Groq uses custom LPU (Language Processing Unit) hardware to deliver inference speeds of 800+ tokens per second — 10–50x faster than GPU-based providers. Perfect for interactive coding sessions where latency matters.",
    },
    badge: "FREE TIER",
    badgeColor: "text-green-400 border-green-500 bg-green-500/10",
    setup: {
      pt: [
        "Acesse console.groq.com e crie uma conta gratuita",
        "Navegue até API Keys e crie uma nova chave",
        "Adicione GROQ_API_KEY=gsk_... ao seu arquivo .env",
        "Execute: corecode --provider groq",
      ],
      en: [
        "Visit console.groq.com and create a free account",
        "Navigate to API Keys and create a new key",
        "Add GROQ_API_KEY=gsk_... to your .env file",
        "Run: corecode --provider groq",
      ],
    },
    models: [
      { id: "llama-3.3-70b-versatile", desc: { pt: "Melhor qualidade, rápido. Padrão recomendado.", en: "Best quality, fast. Recommended default." } },
      { id: "llama-3.1-8b-instant", desc: { pt: "Mais rápido. Ótimo para tarefas simples.", en: "Fastest. Great for simple tasks." } },
      { id: "mixtral-8x7b-32768", desc: { pt: "Janela de contexto 32k. Bom para arquivos longos.", en: "32k context window. Good for long files." } },
      { id: "gemma2-9b-it", desc: { pt: "Gemma 2 do Google, ajustado para instruções.", en: "Google's Gemma 2, instruction-tuned." } },
      { id: "deepseek-r1-distill-llama-70b", desc: { pt: "Raciocínio avançado destilado do DeepSeek-R1.", en: "Advanced reasoning distilled from DeepSeek-R1." } },
    ],
    example: `# Switch to Groq in the REPL\n> /provider groq\n ● groq · llama-3.3-70b-versatile\n\n> /model list\n ○ llama-3.3-70b-versatile\n ○ llama-3.1-8b-instant\n ○ mixtral-8x7b-32768`,
    apiUrl: "https://console.groq.com",
    envKey: "GROQ_API_KEY",
    color: "#f5a623",
  },
  {
    name: "OpenAI",
    tagline: { pt: "O padrão ouro para código", en: "The gold standard for code" },
    description: {
      pt: "O GPT-4o e os modelos de raciocínio o3 da OpenAI se destacam em tarefas de código complexas, decisões de arquitetura e resolução de problemas em múltiplas etapas. O provedor mais utilizado para workflows de IA em produção.",
      en: "OpenAI's GPT-4o and o3 reasoning models excel at complex code tasks, architecture decisions, and multi-step problem solving. The most widely used provider for production AI workflows.",
    },
    badge: null,
    setup: {
      pt: [
        "Acesse platform.openai.com e crie uma conta",
        "Adicione um método de pagamento (necessário para acesso à API)",
        "Crie uma chave de API na seção de API keys",
        "Adicione OPENAI_API_KEY=sk-proj-... ao seu arquivo .env",
      ],
      en: [
        "Visit platform.openai.com and create an account",
        "Add a payment method (required for API access)",
        "Create an API key in the API keys section",
        "Add OPENAI_API_KEY=sk-proj-... to your .env file",
      ],
    },
    models: [
      { id: "gpt-4o", desc: { pt: "Melhor modelo GPT. Excelente para código.", en: "Best quality GPT model. Excellent for code." } },
      { id: "gpt-4o-mini", desc: { pt: "Mais rápido e mais barato. Ótimo para tarefas rápidas.", en: "Faster and cheaper. Great for quick tasks." } },
      { id: "o3-mini", desc: { pt: "Modelo de raciocínio. Ótimo para problemas complexos.", en: "Reasoning model. Excels at complex problems." } },
      { id: "gpt-4-turbo", desc: { pt: "Contexto 128k. Para grandes bases de código.", en: "128k context. For large codebases." } },
    ],
    example: `> /provider openai\n ● openai · gpt-4o\n\n> explain the trade-offs between REST and GraphQL\n\n ● REST and GraphQL both solve API design...`,
    apiUrl: "https://platform.openai.com",
    envKey: "OPENAI_API_KEY",
    color: "#10a37f",
  },
  {
    name: "Gemini",
    tagline: { pt: "A potência multimodal do Google", en: "Google's multimodal powerhouse" },
    description: {
      pt: "O Google Gemini 2.0 Flash é um dos modelos mais rápidos e econômicos disponíveis. Excelente janela de contexto (até 1M tokens) o torna ideal para analisar grandes bases de código.",
      en: "Google Gemini 2.0 Flash is one of the fastest and most cost-effective models available. Excellent context window (up to 1M tokens) makes it ideal for analyzing large codebases.",
    },
    badge: "FREE TIER",
    badgeColor: "text-yellow-400 border-yellow-500 bg-yellow-500/10",
    setup: {
      pt: [
        "Acesse aistudio.google.com e entre com sua conta Google",
        "Clique em 'Get API key' e crie uma nova chave",
        "Adicione GEMINI_API_KEY=AIza... ao seu arquivo .env",
        "Execute: corecode --provider gemini",
      ],
      en: [
        "Visit aistudio.google.com and sign in with Google",
        "Click 'Get API key' and create a new key",
        "Add GEMINI_API_KEY=AIza... to your .env file",
        "Run: corecode --provider gemini",
      ],
    },
    models: [
      { id: "gemini-2.0-flash", desc: { pt: "Gemini mais rápido. Melhor para uso diário.", en: "Fastest Gemini. Best for daily use." } },
      { id: "gemini-1.5-pro", desc: { pt: "Contexto 2M tokens. Analise repositórios inteiros.", en: "2M token context. Analyze entire repos." } },
      { id: "gemini-1.5-flash", desc: { pt: "Velocidade e qualidade balanceadas.", en: "Balanced speed and quality." } },
    ],
    example: `> /provider gemini\n ● gemini · gemini-2.0-flash\n\n> @src/**/*.ts analyze this entire codebase\n\n ● I can see 47 TypeScript files. Here's my analysis...`,
    apiUrl: "https://aistudio.google.com",
    envKey: "GEMINI_API_KEY",
    color: "#4285f4",
  },
  {
    name: "Anthropic",
    tagline: { pt: "Melhor para raciocínio e revisão de código", en: "Best for reasoning and code review" },
    description: {
      pt: "O Claude Sonnet da Anthropic se posiciona consistentemente no topo dos benchmarks de codificação. Excepcional para entender bases de código complexas, escrever código bem documentado e raciocínio em múltiplas etapas.",
      en: "Claude Sonnet from Anthropic consistently ranks at the top of coding benchmarks. Exceptional at understanding complex codebases, writing well-documented code, and multi-step reasoning.",
    },
    badge: null,
    setup: {
      pt: [
        "Acesse console.anthropic.com e crie uma conta",
        "Navegue até API Keys e gere uma chave",
        "Adicione ANTHROPIC_API_KEY=sk-ant-... ao seu arquivo .env",
        "Execute: corecode --provider anthropic",
      ],
      en: [
        "Visit console.anthropic.com and create an account",
        "Navigate to API Keys and generate a key",
        "Add ANTHROPIC_API_KEY=sk-ant-... to your .env file",
        "Run: corecode --provider anthropic",
      ],
    },
    models: [
      { id: "claude-sonnet-4-6", desc: { pt: "Melhor modelo Anthropic. Alto desempenho em código.", en: "Best Anthropic model. Top coding performance." } },
      { id: "claude-opus-4-6", desc: { pt: "Mais poderoso para raciocínio complexo.", en: "Most capable for complex reasoning." } },
      { id: "claude-haiku-4-5-20251001", desc: { pt: "Claude rápido e acessível.", en: "Fast and affordable Claude." } },
    ],
    example: `> /provider anthropic\n ● anthropic · claude-sonnet-4-6\n\n> review this auth function for security issues\n\n ● I found 3 potential security concerns...`,
    apiUrl: "https://console.anthropic.com",
    envKey: "ANTHROPIC_API_KEY",
    color: "#cc9b7a",
  },
  {
    name: "Ollama",
    tagline: { pt: "100% local, custo zero, privacidade total", en: "100% local, zero cost, full privacy" },
    description: {
      pt: "O Ollama permite executar modelos open-source completamente na sua máquina. Sem chave de API, sem internet necessária, sem dados saindo do seu computador. Perfeito para bases de código sensíveis ou desenvolvimento offline.",
      en: "Ollama lets you run open-source models completely on your machine. No API key, no internet required, no data leaving your computer. Perfect for sensitive codebases or offline development.",
    },
    badge: "FREE",
    badgeColor: "text-green-400 border-green-500 bg-green-500/10",
    setup: {
      pt: [
        "Baixe o Ollama em ollama.ai para o seu sistema operacional",
        "Execute: ollama pull llama3.2 (ou qualquer modelo desejado)",
        "O Ollama roda em localhost:11434 automaticamente",
        "Sem chave de API — apenas execute corecode --provider ollama",
      ],
      en: [
        "Download Ollama from ollama.ai for your OS",
        "Run: ollama pull llama3.2 (or any model you want)",
        "Ollama runs on localhost:11434 automatically",
        "No API key needed — just run corecode --provider ollama",
      ],
    },
    models: [
      { id: "llama3.2", desc: { pt: "Último 3B da Meta. Rápido no Apple Silicon.", en: "Meta's latest 3B. Fast on Apple Silicon." } },
      { id: "qwen2.5-coder:7b", desc: { pt: "Melhor modelo local para código.", en: "Best local model for code." } },
      { id: "codellama:13b", desc: { pt: "LLaMA especializado em código.", en: "Code-specialized LLaMA." } },
      { id: "deepseek-coder-v2", desc: { pt: "Excelente qualidade de código.", en: "Excellent code quality." } },
      { id: "phi4", desc: { pt: "Modelo de 14B da Microsoft. Supera seu tamanho.", en: "Microsoft's 14B model. Punches above its size." } },
    ],
    example: `# Pull a model first\n$ ollama pull qwen2.5-coder:7b\n\n> /provider ollama\n ● ollama · llama3.2\n\n> /model qwen2.5-coder:7b\n ● qwen2.5-coder:7b`,
    apiUrl: "https://ollama.ai",
    envKey: null,
    color: "#ffffff",
  },
  {
    name: "Mock",
    tagline: { pt: "Provedor de testes sem dependências", en: "Zero-dependency testing provider" },
    description: {
      pt: "O provedor Mock gera respostas determinísticas sem nenhuma chamada de API. Ideal para testar integrações do CoreCode, pipelines CI/CD, ou quando você quer demonstrar a UI sem usar chaves de API reais.",
      en: "The Mock provider generates deterministic responses without any API calls. Ideal for testing CoreCode integrations, CI/CD pipelines, or when you want to demo the UI without using real API keys.",
    },
    badge: "FREE",
    badgeColor: "text-green-400 border-green-500 bg-green-500/10",
    setup: {
      pt: [
        "Sem configuração necessária — Mock é embutido",
        "Execute: corecode --provider mock",
        "Ou troque no REPL: /provider mock",
      ],
      en: [
        "No setup required — Mock is built-in",
        "Run: corecode --provider mock",
        "Or switch in REPL: /provider mock",
      ],
    },
    models: [
      { id: "mock-instant", desc: { pt: "Respostas instantâneas. Sem delay.", en: "Instant responses. No delay." } },
      { id: "mock-smart", desc: { pt: "Simula delay de digitação realista.", en: "Simulates realistic typing delay." } },
    ],
    example: `> /provider mock\n ● mock · mock-instant\n\n> hello world\n\n ● [Mock] This is a mock response to: "hello world"\n   Provider: mock | Model: mock-instant`,
    apiUrl: null,
    envKey: null,
    color: "#666",
  },
];

const UI = {
  pt: {
    badge: "Provedores",
    heading: "Todos os provedores de IA suportados",
    subtitle: "Alterne entre provedores com",
    subtitleEnd: "O histórico da conversa é preservado. Sem necessidade de reiniciar.",
    getApiKey: "Obter chave de API",
    setup: "Configuração",
    models: "Modelos disponíveis",
    example: "Exemplo",
    compatTitle: "APIs Compatíveis com OpenAI",
    compatDesc: "O CoreCode suporta qualquer API que siga o formato de chat completions da OpenAI. Isso inclui Azure OpenAI Service, Perplexity AI, Together AI, Fireworks AI, Anyscale, vLLM auto-hospedado, e muito mais.",
  },
  en: {
    badge: "Providers",
    heading: "All supported AI providers",
    subtitle: "Switch between providers with",
    subtitleEnd: "Your conversation history is preserved. No restart needed.",
    getApiKey: "Get API key",
    setup: "Setup",
    models: "Available models",
    example: "Example",
    compatTitle: "OpenAI-Compatible APIs",
    compatDesc: "CoreCode supports any API that follows the OpenAI chat completions format. This includes Azure OpenAI Service, Perplexity AI, Together AI, Fireworks AI, Anyscale, self-hosted vLLM, and more.",
  },
};

export function ProvidersPageContent() {
  const { lang } = useLanguage();
  const ui = UI[lang];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A0a] text-xs text-[#E8955A] mb-4">
          {ui.badge}
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
          {ui.heading}
        </h1>
        <p className="text-[#888] text-lg max-w-2xl mx-auto">
          {ui.subtitle}{" "}
          <code className="text-[#E8955A] font-mono text-sm">/provider &lt;name&gt;</code>.{" "}
          {ui.subtitleEnd}
        </p>
      </div>

      {/* Provider cards */}
      <div className="space-y-8">
        {PROVIDERS.map((provider) => (
          <div
            key={provider.name}
            id={provider.name.toLowerCase()}
            className="border border-[#1e1e2e] rounded-xl overflow-hidden bg-[#111118]"
          >
            {/* Header */}
            <div className="flex items-start justify-between p-6 border-b border-[#1e1e2e]">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold"
                  style={{
                    backgroundColor: provider.color + "15",
                    border: `1px solid ${provider.color}25`,
                    color: provider.color,
                  }}
                >
                  {provider.name[0]}
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-white">{provider.name}</h2>
                    {provider.badge && (
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${provider.badgeColor}`}>
                        {provider.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[#888] text-sm">{provider.tagline[lang]}</p>
                </div>
              </div>
              {provider.apiUrl && (
                <a
                  href={provider.apiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-[#555] hover:text-[#E8955A] transition-colors border border-[#1e1e2e] px-3 py-1.5 rounded-lg"
                >
                  {ui.getApiKey} <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6 p-6">
              {/* Left: description + setup */}
              <div>
                <p className="text-[#888] text-sm leading-relaxed mb-5">{provider.description[lang]}</p>

                <h3 className="text-white font-semibold text-sm mb-3">{ui.setup}</h3>
                <ol className="space-y-2">
                  {provider.setup[lang].map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-xs text-[#E8955A] font-mono mt-0.5 flex-shrink-0 w-4">{i + 1}.</span>
                      <span className="text-[#888] text-sm">{step}</span>
                    </li>
                  ))}
                </ol>

                {provider.envKey && (
                  <div className="mt-4 px-3 py-2 rounded-lg bg-[#0d0d14] border border-[#1e1e2e]">
                    <code className="text-xs font-mono text-[#E8955A]">{provider.envKey}</code>
                    <span className="text-xs text-[#555] font-mono">=your_key_here</span>
                  </div>
                )}
              </div>

              {/* Right: models + example */}
              <div>
                <h3 className="text-white font-semibold text-sm mb-3">{ui.models}</h3>
                <div className="space-y-2 mb-5">
                  {provider.models.map((model) => (
                    <div key={model.id} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#E8955A] flex-shrink-0 mt-0.5" />
                      <div>
                        <code className="text-xs font-mono text-[#a8a8b8]">{model.id}</code>
                        <span className="text-[#555] text-xs"> — {model.desc[lang]}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 className="text-white font-semibold text-sm mb-2">{ui.example}</h3>
                <div className="rounded-lg border border-[#1e1e2e] bg-[#0d0d14] p-3">
                  <pre className="text-xs font-mono text-[#a8a8b8] leading-relaxed overflow-x-auto whitespace-pre-wrap">
                    {provider.example}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* OpenAI-compatible note */}
      <div className="mt-8 border border-[#E8955A33] rounded-xl p-6 bg-[#E8955A05]">
        <h2 className="text-white font-bold text-lg mb-2">{ui.compatTitle}</h2>
        <p className="text-[#888] text-sm leading-relaxed mb-4">{ui.compatDesc}</p>
        <div className="rounded-lg border border-[#1e1e2e] bg-[#0d0d14] p-3 font-mono text-xs text-[#a8a8b8]">
          {`# .env configuration for OpenAI-compatible APIs\nOPENAI_BASE_URL=https://your-provider.com/v1\nOPENAI_API_KEY=your_key_here\n\n# In REPL:\n> /provider openai-compatible\n> /model your-model-name`}
        </div>
      </div>
    </div>
  );
}
