"use client";

import Link from "next/link";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { ctas, hero } from "./content";
import { DarkOverlay } from "./DarkOverlay";
import { PhoneMockup } from "./PhoneMockup";
import { WordReveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = hero.slides.length;

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, hero.intervalMs);
    return () => window.clearInterval(id);
  }, [paused, count]);

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Destaques Lecy Pay"
      className="relative overflow-hidden bg-ink-950 text-white lg:h-[calc(720*var(--fx))]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* glows (substituem a fotografia/fundo da referência) */}
      <DarkOverlay />

      <div className="lp-container relative z-10 grid h-full pt-[130px] lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pt-[calc(107*var(--fx))]">
        <div className="relative lg:pl-[calc(70*var(--fx))]">
          <div className="grid">
            {hero.slides.map((s, i) => (
              <div
                key={s.title}
                aria-hidden={i !== index}
                className={cn(
                  "col-start-1 row-start-1 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]",
                  i === index ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
                )}
              >
                {/* só o 1.º slide é o h1 da página; os restantes são parágrafos com o mesmo estilo */}
                <WordReveal
                  as={i === 0 ? "h1" : "p"}
                  text={s.title}
                  active={i === index}
                  className="lp-h1 max-w-[600px] lg:max-w-[calc(600*var(--fx))]"
                />
                <p className="lp-sub mt-3 text-white/90 lg:mt-[calc(12*var(--fx))]">{s.subtitle}</p>
              </div>
            ))}
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-4 lg:mt-[calc(32*var(--fx))] lg:max-w-[calc(520*var(--fx))] lg:gap-[calc(24*var(--fx))]">
            {hero.highlights.map((h) => (
              <div key={h.value}>
                <dt className="text-xl font-bold lg:text-[calc(18*var(--fx))]">{h.value}</dt>
                <dd className="mt-1 text-sm text-white/85 lg:text-[calc(12*var(--fx))]">{h.label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-6 lg:mt-[calc(36*var(--fx))] lg:gap-[calc(20*var(--fx))]">
            <Link href={ctas.createAccount.href} className="lp-btn lp-btn-lg bg-white text-ink-950 hover:bg-silver-200">
              {ctas.createAccount.label}
            </Link>
            <Link href={ctas.downloadApp.href} className="lp-btn lp-btn-lg px-0 text-white hover:text-white/80 lg:px-0">
              {ctas.downloadApp.label}
              <ArrowRight className="size-5 lg:size-[calc(16*var(--fx))]" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-6 max-w-[560px] text-xs font-semibold text-white/80 lg:mt-[calc(24*var(--fx))] lg:max-w-[calc(520*var(--fx))] lg:text-[calc(9.5*var(--fx))]">
            {hero.footnote}
          </p>

          <div className="mt-6 flex gap-2 lg:mt-[calc(20*var(--fx))]" role="tablist" aria-label="Escolher destaque">
            {hero.slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Destaque ${i + 1}`}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-500",
                  i === index ? "w-8 bg-white" : "w-3 bg-white/35 hover:bg-white/60",
                )}
              />
            ))}
          </div>
        </div>

        {/* mockup (substitui a pessoa recortada da referência) */}
        <div className="relative mt-12 flex h-[440px] justify-center lg:mt-0 lg:h-full lg:items-end">
          {hero.slides.map((s, i) => (
            <div
              key={s.mockup}
              aria-hidden={i !== index}
              className={cn(
                "absolute bottom-[-120px] left-1/2 w-[260px] -translate-x-1/2 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] lg:right-[calc(20*var(--fx))] lg:bottom-[calc(-90*var(--fx))] lg:left-auto lg:w-[calc(320*var(--fx))] lg:translate-x-0",
                i === index ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
              )}
            >
              <PhoneMockup variant={s.mockup} tone="light" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
