"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Check } from "lucide-react";

/**
 * Toast mínimo: uma chamada `toast("Copiado")`, entra de baixo com transição
 * interrompível, pausa quando o separador está oculto e sai sozinho.
 */
type ToastData = { id: number; text: string };
const Ctx = createContext<(text: string) => void>(() => {});

export function useToast() {
  return useContext(Ctx);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const seq = useRef(0);
  const push = useCallback((text: string) => {
    const id = ++seq.current;
    setToasts((t) => [...t.slice(-2), { id, text }]);
  }, []);
  const remove = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  return (
    <Ctx.Provider value={push}>
      {children}
      <ol aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-[90] flex flex-col items-center gap-2 px-4">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDone={remove} />
        ))}
      </ol>
    </Ctx.Provider>
  );
}

function ToastItem({ toast, onDone }: { toast: ToastData; onDone: (id: number) => void }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    let left = 2200;
    let start = Date.now();
    let timer = setTimeout(() => setShown(false), left);
    const onVis = () => {
      if (document.hidden) {
        clearTimeout(timer);
        left -= Date.now() - start;
      } else {
        start = Date.now();
        timer = setTimeout(() => setShown(false), Math.max(300, left));
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);
  return (
    <li
      onTransitionEnd={() => {
        if (!shown) onDone(toast.id);
      }}
      className="flex items-center gap-2 rounded-full bg-ink-950/95 py-2.5 pr-4 pl-2.5 text-sm font-medium text-white shadow-[0_16px_40px_-12px_rgba(0,0,0,0.7)] ring-1 ring-white/10 backdrop-blur [transition:transform_400ms_ease,opacity_400ms_ease]"
      style={{ transform: shown ? "translateY(0)" : "translateY(120%)", opacity: shown ? 1 : 0 }}
    >
      <span className="grid size-6 place-items-center rounded-full bg-white text-ink-950">
        <Check className="size-3.5" strokeWidth={3} aria-hidden />
      </span>
      {toast.text}
    </li>
  );
}
