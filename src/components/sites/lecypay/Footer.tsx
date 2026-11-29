"use client";

import Link from "next/link";

import { useState } from "react";
import { ChevronDown, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { app, footer } from "./content";
import { CopyButton } from "./CopyButton";
import { DarkOverlay } from "./DarkOverlay";
import { Logo } from "./Logo";
import { StoreButton } from "./StoreButton";
import { cn } from "@/lib/utils";

export function Footer() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <footer id="contactos" data-glow className="relative overflow-hidden bg-ink-900 text-white">
      <DarkOverlay className="opacity-60" />
      <div className="lp-container relative z-10 pt-12 pb-10 lg:pt-[calc(80*var(--fx))] lg:pb-[calc(48*var(--fx))]">
        {/* colunas de links */}
        <div className="grid grid-cols-2 gap-x-4 lg:grid-cols-6 lg:gap-x-[calc(24*var(--fx))]">
          {footer.columns.map((col) => {
            const isOpen = open === col.title;
            return (
              <div key={col.title} className="lg:col-span-1">
                <button
                  type="button"
                  className="flex w-full items-center gap-2 py-3 text-left font-bold lg:pointer-events-none lg:py-0 lg:text-[calc(12*var(--fx))]"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : col.title)}
                >
                  <ChevronDown
                    className={cn("size-4 transition-transform lg:hidden", isOpen && "rotate-180")}
                    aria-hidden="true"
                  />
                  {col.title}
                </button>
                <ul
                  className={cn(
                    "space-y-2 overflow-hidden pl-6 lg:mt-[calc(14*var(--fx))] lg:block lg:space-y-[calc(8*var(--fx))] lg:pl-0",
                    isOpen ? "block pb-3" : "hidden",
                  )}
                >
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-white/75 transition-colors hover:text-white lg:text-[calc(10.5*var(--fx))]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {/* contactos */}
          <div className="col-span-2 mt-6 lg:col-span-3 lg:mt-0">
            <div className="font-bold lg:text-[calc(12*var(--fx))]">Contactos</div>
            <ul className="mt-3 space-y-2 text-sm text-white/75 lg:mt-[calc(14*var(--fx))] lg:space-y-[calc(8*var(--fx))] lg:text-[calc(10.5*var(--fx))]">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 lg:size-[calc(12*var(--fx))]" aria-hidden="true" />
                <span>{footer.company.address}</span>
              </li>
              {footer.contacts.map((c) => {
                const ContactIcon = c.kind === "email" ? Mail : c.kind === "whatsapp" ? MessageCircle : Phone;
                return (
                  <li key={c.label} className="flex items-center gap-2">
                    <ContactIcon className="size-4 shrink-0 lg:size-[calc(12*var(--fx))]" aria-hidden="true" />
                    <a
                      href={c.href}
                      {...(c.kind === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="break-all transition-colors hover:text-white"
                    >
                      <span className="text-white/55">{c.label}:</span> {c.value}
                    </a>
                    <CopyButton value={c.value} label={c.label} className="text-white/55 hover:bg-white/10 hover:text-white" />
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* marca */}
        <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 lg:mt-[calc(56*var(--fx))] lg:flex-row lg:items-center lg:justify-between lg:pt-[calc(36*var(--fx))]">
          <div className="flex items-center gap-4 lg:gap-[calc(18*var(--fx))]">
            <Logo className="w-[130px] lg:w-[calc(140*var(--fx))]" />
            <span className="hidden h-10 w-px bg-white/20 sm:block" />
            <p className="max-w-[320px] text-sm text-white/75 lg:max-w-[calc(300*var(--fx))] lg:text-[calc(11*var(--fx))]">
              {footer.company.tagline}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:gap-[calc(10*var(--fx))]">
            {app.stores.map((s) => (
              <StoreButton key={s.label} {...s} tone="light" />
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 lg:mt-[calc(24*var(--fx))] lg:flex-row lg:items-center lg:justify-between">
          <div className="text-xs leading-relaxed text-white/70 lg:text-[calc(10*var(--fx))]">
            <div className="font-semibold text-white/90">{footer.company.legalName}</div>
            <div>{footer.company.nif}</div>
          </div>
          <ul className="flex flex-wrap gap-3" aria-label="Redes sociais">
            {footer.socials.map((s) => (
              <li key={s.label}>
                <Link
                  href={s.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/80 transition-colors hover:bg-white/10 lg:text-[calc(10*var(--fx))]"
                >
                  <Globe className="size-3.5" aria-hidden="true" />
                  {s.label} [PREENCHER]
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/60 lg:mt-[calc(32*var(--fx))] lg:flex-row lg:justify-between lg:pt-[calc(20*var(--fx))] lg:text-[calc(10*var(--fx))]">
          <span>{footer.copyright}</span>
          <ul className="flex gap-5">
            {footer.legal.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
