import Image from "next/image";
import { ArrowUpRight, Bell, LayoutGrid, QrCode } from "./iconsax";
import { mockups, type MockupVariant } from "./content";
import { Icon } from "./icons";
import { cn } from "@/lib/utils";

/**
 * Mockup da app Lecy Pay em HTML/CSS (substituível por capturas reais).
 * Acabamento: moldura fina de titânio, cartões em "vidro" com gradiente suave,
 * seletor em pílula, gráficos em pontos e barra de ação flutuante — tudo em
 * preto, grafite e prata (verde apenas para entradas).
 * As medidas internas estão em `em` sobre um font-size em cqw: o ecrã escala com a largura.
 */

/** gerador determinístico (mesmo desenho em servidor e cliente) */
function series(seed: number, n: number, min: number, max: number): number[] {
  let s = seed * 9301 + 49297;
  return Array.from({ length: n }, () => {
    s = (s * 9301 + 49297) % 233280;
    return Math.round(min + (s / 233280) * (max - min));
  });
}

function DotRhythm({ seed, dark }: { seed: number; dark: boolean }) {
  const cols = series(seed, 26, 1, 5);
  return (
    <div className="flex h-[3.2em] items-end justify-between" aria-hidden="true">
      {cols.map((h, i) => (
        <span key={i} className="flex flex-col-reverse gap-[0.22em]">
          {Array.from({ length: h }, (_, j) => (
            <span
              key={j}
              className={cn(
                "block size-[0.28em] rounded-full",
                j === h - 1 && h >= 4 ? "bg-white" : dark ? "bg-white/35" : "bg-white/45",
              )}
            />
          ))}
        </span>
      ))}
    </div>
  );
}

function DotFlow({ seed, dark }: { seed: number; dark: boolean }) {
  const ins = series(seed + 3, 24, 1, 5);
  const outs = series(seed + 11, 24, 0, 3);
  return (
    <div className="mt-[0.7em] flex justify-between" aria-hidden="true">
      {ins.map((h, i) => (
        <span key={i} className="flex flex-col items-center gap-[0.2em]">
          <span className="flex h-[2.4em] flex-col-reverse gap-[0.2em]">
            {Array.from({ length: h }, (_, j) => (
              <span key={j} className="block size-[0.24em] rounded-full bg-success" />
            ))}
          </span>
          <span className={cn("block h-px w-[0.5em]", dark ? "bg-white/15" : "bg-ink-950/10")} />
          <span className="flex h-[1.5em] flex-col gap-[0.2em]">
            {Array.from({ length: outs[i] }, (_, j) => (
              <span key={j} className={cn("block size-[0.24em] rounded-full", dark ? "bg-white/30" : "bg-steel-300")} />
            ))}
          </span>
        </span>
      ))}
    </div>
  );
}

