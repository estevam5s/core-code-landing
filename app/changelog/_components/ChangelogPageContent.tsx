"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Tag, GitCommit, Calendar } from "lucide-react";

const CHANGELOG = [
  {
    version: "v0.2.4",
    date: { pt: "Abril 2026", en: "April 2026" },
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

export function ChangelogPageContent() {
  const { lang } = useLanguage();

  const heading = lang === "pt" ? "Histórico de versões" : "Version history";
  const subheading =
    lang === "pt"
      ? "Acompanhe a evolução do CoreCode. Cada release traz melhorias reais para o seu fluxo de trabalho."
      : "Track CoreCode's evolution. Every release brings real improvements to your workflow.";

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#e8e8f0] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Header */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 mb-16 text-center">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-6"
            style={{
              background: "#E8955A14",
              border: "1px solid #E8955A33",
              color: "#E8955A",
            }}
          >
            <GitCommit className="w-3.5 h-3.5" />
            Changelog
          </div>
          <h1
            className="text-4xl sm:text-5xl font-bold mb-4"
            style={{ animation: "fade-up 0.6s ease forwards" }}
          >
            {heading}
          </h1>
          <p
            className="text-[#888] text-lg"
            style={{ animation: "fade-up 0.6s ease 0.15s forwards", opacity: 0 }}
          >
            {subheading}
          </p>
        </section>

        {/* Timeline */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-5 top-0 bottom-0 w-px"
              style={{ background: "linear-gradient(180deg, #E8955A44 0%, #E8955A11 100%)" }}
            />

            <div className="space-y-10">
              {CHANGELOG.map((entry, i) => (
                <div
                  key={entry.version}
                  className="relative flex gap-6"
                  style={{
                    animation: `slide-in-left 0.5s ease ${i * 0.1}s forwards`,
                    opacity: 0,
                  }}
                >
                  {/* Orange dot */}
                  <div className="flex-shrink-0 mt-1">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{
                        background: "#E8955A14",
                        border: "2px solid #E8955A55",
                        boxShadow: i === 0 ? "0 0 16px #E8955A44" : "none",
                      }}
                    >
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ background: "#E8955A" }}
                      />
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className="flex-1 rounded-xl p-6"
                    style={{
                      background: "#111118",
                      border: "1px solid #1e1e2e",
                    }}
                  >
                    {/* Version header */}
                    <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <span
                          className="font-mono text-sm font-bold px-2.5 py-1 rounded-md"
                          style={{
                            background: i === 0 ? "#E8955A22" : "#1e1e2e",
                            color: i === 0 ? "#E8955A" : "#888",
                            border: `1px solid ${i === 0 ? "#E8955A44" : "#2a2a3a"}`,
                          }}
                        >
                          <Tag className="w-3 h-3 inline mr-1.5 -mt-0.5" />
                          {entry.version}
                        </span>
                        {i === 0 && (
                          <span
                            className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{ background: "#E8955A22", color: "#E8955A" }}
                          >
                            {lang === "pt" ? "Mais recente" : "Latest"}
                          </span>
                        )}
                      </div>
                      <div
                        className="flex items-center gap-1.5 text-xs"
                        style={{ color: "#555" }}
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        {entry.date[lang]}
                      </div>
                    </div>

                    {/* Items */}
                    <ul className="space-y-2">
                      {entry.items[lang].map((item, j) => (
                        <li key={j} className="flex items-start gap-2.5 text-sm">
                          <span
                            className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full"
                            style={{ background: "#E8955A" }}
                          />
                          <span style={{ color: "#c8c8d8" }}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
