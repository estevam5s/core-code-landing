import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";
import { PricingPageContent } from "./_components/PricingPageContent";

export const metadata: Metadata = {
  title: "Pricing — CoreCode",
  description: "CoreCode pricing plans. Start free with Groq and Ollama, upgrade to Pro for all providers.",
};

export default function PricingPage() {
  return (
    <div className="bg-[#0a0a0f] min-h-screen">
      <Navbar />
      <main className="pt-14">
        <PricingPageContent />
      </main>
      <Footer />
    </div>
  );
}
