import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";
import { PricingPageContent } from "./_components/PricingPageContent";

export const metadata: Metadata = {
  title: "Preços — CoreCode",
  description:
    "CoreCode é 100% gratuito e open source. Instale via npm ou curl gratuitamente. Sem planos pagos, sem lock-in. Licença MIT.",
  openGraph: {
    title: "Preços — CoreCode é gratuito",
    description: "100% gratuito, open source, MIT. Instale agora via npm ou curl.",
    images: [{ url: "/og?title=Gratuito+para+sempre&sub=Open+source+%C2%B7+MIT+License+%C2%B7+Zero+lock-in", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Preços — CoreCode é gratuito",
    images: ["/og?title=Gratuito+para+sempre&sub=Open+source+%C2%B7+MIT+License"],
  },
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
