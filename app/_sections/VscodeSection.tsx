"use client";

import { useRef, useState } from "react";
import {
  Code2,
  Puzzle,
  Zap,
  MessageSquare,
  ChevronRight,
  Download,
  Star,
  Bot,
} from "lucide-react";

const MARKETPLACE_URL =
  "https://marketplace.visualstudio.com/items?itemName=devnull-bootloader.corecode-vscode";

const FEATURES = [
  {
    icon: <MessageSquare className="w-4 h-4" />,
    label: "Chat IA nativo",
    desc: "Painel de chat com 348+ modelos diretamente no editor",
  },
  {
    icon: <Zap className="w-4 h-4" />,
    label: "Groq gratuito",
    desc: "Modelos Groq gratuitos por padrão. Sem cartão de crédito.",
  },
  {
    icon: <Bot className="w-4 h-4" />,
    label: "Multi-provider",
    desc: "Claude, GPT-4.1, Gemini, Grok, DeepSeek, Mistral, Ollama…",
  },
  {
    icon: <Code2 className="w-4 h-4" />,
    label: "Terminal integrado",
    desc: "Dispare o agente CoreCode no terminal a um clique",
  },
];

interface SpotProps {
  children: React.ReactNode;
  className?: string;
}

function SpotCard({ children, className = "" }: SpotProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden rounded-xl border border-[#1e1e2e] bg-[#0d0d14] p-4 transition-colors hover:border-[#E8955A33] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(200px circle at ${pos.x}px ${pos.y}px, rgba(232,149,90,0.08), transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}

export function VscodeSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[#5865F20a] blur-[120px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#5865F233] bg-[#5865F20d] text-xs text-[#7289DA] font-mono">
            <Puzzle className="w-3 h-3" />
            VS Code Extension
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight leading-tight">
            CoreCode direto no{" "}
            <span className="bg-gradient-to-r from-[#7289DA] to-[#5865F2] bg-clip-text text-transparent">
              VS Code
            </span>
          </h2>
          <p className="text-[#666] text-lg max-w-xl mx-auto leading-relaxed">
            Instale a extensão oficial e tenha 348+ modelos de IA acessíveis
            sem sair do editor.
          </p>
        </div>

        {/* Main card */}
        <div className="grid lg:grid-cols-2 gap-8 items-center mb-12">
          {/* Left: VSCode mockup */}
          <div className="relative">
            <div className="rounded-2xl border border-[#1e1e2e] bg-[#0d0d14] overflow-hidden shadow-2xl">
              {/* Title bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1e1e2e] bg-[#0a0a0f]">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                  <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                  <span className="w-3 h-3 rounded-full bg-[#28C840]" />
                </div>
                <span className="text-[10px] text-[#444] font-mono mx-auto">
                  CoreCode — Chat IA
                </span>
              </div>

              {/* Chat UI mockup */}
              <div className="p-4 space-y-3 min-h-[280px]">
                {/* Model selector bar */}
                <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#1e1e2e] bg-[#111118]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#E8955A] animate-pulse" />
                    <span className="text-xs text-[#E8955A] font-mono">groq/llama-3.3-70b</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#E8955A15] text-[#E8955A] border border-[#E8955A33]">FREE</span>
                  </div>
                  <ChevronRight className="w-3 h-3 text-[#444]" />
                </div>

                {/* Messages */}
                <div className="flex justify-end">
                  <div className="bg-[#E8955A] text-white text-xs rounded-xl rounded-tr-sm px-3 py-2 max-w-[75%] font-mono">
                    Revise meu código Python e sugira melhorias
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#1e1e2e] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-3 h-3 text-[#E8955A]" />
                  </div>
                  <div className="bg-[#111118] border border-[#1e1e2e] text-[#888] text-xs rounded-xl rounded-tl-sm px-3 py-2 max-w-[80%] leading-relaxed font-mono">
                    Claro! Aqui estão algumas sugestões:
                    <br />
                    <span className="text-[#E8955A]">1.</span> Use list comprehensions…
                    <br />
                    <span className="text-[#E8955A]">2.</span> Type hints para clareza…
                    <br />
                    <span className="text-[#E8955A]">3.</span> f-strings em vez de format()
                  </div>
                </div>

                {/* Input bar */}
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#2a2a3a] bg-[#111118] mt-auto">
                  <span className="text-xs text-[#333] font-mono flex-1">
                    Pergunte algo ao CoreCode…
                  </span>
                  <div className="w-5 h-5 rounded-md bg-[#E8955A] flex items-center justify-center">
                    <ChevronRight className="w-3 h-3 text-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-3 -right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#5865F2] text-white text-xs font-semibold shadow-lg">
              <Star className="w-3 h-3 fill-white" />
              VS Code
            </div>
          </div>

          {/* Right: info */}
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FEATURES.map((f) => (
                <SpotCard key={f.label}>
                  <div className="flex items-center gap-2 text-[#E8955A] mb-2">
                    {f.icon}
                    <span className="text-xs font-semibold text-white">{f.label}</span>
                  </div>
                  <p className="text-xs text-[#555] leading-relaxed">{f.desc}</p>
                </SpotCard>
              ))}
            </div>

            {/* Install instruction */}
            <div className="rounded-xl border border-[#1e1e2e] bg-[#0d0d14] p-4">
              <p className="text-xs text-[#444] font-mono mb-2">Instalar via Command Palette</p>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#111118] border border-[#1e1e2e]">
                <Code2 className="w-3 h-3 text-[#E8955A] flex-shrink-0" />
                <code className="text-xs text-[#888] font-mono">
                  ext install devnull-bootloader.corecode-vscode
                </code>
              </div>
              <p className="text-[10px] text-[#333] font-mono mt-2">
                Ou pesquise <span className="text-[#E8955A]">CoreCode</span> nas extensões do VS Code
              </p>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={MARKETPLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#5865F2] text-white font-semibold hover:bg-[#4752C4] transition-all text-sm shadow-lg shadow-[#5865F233]"
              >
                <Download className="w-4 h-4" />
                Instalar no VS Code
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="https://github.com/estevam5s/CoreCode/tree/main/corecode-vscode"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#2a2a3a] text-[#888] hover:text-white hover:border-[#444] transition-all text-sm"
              >
                Ver código-fonte
              </a>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="flex flex-wrap items-center justify-center gap-8 py-6 border-t border-[#1e1e2e]">
          {[
            { label: "Modelos de IA", value: "348+" },
            { label: "Provedores", value: "10+" },
            { label: "Versão", value: "v0.2.0" },
            { label: "Licença", value: "MIT" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className="text-xs text-[#444] mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
