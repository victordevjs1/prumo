// language: TypeScript, file: src/components/FAQSection.tsx, target: Página Prumo (dark-tech)
// Objeções e dúvidas. Acordeão acessível: cada item é um <details> nativo, o que entrega
// teclado, foco e leitor de tela sem JavaScript adicional.
// No dark cada pergunta ganha um índice em mono, e o marcador gira na curva base.

import { FAQ_ITEMS } from '../data/objections'
import { OBJECTION_INTRO } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { Icon } from './ui/Icon'
import { Prose } from './ui/Prose'
import { SectionHeading } from './ui/SectionHeading'

export function FAQSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>({ threshold: 0.05 })

  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-heading"
      className="relative bg-prumo-base px-24 py-80 sm:px-32 sm:py-96"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-64">
        <SectionHeading
          eyebrow={OBJECTION_INTRO.eyebrow}
          heading={OBJECTION_INTRO.heading}
          lead={OBJECTION_INTRO.lead}
          sectionIndex="05"
          sectionTotal="05"
        />

        <div
          ref={ref}
          data-visible={isVisible}
          className="reveal divide-y divide-prumo-line border-y border-prumo-line"
        >
          {FAQ_ITEMS.map((item, index) => (
            <details key={item.id} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-24 py-32 press">
                <span className="flex items-start gap-20">
                  <span className="tech-value mt-[3px] shrink-0 text-[0.75rem] text-ink-faint transition-colors duration-300 group-hover:text-signal">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="title-2 max-w-[820px] text-ink transition-colors duration-300 group-hover:text-signal">
                    {item.question}
                  </h3>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-[2px] inline-flex size-32 shrink-0 items-center justify-center rounded-md border border-prumo-line-bright text-ink-muted transition-[transform,color,border-color] duration-500 ease-prumo group-open:rotate-45 group-open:border-signal group-open:text-signal"
                >
                  <Icon name="plus" size={15} />
                </span>
              </summary>

              <div className="max-w-[820px] pb-40 pl-44 pr-0 sm:pr-80">
                <Prose text={item.answer} className="body-6 text-ink-muted" />
              </div>
            </details>
          ))}
        </div>

        <div className="tech-panel flex flex-col gap-20 rounded-xl p-32 sm:flex-row sm:items-center sm:justify-between sm:gap-40 sm:p-40">
          <p className="body-5 max-w-[680px] text-ink-muted">
            Ficou uma dúvida que não está aqui? Ela costuma ser resolvida na própria conversa
            de diagnóstico.
          </p>
          <a
            href="#diagnostico"
            className="inline-flex min-h-32 shrink-0 items-center gap-8 press button-sm text-signal hover:text-white"
          >
            Agendar diagnóstico
            <Icon name="arrow-right" size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
