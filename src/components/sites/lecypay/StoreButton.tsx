import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const badges: Record<string, string> = {
  "App Store": "/sites/lecypay/stores/app-store.svg",
  "Google Play": "/sites/lecypay/stores/google-play.svg",
};

/** Badge oficial da loja (169×48). O link é obrigatório antes de publicar: [PREENCHER]. */
export function StoreButton({
  label,
  caption,
  href,
  className,
}: {
  label: string;
  caption: string;
  href: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={`${caption} ${label}`}
      className={cn(
        "inline-block rounded-md transition-[opacity,transform] duration-300 hover:opacity-85 active:scale-[0.98] lg:rounded-[calc(6*var(--fx))]",
        className,
      )}
    >
      <Image
        src={badges[label]}
        alt={`${caption} ${label}`}
        width={169}
        height={48}
        unoptimized
        className="h-12 w-auto lg:h-[calc(40*var(--fx))]"
      />
    </Link>
  );
}
