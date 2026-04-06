"use client";

import { Terminal } from "@/components/Terminal";
import { CopyButton } from "@/components/CopyButton";
import { ArrowRight, GitBranch, Zap } from "lucide-react";

const INSTALL_CMD = "curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid opacity-100" />

      {/* Radial glow center */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full bg-[#E8955A0a] blur-[120px]" />
        <div className="absolute top-1/4 right-1/3 w-[400px] h-[400px] rounded-full bg-[#D4603A06] blur-[100px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-[#E8955A05] blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── LEFT ─────────────────────────────────────────────── */}
          <div className="flex flex-col">
            {/* Badge */}
            <div className="animate-fade-up inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full border border-[#E8955A33] bg-[#E8955A08] text-xs text-[#E8955A] mb-8 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E8955A] animate-pulse" />
              v0.1.7 · Open Source · MIT License
            </div>

            {/* Headline */}
            <h1 className="animate-fade-up-delay-1 text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
              <span className="text-white">Any model.</span>
              <br />
              <span className="gradient-text">Every tool.</span>
              <br />
              <span className="text-white">Zero limits.</span>
            </h1>

            {/* Subtitle */}
            <p className="animate-fade-up-delay-2 text-[#777] text-lg leading-relaxed mb-10 max-w-lg">
              CoreCode is an open-source AI coding agent for your terminal.
              Switch between <span className="text-[#E8955A]">Groq</span>,{" "}
              <span className="text-[#aaa]">OpenAI</span>,{" "}
              <span className="text-[#aaa]">Gemini</span>,{" "}
              <span className="text-[#aaa]">Anthropic</span>, and{" "}
              <span className="text-[#aaa]">Ollama</span> in real-time.
              <br className="hidden sm:block" />
              <span className="text-[#555]"> No GUI. No Electron. No bullshit.</span>
            </p>

            {/* CTA buttons */}
            <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-10">
              <a
                href="https://github.com/estevam5s/CoreCode"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 px-6 py-3 rounded-lg bg-[#E8955A] text-white font-semibold hover:bg-[#D4603A] transition-all text-sm shadow-lg shadow-[#E8955A22]"
              >
                <Zap className="w-4 h-4" />
                Get Started Free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="https://github.com/estevam5s/CoreCode"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-lg border border-[#2a2a3a] text-[#777] hover:text-white hover:border-[#444] transition-all text-sm"
              >
                <GitBranch className="w-4 h-4" />
                View on GitHub
              </a>
            </div>

            {/* Install command */}
            <div className="animate-fade-up-delay-4">
              <p className="text-xs text-[#444] mb-2 font-mono uppercase tracking-widest">Install</p>
              <div className="flex items-center gap-3 rounded-lg border border-[#1e1e2e] bg-[#0d0d14] px-4 py-3 max-w-lg group hover:border-[#E8955A33] transition-colors">
                <span className="text-[#E8955A] text-sm font-mono flex-shrink-0">$</span>
                <code className="text-[#a8a8b8] text-xs font-mono flex-1 overflow-x-auto whitespace-nowrap scrollbar-none">
                  {INSTALL_CMD}
                </code>
                <CopyButton text={INSTALL_CMD} />
              </div>
              <p className="text-xs text-[#333] mt-2 font-mono">Requires Node.js ≥ 20 · macOS, Linux, WSL</p>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 mt-12 pt-8 border-t border-[#1a1a24]">
              {[
                { value: "6+", label: "AI Providers" },
                { value: "100%", label: "Open Source" },
                { value: "0ms", label: "Startup Overhead" },
                { value: "MIT", label: "License" },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-white font-bold text-xl">{stat.value}</span>
                  <span className="text-[#444] text-xs mt-0.5">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Terminal ───────────────────────────────────── */}
          <div className="relative lg:pl-8">
            <div className="absolute -inset-4 rounded-2xl bg-[#E8955A06] blur-xl" />
            <Terminal className="w-full animate-glow-pulse relative z-10" />

            {/* Floating badges */}
            <div className="absolute -top-3 -right-3 px-3 py-1.5 rounded-lg bg-[#111118] border border-[#E8955A33] text-xs font-mono text-[#E8955A] shadow-lg z-20">
              ● Groq · llama-3.3-70b
            </div>
            <div className="absolute -bottom-3 -left-3 px-3 py-1.5 rounded-lg bg-[#111118] border border-[#1e1e2e] text-xs font-mono text-[#555] shadow-lg z-20">
              /model list --all
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none" />
    </section>
  );
}
