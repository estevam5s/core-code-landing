"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowRight, BookOpen, Calendar, Tag, Search } from "lucide-react";
import { useState } from "react";

type Post = {
  slug: string;
  title: { pt: string; en: string };
  date: string;
  tag: { pt: string; en: string };
  summary: { pt: string; en: string };
  readTime?: number;
};

const POSTS: Post[] = [
  {
    slug: "como-usar-corecode-com-deepseek-r1",
    title: {
      pt: "Como usar o CoreCode com DeepSeek R1",
      en: "How to use CoreCode with DeepSeek R1",
    },
    date: "2026-04-01",
    tag: { pt: "Tutorial", en: "Tutorial" },
    readTime: 5,
    summary: {
      pt: "Use o DeepSeek R1 pelo terminal em apenas 3 passos. Guia prático para configurar o provider e começar a conversar com um dos melhores modelos open-source disponíveis.",
      en: "Use DeepSeek R1 from your terminal in just 3 steps. Practical guide to configure the provider and start chatting with one of the best open-source models available.",
    },
  },
  {
    slug: "openrouter-348-modelos-em-um-cli",
    title: {
      pt: "OpenRouter: 348 modelos em um só CLI",
      en: "OpenRouter: 348 models in a single CLI",
    },
    date: "2026-03-28",
    tag: { pt: "Guia", en: "Guide" },
    readTime: 8,
    summary: {
      pt: "Guia completo para acessar mais de 348 modelos de IA através do CoreCode usando OpenRouter. Do Claude ao Llama, tudo em um só terminal.",
      en: "Complete guide to accessing 348+ AI models through CoreCode using OpenRouter. From Claude to Llama, all in one terminal.",
    },
  },
  {
    slug: "corecode-vs-claude-code-qual-usar",
    title: {
      pt: "CoreCode vs Claude Code: qual usar?",
      en: "CoreCode vs Claude Code: which to use?",
    },
    date: "2026-03-22",
    tag: { pt: "Comparação", en: "Comparison" },
    readTime: 6,
    summary: {
      pt: "Uma comparação honesta entre CoreCode e Claude Code. Vantagens, desvantagens, casos de uso ideais. Sem viés — apenas fatos técnicos e métricas reais.",
      en: "An honest comparison between CoreCode and Claude Code. Pros, cons, ideal use cases. No bias — just technical facts and real metrics.",
    },
  },
  {
    slug: "instale-e-configure-groq-em-60-segundos",
    title: {
      pt: "Instale e configure o Groq em 60 segundos",
      en: "Install and configure Groq in 60 seconds",
    },
    date: "2026-03-15",
    tag: { pt: "Tutorial", en: "Tutorial" },
    readTime: 3,
    summary: {
      pt: "Tutorial rápido: do zero ao Groq rodando no terminal em menos de um minuto. Llama 3.3 70B de graça, sem cartão de crédito e com velocidade impressionante.",
      en: "Quick tutorial: from zero to Groq running in your terminal in under a minute. Llama 3.3 70B for free, no credit card, blazingly fast.",
    },
  },
  {
    slug: "por-que-um-cli-de-ia-em-vez-de-extensao-ide",
    title: {
      pt: "Por que um CLI de IA em vez de extensão IDE?",
      en: "Why an AI CLI instead of an IDE extension?",
    },
    date: "2026-03-08",
    tag: { pt: "Filosofia", en: "Philosophy" },
    readTime: 7,
    summary: {
      pt: "A filosofia por trás do CoreCode: o terminal é o ambiente mais poderoso do desenvolvedor. Por que adicionar camadas quando você pode ir direto ao núcleo?",
      en: "The philosophy behind CoreCode: the terminal is the developer's most powerful environment. Why add layers when you can go straight to the core?",
    },
  },
  {
    slug: "bash-tool-execute-comandos-com-ia",
    title: {
      pt: "Bash Tool: execute comandos com auxílio da IA",
      en: "Bash Tool: execute commands with AI assistance",
    },
    date: "2026-03-01",
    tag: { pt: "Tutorial", en: "Tutorial" },
    readTime: 4,
    summary: {
      pt: "Como usar o Bash Tool do CoreCode para executar scripts, rodar testes e builds direto da conversa. O loop perfeito entre código e IA.",
      en: "How to use CoreCode's Bash Tool to run scripts, tests and builds directly from the conversation. The perfect loop between code and AI.",
    },
  },
];

