"use client";

import { Check } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { useLanguage } from "@/contexts/LanguageContext";

const FEATURES = {
  pt: [
    { label: "Groq, Ollama, OpenAI, Gemini, Anthropic", included: true },
    { label: "Todos os 20+ slash commands", included: true },
    { label: "Agente de código (diff & apply)", included: true },
    { label: "Leitor de arquivos (@file, @glob)", included: true },
    { label: "Ferramenta Bash (!comando)", included: true },
    { label: "Busca na web (/search)", included: true },
    { label: "Gestão de sessão (/save, /compact)", included: true },
    { label: "Chaves em runtime (/key)", included: true },
    { label: "Modelos customizados (/add)", included: true },
    { label: "Zero telemetria — 100% privado", included: true },
    { label: "Licença MIT — código aberto", included: true },
    { label: "Sem conta, sem cartão, sem limites", included: true },
  ],
  en: [
    { label: "Groq, Ollama, OpenAI, Gemini, Anthropic", included: true },
    { label: "All 20+ slash commands", included: true },
    { label: "Code agent (diff & apply)", included: true },
    { label: "File reader (@file, @glob)", included: true },
    { label: "Bash tool (!command)", included: true },
    { label: "Web search (/search)", included: true },
    { label: "Session management (/save, /compact)", included: true },
    { label: "Runtime API keys (/key)", included: true },
    { label: "Custom models (/add)", included: true },
    { label: "Zero telemetry — 100% private", included: true },
    { label: "MIT License — open source", included: true },
    { label: "No account, no card, no limits", included: true },
  ],
};

const UI = {
  pt: {
    badge: "Preços",
    heading: "100% gratuito. Para sempre.",
    subheading: "CoreCode é open-source sob licença MIT. Sem planos pagos, sem freemium, sem limites. Instale e use agora.",
    planName: "Grátis",
    planPrice: "$0",
    planPeriod: "para sempre",
    planDesc: "Todos os recursos, todos os provedores.",
    planCta: "Começar Agora",
    whatsIncluded: "Tudo incluído",
    installLabel: "Instalar",
    noCard: "Sem cartão · Sem conta · Licença MIT",
  },
  en: {
    badge: "Pricing",
    heading: "100% free. Forever.",
    subheading: "CoreCode is open-source under the MIT license. No paid plans, no freemium, no limits. Install and use right now.",
    planName: "Free",
    planPrice: "$0",
    planPeriod: "forever",
    planDesc: "Every feature, every provider.",
    planCta: "Get Started Now",
    whatsIncluded: "Everything included",
    installLabel: "Install",
    noCard: "No card · No account · MIT License",
  },
};

export function PricingSection() {
  const { t, lang } = useLanguage();
  const ui = UI[lang];
  const features = FEATURES[lang];

  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 relative">
      <div className="glow-line opacity-20 absolute top-0 left-0 right-0" />
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A08] text-xs text-[#E8955A] mb-5 font-mono">
            {ui.badge}
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            {ui.heading}
          </h2>
          <p className="text-[#666] text-lg max-w-xl mx-auto">
            {ui.subheading}
          </p>
        </div>

        {/* Single centered card */}
        <div className="max-w-lg mx-auto">
          <div className="relative rounded-2xl border border-[#E8955A44] bg-[#111118] shadow-2xl shadow-[#E8955A11] p-8">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="text-sm px-5 py-1.5 rounded-full bg-[#E8955A] text-white font-semibold shadow-lg">
                🎉 {ui.planName} — {ui.planPeriod}
              </span>
            </div>

            <div className="text-center mb-8 pt-4">
              <div className="flex items-end justify-center gap-2 mb-2">
                <span className="text-7xl font-black text-white">{ui.planPrice}</span>
                <span className="text-[#555] text-lg mb-3">/ {ui.planPeriod}</span>
              </div>
              <p className="text-[#888] text-sm">{ui.planDesc}</p>
            </div>

            <p className="text-xs text-[#555] uppercase tracking-widest font-mono mb-4">{ui.whatsIncluded}</p>
            <div className="grid grid-cols-1 gap-2 mb-8">
              {features.map((f) => (
                <div key={f.label} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#E8955A] flex-shrink-0 mt-0.5" />
                  <span className="text-[#888] text-sm">{f.label}</span>
                </div>
              ))}
            </div>

            <a
              href="https://github.com/estevam5s/CoreCode"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-3 rounded-xl bg-[#E8955A] text-white font-bold text-center hover:bg-[#D4603A] transition-colors shadow-lg shadow-[#E8955A22] mb-4"
            >
              {ui.planCta}
            </a>
            <p className="text-center text-xs text-[#444] font-mono">{ui.noCard}</p>
          </div>
        </div>

        {/* Install snippet */}
        <div className="mt-10 rounded-xl border border-[#1e1e2e] bg-[#0d0d14] p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 max-w-lg mx-auto">
          <div className="flex-1">
            <p className="text-white text-sm font-semibold mb-1">{ui.installLabel}</p>
            <p className="text-[#555] text-xs">{ui.noCard}</p>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-[#1e1e2e] bg-[#111118] px-4 py-2 w-full sm:w-auto">
            <span className="text-[#E8955A] text-xs font-mono">$</span>
            <code className="text-[#a8a8b8] text-xs font-mono whitespace-nowrap">
              npm i -g @estevamsl/corecode
            </code>
            <CopyButton text="npm install -g @estevamsl/corecode" />
          </div>
        </div>
      </div>
    </section>
  );
}
