"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Compass, Home, Search } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

type OrbitNode = {
  size: number;
  top: string;
  left: string;
  delay: string;
  duration: string;
  opacity: number;
};

const PT_COPY = {
  badge: "Erro 404",
  title: "A rota que voce tentou abrir nao existe.",
  description:
    "O link pode estar desatualizado, ter sido movido ou digitado incorretamente. Use os atalhos abaixo para voltar ao fluxo principal do produto.",
  back: "Voltar",
  home: "Ir para a home",
  docs: "Abrir docs",
  search: "Explorar blog",
  panelTitle: "Diagnostico rapido",
  panelItems: [
    "Verifique a URL digitada no navegador.",
    "Se o link veio de um bookmark antigo, atualize-o.",
    "Se voce esperava uma pagina publica, volte ao menu principal.",
  ],
  commandLabel: "Comando sugerido",
  command: "corecode /help",
  status: "Nenhuma rota encontrada para este caminho.",
};

const EN_COPY = {
  badge: "Error 404",
  title: "The route you tried to open does not exist.",
  description:
    "The link may be outdated, moved, or typed incorrectly. Use the shortcuts below to get back to the main product flow.",
  back: "Go back",
  home: "Go home",
  docs: "Open docs",
  search: "Browse blog",
  panelTitle: "Quick diagnostic",
  panelItems: [
    "Check the URL typed in the browser.",
    "If the link came from an old bookmark, update it.",
    "If you expected a public page, return through the main navigation.",
  ],
  commandLabel: "Suggested command",
  command: "corecode /help",
  status: "No route matched this request path.",
};

function buildOrbitNodes(): OrbitNode[] {
  return [
    { size: 180, top: "10%", left: "8%", delay: "0s", duration: "14s", opacity: 0.18 },
    { size: 140, top: "18%", left: "74%", delay: "1s", duration: "12s", opacity: 0.14 },
    { size: 88, top: "62%", left: "14%", delay: "2s", duration: "10s", opacity: 0.2 },
    { size: 104, top: "68%", left: "76%", delay: "0.5s", duration: "16s", opacity: 0.16 },
    { size: 56, top: "48%", left: "62%", delay: "1.6s", duration: "11s", opacity: 0.22 },
  ];
}

export default function PageNotFound() {
  const router = useRouter();
  const { lang } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const copy = lang === "en" ? EN_COPY : PT_COPY;
  const orbitNodes = useMemo(() => buildOrbitNodes(), []);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsVisible(true), 180);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#07070c]">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[8%] left-[50%] -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-[#E8955A08] blur-[140px]" />
        <div className="absolute bottom-[-8%] right-[-10%] w-[520px] h-[520px] rounded-full bg-[#4a9eff0c] blur-[160px]" />
        <div className="absolute top-[22%] left-[-8%] w-[380px] h-[380px] rounded-full bg-[#d4603a0a] blur-[150px]" />
      </div>

      {orbitNodes.map((node, index) => (
        <div
          key={index}
          className="absolute rounded-full border border-[#E8955A22] bg-[#111118]/50 animate-[float_14s_ease-in-out_infinite]"
          style={{
            width: `${node.size}px`,
            height: `${node.size}px`,
            top: node.top,
            left: node.left,
            opacity: node.opacity,
            animationDelay: node.delay,
            animationDuration: node.duration,
          }}
        />
      ))}

      <div className="container relative z-10 flex min-h-screen items-center py-28">
        <div
          className={`w-full rounded-[32px] border border-[#1e1e2e] bg-[#0d0d14]/92 shadow-2xl shadow-black/40 backdrop-blur-xl transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
            <div className="p-8 sm:p-10 lg:p-14">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E8955A33] bg-[#E8955A12] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E8955A]">
                <span className="h-2 w-2 rounded-full bg-[#E8955A]" />
                {copy.badge}
              </div>

              <div className="mt-7 flex items-end gap-4">
                <span className="font-black leading-none tracking-[-0.08em] text-[clamp(5rem,14vw,9rem)] text-white">
                  404
                </span>
                <div className="mb-3 h-px flex-1 bg-gradient-to-r from-[#E8955A55] to-transparent" />
              </div>

              <h1 className="mt-5 max-w-2xl text-[clamp(2rem,4.6vw,3.8rem)] font-bold leading-[1.02] tracking-[-0.04em] text-white">
                {copy.title}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-[#8c8c99] sm:text-lg">
                {copy.description}
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <button
                  onClick={() => router.back()}
                  className="btn btn-ghost gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {copy.back}
                </button>
                <Link href="/" className="btn btn-primary gap-2">
                  <Home className="h-4 w-4" />
                  {copy.home}
                </Link>
                <Link href="/docs" className="btn btn-secondary gap-2">
                  <Compass className="h-4 w-4" />
                  {copy.docs}
                </Link>
                <Link href="/blog" className="btn btn-secondary gap-2">
                  <Search className="h-4 w-4" />
                  {copy.search}
                </Link>
              </div>
            </div>

            <div className="border-t border-[#1e1e2e] lg:border-t-0 lg:border-l p-8 sm:p-10 lg:p-12">
              <div className="rounded-3xl border border-[#E8955A22] bg-[#111118] p-6 shadow-xl shadow-black/20">
                <div className="flex items-center justify-between border-b border-[#1e1e2e] pb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#555]">
                    {copy.panelTitle}
                  </span>
                  <span className="rounded-full border border-[#22c55e22] bg-[#22c55e12] px-2.5 py-1 text-[11px] font-mono text-[#22c55e]">
                    404
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {copy.panelItems.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-[#1e1e2e] bg-[#0d0d14] px-4 py-3"
                    >
                      <span className="mt-1 h-2 w-2 rounded-full bg-[#E8955A]" />
                      <span className="text-sm leading-6 text-[#a8a8b8]">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-[#1e1e2e] bg-[#0b0b11] p-4">
                  <div className="text-[11px] uppercase tracking-[0.18em] text-[#444]">
                    {copy.commandLabel}
                  </div>
                  <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#E8955A22] bg-[#111118] px-4 py-3 font-mono text-sm text-[#cfcfda]">
                    <span className="text-[#E8955A]">$</span>
                    <span>{copy.command}</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#1e1e2e] bg-[#0d0d14] px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#d4603a] shadow-[0_0_18px_rgba(212,96,58,0.6)]" />
                  <span className="text-sm text-[#737382]">{copy.status}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
