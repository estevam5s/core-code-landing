"use client";

import { useRef, useState } from "react";
import {
  ChevronRight,
  Download,
  Search,
  Bot,
  Terminal,
  Settings,
  Send,
  X,
} from "lucide-react";

const MARKETPLACE_URL =
  "https://marketplace.visualstudio.com/items?itemName=corecodecli.corecode-vscode";

// Real tabs from models.js
const TABS = ["CoreCode", "Claude", "OpenAI", "Google", "xAI", "DeepSeek", "Mistral", "OpenRouter"];

// Real free models (CoreCode tab / Groq)
const FREE_MODELS = [
  { name: "Llama 3.3 70B",       provider: "Groq" },
  { name: "Llama 3.1 8B Instant",provider: "Groq" },
  { name: "Mixtral 8x7B",        provider: "Groq" },
  { name: "Gemma 2 9B",          provider: "Groq" },
  { name: "DeepSeek R1 70B",     provider: "Groq" },
  { name: "Qwen QwQ 32B",        provider: "Groq" },
];

// Real models per tab preview
const TAB_MODELS: Record<string, { name: string; badge?: string }[]> = {
  CoreCode: [
    { name: "Llama 3.3 70B",        badge: "FREE" },
    { name: "Llama 3.1 8B Instant", badge: "FREE" },
    { name: "Mixtral 8x7B",         badge: "FREE" },
    { name: "DeepSeek R1 70B",      badge: "FREE" },
  ],
  Claude: [
    { name: "Claude Opus 4.6",    badge: "New" },
    { name: "Claude Sonnet 4.6",  badge: "New" },
    { name: "Claude Haiku 4.5" },
    { name: "Claude 3.5 Sonnet" },
  ],
  OpenAI: [
    { name: "GPT-4o" },
    { name: "GPT-4.1",  badge: "New" },
    { name: "o3",       badge: "Reasoning" },
    { name: "o4 Mini",  badge: "New" },
  ],
  Google: [
    { name: "Gemini 2.0 Flash", badge: "New" },
    { name: "Gemini 1.5 Pro" },
    { name: "Gemini 1.5 Flash" },
    { name: "Gemini Ultra" },
  ],
  xAI: [
    { name: "Grok 3",      badge: "New" },
    { name: "Grok 3 Mini", badge: "New" },
    { name: "Grok 2" },
    { name: "Grok Vision" },
  ],
  DeepSeek: [
    { name: "DeepSeek R1", badge: "Reasoning" },
    { name: "DeepSeek V3" },
    { name: "DeepSeek Coder V2" },
    { name: "DeepSeek Chat" },
  ],
  Mistral: [
    { name: "Mistral Large 2" },
    { name: "Mistral Small" },
    { name: "Codestral",    badge: "Code" },
    { name: "Mixtral 8x22B" },
  ],
  OpenRouter: [
    { name: "Llama 3.1 405B" },
    { name: "Nous: Hermes 3" },
    { name: "Perplexity Sonar" },
    { name: "30+ modelos…" },
  ],
};

const BADGE_COLORS: Record<string, string> = {
  FREE:      "bg-[#22c55e15] text-[#22c55e] border-[#22c55e33]",
  New:       "bg-[#E8955A15] text-[#E8955A] border-[#E8955A33]",
  Reasoning: "bg-[#7289DA15] text-[#7289DA] border-[#7289DA33]",
  Code:      "bg-[#f59e0b15] text-[#f59e0b] border-[#f59e0b33]",
};

// Fake chat messages
const MESSAGES = [
  {
    role: "user" as const,
    text: "Explique este código Python e sugira melhorias",
  },
  {
    role: "assistant" as const,
    text: "Claro! Analisando seu código:\n**1.** Use list comprehensions para maior performance\n**2.** Adicione type hints para clareza\n**3.** Substitua `format()` por f-strings",
  },
];

