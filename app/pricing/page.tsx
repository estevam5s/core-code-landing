import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Check, X, Zap } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing — CoreCode",
  description: "CoreCode pricing plans. Start free with Groq and Ollama, upgrade to Pro for all providers.",
};

const FEATURES_TABLE = [
  { name: "Groq (free tier)", free: true, pro: true, enterprise: true },
  { name: "Ollama (local models)", free: true, pro: true, enterprise: true },
  { name: "Mock provider", free: true, pro: true, enterprise: true },
  { name: "OpenAI (GPT-4o, o3)", free: false, pro: true, enterprise: true },
  { name: "Anthropic (Claude 3.5)", free: false, pro: true, enterprise: true },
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
];

function Cell({ value }: { value: boolean | "custom" }) {
  if (value === "custom") return <span className="text-[#E8955A] text-sm font-medium">Custom</span>;
  if (value) return <Check className="w-4 h-4 text-[#E8955A] mx-auto" />;
  return <X className="w-4 h-4 text-[#333] mx-auto" />;
}

export default function PricingPage() {
  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />
      <main className="pt-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A0a] text-xs text-[#E8955A] mb-4">
              Pricing
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Simple, transparent pricing
            </h1>
            <p className="text-[#888] text-lg max-w-2xl mx-auto">
              CoreCode is open source. The free tier gives you access to the fastest free AI available (Groq)
              and fully local models (Ollama). Upgrade only if you need more.
            </p>
          </div>

          {/* Plan cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-16">
            {[
              {
                name: "Free",
                price: "Free",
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
            ].map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-xl p-6 border ${
                  plan.highlighted
                    ? "border-[#E8955A] bg-[#E8955A08] glow-orange"
                    : "border-[#1e1e2e] bg-[#111118]"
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
              <h2 className="text-white font-semibold">Full feature comparison</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#1e1e2e]">
                    <th className="text-left text-sm text-[#888] font-medium px-6 py-3 w-1/2">Feature</th>
                    <th className="text-center text-sm text-[#888] font-medium px-4 py-3">Free</th>
                    <th className="text-center text-sm text-[#E8955A] font-medium px-4 py-3">Pro</th>
                    <th className="text-center text-sm text-[#888] font-medium px-4 py-3">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {FEATURES_TABLE.map((feat, i) => (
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
            <h2 className="text-2xl font-bold text-white mb-8">Frequently asked questions</h2>
            <div className="space-y-4">
              {[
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
              ].map((faq) => (
                <div key={faq.q} className="border border-[#1e1e2e] rounded-lg p-5 bg-[#111118]">
                  <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
                  <p className="text-[#888] text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
