import Image from "next/image";
import { brand } from "./content";
import { cn } from "@/lib/utils";

/** Wordmark Lecy Pay (1136×227). `tone="light"` para fundos escuros. */
export function Logo({
  tone = "light",
  className,
  priority = false,
}: {
  tone?: "light" | "dark";
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={tone === "light" ? "/sites/lecypay/brand/wordmark-light.webp" : "/sites/lecypay/brand/wordmark-dark.webp"}
      alt={brand.logoAlt}
      width={1136}
      height={227}
      priority={priority}
      sizes="200px"
      className={cn("h-auto w-[120px] lg:w-[calc(130*var(--fx))]", className)}
    />
  );
}
