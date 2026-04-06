"use client";

import { Check, X, Zap } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const FEATURES_TABLE = {
  pt: [
    { name: "Groq (tier gratuito)", free: true, pro: true, enterprise: true },
    { name: "Ollama (modelos locais)", free: true, pro: true, enterprise: true },
    { name: "Provedor Mock", free: true, pro: true, enterprise: true },
    { name: "OpenAI (GPT-4o, o3)", free: false, pro: true, enterprise: true },
    { name: "Anthropic (Claude Sonnet)", free: false, pro: true, enterprise: true },
    { name: "Google Gemini", free: false, pro: true, enterprise: true },
    { name: "APIs compatíveis com OpenAI", free: false, pro: true, enterprise: true },
    { name: "Ferramenta de arquivo", free: true, pro: true, enterprise: true },
    { name: "Ferramenta Bash (com confirmação)", free: true, pro: true, enterprise: true },
    { name: "Busca na web (DuckDuckGo)", free: true, pro: true, enterprise: true },
    { name: "Diff & apply tool", free: true, pro: true, enterprise: true },
    { name: "Histórico de conversa (40 msgs)", free: true, pro: false, enterprise: false },
    { name: "Histórico ilimitado", free: false, pro: true, enterprise: true },
    { name: "Modelos e endpoints customizados", free: false, pro: true, enterprise: true },
    { name: "SSO / SAML", free: false, pro: false, enterprise: true },
    { name: "Logs de auditoria", free: false, pro: false, enterprise: true },
    { name: "Deploy on-premise", free: false, pro: false, enterprise: true },
    { name: "Suporte dedicado", free: false, pro: false, enterprise: true },
    { name: "SLA customizado", free: false, pro: false, enterprise: true },
  ],
  en: [
    { name: "Groq (free tier)", free: true, pro: true, enterprise: true },
    { name: "Ollama (local models)", free: true, pro: true, enterprise: true },
    { name: "Mock provider", free: true, pro: true, enterprise: true },
    { name: "OpenAI (GPT-4o, o3)", free: false, pro: true, enterprise: true },
    { name: "Anthropic (Claude Sonnet)", free: false, pro: true, enterprise: true },
    { name: "Google Gemini", free: false, pro: true, enterprise: true },
    { name: "OpenAI-compatible APIs", free: false, pro: true, enterprise: true },
    { name: "File reader tool", free: true, pro: true, enterprise: true },
    { name: "Bash tool (with confirmation)", free: true, pro: true, enterprise: true },
    { name: "Web search (DuckDuckGo)", free: true, pro: true, enterprise: true },
    { name: "Diff & apply tool", free: true, pro: true, enterprise: true },
    { name: "Conversation history (40 msgs)", free: true, pro: false, enterprise: false },
    { name: "Unlimited history", free: false, pro: true, enterprise: true },
    { name: "Custom model endpoints", free: false, pro: true, enterprise: true },
    { name: "SSO / SAML", free: false, pro: false, enterprise: true },
    { name: "Audit logs", free: false, pro: false, enterprise: true },
    { name: "On-premise deployment", free: false, pro: false, enterprise: true },
    { name: "Dedicated support", free: false, pro: false, enterprise: true },
    { name: "Custom SLA", free: false, pro: false, enterprise: true },
  ],
};

const PLANS = {
  pt: [
    {
      name: "Grátis",
      price: "$0",
      period: "para sempre",
      desc: "Perfeito para começar com modelos open-source.",
      cta: "Instalar Agora",
      href: "https://github.com/estevam5s/CoreCode.git",
      highlighted: false,
    },
    {
      name: "Pro",
      price: "$9",
      period: "/mês",
      desc: "Todos os provedores, histórico ilimitado e ferramentas avançadas.",
      cta: "Começar Pro",
      href: "#",
      highlighted: true,
      badge: "Mais Popular",
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      desc: "Para equipes com compliance, SSO e deploys customizados.",
      cta: "Falar Conosco",
      href: "mailto:hello@corecode.dev",
      highlighted: false,
    },
  ],
  en: [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      desc: "Perfect for getting started with open-source models.",
      cta: "Install Now",
      href: "https://github.com/estevam5s/CoreCode.git",
      highlighted: false,
    },
    {
      name: "Pro",
      price: "$9",
      period: "/month",
      desc: "All providers, unlimited history, and advanced tools.",
      cta: "Start Pro",
      href: "#",
      highlighted: true,
      badge: "Most Popular",
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      desc: "For teams needing compliance, SSO, and custom deployments.",
      cta: "Contact Us",
      href: "mailto:hello@corecode.dev",
      highlighted: false,
    },
  ],
};

