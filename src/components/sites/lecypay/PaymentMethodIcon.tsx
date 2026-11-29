import { Building2, CreditCard, Hash, Smartphone, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const map = {
  orange: { bg: "bg-[#FF7A00]", Icon: Zap },
  blue: { bg: "bg-ink-700", Icon: Hash },
  ink: { bg: "bg-ink-950", Icon: CreditCard },
  red: { bg: "bg-[#E30613]", Icon: Smartphone },
  green: { bg: "bg-[#0A8A5F]", Icon: Building2 },
} as const;

export type MethodTone = keyof typeof map;

/** Ícone genérico por método (não usa marcas registadas). */
export function PaymentMethodIcon({ tone, className }: { tone: string; className?: string }) {
  const entry = map[(tone as MethodTone) in map ? (tone as MethodTone) : "blue"];
  const { Icon } = entry;
  return (
    <span className={cn("grid size-8 shrink-0 place-items-center rounded-[10px] text-white", entry.bg, className)} aria-hidden>
      <Icon className="size-4" strokeWidth={2.4} />
    </span>
  );
}
