"use client";

import { ExternalLink, Check, Zap, Lock, Globe, Database } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CopyButton } from "@/components/CopyButton";

type ProviderData = {
  name: string;
  tagline: { pt: string; en: string };
  description: { pt: string; en: string };
  badge: string | null;
  badgeType?: "free" | "paid" | "local" | "any";
  setup: { pt: string[]; en: string[] };
  models: { id: string; desc: { pt: string; en: string } }[];
  example: string;
  apiUrl: string | null;
  envKey: string | null;
  color: string;
};

const BADGE_STYLES = {
  free:  { bg: "#22c55e12", text: "#22c55e", border: "#22c55e33" },
  paid:  { bg: "#a3a3a312", text: "#a3a3a3", border: "#a3a3a333" },
  local: { bg: "#4a9eff12", text: "#4a9eff", border: "#4a9eff33" },
  any:   { bg: "#a855f712", text: "#a855f7", border: "#a855f733" },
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
    badgeType: "free",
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
      { id: "llama-3.1-8b-instant",    desc: { pt: "Mais rápido. Ótimo para tarefas simples.", en: "Fastest. Great for simple tasks." } },
      { id: "mixtral-8x7b-32768",      desc: { pt: "Janela de contexto 32k. Bom para arquivos longos.", en: "32k context window. Good for long files." } },
      { id: "gemma2-9b-it",            desc: { pt: "Gemma 2 do Google, ajustado para instruções.", en: "Google's Gemma 2, instruction-tuned." } },
      { id: "deepseek-r1-distill-llama-70b", desc: { pt: "Raciocínio avançado destilado do DeepSeek-R1.", en: "Advanced reasoning distilled from DeepSeek-R1." } },
    ],
    example: `# Switch to Groq in the REPL\n> /provider groq\n ● groq · llama-3.3-70b-versatile\n\n> /model list\n ○ llama-3.3-70b-versatile\n ○ llama-3.1-8b-instant\n ○ mixtral-8x7b-32768`,
    apiUrl: "https://console.groq.com",
    envKey: "GROQ_API_KEY",
    color: "#E8955A",
  },
  {
    name: "Ollama",
    tagline: { pt: "Modelos de IA rodando 100% local e offline", en: "AI models running 100% local and offline" },
    description: {
      pt: "O Ollama permite rodar modelos de linguagem grandes localmente na sua máquina. Sem latência de rede, sem custos de API, sem preocupações de privacidade. Ideal para desenvolvimento offline ou quando a privacidade dos dados é crítica.",
      en: "Ollama lets you run large language models locally on your machine. No network latency, no API costs, no privacy concerns. Ideal for offline development or when data privacy is critical.",
    },
    badge: "LOCAL",
    badgeType: "local",
    setup: {
      pt: [
        "Instale o Ollama em ollama.ai",
        "Baixe um modelo: ollama pull llama3.2 ou ollama pull qwen2.5-coder",
        "Inicie o servidor Ollama (normalmente automático)",
        "Execute: corecode --provider ollama",
      ],
      en: [
        "Install Ollama from ollama.ai",
        "Pull a model: ollama pull llama3.2 or ollama pull qwen2.5-coder",
        "Start the Ollama server (usually automatic)",
        "Run: corecode --provider ollama",
      ],
    },
    models: [
      { id: "qwen2.5-coder:7b",  desc: { pt: "Excelente para código. Recomendado.", en: "Excellent for code. Recommended." } },
      { id: "llama3.2:3b",       desc: { pt: "Leve e rápido. Bom para máquinas menos potentes.", en: "Lightweight and fast. Good for lower-end machines." } },
      { id: "mistral:7b",        desc: { pt: "Bom equilíbrio entre velocidade e qualidade.", en: "Good balance of speed and quality." } },
      { id: "deepseek-coder:6.7b",desc: { pt: "Especializado em código. Ótimo para completions.", en: "Code-specialized. Great for completions." } },
    ],
    example: `# Run fully offline\n> /provider ollama\n ● ollama · qwen2.5-coder:7b\n\n> escreva um servidor HTTP em Go\n\n ● Claro! Aqui está um servidor básico em Go:`,
    apiUrl: "https://ollama.ai",
    envKey: "OLLAMA_BASE_URL",
    color: "#4a9eff",
  },
  {
    name: "OpenAI",
    tagline: { pt: "O padrão ouro para código complexo", en: "The gold standard for complex code" },
    description: {
      pt: "O GPT-4o e os modelos de raciocínio o3 da OpenAI se destacam em tarefas de código complexas, decisões de arquitetura e resolução de problemas em múltiplas etapas. O provedor mais utilizado para workflows de IA em produção.",
      en: "OpenAI's GPT-4o and o3 reasoning models excel at complex code tasks, architecture decisions, and multi-step problem solving. The most widely used provider for production AI workflows.",
    },
    badge: "PAID",
    badgeType: "paid",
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
      { id: "gpt-4o",      desc: { pt: "Melhor modelo GPT. Excelente para código.", en: "Best quality GPT model. Excellent for code." } },
      { id: "gpt-4o-mini", desc: { pt: "Mais rápido e mais barato. Ótimo para tarefas rápidas.", en: "Faster and cheaper. Great for quick tasks." } },
      { id: "gpt-4.1",     desc: { pt: "Nova versão com melhorias de instrução seguimento.", en: "New version with instruction-following improvements." } },
      { id: "o3",          desc: { pt: "Modelo de raciocínio. Ótimo para problemas complexos.", en: "Reasoning model. Great for complex problems." } },
      { id: "o4-mini",     desc: { pt: "Raciocínio rápido. Bom equilíbrio custo/performance.", en: "Fast reasoning. Good cost/performance balance." } },
    ],
    example: `> /provider openai\n ● openai · gpt-4o\n\n> @src/auth/ analise vulnerabilidades de segurança\n\n ● Analisando 8 arquivos em src/auth/...\n ● Encontrei 3 potenciais problemas:`,
    apiUrl: "https://platform.openai.com/api-keys",
    envKey: "OPENAI_API_KEY",
    color: "#a3a3a3",
  },
  {
    name: "Anthropic",
    tagline: { pt: "Melhor para raciocínio de código e análise", en: "Best for code reasoning and analysis" },
    description: {
      pt: "Os modelos Claude da Anthropic são conhecidos por seguir instruções com precisão e raciocínio de código de alta qualidade. O Claude Sonnet 4.6 oferece o melhor equilíbrio entre qualidade e velocidade para tarefas de desenvolvimento.",
      en: "Anthropic's Claude models are known for precise instruction-following and high-quality code reasoning. Claude Sonnet 4.6 offers the best balance of quality and speed for development tasks.",
    },
    badge: "PAID",
    badgeType: "paid",
    setup: {
      pt: [
        "Acesse console.anthropic.com e crie uma conta",
        "Gere uma API key em Settings > API Keys",
        "Adicione ANTHROPIC_API_KEY=sk-ant-... ao seu .env",
        "Execute: corecode --provider anthropic",
      ],
      en: [
        "Visit console.anthropic.com and create an account",
        "Generate an API key in Settings > API Keys",
        "Add ANTHROPIC_API_KEY=sk-ant-... to your .env",
        "Run: corecode --provider anthropic",
      ],
    },
    models: [
      { id: "claude-sonnet-4-6", desc: { pt: "Melhor equilíbrio qualidade/velocidade. Recomendado.", en: "Best quality/speed balance. Recommended." } },
      { id: "claude-opus-4-6",   desc: { pt: "Máxima qualidade. Para tarefas complexas.", en: "Maximum quality. For complex tasks." } },
      { id: "claude-haiku-4-5",  desc: { pt: "Mais rápido e econômico. Para tarefas simples.", en: "Fastest and most economical. For simple tasks." } },
    ],
    example: `> /provider anthropic\n ● anthropic · claude-sonnet-4-6\n\n> revise minha função de autenticação JWT\n\n ● Analisando sua função...\n   Encontrei 2 melhorias de segurança:`,
    apiUrl: "https://console.anthropic.com/settings/keys",
    envKey: "ANTHROPIC_API_KEY",
    color: "#d97706",
  },
  {
    name: "OpenRouter",
    tagline: { pt: "348+ modelos em um único endpoint", en: "348+ models through a single endpoint" },
    description: {
      pt: "O OpenRouter agrega centenas de modelos de IA em uma única API compatível com OpenAI. Acesse Claude, Llama, Mistral, Qwen, DeepSeek e muito mais — tudo com uma única chave. Ótimo para comparar modelos ou acessar os mais recentes.",
      en: "OpenRouter aggregates hundreds of AI models into a single OpenAI-compatible API. Access Claude, Llama, Mistral, Qwen, DeepSeek, and more — all with one key. Great for comparing models or accessing the latest releases.",
    },
    badge: "ANY MODEL",
    badgeType: "any",
    setup: {
      pt: [
        "Crie uma conta em openrouter.ai",
        "Obtenha uma API key no painel",
        "Adicione OPENROUTER_API_KEY=sk-or-... ao seu .env",
        "Execute: corecode --provider openrouter",
      ],
      en: [
        "Create an account at openrouter.ai",
        "Get an API key from the dashboard",
        "Add OPENROUTER_API_KEY=sk-or-... to your .env",
        "Run: corecode --provider openrouter",
      ],
    },
    models: [
      { id: "openai/gpt-4o",               desc: { pt: "GPT-4o via OpenRouter.", en: "GPT-4o via OpenRouter." } },
      { id: "anthropic/claude-sonnet-4-6",  desc: { pt: "Claude Sonnet via OpenRouter.", en: "Claude Sonnet via OpenRouter." } },
      { id: "meta-llama/llama-3.3-70b",    desc: { pt: "Llama 3.3 70B open-source.", en: "Llama 3.3 70B open-source." } },
      { id: "deepseek/deepseek-r1",         desc: { pt: "DeepSeek R1 raciocínio.", en: "DeepSeek R1 reasoning." } },
      { id: "...300+ modelos",             desc: { pt: "Mais de 300 modelos disponíveis.", en: "300+ more models available." } },
    ],
    example: `> /provider openrouter\n ● openrouter · openai/gpt-4o\n\n> /model list --all | grep llama\n ○ meta-llama/llama-3.3-70b-instruct\n ○ meta-llama/llama-3.1-405b\n ○ meta-llama/llama-3.1-8b-instruct`,
    apiUrl: "https://openrouter.ai",
    envKey: "OPENROUTER_API_KEY",
    color: "#a855f7",
  },
];

