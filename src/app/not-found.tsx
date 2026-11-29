import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/sites/lecypay/iconsax";
import { notFound as nf } from "@/components/sites/lecypay/content";
import { DarkOverlay } from "@/components/sites/lecypay/DarkOverlay";
import { Logo } from "@/components/sites/lecypay/Logo";

export const metadata: Metadata = { title: `${nf.code} — ${nf.title}`, robots: { index: false } };

/** Página 404 "referência partida" (trazida do projeto legacy-payment, na paleta Lecy Pay). */
export default function NotFound() {
  return (
    <main className="p-2 sm:p-4">
      <div
        data-glow
        className="relative flex min-h-[calc(100dvh-2rem)] flex-col items-center justify-center overflow-hidden rounded-xl bg-ink-950 px-6 py-20 text-center text-white"
      >
        <DarkOverlay />
        <div className="relative flex flex-col items-center">
          <Link href="/" aria-label="Lecy Pay — início">
            <Logo className="w-[150px]" priority />
          </Link>

          {/* Referência "partida", como num talão de pagamento */}
          <div className="mt-12 rounded-[14px] bg-white/[0.06] px-8 py-6 ring-1 ring-white/15 ring-inset backdrop-blur-md">
            <p className="text-[11px] font-semibold tracking-[0.08em] text-steel-300 uppercase">{nf.referenceLabel}</p>
            <p className="mt-1 font-mono text-[clamp(3rem,2rem+6vw,6rem)] leading-none font-semibold tracking-tight text-white tabular-nums">
              {nf.code}
            </p>
            <p className="mt-2 font-mono text-sm text-steel-300 line-through decoration-white decoration-2">000 000 000</p>
          </div>

          <h1 className="lp-h2 mt-10 max-w-[18ch]">{nf.title}</h1>
          <p className="lp-lead mt-4 max-w-[44ch] text-white/75">{nf.text}</p>
          <Link href="/" className="lp-btn lp-btn-lg mt-9 bg-white text-ink-950 hover:bg-silver-200">
            {nf.cta}
            <ArrowRight className="size-5" aria-hidden />
          </Link>
        </div>
      </div>
    </main>
  );
}
