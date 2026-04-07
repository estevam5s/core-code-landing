"use client";

import { useState, useEffect } from "react";
import { Terminal } from "@/components/Terminal";
import { CopyButton } from "@/components/CopyButton";
import { ArrowRight, Star, Zap, Package, Shield, GitFork } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { cleanupCanvas, renderCanvas } from "@/components/ui/canvas";

const CURL_CMD = "curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh";
const NPM_CMD = "npm install -g @estevamsl/corecode";

const PROVIDERS = ["Groq", "OpenAI", "Claude", "Gemini", "DeepSeek", "Grok", "Mistral", "Ollama"];

const STATS = [
  { value: "348+", label: "Modelos", icon: Zap, color: "#E8955A" },
  { value: "6+",   label: "Providers", icon: GitFork, color: "#4a9eff" },
  { value: "MIT",  label: "Licença", icon: Shield, color: "#22c55e" },
  { value: "0ms",  label: "Overhead", icon: Zap, color: "#a855f7" },
];

function ProviderPill({ name, delay }: { name: string; delay: number }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#1e1e2e] bg-[#111118] text-[11px] text-[#666] font-mono animate-fade-up hover:border-[#E8955A33] hover:text-[#888] transition-colors"
      style={{ animationDelay: `${delay}ms`, animationFillMode: "both" }}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#E8955A55]" />
      {name}
    </span>
  );
}

