"use client";

import { Check, GitFork, Terminal, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CopyButton } from "@/components/CopyButton";

const FEATURES = {
  pt: [
    { label: "Groq (llama-3.3-70b, mixtral, gemma)", included: true },
    { label: "Ollama (modelos locais, 100% offline)", included: true },
    { label: "OpenAI (GPT-4o, o3-mini)", included: true },
    { label: "Google Gemini (2.0 Flash, Pro)", included: true },
    { label: "Anthropic (Claude Sonnet, Opus)", included: true },
    { label: "OpenAI-Compatible (vLLM, OpenRouter, etc.)", included: true },
    { label: "Modo demo Mock (sem chave necessária)", included: true },
    { label: "Todos os 20+ slash commands", included: true },
    { label: "Leitor de arquivos (@file, @glob)", included: true },
    { label: "Ferramenta Bash (!comando)", included: true },
    { label: "Busca na web (/search DuckDuckGo)", included: true },
    { label: "Agente diff & apply de código", included: true },
    { label: "Gestão de sessão (/save, /compact, /export)", included: true },
    { label: "Chaves em runtime (/key provider key)", included: true },
    { label: "System prompt customizado (/system)", included: true },
    { label: "Histórico de conversa completo", included: true },
    { label: "Modelos e endpoints customizados (/add)", included: true },
    { label: "Zero telemetria — totalmente privado", included: true },
    { label: "Licença MIT — código totalmente aberto", included: true },
    { label: "Sem conta, sem cadastro, sem cartão", included: true },
  ],
  en: [
    { label: "Groq (llama-3.3-70b, mixtral, gemma)", included: true },
    { label: "Ollama (local models, 100% offline)", included: true },
    { label: "OpenAI (GPT-4o, o3-mini)", included: true },
    { label: "Google Gemini (2.0 Flash, Pro)", included: true },
    { label: "Anthropic (Claude Sonnet, Opus)", included: true },
    { label: "OpenAI-Compatible (vLLM, OpenRouter, etc.)", included: true },
    { label: "Mock demo mode (no key needed)", included: true },
    { label: "All 20+ slash commands", included: true },
    { label: "File reader (@file, @glob)", included: true },
    { label: "Bash tool (!command)", included: true },
    { label: "Web search (/search DuckDuckGo)", included: true },
    { label: "Code diff & apply agent", included: true },
    { label: "Session management (/save, /compact, /export)", included: true },
    { label: "Runtime API keys (/key provider key)", included: true },
    { label: "Custom system prompt (/system)", included: true },
    { label: "Full conversation history", included: true },
    { label: "Custom models & endpoints (/add)", included: true },
    { label: "Zero telemetry — fully private", included: true },
    { label: "MIT License — fully open source", included: true },
    { label: "No account, no signup, no credit card", included: true },
  ],
};

const FAQ = {
  pt: [
    {
      q: "É realmente gratuito para sempre?",
      a: "Sim. O CoreCode é open-source sob licença MIT. Você pode usar, modificar e distribuir livremente. Nunca haverá um plano pago — o projeto é e sempre será gratuito.",
    },
    {
      q: "Preciso de conta ou cadastro?",
      a: "Não. Instale e use. Você só precisa de chaves de API dos provedores de IA que quiser usar (Groq tem tier gratuito sem cartão). Nenhuma conta no CoreCode é necessária.",
    },
    {
      q: "O CoreCode coleta algum dado?",
      a: "Zero. Sem telemetria, sem analytics, sem rastreamento. O CoreCode se comunica diretamente com o provedor de IA escolhido. Seus dados ficam na sua máquina.",
    },
    {
      q: "Posso usar sem internet?",
      a: "Sim, com o Ollama. Instale o Ollama, baixe um modelo (ex: llama3.2 ou qwen2.5-coder) e use o CoreCode 100% offline.",
    },
    {
      q: "Posso contribuir com o projeto?",
      a: "Sim! O repositório está aberto no GitHub. PRs, issues e sugestões são muito bem-vindos. Leia o guia de contribuição no README.",
    },
  ],
  en: [
    {
      q: "Is it really free forever?",
      a: "Yes. CoreCode is open-source under the MIT license. You can use, modify, and distribute it freely. There will never be a paid plan — the project is and will always remain free.",
    },
    {
      q: "Do I need an account or signup?",
      a: "No. Just install and use. You only need API keys from the AI providers you want to use (Groq has a free tier with no credit card). No CoreCode account is ever needed.",
    },
    {
      q: "Does CoreCode collect any data?",
      a: "Zero. No telemetry, no analytics, no tracking. CoreCode communicates directly with your chosen AI provider. Your data stays on your machine.",
    },
    {
      q: "Can I use it without internet?",
      a: "Yes, with Ollama. Install Ollama, pull a model (e.g. llama3.2 or qwen2.5-coder), and use CoreCode 100% offline.",
    },
    {
      q: "Can I contribute to the project?",
      a: "Yes! The repository is open on GitHub. PRs, issues, and suggestions are very welcome. Read the contribution guide in the README.",
    },
  ],
};

