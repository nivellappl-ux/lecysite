import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { business } from "./content";
import { DarkOverlay } from "./DarkOverlay";
import { MiniDashboard } from "./MiniDashboard";
import { Reveal, WordReveal } from "./Reveal";

export function BusinessBand() {
  return (
    <section
      id="empresas"
      data-glow
      className="relative overflow-hidden bg-ink-950 py-12 text-white lg:py-[calc(72*var(--fx))]"
    >
      <DarkOverlay />
      <div className="lp-container relative z-10 grid gap-10 lg:grid-cols-2 lg:items-center">
        <Reveal anim="fade-right">
          <WordReveal text={business.title} className="lp-h2 max-w-[560px] lg:max-w-[calc(480*var(--fx))] lg:text-[calc(36*var(--fx))]" />
          <p className="mt-4 max-w-[520px] text-white/90 lg:mt-[calc(14*var(--fx))] lg:max-w-[calc(440*var(--fx))] lg:text-[calc(15.84*var(--fx))] lg:leading-[1.9]">
            {business.lead}
          </p>
          <Link
            href={business.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="lp-btn mt-6 border border-white/20 bg-ink-800 text-white hover:bg-ink-700 lg:mt-[calc(24*var(--fx))]"
          >
            {business.cta.label}
            <ArrowRight className="size-5 lg:size-[calc(14*var(--fx))]" aria-hidden="true" />
          </Link>
        </Reveal>
        {/* mini dashboard ao vivo (trazido do legacy-payment) */}
        <Reveal className="flex justify-center lg:justify-end" delay={150}>
          <MiniDashboard />
        </Reveal>
      </div>
    </section>
  );
}
