import { AppSection } from "@/components/sites/lecypay/AppSection";
import { BusinessBand } from "@/components/sites/lecypay/BusinessBand";
import { FinalCta } from "@/components/sites/lecypay/FinalCta";
import { Footer } from "@/components/sites/lecypay/Footer";
import { Header } from "@/components/sites/lecypay/Header";
import { Hero } from "@/components/sites/lecypay/Hero";
import { ImpulsoSection } from "@/components/sites/lecypay/ImpulsoSection";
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
        <WhySection />
        <PlansSection />
        <SolutionsSection />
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
