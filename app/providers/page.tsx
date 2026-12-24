import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";
import { ProvidersPageContent } from "./_components/ProvidersPageContent";

export const metadata: Metadata = {
  title: "Providers de IA — CoreCode",
  description:
    "Todos os providers de IA suportados pelo CoreCode: Groq (gratuito), OpenAI GPT-4, Google Gemini, Anthropic Claude, Mistral, DeepSeek, Ollama local e mais de 348 modelos via OpenRouter.",
  keywords: [
    "Groq API CLI", "OpenAI CLI", "Gemini CLI", "Anthropic Claude CLI",
    "Ollama CLI", "Mistral CLI", "DeepSeek CLI", "OpenRouter CLI",
    "348 modelos IA", "LLM CLI providers",
  ],
  openGraph: {
    title: "348+ Modelos de IA — CoreCode Providers",
    description: "Groq, OpenAI, Gemini, Anthropic, Mistral, Ollama e 348 modelos via OpenRouter.",
    images: [{ url: "/og?title=348%2B+Modelos+de+IA&sub=Groq+%C2%B7+OpenAI+%C2%B7+Gemini+%C2%B7+Anthropic+%C2%B7+Ollama", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "348+ Modelos de IA — CoreCode",
    images: ["/og?title=348%2B+Modelos+de+IA&sub=Groq+%C2%B7+OpenAI+%C2%B7+Gemini+%C2%B7+Anthropic"],
  },
};

export default function ProvidersPage() {
  return (
    <div className="bg-[#0a0a0f] min-h-screen flex flex-col">
      <Navbar />

      {/* Page header */}
      <div className="relative pt-28 pb-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] rounded-full bg-[#E8955A04] blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none" />
      </div>

      <main className="flex-1">
        <ProvidersPageContent />
      </main>

      <Footer />
    </div>
  );
}
