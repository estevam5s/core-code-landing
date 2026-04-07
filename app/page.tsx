import { HeroSection } from "./_sections/HeroSection";
import { FeaturesSection } from "./_sections/FeaturesSection";
import { HowItWorksSection } from "./_sections/HowItWorksSection";
import { ProvidersSection } from "./_sections/ProvidersSection";
import { VscodeSection } from "./_sections/VscodeSection";
import { TestimonialsSection } from "./_sections/TestimonialsSection";
import { PricingSection } from "./_sections/PricingSection";
import { CtaSection } from "./_sections/CtaSection";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-radial-gradient min-h-screen">
      <Navbar />
      <main className="pt-14">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <ProvidersSection />
        <VscodeSection />
        <TestimonialsSection />
        <PricingSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