export function PhoneMockup({
  variant,
  className,
  tone = "light",
}: {
  variant: MockupVariant;
  className?: string;
  tone?: "light" | "dark";
}) {
  const m = mockups[variant];
  const dark = tone === "dark";
  const sub = dark ? "text-steel-300" : "text-steel-500";
  const roundBtn = cn(
    "grid size-[2.5em] place-items-center rounded-full",
    dark ? "bg-white/10 text-white" : "bg-white text-ink-950 shadow-[0_0.15em_0.5em_rgb(0_0_0/0.08)]",
  );

  return (
    <div role="img" aria-label={m.alt} className={cn("@container relative aspect-[9/19.5] select-none", className)}>
      {/* moldura de titânio */}
      <div className="absolute inset-0 rounded-[15cqw] bg-[linear-gradient(145deg,#7a7e85_0%,#26282c_22%,#0f1012_55%,#3b3e44_85%,#8b8f96_100%)] p-[1.5cqw] shadow-[0_3cqw_8cqw_-2cqw_rgb(0_0_0/0.5)]">
        {/* botões laterais */}
        <span className="absolute top-[20%] -left-[0.6cqw] h-[6%] w-[0.9cqw] rounded-l bg-[#3b3e44]" />
        <span className="absolute top-[28%] -left-[0.6cqw] h-[9%] w-[0.9cqw] rounded-l bg-[#3b3e44]" />
        <span className="absolute top-[24%] -right-[0.6cqw] h-[12%] w-[0.9cqw] rounded-r bg-[#3b3e44]" />

        <div
          className={cn(
            "relative h-full overflow-hidden rounded-[13.5cqw] text-[3.6cqw] ring-1 ring-black/60",
            dark ? "bg-[#0b0c0e] text-white" : "bg-[#f3f3f4] text-ink-950",
          )}
        >
          {/* barra de estado + dynamic island */}
          <div className="flex items-center justify-between px-[2.2em] pt-[1.1em] text-[0.85em] font-semibold">
            <span>9:41</span>
            <span className="h-[2.1em] w-[7.5em] rounded-full bg-black" />
            <span className="flex items-end gap-[0.2em]">
              <span className="h-[0.5em] w-[0.25em] rounded-sm bg-current" />
              <span className="h-[0.7em] w-[0.25em] rounded-sm bg-current" />
              <span className="h-[0.9em] w-[0.25em] rounded-sm bg-current" />
              <span className="ml-[0.3em] h-[0.9em] w-[1.7em] rounded-[0.25em] border border-current p-[0.1em]">
                <span className="block h-full w-3/4 rounded-[0.1em] bg-current" />
              </span>
            </span>
          </div>

          <div className="px-[1.3em] pt-[1.3em]">
            {/* topo */}
            <div className="flex items-center justify-between">
              <span className={roundBtn}>
                <Image src="/sites/lecypay/brand/icon.webp" alt="" width={64} height={64} loading="eager" className="size-[1.7em] rounded-[0.45em]" />
              </span>
              <span className="text-[1.15em] font-bold">{m.title}</span>
              <span className={roundBtn}>
                <Bell className="size-[1.1em]" aria-hidden="true" />
              </span>
            </div>

            {/* seletor em pílula */}
            <div className={cn("mt-[1em] grid grid-cols-3 rounded-[0.6em] p-[0.25em] text-[0.85em]", dark ? "bg-white/8" : "bg-white")}>
              {m.tabs.map((t, i) => (
                <span
                  key={t}
                  className={cn(
                    "rounded-[0.45em] py-[0.55em] text-center",
                    i === m.activeTab ? (dark ? "bg-white font-semibold text-ink-950" : "bg-ink-950 font-semibold text-white") : sub,
                  )}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* cartão principal em vidro */}
            <div className="relative mt-[0.8em] overflow-hidden rounded-[0.8em] bg-[#2b2d32] p-[1.1em] text-white">
              <span className="absolute -top-[3em] -right-[2em] size-[9em] rounded-full bg-[#c9ccd2] opacity-60 blur-[2.2em]" />
              <span className="absolute -bottom-[4em] left-[1em] size-[9em] rounded-full bg-[#5d6068] opacity-80 blur-[2.4em]" />
              <span className="absolute top-[1em] left-[40%] size-[5em] rounded-full bg-white opacity-25 blur-[2em]" />
              <span className="absolute inset-0 rounded-[0.8em] ring-1 ring-inset ring-white/20" />
              <div className="relative">
                <div className="text-[0.75em] text-white/75">{m.hero.label}</div>
                <div className="mt-[0.2em] flex items-baseline gap-[0.5em]">
                  <span className="text-[1.75em] font-bold tracking-tight">{m.hero.amount}</span>
                </div>
                <div className="text-[0.7em] text-white/70">{m.hero.caption}</div>
                <div className="mt-[0.7em]">
                  <DotRhythm seed={m.seed} dark={dark} />
                </div>
              </div>
            </div>

            {/* dois cartões menores */}
            <div className="mt-[0.6em] grid grid-cols-2 gap-[0.6em]">
              {m.tiles.map((t, i) => (
                <div
                  key={t.label}
                  className={cn(
                    "relative overflow-hidden rounded-[0.7em] p-[0.9em]",
                    i === 0 ? "bg-[#dfe1e5] text-ink-950" : "bg-[#55585f] text-white",
                  )}
                >
                  <span
                    className={cn(
                      "absolute -top-[2em] -right-[1.5em] size-[6em] rounded-full blur-[1.6em]",
                      i === 0 ? "bg-white opacity-90" : "bg-[#8b8f96] opacity-80",
                    )}
                  />
                  <span className="absolute inset-0 rounded-[0.7em] ring-1 ring-inset ring-white/30" />
                  <div className="relative flex items-center justify-between">
                    <span className="flex items-center gap-[0.35em] text-[0.75em] opacity-80">
                      <Icon name={t.icon} className="size-[1.1em]" />
                      {t.label}
                    </span>
                    <span className="grid size-[1.6em] place-items-center rounded-full bg-white/40">
                      <ArrowUpRight className="size-[0.9em]" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="relative mt-[1.6em] text-[1.1em] font-bold tracking-tight">{t.amount}</div>
                  <div className="relative text-[0.65em] opacity-70">{t.caption}</div>
                </div>
              ))}
            </div>

            {/* fluxo */}
            <div className={cn("mt-[0.6em] rounded-[0.7em] p-[1em]", dark ? "bg-white/6" : "bg-white")}>
              <div className="flex items-center justify-between text-[0.72em]">
                <span className={sub}>{m.flow.label}</span>
                <span className={sub}>
                  Entradas · Saídas · <span className={dark ? "text-white" : "text-ink-950"}>Líquido</span>
                </span>
              </div>
              <div className="mt-[0.3em] flex items-baseline gap-[0.4em]">
                <span className="text-[1.3em] font-bold tracking-tight">{m.flow.value}</span>
                <span className={cn("text-[0.7em]", sub)}>{m.flow.caption}</span>
              </div>
              <DotFlow seed={m.seed} dark={dark} />
            </div>
          </div>

          {/* barra de ação flutuante */}
          <div className="absolute inset-x-0 bottom-[1.4em] flex justify-center">
            <div
              className={cn(
                "flex items-center gap-[0.5em] rounded-[0.8em] p-[0.35em] shadow-[0_0.4em_1.2em_rgb(0_0_0/0.18)]",
                dark ? "bg-[#1b1c1f]" : "bg-white",
              )}
            >
              <span className={cn("grid size-[2.4em] place-items-center rounded-full", dark ? "bg-white/10" : "bg-[#f3f3f4]")}>
                <LayoutGrid className="size-[1em]" aria-hidden="true" />
              </span>
              <span
                className={cn(
                  "flex items-center gap-[0.45em] rounded-[0.6em] px-[1em] py-[0.6em] text-[0.9em] font-semibold",
                  dark ? "bg-white text-ink-950" : "bg-ink-950 text-white",
                )}
              >
                <Image src="/sites/lecypay/brand/icon.webp" alt="" width={40} height={40} loading="eager" className="size-[1.3em] rounded-[0.35em]" />
                {m.primary}
              </span>
              <span className={cn("grid size-[2.4em] place-items-center rounded-full", dark ? "bg-white/10" : "bg-[#f3f3f4]")}>
                <QrCode className="size-[1em]" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Moldura de titânio com ecrã livre (`children`) — usada pelo checkout interativo do hero. */
export function PhoneFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("@container relative aspect-[9/19.5]", className)}>
      <div className="absolute inset-0 rounded-[15cqw] bg-[linear-gradient(145deg,#7a7e85_0%,#26282c_22%,#0f1012_55%,#3b3e44_85%,#8b8f96_100%)] p-[1.5cqw] shadow-[0_3cqw_8cqw_-2cqw_rgb(0_0_0/0.5)]">
        <span className="absolute top-[20%] -left-[0.6cqw] h-[6%] w-[0.9cqw] rounded-l bg-[#3b3e44]" />
        <span className="absolute top-[28%] -left-[0.6cqw] h-[9%] w-[0.9cqw] rounded-l bg-[#3b3e44]" />
        <span className="absolute top-[24%] -right-[0.6cqw] h-[12%] w-[0.9cqw] rounded-r bg-[#3b3e44]" />
        <div className="relative h-full overflow-hidden rounded-[13.5cqw] bg-white ring-1 ring-black/60">
          <div className="flex items-center justify-between px-[7cqw] pt-[3.6cqw] text-[3cqw] font-semibold text-ink-950" aria-hidden>
            <span>9:41</span>
            <span className="h-[7.5cqw] w-[27cqw] rounded-full bg-black" />
            <span className="h-[3.2cqw] w-[6cqw] rounded-[1cqw] border border-ink-950" />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
