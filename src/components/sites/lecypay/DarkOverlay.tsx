import { cn } from "@/lib/utils";

/**
 * Overlay decorativo dos fundos escuros (preto e branco): brilhos prata/grafite
 * e barras subtis na base. Gerado por scripts/overlay-bg.mjs.
 * O elemento pai tem de ter `position: relative` e `overflow: hidden`.
 */
export function DarkOverlay({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 bg-[url(/sites/lecypay/bg/overlay-dark.svg)] bg-cover bg-bottom bg-no-repeat",
        flip && "-scale-x-100",
        className,
      )}
    />
  );
}
