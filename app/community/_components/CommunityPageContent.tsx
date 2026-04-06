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
} from "lucide-react";

const STEPS = {
  pt: [
    { num: "01", label: "Fork", desc: "Faça um fork do repositório no GitHub" },
    { num: "02", label: "Clone", desc: "Clone o fork para sua máquina local" },
    { num: "03", label: "Branch", desc: "Crie uma branch descritiva para sua mudança" },
    { num: "04", label: "PR", desc: "Abra um Pull Request com descrição clara" },
    { num: "05", label: "Review", desc: "Aguarde o code review e itere se necessário" },
  ],
  en: [
    { num: "01", label: "Fork", desc: "Fork the repository on GitHub" },
    { num: "02", label: "Clone", desc: "Clone the fork to your local machine" },
    { num: "03", label: "Branch", desc: "Create a descriptive branch for your change" },
    { num: "04", label: "PR", desc: "Open a Pull Request with a clear description" },
    { num: "05", label: "Review", desc: "Await code review and iterate if needed" },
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

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  "Em desenvolvimento": { bg: "#22d3ee14", text: "#22d3ee" },
  "In development": { bg: "#22d3ee14", text: "#22d3ee" },
  Planejado: { bg: "#a855f714", text: "#a855f7" },
  Planned: { bg: "#a855f714", text: "#a855f7" },
  Roadmap: { bg: "#E8955A14", text: "#E8955A" },
};

const CONTRIBUTORS = [
  { name: "Estevam", initials: "ES", color: "#E8955A" },
  { name: "Contributor", initials: "C1", color: "#4a9eff" },
  { name: "Contributor", initials: "C2", color: "#a855f7" },
];

export function CommunityPageContent() {
  const { lang } = useLanguage();

  const heading = lang === "pt" ? "Faça parte da comunidade" : "Join the community";
  const subheading =
    lang === "pt"
      ? "CoreCode é open-source e vive da comunidade. Contribua, reporte bugs, sugira features ou simplesmente use e compartilhe."
      : "CoreCode is open-source and lives from the community. Contribute, report bugs, suggest features or simply use and share.";

  const howToContribute =
    lang === "pt" ? "Como contribuir" : "How to contribute";
  const contributorsLabel =
    lang === "pt" ? "Contribuidores" : "Contributors";
  const roadmapLabel = lang === "pt" ? "Roadmap" : "Roadmap";

  const communityCards = [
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
        { icon: Star, label: "Stars", value: "124" },
        { icon: GitFork, label: "Forks", value: "18" },
        { icon: GitPullRequest, label: "Issues", value: "7" },
      ],
      color: "#e8e8f0",
      accentBg: "#1e1e2e",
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
      accentBg: "#cb383714",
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
      accentBg: "#5865f214",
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
      accentBg: "#1da1f214",
    },
  ];

  const steps = STEPS[lang];
  const roadmap = ROADMAP[lang];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#e8e8f0] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Header */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 mb-16 text-center">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-6"
            style={{
              background: "#E8955A14",
              border: "1px solid #E8955A33",
              color: "#E8955A",
            }}
          >
            <Users className="w-3.5 h-3.5" />
            Community
          </div>
          <h1
            className="text-4xl sm:text-5xl font-bold mb-4"
            style={{ animation: "fade-up 0.6s ease forwards" }}
          >
            {heading}
          </h1>
          <p
            className="text-[#888] text-lg max-w-2xl mx-auto"
            style={{ animation: "fade-up 0.6s ease 0.15s forwards", opacity: 0 }}
          >
            {subheading}
          </p>
        </section>

        {/* Community cards */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {communityCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-xl p-6 flex flex-col card-hover"
                  style={{
                    background: "#111118",
                    border: "1px solid #1e1e2e",
                    animation: `fade-up 0.5s ease ${i * 0.08}s forwards`,
                    opacity: 0,
                  }}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: card.accentBg }}
                    >
                      <Icon className="w-5 h-5" style={{ color: card.color }} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-base">{card.title}</h3>
                      <p className="text-sm mt-1" style={{ color: "#888" }}>
                        {card.desc}
                      </p>
                    </div>
                  </div>

                  {card.stats.length > 0 && (
                    <div className="flex gap-4 mb-4">
                      {card.stats.map((stat) => {
                        const StatIcon = stat.icon;
                        return (
                          <div key={stat.label} className="flex items-center gap-1.5 text-sm">
                            <StatIcon className="w-3.5 h-3.5" style={{ color: "#555" }} />
                            <span className="font-mono font-medium">{stat.value}</span>
                            <span style={{ color: "#555" }}>{stat.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors w-fit"
                    style={{
                      background: "#1e1e2e",
                      color: card.color,
                      border: `1px solid ${card.color}22`,
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = `${card.color}14`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "#1e1e2e";
                    }}
                  >
                    <Icon className="w-4 h-4" />
                    {card.cta}
                  </a>
                </div>
              );
            })}
          </div>
        </section>

        {/* How to contribute */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 mb-20">
          <h2 className="text-2xl font-bold mb-8 text-center">{howToContribute}</h2>
          <div className="relative">
            <div
              className="absolute left-5 top-0 bottom-0 w-px"
              style={{ background: "linear-gradient(180deg, #E8955A44, #E8955A11)" }}
            />
            <div className="space-y-6">
              {steps.map((step, i) => (
                <div
                  key={step.num}
                  className="relative flex gap-6 items-start"
                  style={{
                    animation: `slide-in-left 0.5s ease ${i * 0.1}s forwards`,
                    opacity: 0,
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-mono text-xs font-bold"
                    style={{
                      background: "#E8955A14",
                      border: "1px solid #E8955A44",
                      color: "#E8955A",
                    }}
                  >
                    {step.num}
                  </div>
                  <div className="pt-2">
                    <span className="font-semibold text-sm mr-2">{step.label}</span>
                    <span className="text-sm" style={{ color: "#888" }}>
                      {step.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contributors */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 mb-20 text-center">
          <h2 className="text-2xl font-bold mb-8">{contributorsLabel}</h2>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            {CONTRIBUTORS.map((c, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{
                    background: `${c.color}22`,
                    border: `2px solid ${c.color}55`,
                    color: c.color,
                    boxShadow: `0 0 16px ${c.color}22`,
                  }}
                >
                  {c.initials}
                </div>
                <span className="text-xs" style={{ color: "#555" }}>
                  {c.name}
                </span>
              </div>
            ))}
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-xs"
              style={{ background: "#1e1e2e", border: "2px dashed #2a2a3a", color: "#555" }}
            >
              +you
            </div>
          </div>
        </section>

        {/* Roadmap */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold mb-8 text-center">{roadmapLabel}</h2>
          <div className="space-y-4">
            {roadmap.map((item, i) => {
              const Icon = item.icon;
              const statusStyle = STATUS_COLORS[item.status] ?? {
                bg: "#E8955A14",
                text: "#E8955A",
              };
              return (
                <div
                  key={i}
                  className="flex items-start gap-4 p-5 rounded-xl"
                  style={{
                    background: "#111118",
                    border: "1px solid #1e1e2e",
                    animation: `fade-up 0.5s ease ${i * 0.1}s forwards`,
                    opacity: 0,
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "#E8955A14" }}
                  >
                    <Icon className="w-4.5 h-4.5 text-[#E8955A]" style={{ color: "#E8955A" }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap mb-1">
                      <span className="font-semibold text-sm">{item.title}</span>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: statusStyle.bg, color: statusStyle.text }}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="text-sm" style={{ color: "#888" }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
