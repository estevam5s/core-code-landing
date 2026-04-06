import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";
import { ProvidersPageContent } from "./_components/ProvidersPageContent";

export const metadata: Metadata = {
  title: "Providers — CoreCode",
  description: "Detailed information about every AI provider supported by CoreCode: Groq, OpenAI, Gemini, Anthropic, Ollama, and more.",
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
