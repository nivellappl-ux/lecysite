import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { business } from "./content";
import { DarkOverlay } from "./DarkOverlay";
import { PhoneMockup } from "./PhoneMockup";
import { Reveal, WordReveal } from "./Reveal";

export function BusinessBand() {
  return (
    <section id="empresas" className="relative overflow-hidden bg-ink-950 pt-12 text-white lg:pt-[calc(72*var(--fx))]">
      <DarkOverlay />
      <div className="lp-container relative z-10 grid gap-10 lg:grid-cols-2 lg:items-center">
        <Reveal anim="fade-right" className="lg:pb-[calc(72*var(--fx))]">
          <WordReveal text={business.title} className="lp-h2 max-w-[560px] lg:max-w-[calc(480*var(--fx))] lg:text-[calc(36*var(--fx))]" />
          <p className="mt-4 max-w-[520px] text-white/90 lg:mt-[calc(14*var(--fx))] lg:max-w-[calc(440*var(--fx))] lg:text-[calc(15.84*var(--fx))] lg:leading-[1.9]">
            {business.lead}
          </p>
          <Link
            href={business.cta.href}
            className="lp-btn mt-6 border border-white/20 bg-ink-800 text-white hover:bg-ink-700 lg:mt-[calc(24*var(--fx))]"
          >
            {business.cta.label}
            <ArrowRight className="size-5 lg:size-[calc(14*var(--fx))]" aria-hidden="true" />
          </Link>
        </Reveal>
        {/* telemóvel encostado à base da banda: entra pelo fundo em vez de ficar cortado a meio */}
        <Reveal className="flex justify-center self-end lg:justify-end" delay={150}>
          <div className="relative h-[320px] w-[230px] overflow-hidden lg:h-[calc(330*var(--fx))] lg:w-[calc(250*var(--fx))]">
            <PhoneMockup variant="empresas" tone="dark" className="w-full" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
