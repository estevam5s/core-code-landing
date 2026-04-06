import { CopyButton } from "@/components/CopyButton";
import { ArrowRight, GitBranch } from "lucide-react";

const INSTALL_CMD = "curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh";

export function CtaSection() {
  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full bg-[#E8955A08] blur-[100px]" />
      <div className="glow-line opacity-20 absolute top-0 left-0 right-0" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A08] text-xs text-[#E8955A] mb-8 font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E8955A] animate-pulse" />
          Ready to ship
        </div>

        <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
          Build faster with<br />
          <span className="gradient-text">any AI, right now.</span>
        </h2>

        <p className="text-[#666] text-lg mb-12 max-w-xl mx-auto leading-relaxed">
          One command gets you running. Groq is free, no credit card needed.
          Start shipping code with AI in your terminal today.
        </p>

        {/* Install box */}
        <div className="flex items-center gap-3 rounded-xl border border-[#E8955A33] bg-[#0d0d14] px-5 py-4 max-w-xl mx-auto mb-8 glow-orange">
          <span className="text-[#E8955A] font-mono">$</span>
          <code className="text-[#a8a8b8] text-sm font-mono flex-1 text-left overflow-x-auto whitespace-nowrap">
            {INSTALL_CMD}
          </code>
          <CopyButton text={INSTALL_CMD} />
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://github.com/estevam5s/CoreCode"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#E8955A] text-white font-semibold hover:bg-[#D4603A] transition-all text-sm shadow-lg shadow-[#E8955A33]"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="https://github.com/estevam5s/CoreCode"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl border border-[#2a2a3a] text-[#888] hover:text-white hover:border-[#444] transition-all text-sm"
          >
            <GitBranch className="w-4 h-4" />
            Star on GitHub
          </a>
        </div>

        {/* Social proof */}
        <p className="text-[#333] text-xs mt-10 font-mono">
          MIT License · Node.js ≥ 20 · macOS · Linux · WSL
        </p>
      </div>
    </section>
  );
}