export function HeroSection() {
  const { t } = useLanguage();
  const [installTab, setInstallTab] = useState<"npm" | "curl">("npm");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");

    const syncCanvasMode = () => {
      if (mediaQuery.matches) {
        renderCanvas();
      } else {
        cleanupCanvas();
      }
    };

    syncCanvasMode();
    mediaQuery.addEventListener("change", syncCanvasMode);

    return () => {
      mediaQuery.removeEventListener("change", syncCanvasMode);
      cleanupCanvas();
    };
  }, []);

  const cmd = installTab === "curl" ? CURL_CMD : NPM_CMD;

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[650px] rounded-full bg-[#E8955A06] blur-[160px]" />
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[400px] rounded-full bg-[#D4603A04] blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[300px] rounded-full bg-[#4a9eff03] blur-[100px]" />
      </div>

      {/* Canvas */}
      <canvas
        id="hero-canvas"
        className="pointer-events-none absolute inset-0 hidden lg:block w-full h-full opacity-25"
      />

      {/* Main content */}
      <div className="container relative z-10 flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-16 items-center flex-1 pt-28 pb-20 lg:pt-40 lg:pb-28">

        {/* ── LEFT COLUMN ───────────────────────────────────────── */}
        <div className="flex flex-col items-start">

          {/* Eyebrow badge */}
          <div className="badge animate-fade-up mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8955A] animate-pulse" />
            {t.hero.badge}
          </div>

          {/* Headline */}
          <h1 className="text-hero text-white animate-fade-up-delay-1 mb-5 max-w-[600px]">
            <span className="block">{t.hero.headline1}</span>
            <span className="block gradient-text">{t.hero.headline2}</span>
            <span className="block">{t.hero.headline3}</span>
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-up-delay-2 text-[#777] text-lg leading-[1.7] mb-8 max-w-[500px]">
            {t.hero.subtitle}{" "}
            <span className="text-[#E8955A] font-medium">Groq</span>,{" "}
            <span className="text-[#aaa]">OpenAI</span>,{" "}
            <span className="text-[#aaa]">Gemini</span>,{" "}
            <span className="text-[#aaa]">Anthropic</span>{" "}
            {t.hero.subtitleEnd}
            <span className="text-[#444] block mt-1.5 text-base">{t.hero.noGui}</span>
          </p>

          {/* CTA buttons */}
          <div className="animate-fade-up-delay-3 flex flex-wrap items-center gap-3 mb-10">
            <a
              href="https://github.com/estevam5s/CoreCode"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary shadow-lg shadow-[#E8955A20] group"
            >
              <Zap className="w-4 h-4" />
              {t.hero.getStarted}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="https://github.com/estevam5s/CoreCode"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost gap-2"
            >
              <Star className="w-4 h-4" />
              {t.hero.viewGitHub}
            </a>
          </div>

          {/* Install command */}
          <div className="animate-fade-up-delay-4 w-full max-w-[500px]">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-label text-[#3a3a4a]">{t.hero.installLabel}</span>
              {/* Tab switcher */}
              <div className="flex items-center gap-0.5 p-0.5 rounded-lg border border-[#1e1e2e] bg-[#0d0d14]">
                {(["npm", "curl"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setInstallTab(tab)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono transition-all ${
                      installTab === tab
                        ? "bg-[#E8955A] text-white shadow-sm"
                        : "text-[#555] hover:text-[#888]"
                    }`}
                  >
                    {tab === "npm" && <Package className="w-3 h-3" />}
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="code-box glow-orange group">
              <span className="text-[#E8955A] font-mono text-sm flex-shrink-0 select-none">$</span>
              <code className="text-[#a8a8b8] text-xs font-mono flex-1 overflow-x-auto whitespace-nowrap scrollbar-none">
                {cmd}
              </code>
              <CopyButton text={cmd} />
            </div>
            <p className="text-[10px] text-[#2a2a3a] mt-2 font-mono">{t.hero.installNote}</p>
          </div>

          {/* Stats row */}
          <div className="flex items-center gap-5 sm:gap-8 mt-12 pt-8 border-t border-[#1a1a24] w-full max-w-[500px] flex-wrap">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col">
                <span
                  className="font-black text-xl tracking-tight leading-none"
                  style={{ color: s.color }}
                >
                  {s.value}
                </span>
                <span className="text-[#444] text-xs mt-1">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT COLUMN: Terminal ──────────────────────────── */}
        <div className="relative w-full lg:pl-4">
          {/* Glow halo behind terminal */}
          <div className="absolute -inset-8 rounded-3xl bg-[#E8955A04] blur-3xl pointer-events-none" />
          <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-[#E8955A08] to-transparent blur-xl pointer-events-none" />

          <Terminal className="w-full animate-glow-pulse relative z-10" />

          {/* Floating badge — top right */}
          <div className="absolute -top-3 -right-2 sm:-right-5 px-3 py-1.5 rounded-xl bg-[#111118] border border-[#E8955A33] text-xs font-mono text-[#E8955A] shadow-xl z-20 hidden sm:flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
            Groq · llama-3.3-70b · free
          </div>

          {/* Floating badge — bottom left */}
          <div className="absolute -bottom-3 -left-2 sm:-left-5 px-3 py-1.5 rounded-xl bg-[#111118] border border-[#1e1e2e] text-xs font-mono text-[#444] shadow-xl z-20 hidden sm:flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-[#3a3a5a]" />
            /model list --all
          </div>

          {/* Floating badge — middle right */}
          <div className="absolute top-1/2 -translate-y-1/2 -right-2 sm:-right-5 px-2.5 py-1.5 rounded-xl bg-[#111118] border border-[#22c55e22] text-[10px] font-mono text-[#22c55e88] shadow-xl z-20 hidden lg:flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-[#22c55e] animate-pulse" />
            online
          </div>
        </div>
      </div>

      {/* Provider pill row */}
      <div className="relative z-10 container pb-12">
        <p className="text-label text-[#2a2a3a] mb-4">Compatível com</p>
        <div className="flex flex-wrap gap-2">
          {PROVIDERS.map((p, i) => (
            <ProviderPill key={p} name={p} delay={i * 60} />
          ))}
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-dashed border-[#1e1e2e] text-[11px] text-[#2a2a3a] font-mono">
            +340 via OpenRouter
          </span>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none" />
    </section>
  );
}
