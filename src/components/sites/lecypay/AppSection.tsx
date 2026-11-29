import { app } from "./content";
import { DarkOverlay } from "./DarkOverlay";
import { Icon } from "./icons";
import { PhoneMockup } from "./PhoneMockup";
import { Reveal, WordReveal } from "./Reveal";
import { StoreButton } from "./StoreButton";

export function AppSection() {
  return (
    <section
      id="app"
      data-glow
      className="relative overflow-hidden bg-[linear-gradient(110deg,var(--lp-ink-950)_20%,var(--lp-ink-800)_70%,var(--lp-ink-700))] pt-12 text-white lg:pt-[calc(120*var(--fx))]"
    >
      <DarkOverlay flip />
      <div className="lp-container relative z-10 grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-[calc(60*var(--fx))]">
        <Reveal className="order-2 flex justify-center lg:order-1">
          <div className="relative h-[380px] w-[240px] overflow-hidden lg:h-[calc(420*var(--fx))] lg:w-[calc(290*var(--fx))]">
            <PhoneMockup variant="pessoal" className="w-full" />
          </div>
        </Reveal>
        <Reveal className="order-1 lg:order-2 lg:pb-[calc(90*var(--fx))]" anim="fade-right" delay={150}>
          <WordReveal text={app.title} className="lp-h2" />
          <p className="lp-lead mt-4 max-w-[520px] text-white/90 lg:mt-[calc(14*var(--fx))] lg:max-w-[calc(420*var(--fx))]">
            {app.lead}
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-[calc(24*var(--fx))] lg:gap-[calc(10*var(--fx))]">
            {app.features.map((f) => (
              <li
                key={f.label}
                className="flex items-center gap-3 text-sm text-white/90 lg:gap-[calc(10*var(--fx))] lg:text-[calc(12*var(--fx))]"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 lg:size-[calc(28*var(--fx))] lg:rounded-[calc(7*var(--fx))]">
                  <Icon name={f.icon} className="size-4 lg:size-[calc(14*var(--fx))]" />
                </span>
                {f.label}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-[calc(28*var(--fx))] lg:gap-[calc(12*var(--fx))]">
            {app.stores.map((s) => (
              <StoreButton key={s.label} {...s} />
            ))}
            <span className="grid size-[76px] place-items-center rounded-md border border-dashed border-white/40 p-1 text-center text-[10px] leading-tight text-white/70 lg:size-[calc(64*var(--fx))] lg:text-[calc(8*var(--fx))]">
              {app.qrNote}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
