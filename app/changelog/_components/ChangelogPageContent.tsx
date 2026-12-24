"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Tag, GitCommit, Calendar, Zap, ExternalLink } from "lucide-react";

const CHANGELOG = [
  {
    version: "v0.2.4",
    date: { pt: "Abril 2026", en: "April 2026" },
    type: "feature",
    items: {
      pt: [
        "Autocomplete de slash commands ao digitar \"/\"",
        "Fix: dropdown alinhado com \\r\\n",
        "Listagem de modelos com busca e agrupamento",
      ],
      en: [
        "Slash command autocomplete when typing \"/\"",
        "Fix: dropdown alignment with \\r\\n",
        "Model listing with search and grouping",
      ],
    },
  },
  {
    version: "v0.2.3",
    date: { pt: "Abril 2026", en: "April 2026" },
    type: "feature",
    items: {
      pt: [
        "Menu de saída em PT-BR (Ctrl+C / /exit / /quit)",
        "Status bar profissional no topo do REPL",
        "Novos comandos: /theme, /debug, /stats, /pin, /lang",
      ],
      en: [
        "Exit menu in PT-BR (Ctrl+C / /exit / /quit)",
        "Professional status bar at the top of the REPL",
        "New commands: /theme, /debug, /stats, /pin, /lang",
      ],
    },
  },
  {
    version: "v0.2.2",
    date: { pt: "Abril 2026", en: "April 2026" },
    type: "feature",
    items: {
      pt: [
        "348 modelos OpenRouter disponíveis",
        "Providers: openrouter, deepseek, mistral",
        "Novos comandos: /mode, /tokens, /context, /template",
      ],
      en: [
        "348 OpenRouter models available",
        "Providers: openrouter, deepseek, mistral",
        "New commands: /mode, /tokens, /context, /template",
      ],
    },
  },
  {
    version: "v0.2.1",
    date: { pt: "Março 2026", en: "March 2026" },
    type: "release",
    items: {
      pt: [
        "Publicação no npm como @estevamsl/corecode",
        "Setup wizard com seleção de provider/modelo via setas",
        "Suporte a OpenRouter, DeepSeek, Mistral",
      ],
      en: [
        "Published to npm as @estevamsl/corecode",
        "Setup wizard with provider/model selection via arrow keys",
        "Support for OpenRouter, DeepSeek, Mistral",
      ],
    },
  },
  {
    version: "v0.1.9",
    date: { pt: "Março 2026", en: "March 2026" },
    type: "feature",
    items: {
      pt: [
        "REPL interativo com highlight de sintaxe",
        "Tools: file reader, bash, web search, diff/apply",
        "Múltiplos providers: Groq, OpenAI, Gemini, Anthropic, Ollama",
      ],
      en: [
        "Interactive REPL with syntax highlighting",
        "Tools: file reader, bash, web search, diff/apply",
        "Multiple providers: Groq, OpenAI, Gemini, Anthropic, Ollama",
      ],
    },
  },
];

const TYPE_CONFIG = {
  feature: { label: "Feature", color: "#E8955A", bg: "#E8955A12", border: "#E8955A33" },
  release: { label: "Release", color: "#22c55e", bg: "#22c55e12", border: "#22c55e33" },
  fix:     { label: "Fix",     color: "#4a9eff", bg: "#4a9eff12", border: "#4a9eff33" },
};

