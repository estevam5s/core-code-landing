"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowRight, BookOpen, Calendar, Tag } from "lucide-react";

type Post = {
  slug: string;
  title: { pt: string; en: string };
  date: string;
  tag: { pt: string; en: string };
  summary: { pt: string; en: string };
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
    summary: {
      pt: "A filosofia por trás do CoreCode: o terminal é o ambiente mais poderoso do desenvolvedor. Por que adicionar camadas quando você pode ir direto ao núcleo?",
      en: "The philosophy behind CoreCode: the terminal is the developer's most powerful environment. Why add layers when you can go straight to the core?",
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

const TAG_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  Tutorial: { bg: "#E8955A14", text: "#E8955A", border: "#E8955A33" },
  Guia: { bg: "#4a9eff14", text: "#4a9eff", border: "#4a9eff33" },
  Guide: { bg: "#4a9eff14", text: "#4a9eff", border: "#4a9eff33" },
  Comparação: { bg: "#a855f714", text: "#a855f7", border: "#a855f733" },
  Comparison: { bg: "#a855f714", text: "#a855f7", border: "#a855f733" },
  Filosofia: { bg: "#22d3ee14", text: "#22d3ee", border: "#22d3ee33" },
  Philosophy: { bg: "#22d3ee14", text: "#22d3ee", border: "#22d3ee33" },
};

export function BlogPageContent() {
  const { lang } = useLanguage();

  const heading = lang === "pt" ? "Blog" : "Blog";
  const subheading =
    lang === "pt"
      ? "Tutoriais, guias e reflexões sobre IA no terminal."
      : "Tutorials, guides and reflections on AI in the terminal.";
  const readMore = lang === "pt" ? "Ler mais" : "Read more";

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#e8e8f0] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Header */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-14 text-center">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-6"
            style={{
              background: "#E8955A14",
              border: "1px solid #E8955A33",
              color: "#E8955A",
            }}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Blog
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

        {/* Posts grid */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {POSTS.map((post, i) => {
              const tagKey = post.tag[lang];
              const tagStyle = TAG_COLORS[tagKey] ?? {
                bg: "#E8955A14",
                text: "#E8955A",
                border: "#E8955A33",
              };

              return (
                <article
                  key={post.slug}
                  className="flex flex-col rounded-xl overflow-hidden card-hover"
                  style={{
                    background: "#111118",
                    border: "1px solid #1e1e2e",
                    animation: `fade-up 0.5s ease ${i * 0.08}s forwards`,
                    opacity: 0,
                  }}
                >
                  {/* Top accent bar */}
                  <div
                    className="h-0.5 w-full"
                    style={{
                      background:
                        i === 0
                          ? "linear-gradient(90deg, #D4603A, #E8955A)"
                          : "transparent",
                    }}
                  />

                  <div className="p-6 flex flex-col flex-1">
                    {/* Tag + date */}
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
                        style={{
                          background: tagStyle.bg,
                          color: tagStyle.text,
                          border: `1px solid ${tagStyle.border}`,
                        }}
                      >
                        <Tag className="w-3 h-3" />
                        {tagKey}
                      </span>
                      <span
                        className="flex items-center gap-1 text-xs"
                        style={{ color: "#555" }}
                      >
                        <Calendar className="w-3 h-3" />
                        {formatDate(post.date, lang)}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-base font-semibold mb-3 leading-snug">
                      {post.title[lang]}
                    </h2>

                    {/* Summary */}
                    <p
                      className="text-sm flex-1 leading-relaxed"
                      style={{ color: "#888" }}
                    >
                      {post.summary[lang]}
                    </p>

                    {/* Read more */}
                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium group"
                      style={{ color: "#E8955A" }}
                    >
                      {readMore}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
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
      `}</style>
    </div>
  );
}
