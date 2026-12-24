"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  GitFork,
  GitPullRequest,
  Star,
  Users,
  Rocket,
  Zap,
  Shield,
  Code2,
  Package,
  MessageCircle,
  X,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const STEPS = {
  pt: [
    { num: "01", label: "Fork", desc: "Faça um fork do repositório no GitHub", icon: GitFork },
    { num: "02", label: "Clone", desc: "Clone o fork para sua máquina local", icon: Code2 },
    { num: "03", label: "Branch", desc: "Crie uma branch descritiva para sua mudança", icon: Zap },
    { num: "04", label: "PR", desc: "Abra um Pull Request com descrição clara", icon: GitPullRequest },
    { num: "05", label: "Review", desc: "Aguarde o code review e itere se necessário", icon: CheckCircle2 },
  ],
  en: [
    { num: "01", label: "Fork", desc: "Fork the repository on GitHub", icon: GitFork },
    { num: "02", label: "Clone", desc: "Clone the fork to your local machine", icon: Code2 },
    { num: "03", label: "Branch", desc: "Create a descriptive branch for your change", icon: Zap },
    { num: "04", label: "PR", desc: "Open a Pull Request with a clear description", icon: GitPullRequest },
    { num: "05", label: "Review", desc: "Await code review and iterate if needed", icon: CheckCircle2 },
  ],
};

const ROADMAP = {
  pt: [
    {
      icon: Zap,
      title: "Plugin system",
      desc: "API pública para criar tools customizadas e distribuir como pacotes npm",
      status: "Em desenvolvimento",
    },
    {
      icon: Rocket,
      title: "CoreCode Cloud (beta)",
      desc: "Sync de conversas e configurações entre máquinas via CLI autenticado",
      status: "Planejado",
    },
    {
      icon: Shield,
      title: "Sandbox mode",
      desc: "Execução de comandos bash em ambiente isolado com docker/bun sandbox",
      status: "Roadmap",
    },
  ],
  en: [
    {
      icon: Zap,
      title: "Plugin system",
      desc: "Public API for creating custom tools and distributing them as npm packages",
      status: "In development",
    },
    {
      icon: Rocket,
      title: "CoreCode Cloud (beta)",
      desc: "Sync conversations and configurations across machines via authenticated CLI",
      status: "Planned",
    },
    {
      icon: Shield,
      title: "Sandbox mode",
      desc: "Execute bash commands in an isolated environment with docker/bun sandbox",
      status: "Roadmap",
    },
  ],
};

const STATUS_CONFIG: Record<string, { bg: string; text: string; border: string }> = {
  "Em desenvolvimento": { bg: "#22d3ee12", text: "#22d3ee", border: "#22d3ee33" },
  "In development":     { bg: "#22d3ee12", text: "#22d3ee", border: "#22d3ee33" },
  Planejado:            { bg: "#a855f712", text: "#a855f7", border: "#a855f733" },
  Planned:              { bg: "#a855f712", text: "#a855f7", border: "#a855f733" },
  Roadmap:              { bg: "#E8955A12", text: "#E8955A", border: "#E8955A33" },
};

const CONTRIBUTORS = [
  { name: "Estevam S.", initials: "ES", color: "#E8955A" },
  { name: "Contributor", initials: "C1", color: "#4a9eff" },
  { name: "Contributor", initials: "C2", color: "#a855f7" },
  { name: "Contributor", initials: "C3", color: "#22c55e" },
];

