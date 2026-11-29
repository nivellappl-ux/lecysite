import Link from "next/link";
import type { CSSProperties } from "react";
import { impulso } from "./content";
import { Icon } from "./icons";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

// posições dos cartões flutuantes em desktop (como as "bolhas" da referência)
const positions = [
  "lg:absolute lg:top-[4%] lg:right-[4%]",
  "lg:absolute lg:top-[38%] lg:left-[0%]",
  "lg:absolute lg:bottom-[2%] lg:right-[10%]",
];

export function ImpulsoSection() {
  return (
    <section id="impulso" className="lp-section overflow-hidden">
      <div className="lp-container">
        <Reveal anim="zoom-in">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-silver-100 via-mist-50 to-silver-200 px-5 py-10 lg:rounded-[calc(24*var(--fx))] lg:px-[calc(64*var(--fx))] lg:py-[calc(72*var(--fx))]">
            <div className="lp-glow top-1/3 right-1/4 h-72 w-72 bg-glow-graphite/20" />
            <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-[calc(32*var(--fx))]">
              <div>
                <h2 className="lp-h2 flex items-start gap-2 text-ink-950">
                  {impulso.title}
                  <span className="mt-2 rounded bg-ink-950 px-2 py-0.5 text-[10px] leading-4 font-semibold tracking-wide text-white uppercase lg:mt-[calc(8*var(--fx))] lg:px-[calc(7*var(--fx))] lg:text-[calc(10*var(--fx))] lg:leading-[1.6]">
                    {impulso.badge}
                  </span>
                </h2>
                <p className="lp-lead mt-3 text-steel-600 lg:mt-[calc(12*var(--fx))] lg:max-w-[calc(360*var(--fx))]">
                  {impulso.lead}
                </p>
                <Link
                  href={impulso.cta.href}
                  className="lp-btn mt-6 bg-ink-950 text-white hover:bg-ink-800 lg:mt-[calc(24*var(--fx))]"
                >
                  {impulso.cta.label}
                </Link>
                <p className="mt-5 text-xs text-steel-500 lg:mt-[calc(18*var(--fx))] lg:max-w-[calc(330*var(--fx))] lg:text-[calc(9.5*var(--fx))]">
                  {impulso.note}
                </p>
              </div>

              <ul className="relative grid gap-4 lg:block lg:min-h-[calc(330*var(--fx))]">
                {impulso.goals.map((g, i) => (
                  <Reveal
                    as="li"
                    key={g.title}
                    delay={200 + i * 200}
                    className={cn(
                      "rounded-2xl bg-white p-5 lp-shadow-md lg:w-[calc(330*var(--fx))] lg:rounded-[calc(14*var(--fx))] lg:p-[calc(18*var(--fx))]",
                      positions[i],
                    )}
                  >
                    <div className="flex items-center gap-3 lg:gap-[calc(12*var(--fx))]">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink-950 text-white lg:size-[calc(38*var(--fx))]">
                        <Icon name={g.icon} className="size-5 lg:size-[calc(17*var(--fx))]" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-ink-950 lg:text-[calc(14*var(--fx))]">{g.title}</div>
                        <div className="text-xs text-steel-500 lg:text-[calc(10*var(--fx))]">{g.goal}</div>
                      </div>
                      <span className="text-sm font-bold text-ink-950 lg:text-[calc(13*var(--fx))]">{g.progress}%</span>
                    </div>
                    <div
                      className="mt-4 h-2 overflow-hidden rounded-full bg-silver-200 lg:mt-[calc(14*var(--fx))] lg:h-[calc(7*var(--fx))]"
                      role="progressbar"
                      aria-label={`Progresso: ${g.title}`}
                      aria-valuenow={g.progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="lp-progress-bar h-full rounded-full bg-gradient-to-r from-ink-700 to-ink-950"
                        style={{ "--lp-progress": `${g.progress}%` } as CSSProperties}
                      />
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
