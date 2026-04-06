import { CopyButton } from "@/components/CopyButton";

const PROVIDERS = [
  {
    name: "Groq",
    tag: "FREE",
    tagColor: "#22c55e",
    tagBg: "#22c55e15",
    description: "Ultra-fast inference on open-source models. No credit card required. Best way to get started.",
    models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "mixtral-8x7b-32768", "gemma2-9b-it", "deepseek-r1-distill-llama-70b"],
    envKey: "GROQ_API_KEY",
    link: "https://console.groq.com",
    linkLabel: "console.groq.com",
    speed: "Ultra Fast",
  },
  {
    name: "Ollama",
    tag: "LOCAL",
    tagColor: "#3b82f6",
    tagBg: "#3b82f615",
    description: "Run any open-source model on your machine. 100% private. No internet after download.",
    models: ["qwen2.5-coder:7b", "llama3.2:3b", "llama3.1:8b", "mistral:7b", "deepseek-coder:6.7b", "phi4"],
    envKey: "OLLAMA_BASE_URL",
    link: "https://ollama.ai",
    linkLabel: "ollama.ai",
    speed: "Offline",
  },
  {
    name: "OpenAI",
    tag: "PAID",
    tagColor: "#a3a3a3",
    tagBg: "#a3a3a315",
    description: "GPT-4o, o3-mini and the full OpenAI suite. Industry standard with best-in-class code understanding.",
    models: ["gpt-4o", "gpt-4o-mini", "o1", "o1-mini", "o3-mini", "gpt-4-turbo"],
    envKey: "OPENAI_API_KEY",
    link: "https://platform.openai.com/api-keys",
    linkLabel: "platform.openai.com",
    speed: "Fast",
  },
  {
    name: "Gemini",
    tag: "FREE TIER",
    tagColor: "#f59e0b",
    tagBg: "#f59e0b15",
    description: "Google Gemini 2.0 Flash and Pro. Generous free tier via AI Studio. Great for long-context tasks.",
    models: ["gemini-2.0-flash", "gemini-1.5-pro", "gemini-1.5-flash", "gemini-2.0-pro-exp"],
    envKey: "GEMINI_API_KEY",
    link: "https://aistudio.google.com/app/apikey",
    linkLabel: "aistudio.google.com",
    speed: "Fast",
  },
  {
    name: "Anthropic",
    tag: "PAID",
    tagColor: "#a3a3a3",
    tagBg: "#a3a3a315",
    description: "Claude Sonnet, Opus, and Haiku. Best reasoning and instruction-following. Ideal for complex agentic tasks.",
    models: ["claude-sonnet-4-6", "claude-opus-4-6", "claude-haiku-4-5-20251001"],
    envKey: "ANTHROPIC_API_KEY",
    link: "https://console.anthropic.com/settings/keys",
    linkLabel: "console.anthropic.com",
    speed: "Fast",
  },
  {
    name: "OpenAI-Compatible",
    tag: "ANY",
    tagColor: "#8b5cf6",
    tagBg: "#8b5cf615",
    description: "LM Studio, vLLM, Together AI, OpenRouter, Mistral — any OpenAI-compatible endpoint works.",
    models: ["any-model"],
    envKey: "OPENAI_BASE_URL",
    link: "https://openrouter.ai",
    linkLabel: "openrouter.ai",
    speed: "Varies",
  },
];

export function ProvidersSection() {
  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-[#E8955A03]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A08] text-xs text-[#E8955A] mb-5 font-mono">
            Providers
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            Your model, your choice
          </h2>
          <p className="text-[#666] text-lg max-w-2xl mx-auto">
            CoreCode works with every major AI provider. Switch in real-time — no restart needed.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {PROVIDERS.map((p) => (
            <div key={p.name} className="card-hover glass rounded-xl p-6 group hover:bg-[#13131f] transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-white font-bold text-lg">{p.name}</h3>
                  <span
                    className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold border"
                    style={{ color: p.tagColor, background: p.tagBg, borderColor: p.tagColor + "44" }}
                  >
                    {p.tag}
                  </span>
                </div>
                <a href={p.link} target="_blank" rel="noopener noreferrer"
                  className="text-xs text-[#444] hover:text-[#E8955A] transition-colors font-mono">
                  {p.linkLabel} →
                </a>
              </div>
              <p className="text-[#555] text-sm mb-5 leading-relaxed">{p.description}</p>
              <div className="mb-5">
                <p className="text-[#333] text-xs font-mono mb-2 uppercase tracking-widest">Models</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.models.map((m) => (
                    <span key={m} className="text-xs font-mono px-2 py-0.5 rounded bg-[#0d0d14] border border-[#1e1e2e] text-[#666]">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-[#0d0d14] border border-[#1e1e2e] px-3 py-2">
                <span className="text-[#333] text-xs font-mono">ENV</span>
                <code className="text-[#E8955A88] text-xs font-mono flex-1">{p.envKey}=your_key</code>
                <CopyButton text={`${p.envKey}=`} />
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                <span className="text-xs text-[#444] font-mono">{p.speed}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
