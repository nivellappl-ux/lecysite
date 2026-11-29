"use client";

import Link from "next/link";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { solutions, type SolutionCard } from "./content";
import { Icon } from "./icons";
import { Reveal, WordReveal } from "./Reveal";
import { cn } from "@/lib/utils";

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

function BentoCard({ card, expanded, onActivate }: { card: SolutionCard; expanded: boolean; onActivate: () => void }) {
  return (
    <article
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={cn(
        "group relative flex h-[380px] w-[80%] shrink-0 snap-start flex-col overflow-hidden rounded-[9px] bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 p-6 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] ring-1 ring-white/10 transition-[flex-grow,background-color] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]",
        "lg:h-[calc(240*var(--fx))] lg:w-auto lg:min-w-0 lg:basis-0 lg:rounded-[calc(9*var(--fx))] lg:p-[calc(18*var(--fx))]",
        expanded ? "lg:grow-[2.1]" : "lg:grow",
      )}
    >
      <div className="lp-glow -bottom-16 left-1/3 h-32 w-40 bg-glow-silver/30 lg:h-[calc(110*var(--fx))] lg:w-[calc(140*var(--fx))]" />
      <h3 className="relative text-3xl font-semibold lg:text-[calc(20*var(--fx))]">{card.title}</h3>
      <p
        className={cn(
          "relative mt-4 max-w-[340px] text-lg leading-snug text-white/90 lg:mt-[calc(10*var(--fx))] lg:max-w-[calc(280*var(--fx))] lg:text-[calc(12*var(--fx))] lg:leading-[1.5]",
          !expanded && "lg:line-clamp-2",
        )}
      >
        {card.text}
      </p>
      {card.cta && (
        <Link
          href="/#contactos"
          tabIndex={0}
          className={cn(
            "lp-btn relative mt-8 self-start bg-white text-ink-950 hover:bg-silver-200 lg:mt-[calc(16*var(--fx))] lg:py-[calc(6*var(--fx))]",
            expanded ? "lg:opacity-100" : "lg:pointer-events-none lg:opacity-0",
            "transition-opacity duration-300",
          )}
        >
          {card.cta}
          <span className="sr-only"> sobre {card.title}</span>
          <ArrowRight className="size-5 lg:size-[calc(12*var(--fx))]" aria-hidden="true" />
        </Link>
      )}
      <span className="absolute right-6 bottom-6 grid size-16 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10 lg:right-[calc(16*var(--fx))] lg:bottom-[calc(16*var(--fx))] lg:size-[calc(48*var(--fx))] lg:rounded-[calc(10*var(--fx))]">
        <Icon name={card.icon} className="size-8 text-white/35 lg:size-[calc(24*var(--fx))]" />
      </span>
    </article>
  );
}

export function SolutionsSection() {
  const [tab, setTab] = useState(solutions.tabs[0].id);
  const current = solutions.tabs.find((t) => t.id === tab) ?? solutions.tabs[0];
  const perRow = current.cards.length > 6 ? 4 : 3;
  const rows = chunk<SolutionCard>(current.cards, perRow);
  // por defeito: 1.º cartão expandido na linha 1, 2.º na linha 2 (como na referência)
  const [activeByRow, setActiveByRow] = useState<Record<string, number>>({});

  return (
    <section id="solucoes" className="py-12 lg:pt-[calc(120*var(--fx))] lg:pb-[calc(72*var(--fx))]">
      <div className="lp-container">
        <Reveal anim="fade-right" className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <WordReveal text={solutions.title} className="lp-h2 text-ink-950" />
          <div role="tablist" aria-label="Tipo de solução" className="inline-flex self-start rounded-full bg-silver-100 p-1 lg:p-[calc(4*var(--fx))]">
            {solutions.tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={t.id === tab}
                aria-controls="solucoes-painel"
                onClick={() => setTab(t.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-300 lg:px-[calc(16*var(--fx))] lg:py-[calc(8*var(--fx))] lg:text-[calc(12*var(--fx))]",
                  t.id === tab ? "bg-ink-950 text-white" : "text-steel-600 hover:text-ink-950",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div
          id="solucoes-painel"
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          key={tab}
          className="animate-in fade-in mt-8 duration-500 lg:mt-[calc(40*var(--fx))]"
        >
          {/* mobile: carrossel com snap · desktop: linhas bento */}
          <div className="lp-no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 lg:mx-0 lg:block lg:space-y-[calc(14*var(--fx))] lg:overflow-visible lg:px-0">
            {rows.map((row, r) => {
              const key = `${tab}-${r}`;
              const active = activeByRow[key] ?? (r % 2 === 0 ? 0 : 1);
              return (
                <div key={key} className="contents lg:flex lg:gap-[calc(14*var(--fx))]">
                  {row.map((card, i) => (
                    <BentoCard
                      key={card.title}
                      card={card}
                      expanded={i === active}
                      onActivate={() => setActiveByRow((s) => ({ ...s, [key]: i }))}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 lg:mt-[calc(36*var(--fx))] lg:text-center">
          <Link href={solutions.more.href} className="lp-btn bg-ink-950 text-white hover:bg-ink-800">
            {solutions.more.label}
            <ArrowRight className="size-5 lg:size-[calc(14*var(--fx))]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
