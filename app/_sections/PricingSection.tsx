"use client";

import { Check } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { useLanguage } from "@/contexts/LanguageContext";

const FREE_FEATURES = {
  pt: [
    "Groq (llama, mixtral, gemma) — grátis",
    "Ollama — modelos locais offline",
    "OpenAI, Gemini, Anthropic, Mistral",
    "348+ modelos via OpenRouter",
    "Agente de código com diff & apply",
    "20+ slash commands",
    "Zero telemetria — 100% privado",
    "Licença MIT — código aberto",
  ],
  en: [
    "Groq (llama, mixtral, gemma) — free",
    "Ollama — local models offline",
    "OpenAI, Gemini, Anthropic, Mistral",
    "348+ models via OpenRouter",
    "Code agent with diff & apply",
    "20+ slash commands",
    "Zero telemetry — 100% private",
    "MIT License — open source",
  ],
};

const GROWTH_FEATURES = {
  pt: [
    "Leitor @file e @glob de diretórios",
    "Ferramenta Bash (!comando) integrada",
    "Busca na web com /search",
    "Sessões persistentes /save, /compact",
    "Suporte a providers customizados",
    "Configuração de system prompt",
    "Histórico de conversas /history",
    "Export e import de sessões",
    "Integração com VS Code Extension",
    "Atualizações constantes da comunidade",
  ],
  en: [
    "@file and @glob directory reader",
    "Bash tool (!command) integrated",
    "Web search with /search",
    "Persistent sessions /save, /compact",
    "Custom provider support",
    "System prompt configuration",
    "Conversation history /history",
    "Session export and import",
    "VS Code Extension integration",
    "Constant community updates",
  ],
};

// SVG line chart data (% growth index per month)
const CHART_DATA = [
  { month: "Jan", v: 20 },
  { month: "Feb", v: 35 },
  { month: "Mar", v: 28 },
  { month: "Apr", v: 52 },
  { month: "May", v: 61 },
  { month: "Jun", v: 75 },
  { month: "Jul", v: 70 },
  { month: "Aug", v: 85 },
  { month: "Sep", v: 92 },
  { month: "Oct", v: 88 },
  { month: "Nov", v: 95 },
  { month: "Dec", v: 100 },
];

