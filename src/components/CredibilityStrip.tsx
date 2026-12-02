// language: TypeScript, file: src/components/CredibilityStrip.tsx, target: Página Prumo (dark-tech)
// Faixa de credibilidade. Nenhum número inventado: cada valor é placeholder marcado.
// No dark a faixa vira uma régua de instrumento: quatro leituras em mono, separadas por
// hairlines, com o valor em destaque. É a primeira prova depois do hero.

import { CREDIBILITY_STRIP } from '../data/site'
import { Placeholder } from './ui/Placeholder'
import { useReveal } from '../hooks/useReveal'

export function CredibilityStrip() {
  const { ref, isVisible } = useReveal<HTMLDivElement>({ threshold: 0.2 })

  return (
    <section
      id="credibilidade"
      aria-label="Credibilidade"
      className="relative bg-prumo-base px-24 sm:px-32"
    >
      <div className="mx-auto max-w-[1280px]">
        <div
          ref={ref}
          data-visible={isVisible}
          className="reveal tech-panel tech-corners flex flex-col gap-32 rounded-xl px-24 py-32 sm:px-40 sm:py-40"
        >
          <p className="heading-6 max-w-[820px] text-ink">
            {CREDIBILITY_STRIP.statement}
          </p>

          {/* Régua de leituras: hairline entre colunas, valor em mono tabular. */}
          <dl className="grid grid-cols-2 gap-24 border-t border-prumo-line pt-32 lg:grid-cols-4 lg:gap-0">
            {CREDIBILITY_STRIP.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col gap-8 ${
                  index > 0 ? 'lg:border-l lg:border-prumo-line lg:pl-32' : ''
                }`}
              >
                <dt className="tech-label text-ink-faint">{stat.label}</dt>
                <dd className="tech-value text-xl leading-7 font-medium text-signal">
                  <Placeholder value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
