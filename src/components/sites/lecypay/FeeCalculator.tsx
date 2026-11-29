"use client";

import { useId, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Clock, Receipt, Zap } from "lucide-react";
import { calculator as c, ctas } from "./content";
import { DotNumber, formatKz } from "./DotNumber";
import { Reveal, WordReveal } from "./Reveal";
import { cn } from "@/lib/utils";

/*
 * Calculadora de taxas no estilo da app Lecy Pay (painel) — trazida do projeto legacy-payment:
 * fundo preto, cartões com aro de luz, gradiente lavanda→azul elétrico, número em matriz de pontos,
 * acento lima, rótulos em maiúsculas pequenas, dígitos mono tabulares e barras tracejadas.
 */

// Escala logarítmica: o cursor é tão útil para 200 mil como para 20 milhões.
const SLIDER_MAX = 1000;
const toVolume = (pos: number) => {
  const min = Math.log(c.volumeMin);
  const max = Math.log(c.volumeMax);
  const raw = Math.exp(min + ((max - min) * pos) / SLIDER_MAX);
  const step = raw < 1_000_000 ? 10_000 : raw < 10_000_000 ? 50_000 : 250_000;
  return Math.round(raw / step) * step;
};
const toPos = (volume: number) => {
  const min = Math.log(c.volumeMin);
  const max = Math.log(c.volumeMax);
  return Math.round(((Math.log(volume) - min) / (max - min)) * SLIDER_MAX);
};
const pct = (v: number) => (v * 100).toLocaleString("pt-PT", { maximumFractionDigits: 2 }) + "%";

export function FeeCalculator() {
  const id = useId();
  const [pos, setPos] = useState(toPos(c.volumeDefault));
  const [ticket, setTicket] = useState(c.ticketOptions[1]);
  const [method, setMethod] = useState(0);
  const [period, setPeriod] = useState(0);

  const r = useMemo(() => {
    const months = period === 1 ? 12 : 1;
    const monthly = toVolume(pos);
    const volume = monthly * months;
    const fees = volume * c.feeRate;
    // Um levantamento por mês para a conta bancária
    const withdrawPerMonth = Math.max((monthly - monthly * c.feeRate) * c.withdrawRate, c.withdrawMin);
    const withdraw = withdrawPerMonth * months;
    const receive = volume - fees - withdraw;
    const traditional = volume * c.compareRate;
    const ours = fees + withdraw;
    const saving = Math.max(0, traditional - ours);
    const count = Math.max(1, Math.round(volume / ticket));
    return { monthly, volume, fees, withdraw, receive, traditional, ours, saving, count };
  }, [pos, ticket, period]);

  const fill = `${(pos / SLIDER_MAX) * 100}%`;

  return (
    <section id="calculadora" aria-label={c.title} className="py-12 lg:py-[calc(72*var(--fx))]">
      <div className="lp-container">
        <div data-glow className="relative overflow-hidden rounded-3xl bg-black px-4 py-14 text-white sm:px-8 lg:rounded-[calc(24*var(--fx))] lg:px-[calc(56*var(--fx))] lg:py-[calc(72*var(--fx))]">
          <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[70%] -translate-x-1/2 rounded-full bg-app-blue/30 blur-[100px]" />

          <div className="relative">
            <Reveal anim="fade-right">
              <p className="text-[11.5px] font-semibold tracking-[0.06em] text-white/55 uppercase">{c.eyebrow}</p>
              <WordReveal text={c.title} className="lp-h2 mt-3 max-w-[16ch]" />
              <p className="lp-lead mt-3 max-w-[48ch] text-white/60">{c.subtitle}</p>
            </Reveal>

            <Reveal delay={150} className="mt-10 grid gap-3.5 lg:grid-cols-12">
              {/* Controlos — cartão de vidro */}
              <div className="rim rounded-[28px] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl sm:p-6 lg:col-span-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Segmented label={c.methodLabel} options={c.methods} value={method} onChange={setMethod} />
                  <Segmented label={c.periodLabel} options={c.periods} value={period} onChange={setPeriod} />
                </div>

                <div className="mt-8">
                  <div className="flex items-baseline justify-between gap-3">
                    <label htmlFor={`${id}-vol`} className="text-[11.5px] font-semibold tracking-[0.06em] text-white/55 uppercase">
                      {c.volumeLabel}
                    </label>
                    <output htmlFor={`${id}-vol`} className="font-mono text-lg font-medium tracking-tight tabular-nums">
                      {formatKz(r.monthly)}
                    </output>
                  </div>
                  <input
                    id={`${id}-vol`}
                    type="range"
                    min={0}
                    max={SLIDER_MAX}
                    value={pos}
                    onChange={(e) => setPos(Number(e.target.value))}
                    aria-valuetext={formatKz(r.monthly)}
                    className="range-lime mt-3"
                    style={{ "--fill": fill } as CSSProperties}
                  />
                  <div className="mt-1 flex justify-between font-mono text-[11px] text-white/35">
                    <span>{formatKz(c.volumeMin)}</span>
                    <span>{formatKz(c.volumeMax)}</span>
                  </div>
                </div>

                <div className="mt-7">
                  <p className="text-[11.5px] font-semibold tracking-[0.06em] text-white/55 uppercase">{c.ticketLabel}</p>
                  <div className="mt-3 grid grid-cols-3 gap-2" role="group" aria-label={c.ticketLabel}>
                    {c.ticketOptions.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={t === ticket}
                        onClick={() => setTicket(t)}
                        className={cn(
                          "pressable h-11 rounded-2xl font-mono text-[13px] font-semibold tabular-nums ring-1 ring-inset",
                          t === ticket ? "bg-white text-[#0b0b0c] ring-white" : "bg-white/[0.04] text-white/70 ring-white/12 hover:text-white",
                        )}
                      >
                        {formatKz(t)}
                      </button>
                    ))}
                  </div>
                </div>

                <ul className="mt-7 divide-y divide-white/[0.08] text-[13px]">
                  <Row icon={<Receipt className="size-3.5" />} label={`${c.fees} · ${pct(c.feeRate)}`} value={`−${formatKz(r.fees)}`} />
                  <Row
                    icon={<ArrowDownRight className="size-3.5" />}
                    label={`${c.withdraw} · ${pct(c.withdrawRate)} (mín. ${formatKz(c.withdrawMin)})`}
                    value={`−${formatKz(r.withdraw)}`}
                  />
                  <Row icon={<Clock className="size-3.5" />} label={c.settlement} value={c.settlementValue} />
                  <Row icon={<Zap className="size-3.5" />} label={c.confirmation} value={c.confirmationValues[method]} />
                </ul>
              </div>

              {/* Resultado — cartão azul da app */}
              <div className="flex flex-col gap-3.5 lg:col-span-7">
                <div className="bg-app-blue rim relative min-h-[260px] overflow-hidden rounded-[28px] p-6 sm:p-7" aria-live="polite">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[11.5px] font-semibold tracking-[0.06em] text-white/70 uppercase">
                      {c.youReceive} · {c.periods[period].toLowerCase()}
                    </p>
                    <span className="inline-flex h-[22px] items-center rounded-full bg-black/85 px-2.5 font-mono text-[11px] font-semibold tracking-tight">
                      {r.count.toLocaleString("pt-PT")} {c.transactions}
                    </span>
                  </div>
                  <DotNumber value={r.receive} pitch={7} className="mt-8 block" label={`${c.youReceive}: ${formatKz(r.receive)}`} />
                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="font-mono text-[12.5px] font-semibold tracking-tight text-lime">+{formatKz(r.saving)}</span>
                    <span className="text-[12.5px] font-medium text-white/70">{c.saving}</span>
                  </div>
                </div>

                <div className="rim rounded-[28px] border border-white/10 bg-app-surface p-6 sm:p-7">
                  <Compare label={c.brandLabel} value={r.ours} max={r.traditional} accent />
                  <Compare label={c.compareLabel} value={r.traditional} max={r.traditional} className="mt-5" />
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <p className="max-w-[36ch] text-[12px] leading-relaxed text-white/40">{c.disclaimer}</p>
                    <Link href={ctas.createAccount.href} className="lp-btn bg-white text-ink-950 hover:bg-silver-200">
                      {c.cta}
                      <ArrowRight className="size-4 lg:size-[calc(13*var(--fx))]" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Controlo segmentado em pílula, como os seletores de período da app. */
