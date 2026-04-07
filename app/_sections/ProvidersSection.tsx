"use client";

import { CopyButton } from "@/components/CopyButton";
import { useLanguage } from "@/contexts/LanguageContext";
import { ExternalLink, Zap, Globe, Lock } from "lucide-react";

const PROVIDERS_DATA = [
  {
    name: "Groq",
    tag: "FREE",
    tagColor: "#22c55e",
    tagBg: "rgba(34,197,94,0.1)",
    descKey: "groq" as const,
    models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "mixtral-8x7b-32768", "gemma2-9b-it"],
    envKey: "GROQ_API_KEY",
    link: "https://console.groq.com",
    linkLabel: "console.groq.com",
    speedKey: "ultraFast" as const,
    speedColor: "#22c55e",
    speedIcon: Zap,
  },
  {
    name: "Ollama",
    tag: "LOCAL",
    tagColor: "#3b82f6",
    tagBg: "rgba(59,130,246,0.1)",
    descKey: "ollama" as const,
    models: ["qwen2.5-coder:7b", "llama3.2:3b", "mistral:7b", "deepseek-coder:6.7b"],
    envKey: "OLLAMA_BASE_URL",
    link: "https://ollama.ai",
    linkLabel: "ollama.ai",
    speedKey: "offline" as const,
    speedColor: "#3b82f6",
    speedIcon: Lock,
  },
  {
    name: "OpenAI",
    tag: "PAID",
    tagColor: "#a3a3a3",
    tagBg: "rgba(163,163,163,0.1)",
    descKey: "openai" as const,
    models: ["gpt-4o", "gpt-4o-mini", "o1", "o1-mini", "o3-mini"],
    envKey: "OPENAI_API_KEY",
    link: "https://platform.openai.com/api-keys",
    linkLabel: "platform.openai.com",
    speedKey: "fast" as const,
    speedColor: "#a3a3a3",
    speedIcon: Zap,
  },
  {
    name: "Gemini",
    tag: "FREE TIER",
    tagColor: "#f59e0b",
    tagBg: "rgba(245,158,11,0.1)",
    descKey: "gemini" as const,
    models: ["gemini-2.0-flash", "gemini-1.5-pro", "gemini-1.5-flash"],
    envKey: "GEMINI_API_KEY",
    link: "https://aistudio.google.com/app/apikey",
    linkLabel: "aistudio.google.com",
    speedKey: "fast" as const,
    speedColor: "#f59e0b",
    speedIcon: Zap,
  },
  {
    name: "Anthropic",
    tag: "PAID",
    tagColor: "#a3a3a3",
    tagBg: "rgba(163,163,163,0.1)",
    descKey: "anthropic" as const,
    models: ["claude-sonnet-4-6", "claude-opus-4-6", "claude-haiku-4-5"],
    envKey: "ANTHROPIC_API_KEY",
    link: "https://console.anthropic.com/settings/keys",
    linkLabel: "console.anthropic.com",
    speedKey: "fast" as const,
    speedColor: "#a3a3a3",
    speedIcon: Zap,
  },
  {
    name: "OpenRouter",
    tag: "ANY",
    tagColor: "#8b5cf6",
    tagBg: "rgba(139,92,246,0.1)",
    descKey: "compatible" as const,
    models: ["any-model", "300+ modelos"],
    envKey: "OPENROUTER_API_KEY",
    link: "https://openrouter.ai",
    linkLabel: "openrouter.ai",
    speedKey: "varies" as const,
    speedColor: "#8b5cf6",
    speedIcon: Globe,
  },
];

// Marquee logos for the scroll strip
const MARQUEE_LOGOS = [
  "Groq", "OpenAI", "Anthropic", "Gemini", "DeepSeek", "Grok", "Mistral",
  "Ollama", "OpenRouter", "Perplexity", "Cohere", "Together AI", "Fireworks",
  "AWS Bedrock", "Azure OpenAI", "LM Studio", "Jan", "Hugging Face",
];

function MarqueeLogo({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#1e1e2e] bg-[#111118] text-[13px] text-[#555] font-medium whitespace-nowrap mx-2 hover:text-[#888] hover:border-[#2a2a3a] transition-colors">
      <span className="w-1.5 h-1.5 rounded-full bg-[#E8955A44]" />
      {name}
    </div>
  );
}

export function ProvidersSection() {
  const { t } = useLanguage();
  const pp = t.providersPage;

  // Triplicate for seamless loop
  const marqueItems = [...MARQUEE_LOGOS, ...MARQUEE_LOGOS, ...MARQUEE_LOGOS];

  return (
    <section className="relative overflow-hidden py-24 lg:py-36">
      <div className="container mb-16">
        <div className="text-center">
          <div className="badge mb-6 mx-auto">{pp.badge}</div>
          <h2 className="text-display text-white mb-5 max-w-[640px] mx-auto">
            {pp.heading}
          </h2>
          <p className="text-[#666] text-lg max-w-2xl mx-auto leading-relaxed">
            {pp.subheading}
          </p>
        </div>
      </div>

      {/* ── Infinite marquee strip ─────────────────────────────── */}
      <div className="relative mb-20 overflow-hidden">
        {/* Fade masks */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0a0a0f] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0a0a0f] to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee">
          {marqueItems.map((name, i) => (
            <MarqueeLogo key={`${name}-${i}`} name={name} />
          ))}
        </div>
      </div>

      {/* ── Provider cards grid ────────────────────────────────── */}
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {PROVIDERS_DATA.map((p) => {
            const description = pp.descriptions[p.descKey];
            const speed = pp.speeds[p.speedKey];
            const SpeedIcon = p.speedIcon;

            return (
              <div
                key={p.name}
                className="card card-hover group p-6 rounded-2xl transition-all duration-300 hover:bg-[#13131f]"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#E8955A10] border border-[#E8955A20] flex items-center justify-center">
                      <span className="text-[#E8955A] font-bold text-sm">{p.name.slice(0, 2).toUpperCase()}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-bold">{p.name}</span>
                        <span
                          className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold border"
                          style={{ color: p.tagColor, background: p.tagBg, borderColor: p.tagColor + "44" }}
                        >
                          {p.tag}
                        </span>
                      </div>
                    </div>
                  </div>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-[#444] hover:text-[#E8955A] transition-colors font-mono"
                  >
                    {p.linkLabel}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* Description */}
                <p className="text-[#555] text-sm mb-5 leading-relaxed">{description}</p>

                {/* Models */}
                <div className="mb-5">
                  <p className="text-label text-[#333] mb-2">{pp.modelsLabel}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.models.map((m) => (
                      <span
                        key={m}
                        className="text-xs font-mono px-2 py-0.5 rounded-md bg-[#0d0d14] border border-[#1e1e2e] text-[#666] hover:text-[#888] hover:border-[#2a2a3a] transition-colors"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Env key */}
                <div className="flex items-center gap-2 rounded-lg bg-[#0d0d14] border border-[#1e1e2e] px-3 py-2 mb-3">
                  <code className="text-[#E8955A88] text-xs font-mono flex-1">{p.envKey}=your_key</code>
                  <CopyButton text={`${p.envKey}=`} />
                </div>

                {/* Speed */}
                <div className="flex items-center gap-1.5">
                  <SpeedIcon className="w-3 h-3" style={{ color: p.speedColor }} />
                  <span className="text-xs font-mono" style={{ color: p.speedColor + "aa" }}>{speed}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <a
            href="/providers"
            className="btn btn-ghost inline-flex"
          >
            Ver todos os providers
            <span className="text-[#E8955A]">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
