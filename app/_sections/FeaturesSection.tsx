"use client";

import { Brain, Code2, Shuffle, TerminalSquare, Wrench, GitFork, Search, FileCode, Diff, Shield } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const ICONS = [Brain, Code2, TerminalSquare, Search, FileCode, Diff, Shuffle, Shield, GitFork];

export function FeaturesSection() {
  const { t } = useLanguage();

  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 relative">
      {/* Glow line top */}
      <div className="glow-line mb-0 opacity-30 absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E8955A33] bg-[#E8955A08] text-xs text-[#E8955A] mb-5 font-mono">
            {t.features.badge}
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            {t.features.heading}
          </h2>
          <p className="text-[#666] text-lg max-w-2xl mx-auto leading-relaxed">
            {t.features.subheading}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.features.items.map((feat, idx) => {
            const Icon = ICONS[idx];
            const spotlightColors = [
              "rgba(232, 149, 90, 0.2)",
              "rgba(212, 96, 58, 0.15)",
              "rgba(232, 149, 90, 0.12)",
              "rgba(120, 180, 247, 0.12)",
              "rgba(168, 85, 247, 0.12)",
              "rgba(14, 165, 233, 0.12)",
              "rgba(232, 149, 90, 0.15)",
              "rgba(212, 96, 58, 0.12)",
              "rgba(168, 85, 247, 0.15)",
            ];
            return (
              <SpotlightCard
                key={feat.title}
                spotlightColor={spotlightColors[idx % spotlightColors.length]}
                className={`card-hover p-6 group transition-all duration-300 hover:bg-[#13131f] ${idx === 0 ? "border-[#E8955A22] bg-[#E8955A05]" : ""}`}
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-10 h-10 rounded-lg bg-[#E8955A12] flex items-center justify-center group-hover:bg-[#E8955A22] transition-colors">
                    <Icon className="w-5 h-5 text-[#E8955A]" />
                  </div>
                  {feat.badge && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#E8955A15] text-[#E8955A] border border-[#E8955A33] font-mono">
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

        {/* Command showcase */}
        <div className="mt-16 rounded-2xl border border-[#1e1e2e] bg-[#0d0d14] p-8 overflow-x-auto">
          <p className="text-xs text-[#444] font-mono mb-5 uppercase tracking-widest">{t.features.quickRef}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-3 font-mono text-sm">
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
