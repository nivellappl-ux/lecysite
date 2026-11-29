"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { miniDashboard as m } from "./content";
import { EASE_OUT, viewportOnce } from "@/lib/motion";

/**
 * Mini dashboard no estilo da app Lecy Pay (trazido do projeto legacy-payment):
 * cartão preto, rótulo em maiúsculas, total grande e fino, variação em lima,
 * gráfico que se desenha e transações a entrar.
 */
export function MiniDashboard() {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => {
      if (!document.hidden) setTick((v) => v + 1);
    }, 2400);
    return () => clearInterval(t);
  }, [reduce]);

  const { line, area } = useMemo(() => {
    const W = 280;
    const H = 84;
    const max = Math.max(...m.series);
    const pts = m.series.map((v, i) => [(i / (m.series.length - 1)) * W, H - (v / max) * (H - 8) - 4] as const);
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i];
      const [x1, y1] = pts[i + 1];
      const cx = (x0 + x1) / 2;
      d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
    }
    return { line: d, area: `${d} L${W},${H} L0,${H} Z` };
  }, []);

  // As 3 transações mais recentes; uma nova entra pelo topo a cada tick.
  const rows = [0, 1, 2].map((o) => {
    const idx = (((tick - o) % m.rows.length) + m.rows.length) % m.rows.length;
    return { key: tick - o, ...m.rows[idx] };
  });

  return (
    <div
      className="rim relative w-full max-w-[340px] self-center overflow-hidden rounded-[12px] bg-black p-4 text-white shadow-[0_30px_60px_-24px_rgba(0,0,0,0.75)] lg:max-w-[calc(360*var(--fx))]"
      aria-hidden
    >
      <div className="flex items-center justify-between">
        <span className="text-[10.5px] font-semibold tracking-[0.06em] text-white/55 uppercase">{m.title}</span>
        <span className="font-mono text-[11.5px] font-semibold text-lime">{m.change}</span>
      </div>
      <p className="mt-1 text-[28px] leading-none font-extralight tracking-[-0.04em] tabular-nums">{m.total}</p>

      <svg viewBox="0 0 280 84" className="mt-3 h-[84px] w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="md-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6d7dff" stopOpacity="0.45" />
            <stop offset="1" stopColor="#6d7dff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={area}
          fill="url(#md-area)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.8, delay: 0.5 }}
        />
        <motion.path
          d={line}
          fill="none"
          stroke="#A9B2FF"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 1.2, ease: EASE_OUT }}
        />
      </svg>

      <ul className="relative mt-3 h-[132px] overflow-hidden">
        <AnimatePresence initial={false}>
          {rows.map((r, i) => (
            <motion.li
              key={r.key}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1 - i * 0.22, y: i * 44 }}
              exit={{ opacity: 0, y: 140, transition: { duration: 0.25, ease: "easeOut" } }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
              className="absolute inset-x-0 flex h-10 items-center gap-2.5 border-b border-white/[0.08]"
            >
              <span className="grid size-7 place-items-center rounded-lg bg-white/[0.08] font-mono text-[10px] font-bold text-app-lavender">
                {r.method === "Referência" ? "RF" : "MX"}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12px] font-semibold">{r.name}</span>
                <span className="block truncate text-[10px] text-white/45">{r.method}</span>
              </span>
              <span className="font-mono text-[11.5px] font-semibold text-lime tabular-nums">{r.amount}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
