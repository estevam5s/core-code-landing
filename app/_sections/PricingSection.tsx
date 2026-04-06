import { Check, Minus } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Start building with free-tier providers. No credit card ever.",
    cta: "Get Started",
    ctaHref: "https://github.com/estevam5s/CoreCode",
    highlight: false,
    features: [
      { label: "Groq (llama, mixtral, gemma)", included: true },
      { label: "Ollama (local, offline)", included: true },
      { label: "Mock demo mode", included: true },
      { label: "All slash commands", included: true },
      { label: "File reader (@file, @glob)", included: true },
      { label: "Bash tool (!command)", included: true },
      { label: "Web search (/search)", included: true },
      { label: "OpenAI / Gemini / Anthropic", included: false },
      { label: "History persistence", included: false },
      { label: "Priority support", included: false },
    ],
  },
  {
    name: "Pro",
    price: "$9",
    period: "per month",
    description: "All providers, unlimited history, and advanced agentic tools.",
    cta: "Start Free Trial",
    ctaHref: "https://github.com/estevam5s/CoreCode",
    highlight: true,
    features: [
      { label: "Everything in Free", included: true },
      { label: "OpenAI (GPT-4o, o3-mini)", included: true },
      { label: "Gemini (2.0 Flash, Pro)", included: true },
      { label: "Anthropic (Claude Sonnet, Opus)", included: true },
      { label: "Unlimited conversation history", included: true },
      { label: "Advanced diff & apply agent", included: true },
      { label: "Project memory & context", included: true },
      { label: "Priority model access", included: true },
      { label: "Email support", included: true },
      { label: "SSO / Team accounts", included: false },
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "contact us",
    description: "For teams and organizations needing custom deployments and SLAs.",
    cta: "Contact Sales",
    ctaHref: "mailto:hello@corecode.dev",
    highlight: false,
    features: [
      { label: "Everything in Pro", included: true },
      { label: "SSO / SAML integration", included: true },
      { label: "Team management & roles", included: true },
      { label: "On-premise deployment", included: true },
      { label: "Custom model endpoints", included: true },
      { label: "Audit logs", included: true },
      { label: "SLA & uptime guarantees", included: true },
      { label: "Dedicated Slack channel", included: true },
      { label: "Custom integrations", included: true },
      { label: "Volume pricing", included: true },
    ],
  },
];

export function PricingSection() {
  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 relative">
      <div className="glow-line opacity-20 absolute top-0 left-0 right-0" />
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A08] text-xs text-[#E8955A] mb-5 font-mono">
            Pricing
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            Start free, scale when ready
          </h2>
          <p className="text-[#666] text-lg max-w-xl mx-auto">
            CoreCode is open source and free to use with Groq and Ollama.
            Upgrade for premium providers and team features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-7 flex flex-col transition-all duration-300 ${
                plan.highlight
                  ? "border border-[#E8955A44] bg-[#111118] shadow-xl shadow-[#E8955A11]"
                  : "border border-[#1e1e2e] bg-[#0d0d14] hover:border-[#2a2a3a]"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#E8955A] text-white text-xs font-bold">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                <div className="flex items-end gap-1 mb-3">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-[#555] text-sm mb-1">/{plan.period}</span>
                </div>
                <p className="text-[#555] text-sm leading-relaxed">{plan.description}</p>
              </div>

              <a
                href={plan.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-2.5 rounded-lg text-sm font-semibold text-center transition-all mb-7 ${
                  plan.highlight
                    ? "bg-[#E8955A] text-white hover:bg-[#D4603A] shadow-lg shadow-[#E8955A22]"
                    : "border border-[#2a2a3a] text-[#888] hover:text-white hover:border-[#444]"
                }`}
              >
                {plan.cta}
              </a>

              <ul className="space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f.label} className="flex items-start gap-3 text-sm">
                    {f.included
                      ? <Check className="w-4 h-4 text-[#E8955A] flex-shrink-0 mt-0.5" />
                      : <Minus className="w-4 h-4 text-[#333] flex-shrink-0 mt-0.5" />}
                    <span className={f.included ? "text-[#888]" : "text-[#333]"}>{f.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Free tier note */}
        <div className="mt-10 rounded-xl border border-[#1e1e2e] bg-[#0d0d14] p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="text-white text-sm font-semibold mb-1">Start for free right now</p>
            <p className="text-[#555] text-xs">No account needed. Just install and add your Groq key.</p>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-[#1e1e2e] bg-[#111118] px-4 py-2">
            <span className="text-[#E8955A] text-xs font-mono">$</span>
            <code className="text-[#a8a8b8] text-xs font-mono whitespace-nowrap">
              curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh
            </code>
            <CopyButton text="curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh" />
          </div>
        </div>
      </div>
    </section>
  );
}
