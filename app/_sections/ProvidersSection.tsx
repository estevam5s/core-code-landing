"use client";

import { CopyButton } from "@/components/CopyButton";
import { useLanguage } from "@/contexts/LanguageContext";

const PROVIDERS_DATA = [
  {
    name: "Groq",
    tag: "FREE",
    tagKey: "free" as const,
    tagColor: "#22c55e",
    tagBg: "#22c55e15",
    descKey: "groq" as const,
    models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "mixtral-8x7b-32768", "gemma2-9b-it", "deepseek-r1-distill-llama-70b"],
    envKey: "GROQ_API_KEY",
    link: "https://console.groq.com",
    linkLabel: "console.groq.com",
    speedKey: "ultraFast" as const,
    speedColor: "#22c55e",
  },
  {
    name: "Ollama",
    tag: "LOCAL",
    tagKey: "local" as const,
    tagColor: "#3b82f6",
    tagBg: "#3b82f615",
    descKey: "ollama" as const,
    models: ["qwen2.5-coder:7b", "llama3.2:3b", "llama3.1:8b", "mistral:7b", "deepseek-coder:6.7b", "phi4"],
    envKey: "OLLAMA_BASE_URL",
    link: "https://ollama.ai",
    linkLabel: "ollama.ai",
    speedKey: "offline" as const,
    speedColor: "#3b82f6",
  },
  {
    name: "OpenAI",
    tag: "PAID",
    tagKey: "paid" as const,
    tagColor: "#a3a3a3",
    tagBg: "#a3a3a315",
    descKey: "openai" as const,
    models: ["gpt-4o", "gpt-4o-mini", "o1", "o1-mini", "o3-mini", "gpt-4-turbo"],
    envKey: "OPENAI_API_KEY",
    link: "https://platform.openai.com/api-keys",
    linkLabel: "platform.openai.com",
    speedKey: "fast" as const,
    speedColor: "#a3a3a3",
  },
  {
    name: "Gemini",
    tag: "FREE TIER",
    tagKey: "free" as const,
    tagColor: "#f59e0b",
    tagBg: "#f59e0b15",
    descKey: "gemini" as const,
    models: ["gemini-2.0-flash", "gemini-1.5-pro", "gemini-1.5-flash", "gemini-2.0-pro-exp"],
    envKey: "GEMINI_API_KEY",
    link: "https://aistudio.google.com/app/apikey",
    linkLabel: "aistudio.google.com",
    speedKey: "fast" as const,
    speedColor: "#f59e0b",
  },
  {
    name: "Anthropic",
    tag: "PAID",
    tagKey: "paid" as const,
    tagColor: "#a3a3a3",
    tagBg: "#a3a3a315",
    descKey: "anthropic" as const,
    models: ["claude-sonnet-4-6", "claude-opus-4-6", "claude-haiku-4-5-20251001"],
    envKey: "ANTHROPIC_API_KEY",
    link: "https://console.anthropic.com/settings/keys",
    linkLabel: "console.anthropic.com",
    speedKey: "fast" as const,
    speedColor: "#a3a3a3",
  },
  {
    name: "OpenAI-Compatible",
    tag: "ANY",
    tagKey: "free" as const,
    tagColor: "#8b5cf6",
    tagBg: "#8b5cf615",
    descKey: "compatible" as const,
    models: ["any-model"],
    envKey: "OPENAI_BASE_URL",
    link: "https://openrouter.ai",
    linkLabel: "openrouter.ai",
    speedKey: "varies" as const,
    speedColor: "#8b5cf6",
  },
];

export function ProvidersSection() {
  const { t } = useLanguage();
  const pp = t.providersPage;

  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-[#E8955A03]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A08] text-xs text-[#E8955A] mb-5 font-mono">
            {pp.badge}
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            {pp.heading}
          </h2>
          <p className="text-[#666] text-lg max-w-2xl mx-auto">
            {pp.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {PROVIDERS_DATA.map((p) => {
            const description = pp.descriptions[p.descKey];
            const speed = pp.speeds[p.speedKey];
            return (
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
                <p className="text-[#555] text-sm mb-5 leading-relaxed">{description}</p>
                <div className="mb-5">
                  <p className="text-[#333] text-xs font-mono mb-2 uppercase tracking-widest">{pp.modelsLabel}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.models.map((m) => (
                      <span key={m} className="text-xs font-mono px-2 py-0.5 rounded bg-[#0d0d14] border border-[#1e1e2e] text-[#666]">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-[#0d0d14] border border-[#1e1e2e] px-3 py-2">
                  <span className="text-[#333] text-xs font-mono">{pp.envLabel}</span>
                  <code className="text-[#E8955A88] text-xs font-mono flex-1">{p.envKey}=your_key</code>
                  <CopyButton text={`${p.envKey}=`} />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.speedColor }} />
                  <span className="text-xs text-[#444] font-mono">{speed}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
