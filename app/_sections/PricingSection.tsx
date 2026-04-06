import Link from "next/link";
import { Check, Zap } from "lucide-react";

const PLANS = [
  {
    name: "Free",
    price: null,
    description: "Get started with open-source models. No credit card required.",
    cta: "Get Started Free",
    ctaHref: "https://github.com/estevam5s/CoreCode.git",
    highlighted: false,
    features: [
      "Groq — llama-3.3-70b, mixtral (free API)",
      "Ollama — any model, fully local",
      "Mock provider for development",
      "File reader tool",
      "Bash tool with confirmation",
      "Web search via DuckDuckGo",
      "Unlimited local conversations",
      "Open source — MIT licensed",
    ],
  },
  {
    name: "Pro",
    price: "$9",
    period: "/month",
    description: "For professionals who need every provider and advanced capabilities.",
    cta: "Start Pro",
    ctaHref: "#",
    highlighted: true,
    badge: "Most Popular",
    features: [
      "Everything in Free",
      "OpenAI — GPT-4o, o3-mini, and all models",
      "Anthropic — Claude 3.5 Sonnet & Haiku",
      "Google Gemini 2.0 Flash & Pro",
      "OpenAI-compatible APIs (Azure, Perplexity)",
      "Unlimited conversation history",
      "Advanced tools: diff, web search, file editor",
      "Priority support via GitHub",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For teams that need compliance, custom deployments, and SLAs.",
    cta: "Contact Us",
    ctaHref: "mailto:hello@corecode.dev",
    highlighted: false,
    features: [
      "Everything in Pro",
      "SSO / SAML authentication",
      "On-premise deployment option",
      "Custom model endpoints (Bedrock, Vertex AI)",
      "Audit logs and compliance reports",
      "Dedicated Slack support channel",
      "Custom SLA with uptime guarantee",
      "Team usage analytics",
    ],
  },
];

export function PricingSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1e1e2e]">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A0a] text-xs text-[#E8955A] mb-4">
            Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Start free, scale as you grow
          </h2>
          <p className="text-[#888] text-lg max-w-2xl mx-auto">
            CoreCode is open source and free to use with Groq and Ollama.
            Upgrade when you need more providers or advanced features.
          </p>
        </div>

        {/* Pricing grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-xl p-6 border transition-all duration-300 ${
                plan.highlighted
                  ? "border-[#E8955A] bg-[#E8955A08] glow-orange"
                  : "border-[#1e1e2e] bg-[#111118] hover:border-[#E8955A33]"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-[#E8955A] text-white font-medium">
                    <Zap className="w-3 h-3" />
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-bold text-lg mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-3">
                  {plan.price === null ? (
                    <span className="text-3xl font-bold text-white">Free</span>
                  ) : plan.price === "Custom" ? (
                    <span className="text-3xl font-bold text-white">Custom</span>
                  ) : (
                    <>
                      <span className="text-3xl font-bold text-white">{plan.price}</span>
                      <span className="text-[#666] text-sm">{plan.period}</span>
                    </>
                  )}
                </div>
                <p className="text-[#666] text-sm">{plan.description}</p>
              </div>

              <a
                href={plan.ctaHref}
                target={plan.ctaHref.startsWith("http") ? "_blank" : undefined}
                rel={plan.ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`block w-full text-center py-2.5 rounded-lg text-sm font-semibold transition-colors mb-6 ${
                  plan.highlighted
                    ? "bg-[#E8955A] text-white hover:bg-[#D4603A]"
                    : "border border-[#1e1e2e] text-white hover:border-[#E8955A] hover:text-[#E8955A]"
                }`}
              >
                {plan.cta}
              </a>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#E8955A] flex-shrink-0 mt-0.5" />
                    <span className="text-[#888] text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/pricing" className="text-sm text-[#555] hover:text-[#E8955A] transition-colors">
            See full feature comparison →
          </Link>
        </div>
      </div>
    </section>
  );
}