export function CommunityPageContent() {
  const { lang } = useLanguage();

  const ui = {
    heading: lang === "pt" ? "Faça parte da comunidade" : "Join the community",
    subheading:
      lang === "pt"
        ? "CoreCode é open-source e vive da comunidade. Contribua, reporte bugs, sugira features ou simplesmente use e compartilhe."
        : "CoreCode is open-source and lives from the community. Contribute, report bugs, suggest features or simply use and share.",
    howToContribute: lang === "pt" ? "Como contribuir" : "How to contribute",
    contributorsLabel: lang === "pt" ? "Contribuidores" : "Contributors",
    roadmapLabel: lang === "pt" ? "Roadmap" : "Roadmap",
    beNextContrib: lang === "pt" ? "Seja o próximo!" : "Be the next one!",
    openPRs: lang === "pt" ? "PRs abertos" : "Open PRs",
  };

  const communityLinks = [
    {
      icon: Code2,
      title: "GitHub",
      desc:
        lang === "pt"
          ? "Veja o código, reporte issues e faça contribuições"
          : "Browse the code, report issues and make contributions",
      href: "https://github.com/estevam5s/CoreCode",
      cta: lang === "pt" ? "Ver repositório" : "View repository",
      stats: [
        { icon: Star,          label: "Stars",  value: "124" },
        { icon: GitFork,       label: "Forks",  value: "18" },
        { icon: GitPullRequest,label: "Issues", value: "7" },
      ],
      color: "#e8e8f0",
      accentColor: "#E8955A",
      accentBg: "#E8955A0d",
    },
    {
      icon: Package,
      title: "npm",
      desc:
        lang === "pt"
          ? "Instale em qualquer lugar com um único comando"
          : "Install anywhere with a single command",
      href: "https://www.npmjs.com/package/@estevamsl/corecode",
      cta: lang === "pt" ? "Ver no npm" : "View on npm",
      stats: [{ icon: Users, label: "Downloads", value: "1.2k" }],
      color: "#cb3837",
      accentColor: "#cb3837",
      accentBg: "#cb383712",
    },
    {
      icon: MessageCircle,
      title: "Discord",
      desc:
        lang === "pt"
          ? "Tire dúvidas, compartilhe projetos e conecte-se com outros devs"
          : "Get help, share projects and connect with other devs",
      href: "#",
      cta: lang === "pt" ? "Entrar no Discord" : "Join Discord",
      stats: [],
      color: "#5865f2",
      accentColor: "#5865f2",
      accentBg: "#5865f212",
    },
    {
      icon: X,
      title: "Twitter / X",
      desc:
        lang === "pt"
          ? "Fique por dentro das novidades e atualizações do CoreCode"
          : "Stay up to date with CoreCode news and updates",
      href: "#",
      cta: lang === "pt" ? "Seguir" : "Follow",
      stats: [],
      color: "#1da1f2",
      accentColor: "#1da1f2",
      accentBg: "#1da1f212",
    },
  ];

  const steps = STEPS[lang];
  const roadmap = ROADMAP[lang];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#e8e8f0] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ── Page hero ──────────────────────────────────────── */}
        <div className="relative pt-28 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] rounded-full bg-[#E8955A04] blur-[120px] pointer-events-none" />

          <div className="container relative z-10 text-center max-w-3xl mx-auto">
            <div className="badge mb-6 mx-auto animate-fade-up">
              <Users className="w-3 h-3" />
              {lang === "pt" ? "Comunidade" : "Community"}
            </div>
            <h1 className="text-display text-white mb-5 animate-fade-up-delay-1">
              {ui.heading}
            </h1>
            <p className="text-[#666] text-lg max-w-2xl mx-auto animate-fade-up-delay-2 leading-relaxed">
              {ui.subheading}
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none" />
        </div>

        {/* ── Community links ────────────────────────────────── */}
        <section className="container pb-20 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {communityLinks.map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex flex-col rounded-2xl border border-[#1e1e2e] bg-[#111118] p-6 hover:border-[#2a2a3a] transition-all hover:-translate-y-0.5 animate-fade-up group"
                  style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
                >
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 border"
                      style={{
                        background: card.accentBg,
                        borderColor: card.accentColor + "33",
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: card.accentColor }} />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">{card.title}</h3>
                      <p className="text-sm text-[#666] mt-0.5 leading-relaxed">{card.desc}</p>
                    </div>
                  </div>

                  {/* Stats */}
                  {card.stats.length > 0 && (
                    <div className="flex gap-5 mb-5 p-3 rounded-xl bg-[#0d0d14] border border-[#1e1e2e]">
                      {card.stats.map((stat) => {
                        const StatIcon = stat.icon;
                        return (
                          <div key={stat.label} className="flex items-center gap-1.5">
                            <StatIcon className="w-3.5 h-3.5 text-[#555]" />
                            <span className="font-mono font-bold text-white text-sm">{stat.value}</span>
                            <span className="text-[#555] text-xs">{stat.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* CTA */}
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl w-fit transition-all"
                    style={{
                      background: card.accentBg,
                      color: card.accentColor,
                      border: `1px solid ${card.accentColor}22`,
                    }}
                  >
                    <Icon className="w-4 h-4" />
                    {card.cta}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })}
          </div>
        </section>

        <div className="divider-glow container max-w-5xl mx-auto mb-20" />

        {/* ── How to contribute ──────────────────────────────── */}
        <section className="container pb-20 max-w-3xl mx-auto">
          <h2 className="text-section-heading text-white mb-10 text-center">
            {ui.howToContribute}
          </h2>
          <div className="space-y-4">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="flex items-start gap-4 p-5 rounded-2xl border border-[#1e1e2e] bg-[#0d0d14] hover:border-[#E8955A22] hover:bg-[#111118] transition-all animate-fade-up"
                  style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
                >
                  <div className="step-badge flex-shrink-0">{step.num}</div>
                  <div className="flex items-start gap-3 flex-1">
                    <Icon className="w-4 h-4 text-[#444] mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-white text-sm">{step.label}</span>
                      <p className="text-[#666] text-sm mt-0.5">{step.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Contributors ───────────────────────────────────── */}
        <section className="container pb-20 max-w-3xl mx-auto text-center">
          <h2 className="text-section-heading text-white mb-10">{ui.contributorsLabel}</h2>
          <div className="flex items-center justify-center gap-5 flex-wrap">
            {CONTRIBUTORS.map((c, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-transform hover:scale-105"
                  style={{
                    background: `${c.color}15`,
                    borderColor: `${c.color}44`,
                    color: c.color,
                    boxShadow: `0 0 20px ${c.color}18`,
                  }}
                >
                  {c.initials}
                </div>
                <span className="text-xs text-[#555]">{c.name}</span>
              </div>
            ))}
            {/* +you CTA */}
            <div className="flex flex-col items-center gap-2">
              <a
                href="https://github.com/estevam5s/CoreCode/fork"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full flex items-center justify-center text-xs font-mono border-2 border-dashed border-[#2a2a3a] text-[#444] hover:border-[#E8955A55] hover:text-[#E8955A] transition-all"
              >
                +you
              </a>
              <span className="text-xs text-[#333]">{ui.beNextContrib}</span>
            </div>
          </div>
        </section>

        {/* ── Roadmap ────────────────────────────────────────── */}
        <section className="container pb-24 max-w-3xl mx-auto">
          <h2 className="text-section-heading text-white mb-10 text-center">{ui.roadmapLabel}</h2>
          <div className="space-y-4">
            {roadmap.map((item, i) => {
              const Icon = item.icon;
              const statusConf = STATUS_CONFIG[item.status] ?? STATUS_CONFIG.Roadmap;
              return (
                <div
                  key={i}
                  className="flex items-start gap-4 p-6 rounded-2xl border border-[#1e1e2e] bg-[#111118] hover:border-[#2a2a3a] transition-all animate-fade-up"
                  style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#E8955A10] border border-[#E8955A20]">
                    <Icon className="w-5 h-5 text-[#E8955A]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap mb-1.5">
                      <span className="font-bold text-white text-sm">{item.title}</span>
                      <span
                        className="status-badge"
                        style={{ background: statusConf.bg, color: statusConf.text, borderColor: statusConf.border, border: "1px solid" }}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="text-sm text-[#666] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
