"use client";

import { useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { PaymentModal } from "@/components/PaymentModal";
import { ArrowRight, GitBranch, Package, Lock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const NPM_CMD = "npm install -g @estevamsl/corecode";

export function CtaSection() {
  const { t } = useLanguage();
  const [installTab, setInstallTab] = useState<"npm" | "curl">("npm");
  const [paymentOpen, setPaymentOpen] = useState(false);
  const cmd = NPM_CMD;

  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full bg-[#E8955A08] blur-[100px]" />
      <div className="glow-line opacity-20 absolute top-0 left-0 right-0" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A08] text-xs text-[#E8955A] mb-8 font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E8955A] animate-pulse" />
          {t.cta.badge}
        </div>

        <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
          {t.cta.heading1}<br />
          <span className="gradient-text">{t.cta.heading2}</span>
        </h2>

        <p className="text-[#666] text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          {t.cta.subheading}
        </p>

        {/* Install tab switcher */}
        <div className="flex items-center justify-center gap-1 mb-4">
          <div className="flex items-center gap-1 rounded-lg border border-[#1e1e2e] bg-[#0d0d14] p-0.5">
            <button
              onClick={() => setInstallTab("npm")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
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
              className={`px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
                installTab === "curl"
                  ? "bg-[#E8955A] text-white"
                  : "text-[#555] hover:text-[#888]"
              }`}
            >
              curl
            </button>
          </div>
        </div>

        {/* Install box */}
        {installTab === "curl" ? (
          <button
            onClick={() => setPaymentOpen(true)}
            className="flex items-center gap-3 rounded-xl border border-[#E8955A44] bg-[#0d0d14] px-5 py-4 max-w-xl mx-auto mb-8 w-full hover:border-[#E8955A88] transition-colors glow-orange"
          >
            <Lock className="w-4 h-4 text-[#E8955A] flex-shrink-0" />
            <span className="text-[#a8a8b8] text-sm font-mono flex-1 text-left blur-[3px] select-none">
              curl -fsSL https://raw.githubusercontent.com/...
            </span>
            <span className="text-sm font-semibold text-[#E8955A] whitespace-nowrap">
              Pagar R$3 via PIX
            </span>
          </button>
        ) : (
          <div className="flex items-center gap-3 rounded-xl border border-[#E8955A33] bg-[#0d0d14] px-5 py-4 max-w-xl mx-auto mb-8 glow-orange">
            <span className="text-[#E8955A] font-mono">$</span>
            <code className="text-[#a8a8b8] text-sm font-mono flex-1 text-left overflow-x-auto whitespace-nowrap">
              {cmd}
            </code>
            <CopyButton text={cmd} />
          </div>
        )}

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://github.com/estevam5s/CoreCode"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#E8955A] text-white font-semibold hover:bg-[#D4603A] transition-all text-sm shadow-lg shadow-[#E8955A33]"
          >
            {t.cta.getStarted}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="https://github.com/estevam5s/CoreCode"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl border border-[#2a2a3a] text-[#888] hover:text-white hover:border-[#444] transition-all text-sm"
          >
            <GitBranch className="w-4 h-4" />
            {t.cta.starGitHub}
          </a>
        </div>

        {/* Social proof */}
        <p className="text-[#333] text-xs mt-10 font-mono">{t.cta.note}</p>
      </div>

      <PaymentModal open={paymentOpen} onClose={() => setPaymentOpen(false)} />
    </section>
  );
}
