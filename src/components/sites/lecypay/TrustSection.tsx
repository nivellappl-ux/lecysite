import Image from "next/image";
import { trust } from "./content";
import { Icon } from "./icons";
import { Reveal, WordReveal } from "./Reveal";

/**
 * Confiança e segurança: grelha de logótipos dos parceiros institucionais
 * (só o logótipo; o nome fica no texto alternativo) + pontos de segurança.
 * Os logótipos aparecem a preto e branco e ganham a cor original no hover,
 * para respeitarem a paleta monocromática do site.
 */
export function TrustSection() {
  return (
    <section id="seguranca" className="lp-section overflow-hidden">
      <div className="lp-container">
        <Reveal className="text-center">
          <WordReveal text={trust.title} className="lp-h2 text-ink-950" />
          <p className="lp-lead mx-auto mt-3 max-w-[560px] text-steel-600 lg:mt-[calc(12*var(--fx))] lg:max-w-[calc(520*var(--fx))]">
            {trust.lead}
          </p>
        </Reveal>

        {/* parceiros institucionais */}
        <Reveal delay={150} className="mt-10 lg:mt-[calc(48*var(--fx))]">
          <p className="text-center text-xs font-semibold tracking-[0.18em] text-steel-500 uppercase lg:text-[calc(10*var(--fx))]">
            {trust.partnersLabel}
          </p>
          <ul
            aria-label={trust.partnersLabel}
            className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-[calc(20*var(--fx))] lg:grid-cols-5 lg:gap-[calc(14*var(--fx))]"
          >
            {trust.partners.map((p) => (
              <li key={p.name}>
                {p.logo ? (
                  <div
                    className="group grid h-28 place-items-center rounded-[9px] bg-white px-6 lp-shadow-sm transition-[box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:lp-shadow-md lg:h-[calc(104*var(--fx))] lg:rounded-[calc(9*var(--fx))] lg:px-[calc(22*var(--fx))]"
                  >
                    <Image
                      src={p.logo}
                      alt={p.name}
                      width={p.width}
                      height={p.height}
                      sizes="(min-width: 1024px) 12vw, 40vw"
                      className="h-auto max-h-14 w-auto max-w-full object-contain opacity-80 brightness-[0.55] contrast-150 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:brightness-100 group-hover:contrast-100 group-hover:grayscale-0 lg:max-h-[calc(56*var(--fx))]"
                    />
                  </div>
                ) : (
                  // espaço reservado: logótipo ainda não enviado
                  <div className="grid h-28 place-items-center rounded-[9px] border border-dashed border-silver-200 px-4 text-center text-xs text-steel-500 lg:h-[calc(104*var(--fx))] lg:rounded-[calc(9*var(--fx))] lg:text-[calc(10*var(--fx))]">
                    Logo {p.name} [PREENCHER]
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* pontos de segurança */}
        <ul className="mt-10 grid gap-6 border-t border-silver-200 pt-8 md:grid-cols-3 lg:mt-[calc(48*var(--fx))] lg:gap-[calc(32*var(--fx))] lg:pt-[calc(32*var(--fx))]">
          {trust.cards.map((c, i) => (
            <Reveal as="li" key={c.title} delay={200 + i * 100} className="flex gap-4 lg:gap-[calc(14*var(--fx))]">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink-950 text-white lg:size-[calc(34*var(--fx))]">
                <Icon name={c.icon} className="size-5 lg:size-[calc(16*var(--fx))]" />
              </span>
              <div>
                <h3 className="font-bold text-ink-950 lg:text-[calc(14*var(--fx))]">{c.title}</h3>
                <p className="mt-1 text-sm text-steel-500 lg:mt-[calc(4*var(--fx))] lg:text-[calc(11*var(--fx))]">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
