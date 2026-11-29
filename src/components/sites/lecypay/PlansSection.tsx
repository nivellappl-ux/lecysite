"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { plans, type MockupVariant } from "./content";
import { Icon } from "./icons";
import { PhoneMockup } from "./PhoneMockup";
import { Reveal } from "./Reveal";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

export function PlansSection() {
  const [active, setActive] = useState<MockupVariant>(plans.items[0].id);
  const touch = useMediaQuery("(pointer: coarse)");
  const step = (delta: 1 | -1) => {
    const n = plans.items.length;
    const i = plans.items.findIndex((p) => p.id === active);
    setActive(plans.items[(i + delta + n) % n].id);
  };

  return (
    <section className="overflow-hidden pt-0 pb-12 lg:pt-[calc(64*var(--fx))] lg:pb-[calc(48*var(--fx))]">
      <div className="lp-container">
        <div className="grid gap-4 pt-12 lg:grid-cols-2 lg:items-start lg:gap-[calc(40*var(--fx))] lg:pt-0">
          <Reveal anim="fade-right">
            <h2 className="lp-h2 text-ink-950">
              {plans.title[0]}
              <br className="hidden lg:block" /> {plans.title[1]}
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="lp-lead text-steel-600">{plans.lead}</p>
          </Reveal>
        </div>

        <Reveal anim="zoom-in" className="mt-8 lg:mt-[calc(48*var(--fx))]">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-silver-100 via-white to-silver-200 p-4 lg:rounded-[calc(24*var(--fx))] lg:px-[calc(60*var(--fx))] lg:py-[calc(56*var(--fx))]">
            <div className="lp-glow -right-20 -bottom-24 h-80 w-96 bg-glow-graphite/25" />
            <div className="relative grid gap-6 lg:grid-cols-[0.85fr_1fr] lg:items-center lg:gap-[calc(40*var(--fx))]">
              <ul className="grid gap-3 lg:gap-[calc(12*var(--fx))]" role="tablist" aria-label="Áreas Lecy Pay">
                {plans.items.map((p, i) => {
                  const on = p.id === active;
                  return (
                    <li key={p.id}>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={on}
                        onMouseEnter={() => setActive(p.id)}
                        onFocus={() => setActive(p.id)}
                        onClick={() => setActive(p.id)}
                        className={cn(
                          "flex w-full items-center gap-4 rounded-[9px] border bg-white px-[18px] py-6 text-left transition-[border-color,box-shadow] duration-300 lg:gap-[calc(14*var(--fx))] lg:rounded-[calc(9*var(--fx))] lg:px-[calc(18*var(--fx))] lg:py-[calc(24*var(--fx))]",
                          on ? "border-ink-950/40 lp-shadow-md" : "border-transparent lp-shadow-sm hover:border-silver-200",
                        )}
                      >
                        <span className="grid size-12 shrink-0 place-items-center rounded-[7px] bg-ink-950 text-white lg:size-[calc(42*var(--fx))]">
                          <Icon name={p.icon} className="size-6 lg:size-[calc(20*var(--fx))]" />
                        </span>
                        <span>
                          <span className="block text-lg font-bold text-ink-950 lg:text-[calc(16*var(--fx))]">{p.title}</span>
                          <span className="block text-sm text-steel-500 lg:text-[calc(11*var(--fx))]">{p.text}</span>
                        </span>
                        {/* marcador numérico discreto (skill number-details) */}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "ml-auto self-start text-xs font-semibold tracking-widest tabular-nums transition-colors lg:text-[calc(10*var(--fx))]",
                            on ? "text-ink-950" : "text-steel-300",
                          )}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <motion.div
                // Swipe no telemóvel (trazido do legacy-payment): um gesto rápido chega, não é preciso arrastar até um limite.
                drag={touch ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                dragDirectionLock
                onDragEnd={(_, info) => {
                  const flick = Math.abs(info.velocity.x) > 350;
                  if (info.offset.x < -60 || (flick && info.velocity.x < 0)) step(1);
                  else if (info.offset.x > 60 || (flick && info.velocity.x > 0)) step(-1);
                }}
                className="relative grid h-[460px] touch-pan-y place-items-center lg:h-[calc(470*var(--fx))]"
              >
                {/* cartão decorativo atrás do telemóvel */}
                <div className="absolute top-[8%] right-[2%] hidden w-[58%] rounded-2xl bg-ink-950 p-5 text-white shadow-2xl sm:block lg:rounded-[calc(14*var(--fx))] lg:p-[calc(18*var(--fx))]">
                  <div className="text-xs text-steel-300 lg:text-[calc(10*var(--fx))]">Resumo</div>
                  <div className="mt-3 flex h-24 items-end gap-1.5 lg:h-[calc(90*var(--fx))]">
                    {[40, 65, 50, 80, 60, 95, 70, 85].map((h, i) => (
                      <span key={i} className="flex-1 rounded-t bg-gradient-to-t from-steel-500 to-silver-200" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
                {plans.items.map((p) => (
                  <div
                    key={p.id}
                    aria-hidden={p.id !== active}
                    className={cn(
                      "absolute left-[8%] w-[200px] transition-all duration-500 lg:left-[10%] lg:w-[calc(210*var(--fx))]",
                      p.id === active ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                    )}
                  >
                    <PhoneMockup variant={p.id} />
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
