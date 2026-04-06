"use client";

import { CopyButton } from "@/components/CopyButton";
import { ArrowRight, GitFork } from "lucide-react";

const INSTALL_CMD = "curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh";

export function CtaSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        {/* Background glow */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-96 h-96 rounded-full bg-[#E8955A0a] blur-[100px]" />
          </div>

          <div className="relative z-10">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Start building{" "}
              <span className="gradient-text">in seconds</span>
            </h2>
            <p className="text-[#888] text-lg mb-10 max-w-xl mx-auto">
              One command to install. No account needed. Start with Groq for free,
              or use Ollama for completely local AI.
            </p>

            {/* Install command */}
            <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E8955A33] bg-[#111118] px-5 py-4 mb-6 max-w-2xl mx-auto glow-orange">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className="text-[#E8955A] font-mono flex-shrink-0">$</span>
                <code className="text-[#a8a8b8] font-mono text-sm overflow-x-auto whitespace-nowrap">
                  {INSTALL_CMD}
                </code>
              </div>
              <CopyButton text={INSTALL_CMD} />
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://github.com/estevam5s/CoreCode.git"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#E8955A] text-white font-semibold hover:bg-[#D4603A] transition-colors"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/estevam5s/CoreCode.git"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-lg border border-[#1e1e2e] text-[#888] hover:text-white hover:border-[#333] transition-colors"
              >
                <GitFork className="w-4 h-4" />
                Star on GitHub
              </a>
            </div>

            {/* Subtext */}
            <p className="mt-6 text-xs text-[#444]">
              MIT licensed · No account required · Works on macOS, Linux, WSL
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