const FAQ = {
  pt: [
    {
      q: "Preciso de uma conta para usar o CoreCode?",
      a: "Não. O CoreCode é uma ferramenta CLI que você instala localmente. Você só precisa de chaves de API para os provedores que deseja usar. O Groq tem um tier gratuito sem necessidade de conta além do cadastro em console.groq.com.",
    },
    {
      q: "Meus dados são enviados para algum lugar além do provedor de IA?",
      a: "Não. O CoreCode se comunica diretamente com o provedor de IA que você seleciona. Não há servidor intermediário, sem telemetria e sem analytics. O código é totalmente auditável no GitHub.",
    },
    {
      q: "Posso usar meus próprios modelos do Ollama?",
      a: "Sim. O Ollama roda 100% localmente. O CoreCode se conecta ao localhost:11434 por padrão. Qualquer modelo que você tiver instalado no Ollama funciona com o CoreCode.",
    },
    {
      q: "O que é o provedor OpenAI-Compatible?",
      a: "É um provedor genérico que funciona com qualquer API que siga o formato de chat completions da OpenAI. Isso inclui Azure OpenAI, Perplexity AI, Together AI, Fireworks AI e muitos modelos auto-hospedados.",
    },
  ],
  en: [
    {
      q: "Do I need an account to use CoreCode?",
      a: "No. CoreCode is a CLI tool you install locally. You only need API keys for the providers you want to use. Groq has a free tier with no account requirements beyond signing up at console.groq.com.",
    },
    {
      q: "Is my data sent anywhere besides the AI provider?",
      a: "No. CoreCode communicates directly with the AI provider you select. There is no intermediary server, no telemetry, and no analytics. The code is fully auditable on GitHub.",
    },
    {
      q: "Can I use my own Ollama models?",
      a: "Yes. Ollama runs 100% locally. CoreCode connects to localhost:11434 by default. Any model you have installed in Ollama works with CoreCode.",
    },
    {
      q: "What is the OpenAI-compatible provider?",
      a: "It's a generic provider that works with any API that follows the OpenAI chat completions format. This includes Azure OpenAI, Perplexity AI, Together AI, Fireworks AI, and many self-hosted models.",
    },
  ],
};

const UI = {
  pt: {
    badge: "Preços",
    heading: "Preços simples e transparentes",
    subtitle: "O CoreCode é open source. O tier gratuito dá acesso à IA gratuita mais rápida disponível (Groq) e modelos totalmente locais (Ollama). Faça upgrade apenas se precisar de mais.",
    featureComparison: "Comparação completa de funcionalidades",
    faq: "Perguntas frequentes",
    feature: "Funcionalidade",
  },
  en: {
    badge: "Pricing",
    heading: "Simple, transparent pricing",
    subtitle: "CoreCode is open source. The free tier gives you access to the fastest free AI available (Groq) and fully local models (Ollama). Upgrade only if you need more.",
    featureComparison: "Full feature comparison",
    faq: "Frequently asked questions",
    feature: "Feature",
  },
};

function Cell({ value }: { value: boolean }) {
  if (value) return <Check className="w-4 h-4 text-[#E8955A] mx-auto" />;
  return <X className="w-4 h-4 text-[#333] mx-auto" />;
}

export function PricingPageContent() {
  const { lang } = useLanguage();
  const ui = UI[lang];
  const plans = PLANS[lang];
  const features = FEATURES_TABLE[lang];
  const faqs = FAQ[lang];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A0a] text-xs text-[#E8955A] mb-4">
          {ui.badge}
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
          {ui.heading}
        </h1>
        <p className="text-[#888] text-lg max-w-2xl mx-auto">
          {ui.subtitle}
        </p>
      </div>

      {/* Plan cards */}
      <div className="grid md:grid-cols-3 gap-4 mb-16">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-xl p-6 border ${
              plan.highlighted
                ? "border-[#E8955A] bg-[#E8955A08] glow-orange"
                : "border-[#1e1e2e] bg-[#111118]"
            }`}
          >
            {"badge" in plan && plan.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-[#E8955A] text-white font-medium">
                  <Zap className="w-3 h-3" />
                  {plan.badge}
                </span>
              </div>
            )}
            <h3 className="text-white font-bold text-lg mb-1">{plan.name}</h3>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-3xl font-bold text-white">{plan.price}</span>
              {plan.period && <span className="text-[#666] text-sm">{plan.period}</span>}
            </div>
            <p className="text-[#666] text-sm mb-5">{plan.desc}</p>
            <a
              href={plan.href}
              target={plan.href.startsWith("http") ? "_blank" : undefined}
              rel={plan.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className={`block w-full text-center py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                plan.highlighted
                  ? "bg-[#E8955A] text-white hover:bg-[#D4603A]"
                  : "border border-[#1e1e2e] text-white hover:border-[#E8955A] hover:text-[#E8955A]"
              }`}
            >
              {plan.cta}
            </a>
          </div>
        ))}
      </div>

      {/* Feature comparison table */}
      <div className="border border-[#1e1e2e] rounded-xl overflow-hidden">
        <div className="bg-[#111118] px-6 py-4 border-b border-[#1e1e2e]">
          <h2 className="text-white font-semibold">{ui.featureComparison}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1e1e2e]">
                <th className="text-left text-sm text-[#888] font-medium px-6 py-3 w-1/2">{ui.feature}</th>
                <th className="text-center text-sm text-[#888] font-medium px-4 py-3">{plans[0].name}</th>
                <th className="text-center text-sm text-[#E8955A] font-medium px-4 py-3">{plans[1].name}</th>
                <th className="text-center text-sm text-[#888] font-medium px-4 py-3">{plans[2].name}</th>
              </tr>
            </thead>
            <tbody>
              {features.map((feat, i) => (
                <tr key={feat.name} className={`border-b border-[#1e1e2e] last:border-0 ${i % 2 === 0 ? "" : "bg-[#111118]"}`}>
                  <td className="text-sm text-[#888] px-6 py-3">{feat.name}</td>
                  <td className="text-center px-4 py-3"><Cell value={feat.free} /></td>
                  <td className="text-center px-4 py-3"><Cell value={feat.pro} /></td>
                  <td className="text-center px-4 py-3"><Cell value={feat.enterprise} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-white mb-8">{ui.faq}</h2>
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
