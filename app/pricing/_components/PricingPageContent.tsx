"use client";

import { useState } from "react";
import { Check, GitFork, Terminal, ExternalLink, Lock, Zap, Package } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CopyButton } from "@/components/CopyButton";
import { PaymentModal } from "@/components/PaymentModal";

const FEATURES = {
  pt: [
    "Groq (llama-3.3-70b, mixtral, gemma)",
    "Ollama (modelos locais, 100% offline)",
    "OpenAI (GPT-4o, o3-mini)",
    "Google Gemini (2.0 Flash, Pro)",
    "Anthropic (Claude Sonnet, Opus)",
    "OpenAI-Compatible (vLLM, OpenRouter, etc.)",
    "Modo demo Mock (sem chave necessária)",
    "Todos os 20+ slash commands",
    "Leitor de arquivos (@file, @glob)",
    "Ferramenta Bash (!comando)",
    "Busca na web (/search DuckDuckGo)",
    "Agente diff & apply de código",
    "Gestão de sessão (/save, /compact, /export)",
    "Chaves em runtime (/key provider key)",
    "System prompt customizado (/system)",
    "Histórico de conversa completo",
    "Modelos e endpoints customizados (/add)",
    "Zero telemetria — totalmente privado",
    "Licença MIT — código totalmente aberto",
    "Sem conta, sem cadastro, sem cartão",
  ],
  en: [
    "Groq (llama-3.3-70b, mixtral, gemma)",
    "Ollama (local models, 100% offline)",
    "OpenAI (GPT-4o, o3-mini)",
    "Google Gemini (2.0 Flash, Pro)",
    "Anthropic (Claude Sonnet, Opus)",
    "OpenAI-Compatible (vLLM, OpenRouter, etc.)",
    "Mock demo mode (no key needed)",
    "All 20+ slash commands",
    "File reader (@file, @glob)",
    "Bash tool (!command)",
    "Web search (/search DuckDuckGo)",
    "Code diff & apply agent",
    "Session management (/save, /compact, /export)",
    "Runtime API keys (/key provider key)",
    "Custom system prompt (/system)",
    "Full conversation history",
    "Custom models & endpoints (/add)",
    "Zero telemetry — fully private",
    "MIT License — fully open source",
    "No account, no signup, no credit card",
  ],
};

