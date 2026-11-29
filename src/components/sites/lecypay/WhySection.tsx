import { why } from "./content";
import { Icon } from "./icons";
import { Reveal, WordReveal } from "./Reveal";

export function WhySection() {
  return (
    <section id="sobre" className="lp-section relative overflow-hidden bg-mist-50">
      <div className="lp-glow -bottom-40 -left-40 h-[360px] w-[460px] bg-glow-silver/40" />
      <div className="lp-container relative z-10 lg:!px-[14vw]">
        <Reveal anim="fade-right">
          <WordReveal text={why.title} className="lp-h2 text-ink-950" />
          <p className="lp-lead mt-3 text-steel-600 lg:mt-[calc(12*var(--fx))]">{why.lead}</p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[calc(40*var(--fx))] lg:grid-cols-4 lg:gap-[calc(14*var(--fx))]">
          {why.cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 100}>
              <article className="h-full rounded-[9px] bg-white p-6 lp-shadow-sm transition-[box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:lp-shadow-md lg:rounded-[calc(9*var(--fx))] lg:p-[calc(18*var(--fx))]">
                <span className="grid size-14 place-items-center rounded-[9px] bg-gradient-to-b from-silver-100 to-white ring-1 ring-silver-200 lg:size-[calc(40*var(--fx))] lg:rounded-[calc(7*var(--fx))]">
                  <Icon name={c.icon} className="size-6 text-ink-950 lg:size-[calc(18*var(--fx))]" />
                </span>
                <h3 className="lp-card-title mt-6 text-ink-950 lg:mt-[calc(18*var(--fx))]">{c.title}</h3>
                <p className="lp-card-text mt-2 text-steel-500 lg:mt-[calc(6*var(--fx))]">{c.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
