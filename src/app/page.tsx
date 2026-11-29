import { AppSection } from "@/components/sites/lecypay/AppSection";
import { BusinessBand } from "@/components/sites/lecypay/BusinessBand";
import { FeeCalculator } from "@/components/sites/lecypay/FeeCalculator";
import { FinalCta } from "@/components/sites/lecypay/FinalCta";
import { Footer } from "@/components/sites/lecypay/Footer";
import { Header } from "@/components/sites/lecypay/Header";
import { Hero } from "@/components/sites/lecypay/Hero";
import { ImpulsoSection } from "@/components/sites/lecypay/ImpulsoSection";
import { PainSection } from "@/components/sites/lecypay/PainSection";
import { PlansSection } from "@/components/sites/lecypay/PlansSection";
import { SolutionsSection } from "@/components/sites/lecypay/SolutionsSection";
import { TrustSection } from "@/components/sites/lecypay/TrustSection";
import { WhySection } from "@/components/sites/lecypay/WhySection";

export default function Home() {
  return (
    <>
      <Header />
      <main id="topo">
        <Hero />
        <PainSection />
        <WhySection />
        <PlansSection />
        <SolutionsSection />
        <FeeCalculator />
        <AppSection />
        <ImpulsoSection />
        <BusinessBand />
        <TrustSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