export function ChangelogPageContent() {
  const { lang } = useLanguage();

  const ui = {
    heading: lang === "pt" ? "Histórico de versões" : "Version history",
    subheading:
      lang === "pt"
        ? "Acompanhe a evolução do CoreCode. Cada release traz melhorias reais para o seu fluxo de trabalho."
        : "Track CoreCode's evolution. Every release brings real improvements to your workflow.",
    latest: lang === "pt" ? "Mais recente" : "Latest",
    viewGithub: lang === "pt" ? "Ver releases no GitHub" : "View releases on GitHub",
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#e8e8f0] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ── Page hero ──────────────────────────────────────── */}
        <div className="relative pt-28 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full bg-[#E8955A05] blur-[100px]" />
          </div>

          <div className="container relative z-10 text-center max-w-3xl mx-auto">
            <div className="badge mb-6 mx-auto animate-fade-up">
              <GitCommit className="w-3 h-3" />
              Changelog
            </div>
            <h1 className="text-display text-white mb-5 animate-fade-up-delay-1">
              {ui.heading}
            </h1>
            <p className="text-[#666] text-lg mb-8 animate-fade-up-delay-2">
              {ui.subheading}
            </p>
            <a
              href="https://github.com/estevam5s/CoreCode/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost inline-flex text-sm animate-fade-up-delay-3"
            >
              {ui.viewGithub}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none" />
        </div>

        {/* ── Timeline ───────────────────────────────────────── */}
        <div className="container pb-24 max-w-3xl mx-auto">
          <div className="relative">
            {/* Vertical connector line */}
            <div className="absolute left-[1.125rem] top-6 bottom-6 w-px bg-gradient-to-b from-[#E8955A44] via-[#E8955A22] to-transparent pointer-events-none" />

            <div className="space-y-8">
              {CHANGELOG.map((entry, i) => {
                const typeConf = TYPE_CONFIG[entry.type as keyof typeof TYPE_CONFIG] ?? TYPE_CONFIG.feature;
                const isLatest = i === 0;

                return (
                  <div
                    key={entry.version}
                    className="relative flex gap-6 animate-fade-up"
                    style={{ animationDelay: `${i * 100}ms`, animationFillMode: "both" }}
                  >
                    {/* Timeline dot */}
                    <div className="flex-shrink-0 z-10">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-colors ${
                          isLatest
                            ? "border-[#E8955A] bg-[#E8955A15] shadow-[0_0_20px_#E8955A33]"
                            : "border-[#2a2a3a] bg-[#111118]"
                        }`}
                      >
                        <Zap
                          className="w-3.5 h-3.5"
                          style={{ color: isLatest ? "#E8955A" : "#444" }}
                        />
                      </div>
                    </div>

                    {/* Card */}
                    <div
                      className={`flex-1 rounded-2xl border p-6 transition-all hover:border-[#2a2a3a] ${
                        isLatest
                          ? "border-[#E8955A33] bg-[#111118]"
                          : "border-[#1e1e2e] bg-[#0d0d14]"
                      }`}
                    >
                      {/* Top line on latest */}
                      {isLatest && (
                        <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-[#E8955A55] to-transparent" />
                      )}

                      {/* Version header */}
                      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          {/* Version tag */}
                          <span
                            className="font-mono text-sm font-bold px-3 py-1 rounded-lg border"
                            style={{
                              background: isLatest ? "#E8955A1a" : "#1e1e2e",
                              color: isLatest ? "#E8955A" : "#888",
                              borderColor: isLatest ? "#E8955A44" : "#2a2a3a",
                            }}
                          >
                            {entry.version}
                          </span>

                          {/* Type badge */}
                          <span
                            className="tag-pill"
                            style={{
                              background: typeConf.bg,
                              color: typeConf.color,
                              borderColor: typeConf.border,
                            }}
                          >
                            <Tag className="w-2.5 h-2.5" />
                            {typeConf.label}
                          </span>

                          {isLatest && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#22c55e12] text-[#22c55e] border border-[#22c55e33] font-mono">
                              {ui.latest}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 text-xs text-[#555] font-mono">
                          <Calendar className="w-3.5 h-3.5" />
                          {entry.date[lang]}
                        </div>
                      </div>

                      {/* Items */}
                      <ul className="space-y-2.5">
                        {entry.items[lang].map((item, j) => (
                          <li key={j} className="flex items-start gap-3 text-sm">
                            <span
                              className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full"
                              style={{ background: typeConf.color + "88" }}
                            />
                            <span className="text-[#aaa] leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
