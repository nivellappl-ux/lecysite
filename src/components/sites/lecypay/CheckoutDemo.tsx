"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ChevronRight, Copy, Loader2, Lock, RotateCcw, Smartphone } from "lucide-react";
import { checkoutDemo as d, ui } from "./content";
import { PaymentMethodIcon } from "./PaymentMethodIcon";
import { useToast } from "./Toast";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Step = "choose" | "express" | "reference" | "processing" | "success";

/**
 * Checkout que se pode experimentar (tudo simulado, sem backend).
 * Escolher → (Express: número | Referência: dados a copiar) → a confirmar → confirmado.
 * Antes de qualquer interação, o destaque percorre os métodos (loop de atenção, ~2,5s de espera).
 * Trazido do projeto legacy-payment; cores adaptadas à paleta Lecy Pay.
 */
export function CheckoutDemo({ onPaid }: { onPaid?: () => void }) {
  const reduce = useReducedMotion();
  const toast = useToast();
  const [step, setStep] = useState<Step>("choose");
  const [selected, setSelected] = useState(0);
  const [touched, setTouched] = useState(false);
  const [number, setNumber] = useState(d.phoneDemoValue);
  const [dir, setDir] = useState(1);

  // Loop de atenção — pára assim que o visitante interage.
  useEffect(() => {
    if (reduce || touched || step !== "choose") return;
    let i = selected;
    let timer = setTimeout(function tick() {
      i = (i + 1) % d.methods.length;
      setSelected(i);
      timer = setTimeout(tick, 2200);
    }, 2500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só reinicia quando muda o modo
  }, [reduce, touched, step]);

  // A confirmar → confirmado
  useEffect(() => {
    if (step !== "processing") return;
    const t = setTimeout(
      () => {
        setStep("success");
        onPaid?.();
      },
      reduce ? 400 : 1700,
    );
    return () => clearTimeout(t);
  }, [step, reduce, onPaid]);

  const go = (next: Step, direction = 1) => {
    setDir(direction);
    setStep(next);
  };

  const choose = (i: number) => {
    setTouched(true);
    setSelected(i);
    if (i === 0) go("express");
    else if (i === 1) go("reference");
    else go("processing");
  };

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value.replace(/\s/g, ""));
    } catch {
      /* sem permissão: o toast ainda confirma a intenção */
    }
    toast(`${ui.copied}: ${value}`);
  };

  const method = d.methods[selected];

  return (
    <div className="flex h-[calc(100%-9cqw)] flex-col px-4 pt-4 pb-4 text-ink-950">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-steel-500">{d.merchant}</span>
        <span className="flex items-center gap-1 text-[10px] font-medium text-[#0A8A5F]">
          <Lock className="size-3" aria-hidden /> {d.secure}
        </span>
      </div>
      <div className="bg-brand-gradient mt-3 rounded-2xl p-3 text-white">
        <p className="text-[10px] font-medium text-white/70">{d.amountLabel}</p>
        <p className="text-[22px] font-bold tracking-tight tabular-nums">{d.amount}</p>
      </div>

      <div className="relative mt-3 flex-1 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            variants={{
              enter: (dr: number) => ({ opacity: 0, x: dr * 24, filter: "blur(3px)" }),
              center: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.3, ease: EASE_OUT } },
              exit: (dr: number) => ({ opacity: 0, x: dr * -16, filter: "blur(3px)", transition: { duration: 0.18, ease: "easeOut" } }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            className="flex h-full flex-col"
          >
            {step === "choose" && (
              <>
                <p className="text-[15px] font-bold">{d.heading}</p>
                {!touched ? <p className="mt-0.5 text-[10px] font-medium text-steel-600">{d.hint}</p> : null}
                <ul className="mt-2 flex flex-1 flex-col gap-1.5">
                  {d.methods.map((m, i) => {
                    const active = i === selected;
                    return (
                      <li key={m.name}>
                        <button
                          type="button"
                          onClick={() => choose(i)}
                          className="pressable relative flex w-full items-center gap-2.5 rounded-xl border border-silver-200 bg-white px-2.5 py-2 text-left"
                        >
                          {active ? (
                            <motion.span
                              layoutId="hero-metodo"
                              className="absolute inset-[-1px] rounded-xl border-[1.5px] border-ink-950 bg-mist-50"
                              transition={{ type: "spring", duration: 0.45, bounce: 0.12 }}
                              aria-hidden
                            />
                          ) : null}
                          <PaymentMethodIcon tone={m.tone} className="relative size-7 rounded-[9px]" />
                          <span className="relative min-w-0 flex-1">
                            <span className="block truncate text-[11.5px] leading-tight font-semibold">{m.name}</span>
                            <span className="block truncate text-[9.5px] text-steel-500">{m.detail}</span>
                          </span>
                          <ChevronRight className="relative size-3.5 text-steel-500" aria-hidden />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}

            {step === "express" && (
              <>
                <BackButton onClick={() => go("choose", -1)} />
                <div className="mt-2 flex items-center gap-2">
                  <PaymentMethodIcon tone={method.tone} className="size-7 rounded-[9px]" />
                  <p className="text-[14px] font-bold">{method.name}</p>
                </div>
                <label className="mt-4 block text-[10px] font-semibold text-steel-500" htmlFor="demo-telemovel">
                  {d.phoneLabel}
                </label>
                <div className="mt-1 flex items-center gap-2 rounded-xl border-[1.5px] border-ink-950 bg-white px-3 py-2.5 focus-within:ring-2 focus-within:ring-silver-200">
                  <Smartphone className="size-3.5 text-steel-500" aria-hidden />
                  <span className="text-[12px] font-semibold text-steel-500">+244</span>
                  <input
                    id="demo-telemovel"
                    inputMode="numeric"
                    value={number}
                    onChange={(e) => setNumber(e.target.value.replace(/[^\d ]/g, "").slice(0, 11))}
                    placeholder={d.phonePlaceholder}
                    className="w-full min-w-0 bg-transparent text-[12.5px] font-semibold tabular-nums outline-none"
                  />
                </div>
                <div className="mt-auto" />
                <PayButton disabled={number.replace(/\s/g, "").length < 9} onClick={() => go("processing")} />
              </>
            )}

            {step === "reference" && (
              <>
                <BackButton onClick={() => go("choose", -1)} />
                <p className="mt-2 text-[14px] font-bold">{d.referenceTitle}</p>
                <dl className="mt-3 divide-y divide-silver-200 rounded-2xl bg-mist-50">
                  {[
                    [d.reference.entity, d.reference.entityValue],
                    [d.reference.reference, d.reference.referenceValue],
                    [d.reference.amount, d.amount],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between px-3 py-2">
                      <dt className="text-[10px] text-steel-500">{k}</dt>
                      <dd>
                        <button
                          type="button"
                          onClick={() => copy(v)}
                          className="pressable flex items-center gap-1.5 rounded-md px-1 text-[12px] font-bold tabular-nums hover:bg-white"
                          aria-label={`${ui.copy} ${k}: ${v}`}
                        >
                          {v}
                          <Copy className="size-3 text-steel-500" aria-hidden />
                        </button>
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto" />
                <PayButton label={d.paid} onClick={() => go("processing")} />
              </>
            )}

            {step === "processing" && (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
                <Loader2 className="size-8 animate-spin text-ink-950 [animation-duration:700ms]" aria-hidden />
                <p className="text-[12px] font-semibold" role="status">
                  {d.processing}
                </p>
              </div>
            )}

            {step === "success" && (
              <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center">
                <SuccessCheck />
                <p className="mt-1 text-[16px] font-bold" role="status">
                  {d.successTitle}
                </p>
                <p className="max-w-[20ch] text-[10.5px] text-steel-500">{d.successText}</p>
                <button
                  type="button"
                  onClick={() => {
                    setTouched(true);
                    go("choose", -1);
                  }}
                  className="pressable mt-3 inline-flex items-center gap-1.5 rounded-full bg-mist-50 px-3 py-1.5 text-[11px] font-semibold"
                >
                  <RotateCcw className="size-3" aria-hidden /> {d.again}
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {step === "choose" ? (
        <div className="bg-brand-gradient mt-3 rounded-full py-2.5 text-center text-[12px] font-semibold text-white tabular-nums">
          {d.pay} {d.amount}
        </div>
      ) : null}
    </div>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="pressable inline-flex w-fit items-center gap-1 rounded-md text-[11px] font-semibold text-steel-500 hover:text-ink-950"
    >
      <ArrowLeft className="size-3.5" aria-hidden /> {d.back}
    </button>
  );
}

function PayButton({ onClick, disabled, label }: { onClick: () => void; disabled?: boolean; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "pressable bg-brand-gradient mt-3 w-full rounded-full py-2.5 text-center text-[12px] font-semibold text-white tabular-nums disabled:opacity-50",
      )}
    >
      {label ?? `${d.pay} ${d.amount}`}
    </button>
  );
}

/** O círculo desenha-se e depois o visto (causa → efeito, com ligeira sobreposição). */
function SuccessCheck() {
  return (
    <svg viewBox="0 0 64 64" className="size-16" aria-hidden>
      <motion.circle
        cx="32"
        cy="32"
        r="28"
        fill="#0A8A5F"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.45, bounce: 0.3 }}
        style={{ transformOrigin: "center" }}
      />
      <motion.path
        d="M20 33 L28.5 41 L44 24"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.35, ease: EASE_OUT, delay: 0.25 }}
      />
    </svg>
  );
}