const UI = {
  pt: {
    badge: "Provedores",
    heading: "Todos os provedores suportados",
    subtitle: "Alterne entre provedores com",
    subtitleEnd: "Histórico preservado. Sem reiniciar.",
    getApiKey: "Obter chave de API",
    setup: "Configuração",
    models: "Modelos disponíveis",
    example: "Exemplo",
    compatTitle: "APIs compatíveis com OpenAI",
    compatDesc: "O CoreCode suporta qualquer API que siga o formato de chat completions da OpenAI. Isso inclui Azure OpenAI Service, Perplexity AI, Together AI, Fireworks AI, Anyscale, vLLM auto-hospedado, e muito mais.",
    envCopy: "Copiar variável",
  },
  en: {
    badge: "Providers",
    heading: "All supported AI providers",
    subtitle: "Switch between providers with",
    subtitleEnd: "History preserved. No restart needed.",
    getApiKey: "Get API key",
    setup: "Setup",
    models: "Available models",
    example: "Example",
    compatTitle: "OpenAI-Compatible APIs",
    compatDesc: "CoreCode supports any API that follows the OpenAI chat completions format. This includes Azure OpenAI Service, Perplexity AI, Together AI, Fireworks AI, Anyscale, self-hosted vLLM, and more.",
    envCopy: "Copy variable",
  },
};

