"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Ban, CreditCard, Hourglass, ShieldAlert, type LucideIcon } from "lucide-react";
import { brand, pain } from "./content";
import { DarkOverlay } from "./DarkOverlay";
import { Logo } from "./Logo";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

/*
 * Narrativa ao scroll (desktop, secção "presa") — trazida do projeto legacy-payment:
 * 0.05–0.55  as palavras acendem uma a uma; os cartões entram com parallax
 * 0.70–0.90  o título apaga-se e os 4 problemas convergem para o centro
 * 0.86–0.98  no lugar deles aparece o Lecy Pay (problema → solução)
 * No mobile os cartões ficam empilhados e não há convergência.
 */
const positions = [
  { className: "lg:left-[3%] lg:top-[12%]", rotate: -6, from: 120, dir: [1, 1] },
  { className: "lg:right-[3%] lg:top-[16%]", rotate: 5, from: 160, dir: [-1, 1] },
  { className: "lg:left-[6%] lg:bottom-[10%]", rotate: 4, from: 200, dir: [1, -1] },
  { className: "lg:right-[5%] lg:bottom-[8%]", rotate: -5, from: 240, dir: [-1, -1] },
] as const;

const icons: Record<(typeof pain.cards)[number]["icon"], LucideIcon> = {
  ban: Ban,
  cardOff: CreditCard,
  shieldAlert: ShieldAlert,
  hourglass: Hourglass,
};

export function PainSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const converge = desktop && !reduce;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const words = pain.title.split(" ");

  const titleOpacity = useTransform(scrollYProgress, [0.7, 0.82], [1, 0]);
  const titleScale = useTransform(scrollYProgress, [0.7, 0.82], [1, 0.94]);
  const logoOpacity = useTransform(scrollYProgress, [0.86, 0.96], [0, 1]);
  const logoScale = useTransform(scrollYProgress, [0.86, 0.98], [0.9, 1]);
  const logoBlur = useTransform(scrollYProgress, [0.86, 0.96], ["blur(8px)", "blur(0px)"]);

  return (
    <section ref={ref} aria-labelledby="dor-titulo" className="relative bg-white lg:h-[260vh]">
      <div
        data-glow
        className="relative overflow-hidden bg-ink-950 lg:sticky lg:top-0 lg:h-screen"
      >
        <DarkOverlay className="opacity-70" />
        <div className="lp-container relative flex h-full flex-col items-center justify-center py-20 lg:py-0">
          <motion.h2
            id="dor-titulo"
            style={converge ? { opacity: titleOpacity, scale: titleScale } : undefined}
            className="lp-h2 relative z-10 max-w-[16ch] text-center text-white lg:max-w-[18ch]"
          >
            {words.map((w, i) => (
              <Word
                key={i}
                progress={scrollYProgress}
                range={[0.05 + (i / words.length) * 0.5, 0.05 + ((i + 1) / words.length) * 0.5]}
                reduce={reduce}
              >
                {w}
              </Word>
            ))}
          </motion.h2>

          <ul className="mt-12 grid w-full max-w-md gap-4 sm:max-w-2xl sm:grid-cols-2 lg:contents">
            {pain.cards.map((card, i) => (
              <PainCard key={card.title} index={i} card={card} progress={scrollYProgress} reduce={reduce} converge={converge} />
            ))}
          </ul>

          {converge ? (
            <motion.div
              aria-hidden
              style={{ opacity: logoOpacity, scale: logoScale, filter: logoBlur }}
              className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-5 text-center"
            >
              <span className="rounded-[28px] bg-white/[0.06] px-8 py-6 shadow-[0_0_80px_-10px_rgba(220,224,232,0.35)] ring-1 ring-white/15 ring-inset backdrop-blur-md">
                <Logo className="w-[220px] lg:w-[calc(220*var(--fx))]" />
              </span>
              <p className="max-w-[22ch] text-[28px] leading-tight font-bold text-white lg:text-[calc(30*var(--fx))]">
                {brand.name} <span className="text-steel-300">{pain.solution}</span>
              </p>
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
  reduce,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  reduce: boolean;
}) {
  const opacity = useTransform(progress, range, [0.25, 1]);
  return (
    <>
      <motion.span style={{ opacity: reduce ? 1 : opacity }} className="inline-block">
        {children}
      </motion.span>{" "}
    </>
  );
}

function PainCard({
  card,
  index,
  progress,
  reduce,
  converge,
}: {
  card: (typeof pain.cards)[number];
  index: number;
  progress: MotionValue<number>;
  reduce: boolean;
  converge: boolean;
}) {
  const pos = positions[index];
  const [dx, dy] = pos.dir;
  // Parallax de entrada e, no fim, convergência para o centro.
  const y = useTransform(progress, [0, 0.55, 0.72, 0.9], [pos.from, 0, 0, converge ? dy * 200 : 0]);
  const x = useTransform(progress, [0.72, 0.9], [0, converge ? dx * 380 : 0]);
  const scale = useTransform(progress, [0.72, 0.9], [1, converge ? 0.55 : 1]);
  const opacity = useTransform(progress, [0.8, 0.9], [1, converge ? 0 : 1]);
  const rotate = useTransform(progress, [0, 0.55, 0.72, 0.9], [pos.rotate * 2, pos.rotate, pos.rotate, converge ? 0 : pos.rotate]);
  const Icon = icons[card.icon];

  return (
    <motion.li
      // No mobile (ou com movimento reduzido) os cartões ficam quietos e empilhados.
      style={reduce || !converge ? { rotate: pos.rotate } : { x, y, rotate, scale, opacity }}
      className={cn("lg:absolute lg:w-[300px]", pos.className)}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: index * 0.08 }}
        className="rounded-[24px] bg-white p-5 text-ink-950 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.75)] ring-1 ring-white/10"
      >
        <span className="grid size-11 place-items-center rounded-full bg-ink-950 text-white">
          <Icon className="size-5" aria-hidden />
        </span>
        <h3 className="mt-4 text-lg leading-tight font-bold tracking-tight">{card.title}</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-steel-500">{card.text}</p>
      </motion.div>
    </motion.li>
  );
}