function formatDate(dateStr: string, lang: "pt" | "en") {
  const date = new Date(dateStr);
  return date.toLocaleDateString(lang === "pt" ? "pt-BR" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const TAG_CONFIG: Record<string, { bg: string; text: string; border: string }> = {
  Tutorial:    { bg: "#E8955A12", text: "#E8955A", border: "#E8955A33" },
  Guia:        { bg: "#4a9eff12", text: "#4a9eff", border: "#4a9eff33" },
  Guide:       { bg: "#4a9eff12", text: "#4a9eff", border: "#4a9eff33" },
  Comparação:  { bg: "#a855f712", text: "#a855f7", border: "#a855f733" },
  Comparison:  { bg: "#a855f712", text: "#a855f7", border: "#a855f733" },
  Filosofia:   { bg: "#22d3ee12", text: "#22d3ee", border: "#22d3ee33" },
  Philosophy:  { bg: "#22d3ee12", text: "#22d3ee", border: "#22d3ee33" },
};

export function BlogPageContent() {
  const { lang } = useLanguage();
  const [query, setQuery] = useState("");

  const ui = {
    heading: lang === "pt" ? "Blog" : "Blog",
    subheading: lang === "pt"
      ? "Tutoriais, guias e reflexões sobre IA no terminal."
      : "Tutorials, guides and reflections on AI in the terminal.",
    readMore: lang === "pt" ? "Ler artigo" : "Read article",
    searchPlaceholder: lang === "pt" ? "Buscar artigos…" : "Search articles…",
    minRead: lang === "pt" ? "min de leitura" : "min read",
    noResults: lang === "pt" ? "Nenhum artigo encontrado." : "No articles found.",
  };

  const filtered = POSTS.filter((p) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      p.title[lang].toLowerCase().includes(q) ||
      p.summary[lang].toLowerCase().includes(q) ||
      p.tag[lang].toLowerCase().includes(q)
    );
  });

  const [featured, ...rest] = filtered;

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#e8e8f0] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ── Page hero ──────────────────────────────────────── */}
        <div className="page-hero relative pt-28 pb-16">
          <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
          <div className="container relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              {/* Badge */}
              <div className="badge mb-6 mx-auto animate-fade-up">
                <BookOpen className="w-3 h-3" />
                Blog
              </div>

              <h1 className="text-display text-white mb-5 animate-fade-up-delay-1">
                {ui.heading}
              </h1>
              <p className="text-[#777] text-lg mb-10 animate-fade-up-delay-2">
                {ui.subheading}
              </p>

              {/* Search */}
              <div className="flex items-center gap-2.5 max-w-md mx-auto px-4 py-3 rounded-xl border border-[#1e1e2e] bg-[#0d0d14] focus-within:border-[#E8955A44] transition-colors animate-fade-up-delay-3">
                <Search className="w-4 h-4 text-[#444] flex-shrink-0" />
                <input
                  type="text"
                  placeholder={ui.searchPlaceholder}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-[#e8e8f0] placeholder-[#333] outline-none font-mono"
                />
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none" />
        </div>

        <div className="container pb-24">
          {filtered.length === 0 ? (
            <p className="text-center text-[#444] font-mono py-16">{ui.noResults}</p>
          ) : (
            <>
              {/* ── Featured post ─────────────────────────────── */}
              {!query && featured && (
                <article className="mb-10 group relative rounded-2xl border border-[#E8955A22] bg-[#111118] overflow-hidden transition-all hover:border-[#E8955A44] hover:-translate-y-0.5">
                  {/* Top accent line */}
                  <div className="h-px w-full bg-gradient-to-r from-[#D4603A] via-[#E8955A] to-transparent" />
                  <div className="p-8 sm:p-10">
                    <div className="flex flex-wrap items-center gap-3 mb-5">
                      <span
                        className="tag-pill text-xs"
                        style={{
                          background: TAG_CONFIG[featured.tag[lang]]?.bg ?? "#E8955A12",
                          color: TAG_CONFIG[featured.tag[lang]]?.text ?? "#E8955A",
                          borderColor: TAG_CONFIG[featured.tag[lang]]?.border ?? "#E8955A33",
                        }}
                      >
                        <Tag className="w-3 h-3" />
                        {featured.tag[lang]}
                      </span>
                      <span className="text-xs font-mono text-[#555] flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(featured.date, lang)}
                      </span>
                      {featured.readTime && (
                        <span className="text-xs font-mono text-[#444]">
                          {featured.readTime} {ui.minRead}
                        </span>
                      )}
                      <span className="ml-auto text-[10px] font-mono px-2 py-0.5 rounded-full border border-[#E8955A33] bg-[#E8955A0d] text-[#E8955A]">
                        {lang === "pt" ? "Em destaque" : "Featured"}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-snug max-w-2xl">
                      {featured.title[lang]}
                    </h2>
                    <p className="text-[#777] text-base leading-relaxed mb-6 max-w-2xl">
                      {featured.summary[lang]}
                    </p>

                    <Link
                      href={`/blog/${featured.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8955A] hover:text-[#F0A470] transition-colors group/link"
                    >
                      {ui.readMore}
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              )}

              {/* ── Posts grid ────────────────────────────────── */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {(query ? filtered : rest).map((post, i) => {
                  const tagKey = post.tag[lang];
                  const tagStyle = TAG_CONFIG[tagKey] ?? { bg: "#E8955A12", text: "#E8955A", border: "#E8955A33" };

                  return (
                    <article
                      key={post.slug}
                      className="flex flex-col rounded-2xl overflow-hidden border border-[#1e1e2e] bg-[#111118] hover:border-[#2a2a3a] hover:-translate-y-0.5 transition-all duration-200 animate-fade-up group"
                      style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
                    >
                      {/* Color accent per tag */}
                      <div
                        className="h-px w-full transition-opacity opacity-0 group-hover:opacity-100"
                        style={{ background: `linear-gradient(90deg, ${tagStyle.text}88, transparent)` }}
                      />

                      <div className="p-6 flex flex-col flex-1">
                        {/* Tag + date */}
                        <div className="flex items-center justify-between mb-4">
                          <span
                            className="tag-pill"
                            style={{ background: tagStyle.bg, color: tagStyle.text, borderColor: tagStyle.border }}
                          >
                            <Tag className="w-2.5 h-2.5" />
                            {tagKey}
                          </span>
                          <span className="text-[11px] text-[#444] font-mono">
                            {formatDate(post.date, lang)}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-[15px] font-semibold text-white mb-3 leading-snug">
                          {post.title[lang]}
                        </h3>

                        {/* Summary */}
                        <p className="text-sm text-[#666] flex-1 leading-relaxed">
                          {post.summary[lang]}
                        </p>

                        {/* Footer */}
                        <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#1a1a24]">
                          {post.readTime && (
                            <span className="text-[11px] text-[#444] font-mono">
                              {post.readTime} {ui.minRead}
                            </span>
                          )}
                          <Link
                            href={`/blog/${post.slug}`}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E8955A] hover:text-[#F0A470] transition-colors ml-auto"
                          >
                            {ui.readMore}
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
