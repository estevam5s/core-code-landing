"use client";

import { useState } from "react";
import { MiniTerminal } from "@/components/Terminal";
import { CopyButton } from "@/components/CopyButton";
import { PaymentModal } from "@/components/PaymentModal";
import { Package, Lock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const NPM_CMD = "npm install -g @estevamsl/corecode";

const TERMINALS = [
  {
    lines: [
      "$ npm install -g @estevamsl/corecode",
      "",
      "  added 3 packages in 113ms",
      "",
      "  CoreCode instalado! Execute: corecode",
    ],
    highlightLine: 0,
  },
  {
    lines: [
      "$ corecode",
      "",
      " + Any model. Every tool. Zero limits. +",
      "",
      " ┌─────────────────────────────────┐",
      " │  Provider  Groq                 │",
      " │  Model     llama-3.3-70b        │",
      " └─────────────────────────────────┘",
      "",
      " ● cloud   Ready — type /help",
    ],
    highlightLine: 2,
  },
  {
    lines: [
      "> escreva um hook React para debounce",
      "",
      " ● Aqui está o hook useDebounce:",
      "",
      "   function useDebounce<T>(value: T, delay: number) {",
      "     const [debounced, setDebounced] = useState(value);",
      "     ...",
      "   }",
      "",
      "> /model gpt-4o",
      " ● gpt-4o",
    ],
    highlightLine: 9,
  },
];

export function HowItWorksSection() {
  const { t } = useLanguage();
  const [installTab, setInstallTab] = useState<"npm" | "curl">("npm");
  const [paymentOpen, setPaymentOpen] = useState(false);
  const cmd = NPM_CMD;

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[#1e1e2e]">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A0a] text-xs text-[#E8955A] mb-4">
            {t.howItWorks.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t.howItWorks.heading}
          </h2>
          <p className="text-[#888] text-lg max-w-2xl mx-auto">
            {t.howItWorks.subheading}
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-16">
          {t.howItWorks.steps.map((step, i) => {
            const term = TERMINALS[i];
            const isFirst = i === 0;
            return (
              <div
                key={step.number}
                className={`grid md:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "md:[&>*:first-child]:order-last" : ""}`}
              >
                {/* Text */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl font-bold text-[#E8955A22] font-mono">{step.number}</span>
                    <div className="h-px flex-1 bg-[#1e1e2e]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-[#888] leading-relaxed mb-4">{step.description}</p>

                  {/* Install tab only on step 0 */}
                  {isFirst && (
                    <div className="mt-4">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1 rounded-lg border border-[#1e1e2e] bg-[#0d0d14] p-0.5">
                          <button
                            onClick={() => setInstallTab("npm")}
                            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono transition-all ${
                              installTab === "npm"
                                ? "bg-[#E8955A] text-white"
                                : "text-[#555] hover:text-[#888]"
                            }`}
                          >
                            <Package className="w-3 h-3" />
                            npm
                          </button>
                          <button
                            onClick={() => setInstallTab("curl")}
                            className={`px-2.5 py-1 rounded-md text-xs font-mono transition-all ${
                              installTab === "curl"
                                ? "bg-[#E8955A] text-white"
                                : "text-[#555] hover:text-[#888]"
                            }`}
                          >
                            curl
                          </button>
                        </div>
                      </div>
                      {installTab === "curl" ? (
                        <button
                          onClick={() => setPaymentOpen(true)}
                          className="flex items-center gap-3 rounded-lg border border-[#E8955A44] bg-[#0d0d14] px-4 py-3 w-full hover:border-[#E8955A88] transition-colors"
                        >
                          <Lock className="w-4 h-4 text-[#E8955A] flex-shrink-0" />
                          <span className="text-[#a8a8b8] text-xs font-mono flex-1 text-left blur-[3px] select-none">
                            curl -fsSL https://raw.githubusercontent.com/...
                          </span>
                          <span className="text-xs font-semibold text-[#E8955A] whitespace-nowrap">
                            Pagar R$3 via PIX
                          </span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-3 rounded-lg border border-[#1e1e2e] bg-[#0d0d14] px-4 py-3 group hover:border-[#E8955A33] transition-colors">
                          <span className="text-[#E8955A] text-sm font-mono flex-shrink-0">$</span>
                          <code className="text-[#a8a8b8] text-xs font-mono flex-1 overflow-x-auto whitespace-nowrap scrollbar-none">
                            {cmd}
                          </code>
                          <CopyButton text={cmd} />
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Terminal */}
                <MiniTerminal
                  lines={term.lines}
                  highlightLine={term.highlightLine}
                  className="w-full"
                />
              </div>
            );
          })}
        </div>
      </div>

      <PaymentModal open={paymentOpen} onClose={() => setPaymentOpen(false)} />
    </section>
  );
}
