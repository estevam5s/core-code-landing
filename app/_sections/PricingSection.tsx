"use client";

import { Check, Minus } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { useLanguage } from "@/contexts/LanguageContext";

const PLAN_HREFS = [
  "https://github.com/estevam5s/CoreCode",
  "https://github.com/estevam5s/CoreCode",
  "mailto:hello@corecode.dev",
];

const PLAN_HIGHLIGHTS = [false, true, false];

export function PricingSection() {
  const { t } = useLanguage();
  const pp = t.pricingPage;

  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 relative">
      <div className="glow-line opacity-20 absolute top-0 left-0 right-0" />
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A08] text-xs text-[#E8955A] mb-5 font-mono">
            {pp.badge}
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            {pp.heading}
          </h2>
          <p className="text-[#666] text-lg max-w-xl mx-auto">
            {pp.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pp.plans.map((plan, idx) => {
            const highlight = PLAN_HIGHLIGHTS[idx];
            const href = PLAN_HREFS[idx];
            return (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-7 flex flex-col transition-all duration-300 ${
                  highlight
                    ? "border border-[#E8955A44] bg-[#111118] shadow-xl shadow-[#E8955A11]"
                    : "border border-[#1e1e2e] bg-[#0d0d14] hover:border-[#2a2a3a]"
                }`}
              >
                {highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#E8955A] text-white text-xs font-bold">
                    {pp.mostPopular}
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
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-2.5 rounded-lg text-sm font-semibold text-center transition-all mb-7 ${
                    highlight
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
            );
          })}
        </div>

        {/* Free tier note */}
        <div className="mt-10 rounded-xl border border-[#1e1e2e] bg-[#0d0d14] p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="text-white text-sm font-semibold mb-1">{pp.freeTierNote}</p>
            <p className="text-[#555] text-xs">{pp.freeTierSub}</p>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-[#1e1e2e] bg-[#111118] px-4 py-2">
            <span className="text-[#E8955A] text-xs font-mono">$</span>
            <code className="text-[#a8a8b8] text-xs font-mono whitespace-nowrap">
              npm install -g @estevamsl/corecode
            </code>
            <CopyButton text="npm install -g @estevamsl/corecode" />
          </div>
        </div>
      </div>
    </section>
  );
}
