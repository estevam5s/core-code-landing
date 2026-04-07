"use client";

import { useState } from "react";
import { MiniTerminal } from "@/components/Terminal";
import { CopyButton } from "@/components/CopyButton";
import { Package, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const CURL_CMD = "curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh";
const NPM_CMD = "npm install -g @estevamsl/corecode";

const TERMINALS = [
  {
    lines: [
      "$ npm install -g @estevamsl/corecode",
      "",
      "  added 3 packages in 113ms",
      "",
      "  ✓ CoreCode instalado! Execute: corecode",
    ],
    highlightLine: 4,
  },
  {
    lines: [
      "$ corecode",
      "",
      " ╔═══════════════════════════════════╗",
      " ║  Any model. Every tool. No limits ║",
      " ╚═══════════════════════════════════╝",
      "",
      " Provider  →  Groq",
      " Model     →  llama-3.3-70b-versatile",
      "",
      " ● Ready — type /help to start",
    ],
    highlightLine: 2,
  },
  {
    lines: [
      "> escreva um hook React para debounce",
      "",
      " ● Claro! Aqui está o hook useDebounce:",
      "",
      "   function useDebounce<T>(value: T, ms: number) {",
      "     const [deb, setDeb] = useState(value);",
      "     useEffect(() => {",
      "       const t = setTimeout(() => setDeb(value), ms);",
      "       return () => clearTimeout(t);",
      "     }, [value, ms]);",
      "     return deb;",
      "   }",
    ],
    highlightLine: 2,
  },
];

export function HowItWorksSection() {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const [installTab, setInstallTab] = useState<"npm" | "curl">("npm");
  const cmd = installTab === "curl" ? CURL_CMD : NPM_CMD;

  const steps = t.howItWorks.steps;

  return (
    <section className="bg-dark-section relative overflow-hidden">
      {/* Top divider glow */}
      <div className="divider-glow" />

      <div className="container py-24 lg:py-36">
        {/* Section header */}
        <div className="mb-16 max-w-[720px]">
          <div className="badge mb-6">{t.howItWorks.badge}</div>
          <h2 className="text-display text-white mb-5">
            {t.howItWorks.heading}
          </h2>
          <p className="text-[#777] text-lg leading-relaxed max-w-[500px]">
            {t.howItWorks.subheading}
          </p>
        </div>

        <div className="grid lg:grid-cols-[340px_1fr] gap-8 lg:gap-12 items-start">

          {/* ── Step tabs (left) ───────────────────────────────────── */}
          <div className="flex flex-col gap-2">
            {steps.map((step, i) => (
              <button
                key={step.number}
                onClick={() => setActiveStep(i)}
                className={`group flex items-start gap-4 p-4 rounded-xl text-left transition-all duration-250 border ${
                  activeStep === i
                    ? "bg-[#E8955A0d] border-[#E8955A30] shadow-lg shadow-[#E8955A08]"
                    : "bg-transparent border-transparent hover:bg-white/3 hover:border-white/6"
                }`}
              >
                <span
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono border transition-all ${
                    activeStep === i
                      ? "border-[#E8955A] bg-[#E8955A] text-white"
                      : "border-[#2a2a3a] text-[#444] group-hover:border-[#333]"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 min-w-0">
                  <div className={`font-semibold text-sm mb-1 transition-colors ${activeStep === i ? "text-white" : "text-[#666] group-hover:text-[#888]"}`}>
                    {step.title}
                  </div>
                  <p className={`text-xs leading-relaxed transition-colors ${activeStep === i ? "text-[#888]" : "text-[#444]"}`}>
                    {step.description}
                  </p>
                </div>
                <ChevronRight
                  className={`w-4 h-4 flex-shrink-0 mt-0.5 transition-all ${
                    activeStep === i ? "text-[#E8955A] translate-x-0.5" : "text-[#333] group-hover:text-[#444]"
                  }`}
                />
              </button>
            ))}

            {/* Install snippet on step 0 */}
            {activeStep === 0 && (
              <div className="mt-4 animate-fade-up">
                <div className="flex items-center gap-0.5 p-0.5 rounded-lg border border-[#1e1e2e] bg-[#0d0d14] w-fit mb-3">
                  {(["npm", "curl"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setInstallTab(tab)}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono transition-all ${
                        installTab === tab ? "bg-[#E8955A] text-white" : "text-[#555] hover:text-[#888]"
                      }`}
                    >
                      {tab === "npm" && <Package className="w-3 h-3" />}
                      {tab}
                    </button>
                  ))}
                </div>
                <div className="code-box">
                  <span className="text-[#E8955A] font-mono text-sm flex-shrink-0">$</span>
                  <code className="text-[#a8a8b8] text-xs font-mono flex-1 overflow-x-auto whitespace-nowrap scrollbar-none">
                    {cmd}
                  </code>
                  <CopyButton text={cmd} />
                </div>
              </div>
            )}
          </div>

          {/* ── Terminal display (right) ───────────────────────────── */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl bg-[#E8955A04] blur-2xl pointer-events-none" />
            <MiniTerminal
              lines={TERMINALS[activeStep].lines}
              highlightLine={TERMINALS[activeStep].highlightLine}
              className="w-full relative z-10"
            />

            {/* Step indicator dot */}
            <div className="flex items-center gap-2 mt-4 justify-end">
              {steps.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveStep(i)}
                  className={`rounded-full transition-all ${
                    activeStep === i
                      ? "w-5 h-1.5 bg-[#E8955A]"
                      : "w-1.5 h-1.5 bg-[#2a2a3a] hover:bg-[#3a3a4a]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom divider glow */}
      <div className="divider-glow" />
    </section>
  );
}
