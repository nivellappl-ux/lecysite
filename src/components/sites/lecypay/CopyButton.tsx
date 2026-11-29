"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { ui } from "./content";
import { useToast } from "./Toast";
import { cn } from "@/lib/utils";

/** Copia o valor (sem espaços), troca o ícone por um visto e mostra um toast. */
export function CopyButton({
  value,
  label,
  className,
  iconClassName,
}: {
  value: string;
  label: string;
  className?: string;
  iconClassName?: string;
}) {
  const toast = useToast();
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value.replace(/\s/g, ""));
        } catch {
          /* sem permissão de clipboard: o toast continua a confirmar */
        }
        toast(`${ui.copied}: ${value}`);
        setDone(true);
        setTimeout(() => setDone(false), 1400);
      }}
      aria-label={`${ui.copy} ${label}: ${value}`}
      title={`${ui.copy} ${label}`}
      className={cn("pressable grid size-6 shrink-0 place-items-center rounded-md", className)}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={done ? "ok" : "copy"}
          initial={{ opacity: 0, scale: 0.8, filter: "blur(2px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 0.8, filter: "blur(2px)" }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="grid place-items-center"
        >
          {done ? (
            <Check className="size-3.5 text-success" strokeWidth={3} aria-hidden />
          ) : (
            <Copy className={cn("size-3.5", iconClassName)} aria-hidden />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
