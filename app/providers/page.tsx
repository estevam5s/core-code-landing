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
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />
      <main className="pt-14">
        <ProvidersPageContent />
      </main>
      <Footer />
    </div>
  );
}
