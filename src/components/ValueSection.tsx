// language: TypeScript, file: src/components/ValueSection.tsx, target: Página Prumo (dark-tech)
// Onde o valor se acumula. O preço não é defendido com afirmação de qualidade: é demonstrado
// por profundidade de análise, horas técnicas, formato de projeto e entregável verificável.
// No dark cada pilar é um cartão de ficha técnica com índice em mono no topo.

import { VALUE_PILLARS_HEADING } from '../data/site'
import { VALUE_PILLARS } from '../data/objections'
import { useReveal } from '../hooks/useReveal'
import { Icon } from './ui/Icon'
import { SectionHeading } from './ui/SectionHeading'

export function ValueSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>({ threshold: 0.08 })

  return (
    <section
      id="investimento"
      aria-labelledby="investimento-heading"
      className="relative bg-prumo-base px-24 py-80 sm:px-32 sm:py-96"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-64">
        <SectionHeading
          eyebrow={VALUE_PILLARS_HEADING.eyebrow}
          heading={VALUE_PILLARS_HEADING.heading}
          lead="Quatro fatores explicam o formato de investimento de um projeto Prumo. Nenhum deles é uma caixa fechada replicada entre clientes."
          sectionIndex="04"
          sectionTotal="05"
        />

        <div
          ref={ref}
          data-visible={isVisible}
          className="stagger grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-prumo-line bg-prumo-line sm:grid-cols-2"
        >
          {VALUE_PILLARS.map((pillar) => (
            <article
              key={pillar.label}
              className="group relative flex flex-col gap-12 bg-prumo-panel p-32 transition-colors duration-500 ease-prumo hover:bg-prumo-elevated sm:p-40"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-signal/0 via-signal/60 to-signal/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <span className="tech-value text-[0.8125rem] text-signal">{pillar.label}</span>
              <h3 className="title-1 text-ink">{pillar.title}</h3>
              <p className="body-6 text-ink-muted">{pillar.description}</p>
            </article>
          ))}
        </div>

        {/* Nota de estrutura de investimento: sem preço inventado, sem faixa fictícia. */}
        <div className="tech-panel tech-corners flex flex-col gap-24 rounded-xl p-32 sm:p-40 lg:flex-row lg:items-center lg:justify-between lg:gap-48">
          <div className="flex flex-col gap-12 lg:max-w-[720px]">
            <span className="tech-label text-signal">Formato do investimento</span>
            <h3 className="title-1 text-ink">Como o valor é apresentado</h3>
            <p className="body-6 text-ink-muted">
              A faixa por porte de projeto é informada na conversa de diagnóstico, junto com
              escopo, frentes e cronograma. O valor final sai em proposta fechada, com o
              investimento total definido antes do início e parcelamento ao longo do
              cronograma. Não trabalhamos com hora aberta.
            </p>
          </div>

          <a
            href="#diagnostico"
            className="inline-flex shrink-0 items-center gap-8 rounded-lg border border-signal bg-signal px-32 py-20 press button-md text-void glow-signal hover:bg-signal-dim hover:border-signal-dim"
          >
            Ver faixa no diagnóstico
            <Icon name="arrow-right" size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}