const UI = {
  pt: {
    badge: "Preços",
    heading: "100% gratuito.",
    headingAccent: "Para sempre.",
    subtitle: "CoreCode é open-source sob licença MIT. Sem planos pagos, sem freemium, sem limites artificiais. Instale e use agora.",
    planName: "Grátis",
    planPrice: "$0",
    planPeriod: "para sempre",
    planDesc: "Todos os recursos, todos os provedores, sem restrições.",
    planCta: "Instalar Agora",
    whatsIncluded: "Tudo incluído",
    installTitle: "Instalar em um comando",
    installDesc: "Funciona no macOS, Linux e WSL. Node.js 20+ necessário.",
    installTabNpm: "npm",
    installTabCurl: "curl",
    openSource: "Open Source",
    openSourceDesc: "Código totalmente auditável no GitHub. Faça fork, contribua, personalize.",
    viewGitHub: "Ver no GitHub",
    noAccount: "Sem conta necessária",
    noAccountDesc: "Sem cadastro, sem OAuth, sem painel. Só instale e comece.",
    zeroData: "Zero coleta de dados",
    zeroDataDesc: "Sem telemetria, sem analytics. Seus dados ficam na sua máquina.",
    faqTitle: "Perguntas frequentes",
    mit: "Licença MIT",
    mitDesc: "Use, modifique e distribua livremente. Para sempre.",
  },
  en: {
    badge: "Pricing",
    heading: "100% free.",
    headingAccent: "Forever.",
    subtitle: "CoreCode is open-source under the MIT license. No paid plans, no freemium, no artificial limits. Install and use right now.",
    planName: "Free",
    planPrice: "$0",
    planPeriod: "forever",
    planDesc: "Every feature, every provider, no restrictions.",
    planCta: "Install Now",
    whatsIncluded: "Everything included",
    installTitle: "Install in one command",
    installDesc: "Works on macOS, Linux, and WSL. Node.js 20+ required.",
    installTabNpm: "npm",
    installTabCurl: "curl",
    openSource: "Open Source",
    openSourceDesc: "Fully auditable code on GitHub. Fork it, contribute, customize.",
    viewGitHub: "View on GitHub",
    noAccount: "No account needed",
    noAccountDesc: "No signup, no OAuth, no dashboard. Just install and go.",
    zeroData: "Zero data collection",
    zeroDataDesc: "No telemetry, no analytics. Your data stays on your machine.",
    faqTitle: "Frequently asked questions",
    mit: "MIT License",
    mitDesc: "Use, modify, and distribute freely. Forever.",
  },
};