function Segmented({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: number;
  onChange: (i: number) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex gap-0.5 rounded-[14px] border border-white/12 bg-white/[0.08] p-[3px]">
      {options.map((o, i) => (
        <button
          key={o}
          type="button"
          aria-pressed={i === value}
          onClick={() => onChange(i)}
          className={cn(
            "pressable h-7 min-w-11 rounded-[11px] px-3 text-[12.5px] font-semibold",
            i === value ? "bg-white text-[#0b0b0c]" : "text-white/55 hover:text-white",
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function Row({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <li className="flex h-10 items-center gap-2.5">
      <span className="grid size-6 place-items-center rounded-lg bg-white/[0.08] text-white/70" aria-hidden>
        {icon}
      </span>
      <span className="min-w-0 flex-1 truncate text-white/60">{label}</span>
      <span className="font-mono font-medium tabular-nums">{value}</span>
    </li>
  );
}

/** Barra tracejada (traços finos) como as da app; a parte ativa em lima ou branco. */
function Compare({
  label,
  value,
  max,
  accent,
  className,
}: {
  label: string;
  value: number;
  max: number;
  accent?: boolean;
  className?: string;
}) {
  const TICKS = 48;
  const on = max > 0 ? Math.max(1, Math.round((value / max) * TICKS)) : 0;
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-3 text-[12.5px]">
        <span className={cn("font-medium", accent ? "text-white" : "text-white/55")}>{label}</span>
        <span className={cn("font-mono font-semibold tabular-nums", accent ? "text-lime" : "text-white/70")}>{formatKz(value)}</span>
      </div>
      <svg viewBox={`0 0 ${TICKS * 6} 22`} preserveAspectRatio="none" className="mt-2.5 h-[22px] w-full" aria-hidden>
        {Array.from({ length: TICKS }, (_, i) => (
          <motion.rect
            key={i}
            x={i * 6 + 1}
            width={2.4}
            rx={1.2}
            initial={false}
            animate={{ y: i < on ? 0 : 7, height: i < on ? 22 : 8, opacity: i < on ? 1 : 0.22 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1], delay: i * 0.004 }}
            fill={i < on ? (accent ? "#E8FF1F" : "#ffffff") : "#ffffff"}
          />
        ))}
      </svg>
    </div>
  );
}
