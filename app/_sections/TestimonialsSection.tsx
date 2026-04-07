"use client";

import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Rafael Mendes",
    handle: "@rmendes_dev",
    role: "Senior Backend Engineer",
    company: "Nubank",
    avatar: "RM",
    color: "#E8955A",
    quote:
      "Comecei usando pra refatoração de microserviços e nunca mais parei. O CoreCode entende contexto de projeto inteiro, não só o arquivo que você mandou. Groq gratuito e ainda mais rápido que o ChatGPT.",
    stars: 5,
    highlight: true,
  },
  {
    name: "Julia Santos",
    handle: "@julias_code",
    role: "Full-stack Developer",
    company: "iFood",
    avatar: "JS",
    color: "#4a9eff",
    quote:
      "Finalmente um CLI de IA que não tenta me prender em plano pago. MIT license, zero telemetria. Uso Ollama offline no notebook sem internet e funciona perfeitamente.",
    stars: 5,
    highlight: false,
  },
  {
    name: "Pedro Alves",
    handle: "@pedroalves_ml",
    role: "ML Engineer",
    company: "Mercado Livre",
    avatar: "PA",
    color: "#22c55e",
    quote:
      "O suporte a 348+ modelos é o diferencial. Posso testar DeepSeek R1 pra raciocínio, depois troco pro Claude pra code review. Tudo no mesmo terminal sem mudar workflow.",
    stars: 5,
    highlight: false,
  },
  {
    name: "Ana Costa",
    handle: "@anacosta_eng",
    role: "DevOps Engineer",
    company: "PicPay",
    avatar: "AC",
    color: "#a855f7",
    quote:
      "O @file e @glob são game-changers. Mando o diretório inteiro de Terraform e a IA entende toda a infraestrutura de contexto. Muito superior a qualquer extensão de IDE que já usei.",
    stars: 5,
    highlight: false,
  },
  {
    name: "Lucas Ferreira",
    handle: "@lferreira_js",
    role: "Frontend Developer",
    company: "Conta Azul",
    avatar: "LF",
    color: "#f59e0b",
    quote:
      "Uso o Bash tool pra rodar testes enquanto converso com a IA sobre os resultados. O loop de feedback é absurdamente produtivo. Já economizei horas de debugging essa semana.",
    stars: 5,
    highlight: false,
  },
  {
    name: "Mariana Lima",
    handle: "@mariana_open",
    role: "Open Source Maintainer",
    company: "Comunidade OSS BR",
    avatar: "ML",
    color: "#22d3ee",
    quote:
      "Projeto open-source sério. Código limpo, commits ativos, PRs respondidos. É raro ver um projeto CLI de IA com essa qualidade técnica sendo mantido ativamente.",
    stars: 5,
    highlight: false,
  },
];

const STATS = [
  { value: "348+", label: "Modelos de IA", sublabel: "via OpenRouter, Groq, Ollama e mais" },
  { value: "6+",   label: "Providers",     sublabel: "Groq, OpenAI, Claude, Gemini, Ollama" },
  { value: "20+",  label: "Slash commands", sublabel: "produtividade no terminal" },
  { value: "MIT",  label: "Open Source",   sublabel: "use, modifique, distribua livremente" },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-[#E8955A] text-[#E8955A]" />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-36">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="glow-line opacity-15 absolute top-0 left-0 right-0" />

      <div className="container">
        {/* Section header */}
        <div className="section-header mb-16">
          <div className="badge mx-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8955A]" />
            Comunidade
          </div>
          <h2 className="text-display text-white max-w-[560px]">
            Adorado por{" "}
            <span className="gradient-text">desenvolvedores</span>
          </h2>
          <p className="text-[#666] text-lg max-w-xl leading-relaxed">
            Mais de 2.400 devs já trocaram extensões de IDE pelo terminal.
            Veja o que eles têm a dizer.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="stat-card group hover:border-[#E8955A22] transition-all"
            >
              <span className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-1">
                {s.value}
              </span>
              <span className="text-sm font-semibold text-[#ccc]">{s.label}</span>
              <span className="text-xs text-[#444] mt-1 leading-tight">{s.sublabel}</span>
            </div>
          ))}
        </div>

        <div className="divider-glow mb-16" />

        {/* Testimonials masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.handle}
              className={`testimonial-card break-inside-avoid ${
                t.highlight ? "border-[#E8955A33] bg-[#E8955A04]" : ""
              }`}
            >
              {/* Quote icon */}
              <Quote
                className="w-6 h-6 flex-shrink-0"
                style={{ color: t.color + "66" }}
              />

              {/* Stars */}
              <StarRating count={t.stars} />

              {/* Quote text */}
              <p className="text-[#888] text-sm leading-[1.75]">"{t.quote}"</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-[#1e1e2e]">
                <div
                  className="avatar-ring text-sm"
                  style={{
                    background: `linear-gradient(135deg, ${t.color}22, ${t.color}0a)`,
                    borderColor: t.color + "33",
                    color: t.color,
                  }}
                >
                  {t.avatar}
                </div>
                <div className="flex flex-col">
                  <span className="text-white text-sm font-semibold leading-tight">
                    {t.name}
                  </span>
                  <span className="text-[#444] text-xs font-mono">{t.handle}</span>
                </div>
                <div className="ml-auto flex flex-col items-end">
                  <span className="text-[10px] text-[#555]">{t.role}</span>
                  <span
                    className="text-[10px] font-semibold"
                    style={{ color: t.color + "aa" }}
                  >
                    {t.company}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-16 text-center">
          <a
            href="https://github.com/estevam5s/CoreCode"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost inline-flex gap-2"
          >
            <Star className="w-4 h-4" />
            Junte-se a 2.400+ devs no GitHub
            <span className="text-[#E8955A]">→</span>
          </a>
        </div>
      </div>

      <div className="glow-line opacity-15 absolute bottom-0 left-0 right-0" />
    </section>
  );
}
