"use client";

import { useState } from "react";
import { Check, GitFork, Terminal, ExternalLink, Package, Shield, Zap, ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CopyButton } from "@/components/CopyButton";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const CURL_CMD = "curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh";
const NPM_CMD = "npm install -g @estevamsl/corecode";

const FEATURES = {
  pt: [
    { label: "Groq (llama-3.3-70b, mixtral, gemma)", hot: true },
    { label: "Ollama (modelos locais, 100% offline)", hot: false },
    { label: "OpenAI (GPT-4o, o3-mini)", hot: false },
    { label: "Google Gemini (2.0 Flash, Pro)", hot: false },
    { label: "Anthropic (Claude Sonnet, Opus)", hot: false },
    { label: "OpenAI-Compatible (vLLM, OpenRouter, etc.)", hot: false },
    { label: "Modo demo Mock (sem chave necessária)", hot: false },
    { label: "Todos os 20+ slash commands", hot: false },
    { label: "Leitor de arquivos (@file, @glob)", hot: true },
    { label: "Ferramenta Bash (!comando)", hot: false },
    { label: "Busca na web (/search DuckDuckGo)", hot: false },
    { label: "Agente diff & apply de código", hot: true },
    { label: "Gestão de sessão (/save, /compact, /export)", hot: false },
    { label: "Chaves em runtime (/key provider key)", hot: false },
    { label: "System prompt customizado (/system)", hot: false },
    { label: "Histórico de conversa completo", hot: false },
    { label: "Modelos e endpoints customizados (/add)", hot: false },
    { label: "Zero telemetria — totalmente privado", hot: true },
    { label: "Licença MIT — código totalmente aberto", hot: false },
    { label: "Sem conta, sem cadastro, sem cartão", hot: false },
  ],
  en: [
    { label: "Groq (llama-3.3-70b, mixtral, gemma)", hot: true },
    { label: "Ollama (local models, 100% offline)", hot: false },
    { label: "OpenAI (GPT-4o, o3-mini)", hot: false },
    { label: "Google Gemini (2.0 Flash, Pro)", hot: false },
    { label: "Anthropic (Claude Sonnet, Opus)", hot: false },
    { label: "OpenAI-Compatible (vLLM, OpenRouter, etc.)", hot: false },
    { label: "Mock demo mode (no key needed)", hot: false },
    { label: "All 20+ slash commands", hot: false },
    { label: "@file and @glob reader", hot: true },
    { label: "Bash tool (!command)", hot: false },
    { label: "Web search (/search DuckDuckGo)", hot: false },
    { label: "Code diff & apply agent", hot: true },
    { label: "Session management (/save, /compact, /export)", hot: false },
    { label: "Runtime API keys (/key provider key)", hot: false },
    { label: "Custom system prompt (/system)", hot: false },
    { label: "Full conversation history", hot: false },
    { label: "Custom models & endpoints (/add)", hot: false },
    { label: "Zero telemetry — fully private", hot: true },
    { label: "MIT License — fully open source", hot: false },
    { label: "No account, no signup, no credit card", hot: false },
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
      a: "Sim! O repositório está aberto no GitHub. PRs, issues e sugestões são muito bem-vindos.",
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
      a: "Yes! The repository is open on GitHub. PRs, issues, and suggestions are very welcome.",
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
    planPeriod: "para sempre",
    planDesc: "Todos os recursos, todos os provedores, sem restrições.",
    planCta: "Começar agora",
    whatsIncluded: "Tudo incluído",
    installTitle: "Instalar em um comando",
    installDesc: "Funciona no macOS, Linux e WSL. Node.js 20+ necessário.",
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
    noCard: "Sem cartão · Sem conta · MIT License",
  },
  en: {
    badge: "Pricing",
    heading: "100% free.",
    headingAccent: "Forever.",
    subtitle: "CoreCode is open-source under the MIT license. No paid plans, no freemium, no artificial limits. Install and use right now.",
    planName: "Free",
    planPeriod: "forever",
    planDesc: "Every feature, every provider, no restrictions.",
    planCta: "Get started now",
    whatsIncluded: "Everything included",
    installTitle: "Install in one command",
    installDesc: "Works on macOS, Linux, and WSL. Node.js 20+ required.",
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
    noCard: "No card · No account · MIT License",
  },
};

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left gap-4 group"
      >
        <span className="font-semibold text-white text-sm group-hover:text-[#E8955A] transition-colors">
          {q}
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-[#E8955A] flex-shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[#555] flex-shrink-0 group-hover:text-[#888] transition-colors" />
        )}
      </button>
      {open && (
        <p className="mt-3 text-sm text-[#777] leading-relaxed animate-fade-up">
          {a}
        </p>
      )}
    </div>
  );
}

