"use client";

import { useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { ArrowRight, Package, Star, GitFork, Zap, Shield, Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const CURL_CMD = "curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh";
const NPM_CMD = "npm install -g @estevamsl/corecode";

const SOCIAL_PROOF = [
  { label: "GitHub Stars", value: "2.4k+", icon: Star },
  { label: "npm downloads", value: "18k+", icon: GitFork },
  { label: "Versão", value: "v0.2.6", icon: Zap },
];

const PERKS = [
  { icon: Zap,    label: "Groq grátis", desc: "Sem chave necessária para começar" },
  { icon: Shield, label: "Zero telemetria", desc: "Seus dados ficam na sua máquina" },
  { icon: Heart,  label: "Open source", desc: "MIT — use, modifique, distribua" },
];

export function CtaSection() {
  const { t } = useLanguage();
  const [installTab, setInstallTab] = useState<"npm" | "curl">("npm");
  const cmd = installTab === "curl" ? CURL_CMD : NPM_CMD;

  return (
    <section className="py-24 lg:py-36 relative overflow-hidden">
      {/* Backgrounds */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[450px] rounded-full bg-[#E8955A06] blur-[150px] pointer-events-none" />
      <div className="glow-line opacity-20 absolute top-0 left-0 right-0" />

      <div className="container relative z-10 max-w-4xl mx-auto">
        {/* Perks row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-16">
          {PERKS.map((perk) => {
            const Icon = perk.icon;
            return (
              <div key={perk.label} className="flex flex-col items-center text-center p-5 rounded-2xl border border-[#1e1e2e] bg-[#111118]">
                <div className="w-10 h-10 rounded-xl bg-[#E8955A12] border border-[#E8955A20] flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-[#E8955A]" />
                </div>
                <div className="text-white font-semibold text-sm mb-0.5">{perk.label}</div>
                <div className="text-[#555] text-xs">{perk.desc}</div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          {/* Badge */}
          <div className="badge mb-8 mx-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8955A] animate-pulse" />
            {t.cta.badge}
          </div>

          {/* Headline */}
          <h2 className="text-display text-white mb-6 leading-tight">
            {t.cta.heading1}
            <br />
            <span className="gradient-text">{t.cta.heading2}</span>
          </h2>

          {/* Subtext */}
          <p className="text-[#666] text-lg mb-12 max-w-xl mx-auto leading-relaxed">
            {t.cta.subheading}
          </p>

          {/* Install snippet */}
          <div className="max-w-lg mx-auto mb-8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-label text-[#3a3a4a]">Instalar agora</span>
              <div className="flex items-center gap-0.5 p-0.5 rounded-lg border border-[#1e1e2e] bg-[#0d0d14]">
                {(["npm", "curl"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setInstallTab(tab)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
                      installTab === tab ? "bg-[#E8955A] text-white" : "text-[#555] hover:text-[#888]"
                    }`}
                  >
                    {tab === "npm" && <Package className="w-3 h-3" />}
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <div className="code-box glow-orange-strong">
              <span className="text-[#E8955A] font-mono text-sm flex-shrink-0 select-none">$</span>
              <code className="text-[#a8a8b8] text-sm font-mono flex-1 text-left overflow-x-auto whitespace-nowrap scrollbar-none">
                {cmd}
              </code>
              <CopyButton text={cmd} />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a
              href="https://github.com/estevam5s/CoreCode"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary shadow-lg shadow-[#E8955A25] group"
            >
              <Zap className="w-4 h-4" />
              {t.cta.getStarted}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="https://github.com/estevam5s/CoreCode"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost gap-2"
            >
              <Star className="w-4 h-4" />
              {t.cta.starGitHub}
            </a>
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-center gap-10 py-6 border-t border-b border-[#1a1a24]">
            {SOCIAL_PROOF.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="text-center flex flex-col items-center gap-1">
                  <div className="flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5 text-[#E8955A]" />
                    <div className="text-white font-bold text-lg tracking-tight">{s.value}</div>
                  </div>
                  <div className="text-[#444] text-xs">{s.label}</div>
                </div>
              );
            })}
          </div>

          <p className="text-[#2a2a3a] text-xs mt-8 font-mono">{t.cta.note}</p>
        </div>
      </div>

      <div className="glow-line opacity-15 absolute bottom-0 left-0 right-0" />
    </section>
  );
}