export function PricingPageContent() {
  const { lang } = useLanguage();
  const ui = UI[lang];
  const features = FEATURES[lang];
  const faqs = FAQ[lang];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A0a] text-xs text-[#E8955A] mb-6 font-mono">
          {ui.badge}
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4 tracking-tight">
          {ui.heading}{" "}
          <span className="text-[#E8955A]">{ui.headingAccent}</span>
        </h1>
        <p className="text-[#888] text-lg max-w-2xl mx-auto leading-relaxed">
          {ui.subtitle}
        </p>
      </div>

      {/* Single plan card */}
      <div className="max-w-2xl mx-auto mb-16">
        <div className="relative rounded-2xl border border-[#E8955A44] bg-[#111118] shadow-2xl shadow-[#E8955A11] p-8">
          {/* "Forever free" badge */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
            <span className="flex items-center gap-2 text-sm px-5 py-1.5 rounded-full bg-[#E8955A] text-white font-semibold shadow-lg">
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

          <a
            href="https://github.com/estevam5s/CoreCode"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#E8955A] text-white font-bold text-base hover:bg-[#D4603A] transition-colors shadow-lg shadow-[#E8955A22] mb-8"
          >
            <Terminal className="w-4 h-4" />
            {ui.planCta}
          </a>

          {/* Feature list */}
          <p className="text-xs text-[#555] uppercase tracking-widest font-mono mb-4">{ui.whatsIncluded}</p>
          <div className="grid sm:grid-cols-2 gap-2">
            {features.map((f) => (
              <div key={f.label} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#E8955A] flex-shrink-0 mt-0.5" />
                <span className="text-[#888] text-sm">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Install section */}
      <div className="mb-16 rounded-xl border border-[#1e1e2e] bg-[#111118] overflow-hidden">
        <div className="px-6 pt-6 pb-4 border-b border-[#1e1e2e]">
          <h2 className="text-white font-bold text-lg mb-1">{ui.installTitle}</h2>
          <p className="text-[#555] text-sm">{ui.installDesc}</p>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <p className="text-xs text-[#555] font-mono uppercase tracking-widest mb-2">{ui.installTabNpm}</p>
            <div className="flex items-center gap-3 rounded-lg bg-[#0d0d14] border border-[#1e1e2e] px-4 py-3">
              <span className="text-[#E8955A] text-sm font-mono">$</span>
              <code className="text-[#a8a8b8] text-sm font-mono flex-1">npm install -g @estevamsl/corecode</code>
              <CopyButton text="npm install -g @estevamsl/corecode" />
            </div>
          </div>
          <div>
            <p className="text-xs text-[#555] font-mono uppercase tracking-widest mb-2">{ui.installTabCurl}</p>
            <div className="flex items-center gap-3 rounded-lg bg-[#0d0d14] border border-[#1e1e2e] px-4 py-3">
              <span className="text-[#E8955A] text-sm font-mono">$</span>
              <code className="text-[#a8a8b8] text-sm font-mono flex-1 truncate">curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh</code>
              <CopyButton text="curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh" />
            </div>
          </div>
        </div>
      </div>

      {/* 3 highlight cards */}
      <div className="grid md:grid-cols-3 gap-5 mb-16">
        <div className="rounded-xl border border-[#1e1e2e] bg-[#111118] p-6">
          <div className="w-10 h-10 rounded-lg bg-[#E8955A15] border border-[#E8955A33] flex items-center justify-center mb-4">
            <GitFork className="w-5 h-5 text-[#E8955A]" />
          </div>
          <h3 className="text-white font-semibold mb-2">{ui.openSource}</h3>
          <p className="text-[#555] text-sm leading-relaxed mb-4">{ui.openSourceDesc}</p>
          <a
            href="https://github.com/estevam5s/CoreCode"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-[#E8955A] hover:underline font-mono"
          >
            {ui.viewGitHub} <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="rounded-xl border border-[#1e1e2e] bg-[#111118] p-6">
          <div className="w-10 h-10 rounded-lg bg-[#E8955A15] border border-[#E8955A33] flex items-center justify-center mb-4">
            <Terminal className="w-5 h-5 text-[#E8955A]" />
          </div>
          <h3 className="text-white font-semibold mb-2">{ui.noAccount}</h3>
          <p className="text-[#555] text-sm leading-relaxed">{ui.noAccountDesc}</p>
        </div>

        <div className="rounded-xl border border-[#1e1e2e] bg-[#111118] p-6">
          <div className="w-10 h-10 rounded-lg bg-[#E8955A15] border border-[#E8955A33] flex items-center justify-center mb-4">
            <Check className="w-5 h-5 text-[#E8955A]" />
          </div>
          <h3 className="text-white font-semibold mb-2">{ui.zeroData}</h3>
          <p className="text-[#555] text-sm leading-relaxed">{ui.zeroDataDesc}</p>
        </div>
      </div>

      {/* MIT banner */}
      <div className="mb-16 rounded-xl border border-[#E8955A22] bg-[#E8955A05] p-6 text-center">
        <p className="text-[#E8955A] font-bold text-lg mb-1">{ui.mit}</p>
        <p className="text-[#666] text-sm">{ui.mitDesc}</p>
      </div>

      {/* FAQ */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-8">{ui.faqTitle}</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="border border-[#1e1e2e] rounded-lg p-5 bg-[#111118]">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-[#888] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
