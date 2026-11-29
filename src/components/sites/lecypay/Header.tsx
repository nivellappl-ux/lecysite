"use client";

import Link from "next/link";

import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { ctas, nav } from "./content";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const ease = "duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]";

export function Header() {
  const [mega, setMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  const megaItem = nav.find((n) => n.label === mega && n.mega);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeAll = () => {
    setMega(null);
    setMobileOpen(false);
    setMobileSub(null);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* faixa superior (desktop) */}
      <div className="hidden bg-white lg:block">
        <div className="lp-container flex h-[calc(22*var(--fx))] items-center gap-[calc(14*var(--fx))] text-[calc(8.64*var(--fx))] font-bold uppercase">
          <Link href="/#solucoes" className="text-ink-950 underline underline-offset-2">
            Pessoal
          </Link>
          <span className="text-steel-500">|</span>
          <Link href="/#empresas" className="text-steel-600 hover:text-ink-950">
            Empresas
          </Link>
        </div>
      </div>

      <div className="px-4 pt-3 lg:px-[2vw] lg:pt-[calc(8*var(--fx))]" onMouseLeave={() => setMega(null)}>
        <div
          className={cn(
            "overflow-hidden rounded-xl border border-white/10 bg-ink-950/80 text-white backdrop-blur-[20px] transition-[max-height]",
            ease,
            mobileOpen ? "max-h-[calc(100dvh-24px)]" : "max-h-[70px] lg:max-h-none",
          )}
        >
          {/* barra principal */}
          <div className="flex h-[66px] items-center justify-between px-5 lg:h-[calc(64*var(--fx))] lg:px-[calc(18*var(--fx))]">
            <Link href="/#topo" aria-label="Lecy Pay — início" onClick={closeAll}>
              <Logo priority />
            </Link>

            <nav aria-label="Principal" className="hidden lg:block">
              <ul className="flex items-center gap-[calc(26*var(--fx))]">
                {nav.map((item) => (
                  <li key={item.label} onMouseEnter={() => setMega(item.mega ? item.label : null)}>
                    {item.mega ? (
                      <button
                        type="button"
                        aria-expanded={mega === item.label}
                        aria-controls="lp-mega"
                        onClick={() => setMega(mega === item.label ? null : item.label)}
                        className="lp-nav flex items-center gap-1 py-[calc(10*var(--fx))] text-white/90 transition-colors hover:text-white"
                      >
                        {item.label}
                        <ChevronDown
                          className={cn("size-[calc(12*var(--fx))] transition-transform", mega === item.label && "rotate-180")}
                          aria-hidden="true"
                        />
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        className="lp-nav block py-[calc(10*var(--fx))] text-white/90 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-3 lg:gap-[calc(12*var(--fx))]">
              <Link
                href={ctas.login.href}
                className="lp-btn hidden border border-white/20 text-white hover:bg-white/10 lg:inline-flex"
              >
                {ctas.login.label}
              </Link>
              <Link href={ctas.createAccount.href} className="lp-btn hidden bg-white text-ink-950 hover:bg-silver-200 lg:inline-flex">
                {ctas.createAccount.label}
                <ArrowRight className="size-4 lg:size-[calc(14*var(--fx))]" aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="grid size-10 place-items-center lg:hidden"
                aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={mobileOpen}
                aria-controls="lp-mobile-menu"
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? <X className="size-7" aria-hidden="true" /> : <Menu className="size-7" aria-hidden="true" />}
              </button>
            </div>
          </div>

          {/* mega-menu (desktop) */}
          <div
            id="lp-mega"
            className={cn(
              "hidden grid-rows-[0fr] transition-[grid-template-rows] lg:grid",
              ease,
              megaItem && "grid-rows-[1fr]",
            )}
          >
            <div className="overflow-hidden">
              <div className="grid grid-cols-4 gap-[calc(24*var(--fx))] border-t border-white/10 px-[calc(110*var(--fx))] py-[calc(28*var(--fx))]">
                {megaItem?.mega?.map((col, i) => (
                  <div key={i}>
                    <div className="mb-[calc(12*var(--fx))] text-[calc(9.5*var(--fx))] font-semibold uppercase tracking-wider text-steel-300">
                      {col.title}
                    </div>
                    <ul className="space-y-[calc(10*var(--fx))]">
                      {col.links.map((l) => (
                        <li key={l.label}>
                          <Link
                            href={l.href}
                            onClick={closeAll}
                            className="text-[calc(11*var(--fx))] text-white/85 transition-colors hover:text-white"
                          >
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* menu mobile */}
          <div id="lp-mobile-menu" className={cn("lg:hidden", !mobileOpen && "invisible")} aria-hidden={!mobileOpen}>
            <div className="max-h-[calc(100dvh-24px-66px-170px)] overflow-y-auto pt-6">
              <ul>
                {nav.map((item) => (
                  <li key={item.label} className="border-b border-white/10">
                    {item.mega ? (
                      <>
                        <button
                          type="button"
                          className="flex w-full items-center justify-between px-6 py-4 text-left text-lg"
                          aria-expanded={mobileSub === item.label}
                          onClick={() => setMobileSub(mobileSub === item.label ? null : item.label)}
                        >
                          {item.label}
                          <ChevronDown
                            className={cn("size-4 transition-transform", mobileSub === item.label && "rotate-180")}
                            aria-hidden="true"
                          />
                        </button>
                        <div
                          className={cn(
                            "grid grid-rows-[0fr] transition-[grid-template-rows]",
                            ease,
                            mobileSub === item.label && "grid-rows-[1fr]",
                          )}
                        >
                          <ul className="overflow-hidden px-6">
                            {item.mega.flatMap((c) => c.links).map((l) => (
                              <li key={l.label}>
                                <Link href={l.href} onClick={closeAll} className="block py-2 text-white/80">
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                            <li className="h-3" />
                          </ul>
                        </div>
                      </>
                    ) : (
                      <Link href={item.href} onClick={closeAll} className="flex items-center justify-between px-6 py-4 text-lg">
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-white/10 px-6 pt-5 pb-6">
              <div className="mb-5 flex justify-center gap-5 text-sm font-bold uppercase">
                <Link href="/#solucoes" onClick={closeAll} className="underline underline-offset-4">
                  Pessoal
                </Link>
                <span className="text-white/50">|</span>
                <Link href="/#empresas" onClick={closeAll}>
                  Empresas
                </Link>
              </div>
              <div className="flex justify-center gap-4">
                <Link href={ctas.login.href} className="lp-btn border border-white/25 text-white">
                  {ctas.login.label}
                </Link>
                <Link href={ctas.createAccount.href} className="lp-btn bg-white text-ink-950">
                  {ctas.createAccount.label}
                  <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
