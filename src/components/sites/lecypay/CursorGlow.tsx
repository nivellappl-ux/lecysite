"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/**
 * Brilho que segue o cursor, só por cima dos blocos escuros marcados com [data-glow].
 * Um único elemento fixo movido por transform com spring.
 * Só em dispositivos com rato e sem movimento reduzido. Cor prata (paleta Lecy Pay).
 */
export function CursorGlow() {
  const reduce = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const enabled = finePointer && !reduce;
  const [over, setOver] = useState(false);
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const sx = useSpring(x, { stiffness: 180, damping: 26, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 180, damping: 26, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    let lastOver = false;
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as Element | null;
      const isOver = !!t?.closest?.("[data-glow]");
      if (isOver !== lastOver) {
        lastOver = isOver;
        setOver(isOver);
      }
    };
    const onLeave = () => {
      lastOver = false;
      setOver(false);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-40 size-[420px] rounded-full mix-blend-screen"
      style={{
        x: sx,
        y: sy,
        translateX: "-50%",
        translateY: "-50%",
        background: "radial-gradient(circle, rgba(220,224,232,0.16) 0%, rgba(220,224,232,0.06) 35%, transparent 70%)",
      }}
      animate={{ opacity: over ? 1 : 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    />
  );
}