export function PricingPageContent() {
  const { lang } = useLanguage();
  const ui = UI[lang];
  const features = FEATURES[lang];
  const faqs = FAQ[lang];
  const [installTab, setInstallTab] = useState<"npm" | "curl">("npm");
  const cmd = installTab === "curl" ? CURL_CMD : NPM_CMD;

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#e8e8f0] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ── Page hero ─────────────────────────────────────── */}
        <div className="relative pt-28 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] rounded-full bg-[#E8955A05] blur-[130px] pointer-events-none" />

          <div className="container relative z-10 text-center max-w-3xl mx-auto">
            <div className="badge mb-6 mx-auto animate-fade-up">{ui.badge}</div>
            <h1 className="text-display text-white mb-4 animate-fade-up-delay-1">
              {ui.heading}{" "}
              <span className="gradient-text">{ui.headingAccent}</span>
            </h1>
            <p className="text-[#666] text-lg max-w-2xl mx-auto animate-fade-up-delay-2 leading-relaxed">
              {ui.subtitle}
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none" />
        </div>

        <div className="container pb-24 max-w-5xl mx-auto">
          {/* ── Main pricing card ────────────────────────────── */}
          <div className="max-w-2xl mx-auto mb-16">
            <div className="card-gradient-border relative shadow-2xl shadow-[#E8955A08] p-8 overflow-hidden">
              {/* Top gradient line */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E8955A66] to-transparent rounded-t-2xl" />

              {/* Plan badge */}
              <div className="absolute -top-px left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-b-full bg-[#E8955A] text-white text-xs font-bold shadow-lg shadow-[#E8955A33]">
                  🎉 {ui.planName} — {ui.planPeriod}
                </span>
              </div>

              {/* Price */}
              <div className="text-center mb-8 pt-6">
                <div className="flex items-end justify-center gap-2 mb-2">
                  <span className="text-8xl font-black text-white leading-none tracking-tight">$0</span>
                  <span className="text-[#555] text-xl mb-3">/ {ui.planPeriod}</span>
                </div>
                <p className="text-[#666] text-sm">{ui.planDesc}</p>
              </div>

              {/* CTA button */}
              <a
                href="https://github.com/estevam5s/CoreCode"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full justify-center text-sm shadow-lg shadow-[#E8955A20] mb-3"
              >
                <Terminal className="w-4 h-4" />
                {ui.planCta}
              </a>
              <p className="text-center text-xs text-[#333] font-mono mb-8">{ui.noCard}</p>

              {/* Feature grid */}
              <p className="text-label text-[#444] mb-4">{ui.whatsIncluded}</p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {features.map((f) => (
                  <div key={f.label} className="flex items-start gap-2.5">
                    <Check
                      className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                        f.hot ? "text-[#E8955A]" : "text-[#3a3a4a]"
                      }`}
                    />
                    <span className={`text-sm ${f.hot ? "text-[#ccc]" : "text-[#666]"}`}>
                      {f.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Perks row ────────────────────────────────────── */}
          <div className="grid md:grid-cols-3 gap-5 mb-16">
            {[
              {
                icon: GitFork,
                title: ui.openSource,
                desc: ui.openSourceDesc,
                cta: { label: ui.viewGitHub, href: "https://github.com/estevam5s/CoreCode" },
              },
              {
                icon: Terminal,
                title: ui.noAccount,
                desc: ui.noAccountDesc,
                cta: null,
              },
              {
                icon: Shield,
                title: ui.zeroData,
                desc: ui.zeroDataDesc,
                cta: null,
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="card p-6 rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-[#E8955A10] border border-[#E8955A20] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#E8955A]" />
                  </div>
                  <h3 className="text-white font-bold mb-2 text-sm">{card.title}</h3>
                  <p className="text-[#555] text-sm leading-relaxed mb-4">{card.desc}</p>
                  {card.cta && (
                    <a
                      href={card.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-[#E8955A] hover:text-[#F0A470] transition-colors font-mono"
                    >
                      {card.cta.label}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          {/* ── Install section ───────────────────────────────── */}
          <div className="mb-16 rounded-2xl border border-[#1e1e2e] bg-[#111118] overflow-hidden">
            <div className="px-6 pt-6 pb-4 border-b border-[#1e1e2e] flex items-start justify-between flex-wrap gap-3">
              <div>
                <h2 className="text-white font-bold text-base mb-1">{ui.installTitle}</h2>
                <p className="text-[#555] text-sm">{ui.installDesc}</p>
              </div>
              <div className="flex items-center gap-0.5 p-0.5 rounded-lg border border-[#1e1e2e] bg-[#0d0d14]">
                {(["npm", "curl"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setInstallTab(tab)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-mono transition-all ${
                      installTab === tab ? "bg-[#E8955A] text-white" : "text-[#555] hover:text-[#888]"
                    }`}
                  >
                    {tab === "npm" && <Package className="w-3 h-3" />}
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-6">
              <div className="code-box glow-orange">
                <span className="text-[#E8955A] font-mono text-sm flex-shrink-0">$</span>
                <code className="text-[#a8a8b8] text-sm font-mono flex-1 overflow-x-auto whitespace-nowrap scrollbar-none">
                  {cmd}
                </code>
                <CopyButton text={cmd} />
              </div>
            </div>
          </div>

          {/* ── MIT banner ───────────────────────────────────── */}
          <div className="mb-16 rounded-2xl border border-[#E8955A22] bg-[#E8955A05] p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
            <div className="relative z-10">
              <Zap className="w-8 h-8 text-[#E8955A] mx-auto mb-3" />
              <p className="text-white font-bold text-xl mb-2">{ui.mit}</p>
              <p className="text-[#777] text-sm">{ui.mitDesc}</p>
            </div>
          </div>

          {/* ── FAQ ──────────────────────────────────────────── */}
          <div>
            <h2 className="text-section-heading text-white mb-8">{ui.faqTitle}</h2>
            <div className="rounded-2xl border border-[#1e1e2e] bg-[#111118] px-6 divide-y-0">
              {faqs.map((faq) => (
                <FaqItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
