"use client";

import { useState } from "react";
import { Brain, Code2, Shuffle, TerminalSquare, Wrench, GitFork, Search, FileCode, Diff, Shield, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const ICONS = [Brain, Code2, TerminalSquare, Search, FileCode, Diff, Shuffle, Shield, GitFork, Wrench];

// Feature tab data
const FEATURE_TABS = [
  {
    id: "agent",
    label: "Code Agent",
    description: "IA que lê, edita e aplica diffs no seu código automaticamente — com confirmação antes de qualquer mudança.",
    demo: [
      '> revise meu componente Button para usar CVA',
      '',
      ' ● Analisando src/components/Button.tsx...',
      '',
      ' ─ diff ──────────────────────────────────',
      ' - className={`btn ${variant}`}',
      ' + className={cva("btn", { variants })(props)}',
      '',
      ' Aplicar mudança? [Y/n] y',
      ' ✓ Button.tsx atualizado',
    ],
    highlightLines: [0, 7, 8],
  },
  {
    id: "models",
    label: "348+ Modelos",
    description: "Alterne entre qualquer modelo durante a conversa com um simples comando. Groq, Claude, GPT, Gemini e mais.",
    demo: [
      '> /model',
      '',
      ' Selecione um modelo:',
      ' ● groq/llama-3.3-70b-versatile   (ativo)',
      '   openai/gpt-4o',
      '   anthropic/claude-sonnet-4-6',
      '   google/gemini-2.0-flash',
      '   deepseek/deepseek-r1',
      '   mistral/mistral-large',
      '',
      '> /model openai/gpt-4o',
      ' ✓ Modelo alterado para gpt-4o',
    ],
    highlightLines: [3, 10, 11],
  },
  {
    id: "files",
    label: "Leitor @file",
    description: "Referencie arquivos, diretórios e padrões glob diretamente no chat. A IA vê e entende seu código.",
    demo: [
      '> @src/api/auth.ts explique este código',
      '',
      ' ● Lendo src/api/auth.ts (247 linhas)...',
      '',
      ' Este módulo implementa autenticação JWT:',
      ' • verifyToken() valida o token no header',
      ' • refreshToken() renova tokens expirados',
      ' • middleware protege rotas autenticadas',
      '',
      '> @src/components/**/*.tsx analise a estrutura',
      ' ● Encontrados 24 componentes...',
    ],
    highlightLines: [0, 2, 9, 10],
  },
  {
    id: "bash",
    label: "Bash Tool",
    description: "Execute comandos shell diretamente do chat. A IA pode rodar scripts, testes e builds para você.",
    demo: [
      '> !npm test -- --coverage',
      '',
      ' ● Executando: npm test -- --coverage',
      '',
      ' PASS  src/__tests__/auth.test.ts',
      ' PASS  src/__tests__/api.test.ts',
      '',
      ' Coverage: 94.2% statements',
      '           91.8% branches',
      '',
      ' ✓ Todos os 47 testes passaram',
    ],
    highlightLines: [0, 10],
  },
];

export function FeaturesSection() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);

  const currentTab = FEATURE_TABS[activeTab];

  return (
    <section className="py-24 lg:py-36 relative">
      <div className="glow-line opacity-20 absolute top-0 left-0 right-0" />

      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="badge mb-6 mx-auto">{t.features.badge}</div>
          <h2 className="text-display text-white mb-5 max-w-[640px] mx-auto">
            {t.features.heading}
          </h2>
          <p className="text-[#666] text-lg max-w-2xl mx-auto leading-relaxed">
            {t.features.subheading}
          </p>
        </div>

        {/* ── Feature tabs ────────────────────────────────────── */}
        <div className="mb-12">
          {/* Tab list */}
          <div className="flex items-center gap-0 border-b border-[#1e1e2e] overflow-x-auto scrollbar-none mb-10">
            {FEATURE_TABS.map((tab, i) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(i)}
                className={`relative flex-shrink-0 px-5 py-3 text-sm font-mono font-medium transition-all ${
                  activeTab === i
                    ? "text-[#E8955A]"
                    : "text-[#444] hover:text-[#888]"
                }`}
              >
                {tab.label}
                {activeTab === i && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E8955A] rounded-t-full" />
                )}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-section-heading text-white mb-4">{currentTab.label}</h3>
              <p className="text-[#777] text-base leading-relaxed mb-6">{currentTab.description}</p>
              <a
                href="/docs"
                className="inline-flex items-center gap-2 text-sm text-[#E8955A] hover:text-[#F0A470] transition-colors font-medium"
              >
                Ver documentação <ChevronRight className="w-4 h-4" />
              </a>
            </div>
            <div className="rounded-xl border border-[#1e1e2e] bg-[#0d0d14] overflow-hidden shadow-2xl shadow-black/40">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-[#1e1e2e]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28ca41]" />
                <span className="ml-3 text-xs font-mono text-[#333]">corecode</span>
              </div>
              <div className="p-4 font-mono text-xs leading-[1.8] overflow-x-auto">
                {currentTab.demo.map((line, i) => (
                  <div
                    key={i}
                    className={`${
                      currentTab.highlightLines?.includes(i)
                        ? "text-[#E8955A]"
                        : line.startsWith(" ●") || line.startsWith(" ✓")
                        ? "text-[#22c55e]"
                        : line.startsWith(" ─") || line.startsWith(" -") || line.startsWith(" +")
                        ? line.startsWith(" -") ? "text-[#ff6b6b]" : line.startsWith(" +") ? "text-[#4ade80]" : "text-[#444]"
                        : "text-[#a8a8b8]"
                    }`}
                  >
                    {line || "\u00a0"}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Feature cards grid ──────────────────────────────── */}
        <div className="divider-glow my-12" />
        <h3 className="text-section-heading text-white mb-8 text-center">Tudo que você precisa</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.features.items.map((feat, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const spotlightColors = [
              "rgba(232,149,90,0.2)",
              "rgba(212,96,58,0.15)",
              "rgba(232,149,90,0.12)",
              "rgba(120,180,247,0.1)",
              "rgba(168,85,247,0.1)",
              "rgba(14,165,233,0.1)",
              "rgba(232,149,90,0.15)",
              "rgba(212,96,58,0.1)",
              "rgba(168,85,247,0.12)",
            ];

            return (
              <SpotlightCard
                key={feat.title}
                spotlightColor={spotlightColors[idx % spotlightColors.length]}
                className={`card card-hover p-6 group rounded-2xl transition-all duration-300 hover:bg-[#13131f] ${
                  idx === 0 ? "border-[#E8955A22] bg-[#E8955A04]" : ""
                }`}
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#E8955A10] flex items-center justify-center group-hover:bg-[#E8955A1a] transition-colors border border-[#E8955A15]">
                    <Icon className="w-5 h-5 text-[#E8955A]" />
                  </div>
                  {feat.badge && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E8955A12] text-[#E8955A] border border-[#E8955A25] font-mono">
                      {feat.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-white font-semibold mb-2 text-[15px]">{feat.title}</h3>
                <p className="text-[#555] text-sm leading-relaxed group-hover:text-[#666] transition-colors">
                  {feat.description}
                </p>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Quick command ref */}
        <div className="mt-10 rounded-2xl border border-[#1e1e2e] bg-[#0d0d14] p-6 overflow-x-auto">
          <p className="text-label text-[#444] mb-5">{t.features.quickRef}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-2.5 font-mono text-sm">
            {t.features.commands.map(([cmd, desc]) => (
              <div key={cmd} className="flex items-center gap-3">
                <span className="text-[#E8955A] text-xs whitespace-nowrap">{cmd}</span>
                <span className="text-[#333] text-xs truncate">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
