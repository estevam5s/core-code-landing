"use client";

import { Star } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";

const TESTIMONIALS = [
  {
    name: "Rafael Mendes",
    handle: "@rmendes_dev",
    role: "Senior Backend Engineer",
    company: "Nubank",
    avatar: "RM",
    color: "#E8955A",
    quote:
      "Comecei usando pra refatoração de microserviços e nunca mais parei. O CoreCode entende contexto de projeto inteiro, não só o arquivo. Groq gratuito e ainda mais rápido que o ChatGPT.",
    stars: 5,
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
  },
  {
    name: "Pedro Alves",
    handle: "@pedroalves_ml",
    role: "ML Engineer",
    company: "Mercado Livre",
    avatar: "PA",
    color: "#22c55e",
    quote:
      "O suporte a 348+ modelos é o diferencial. Posso testar DeepSeek R1 pra raciocínio, depois troco pro Claude pra code review. Tudo no mesmo terminal.",
    stars: 5,
  },
  {
    name: "Ana Costa",
    handle: "@anacosta_eng",
    role: "DevOps Engineer",
    company: "PicPay",
    avatar: "AC",
    color: "#a855f7",
    quote:
      "O @file e @glob são game-changers. Mando o diretório inteiro de Terraform e a IA entende toda a infraestrutura de contexto. Muito superior a extensões de IDE.",
    stars: 5,
  },
  {
    name: "Lucas Ferreira",
    handle: "@lferreira_js",
    role: "Frontend Developer",
    company: "Conta Azul",
    avatar: "LF",
    color: "#f59e0b",
    quote:
      "Uso o Bash tool pra rodar testes enquanto converso com a IA sobre os resultados. O loop de feedback é absurdamente produtivo. Economizei horas de debugging.",
    stars: 5,
  },
  {
    name: "Mariana Lima",
    handle: "@mariana_open",
    role: "Open Source Maintainer",
    company: "Comunidade OSS BR",
    avatar: "ML",
    color: "#22d3ee",
    quote:
      "Projeto open-source sério. Código limpo, commits ativos, PRs respondidos. Raro ver um CLI de IA com essa qualidade técnica sendo mantido ativamente.",
    stars: 5,
  },
  {
    name: "Carlos Rocha",
    handle: "@carlosrocha",
    role: "Tech Lead",
    company: "Totvs",
    avatar: "CR",
    color: "#f43f5e",
    quote:
      "Integrei o CoreCode no onboarding do meu time. Agora todos os devs chegam produtivos no primeiro dia. Groq gratuito abaixou a barreira de entrada tremendamente.",
    stars: 5,
  },
  {
    name: "Beatriz Nunes",
    handle: "@bia_nunes",
    role: "Data Engineer",
    company: "Itaú",
    avatar: "BN",
    color: "#84cc16",
    quote:
      "Uso o CoreCode pra gerar queries SQL e analisar schemas. Com o @file consigo mandar todo o contexto do banco de uma vez. Muito mais eficiente que qualquer chatbot.",
    stars: 5,
  },
  {
    name: "Thiago Ramos",
    handle: "@thi_ramos",
    role: "Mobile Developer",
    company: "99",
    avatar: "TR",
    color: "#6366f1",
    quote:
      "Testei todos os CLI de IA do mercado. CoreCode ganha em velocidade, flexibilidade e privacidade. Zero dados enviados sem minha permissão. MIT é sério.",
    stars: 5,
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
        <Star key={i} className="w-3 h-3 fill-[#E8955A] text-[#E8955A]" />
      ))}
    </div>
  );
}

function TestimonialCard({ name, handle, role, company, avatar, color, quote, stars }: typeof TESTIMONIALS[number]) {
  return (
    <div
      className="w-56 flex-shrink-0 rounded-2xl border border-[#1e1e2e] bg-[#111118] p-4 flex flex-col gap-3"
      style={{ marginBottom: "var(--gap, 1rem)" }}
    >
      <StarRating count={stars} />
      <p className="text-[#777] text-xs leading-[1.7] flex-1">"{quote}"</p>
      <div className="flex items-center gap-2.5 pt-2 border-t border-[#1e1e2e]">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${color}22, ${color}0a)`,
            border: `2px solid ${color}33`,
            color,
          }}
        >
          {avatar}
        </div>
        <div className="min-w-0">
          <p className="text-white text-xs font-semibold leading-tight truncate">{name}</p>
          <p className="text-[#444] text-[10px] font-mono truncate">{handle}</p>
        </div>
        <div className="ml-auto text-right flex-shrink-0">
          <p className="text-[10px] text-[#555] leading-tight">{role}</p>
          <p className="text-[10px] font-semibold" style={{ color: color + "99" }}>{company}</p>
        </div>
      </div>
    </div>
  );
}

// Split testimonials into 4 columns
const col1 = TESTIMONIALS.slice(0, 3);
const col2 = TESTIMONIALS.slice(3, 6);
const col3 = TESTIMONIALS.slice(6, 9);
const col4 = [...TESTIMONIALS.slice(0, 2), ...TESTIMONIALS.slice(7, 9)];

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
            <div key={s.label} className="stat-card group hover:border-[#E8955A22] transition-all">
              <span className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-1">{s.value}</span>
              <span className="text-sm font-semibold text-[#ccc]">{s.label}</span>
              <span className="text-xs text-[#444] mt-1 leading-tight">{s.sublabel}</span>
            </div>
          ))}
        </div>

        <div className="divider-glow mb-16" />

        {/* 3D Marquee testimonials */}
        <div
          className="relative flex h-[480px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#1e1e2e]"
          style={{ perspective: "300px" }}
        >
          <div
            className="flex flex-row items-center gap-4"
            style={{
              transform:
                "translateX(-80px) translateY(0px) translateZ(-100px) rotateX(20deg) rotateY(-10deg) rotateZ(20deg)",
            }}
          >
            <Marquee vertical pauseOnHover repeat={3} className="[--duration:36s]">
              {col1.map((t) => <TestimonialCard key={t.handle} {...t} />)}
            </Marquee>
            <Marquee vertical pauseOnHover reverse repeat={3} className="[--duration:40s]">
              {col2.map((t) => <TestimonialCard key={t.handle} {...t} />)}
            </Marquee>
            <Marquee vertical pauseOnHover repeat={3} className="[--duration:44s]">
              {col3.map((t) => <TestimonialCard key={t.handle} {...t} />)}
            </Marquee>
            <Marquee vertical pauseOnHover reverse repeat={3} className="[--duration:38s]">
              {col4.map((t) => <TestimonialCard key={t.handle} {...t} />)}
            </Marquee>

            {/* Gradient overlays */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-[#0a0a0f]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#0a0a0f]" />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#0a0a0f]" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#0a0a0f]" />
          </div>
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-12 text-center">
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