const FAQ = {
  pt: [
    {
      q: "Por que o curl custa R$3?",
      a: "O script curl é uma forma conveniente de instalar o CoreCode com um único comando no terminal. O valor simbólico de R$3 ajuda a cobrir os custos de hospedagem e manutenção da infraestrutura. O CoreCode em si é e sempre será gratuito — o npm install continua 100% grátis.",
    },
    {
      q: "O pagamento é único ou recorrente?",
      a: "Único. Você paga R$3 uma vez via PIX e recebe o comando de instalação curl imediatamente. Sem assinatura, sem cobrança futura.",
    },
    {
      q: "Preciso de conta ou cadastro para pagar?",
      a: "Não. O pagamento é feito via PIX (QR Code ou copia e cola). Sem cadastro, sem cartão de crédito, sem conta em nenhuma plataforma.",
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
      q: "Why does curl cost R$3?",
      a: "The curl script is a convenient way to install CoreCode with a single terminal command. The symbolic R$3 fee helps cover hosting and infrastructure costs. CoreCode itself is and always will be free — npm install remains 100% free.",
    },
    {
      q: "Is the payment one-time or recurring?",
      a: "One-time. You pay R$3 once via PIX and receive the curl install command immediately. No subscription, no future charges.",
    },
    {
      q: "Do I need an account to pay?",
      a: "No. Payment is made via PIX (QR Code or copy & paste). No signup, no credit card, no account on any platform.",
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
    heading: "Simples e transparente.",
    subtitle: "O CoreCode é open-source sob licença MIT. Instale via npm gratuitamente ou via curl por uma taxa única de R$3.",
    freeTag: "Gratuito",
    freePeriod: "para sempre",
    freeDesc: "Via gerenciador de pacotes npm. Sem custo algum.",
    freeCta: "Instalar via npm",
    curlTag: "R$ 3",
    curlPeriod: "pagamento único",
    curlDesc: "Via script curl. Um pagamento PIX único e simbólico.",
    curlCta: "Pagar R$3 e instalar via curl",
    curlBadge: "PIX",
    curlNote: "Pagamento único via PIX • Sem recorrência • Sem cadastro",
    whatsIncluded: "Tudo incluído nos dois planos",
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
    heading: "Simple and transparent.",
    subtitle: "CoreCode is open-source under the MIT license. Install via npm for free or via curl for a one-time R$3 fee.",
    freeTag: "Free",
    freePeriod: "forever",
    freeDesc: "Via npm package manager. Absolutely no cost.",
    freeCta: "Install via npm",
    curlTag: "R$ 3",
    curlPeriod: "one-time payment",
    curlDesc: "Via curl script. A single symbolic PIX payment.",
    curlCta: "Pay R$3 and install via curl",
    curlBadge: "PIX",
    curlNote: "One-time PIX payment • No subscription • No signup",
    whatsIncluded: "Everything included in both plans",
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
  const [paymentOpen, setPaymentOpen] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A0a] text-xs text-[#E8955A] mb-6 font-mono">
          {ui.badge}
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4 tracking-tight">
          {ui.heading}
        </h1>
        <p className="text-[#888] text-lg max-w-2xl mx-auto leading-relaxed">
          {ui.subtitle}
        </p>
      </div>

      {/* Two plan cards */}
      <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-16">

        {/* Free — npm */}
        <div className="relative rounded-2xl border border-[#1e1e2e] bg-[#111118] p-8 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-[#E8955A15] border border-[#E8955A33] flex items-center justify-center">
              <Package className="w-4 h-4 text-[#E8955A]" />
            </div>
            <span className="text-xs font-mono text-[#E8955A] uppercase tracking-widest">npm</span>
          </div>

          <div className="mb-6">
            <div className="flex items-end gap-2 mb-1">
              <span className="text-5xl font-black text-white">$0</span>
              <span className="text-[#555] text-sm mb-2">/ {ui.freePeriod}</span>
            </div>
            <span className="inline-block px-2 py-0.5 rounded-full bg-[#22c55e15] border border-[#22c55e33] text-[#22c55e] text-xs font-mono">
              {ui.freeTag}
            </span>
          </div>

          <p className="text-[#666] text-sm mb-6 leading-relaxed">{ui.freeDesc}</p>

          <div className="flex items-center gap-3 rounded-lg bg-[#0d0d14] border border-[#1e1e2e] px-4 py-3 mb-6">
            <span className="text-[#E8955A] text-sm font-mono flex-shrink-0">$</span>
            <code className="text-[#a8a8b8] text-xs font-mono flex-1 overflow-x-auto whitespace-nowrap scrollbar-none">
              npm install -g @estevamsl/corecode
            </code>
            <CopyButton text="npm install -g @estevamsl/corecode" />
          </div>

          <a
            href="https://www.npmjs.com/package/@estevamsl/corecode"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-[#2a2a3a] text-[#888] font-semibold text-sm hover:text-white hover:border-[#444] transition-colors"
          >
            <Zap className="w-4 h-4" />
            {ui.freeCta}
          </a>
        </div>

        {/* Curl — R$3 PIX */}
        <div className="relative rounded-2xl border border-[#E8955A44] bg-[#111118] shadow-2xl shadow-[#E8955A11] p-8 flex flex-col">
          {/* Popular badge */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
            <span className="flex items-center gap-1.5 text-xs px-4 py-1 rounded-full bg-[#E8955A] text-white font-semibold shadow-lg">
              <Lock className="w-3 h-3" />
              {ui.curlBadge}
            </span>
          </div>

          <div className="flex items-center gap-2 mb-6 mt-2">
            <div className="w-8 h-8 rounded-lg bg-[#E8955A15] border border-[#E8955A33] flex items-center justify-center">
              <Terminal className="w-4 h-4 text-[#E8955A]" />
            </div>
            <span className="text-xs font-mono text-[#E8955A] uppercase tracking-widest">curl</span>
          </div>

          <div className="mb-6">
            <div className="flex items-end gap-2 mb-1">
              <span className="text-5xl font-black text-white">R$3</span>
              <span className="text-[#555] text-sm mb-2">/ {ui.curlPeriod}</span>
            </div>
            <span className="inline-block px-2 py-0.5 rounded-full bg-[#E8955A15] border border-[#E8955A33] text-[#E8955A] text-xs font-mono">
              PIX
            </span>
          </div>

          <p className="text-[#666] text-sm mb-6 leading-relaxed">{ui.curlDesc}</p>

          {/* Blurred command preview */}
          <div className="flex items-center gap-3 rounded-lg bg-[#0d0d14] border border-[#E8955A22] px-4 py-3 mb-6">
            <Lock className="w-4 h-4 text-[#E8955A] flex-shrink-0" />
            <code className="text-[#a8a8b8] text-xs font-mono flex-1 blur-[4px] select-none whitespace-nowrap">
              curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh
            </code>
          </div>

          <button
            onClick={() => setPaymentOpen(true)}
            className="mt-auto flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#E8955A] text-white font-bold text-sm hover:bg-[#D4603A] transition-colors shadow-lg shadow-[#E8955A22]"
          >
            <Lock className="w-4 h-4" />
            {ui.curlCta}
          </button>

          <p className="text-center text-[#444] text-xs mt-3 font-mono">{ui.curlNote}</p>
        </div>
      </div>

      {/* Feature list — shared */}
      <div className="mb-16 rounded-xl border border-[#1e1e2e] bg-[#111118] p-8">
        <p className="text-xs text-[#555] uppercase tracking-widest font-mono mb-6">{ui.whatsIncluded}</p>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {features.map((f) => (
            <div key={f} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#E8955A] flex-shrink-0 mt-0.5" />
              <span className="text-[#888] text-sm">{f}</span>
            </div>
          ))}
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

      <PaymentModal open={paymentOpen} onClose={() => setPaymentOpen(false)} />
    </div>
  );
}
