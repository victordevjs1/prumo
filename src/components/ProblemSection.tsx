// language: TypeScript, file: src/components/ProblemSection.tsx, target: Página Prumo (dark-tech)
// Seção do problema — o "P" e o "A" do PAS. Cinco sintomas que chegam juntos.
// No dark a grade vira uma matriz de diagnóstico: células separadas por hairlines,
// índice em mono no canto e o rótulo de cada sintoma marcado por um ícone.
// A célula de fecho é a resolução (o "S"): fecha a malha ímpar e leva ao CTA.

import { PROBLEM_SECTION } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { Icon, type IconName } from './ui/Icon'
import { SectionHeading } from './ui/SectionHeading'

const SYMPTOM_ICONS: IconName[] = ['compass', 'target', 'shuffle', 'banner', 'alert']

export function ProblemSection() {
  const { ref, isVisible } = useReveal<HTMLOListElement>({ threshold: 0.05 })

  return (
    <section
      id="problema"
      aria-labelledby="problema-heading"
      className="relative bg-prumo-base px-24 py-80 sm:px-32 sm:py-96"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-64">
        <SectionHeading
          eyebrow={PROBLEM_SECTION.eyebrow}
          heading={PROBLEM_SECTION.heading}
          lead={PROBLEM_SECTION.lead}
          sectionIndex="01"
          sectionTotal="05"
        />

        <ol
          ref={ref}
          data-visible={isVisible}
          className="stagger grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-prumo-line bg-prumo-line lg:grid-cols-2"
        >
          {PROBLEM_SECTION.symptoms.map((symptom, index) => (
            <li
              key={symptom.title}
              className="group relative flex flex-col gap-16 bg-prumo-panel p-32 transition-colors duration-500 ease-prumo hover:bg-prumo-elevated sm:p-40"
            >
              {/* Fio de sinal no topo da célula: acende no hover. */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-signal/0 via-signal/60 to-signal/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="flex items-center justify-between gap-16">
                <span className="inline-flex items-center gap-8 tech-label text-signal">
                  <Icon name={SYMPTOM_ICONS[index]} size={16} />
                  {symptom.label}
                </span>
                <span className="tech-value text-[0.6875rem] text-ink-faint">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="title-1 text-ink">{symptom.title}</h3>
              <p className="body-6 text-ink-muted">{symptom.description}</p>
            </li>
          ))}

          {/* Célula de fecho: o "S" do PAS. Fecha a malha ímpar em 5 itens. */}
          <li className="relative flex flex-col justify-between gap-24 overflow-hidden bg-signal-deep p-32 sm:p-40">
            <div
              aria-hidden="true"
              className="tech-grid pointer-events-none absolute inset-0 opacity-50"
            />
            <p className="relative heading-6 text-white">
              Os cinco sintomas têm a mesma raiz: informação que não sustenta decisão.
            </p>
            <a
              href="#diagnostico"
              className="relative inline-flex min-h-32 items-center gap-8 press button-sm text-signal hover:text-white"
            >
              Avaliar o meu cenário
              <Icon name="arrow-right" size={16} />
            </a>
          </li>
        </ol>
      </div>
    </section>
  )
}
