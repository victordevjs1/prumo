// language: TypeScript, file: src/components/CaseStudies.tsx, target: Página Prumo (dark-tech)
// Seção de prova. Dois cases demonstrativos com cenário, gargalo, intervenção e resultado.
// No dark o card vira ficha técnica: cabeçalho de console com índice, campos rotulados em
// mono, e o comparativo antes/depois como duas barras que se preenchem ao entrar em tela.
// O aviso de demonstração fica visível no topo da seção, não em nota de rodapé.

import { CASES, CASES_DISCLAIMER } from '../data/cases'
import { useReveal } from '../hooks/useReveal'
import { Icon } from './ui/Icon'
import { Placeholder } from './ui/Placeholder'
import { Prose } from './ui/Prose'
import { SectionHeading } from './ui/SectionHeading'

export function CaseStudies() {
  return (
    <section
      id="cases"
      aria-labelledby="cases-heading"
      className="relative bg-prumo-base px-24 py-80 sm:px-32 sm:py-96"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-64">
        <SectionHeading
          eyebrow="Prova de valor"
          heading="Dois cenários, o mesmo método"
          lead="A estrutura abaixo é a que usamos para apresentar qualquer projeto: onde a empresa estava, qual gargalo apareceu na análise, o que foi executado e o que mudou."
          sectionIndex="02"
          sectionTotal="05"
        />

        <p className="flex items-start gap-16 rounded-lg border border-dashed border-amber-400/40 bg-amber-400/[0.07] px-24 py-16 caption-4 text-amber-200/80">
          <Icon name="alert" size={16} className="mt-[1px] shrink-0 text-amber-300" />
          {CASES_DISCLAIMER}
        </p>

        <div className="grid grid-cols-1 gap-32 lg:grid-cols-2">
          {CASES.map((item, index) => (
            <CaseCard key={item.id} study={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

type CaseCardProps = {
  study: (typeof CASES)[number]
  index: number
}

function CaseCard({ study, index }: CaseCardProps) {
  const { ref, isVisible } = useReveal<HTMLElement>({ threshold: 0.08 })
  const [before, after] = study.metrics

  return (
    <article
      ref={ref}
      data-visible={isVisible}
      className="reveal tech-panel tech-corners flex flex-col overflow-hidden rounded-xl"
    >
      {/* Cabeçalho de console */}
      <header className="flex flex-col gap-12 border-b border-prumo-line px-32 py-24 sm:px-40">
        <div className="flex items-center justify-between gap-16">
          <span className="inline-flex items-center gap-8 tech-label text-signal">
            <Icon name="database" size={15} />
            {study.label}
          </span>
          <span className="tech-value text-[0.6875rem] text-ink-faint">
            <Placeholder value={study.duration} />
          </span>
        </div>
        <p className="title-4 text-ink-muted">
          <Placeholder value={study.context} />
        </p>
      </header>

      <div className="flex flex-1 flex-col gap-32 p-32 sm:p-40">
        <Field label="Cenário inicial" text={study.scenario} />
        <Field label="Principal gargalo" text={study.bottleneck} />
        <Field label="Estratégia aplicada" text={study.intervention} />
        <Field label="Resultado" text={study.outcome} accent />
      </div>

      {/* Comparativo antes/depois: barras que se preenchem ao revelar. */}
      <div className="border-t border-prumo-line bg-void/40 p-32 sm:p-40">
        <span className="tech-label text-ink-faint">Indicador comparativo</span>

        <div className="mt-24 flex flex-col gap-24">
          {[before, after].map((metric, metricIndex) => (
            <div key={metric.label} className="flex flex-col gap-8">
              <div className="flex items-baseline justify-between gap-16">
                <span className="caption-4 text-ink-muted">{metric.label}</span>
                <span className="tech-value text-[0.8125rem] text-ink">
                  <Placeholder value={metric.value} />
                </span>
              </div>
              <div className="h-[6px] w-full overflow-hidden rounded-full bg-prumo-elevated">
                <div
                  className={`h-full origin-left rounded-full ${
                    metricIndex === 0 ? 'bg-ink-ghost' : 'bg-signal'
                  }`}
                  style={{
                    width: `${metric.ratio * 100}%`,
                    transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
                    transition: `transform 900ms var(--ease-sharp) ${index * 80 + metricIndex * 140}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-24 tech-label text-ink-faint">
          Proporção ilustrativa. Não é medição de cliente.
        </p>
      </div>
    </article>
  )
}

function Field({
  label,
  text,
  accent = false,
}: {
  label: string
  text: string
  accent?: boolean
}) {
  return (
    <div className="flex flex-col gap-8">
      <span className={`tech-label ${accent ? 'text-signal' : 'text-ink-faint'}`}>{label}</span>
      <p className={`body-6 ${accent ? 'text-ink' : 'text-ink-muted'}`}>
        <Prose as="span" text={text} />
      </p>
    </div>
  )
}
