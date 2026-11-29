"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Número em matriz de pontos 5×7 — a assinatura visual da app Lecy Pay.
 * As células são criadas uma vez e atualizadas por atributos (sem re-render por frame).
 * A contagem usa ease-out cúbico; com movimento reduzido salta para o valor final.
 */
const F: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11111", "00010", "00100", "00010", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  z: ["00000", "00000", "11111", "00010", "00100", "01000", "11111"],
  ",": ["0", "0", "0", "0", "0", "1", "1"],
  ".": ["0", "0", "0", "0", "0", "1", "1"],
  " ": ["00", "00", "00", "00", "00", "00", "00"],
};

const NS = "http://www.w3.org/2000/svg";
const COLS = 96;

export const formatKz = (v: number) => "Kz " + Math.round(v).toLocaleString("pt-PT").replace(/ | |\./g, " ");

export function DotNumber({
  value,
  pitch = 7,
  color = "#fff",
  duration = 900,
  label,
  className,
}: {
  value: number;
  pitch?: number;
  color?: string;
  duration?: number;
  label?: string;
  className?: string;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const cells = useRef<[number, number, SVGCircleElement][]>([]);
  const current = useRef(0);
  const last = useRef("");
  const reduce = useReducedMotion();

  // Constrói a grelha uma vez
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.replaceChildren();
    cells.current = [];
    for (let c = 0; c < COLS; c++) {
      for (let r = 0; r < 7; r++) {
        const ci = document.createElementNS(NS, "circle");
        ci.setAttribute("cx", String(c * pitch + pitch / 2));
        ci.setAttribute("cy", String(r * pitch + pitch / 2));
        ci.setAttribute("r", String(pitch * 0.36));
        ci.setAttribute("fill", color);
        ci.setAttribute("opacity", "0");
        ci.style.transformBox = "fill-box";
        ci.style.transformOrigin = "center";
        ci.style.transition = "opacity 260ms, transform 260ms";
        svg.appendChild(ci);
        cells.current.push([c, r, ci]);
      }
    }
    last.current = "";
  }, [pitch, color]);

  // Anima até ao novo valor
  useEffect(() => {
    const draw = (text: string) => {
      if (text === last.current) return;
      last.current = text;
      const on = new Set<number>();
      let x = 0;
      for (const ch of text) {
        const g = F[ch] ?? F[" "];
        const w = g[0].length;
        for (let r = 0; r < 7; r++) for (let k = 0; k < w; k++) if (g[r][k] === "1") on.add((x + k) * 8 + r);
        x += w + 1;
      }
      const used = Math.max(1, x - 1);
      for (const [c, r, ci] of cells.current) {
        const v = on.has(c * 8 + r);
        ci.setAttribute("opacity", v ? "1" : c < used ? "0.08" : "0");
        ci.style.transform = v ? "none" : "scale(.55)";
      }
      const svg = svgRef.current;
      if (svg) {
        svg.setAttribute("width", String(used * pitch));
        svg.setAttribute("height", String(7 * pitch));
        svg.setAttribute("viewBox", `0 0 ${used * pitch} ${7 * pitch}`);
      }
    };

    const from = current.current;
    const to = value;
    if (reduce) {
      current.current = to;
      draw(formatKz(to));
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const e = 1 - Math.pow(1 - t, 3);
      current.current = from + (to - from) * e;
      draw(formatKz(current.current));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration, pitch, reduce]);

  return (
    <span className={className}>
      <svg ref={svgRef} aria-hidden className="block h-auto max-w-full" />
      <span className="sr-only">{label ?? formatKz(value)}</span>
    </span>
  );
}
