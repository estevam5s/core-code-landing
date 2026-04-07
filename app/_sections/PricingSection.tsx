"use client";

import { Check, Zap, Shield, Heart } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { useLanguage } from "@/contexts/LanguageContext";

const FEATURES = {
  pt: [
    { label: "Groq (llama, mixtral, gemma) — grátis", hot: true },
    { label: "Ollama — modelos locais offline", hot: false },
    { label: "OpenAI, Gemini, Anthropic, Mistral", hot: false },
    { label: "348+ modelos via OpenRouter", hot: false },
    { label: "Agente de código com diff & apply", hot: true },
    { label: "20+ slash commands", hot: false },
    { label: "Leitor @file e @glob", hot: false },
    { label: "Ferramenta Bash (!comando)", hot: false },
    { label: "Busca na web (/search)", hot: false },
    { label: "Sessões (/save, /compact)", hot: false },
    { label: "Zero telemetria — 100% privado", hot: true },
    { label: "Licença MIT — código aberto", hot: false },
  ],
  en: [
    { label: "Groq (llama, mixtral, gemma) — free", hot: true },
    { label: "Ollama — local models offline", hot: false },
    { label: "OpenAI, Gemini, Anthropic, Mistral", hot: false },
    { label: "348+ models via OpenRouter", hot: false },
    { label: "Code agent with diff & apply", hot: true },
    { label: "20+ slash commands", hot: false },
    { label: "@file and @glob reader", hot: false },
    { label: "Bash tool (!command)", hot: false },
    { label: "Web search (/search)", hot: false },
    { label: "Sessions (/save, /compact)", hot: false },
    { label: "Zero telemetry — 100% private", hot: true },
    { label: "MIT License — open source", hot: false },
  ],
};

const UI = {
  pt: {
    badge: "Preços",
    eyebrow: "Sem surpresas.",
    heading: "100% gratuito.\nPara sempre.",
    subheading: "CoreCode é open-source sob licença MIT. Sem planos pagos, sem freemium, sem limites ocultos.",
    planName: "Grátis",
    planPeriod: "para sempre",
    planDesc: "Todos os recursos, todos os provedores.",
    planCta: "Começar Agora",
    whatsIncluded: "Tudo incluído",
    noCard: "Sem cartão · Sem conta · MIT License",
    installLabel: "Instalar agora",
    perks: [
      { icon: Zap, label: "Groq grátis", desc: "Sem chave necessária para começar" },
      { icon: Shield, label: "Zero telemetria", desc: "Seus dados ficam na sua máquina" },
      { icon: Heart, label: "Open source", desc: "MIT — use, modifique, distribua" },
    ],
  },
  en: {
    badge: "Pricing",
    eyebrow: "No surprises.",
    heading: "100% free.\nForever.",
    subheading: "CoreCode is open-source under the MIT license. No paid plans, no freemium, no hidden limits.",
    planName: "Free",
    planPeriod: "forever",
    planDesc: "Every feature, every provider.",
    planCta: "Get Started Now",
    whatsIncluded: "Everything included",
    noCard: "No card · No account · MIT License",
    installLabel: "Install now",
    perks: [
      { icon: Zap, label: "Groq free tier", desc: "No key needed to get started" },
      { icon: Shield, label: "Zero telemetry", desc: "Your data stays on your machine" },
      { icon: Heart, label: "Open source", desc: "MIT — use, modify, distribute" },
    ],
  },
};

export function PricingSection() {
  const { lang } = useLanguage();
  const ui = UI[lang];
  const features = FEATURES[lang];

  return (
    <section className="bg-dark-section relative overflow-hidden">
      <div className="divider-glow" />

      <div className="container py-24 lg:py-36">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="badge mb-6 mx-auto">{ui.badge}</div>
          <p className="text-label text-[#E8955A] mb-3">{ui.eyebrow}</p>
          <h2 className="text-display text-white mb-5 whitespace-pre-line">{ui.heading}</h2>
          <p className="text-[#666] text-lg max-w-xl mx-auto">{ui.subheading}</p>
        </div>

        {/* Perks row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-16">
          {ui.perks.map((perk) => {
            const Icon = perk.icon;
            return (
              <div key={perk.label} className="flex flex-col items-center text-center p-5 rounded-2xl border border-[#1e1e2e] bg-[#111118]">
                <div className="w-10 h-10 rounded-xl bg-[#E8955A12] border border-[#E8955A20] flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-[#E8955A]" />
                </div>
                <div className="text-white font-semibold text-sm mb-1">{perk.label}</div>
                <div className="text-[#555] text-xs">{perk.desc}</div>
              </div>
            );
          })}
        </div>

        {/* Pricing card */}
        <div className="max-w-lg mx-auto">
          <div className="relative rounded-2xl border border-[#E8955A33] bg-[#111118] shadow-2xl shadow-[#E8955A08] p-8 overflow-hidden">
            {/* Subtle top gradient */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E8955A44] to-transparent" />

            {/* Badge */}
            <div className="absolute -top-px left-1/2 -translate-x-1/2">
              <span className="inline-block px-5 py-1.5 rounded-b-full bg-[#E8955A] text-white text-xs font-semibold shadow-lg">
                🎉 {ui.planName} — {ui.planPeriod}
              </span>
            </div>

            {/* Price */}
            <div className="text-center mb-8 pt-6">
              <div className="flex items-end justify-center gap-1 mb-2">
                <span className="text-7xl font-black text-white leading-none tracking-tight">$0</span>
                <span className="text-[#555] text-lg mb-2">/ {ui.planPeriod}</span>
              </div>
              <p className="text-[#666] text-sm">{ui.planDesc}</p>
            </div>

            {/* Features list */}
            <p className="text-label text-[#444] mb-4">{ui.whatsIncluded}</p>
            <div className="grid grid-cols-1 gap-2 mb-8">
              {features.map((f) => (
                <div key={f.label} className="flex items-start gap-2.5">
                  <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${f.hot ? "text-[#E8955A]" : "text-[#3a3a4a]"}`} />
                  <span className={`text-sm ${f.hot ? "text-[#ccc]" : "text-[#666]"}`}>{f.label}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="https://github.com/estevam5s/CoreCode"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full justify-center text-sm shadow-lg shadow-[#E8955A20] mb-3"
            >
              {ui.planCta}
            </a>
            <p className="text-center text-xs text-[#444] font-mono">{ui.noCard}</p>
          </div>

          {/* Install snippet */}
          <div className="mt-6 code-box">
            <span className="text-[#E8955A] font-mono text-sm flex-shrink-0">$</span>
            <code className="text-[#a8a8b8] text-xs font-mono flex-1 overflow-x-auto whitespace-nowrap scrollbar-none">
              npm i -g @estevamsl/corecode
            </code>
            <CopyButton text="npm install -g @estevamsl/corecode" />
          </div>
        </div>
      </div>

      <div className="divider-glow" />
    </section>
  );
}
