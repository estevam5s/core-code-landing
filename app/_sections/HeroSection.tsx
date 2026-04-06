"use client";

import { useState, useEffect } from "react";
import { Terminal } from "@/components/Terminal";
import { CopyButton } from "@/components/CopyButton";
import { PaymentModal } from "@/components/PaymentModal";
import { ArrowRight, GitBranch, Zap, Package, Lock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const NPM_CMD = "npm install -g @estevamsl/corecode";

// Floating particle
function Particle({ style }: { style: React.CSSProperties }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none particle-float"
      style={style}
    />
  );
}

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  style: {
    width: `${2 + (i % 3)}px`,
    height: `${2 + (i % 3)}px`,
    left: `${(i * 5.7 + 3) % 95}%`,
    top: `${(i * 7.3 + 10) % 88}%`,
    background: i % 3 === 0 ? "#E8955A" : i % 3 === 1 ? "#D4603A" : "#F0A070",
    opacity: 0.15 + (i % 5) * 0.05,
    animationDelay: `${i * 0.4}s`,
    animationDuration: `${4 + (i % 4)}s`,
  } as React.CSSProperties,
}));

export function HeroSection() {
  const { t } = useLanguage();
  const [installTab, setInstallTab] = useState<"curl" | "npm">("npm");
  const [mounted, setMounted] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const cmd = NPM_CMD;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid opacity-100" />

      {/* Floating particles */}
      {mounted && PARTICLES.map((p) => (
        <Particle key={p.id} style={p.style} />
      ))}

      {/* Radial glow center */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full bg-[#E8955A0a] blur-[120px]" />
        <div className="absolute top-1/4 right-1/3 w-[400px] h-[400px] rounded-full bg-[#D4603A06] blur-[100px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-[#E8955A05] blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── LEFT ─────────────────────────────────────────────── */}
          <div className="flex flex-col">
            {/* Badge */}
            <div className="animate-fade-up inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full border border-[#E8955A33] bg-[#E8955A08] text-xs text-[#E8955A] mb-8 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E8955A] animate-pulse" />
              {t.hero.badge}
            </div>

            {/* Headline */}
            <h1 className="animate-fade-up-delay-1 text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
              <span className="text-white">{t.hero.headline1}</span>
              <br />
              <span className="gradient-text">{t.hero.headline2}</span>
              <br />
              <span className="text-white">{t.hero.headline3}</span>
            </h1>

            {/* Subtitle */}
            <p className="animate-fade-up-delay-2 text-[#777] text-lg leading-relaxed mb-10 max-w-lg">
              {t.hero.subtitle}{" "}
              <span className="text-[#E8955A]">Groq</span>,{" "}
              <span className="text-[#aaa]">OpenAI</span>,{" "}
              <span className="text-[#aaa]">Gemini</span>,{" "}
              <span className="text-[#aaa]">Anthropic</span>{" "}
              {t.hero.subtitleEnd}
              <br className="hidden sm:block" />
              <span className="text-[#555]"> {t.hero.noGui}</span>
            </p>

            {/* CTA buttons */}
            <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-10">
              <a
                href="https://github.com/estevam5s/CoreCode"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 px-6 py-3 rounded-lg bg-[#E8955A] text-white font-semibold hover:bg-[#D4603A] transition-all text-sm shadow-lg shadow-[#E8955A22]"
              >
                <Zap className="w-4 h-4" />
                {t.hero.getStarted}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="https://github.com/estevam5s/CoreCode"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-lg border border-[#2a2a3a] text-[#777] hover:text-white hover:border-[#444] transition-all text-sm"
              >
                <GitBranch className="w-4 h-4" />
                {t.hero.viewGitHub}
              </a>
            </div>

            {/* Install command — tabbed */}
            <div className="animate-fade-up-delay-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-[#444] font-mono uppercase tracking-widest">{t.hero.installLabel}</p>
                {/* Tab switcher */}
                <div className="flex items-center gap-1 rounded-lg border border-[#1e1e2e] bg-[#0d0d14] p-0.5">
                  <button
                    onClick={() => setInstallTab("npm")}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono transition-all ${
                      installTab === "npm"
                        ? "bg-[#E8955A] text-white"
                        : "text-[#555] hover:text-[#888]"
                    }`}
                  >
                    <Package className="w-3 h-3" />
                    npm
                  </button>
                  <button
                    onClick={() => setInstallTab("curl")}
                    className={`px-2.5 py-1 rounded-md text-xs font-mono transition-all ${
                      installTab === "curl"
                        ? "bg-[#E8955A] text-white"
                        : "text-[#555] hover:text-[#888]"
                    }`}
                  >
                    curl
                  </button>
                </div>
              </div>
              {installTab === "curl" ? (
                <button
                  onClick={() => setPaymentOpen(true)}
                  className="flex items-center gap-3 rounded-lg border border-[#E8955A44] bg-[#0d0d14] px-4 py-3 max-w-lg w-full hover:border-[#E8955A88] transition-colors group"
                >
                  <Lock className="w-4 h-4 text-[#E8955A] flex-shrink-0" />
                  <span className="text-[#a8a8b8] text-xs font-mono flex-1 text-left blur-[3px] select-none">
                    curl -fsSL https://raw.githubusercontent.com/...
                  </span>
                  <span className="text-xs font-semibold text-[#E8955A] whitespace-nowrap">
                    Pagar R$3 via PIX
                  </span>
                </button>
              ) : (
                <div className="flex items-center gap-3 rounded-lg border border-[#1e1e2e] bg-[#0d0d14] px-4 py-3 max-w-lg group hover:border-[#E8955A33] transition-colors">
                  <span className="text-[#E8955A] text-sm font-mono flex-shrink-0">$</span>
                  <code className="text-[#a8a8b8] text-xs font-mono flex-1 overflow-x-auto whitespace-nowrap scrollbar-none">
                    {cmd}
                  </code>
                  <CopyButton text={cmd} />
                </div>
              )}
              <p className="text-xs text-[#333] mt-2 font-mono">{t.hero.installNote}</p>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 mt-12 pt-8 border-t border-[#1a1a24]">
              {[
                { value: "6+", label: t.hero.stats.providers },
                { value: "100%", label: t.hero.stats.openSource },
                { value: "0ms", label: t.hero.stats.overhead },
                { value: "MIT", label: t.hero.stats.license },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-white font-bold text-xl">{stat.value}</span>
                  <span className="text-[#444] text-xs mt-0.5">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Terminal ───────────────────────────────────── */}
          <div className="relative lg:pl-8">
            <div className="absolute -inset-4 rounded-2xl bg-[#E8955A06] blur-xl" />
            <Terminal className="w-full animate-glow-pulse relative z-10" />

            {/* Floating badges */}
            <div className="absolute -top-3 -right-3 px-3 py-1.5 rounded-lg bg-[#111118] border border-[#E8955A33] text-xs font-mono text-[#E8955A] shadow-lg z-20">
              ● Groq · llama-3.3-70b
            </div>
            <div className="absolute -bottom-3 -left-3 px-3 py-1.5 rounded-lg bg-[#111118] border border-[#1e1e2e] text-xs font-mono text-[#555] shadow-lg z-20">
              /model list --all
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none" />

      <PaymentModal open={paymentOpen} onClose={() => setPaymentOpen(false)} />
    </section>
  );
}
