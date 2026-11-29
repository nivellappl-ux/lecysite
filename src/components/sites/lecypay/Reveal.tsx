"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type RefObject,
} from "react";
import { cn } from "@/lib/utils";

type Anim = "fade-up" | "fade-right" | "zoom-in";

/** Fica `true` uma única vez, quando o elemento entra no ecrã. */
export function useInView<T extends HTMLElement>(): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // já visível ao montar (ou sem suporte a IntersectionObserver): revela de imediato
    if (typeof IntersectionObserver === "undefined" || el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      const id = requestAnimationFrame(() => setVisible(true));
      const fallback = window.setTimeout(() => setVisible(true), 50);
      return () => {
        cancelAnimationFrame(id);
        window.clearTimeout(fallback);
      };
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, visible];
}

/** Revela o conteúdo quando entra no ecrã (equivalente CSS das animações de scroll da referência). */
export function Reveal({
  children,
  anim = "fade-up",
  delay = 0,
  as,
  className,
}: {
  children: ReactNode;
  anim?: Anim;
  delay?: number;
  as?: ElementType;
  className?: string;
}) {
  const Tag = as ?? "div";
  const [ref, visible] = useInView<HTMLElement>();

  return (
    <Tag
      ref={ref}
      data-anim={anim}
      data-visible={visible}
      style={{ "--lp-delay": `${delay}ms` } as CSSProperties}
      className={cn("lp-reveal", className)}
    >
      {children}
    </Tag>
  );
}

/**
 * Título revelado palavra a palavra (skill staggered-word-reveal).
 * O texto completo fica no aria-label; as palavras divididas ficam escondidas
 * dos leitores de ecrã. Sem JavaScript o título aparece completo.
 * `active` força o estado (usado no slider do hero).
 */
export function WordReveal({
  text,
  as,
  className,
  active,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  active?: boolean;
}) {
  const Tag = as ?? "h2";
  const [ref, inView] = useInView<HTMLElement>();
  const visible = active ?? inView;
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <Tag ref={ref} aria-label={text} data-visible={visible} className={cn("lp-words", className)}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden="true">
          <span className="lp-word" style={{ "--i": i } as CSSProperties}>
            {w}
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