function GrowthChart() {
  const W = 300;
  const H = 120;
  const PAD = { top: 10, right: 10, bottom: 24, left: 10 };

  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const xStep = innerW / (CHART_DATA.length - 1);
  const yMin = 0;
  const yMax = 100;

  const toX = (i: number) => PAD.left + i * xStep;
  const toY = (v: number) => PAD.top + innerH - ((v - yMin) / (yMax - yMin)) * innerH;

  const linePath = CHART_DATA.map((d, i) =>
    `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(d.v).toFixed(1)}`
  ).join(" ");

  const areaPath =
    linePath +
    ` L ${toX(CHART_DATA.length - 1).toFixed(1)} ${(PAD.top + innerH).toFixed(1)}` +
    ` L ${PAD.left} ${(PAD.top + innerH).toFixed(1)} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8955A" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#E8955A" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {/* Grid lines */}
      {[25, 50, 75].map((y) => (
        <line
          key={y}
          x1={PAD.left}
          y1={toY(y)}
          x2={W - PAD.right}
          y2={toY(y)}
          stroke="#1e1e2e"
          strokeWidth="1"
        />
      ))}
      {/* Area fill */}
      <path d={areaPath} fill="url(#chartGrad)" />
      {/* Line */}
      <path d={linePath} fill="none" stroke="#E8955A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Dots */}
      {CHART_DATA.map((d, i) => (
        <circle key={i} cx={toX(i)} cy={toY(d.v)} r="2.5" fill="#E8955A" />
      ))}
      {/* X-axis labels */}
      {CHART_DATA.filter((_, i) => i % 2 === 0).map((d, i) => (
        <text
          key={i}
          x={toX(i * 2)}
          y={H - 4}
          textAnchor="middle"
          fontSize="7"
          fill="#444"
          fontFamily="var(--font-geist-mono, monospace)"
        >
          {d.month}
        </text>
      ))}
    </svg>
  );
}

export function PricingSection() {
  const { lang } = useLanguage();
  const freeFeatures = FREE_FEATURES[lang];
  const growthFeatures = GROWTH_FEATURES[lang];

  const heading = lang === "pt" ? "Preços que crescem com você" : "Pricing that scales with you";
  const subheading =
    lang === "pt"
      ? "100% gratuito. MIT license. Sem planos pagos, sem limites ocultos, sem lock-in."
      : "100% free. MIT license. No paid plans, no hidden limits, no lock-in.";
  const freeLabel = lang === "pt" ? "Grátis" : "Free";
  const freeDesc = lang === "pt" ? "Para testar & aprender" : "Best for testing & learning";
  const getStarted = lang === "pt" ? "Começar Agora" : "Get Started";
  const growthLabel = lang === "pt" ? "Tudo Incluído" : "Everything Included";
  const growthDesc =
    lang === "pt"
      ? "Todos os recursos, para sempre"
      : "Every feature, forever";
  const everythingIn = lang === "pt" ? "Tudo do plano grátis, mais:" : "Everything in Free, plus:";
  const noCard = lang === "pt" ? "Sem cartão · Sem conta · MIT License" : "No card · No account · MIT License";
  const chartTitle = lang === "pt" ? "Adoção do CoreCode" : "CoreCode Adoption";
  const chartDesc = lang === "pt" ? "Crescimento mensal de usuários" : "Monthly user growth trend";

  return (
    <section className="bg-dark-section relative overflow-hidden">
      <div className="divider-glow" />

      <div className="container py-24 lg:py-36">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="badge mb-6 mx-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8955A] animate-pulse" />
            {lang === "pt" ? "Preços" : "Pricing"}
          </div>
          <h2 className="text-display text-white mb-5">{heading}</h2>
          <p className="text-[#666] text-lg max-w-xl mx-auto">{subheading}</p>
        </div>

        {/* Pricing grid */}
        <div className="max-w-4xl mx-auto rounded-2xl border border-[#1e1e2e] bg-[#111118] overflow-hidden grid md:grid-cols-6">

          {/* ── Free plan (left, 2 cols) ─── */}
          <div className="md:col-span-2 flex flex-col justify-between p-7 border-b md:border-b-0 md:border-r border-[#1e1e2e]">
            <div className="space-y-5">
              <div>
                <div className="inline-block px-2 py-0.5 rounded bg-[#E8955A15] border border-[#E8955A25] text-xs font-semibold text-[#E8955A] mb-3">
                  {freeLabel}
                </div>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-4xl font-black text-[#E8955A] leading-none">$0</span>
                </div>
                <p className="text-[#555] text-sm">{freeDesc}</p>
              </div>

              <a
                href="https://github.com/estevam5s/CoreCode"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl border border-[#E8955A44] text-[#E8955A] text-sm font-medium hover:bg-[#E8955A10] transition-all"
              >
                {getStarted}
              </a>

              <div className="h-px w-full bg-[#1e1e2e]" />

              <ul className="space-y-2.5">
                {freeFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#E8955A] flex-shrink-0 mt-0.5" />
                    <span className="text-[#777] text-xs leading-tight">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-center text-[10px] text-[#444] font-mono mt-5">{noCard}</p>
          </div>

          {/* ── Growth plan (right, 4 cols) ─── */}
          <div className="md:col-span-4 grid lg:grid-cols-2 gap-0 overflow-hidden">

            {/* Chart + pricing */}
            <div className="flex flex-col justify-between p-7 border-b lg:border-b-0 lg:border-r border-[#1e1e2e]">
              <div>
                <div className="inline-block px-2 py-0.5 rounded bg-[#E8955A08] border border-[#E8955A18] text-xs font-semibold text-[#E8955A] mb-3">
                  {growthLabel}
                </div>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-4xl font-black text-[#E8955A] leading-none">$0</span>
                </div>
                <p className="text-[#555] text-sm">{growthDesc}</p>
              </div>

              {/* Chart box */}
              <div className="mt-6 rounded-xl border border-[#1e1e2e] bg-[#0d0d14] overflow-hidden">
                <div className="px-4 py-3 border-b border-[#1e1e2e]">
                  <p className="text-white text-sm font-semibold leading-tight">{chartTitle}</p>
                  <p className="text-[#444] text-xs mt-0.5">{chartDesc}</p>
                </div>
                <div className="p-3 h-[130px]">
                  <GrowthChart />
                </div>
              </div>
            </div>

            {/* Feature list */}
            <div className="p-7 flex flex-col">
              <p className="text-sm font-semibold text-white mb-5">{everythingIn}</p>
              <ul className="space-y-2.5 flex-1">
                {growthFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#E8955A] flex-shrink-0 mt-0.5" />
                    <span className="text-[#777] text-xs leading-tight">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTAs */}
              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <a
                  href="https://github.com/estevam5s/CoreCode"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#E8955A] text-white text-sm font-medium hover:bg-[#D4603A] transition-all shadow-lg shadow-[#E8955A22]"
                >
                  {getStarted}
                </a>
                <div className="code-box rounded-xl px-3">
                  <span className="text-[#E8955A] font-mono text-xs">$</span>
                  <code className="text-[#666] text-[10px] font-mono flex-1 overflow-hidden text-ellipsis whitespace-nowrap">
                    npm i -g @estevamsl/corecode
                  </code>
                  <CopyButton text="npm install -g @estevamsl/corecode" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="divider-glow" />
    </section>
  );
}