export function ProvidersPageContent() {
  const { lang } = useLanguage();
  const ui = UI[lang];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
      {/* ── Section header ────────────────────────────────── */}
      <div className="text-center mb-16">
        <div className="badge mb-6 mx-auto animate-fade-up">{ui.badge}</div>
        <h1 className="text-display text-white mb-5 animate-fade-up-delay-1">
          {ui.heading}
        </h1>
        <p className="text-[#666] text-lg max-w-2xl mx-auto animate-fade-up-delay-2 leading-relaxed">
          {ui.subtitle}{" "}
          <code className="text-[#E8955A] font-mono text-sm bg-[#E8955A0d] px-2 py-0.5 rounded">
            /provider &lt;name&gt;
          </code>{" "}
          {ui.subtitleEnd}
        </p>
      </div>

      {/* ── Provider cards ────────────────────────────────── */}
      <div className="space-y-6">
        {PROVIDERS.map((provider, i) => {
          const badgeStyle = provider.badgeType ? BADGE_STYLES[provider.badgeType] : BADGE_STYLES.paid;

          return (
            <div
              key={provider.name}
              id={provider.name.toLowerCase()}
              className="rounded-2xl border border-[#1e1e2e] bg-[#111118] overflow-hidden hover:border-[#2a2a3a] transition-all animate-fade-up"
              style={{ animationDelay: `${i * 60}ms`, animationFillMode: "both" }}
            >
              {/* Color accent line */}
              <div
                className="h-px w-full"
                style={{ background: `linear-gradient(90deg, ${provider.color}88, transparent)` }}
              />

              {/* Header */}
              <div className="flex items-start justify-between p-6 border-b border-[#1e1e2e]">
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black border"
                    style={{
                      background: provider.color + "15",
                      borderColor: provider.color + "25",
                      color: provider.color,
                    }}
                  >
                    {provider.name[0]}
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap mb-0.5">
                      <h2 className="text-lg font-bold text-white">{provider.name}</h2>
                      {provider.badge && (
                        <span
                          className="tag-pill"
                          style={{
                            background: badgeStyle.bg,
                            color: badgeStyle.text,
                            borderColor: badgeStyle.border,
                          }}
                        >
                          {provider.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[#666] text-sm">{provider.tagline[lang]}</p>
                  </div>
                </div>
                {provider.apiUrl && (
                  <a
                    href={provider.apiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 flex items-center gap-1.5 text-xs text-[#555] hover:text-[#E8955A] transition-colors border border-[#1e1e2e] px-3 py-1.5 rounded-xl hover:border-[#E8955A33]"
                  >
                    {ui.getApiKey}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-[#1e1e2e]">
                {/* Left: description + setup */}
                <div className="p-6">
                  <p className="text-[#777] text-sm leading-relaxed mb-5">
                    {provider.description[lang]}
                  </p>

                  <h3 className="text-label text-[#444] mb-3">{ui.setup}</h3>
                  <ol className="space-y-2 mb-5">
                    {provider.setup[lang].map((step, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <div className="step-badge flex-shrink-0 text-[10px]">{String(i + 1).padStart(2, "0")}</div>
                        <span className="text-[#888] text-sm leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>

                  {provider.envKey && (
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0d0d14] border border-[#1e1e2e]">
                      <code className="text-[#E8955A88] text-xs font-mono flex-1">
                        {provider.envKey}=your_key_here
                      </code>
                      <CopyButton text={`${provider.envKey}=`} />
                    </div>
                  )}
                </div>

                {/* Right: models + example */}
                <div className="p-6">
                  <h3 className="text-label text-[#444] mb-3">{ui.models}</h3>
                  <div className="space-y-2 mb-5">
                    {provider.models.map((model) => (
                      <div key={model.id} className="flex items-start gap-2.5">
                        <Check className="w-3.5 h-3.5 text-[#E8955A] flex-shrink-0 mt-0.5" />
                        <div>
                          <code className="text-xs font-mono text-[#aaa]">{model.id}</code>
                          <span className="text-[#444] text-xs ml-1">— {model.desc[lang]}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <h3 className="text-label text-[#444] mb-2">{ui.example}</h3>
                  <div className="rounded-xl border border-[#1e1e2e] bg-[#0d0d14] overflow-hidden">
                    <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[#1e1e2e]">
                      <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                      <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                      <span className="w-2 h-2 rounded-full bg-[#28ca41]" />
                      <span className="ml-2 text-[10px] font-mono text-[#333]">corecode</span>
                    </div>
                    <pre className="p-4 text-xs font-mono text-[#a8a8b8] leading-relaxed overflow-x-auto whitespace-pre-wrap">
                      {provider.example}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── OpenAI-compatible note ────────────────────────── */}
      <div className="mt-8 rounded-2xl border border-[#E8955A22] bg-[#E8955A05] p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#E8955A15] border border-[#E8955A25] flex items-center justify-center">
              <Globe className="w-4 h-4 text-[#E8955A]" />
            </div>
            <h2 className="text-white font-bold text-base">{ui.compatTitle}</h2>
          </div>
          <p className="text-[#777] text-sm leading-relaxed mb-4">{ui.compatDesc}</p>
          <div className="rounded-xl border border-[#1e1e2e] bg-[#0d0d14] overflow-hidden">
            <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[#1e1e2e]">
              <span className="text-[10px] font-mono text-[#444]">.env</span>
            </div>
            <pre className="p-4 font-mono text-xs text-[#a8a8b8] leading-relaxed overflow-x-auto">
              {`# .env configuration for OpenAI-compatible APIs\nOPENAI_BASE_URL=https://your-provider.com/v1\nOPENAI_API_KEY=your_key_here\n\n# In REPL:\n> /provider openai-compatible\n> /model your-model-name`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
