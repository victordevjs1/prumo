// language: TypeScript, file: src/components/MethodSection.tsx, target: Página Prumo (dark-tech)
// Seção da metodologia. No dark as quatro etapas viram um LOG DE EXECUÇÃO: trilho vertical
// contínuo à esquerda, índice da etapa em mono, e três colunas — quem faz o quê e o que sai.
// O handoff aparece como a emenda que liga uma etapa à seguinte; é o que impede a leitura
// de "quatro cards soltos". O último passo fecha o trilho com um nó, não com uma seta.

import { METHOD_SECTION } from '../data/site'
import { METHOD_STEPS } from '../data/method'
import { useReveal } from '../hooks/useReveal'
import { Icon } from './ui/Icon'
import { Placeholder } from './ui/Placeholder'
import { Prose } from './ui/Prose'
import { SectionHeading } from './ui/SectionHeading'

export function MethodSection() {
  return (
    <section
      id="metodo"
      aria-labelledby="metodo-heading"
      className="relative overflow-hidden bg-void px-24 py-80 sm:px-32 sm:py-96"
    >
      <div
        aria-hidden="true"
        className="tech-grid pointer-events-none absolute inset-0 opacity-30"
      />

      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-64">
        <SectionHeading
          eyebrow={METHOD_SECTION.eyebrow}
          heading={METHOD_SECTION.heading}
          lead={METHOD_SECTION.lead}
          theme="dark"
          sectionIndex="03"
          sectionTotal="05"
        />

        <ol className="flex flex-col">
          {METHOD_STEPS.map((step, index) => (
            <MethodRow
              key={step.index}
              step={step}
              isLast={index === METHOD_STEPS.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  )
}

type MethodRowProps = {
  step: (typeof METHOD_STEPS)[number]
  isLast: boolean
}

function MethodRow({ step, isLast }: MethodRowProps) {
  const { ref, isVisible } = useReveal<HTMLLIElement>({ threshold: 0.06 })

  return (
    <li
      ref={ref}
      data-visible={isVisible}
      className="reveal grid grid-cols-1 gap-32 border-t border-prumo-line py-48 lg:grid-cols-[180px_minmax(0,1fr)_minmax(0,360px)] lg:gap-48"
    >
      {/* ---- Marcador da etapa com trilho contínuo ---- */}
      <div className="flex items-start gap-20">
        <div className="flex flex-col items-center self-stretch">
          {/* Nó da etapa: quadrado rotacionado, alinhado ao vocabulário do resto da página. */}
          <span
            aria-hidden="true"
            className="mt-[3px] size-[9px] shrink-0 rotate-45 border border-signal bg-signal/25"
            style={{ boxShadow: '0 0 8px rgba(61, 220, 151, 0.4)' }}
          />
          <span aria-hidden="true" className="mt-12 w-px flex-1 bg-prumo-line-bright" />
          {!isLast ? (
            <Icon name="arrow-right" size={13} className="my-8 rotate-90 text-signal/60" />
          ) : null}
          {!isLast ? <span aria-hidden="true" className="w-px flex-1 bg-prumo-line-bright" /> : null}
        </div>

        <div className="flex flex-col gap-8">
          <span className="tech-value text-[0.8125rem] text-signal">{step.index}</span>
          <h3 className="heading-4 text-white">{step.name}</h3>
          <span className="tech-label text-ink-faint">
            <Placeholder value={step.duration} />
          </span>
        </div>
      </div>

      {/* ---- Corpo da etapa ---- */}
      <div className="flex flex-col gap-32">
        <div className="flex flex-col gap-8">
          <span className="tech-label text-ink-faint">Objetivo</span>
          <Prose text={step.objective} className="body-3 text-ink/85" />
        </div>

        <div className="grid grid-cols-1 gap-32 sm:grid-cols-2">
          <div className="flex flex-col gap-8">
            <span className="tech-label text-signal">A consultoria faz</span>
            <Prose text={step.consultancy} className="body-6 text-ink-muted" />
          </div>

          <div className="flex flex-col gap-8">
            <span className="tech-label text-ice">A empresa faz</span>
            <Prose text={step.client} className="body-6 text-ink-muted" />
          </div>
        </div>

        {/* Handoff: o que esta etapa entrega para a próxima. */}
        <div className="flex items-start gap-16 rounded-lg border border-prumo-line bg-void/60 px-24 py-16">
          <Icon name="arrow-right" size={15} className="mt-[4px] shrink-0 text-signal" />
          <p className="body-6 text-ink-muted">
            <span className="tech-label mr-8 text-signal">Entrega:</span>
            {step.handoff}
          </p>
        </div>
      </div>

      {/* ---- Entregáveis ---- */}
      <div className="flex flex-col gap-24 rounded-xl border border-prumo-line bg-prumo-panel/60 p-32">
        <div className="flex flex-col gap-8">
          <span className="tech-label text-ink-faint">Resultado esperado</span>
          <Prose text={step.expected} className="body-5 text-ink/85" />
        </div>

        <div className="flex flex-col gap-16 border-t border-prumo-line pt-24">
          <span className="tech-label text-ink-faint">Entregáveis</span>
          <ul className="flex flex-col gap-12">
            {step.deliverables.map((deliverable) => (
              <li key={deliverable} className="flex items-start gap-12">
                <Icon name="check" size={14} className="mt-[3px] shrink-0 text-signal" />
                <span className="body-6 text-ink-muted">{deliverable}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  )
}
