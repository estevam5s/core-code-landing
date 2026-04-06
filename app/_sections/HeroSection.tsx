"use client";

import { Terminal } from "@/components/Terminal";
import { CopyButton } from "@/components/CopyButton";
import { ArrowRight, GitFork, Star } from "lucide-react";

const INSTALL_CMD = "curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 py-20">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#E8955A08] blur-[100px]" />
        <div className="absolute top-2/3 right-1/4 w-[300px] h-[300px] rounded-full bg-[#D4603A06] blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: text content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A0a] text-xs text-[#E8955A] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E8955A] animate-pulse" />
              Open Source · MIT License
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
              <span className="text-white">Any model.</span>
              <br />
              <span className="gradient-text">Every tool.</span>
              <br />
              <span className="text-white">Zero limits.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-[#888] text-lg leading-relaxed mb-8 max-w-lg">
              CoreCode is a multi-model AI CLI for developers. Switch between Groq, OpenAI,
              Gemini, Anthropic, and Ollama in real-time — all from your terminal.
              No GUI. No Electron. No bullshit.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
              <a
                href="https://github.com/estevam5s/CoreCode.git"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E8955A] text-white font-semibold hover:bg-[#D4603A] transition-colors text-sm"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/estevam5s/CoreCode.git"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#1e1e2e] text-[#888] hover:text-white hover:border-[#333] transition-colors text-sm"
              >
                <GitFork className="w-4 h-4" />
                View on GitHub
                <Star className="w-3.5 h-3.5 text-[#E8955A]" />
              </a>
            </div>

            {/* Install command */}
            <div className="flex items-center gap-2 rounded-lg border border-[#1e1e2e] bg-[#111118] px-4 py-3 max-w-lg">
              <span className="text-[#E8955A] text-sm font-mono flex-shrink-0">$</span>
              <code className="text-[#a8a8b8] text-xs font-mono flex-1 overflow-x-auto whitespace-nowrap">
                {INSTALL_CMD}
              </code>
              <CopyButton text={INSTALL_CMD} />
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 mt-8 text-sm text-[#555]">
              <div className="flex flex-col">
                <span className="text-white font-semibold text-lg">6+</span>
                <span>AI Providers</span>
              </div>
              <div className="w-px h-8 bg-[#1e1e2e]" />
              <div className="flex flex-col">
                <span className="text-white font-semibold text-lg">100%</span>
                <span>Open Source</span>
              </div>
              <div className="w-px h-8 bg-[#1e1e2e]" />
              <div className="flex flex-col">
                <span className="text-white font-semibold text-lg">0</span>
                <span>Vendor Lock-in</span>
              </div>
            </div>
          </div>

          {/* Right: terminal */}
          <div className="relative">
            <Terminal className="w-full" />
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-[#E8955A08] blur-xl" />
            <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full bg-[#D4603A06] blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
