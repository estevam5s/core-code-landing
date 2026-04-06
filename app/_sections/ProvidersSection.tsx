import Link from "next/link";
import { ExternalLink } from "lucide-react";

const PROVIDERS = [
  {
    name: "Groq",
    slug: "groq",
    description: "Ultra-fast inference on LPU hardware. llama-3.3-70b at 800+ tokens/sec. Free tier with generous limits.",
    models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "mixtral-8x7b", "gemma2-9b-it"],
    badge: "FREE",
    badgeColor: "text-green-400 border-green-500 bg-green-500/10",
    envKey: "GROQ_API_KEY",
    apiUrl: "https://console.groq.com",
    color: "#f5a623",
    logo: "G",
  },
  {
    name: "OpenAI",
    slug: "openai",
    description: "The gold standard. GPT-4o, GPT-4o-mini, and o3 reasoning models. Industry-leading code quality.",
    models: ["gpt-4o", "gpt-4o-mini", "o3-mini", "gpt-4-turbo"],
    badge: null,
    badgeColor: "",
    envKey: "OPENAI_API_KEY",
    apiUrl: "https://platform.openai.com",
    color: "#10a37f",
    logo: "O",
  },
  {
    name: "Gemini",
    slug: "gemini",
    description: "Google's multimodal powerhouse. Gemini 2.0 Flash is blazing fast and cost-effective for code tasks.",
    models: ["gemini-2.0-flash-exp", "gemini-1.5-pro", "gemini-1.5-flash"],
    badge: null,
    badgeColor: "",
    envKey: "GEMINI_API_KEY",
    apiUrl: "https://aistudio.google.com",
    color: "#4285f4",
    logo: "G",
  },
  {
    name: "Anthropic",
    slug: "anthropic",
    description: "Claude 3.5 Sonnet and claude-3-haiku. Exceptional for reasoning, code review, and long-context tasks.",
    models: ["claude-3-5-sonnet-20241022", "claude-3-5-haiku-20241022", "claude-3-opus-20240229"],
    badge: null,
    badgeColor: "",
    envKey: "ANTHROPIC_API_KEY",
    apiUrl: "https://console.anthropic.com",
    color: "#cc9b7a",
    logo: "A",
  },
  {
    name: "Ollama",
    slug: "ollama",
    description: "Run models 100% locally. Zero latency, zero cost, full privacy. Perfect for offline or sensitive work.",
    models: ["llama3.2", "qwen2.5-coder:7b", "codellama", "deepseek-coder-v2"],
    badge: "FREE",
    badgeColor: "text-green-400 border-green-500 bg-green-500/10",
    envKey: null,
    apiUrl: "https://ollama.ai",
    color: "#ffffff",
    logo: "O",
  },
  {
    name: "Mock",
    slug: "mock",
    description: "Built-in mock provider for testing and development. No API key needed. Predictable responses for CI/CD.",
    models: ["mock-instant", "mock-smart"],
    badge: "FREE",
    badgeColor: "text-green-400 border-green-500 bg-green-500/10",
    envKey: null,
    apiUrl: null,
    color: "#666",
    logo: "M",
  },
];

export function ProvidersSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1e1e2e]">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A0a] text-xs text-[#E8955A] mb-4">
            Providers
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Every major AI provider, one interface
          </h2>
          <p className="text-[#888] text-lg max-w-2xl mx-auto">
            Switch providers with <code className="text-[#E8955A] font-mono text-sm">/provider &lt;name&gt;</code> at any time.
            Your conversation history is preserved across switches.
          </p>
        </div>

        {/* Provider grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {PROVIDERS.map((provider) => (
            <div
              key={provider.name}
              className="glass rounded-xl p-5 hover:border-[#E8955A33] transition-all duration-300 group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm text-white"
                    style={{ backgroundColor: provider.color + "22", border: `1px solid ${provider.color}33` }}
                  >
                    <span style={{ color: provider.color }}>{provider.logo}</span>
                  </div>
                  <span className="text-white font-semibold">{provider.name}</span>
                </div>
                {provider.badge && (
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${provider.badgeColor}`}>
                    {provider.badge}
                  </span>
                )}
              </div>

              <p className="text-[#666] text-sm leading-relaxed mb-3">{provider.description}</p>

              {/* Models */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {provider.models.slice(0, 3).map((model) => (
                  <span key={model} className="text-xs px-1.5 py-0.5 rounded bg-[#1e1e2e] text-[#555] font-mono">
                    {model}
                  </span>
                ))}
                {provider.models.length > 3 && (
                  <span className="text-xs px-1.5 py-0.5 rounded bg-[#1e1e2e] text-[#444]">
                    +{provider.models.length - 3} more
                  </span>
                )}
              </div>

              {/* ENV key */}
              {provider.envKey && (
                <div className="text-xs text-[#444] font-mono">
                  <span className="text-[#666]">env: </span>{provider.envKey}
                </div>
              )}

              {provider.apiUrl && (
                <a
                  href={provider.apiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center gap-1 text-xs text-[#444] hover:text-[#E8955A] transition-colors"
                >
                  Get API key <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/providers"
            className="inline-flex items-center gap-2 text-sm text-[#E8955A] hover:text-[#D4603A] transition-colors"
          >
            View detailed provider documentation →
          </Link>
        </div>
      </div>
    </section>
  );
}