function VSCodeMockup() {
  const [activeTab, setActiveTab] = useState("CoreCode");
  const [showPicker, setShowPicker] = useState(false);
  const [activeModel, setActiveModel] = useState("Llama 3.3 70B");
  const models = TAB_MODELS[activeTab] || [];

  return (
    <div className="rounded-2xl border border-[#2a2a3a] bg-[#0d0d14] overflow-hidden shadow-2xl shadow-black/50 select-none">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#1e1e2e] bg-[#0a0a0f]">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
          <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex-1 flex items-center justify-center gap-2">
          <div className="w-4 h-4 rounded-sm bg-[#E8955A] flex items-center justify-center">
            <span className="text-[7px] font-bold text-white">CC</span>
          </div>
          <span className="text-[11px] text-[#555] font-mono">CoreCode — Chat IA</span>
          <span className="text-[9px] px-1.5 py-0.5 rounded border border-[#E8955A33] bg-[#E8955A0d] text-[#E8955A]">v0.2.1</span>
        </div>
        <div className="flex gap-2">
          <Terminal className="w-3.5 h-3.5 text-[#444] hover:text-white cursor-pointer transition-colors" />
          <Settings className="w-3.5 h-3.5 text-[#444] hover:text-white cursor-pointer transition-colors" />
        </div>
      </div>

      {/* Messages area */}
      <div className="px-4 py-4 space-y-3 min-h-[200px]">
        {MESSAGES.map((m, i) => (
          m.role === "user" ? (
            <div key={i} className="flex justify-end">
              <div className="bg-[#E8955A] text-white text-[11px] rounded-xl rounded-tr-sm px-3 py-2 max-w-[78%] leading-relaxed font-mono">
                {m.text}
              </div>
            </div>
          ) : (
            <div key={i} className="flex gap-2">
              <div className="w-5 h-5 rounded-full bg-[#1e1e2e] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Bot className="w-3 h-3 text-[#E8955A]" />
              </div>
              <div className="bg-[#111118] border border-[#1e1e2e] text-[#888] text-[11px] rounded-xl rounded-tl-sm px-3 py-2 max-w-[82%] leading-relaxed font-mono whitespace-pre-line">
                {m.text}
              </div>
            </div>
          )
        ))}
      </div>

      {/* Input bar */}
      <div className="px-4 pb-3">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#2a2a3a] bg-[#111118]">
          <span className="text-[11px] text-[#2a2a3a] font-mono flex-1">Pergunte algo ao CoreCode…</span>
          <div className="w-5 h-5 rounded-md bg-[#E8955A] flex items-center justify-center">
            <Send className="w-2.5 h-2.5 text-white" />
          </div>
        </div>
      </div>

      {/* Status bar — model selector */}
      <div
        className="flex items-center justify-between px-4 py-2 border-t border-[#1e1e2e] bg-[#0a0a0f] cursor-pointer hover:bg-[#111118] transition-colors"
        onClick={() => setShowPicker(!showPicker)}
      >
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E8955A] animate-pulse" />
          <span className="text-[10px] text-[#555] font-mono">Agent Mode</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-[#E8955A] font-mono">{activeModel}</span>
          <ChevronRight className={`w-3 h-3 text-[#444] transition-transform ${showPicker ? "rotate-90" : ""}`} />
        </div>
      </div>

      {/* Model picker overlay */}
      {showPicker && (
        <div className="border-t border-[#1e1e2e] bg-[#0a0a0f]">
          {/* Tabs */}
          <div className="flex gap-0 overflow-x-auto px-2 pt-2 border-b border-[#1e1e2e]">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={(e) => { e.stopPropagation(); setActiveTab(tab); }}
                className={`flex-shrink-0 px-2.5 py-1.5 text-[9px] font-mono transition-colors border-b-2 ${
                  activeTab === tab
                    ? "text-[#E8955A] border-[#E8955A]"
                    : "text-[#444] border-transparent hover:text-[#888]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="px-3 py-2">
            <div className="flex items-center gap-2 px-2 py-1.5 rounded-md bg-[#111118] border border-[#1e1e2e]">
              <Search className="w-3 h-3 text-[#333]" />
              <span className="text-[10px] text-[#2a2a3a] font-mono">Buscar modelos…</span>
            </div>
          </div>

          {/* Model list */}
          <div className="px-2 pb-2 space-y-0.5 max-h-36 overflow-y-auto">
            {models.map((m) => (
              <div
                key={m.name}
                onClick={(e) => { e.stopPropagation(); setActiveModel(m.name); setShowPicker(false); }}
                className="flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-[#111118] cursor-pointer transition-colors"
              >
                <span className="text-[10px] text-[#888] font-mono hover:text-white transition-colors">{m.name}</span>
                {m.badge && (
                  <span className={`text-[8px] px-1.5 py-0.5 rounded border font-mono ${BADGE_COLORS[m.badge] || BADGE_COLORS.New}`}>
                    {m.badge}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function VscodeSection() {
  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] rounded-full bg-[#5865F208] blur-[120px]" />
      <div className="glow-line opacity-20 absolute top-0 left-0 right-0" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Badge */}
        <div className="flex justify-center mb-6">
          <a
            href={MARKETPLACE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#5865F233] bg-[#5865F20d] text-xs text-[#7289DA] font-mono hover:border-[#5865F266] transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#7289DA] animate-pulse" />
            VS Code Marketplace · corecodecli.corecode-vscode
            <ChevronRight className="w-3 h-3" />
          </a>
        </div>

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight leading-tight">
            348+ modelos de IA
            <br />
            <span className="bg-gradient-to-r from-[#7289DA] to-[#5865F2] bg-clip-text text-transparent">
              dentro do VS Code
            </span>
          </h2>
          <p className="text-[#555] text-lg max-w-xl mx-auto leading-relaxed">
            Extensão oficial CoreCode. Chat com qualquer modelo, troque de provider
            em tempo real, sem sair do editor.
          </p>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left: interactive mockup */}
          <div className="relative">
            <VSCodeMockup />
            {/* Hint */}
            <p className="text-center text-[10px] text-[#333] font-mono mt-3">
              ↑ Clique na barra inferior para ver o seletor de modelos real
            </p>
          </div>

          {/* Right: info */}
          <div className="flex flex-col gap-6">

            {/* Provider tabs preview */}
            <div>
              <p className="text-xs text-[#444] font-mono uppercase tracking-widest mb-3">8 abas de providers</p>
              <div className="flex flex-wrap gap-2">
                {TABS.map((tab) => (
                  <span
                    key={tab}
                    className="px-2.5 py-1 rounded-md border border-[#1e1e2e] bg-[#0d0d14] text-[11px] font-mono text-[#555] hover:text-white hover:border-[#E8955A33] transition-colors"
                  >
                    {tab}
                  </span>
                ))}
              </div>
            </div>

            {/* Free models highlight */}
            <div className="rounded-xl border border-[#22c55e22] bg-[#22c55e05] p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
                <span className="text-xs text-[#22c55e] font-mono font-semibold">14 modelos gratuitos via Groq</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {FREE_MODELS.map((m) => (
                  <div key={m.name} className="flex items-center gap-1.5 text-[10px] font-mono text-[#555]">
                    <span className="w-1 h-1 rounded-full bg-[#22c55e55]" />
                    {m.name}
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-[#333] font-mono mt-3">Sem API key. Sem cartão de crédito.</p>
            </div>

            {/* Install box */}
            <div className="rounded-xl border border-[#1e1e2e] bg-[#0d0d14] p-4">
              <p className="text-xs text-[#444] font-mono mb-3">Instalar no VS Code</p>
              <div className="space-y-2">
                {/* Via Command Palette */}
                <div>
                  <p className="text-[9px] text-[#333] font-mono mb-1">Command Palette (Ctrl+P)</p>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#111118] border border-[#1e1e2e]">
                    <span className="text-[#E8955A] text-xs font-mono">&gt;</span>
                    <code className="text-[11px] text-[#888] font-mono flex-1">
                      ext install corecodecli.corecode-vscode
                    </code>
                  </div>
                </div>
                {/* Via search */}
                <div>
                  <p className="text-[9px] text-[#333] font-mono mb-1">Ou pesquise nas extensões</p>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#111118] border border-[#1e1e2e]">
                    <Search className="w-3 h-3 text-[#E8955A]" />
                    <code className="text-[11px] text-[#888] font-mono">CoreCode</code>
                    <span className="ml-auto text-[9px] text-[#333] font-mono">publisher: corecodecli</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={MARKETPLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#5865F2] text-white font-semibold hover:bg-[#4752C4] transition-all text-sm shadow-lg shadow-[#5865F220]"
              >
                <Download className="w-4 h-4" />
                Instalar no VS Code
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="https://github.com/estevam5s/CoreCode/tree/main/corecode-vscode"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#2a2a3a] text-[#666] hover:text-white hover:border-[#444] transition-all text-sm"
              >
                Ver código-fonte
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { value: "348+", label: "Modelos de IA",  color: "text-[#E8955A]" },
            { value: "14",   label: "Modelos grátis", color: "text-[#22c55e]" },
            { value: "10+",  label: "Provedores",     color: "text-[#7289DA]" },
            { value: "MIT",  label: "Open Source",    color: "text-white" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-[#1e1e2e] bg-[#0d0d14] px-6 py-5 text-center"
            >
              <div className={`text-3xl font-bold mb-1 ${s.color}`}>{s.value}</div>
              <div className="text-xs text-[#444] font-mono">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
