import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { finalCta } from "./content";
import { DarkOverlay } from "./DarkOverlay";
import { Reveal, WordReveal } from "./Reveal";

/** Chamada final antes do footer (skill landing-page: repetir a ação principal no fim). */
export function FinalCta() {
  return (
    <section aria-label={finalCta.title} className="pb-12 lg:pb-[calc(120*var(--fx))]">
      <div className="lp-container">
        <Reveal anim="zoom-in">
          <div data-glow className="lp-edge-dark relative overflow-hidden rounded-3xl px-6 py-10 text-white [--lp-edge-fill:var(--lp-ink-950)] lg:rounded-[calc(24*var(--fx))] lg:px-[calc(64*var(--fx))] lg:py-[calc(64*var(--fx))]">
            <DarkOverlay flip />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-[calc(48*var(--fx))]">
              <div className="max-w-[560px] lg:max-w-[calc(560*var(--fx))]">
                <WordReveal
                  text={finalCta.title}
                  className="lp-h2 lg:text-[calc(40*var(--fx))]"
                />
                <p className="lp-lead mt-4 text-white/80 lg:mt-[calc(14*var(--fx))]">{finalCta.lead}</p>
              </div>
              <div className="flex flex-wrap items-center gap-6 lg:shrink-0 lg:gap-[calc(20*var(--fx))]">
                <Link href={finalCta.primary.href} className="lp-btn lp-btn-lg bg-white text-ink-950 hover:bg-silver-200">
                  {finalCta.primary.label}
                </Link>
                <Link href={finalCta.secondary.href} className="lp-btn lp-btn-lg px-0 text-white hover:text-white/80 lg:px-0">
                  {finalCta.secondary.label}
                  <ArrowRight className="size-5 lg:size-[calc(16*var(--fx))]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
